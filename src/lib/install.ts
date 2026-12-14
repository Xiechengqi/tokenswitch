import { officialName } from "./federation-directory.mjs";
import type { Region } from "./types";

/** Build the official one-line install command. New installations sign in through
 * the Router console by default, so the command carries only the Router URL and
 * the owner email — never a local Web password. */
export function buildInstallCommand(region: Region, email: string): string {
  const url = region.url;
  if (!officialName(url)) return "";
  const mail = email.trim() || "<Email>";
  const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
  return `curl -fsS ${url}/install-client.sh | bash -s -- ${url} ${quote(mail)}`;
}

export function installCommandComplete(email: string): boolean {
  return email.trim().length > 0;
}
