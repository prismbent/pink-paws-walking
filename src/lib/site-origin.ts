/** Confirmed production origin. VITE_SITE_URL can override this for a future domain change. */
export const defaultSiteUrl = "https://nerds4dogs.com";

export function normalizeSiteUrl(value: string): string {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("VITE_SITE_URL must be an HTTPS origin without a path, query, or credentials.");
  }
  return url.origin;
}