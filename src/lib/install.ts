import { officialName } from "./federation-directory.mjs";
import type { Region } from "./types";

/** Build the official one-line install command. Router URL equals the region base URL. */
export function buildInstallCommand(region: Region, email: string, password: string): string {
  const url = region.url;
  if (!officialName(url)) return "";
  const mail = email.trim() || "<Email>";
  const pass = password.trim() || "<Password>";
  const quote = (value: string) => "'" + value.replaceAll("'", "'\\''") + "'";
  return `curl -fsS ${url}/install-client.sh | bash -s -- ${url} ${quote(mail)} ${quote(pass)}`;
}

export function installCommandComplete(email: string, password: string): boolean {
  return email.trim().length > 0 && password.trim().length > 0;
}
