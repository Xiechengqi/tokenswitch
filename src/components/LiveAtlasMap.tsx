"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type {
  Locale,
  RegionNetworkStats,
  RegionUsage,
  ServerPoint,
} from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { regionLabel } from "@/lib/regions";
import { updateAnimationStates, type ClientAnimState } from "@/lib/animation";
import { formatCompactTokens } from "@/lib/usage";
import { cn } from "@/lib/cn";

/* The base map is a generated atlas backdrop, not a mathematically exact
 * projection — x/y are linear equirectangular fits calibrated by eye against
 * the artwork's actual continent placement. Markers only need to land in the
 * right part of the world for the live readout to be truthful. */
const W = 1200;
const H = 800;
/* Calibrated against the artwork by weighted least squares over control
 * cities, then verified by zoom inspection. */
const FIT = {
  // x = (lon + 180) / 360 * W * xScale + xOff  (image px)
  xScale: 0.9816,
  xOff: -62.4,
  // y = (90 - lat) / 180 * H * yScale + yOff
  yScale: 1.2517,
  yOff: 27.5,
};

/* Zonal distortion of the artwork: measured against coastline features, the
 * Americas sit ~24px (of 1536) east of the affine fit and East Asia ~24px west,
 * while Europe/Africa are accurate. Piecewise-linear longitude correction,
 * tapering to zero over the open Pacific and Atlantic. */
const X_WARP: Array<[number, number]> = [
  // [longitude, x shift as fraction of image width]
  [-180, 0],
  [-118.24, -0.0156],
  [-77.49, -0.0156],
  [-30, 0],
  [60, 0],
  [101.69, 0.0156],
  [139.69, 0.0156],
  [180, 0],
];

function xWarp(lon: number): number {
  for (let i = 1; i < X_WARP.length; i++) {
    if (lon <= X_WARP[i][0]) {
      const [l0, c0] = X_WARP[i - 1];
      const [l1, c1] = X_WARP[i];
      return c0 + ((lon - l0) / (l1 - l0)) * (c1 - c0);
    }
  }
  return 0;
}

function project(lat: number, lon: number): [number, number] {
  return [
    ((lon + 180) / 360) * W * FIT.xScale + FIT.xOff + xWarp(lon) * W,
    ((90 - lat) / 180) * H * FIT.yScale + FIT.yOff,
  ];
}

/* Full-bleed live atlas: the generated map is the slide background itself.
 * Markers must track object-cover cropping exactly, so the cover geometry is
 * replicated manually — an inner box sized and offset like the cropped image,
 * with all markers positioned in percent of that box. Two deliberately
 * different marker languages: routers are coral diamonds with a slow pulse
 * ring and a data popover (fixed infrastructure), clients are small sage
 * dots that breathe in and out (ephemeral connections). */
export function LiveAtlasMap({
  locale,
  servers,
  clients,
  usageByRegion = [],
  statsByRegion = [],
  className,
  onSelectRegion,
}: {
  locale: Locale;
  servers: ServerPoint[];
  clients: ClientAnimState[];
  usageByRegion?: RegionUsage[];
  statsByRegion?: RegionNetworkStats[];
  className?: string;
  onSelectRegion?: (region: string) => void;
}) {
  const t = getDict(locale);
  const containerRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ iw: number; ih: number; ox: number; oy: number } | null>(null);
  const clientsRef = useRef<ClientAnimState[]>([]);
  const [, setTick] = useState(0);
  clientsRef.current = clients;

  /* object-cover geometry: scale = max(cw/W, ch/H), centered crop. */
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const cw = el.clientWidth;
      const ch = el.clientHeight;
      if (!cw || !ch) return;
      const scale = Math.max(cw / W, ch / H);
      const iw = W * scale;
      const ih = H * scale;
      setBox({ iw, ih, ox: (cw - iw) / 2, oy: (ch - ih) * 0.42 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* The client anim states mutate in place; a lightweight rAF keeps enter/exit
   * transitions truthful — but only ticks while a transition is active. */
  useEffect(() => {
    let raf = 0;
    let last = 0;
    const loop = (ts: number) => {
      const dt = ts - (last || ts);
      last = ts;
      const list = clientsRef.current;
      if (list.length) {
        const before = list.length;
        updateAnimationStates(list, ts, dt);
        if (list.length !== before || list.some((c) => c.enterProgress < 1 || c.exiting)) {
          setTick((n) => n + 1);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Fallback per-region client totals from the country-aggregated points.
  const clientSumByRegion = new Map<string, number>();
  for (const c of clients) {
    clientSumByRegion.set(c.region, (clientSumByRegion.get(c.region) ?? 0) + c.count);
  }

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      role="img"
      aria-label={t.map.title}
    >
      <div
        className="absolute"
        style={
          box
            ? { width: box.iw, height: box.ih, left: box.ox, top: box.oy }
            : { inset: 0 }
        }
      >
        <img
          src="/images/world-atlas-base.webp"
          alt=""
          width={W}
          height={H}
          className={cn("absolute inset-0 h-full w-full", !box && "object-cover")}
          draggable={false}
        />

        {box && (
          <>
            {/* clients — ephemeral sage dots */}
            {clients.map((c) => {
              const [x, y] = project(c.lat, c.lon);
              const scale = c.exiting ? 1 - c.exitProgress : c.enterProgress;
              const size = Math.min(12, 6 + c.count * 1.5);
              return (
                <span
                  key={c.key}
                  aria-hidden
                  className="atlas-client-dot absolute rounded-full bg-quaternary"
                  style={{
                    left: `${(x / W) * 100}%`,
                    top: `${(y / H) * 100}%`,
                    width: size,
                    height: size,
                    opacity: 0.4 + 0.6 * scale,
                    transform: `translate(-50%, -50%) scale(${Math.max(0.01, scale)})`,
                  }}
                />
              );
            })}

            {/* routers — coral diamonds with pulse ring + data popover */}
            {servers.map((s) => {
              const [x, y] = project(s.lat, s.lon);
              const xn = x / W;
              const yn = y / H;
              const label = regionLabel(s.region, locale);
              const clientTotal = s.clientCount ?? clientSumByRegion.get(s.region) ?? null;
              const shares = statsByRegion.find((r) => r.region === s.region)?.sharesOnline ?? null;
              const usage = usageByRegion.find((r) => r.region === s.region);
              const tokens = usage?.reporting ? usage.totalTokens : null;
              // Cards extend rightward (reading direction); markers near the
              // right edge flip left to stay inside the frame.
              const flip = xn > 0.8;
              const rows: { label: string; value: string }[] = [
                // absence from the country aggregate means zero, but a router
                // that never answered is unknown — rendered as an en dash
                { label: t.stats.connections, value: String(clientTotal ?? 0) },
                { label: t.stats.shares, value: shares != null ? String(shares) : "–" },
                { label: t.usage.title, value: tokens != null ? formatCompactTokens(tokens) : "–" },
              ];
              const a11y = rows.length ? `${label} — ${rows.map((r) => `${r.label} ${r.value}`).join(", ")}` : label;
              return (
                <button
                  key={s.url}
                  type="button"
                  aria-label={a11y}
                  onClick={() => onSelectRegion?.(s.region)}
                  className="group pointer-events-auto absolute flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
                  style={{
                    left: `${xn * 100}%`,
                    top: `${yn * 100}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <span aria-hidden className="atlas-router-ring absolute rounded-full border border-accent-strong/70" />
                  <span
                    aria-hidden
                    className="relative block h-3.5 w-3.5 rotate-45 rounded-[2px] border border-background bg-accent-strong shadow-[0_0_0_2.5px_rgba(250,249,245,0.9)] transition-transform duration-[var(--dur-fast)] ease-out group-hover:scale-125"
                  />
                  {/* always-on compact readout, tightened to text-[10px] rows;
                   * hidden on small screens where the crop rarely shows routers */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute top-1/2 z-10 hidden -translate-y-1/2 lg:block",
                      flip ? "right-[calc(100%+7px)]" : "left-[calc(100%+7px)]",
                    )}
                  >
                    <span className="relative block w-max rounded-md border border-foreground/15 bg-[#fdf9ec]/92 px-2.5 pb-1.5 pt-2 text-left shadow-[0_1px_5px_rgba(20,20,19,0.14)] backdrop-blur-[2px]">
                      {/* leader line bridging the gap to the diamond */}
                      <span
                        className={cn(
                          "absolute top-1/2 h-px w-[7px] bg-foreground/25",
                          flip ? "-right-[7px]" : "-left-[7px]",
                        )}
                      />
                      <span className="block font-heading text-xs font-medium leading-none text-foreground">{label}</span>
                      <span className="mt-1.5 block space-y-[3px]">
                        {rows.map((row) => (
                          <span key={row.label} className="flex items-baseline justify-between gap-3 leading-none">
                            <span className="text-[9px] uppercase tracking-[0.08em] text-muted-foreground">{row.label}</span>
                            <span className="text-[11px] font-semibold tabular-nums text-foreground">{row.value}</span>
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}


          </>
        )}
      </div>
      {/* legend lives outside the cover-cropped box so cropping never eats it */}
      <div className="absolute right-3 top-20 z-[2] flex items-center gap-4 rounded-full border border-foreground/10 bg-background/80 px-3 py-1.5 text-[11px] font-medium text-muted-foreground backdrop-blur-sm">
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="block h-2 w-2 rotate-45 rounded-[1px] bg-accent-strong" />
          {t.map.legendServer}
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="block h-2 w-2 rounded-full bg-quaternary" />
          {t.map.legendClient}
        </span>
      </div>
    </div>
  );
}
