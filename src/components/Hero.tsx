"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict, localePath } from "@/lib/i18n";
import { HighwayScene } from "./HighwayScene";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section className="home-slide relative isolate overflow-hidden bg-background text-foreground">
        <HighwayScene />

        {/* Claude-style restraint: the illustration stays visible, while a warm
         * ivory veil creates one calm editorial column instead of a glass panel. */}
        <div
          aria-hidden
          className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(250,249,245,0.9)_0%,rgba(250,249,245,0.74)_38%,rgba(250,249,245,0.22)_68%,rgba(250,249,245,0)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(250,249,245,0)_0%,rgba(250,249,245,0.02)_58%,rgba(250,249,245,0.38)_100%)]"
        />

        <div className="relative z-10 mx-auto max-w-[var(--container)] px-4 sm:px-6">
          <div className="flex min-h-svh flex-col justify-center py-16 sm:py-20 lg:py-0">
            <div className="max-w-[42rem]">
              <div className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                <span>{t.atlas.heroEyebrow}</span>
              </div>

              <h1 className="mt-6 max-w-[12ch] font-heading text-[clamp(3.1rem,5.2vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.015em] text-foreground sm:mt-7">
                {t.hero.title}
              </h1>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="#install"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-transparent bg-foreground px-5 text-sm font-medium text-background transition-colors duration-[var(--dur-fast)] ease-out hover:bg-[#353531] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
                >
                  {t.hero.ctaJoin}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href={localePath(locale, "markets")}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-foreground/15 bg-background/45 px-5 text-sm font-medium text-foreground backdrop-blur-sm transition-[background-color,border-color] duration-[var(--dur-fast)] ease-out hover:border-foreground/30 hover:bg-background/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
                >
                  {t.hero.ctaMarkets}
                </Link>
              </div>

              <p className="mt-5 inline-block rounded-lg bg-background/70 px-2.5 py-1.5 text-sm font-medium text-foreground/75 backdrop-blur-sm">
                {t.hero.linuxNote}
              </p>
            </div>
          </div>
        </div>
      </section>
  );
}
