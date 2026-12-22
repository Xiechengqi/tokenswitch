"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/* Vertical scroll-progress rail for the home slide show. The fill tracks real
 * page scroll; dots sit at each slide's true scroll position and jump straight
 * to it. Desktop only — on small screens it would overlap content. */
export function SlideNav({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [stops, setStops] = useState<number[]>([]);
  const elsRef = useRef<HTMLElement[]>([]);

  const labels = [
    t.slideNav.overview,
    t.slideNav.network,
    t.slideNav.install,
    t.slideNav.validator,
    t.slideNav.how,
  ];

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(".home-slide"));
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (!els.length || max <= 0) return;
      elsRef.current = els;
      setStops(els.map((el) => clamp01((el.getBoundingClientRect().top + window.scrollY) / max)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const y = window.scrollY;
        setProgress(max > 0 ? clamp01(y / max) : 0);
        let idx = 0;
        elsRef.current.forEach((el, i) => {
          if (el.getBoundingClientRect().top <= window.innerHeight * 0.5) idx = i;
        });
        setActive(idx);
      });
    };
    measure();
    onScroll();
    const remeasure = window.setTimeout(measure, 1200);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(remeasure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const jump = useCallback((i: number) => {
    const el = elsRef.current[i];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY,
      behavior: reduce ? "auto" : "smooth",
    });
  }, []);

  if (!stops.length) return null;

  return (
    <nav
      aria-label={t.slideNav.label}
      className="fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 lg:block xl:left-6"
    >
      <div className="relative h-[min(46vh,380px)] w-px rounded-full bg-foreground/15">
        <div
          aria-hidden
          className="absolute left-0 top-0 w-px rounded-full bg-accent-strong transition-[height] duration-150 ease-out"
          style={{ height: `${progress * 100}%` }}
        />
        {stops.map((pos, i) => (
          <button
            key={labels[i]}
            type="button"
            aria-label={labels[i]}
            aria-current={active === i ? "true" : undefined}
            onClick={() => jump(i)}
            className="group absolute -left-[15px] flex h-8 w-8 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
            style={{ top: `calc(${(pos * 100).toFixed(2)}% - 16px)` }}
          >
            <span
              aria-hidden
              className={cn(
                "h-2 w-2 rounded-full border transition-[transform,background-color,border-color] duration-[var(--dur-fast)] ease-out",
                active === i
                  ? "scale-150 border-accent-strong bg-accent-strong"
                  : "border-foreground/30 bg-background group-hover:scale-125 group-hover:border-foreground/60",
              )}
            />
            <span className="pointer-events-none absolute left-6 whitespace-nowrap rounded-md border border-border bg-background/95 px-2 py-1 text-xs font-medium text-foreground opacity-0 shadow-sm backdrop-blur transition-opacity duration-[var(--dur-fast)] ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
              {labels[i]}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
