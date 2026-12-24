import regionsData from "@/data/baked/regions.json";
import type { Locale, Region } from "./types";
import { loadDirectory, freshRegions, officialName } from "./federation-directory.mjs";

export interface BakedRegions {
  bakedAt: string;
  source?: string;
  regions: Region[];
  tokenMarketOrigins?: string[];
}

export function getBakedRegions(): BakedRegions {
  return regionsData as BakedRegions;
}

export function regionLabel(name: string, locale: Locale): string {
  const labels: Record<string, { en: string; zh: string; ja: string }> = {
    free: { en: "Free", zh: "免费", ja: "無料" },
    japan: { en: "Japan", zh: "日本", ja: "日本" },
    singapore: { en: "Singapore", zh: "新加坡", ja: "シンガポール" },
    hongkong: { en: "Hong Kong", zh: "香港", ja: "香港" },
    usa: { en: "United States", zh: "美国", ja: "アメリカ" },
  };
  const hit = labels[name.toLowerCase()];
  if (hit) return hit[locale];
  return name;
}

/** Only use this capability snapshot for a region still in the live directory. */
export function hasTokenMarket(region: Region): boolean {
  return !!officialName(region.url) && !!getBakedRegions().tokenMarketOrigins?.includes(region.url);
}

export function tokenMarketUrl(region: Region): string {
  return `${region.url.replace(/\/$/, "")}/token-market/`;
}

/** Client Market — where a seller leases out an online Client and a renter
 * takes it by the month. Like Share Market it is a module inside the router
 * (tokenswitch-router `src/online_client_market.rs`) served from the router's own host;
 * the former `market.<domain>` subdomain is retired and no longer resolves. */
export function clientMarketUrl(region: Region): string {
  return `${region.url.replace(/\/$/, "")}/client-market`;
}

/** Share Market is no longer a standalone service — it is a module inside the
 * router (tokenswitch-router `src/share_market.rs`), and its UI is a route on the
 * router's own dashboard rather than a `share-market.` subdomain. */
export function shareMarketUrl(region: Region): string {
  return `${region.url.replace(/\/$/, "")}/share-market`;
}

/** Public catalog endpoint for the same module. Anonymous reads are allowed
 * (`resolve_router_session` yields an Option), but the route is merged outside
 * the router's `public_cors_layer`, so a cross-origin browser fetch is still
 * blocked until CORS is extended to it. Callers degrade to the snapshot. */
export function shareMarketListingsUrl(region: Pick<Region, "url">): string {
  return `${region.url.replace(/\/$/, "")}/v1/share-market/listings`;
}

export function routerDashboardUrl(region: Region): string {
  return region.url;
}

export async function resolveDirectoryRegions(preferred?: Region[]): Promise<Region[]> {
  if (preferred) return preferred;
  const rows = (await loadDirectory(getBakedRegions().source !== "federation"))?.regions ?? getBakedRegions().regions;
  return freshRegions(rows);
}

/** Directory membership for public network aggregates. Installation trust remains
 * separate and is enforced by `buildInstallCommand` through `officialName`. */
export async function resolveRegions(preferred?: Region[]): Promise<Region[]> {
  return resolveDirectoryRegions(preferred);
}
