"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Globe } from "lucide-react";
import type { Locale } from "@/lib/types";
import { LOCALES } from "@/lib/types";
import { switchLocalePath } from "@/lib/i18n";
import { cn } from "@/lib/cn";

/* Language menu — a menu-pattern disclosure: Enter/Space/↓ opens and focuses
 * the first item, ↑ the last, arrows cycle, Escape closes and refocuses the
 * trigger. The segmented pill it replaces cost too much nav width for a
 * choice readers make at most once. */
export function LocaleDropdown({
  locale,
  pathname,
  labels,
  ariaLabel,
  className,
}: {
  locale: Locale;
  pathname: string;
  labels: Record<Locale, string>;
  ariaLabel: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const focusItem = (i: number) => {
    itemRefs.current[(i + LOCALES.length) % LOCALES.length]?.focus();
  };

  const onButtonKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusItem(LOCALES.indexOf(locale)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusItem(LOCALES.length - 1));
    }
  };

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    const current = itemRefs.current.findIndex((el) => el === document.activeElement);
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        focusItem(current + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        focusItem(current - 1);
        break;
      case "Home":
        e.preventDefault();
        focusItem(0);
        break;
      case "End":
        e.preventDefault();
        focusItem(LOCALES.length - 1);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onButtonKeyDown}
        className={cn(
          "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground",
          "transition-colors duration-[var(--dur-fast)] ease-out hover:bg-muted/70 hover:text-foreground",
        )}
      >
        <Globe className="h-4 w-4" aria-hidden />
        <span>{labels[locale]}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-[var(--dur-fast)] ease-out",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open && (
        <ul
          role="menu"
          aria-label={ariaLabel}
          onKeyDown={onMenuKeyDown}
          className="absolute right-0 z-30 mt-1.5 w-36 rounded-xl border border-border bg-card p-1 shadow-lg animate-[select-in_var(--dur-fast)_var(--ease-out)]"
        >
          {LOCALES.map((l, i) => (
            <li key={l} role="none">
              <Link
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                role="menuitem"
                href={switchLocalePath(locale, l, pathname)}
                hrefLang={l}
                onClick={() => {
                  localStorage.setItem("tokenswitch-locale", l);
                  setOpen(false);
                }}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors duration-100 ease-out",
                  "hover:bg-muted/80 focus-visible:bg-muted/80",
                  l === locale ? "font-semibold text-foreground" : "text-foreground/85",
                )}
              >
                <span className="min-w-0 flex-1">{labels[l]}</span>
                {l === locale && <Check className="h-4 w-4 shrink-0 text-accent-strong" aria-hidden />}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
