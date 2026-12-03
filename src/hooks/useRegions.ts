"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getBakedRegions } from "@/lib/regions";
import { freshRegions, loadDirectory, officialName } from "@/lib/federation-directory.mjs";
import type { Region } from "@/lib/types";

const empty: Region[] = [];
let rows = empty;
let visible = empty;
const subscribers = new Set<() => void>();
let timer: ReturnType<typeof setTimeout> | undefined;
let pending: Promise<void> | undefined;
let nextRefresh = 0;
const migrationKey = "tokenswitch_federation_directory_v1";
const baked = getBakedRegions();
let migrated = baked.source === "federation";

function publish(next: Region[]) {
  rows = next;
  if (
    next.length === visible.length &&
    next.every(
      (r, i) => r.peerId === visible[i].peerId && r.name === visible[i].name && r.url === visible[i].url,
    )
  )
    return;
  visible = next;
  for (const notify of subscribers) notify();
}

function schedule() {
  clearTimeout(timer);
  if (!subscribers.size || document.hidden) return;
  const expiry = Math.min(...rows.map((r) => (r.validUntil ?? 0) * 1000));
  timer = setTimeout(
    tick,
    Math.max(10, Math.min(expiry, pending ? Infinity : nextRefresh, Date.now() + 45_000) - Date.now()),
  );
}

function tick() {
  publish(freshRegions(rows));
  if (!document.hidden && !pending && Date.now() >= nextRefresh) {
    nextRefresh = Date.now() + 45_000;
    pending = loadDirectory(!migrated)
      .then((data) => {
        if (data?.source === "federation") {
          migrated = true;
          try {
            localStorage.setItem(migrationKey, "1");
          } catch {
            /* restricted storage */
          }
        }
        if (data) publish(freshRegions(data.regions));
      })
      .finally(() => {
        pending = undefined;
        schedule();
      });
  }
  schedule();
}
function focus() {
  if (!document.hidden) {
    nextRefresh = 0;
    tick();
  }
}
function subscribe(notify: () => void) {
  subscribers.add(notify);
  if (subscribers.size === 1) {
    try {
      migrated ||= localStorage.getItem(migrationKey) === "1";
    } catch {
      /* restricted storage */
    }
    if (!rows.length && nextRefresh === 0 && (!migrated || baked.source === "federation")) {
      publish(freshRegions(baked.regions));
    }
    window.addEventListener("focus", focus);
    document.addEventListener("visibilitychange", focus);
    tick();
  }
  return () => {
    subscribers.delete(notify);
    if (!subscribers.size) {
      clearTimeout(timer);
      window.removeEventListener("focus", focus);
      document.removeEventListener("visibilitychange", focus);
    }
  };
}
// Membership consumers do not re-probe every official origin just because a
// deadline was renewed. Timers above still follow the newest individual deadlines.
const current = () => visible;
const staticSnapshot = () => empty;
export function isCurrentInstallOrigin(origin: string): boolean {
  return (
    Boolean(officialName(origin)) &&
    rows.some((r) => r.url === origin && (r.validUntil ?? 0) * 1000 > Date.now())
  );
}

export function useRegions(includeCommunity = false): Region[] {
  const directory = useSyncExternalStore(subscribe, current, staticSnapshot);
  return useMemo(
    () => (includeCommunity ? directory : directory.filter((r) => officialName(r.url))),
    [directory, includeCommunity],
  );
}
