"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export type RegionSelectOption = {
  value: string;
  label: string;
  /** null = still probing */
  healthy: boolean | null;
  latencyMs: number | null;
  downLabel?: string;
};

/* A real listbox — the native <select> popup can't be styled and looked like
 * a system control dropped into the editorial install card. Focus stays on the
 * trigger (aria-activedescendant pattern): arrows move the active option,
 * Enter/Space commits, Escape closes, typeahead jumps. */
export function RegionSelect({
  value,
  options,
  onChange,
  ariaLabel,
}: {
  value: string;
  options: RegionSelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeaheadRef = useRef({ text: "", at: 0 });
  const uid = useId();

  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, activeIndex]);

  const openList = (index?: number) => {
    setActiveIndex(index ?? selectedIndex);
    setOpen(true);
  };

  const closeList = () => setOpen(false);

  const commit = (index: number) => {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    closeList();
    buttonRef.current?.focus();
  };

  const move = (delta: number) => {
    setActiveIndex((i) => (i + delta + options.length) % options.length);
  };

  const typeahead = (key: string) => {
    const now = performance.now();
    const buf = typeaheadRef.current;
    buf.text = now - buf.at < 600 ? buf.text + key : key;
    buf.at = now;
    const needle = buf.text.toLowerCase();
    const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(needle));
    if (hit >= 0) {
      if (!open) openList(hit);
      else setActiveIndex(hit);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === " " || e.key === "Enter") {
        e.preventDefault();
        openList();
      } else if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        typeahead(e.key);
      }
      return;
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        move(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        move(-1);
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        commit(activeIndex);
        break;
      case "Escape":
        e.preventDefault();
        closeList();
        break;
      case "Tab":
        closeList();
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) typeahead(e.key);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        aria-activedescendant={open ? `${uid}-option-${activeIndex}` : undefined}
        onClick={() => (open ? closeList() : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          "flex w-full items-center gap-2.5 rounded-xl border bg-background px-3 py-2.5 text-left text-sm text-foreground",
          "transition-[border-color] duration-[var(--dur-fast)] ease-out",
          open ? "border-accent" : "border-border hover:border-foreground/25",
        )}
      >
        <HealthDot healthy={selected?.healthy ?? null} />
        <span className="min-w-0 flex-1 truncate font-medium">{selected?.label ?? "…"}</span>
        {selected?.healthy && selected.latencyMs != null && (
          <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
            {selected.latencyMs}ms
          </span>
        )}
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-[var(--dur-fast)] ease-out",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>

      {open && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label={ariaLabel}
          className="absolute z-30 mt-1.5 max-h-64 w-full overflow-auto rounded-xl border border-border bg-card p-1 shadow-lg animate-[select-in_var(--dur-fast)_var(--ease-out)]"
        >
          {options.map((option, i) => {
            const isSelected = option.value === value;
            const isActive = i === activeIndex;
            return (
              <li
                key={option.value}
                id={`${uid}-option-${i}`}
                data-index={i}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => setActiveIndex(i)}
                onClick={() => commit(i)}
                className={cn(
                  "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors duration-100 ease-out",
                  isActive && "bg-muted/80",
                )}
              >
                <HealthDot healthy={option.healthy} />
                <span className={cn("min-w-0 flex-1 truncate", isSelected ? "font-semibold text-foreground" : "text-foreground/85")}>
                  {option.label}
                  {option.healthy === false && option.downLabel ? (
                    <span className="ml-1.5 text-xs font-normal text-muted-foreground">· {option.downLabel}</span>
                  ) : null}
                </span>
                {option.healthy && option.latencyMs != null && (
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                    {option.latencyMs}ms
                  </span>
                )}
                {isSelected && <Check className="h-4 w-4 shrink-0 text-accent-strong" aria-hidden />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function HealthDot({ healthy }: { healthy: boolean | null }) {
  return (
    <span
      aria-hidden
      className={cn(
        "h-2 w-2 shrink-0 rounded-full",
        healthy == null ? "bg-muted-foreground/40" : healthy ? "ts-heartbeat bg-quaternary" : "bg-secondary",
      )}
    />
  );
}
