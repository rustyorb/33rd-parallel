/** Set by the server's /config.js, which the page loads first. */
export const GOOGLE_MAPS_API_KEY =
  (window as { GOOGLE_MAPS_API_KEY?: string }).GOOGLE_MAPS_API_KEY ?? '';

/** Without a key the app runs on its own globe and hides what only Google can answer. */
export const HAS_GOOGLE = GOOGLE_MAPS_API_KEY.length > 0;
