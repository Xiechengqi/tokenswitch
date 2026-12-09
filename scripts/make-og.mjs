#!/usr/bin/env node
/**
 * Regenerates public/og.jpg — the 1200×630 social card.
 *
 * The card follows the current Claude-inspired warm-minimal system: ivory
 * paper, serif editorial type, one restrained coral accent, and the highway
 * toll-network illustration as the product metaphor. Brand copy and colours
 * are read back out of the repository so the card does not silently fork from
 * the site. Fonts and bitmap assets are inlined before the deterministic
 * headless-Chrome screenshot.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;
const CHROME = process.env.CHROME_BIN || "/usr/bin/google-chrome";

const read = (p) => readFileSync(path.join(ROOT, p), "utf8");

function tokens() {
  const out = {};
  for (const [, name, value] of read("src/styles/tokens.css").matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    out[name] = value.trim();
  }
  return out;
}

function copy() {
  const src = read("src/lib/i18n.ts");
  const brand = src.match(/brand:\s*"([^"]+)"/)?.[1];
  const title = src.match(/hero:\s*\{\s*title:\s*"([^"]+)"/)?.[1];
  const tagline = src.match(/tagline:\s*"([^"]+)"/)?.[1];
  if (!brand || !title || !tagline) throw new Error("could not read social copy from i18n.ts");
  return { brand, title, tagline };
}

function dataUrl(file, mime) {
  return `data:${mime};base64,${readFileSync(path.join(ROOT, file)).toString("base64")}`;
}

const UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36";

async function inlineFontCss(href) {
  const css = await (await fetch(href, { headers: { "User-Agent": UA } })).text();
  const urls = [...new Set([...css.matchAll(/url\((https:\/\/[^)]+\.woff2)\)/g)].map((m) => m[1]))];
  const data = new Map(
    await Promise.all(
      urls.map(async (u) => {
        const buf = Buffer.from(await (await fetch(u)).arrayBuffer());
        return [u, `data:font/woff2;base64,${buf.toString("base64")}`];
      }),
    ),
  );
  return css.replace(/url\((https:\/\/[^)]+\.woff2)\)/g, (m, u) => `url(${data.get(u) ?? u})`);
}

function buildHtml({ t, text, logo, highway, fontCss }) {
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>
${fontCss}
:root{
  --background:${t.background}; --foreground:${t.foreground};
  --muted-foreground:${t["muted-foreground"]}; --accent:${t.accent};
  --accent-strong:${t["accent-strong"]}; --border:${t.border};
}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{background:var(--background);color:var(--foreground);font-family:"Inter",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.card{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:var(--background)}
.art{position:absolute;left:390px;top:0;width:810px;height:540px;overflow:hidden}
.art{background-size:cover;background-position:67% center}
.art::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,var(--background) 0%,rgba(250,249,245,.96) 12%,rgba(250,249,245,.72) 28%,rgba(250,249,245,.18) 57%,rgba(250,249,245,0) 100%)}
.content{position:absolute;left:0;top:0;width:1200px;height:630px;padding:64px 72px 54px;z-index:2}
.lockup{display:flex;align-items:center;gap:16px}
.mark{width:52px;height:52px;display:block}
.wordmark{font-family:"Source Serif 4",Georgia,serif;font-size:31px;font-weight:600;letter-spacing:-.025em}
.eyebrow{margin-top:92px;display:flex;align-items:center;gap:10px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:14px;font-weight:600;letter-spacing:.17em;text-transform:uppercase;color:var(--muted-foreground)}
.eyebrow::before{content:"";width:7px;height:7px;border-radius:99px;background:var(--accent)}
h1{margin-top:22px;max-width:590px;font-family:"Source Serif 4",Georgia,serif;font-size:68px;font-weight:500;line-height:1.02;letter-spacing:-.035em}
.tagline{margin-top:25px;max-width:500px;font-size:23px;line-height:1.48;color:var(--muted-foreground)}
.meta{margin-top:42px;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted-foreground)}
.rule{position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--border)}
</style></head>
<body><div class="card">
  <div class="art" style="background-image:url(${highway})"></div>
  <div class="content">
    <div class="lockup"><img class="mark" src="${logo}" alt=""><div class="wordmark">${text.brand}</div></div>
    <div class="eyebrow">Idle AI token network</div>
    <h1>${text.title}</h1>
    <p class="tagline">${text.tagline}</p>
    <div class="meta">tokenswitch.org · Claude · Codex · Gemini</div>
  </div>
  <div class="rule"></div>
</div></body></html>`;
}

const fontCss = await inlineFontCss(
  "https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&family=Inter:wght@400;500&family=JetBrains+Mono:wght@600&display=swap",
);

const html = buildHtml({
  t: tokens(),
  text: copy(),
  logo: dataUrl("public/tokenswitch-logo.png", "image/png"),
  highway: dataUrl("public/images/highway-router.webp", "image/webp"),
  fontCss,
});

const work = mkdtempSync(path.join(tmpdir(), "ts-og-"));
try {
  const page = path.join(work, "og.html");
  const shot = path.join(work, "og.png");
  writeFileSync(page, html);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--window-size=${W},${H}`,
      "--virtual-time-budget=10000",
      `--user-data-dir=${path.join(work, "profile")}`,
      `--screenshot=${shot}`,
      `file://${page}`,
    ],
    { stdio: "ignore" },
  );
  const png = readFileSync(shot);
  /* Social scrapers penalize heavy cards: re-encode to progressive jpeg
   * (~100 KB vs ~700 KB png). sharp ships with Next.js, so it is always
   * resolvable from the repo root after install. */
  let jpg = null;
  try {
    const { default: sharp } = await import("sharp");
    jpg = await sharp(png).jpeg({ quality: 85, progressive: true }).toBuffer();
  } catch {
    console.warn("sharp unavailable — falling back to uncompressed og.png; convert manually.");
  }
  if (jpg) {
    writeFileSync(path.join(ROOT, "public/og.jpg"), jpg);
    console.log(`og.jpg written — ${W}x${H}, ${(jpg.length / 1024).toFixed(0)} KB`);
  } else {
    writeFileSync(path.join(ROOT, "public/og.png"), png);
    console.log(`og.png written — ${W}x${H}, ${(png.length / 1024).toFixed(0)} KB`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
