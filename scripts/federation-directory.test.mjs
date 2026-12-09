import test from "node:test";
import assert from "node:assert/strict";
import {
  loadDirectory,
  directorySeeds,
  officialName,
  freshRegions,
} from "../src/lib/federation-directory.mjs";

const now = Math.floor(Date.now() / 1000);
const origin = "https://community.example.org";
const entry = {
  name: "usa",
  origin,
  peerId: "a".repeat(64),
  listed: true,
  validUntil: now + 60,
  official: true,
};
function directory(entries) {
  return Response.json({ version: 1, generatedAt: now, regions: entries });
}

test("two trusted readers deduplicate signed identities without delegating installation trust", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    requests.push(url);
    return directory([
      entry,
      { ...entry, origin: "https://duplicate.example.org", peerId: "b".repeat(64), validUntil: now - 1 },
    ]);
  });
  const result = await loadDirectory(true);
  assert.equal(result.regions.length, 1);
  assert.equal(result.regions[0].url, origin);
  assert.equal(officialName(origin), undefined);
  assert.deepEqual(requests.sort(), directorySeeds.map((s) => s + "/v1/federation/directory").sort());
  assert.deepEqual(freshRegions(result.regions, now + 61), []);
});

test("identity conflicts are hidden and a valid empty directory stays empty", async (t) => {
  let empty = false;
  t.mock.method(globalThis, "fetch", async (url) =>
    directory(
      empty ? [] : [{ ...entry, peerId: (url.startsWith(directorySeeds[0]) ? "a" : "b").repeat(64) }],
    ),
  );
  assert.deepEqual((await loadDirectory(true)).regions, []);
  empty = true;
  assert.deepEqual(await loadDirectory(true), { source: "federation", regions: [] });
});

test("an upgraded directory cannot be downgraded to legacy health", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    requests.push(url);
    return new Response("", { status: url.includes("self.json") ? 410 : 404 });
  });
  assert.equal(await loadDirectory(false), null);
  assert.equal(requests.length, 2);
  assert.deepEqual((await loadDirectory(true)).regions, []);
  assert.ok(!requests.some((u) => u.endsWith("/v1/healthz")));
});

test("the old CORS fallback contacts only the two seeds", async (t) => {
  const contacted = new Set();
  t.mock.method(globalThis, "fetch", async (url) => {
    contacted.add(new URL(url).origin);
    if (!url.endsWith("/v1/healthz")) throw new TypeError("unreadable cross-origin response");
    const health = { ok: true, database: { available: true, mode: "local", consecutiveFailures: 0 } };
    if (!url.startsWith(directorySeeds[0] + "/")) health.federationVersion = 1;
    return Response.json(health);
  });
  const result = await loadDirectory(true);
  assert.equal(result.source, "legacy");
  assert.deepEqual(
    result.regions.map((r) => r.url),
    [directorySeeds[0]],
  );
  assert.deepEqual([...contacted].sort(), [...directorySeeds].sort());
});

test("an official non-seed needs a verified identity even in older snapshots", async (t) => {
  const url = "https://jptokenswitch.cc";
  const old = { ...entry, name: "japan", origin: url, peerId: "legacy:" + url };
  t.mock.method(globalThis, "fetch", async () => directory([old]));
  assert.deepEqual((await loadDirectory(true)).regions, []);
  assert.deepEqual(freshRegions([{ ...old, url, domain: "jptokenswitch.cc" }], now), []);
});

test("a seed can remove itself while another seed still observes it", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) =>
    directory(url.startsWith(directorySeeds[0]) ? [] : [{ ...entry, origin: directorySeeds[0] }]),
  );
  assert.deepEqual((await loadDirectory(true)).regions, []);
});

test("oversize directory bodies cannot trigger legacy discovery", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    requests.push(url);
    return new Response(" ".repeat(257 * 1024) + "{}", { headers: { "content-type": "application/json" } });
  });
  assert.equal(await loadDirectory(true), null);
  assert.equal(requests.length, 2);
});

test("community routers cannot collide with official or duplicate region names", async (t) => {
  const officialEntry = {
    ...entry,
    name: "japan",
    origin: "https://jptokenswitch.cc",
    peerId: "c".repeat(64),
  };
  t.mock.method(globalThis, "fetch", async () =>
    directory([
      officialEntry,
      { ...entry, name: "Japan", origin, peerId: "d".repeat(64) },
    ]),
  );
  assert.deepEqual((await loadDirectory(true)).regions.map((r) => r.url), ["https://jptokenswitch.cc"]);
});

test("duplicate community display names are hidden rather than merged", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    directory([
      { ...entry, name: "community", origin, peerId: "d".repeat(64) },
      { ...entry, name: "Community", origin: "https://other.example.org", peerId: "e".repeat(64) },
    ]),
  );
  assert.deepEqual((await loadDirectory(true)).regions, []);
});
