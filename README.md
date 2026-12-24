# TokenSwitch Website

Static marketing site for the [TokenSwitch](https://tokenswitch.org) network — built with **Next.js 15** (static export), TypeScript, and Tailwind CSS v4.

## Stack

- **Framework**: Next.js 15 (`output: "export"`) → GitHub Pages
- **Locales**: English (`/en/`), Chinese (`/zh/`), Japanese (`/ja/`)
- **Data**: Build-time baked snapshots + browser live refresh from the routers' public APIs

## Development

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm bake         # refresh src/data/baked/*.json only
pnpm build        # fact check + bake + static export → out/
pnpm typecheck
pnpm check:facts   # high-risk product-fact guard
```

## Data baking

`scripts/bake-data.mjs` fetches from live regions at build time (and daily via GitHub Actions cron):

| File | Source |
|------|--------|
| `regions.json` | Fresh directory snapshots from the Singapore and US Router seeds |
| `map-points.json` | Router `/v1/public/map-points` |
| `network-stats.json` | Router `/v1/public/network-stats` + `/v1/share-market/listings` |
| `usage.json` | Router `/v1/public/usage/global?period=24h`, summed across regions |
| `release.json` | GitHub releases API (`tokenswitch-client`) |

Metrics can fall back to a dated snapshot. Directory links expire at the observing Router's deadline, including when both seeds are unreachable.

## Live refresh (browser)

The browser refreshes membership every 45 seconds and on focus. Metrics refresh once a minute. Polling pauses while the tab is hidden.

- Region membership → `/v1/federation/directory` on `https://sgptokenswitch.cc` and `https://ustokenswitch.cc`. The site merges fresh identities and origins. Community-maintained operators appear on the Network page with detailed region cards.
- Official install sources and share statistics → the site-owned origin allowlist in `src/lib/federation-directory.mjs`. The install card and network share totals use currently listed official origins. During rollout, the site can list the two default seeds after individual legacy health checks. Other origins require a verified identity in a seed directory. When a browser cannot read an older seed's cross-origin 404, it checks its old health payload. Upgraded Routers report `federationVersion` even if they opt out.
- Map points & region health → router `/v1/public/map-points`, `/v1/healthz`, including listed community-maintained routers
- Network stats → router `/v1/public/network-stats` for official regions
- 24h token usage → router `/v1/public/usage/global?period=24h`, summed across every available listed region in the browser, including community-maintained routers

Map `clients[]` are country-centroid aggregates from the router; `clientCount` is the true active installation count.

Requires CORS on the router public routes (`public_cors_layer()` in `tokenswitch-router`).
`/v1/share-market/listings` sits outside that layer, so listing counts are baked at build time
only and are not refreshed in the browser. They count Share listings only.

The Markets page links to `/token-market/` for currently listed official origins that returned a JSON catalog at `GET /v1/token-market/models` during the build. The snapshot records only the matching origins in `regions.json`. A successful catalog check does not imply open orders, current capacity or a particular price. [Buyer guide](https://docs.tokenswitch.org/token-market/quickstart/) · [Seller guide](https://docs.tokenswitch.org/token-market/selling/) · [Owner guide](https://docs.tokenswitch.org/token-market/admission/)

A region running an older router build simply 404s on `/v1/public/usage/global`; it is reported
as *not reporting* — never as zero — and the usage panel labels the aggregate as partial.

## Deployment (GitHub Pages + Cloudflare)

### GitHub

1. Repository **Settings → Pages → Source**: **Deploy from a branch**
2. Branch: `gh-pages` / `/ (root)`
3. Push to `main` — workflow `.github/workflows/deploy.yml` builds `out/` and pushes to `gh-pages` with `CNAME=tokenswitch.org`
4. Enable **Enforce HTTPS** after the first deploy

### Cloudflare DNS

```
类型    名称    内容                      代理
CNAME   @       <user>.github.io          开启（橙云）
```

- SSL/TLS: **Full (strict)** (or per GitHub Pages docs)
- Optional: cache `_next/static/*` with long TTL; HTML short TTL

一次性迁移后的检查清单已移到 [`docs/operations/post-cutover-checklist.md`](docs/operations/post-cutover-checklist.md)。

## Project layout

```
src/
  app/[locale]/     # Static pages per locale
  components/       # UI + page sections
  data/baked/       # Build-time JSON snapshots
  hooks/            # Client data polling
  lib/              # i18n, regions, map-points, network-stats, seo
docs/operations/    # One-time operational checklists
scripts/bake-data.mjs
public/CNAME        # tokenswitch.org
```

## Related repos

| Component | Repository |
|-----------|------------|
| Client (`tokenswitch-client`) | [xiechengqi/tokenswitch-client](https://github.com/xiechengqi/tokenswitch-client) |
| Router | [xiechengqi/tokenswitch-router](https://github.com/xiechengqi/tokenswitch-router) |
| Token Market / Share Market / Client Market / voucher market | modules inside `tokenswitch-router` (`src/token_market/`, `src/share_market.rs`, `src/online_client_market.rs`, `src/market_vouchers.rs`) — no repo of their own |
| Docs | [tokenswitch-docsify](https://github.com/Xiechengqi/tokenswitch-docsify) → docs.tokenswitch.org |

## License

See repository license file.
