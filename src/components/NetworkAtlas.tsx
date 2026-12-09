"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { useNetworkStats } from "@/hooks/useNetworkStats";
import { useRegions } from "@/hooks/useRegions";
import { cn } from "@/lib/cn";

/* A precision instrument panel rather than an illustration. The topology is
 * deliberately simple, but every part means something: the coral line is the
 * request route, the dashed green segment is the SSH reverse tunnel, and the
 * two packets are the request/response pair. */
export function NetworkAtlas({ locale, flush = false }: { locale: Locale; flush?: boolean }) {
  const t = getDict(locale);
  const stats = useNetworkStats();
  const regions = useRegions();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "80px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playState = inView ? "running" : "paused";
  const nodeLabel = "fill-[#45433f] font-mono text-[10px] font-semibold uppercase tracking-[0.16em]";

  return (
    <div
      ref={ref}
      className={cn(
        "overflow-hidden bg-card text-foreground",
        flush
          ? "h-full rounded-[1.5rem] border border-border lg:flex lg:min-h-0 lg:flex-col lg:rounded-none lg:border-0 lg:border-l"
          : "rounded-[1.5rem] border border-border",
      )}
    >
      <div className="flex h-12 items-center justify-between border-b border-border px-5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {t.atlas.eyebrow}
        </p>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/80">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              stats.isSnapshot === false ? "ts-heartbeat bg-quaternary" : "bg-[#77736b]",
            )}
            aria-hidden
          />
          {stats.isSnapshot === false ? t.stats.live : t.stats.snapshot}
        </span>
      </div>

      <div className="relative lg:flex lg:min-h-0 lg:flex-1 lg:items-center">
        <svg viewBox="0 0 640 420" className={cn("block h-auto w-full", flush && "lg:max-h-full")} aria-hidden="true">
          <defs>
            <radialGradient id="atlasGlow" cx="54%" cy="44%" r="62%">
              <stop offset="0%" stopColor="#d97757" stopOpacity="0.16" />
              <stop offset="62%" stopColor="#d97757" stopOpacity="0.055" />
              <stop offset="100%" stopColor="#d97757" stopOpacity="0" />
            </radialGradient>
            <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="640" height="420" fill="url(#atlasGlow)" />

          {/* coordinate lattice */}
          <g stroke="#141413" strokeOpacity="0.045" strokeWidth="1">
            {Array.from({ length: 7 }, (_, i) => (
              <line key={`v${i}`} x1={80 * i + 40} y1="0" x2={80 * i + 40} y2="420" />
            ))}
            {Array.from({ length: 5 }, (_, i) => (
              <line key={`h${i}`} x1="0" y1={70 * i + 35} x2="640" y2={70 * i + 35} />
            ))}
          </g>

          {/* fine contour lines */}
          <g fill="none" stroke="#141413" strokeOpacity="0.06" strokeWidth="0.8">
            <path d="M-40 72 C80 22 156 108 268 58 S476 10 690 58" />
            <path d="M-40 112 C92 62 176 142 296 100 S498 48 690 96" />
            <path d="M-40 154 C92 104 176 184 296 140 S498 88 690 136" />
            <path d="M-40 226 C98 172 184 244 318 204 S510 148 690 194" />
            <path d="M-40 268 C98 214 184 286 318 246 S510 190 690 236" />
            <path d="M-40 310 C112 256 204 326 342 286 S526 236 690 272" />
            <path d="M-40 382 C120 330 228 386 368 354 S540 314 690 340" />
          </g>

          {/* route halo + request route */}
          <path
            d="M78 292 C126 260 174 220 230 180 S332 178 382 210 S482 154 535 112"
            fill="none"
            stroke="#d97757"
            strokeOpacity="0.32"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M78 292 C126 260 174 220 230 180 S332 178 382 210 S482 154 535 112"
            fill="none"
            stroke="#d97757"
            strokeWidth="2.4"
            strokeLinecap="round"
            filter="url(#routeGlow)"
          />
          <path
            d="M382 210 C430 194 482 154 535 112"
            fill="none"
            stroke="#6f8f72"
            strokeWidth="2"
            strokeDasharray="4 8"
            strokeLinecap="round"
          />

          {/* moving packets — paused offscreen by IntersectionObserver */}
          <g className="atlas-packet" style={{ animationPlayState: playState }}>
            <circle r="5.5" fill="#d2a24d" />
            <circle r="11" fill="none" stroke="#d2a24d" strokeOpacity="0.24" strokeWidth="1.5" />
          </g>
          <g className="atlas-response" style={{ animationPlayState: playState }}>
            <circle r="4" fill="#6f8f72" />
          </g>

          {/* nodes */}
          <g strokeWidth="1.8">
            <circle cx="78" cy="292" r="9" fill="#fffdf8" stroke="#141413" />
            <circle cx="230" cy="180" r="9" fill="#fffdf8" stroke="#d97757" />
            <circle cx="382" cy="210" r="11" fill="#fffdf8" stroke="#d2a24d" />
            <circle cx="535" cy="112" r="9" fill="#fffdf8" stroke="#6f8f72" />
            <circle cx="535" cy="112" r="18" fill="none" stroke="#6f8f72" strokeOpacity="0.22" strokeWidth="1" />
          </g>

          <g className="hidden sm:block">
            <text x="78" y="326" textAnchor="middle" className={nodeLabel}>{t.atlas.consumer}</text>
            <text x="230" y="154" textAnchor="middle" className={nodeLabel}>{t.atlas.market}</text>
            <text x="382" y="244" textAnchor="middle" className={nodeLabel}>{t.atlas.router}</text>
            <text x="535" y="84" textAnchor="middle" className={nodeLabel}>{t.atlas.provider}</text>
            <text x="460" y="184" textAnchor="middle" className="fill-[#8b887f] font-mono text-[9px] uppercase tracking-[0.14em]">
              {t.atlas.tunnel}
            </text>
          </g>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1 border-t border-border px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:hidden">
        <span>{t.atlas.consumer}</span>
        <span>{t.atlas.market}</span>
        <span>{t.atlas.router}</span>
        <span>{t.atlas.provider}</span>
      </div>

      <div className="grid grid-cols-3 divide-x divide-border border-t border-border bg-muted/35 lg:mt-auto">
        <AtlasStat label={t.atlas.regions} value={regions.length || "—"} />
        <AtlasStat label={t.stats.shares} value={stats.sharesOnline ?? "—"} />
        <AtlasStat label={t.atlas.listings} value={stats.shareListings ?? "—"} />
      </div>
    </div>
  );
}

function AtlasStat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="px-3 py-4 sm:px-5">
      <p className="font-heading text-2xl font-semibold tabular-nums text-foreground">{value}</p>
      <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </p>
    </div>
  );
}
