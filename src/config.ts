export const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

/** Without a key the app runs on its own globe and hides what only Google can answer. */
export const HAS_GOOGLE = GOOGLE_MAPS_API_KEY.length > 0;
