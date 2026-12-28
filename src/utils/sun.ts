const RAD = Math.PI / 180;
/** Altitude of the sun's centre at sunrise: refraction plus half the solar disc. */
const HORIZON = -0.833;

/** The sun's latitude at the solstices. */
export const SOLSTICE_LAT = 23.436;

const wrap180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

/** Where the sun stands straight overhead (low-precision almanac series, good to about 0.01°). */
export function subsolarPoint(date: Date): { lat: number; lng: number } {
  const days = date.getTime() / 86_400_000 + 2440587.5 - 2451545;
  const meanLng = 280.46 + 0.9856474 * days;
  const anomaly = (357.528 + 0.9856003 * days) * RAD;
  const eclLng =
    (meanLng + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * RAD;
  const tilt = (23.439 - 0.0000004 * days) * RAD;
  const ra =
    Math.atan2(Math.cos(tilt) * Math.sin(eclLng), Math.cos(eclLng)) / RAD;
  const dec = Math.asin(Math.sin(tilt) * Math.sin(eclLng)) / RAD;
  const siderealDeg = 280.46061837 + 360.98564736629 * days;
  return { lat: dec, lng: wrap180(ra - siderealDeg) };
}

/** Longitudes where the sun is rising and setting along a latitude; null in polar day or night. */
export function dawnDusk(
  lat: number,
  date: Date
): { dawnLng: number; duskLng: number; dayHours: number } | null {
  const sun = subsolarPoint(date);
  const c =
    (Math.sin(HORIZON * RAD) - Math.sin(lat * RAD) * Math.sin(sun.lat * RAD)) /
    (Math.cos(lat * RAD) * Math.cos(sun.lat * RAD));
  if (c < -1 || c > 1) return null;
  const half = Math.acos(c) / RAD;
  return {
    dawnLng: wrap180(sun.lng - half),
    duskLng: wrap180(sun.lng + half),
    dayHours: (half * 2) / 15,
  };
}

/** Minutes until the next sunrise at a place, treating the sun's latitude as fixed for the day. */
export function minutesToSunrise(
  lat: number,
  lng: number,
  date: Date
): number | null {
  const d = dawnDusk(lat, date);
  // Dawn travels west at 15° an hour, so one degree is four minutes.
  return d && ((lng < d.dawnLng ? 0 : 360) + d.dawnLng - lng) * 4;
}

/** Compass bearing of sunrise at a latitude, given the sun's latitude that day. */
export function sunriseBearing(lat: number, sunLat: number): number | null {
  const c =
    (Math.sin(sunLat * RAD) - Math.sin(lat * RAD) * Math.sin(HORIZON * RAD)) /
    (Math.cos(lat * RAD) * Math.cos(HORIZON * RAD));
  return c < -1 || c > 1 ? null : Math.acos(c) / RAD;
}
