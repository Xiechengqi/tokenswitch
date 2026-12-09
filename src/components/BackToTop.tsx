"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/* Everywhere: inner pages after a short scroll, home once the first screen
 * (the hero slide) is left. On home the rail nav covers slide-to-slide jumps,
 * but nothing else gets the reader back to the top in one click. */
export function BackToTop({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);
  const isHome = pathname === "/" || /^\/(en|zh|ja)\/?$/.test(pathname);

  useEffect(() => {
    // Home: appear once the hero slide is behind (half a viewport of scroll
    // travel). Inner pages have no snap show, so a small fixed threshold is
    // enough — both rules end up close together in practice.
    const onScroll = () =>
      setVisible(window.scrollY > (isHome ? window.innerHeight * 0.5 : 640));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <button
      type="button"
      aria-label={t.a11y.backToTop}
      title={t.a11y.backToTop}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      className={cn(
        "fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-background/90 text-foreground shadow-md backdrop-blur transition-[opacity,transform,border-color] duration-[var(--dur-fast)] ease-out hover:border-foreground/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <ArrowUp className="h-4 w-4" aria-hidden />
    </button>
  );
}
