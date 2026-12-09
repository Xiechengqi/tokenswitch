"use client";

import { useEffect } from "react";

/* Enforces the slide-deck contract the design promises: one wheel gesture
 * moves exactly one slide — never zero, never two. CSS mandatory snapping
 * alone cannot do this (small repeated deltas re-snap in place and trap the
 * reader), so wheel input inside the slide range is handled explicitly.
 *
 * Scope is deliberately narrow:
 * - desktop widths only, never with reduced-motion
 * - touch scrolling is untouched (no snap-type there anyway)
 * - pinch zoom (ctrlKey wheel) is untouched
 * - inside a slide taller than the viewport, scrolling stays free until the
 *   slide's own edge is reached
 * - past the last slide the footer scrolls natively
 * CSS scroll-snap remains as the fallback for keyboard, anchors and touch. */
export function SlideWheelController() {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!desktop.matches || reduce.matches) return;

    const LOCK_MS = 950;
    const THRESHOLD = 40;
    const ACCUM_WINDOW_MS = 260;
    let acc = 0;
    let accStart = 0;
    let lockUntil = 0;

    const slides = () =>
      Array.from(document.querySelectorAll<HTMLElement>(".home-slide")).map((el) => ({
        top: el.getBoundingClientRect().top + window.scrollY,
        bottom: el.getBoundingClientRect().top + window.scrollY + el.offsetHeight,
      }));

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.deltaY === 0) return;
      const list = slides();
      if (!list.length) return;

      const now = performance.now();
      const y = window.scrollY;
      const vh = window.innerHeight;
      const dir = e.deltaY > 0 ? 1 : -1;

      if (now < lockUntil) {
        // Inertia from the same gesture — swallow so one flick can't chain slides.
        e.preventDefault();
        return;
      }

      // Inside a taller-than-viewport slide, let native scrolling read through
      // it first; only its far edge turns the page.
      const current = list.reduce((accIdx, s, i) => (s.top <= y + 8 ? i : accIdx), 0);
      const cur = list[current];
      if (dir > 0 && cur.bottom - (y + vh) > 8) return;
      if (dir < 0 && y - cur.top > 8 && y + vh <= cur.bottom + 8) return;

      // Positional target: the next slide edge strictly beyond where we are.
      // This behaves correctly even when sitting in the footer or the hero gap.
      const target =
        dir > 0
          ? list.find((s) => s.top > y + 8)
          : [...list].reverse().find((s) => s.top < y - 8);

      if (!target) return; // boundary — hero top or the footer scroll natively

      // In slide mode every wheel input is ours: either it accumulates into
      // one slide turn, or it is eaten so the page cannot drift mid-slide.
      e.preventDefault();

      if (now - accStart > ACCUM_WINDOW_MS) acc = 0;
      acc += e.deltaY;
      accStart = now;
      if (Math.abs(acc) < THRESHOLD) return;

      acc = 0;
      lockUntil = now + LOCK_MS;
      window.scrollTo({ top: target.top, behavior: reduce.matches ? "auto" : "smooth" });
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  return null;
}
