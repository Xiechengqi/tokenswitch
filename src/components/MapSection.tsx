"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict, localePath } from "@/lib/i18n";
import { LiveAtlasMap } from "./LiveAtlasMap";
import { Button } from "./ui/Button";
import { useMapPoints } from "@/hooks/useMapPoints";
import { useNetworkStats } from "@/hooks/useNetworkStats";
import { useNetworkUsage } from "@/hooks/useNetworkUsage";
import { formatCompactTokens, formatFullTokens } from "@/lib/usage";
import { cn } from "@/lib/cn";
import type { ClientAnimState } from "@/lib/animation";
import type { ServerPoint } from "@/lib/types";

/* Live-network slide: the old separate stats strip and the map merged into one
 * full-viewport story slide right after the hero. The map is the visual; the
 * metrics are a compact ledger beside it. */
export function MapSection({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const router = useRouter();
  const networkStats = useNetworkStats();
  const usage = useNetworkUsage();
  const [counts, setCounts] = useState({
    clients: 0,
    servers: 0,
    regions: 0,
    isSnapshot: true,
  });
  const [servers, setServers] = useState<ServerPoint[]>([]);
  const [clients, setClients] = useState<ClientAnimState[]>([]);

  const handleUpdate = useCallback(
    (data: {
      clientCount: number;
      servers: ServerPoint[];
      regions: unknown[];
      clients: ClientAnimState[];
      isSnapshot?: boolean;
    }) => {
      setCounts({
        clients: data.clientCount || 0,
        servers: data.servers.length,
        regions: data.regions.length,
        isSnapshot: data.isSnapshot ?? true,
      });
      setServers(data.servers);
      setClients(data.clients);
    },
    [],
  );

  useMapPoints(handleUpdate);

  const isSnapshot = counts.isSnapshot || networkStats.isSnapshot !== false;
  const shares = networkStats.sharesOnline != null ? networkStats.sharesOnline : null;
  const tokens = usage.regionsReporting > 0 ? usage.totalTokens : null;

  const stats: { label: string; value: string | number; title?: string }[] = [
    { label: t.stats.regions, value: counts.regions },
    { label: t.stats.servers, value: counts.servers },
    { label: t.stats.connections, value: counts.clients },
    ...(shares != null ? [{ label: t.stats.shares, value: shares }] : []),
    ...(tokens != null
      ? [
          {
            label: t.usage.title,
            value: formatCompactTokens(tokens),
            title: formatFullTokens(tokens),
          },
        ]
      : []),
  ];

  return (
    <section className="home-slide relative min-h-svh overflow-hidden border-b border-border/60 bg-background">
      {/* the generated atlas is the slide background; router diamonds inside
       * stay interactive through the pointer-events-none veil */}
      <LiveAtlasMap
        locale={locale}
        servers={servers}
        clients={clients}
        usageByRegion={usage.byRegion}
        statsByRegion={networkStats.byRegion}
        onSelectRegion={(region) => {
          router.push(`${localePath(locale, "network")}?region=${encodeURIComponent(region)}`);
        }}
      />

      {/* the atlas artwork is deliberately low-contrast, so text sits directly
       * on it — only a shallow paper fade at the very bottom lifts the stats
       * row, keeping the Americas and every continent at full strength */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(250,249,245,0)_58%,rgba(250,249,245,0.5)_84%,rgba(250,249,245,0.78)_100%)]"
      />

      {/* single bottom strip: title cell + inline stat cells + CTA in one row,
       * wrapping to a compact grid on small screens */}
      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[var(--container)] items-end px-4 pb-7 sm:px-6 sm:pb-9">
        <div className="flex w-full flex-wrap items-end gap-x-9 gap-y-5">
          <div className="mr-auto">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isSnapshot ? "bg-muted-foreground/50" : "ts-heartbeat bg-quaternary",
                )}
                aria-hidden
              />
              {isSnapshot ? t.stats.snapshot : t.stats.live}
            </span>
            <h2 className="mt-1.5 font-heading text-3xl font-medium leading-none [overflow-wrap:anywhere] sm:text-4xl">
              {t.map.title}
            </h2>
            <p className="mt-2 max-w-56 text-xs leading-5 text-muted-foreground">{t.map.subtitle}</p>
            <details className="group mt-4 max-w-md rounded-xl border border-foreground/10 bg-background/55 backdrop-blur-[2px] open:bg-background/75">
                      <summary className="cursor-pointer list-none px-3.5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-out hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong [&::-webkit-details-marker]:hidden">
                        {t.slideDetails.moreLabel}
                      </summary>
                      <p className="border-t border-foreground/10 px-3.5 py-3 text-xs leading-6 text-muted-foreground">
                        {t.slideDetails.map}
                      </p>
                    </details>
          </div>

          <p className="sr-only">
            {t.map.title}: {counts.regions} {t.stats.regions}, {counts.servers} {t.stats.servers},{" "}
            {counts.clients} {t.stats.connections}. {t.slideDetails.map}
          </p>
          <dl className="flex flex-wrap items-end gap-x-7 gap-y-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dd className="order-1 font-heading text-xl font-medium leading-none tabular-nums sm:text-2xl" title={stat.title}>
                  {stat.value}
                </dd>
                <dt className="order-2 whitespace-nowrap text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="pb-0.5">
            <Button href={localePath(locale, "network")} variant="secondary">
              {t.nav.network}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
