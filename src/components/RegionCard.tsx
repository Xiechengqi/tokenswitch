"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Locale, Region } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import {
  clientMarketUrl,
  hasTokenMarket,
  tokenMarketUrl,
  regionLabel,
  routerDashboardUrl,
  shareMarketUrl,
} from "@/lib/regions";
import { probeRegionHealth } from "@/lib/map-points";
import { formatCompactTokens, formatFullTokens } from "@/lib/usage";
import { cn } from "@/lib/cn";

export function RegionCard({
  id,
  locale,
  region,
  lat,
  lon,
  clientsOnline,
  tokens24h,
  selected,
  onSelect,
}: {
  id?: string;
  locale: Locale;
  region: Region;
  lat?: number;
  lon?: number;
  clientsOnline?: number;
  /** Null when the region did not report — the line is dropped rather than
   * rendered as a zero. */
  tokens24h?: number | null;
  selected?: boolean;
  onSelect?: () => void;
}) {
  const t = getDict(locale);
  const [health, setHealth] = useState<{ healthy: boolean; latencyMs: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    void probeRegionHealth(region.url).then((result) => {
      if (!cancelled) setHealth(result);
    });
    return () => {
      cancelled = true;
    };
  }, [region.url]);

  const coords =
    lat != null && lon != null
      ? `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(2)}°${lon >= 0 ? "E" : "W"}`
      : null;

  const links = [
    { label: t.network.dashboard, href: routerDashboardUrl(region) },
    ...(hasTokenMarket(region) ? [{ label: t.marketsPage.tokenTitle, href: tokenMarketUrl(region) }] : []),
    { label: t.network.clientMarket, href: clientMarketUrl(region) },
    { label: t.network.shareMarket, href: shareMarketUrl(region) },
  ];

  return (
    <div
      id={id}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onClick={onSelect}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      className={cn(
        "rounded-2xl border border-border bg-card p-6 transition-[border-color] duration-[var(--dur-base)] ease-out",
        selected && "border-accent bg-accent/5",
        onSelect && "cursor-pointer hover:border-accent",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "h-2.5 w-2.5 rounded-full",
                health == null
                  ? "bg-muted-foreground/40"
                  : health.healthy
                    ? "bg-quaternary"
                    : "bg-secondary",
              )}
            />
            <span className="text-xs font-medium text-muted-foreground">
              {health == null ? "…" : health.healthy ? t.network.healthy : t.network.down}
              {health?.latencyMs != null ? ` · ${health.latencyMs}ms` : ""}
            </span>
          </div>
          <h3 className="mt-3 font-heading text-2xl font-medium">{regionLabel(region.name, locale)}</h3>
          {coords && <p className="mt-1 font-mono text-xs text-muted-foreground">{coords}</p>}
          <p className="mt-1 text-sm text-muted-foreground">{region.domain}</p>
          {clientsOnline != null && (
            <p className="mt-3 text-sm">
              {t.network.clients}: <b>{clientsOnline}</b>
            </p>
          )}
          {tokens24h != null && (
            <p className="mt-1 text-sm">
              {t.network.tokens24h}:{" "}
              <b className="tabular-nums" title={formatFullTokens(tokens24h)}>
                {formatCompactTokens(tokens24h)}
              </b>
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" onClick={(e) => e.stopPropagation()}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-border px-3 py-1.5 text-xs font-medium transition-colors duration-[var(--dur-fast)] ease-out hover:border-accent hover:bg-accent/5"
          >
            {link.label}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ))}
      </div>
    </div>
  );
}
