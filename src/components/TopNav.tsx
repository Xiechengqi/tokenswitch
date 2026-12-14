"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict, localePath } from "@/lib/i18n";
import { DOCS_URL } from "@/lib/constants";
import { BrandMark } from "./BrandMark";
import { LocaleDropdown } from "./LocaleDropdown";

export function TopNav({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: localePath(locale, "network"), label: t.nav.network },
    { href: localePath(locale, "model-hub"), label: t.nav.modelHub },
    { href: localePath(locale, "markets"), label: t.nav.markets },
    { href: localePath(locale, "earn"), label: t.nav.earn },
    { href: DOCS_URL, label: t.nav.docs, external: true },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-[var(--container)] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href={localePath(locale)}
          className="flex items-center gap-2.5 whitespace-nowrap font-heading text-xl font-medium tracking-[-0.01em]"
        >
          <BrandMark />
          {t.brand}
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-out hover:text-foreground"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-out hover:text-foreground"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LocaleDropdown
            locale={locale}
            pathname={pathname}
            labels={t.lang}
            ariaLabel={t.a11y.language}
            className="hidden sm:block"
          />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.a11y.closeMenu : t.a11y.menu}
            className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-border bg-transparent p-2 text-foreground transition-colors duration-[var(--dur-fast)] ease-out hover:bg-muted md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-border/70 bg-background md:hidden">
        <nav className="mx-auto flex max-w-[var(--container)] flex-col px-4 py-2 sm:px-6">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-border py-3 text-base font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href} className="border-b border-border py-3 text-base font-medium">
                {link.label}
              </Link>
            ),
          )}
          <div className="border-t border-border py-3 sm:hidden">
            <LocaleDropdown
              locale={locale}
              pathname={pathname}
              labels={t.lang}
              ariaLabel={t.a11y.language}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
