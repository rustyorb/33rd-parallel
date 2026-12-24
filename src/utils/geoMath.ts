import * as THREE from 'three';

export const BAND_MIN_LAT = 32.0;
export const BAND_CENTER_LAT = 33.0;
export const BAND_MAX_LAT = 34.0;

export const EARTH_RADIUS_KM = 6371;
// Circumference along the 33rd parallel north: 2 * pi * R * cos(33°) ≈ 33,574 km
export const PARALLEL_33_CIRCUMFERENCE_KM = Math.round(
  2 * Math.PI * EARTH_RADIUS_KM * Math.cos((BAND_CENTER_LAT * Math.PI) / 180)
);

/**
 * Convert geographic (lat, lng) in degrees to Three.js right-handed Cartesian coordinates
 * matching standard equirectangular UV sphere mapping.
 *
 * UV mapping on THREE.SphereGeometry:
 *   u = 0 -> lng = -180°, u = 0.5 -> lng = 0°, u = 1 -> lng = +180°
 *   phi = (90 - lat) * deg2rad
 *   theta = (lng + 180) * deg2rad
 */
export function latLngToVector3(
  lat: number,
  lng: number,
  radius: number,
  target = new THREE.Vector3()
): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lng + 180);

  const sinPhi = Math.sin(phi);
  const x = -radius * sinPhi * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * sinPhi * Math.sin(theta);

  return target.set(x, y, z);
}

/**
 * Inverse of latLngToVector3: convert a point on (or near) a sphere to { lat, lng } in degrees.
 */
export function vector3ToLatLng(point: THREE.Vector3): { lat: number; lng: number } {
  const len = point.length();
  if (len === 0) return { lat: 0, lng: 0 };

  const nx = point.x / len;
  const ny = THREE.MathUtils.clamp(point.y / len, -1, 1);
  const nz = point.z / len;

  const lat = 90 - THREE.MathUtils.radToDeg(Math.acos(ny));
  // x = -sinPhi * cos(theta), z = sinPhi * sin(theta) => atan2(z, -x) = theta
  let theta = THREE.MathUtils.radToDeg(Math.atan2(nz, -nx));
  if (theta < 0) theta += 360;
  let lng = theta - 180;
  if (lng > 180) lng -= 360;
  if (lng < -180) lng += 360;

  return { lat, lng };
}

export function isInsideBand(lat: number): boolean {
  return lat >= BAND_MIN_LAT && lat <= BAND_MAX_LAT;
}

export function clampLatToBand(lat: number): number {
  return Math.max(BAND_MIN_LAT, Math.min(BAND_MAX_LAT, lat));
}

export function normalizeLng(lng: number): number {
  let wrapped = ((lng + 180) % 360 + 360) % 360 - 180;
  if (wrapped === -180) wrapped = 180;
  return wrapped;
}

/**
 * Great-circle Haversine distance in kilometers between two coordinates.
 */
export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return 2 * EARTH_RADIUS_KM * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * North/South offset from exact 33.00°N in kilometers.
 */
export function offsetFrom33Km(lat: number): { km: number; label: string } {
  const diffDeg = lat - BAND_CENTER_LAT;
  const km = diffDeg * 111.32;
  const absKm = Math.abs(km);
  if (absKm < 0.5) {
    return { km: 0, label: 'Directly on 33°00′N' };
  }
  const dir = km > 0 ? 'N' : 'S';
  return {
    km,
    label: `${absKm.toFixed(1)} km ${dir} of 33°N`,
  };
}

/**
 * Format decimal degrees into clean DMS notation: 33°15′15″N
 */
export function formatDMS(value: number, axis: 'lat' | 'lng'): string {
  const abs = Math.abs(value);
  const deg = Math.floor(abs);
  const minFloat = (abs - deg) * 60;
  const min = Math.floor(minFloat);
  const sec = Math.round((minFloat - min) * 60);

  const adjSec = sec === 60 ? 0 : sec;
  const adjMin = sec === 60 ? min + 1 : min;
  const finalMin = adjMin === 60 ? 0 : adjMin;
  const finalDeg = adjMin === 60 ? deg + 1 : deg;

  const hemi =
    axis === 'lat' ? (value >= 0 ? 'N' : 'S') : value >= 0 ? 'E' : 'W';

  return `${finalDeg}°${String(finalMin).padStart(2, '0')}′${String(adjSec).padStart(2, '0')}″${hemi}`;
}

export function formatCoordPair(lat: number, lng: number): string {
  return `${formatDMS(lat, 'lat')} · ${formatDMS(lng, 'lng')}`;
}

export function formatDecimalCoords(lat: number, lng: number): string {
  const latH = lat >= 0 ? 'N' : 'S';
  const lngH = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latH}, ${Math.abs(lng).toFixed(4)}°${lngH}`;
}

export function formatElevation(meters: number | null): string {
  if (meters === null || Number.isNaN(meters)) return '—';
  const rounded = Math.round(meters);
  const feet = Math.round(meters * 3.28084);
  const sign = rounded > 0 ? '+' : '';
  return `${sign}${rounded.toLocaleString()} m (${sign}${feet.toLocaleString()} ft)`;
}

/**
 * Convert longitude (-180..180) to fraction 0..1 on the circumglobal strip
 * starting at 180°W (0) -> 0° (0.5) -> 180°E (1).
 */
export function lngToStripPercent(lng: number): number {
  return ((normalizeLng(lng) + 180) / 360) * 100;
}

/**
 * Estimate rough solar local time offset from UTC based on longitude.
 */
export function solarOffsetLabel(lng: number): string {
  const hours = Math.round(lng / 15);
  if (hours === 0) return 'UTC±0';
  return hours > 0 ? `UTC+${hours}` : `UTC${hours}`;
}
