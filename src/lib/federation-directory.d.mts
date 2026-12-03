import type { Region } from "./types";
export const directorySeeds: string[];
export function officialName(origin: string): string | undefined;
export function loadDirectory(
  allowLegacy: boolean,
): Promise<{ source: "federation" | "legacy"; regions: Region[] } | null>;
export function freshRegions(rows: Region[], time?: number): Region[];
