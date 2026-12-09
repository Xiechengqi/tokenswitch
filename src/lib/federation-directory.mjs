// Shared by the static site baker and the browser. Only these two origins
// bootstrap discovery. Installation trust is an independent, local policy.
export const directorySeeds = ["https://sgptokenswitch.cc", "https://ustokenswitch.cc"];
const official = new Map([
  ["https://freetokenswitch.cc", "free"],
  ["https://jptokenswitch.cc", "japan"],
  ["https://sgptokenswitch.cc", "singapore"],
  ["https://hktokenswitch.cc", "hongkong"],
  ["https://ustokenswitch.cc", "usa"],
]);

export function officialName(origin) {
  return official.get(origin);
}

function validPeerId(id, origin) {
  return (
    typeof id === "string" &&
    (/^[0-9a-f]{64}$/.test(id) || (directorySeeds.includes(origin) && id === "legacy:" + origin))
  );
}

function validOrigin(value) {
  if (typeof value !== "string" || value.length > 261) return false;
  try {
    const url = new URL(value);
    const labels = url.hostname.split(".");
    return (
      url.origin === value &&
      url.protocol === "https:" &&
      !url.port &&
      labels.length > 1 &&
      labels.every((s) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(s)) &&
      /^[a-z]/.test(labels.at(-1)) &&
      !/\.(?:local|localhost|internal|lan|home|arpa|onion|test|invalid)$/.test(url.hostname)
    );
  } catch {
    return false;
  }
}

async function read(origin, path) {
  return fetch(origin + path, {
    cache: "no-store",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    signal: AbortSignal.timeout(5000),
  });
}

async function readJson(response, limit) {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("Missing discovery response");
  try {
    let bytes = 0;
    let json = "";
    const decoder = new TextDecoder("utf-8", { fatal: true });
    if (Number(response.headers.get("content-length")) > limit)
      throw new Error("Oversize discovery response");
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(json + decoder.decode());
      bytes += value.byteLength;
      if (bytes > limit) throw new Error("Oversize discovery response");
      json += decoder.decode(value, { stream: true });
    }
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

function directoryRows(data, time) {
  if (
    data?.version !== 1 ||
    !Number.isSafeInteger(data.generatedAt) ||
    data.generatedAt < time - 300 ||
    data.generatedAt > time + 90 ||
    !Array.isArray(data.regions) ||
    data.regions.length > 129
  )
    return null;
  const rows = [];
  for (const entry of data.regions) {
    if (
      !entry ||
      entry.listed !== true ||
      !validOrigin(entry.origin) ||
      !Number.isSafeInteger(entry.validUntil) ||
      entry.validUntil <= time ||
      entry.validUntil > data.generatedAt + 300 ||
      typeof entry.name !== "string" ||
      !entry.name ||
      entry.name.length > 253
    )
      continue;
    if (!validPeerId(entry.peerId, entry.origin)) continue;
    rows.push({
      name: officialName(entry.origin) ?? entry.name,
      domain: new URL(entry.origin).hostname,
      url: entry.origin,
      peerId: entry.peerId,
      validUntil: entry.validUntil,
    });
  }
  return rows;
}

function merge(rows) {
  const byOrigin = new Map();
  const identities = new Map();
  const conflicts = new Set();
  for (const row of rows) {
    const previous = byOrigin.get(row.url);
    const bound = identities.get(row.peerId);
    if (bound && bound !== row.url) {
      conflicts.add(bound);
      conflicts.add(row.url);
    }
    identities.set(row.peerId, row.url);
    if (previous && previous.peerId !== row.peerId) {
      if (row.peerId.startsWith("legacy:")) continue;
      if (!previous.peerId.startsWith("legacy:")) {
        conflicts.add(row.url);
        continue;
      }
    } else if (previous && previous.validUntil >= row.validUntil) continue;
    byOrigin.set(row.url, row);
  }
  const names = new Map();
  for (const row of byOrigin.values()) {
    const key = row.name.toLowerCase();
    const previous = names.get(key);
    if (!previous) {
      names.set(key, row);
      continue;
    }
    const rowOfficial = official.has(row.url);
    const previousOfficial = official.has(previous.url);
    if (rowOfficial !== previousOfficial) conflicts.add(rowOfficial ? previous.url : row.url);
    else {
      conflicts.add(row.url);
      conflicts.add(previous.url);
    }
  }
  const order = [...official.keys()];
  const rank = (url) => (official.has(url) ? order.indexOf(url) : order.length);
  return [...byOrigin.values()]
    .filter((r) => !conflicts.has(r.url))
    .sort((a, b) => rank(a.url) - rank(b.url) || a.url.localeCompare(b.url));
}

async function snapshot(origin) {
  let res;
  try {
    res = await read(origin, "/v1/federation/directory");
  } catch {
    // Browsers cannot observe the status of an old Router's non-CORS SPA fallback.
    return { origin, checkLegacy: true };
  }
  if (res.status === 404 || (res.ok && res.headers.get("content-type")?.startsWith("text/html"))) {
    return { origin, checkLegacy: true, oldRoute: true };
  }
  if (res.ok) {
    try {
      const rows = directoryRows(await readJson(res, 256 * 1024), Math.floor(Date.now() / 1000));
      if (rows) return { origin, rows };
    } catch {
      /* A malformed directory cannot enable legacy mode. */
    }
  }
  return { origin };
}

async function legacySeed(origin) {
  let missing = false;
  try {
    const challenge = crypto.randomUUID().replaceAll("-", "");
    const identity = await read(origin, "/v1/federation/self.json?challenge=" + challenge);
    if (identity.status !== 404) return null;
    missing = true;
  } catch {
    /* A cross-origin 404 may be unreadable. Identify the old binary via its public health contract. */
  }
  try {
    const res = await read(origin, "/v1/healthz");
    if (!res.ok) return null;
    const h = await readJson(res, 32 * 1024);
    if (h?.ok !== true || h.database?.available !== true || "federationVersion" in h) return null;
    if (
      !missing &&
      !(typeof h.database.mode === "string" && Number.isSafeInteger(h.database.consecutiveFailures))
    )
      return null;
    return {
      name: officialName(origin),
      url: origin,
      domain: new URL(origin).hostname,
      peerId: "legacy:" + origin,
      validUntil: Math.floor(Date.now() / 1000) + 120,
    };
  } catch {
    return null;
  }
}

export async function loadDirectory(allowLegacy) {
  const snapshots = await Promise.all(directorySeeds.map(snapshot));
  const valid = snapshots.filter((s) => s.rows);
  if (valid.length) {
    // A fresh observation from a seed of its own public readiness overrides
    // another seed's still-valid observation of that same origin.
    const directlyObserved = new Set(valid.map((s) => s.origin));
    const rows = valid.flatMap((s) =>
      s.rows.filter((r) => r.url === s.origin || !directlyObserved.has(r.url)),
    );
    return { source: "federation", regions: merge(rows) };
  }
  const candidates = snapshots.filter((s) => s.checkLegacy);
  if (!allowLegacy || !candidates.length) return null;
  const oldSeeds = (await Promise.all(candidates.map((s) => legacySeed(s.origin)))).filter(Boolean);
  if (!oldSeeds.length && !candidates.some((s) => s.oldRoute)) return null;
  return { source: "legacy", regions: merge(oldSeeds) };
}

export function freshRegions(rows, time = Date.now() / 1000) {
  return merge(
    rows.filter(
      (r) =>
        r &&
        validOrigin(r.url) &&
        typeof r.name === "string" &&
        validPeerId(r.peerId, r.url) &&
        r.domain === new URL(r.url).hostname &&
        Number.isSafeInteger(r.validUntil) &&
        r.validUntil > time &&
        r.validUntil <= time + 390,
    ),
  );
}
