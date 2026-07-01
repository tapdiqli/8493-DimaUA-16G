/**
 * Click-ID (GCLID) tracking helpers.
 * Captures gclid from the landing URL, persists it, and appends to partner URLs.
 */

export const GCLID_KEYS = ["gclid", "wbraid", "gbraid"] as const;
export const GCLID_STORAGE_KEY = "ucr7_gclid";

export function appendGclid(partnerUrl: string, gclid?: string | null): string {
  if (!gclid) return partnerUrl;

  const [base, hash = ""] = partnerUrl.split("#");
  const tracked = `${base}${encodeURIComponent(gclid)}`;

  return hash ? `${tracked}#${hash}` : tracked;
}

export function readGclidFromSearch(search: string): string | null {
  const params = new URLSearchParams(search);
  for (const key of GCLID_KEYS) {
    const value = params.get(key);
    if (value) return value;
  }
  return null;
}
