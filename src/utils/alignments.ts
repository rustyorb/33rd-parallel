import { AtlasSite, CircuitId } from '../types/atlas';
import { EARTH_RADIUS_KM } from './geoMath';

/** Unit vector in an Earth-fixed frame: x → 0°E, y → 90°E, z → North Pole. */
export type Vec3 = [number, number, number];

const RAD = Math.PI / 180;

/** Sites closer together than this are one place on a line, so Rome is not counted four times. */
export const SAME_PLACE_KM = 40;

export interface LineHit {
  site: AtlasSite;
  /** Other atlas sites at the same place (within SAME_PLACE_KM). */
  also: AtlasSite[];
  /** Degrees travelled along the line from its first place. */
  alongDeg: number;
  /** Perpendicular distance from the line. */
  offKm: number;
}

export interface AtlasLine {
  id: string;
  title: string;
  pole: Vec3;
  /** Point on the line under the first hit, and the direction of travel there. */
  start: Vec3;
  forward: Vec3;
  hits: LineHit[];
  circuits: CircuitId[];
  /** Degrees between the first and last place. */
  spanDeg: number;
}

export function toVec(lat: number, lng: number): Vec3 {
  const c = Math.cos(lat * RAD);
  return [c * Math.cos(lng * RAD), c * Math.sin(lng * RAD), Math.sin(lat * RAD)];
}

export function toLatLng(v: Vec3): { lat: number; lng: number } {
  return {
    lat: Math.atan2(v[2], Math.hypot(v[0], v[1])) / RAD,
    lng: Math.atan2(v[1], v[0]) / RAD,
  };
}

export const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

export function normalize(v: Vec3): Vec3 {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}

/** Angle in degrees between two unit vectors, accurate at both 0° and 180°. */
export function angleDeg(a: Vec3, b: Vec3): number {
  const c = cross(a, b);
  return Math.atan2(Math.hypot(c[0], c[1], c[2]), dot(a, b)) / RAD;
}

/** The point `deg` degrees along a line from its start. */
export function pointOnLine(
  line: Pick<AtlasLine, 'start' | 'forward'>,
  deg: number
): Vec3 {
  const c = Math.cos(deg * RAD);
  const s = Math.sin(deg * RAD);
  return [
    line.start[0] * c + line.forward[0] * s,
    line.start[1] * c + line.forward[1] * s,
    line.start[2] * c + line.forward[2] * s,
  ];
}

const vecCache = new WeakMap<AtlasSite, Vec3>();
export function siteVec(site: AtlasSite): Vec3 {
  let v = vecCache.get(site);
  if (!v) {
    v = toVec(site.lat, site.lng);
    vecCache.set(site, v);
  }
  return v;
}

const placeCache = new WeakMap<AtlasSite[], Map<AtlasSite, number>>();
/** Numbers the places: a site within SAME_PLACE_KM of an earlier place's first site joins it. */
export function placeIds(sites: AtlasSite[]): Map<AtlasSite, number> {
  let ids = placeCache.get(sites);
  if (!ids) {
    ids = new Map();
    const near = Math.cos(SAME_PLACE_KM / EARTH_RADIUS_KM);
    const firsts: Vec3[] = [];
    for (const site of sites) {
      const v = siteVec(site);
      let id = firsts.findIndex((f) => dot(f, v) > near);
      if (id < 0) id = firsts.push(v) - 1;
      ids.set(site, id);
    }
    placeCache.set(sites, ids);
  }
  return ids;
}

/** Pole of the great circle leaving a point at a compass bearing. */
export function poleFromBearing(lat: number, lng: number, bearingDeg: number): Vec3 {
  const p = toVec(lat, lng);
  const east: Vec3 = [-Math.sin(lng * RAD), Math.cos(lng * RAD), 0];
  const north = cross(p, east);
  const b = bearingDeg * RAD;
  const dir: Vec3 = [
    north[0] * Math.cos(b) + east[0] * Math.sin(b),
    north[1] * Math.cos(b) + east[1] * Math.sin(b),
    north[2] * Math.cos(b) + east[2] * Math.sin(b),
  ];
  return normalize(cross(p, dir));
}

/**
 * Collects every site within `widthKm` either side of a great circle, merges sites that share a
 * place, and orders them so the walk begins after the longest empty stretch.
 */
export function buildLine(
  id: string,
  title: string,
  pole: Vec3,
  sites: AtlasSite[],
  widthKm: number
): AtlasLine {
  const limit = Math.sin(widthKm / EARTH_RADIUS_KM);
  const ref: Vec3 = Math.abs(pole[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const u = normalize(cross(ref, pole));
  const v = cross(pole, u);

  const on = sites
    .filter((s) => Math.abs(dot(pole, siteVec(s))) <= limit)
    .map((site) => {
      const p = siteVec(site);
      const deg = Math.atan2(dot(p, v), dot(p, u)) / RAD;
      return {
        site,
        deg: (deg + 360) % 360,
        offKm: Math.abs(Math.asin(dot(pole, p))) * EARTH_RADIUS_KM,
      };
    })
    .sort((a, b) => a.deg - b.deg);

  let startIdx = 0;
  let widest = -1;
  for (let i = 0; i < on.length; i++) {
    const prev = on[(i - 1 + on.length) % on.length];
    const gap = on.length === 1 ? 360 : (on[i].deg - prev.deg + 360) % 360;
    if (gap > widest) {
      widest = gap;
      startIdx = i;
    }
  }

  const origin = on.length ? on[startIdx].deg : 0;
  const ids = placeIds(sites);
  const byPlace = new Map<number, LineHit>();
  const hits: LineHit[] = [];
  for (let k = 0; k < on.length; k++) {
    const o = on[(startIdx + k) % on.length];
    const home = byPlace.get(ids.get(o.site)!);
    if (home) home.also.push(o.site);
    else {
      const hit: LineHit = {
        site: o.site,
        also: [],
        alongDeg: (o.deg - origin + 360) % 360,
        offKm: o.offKm,
      };
      hits.push(hit);
      byPlace.set(ids.get(o.site)!, hit);
    }
  }

  const c = Math.cos(origin * RAD);
  const s = Math.sin(origin * RAD);
  return {
    id,
    title,
    pole,
    start: [u[0] * c + v[0] * s, u[1] * c + v[1] * s, u[2] * c + v[2] * s],
    forward: [v[0] * c - u[0] * s, v[1] * c - u[1] * s, v[2] * c - u[2] * s],
    hits,
    circuits: [...new Set(on.map((o) => o.site.circuitId))],
    spanDeg: hits.length ? hits[hits.length - 1].alongDeg : 0,
  };
}

export function lineThrough(
  a: AtlasSite,
  b: AtlasSite,
  sites: AtlasSite[],
  widthKm: number
): AtlasLine {
  const line = buildLine(
    `${a.id}|${b.id}`,
    '',
    normalize(cross(siteVec(a), siteVec(b))),
    sites,
    widthKm
  );
  const last = line.hits[line.hits.length - 1];
  line.title = `${line.hits[0].site.shortName} to ${last.site.shortName}`;
  return line;
}

/**
 * Tries the great circle through every pair of sites and returns the ones that thread the most
 * places. Pass `through` to keep only the lines that pass through one site.
 *
 * A line that shares more than half its sites with a stronger one is a near-copy and is dropped.
 */
export function findStrongestLines(
  sites: AtlasSite[],
  widthKm: number,
  count: number,
  through?: AtlasSite
): AtlasLine[] {
  const n = sites.length;
  const limit = Math.sin(widthKm / EARTH_RADIUS_KM);
  // Two sites at the same place do not define a direction.
  const minSep = Math.sin((SAME_PLACE_KM * 2) / EARTH_RADIUS_KM);
  const X = new Float64Array(n);
  const Y = new Float64Array(n);
  const Z = new Float64Array(n);
  sites.forEach((s, i) => {
    [X[i], Y[i], Z[i]] = siteVec(s);
  });

  const from = through ? sites.findIndex((s) => s.id === through.id) : 0;
  if (from < 0) return [];

  // Bucket pairs by raw site count, then build full lines only for the best of them.
  const buckets: Array<Array<[number, number]>> = [];
  for (let i = from; i < (through ? from + 1 : n); i++) {
    for (let j = through ? 0 : i + 1; j < n; j++) {
      if (j === i) continue;
      let px = Y[i] * Z[j] - Z[i] * Y[j];
      let py = Z[i] * X[j] - X[i] * Z[j];
      let pz = X[i] * Y[j] - Y[i] * X[j];
      const l = Math.sqrt(px * px + py * py + pz * pz);
      if (l < minSep) continue;
      px /= l;
      py /= l;
      pz /= l;
      let hits = 0;
      for (let k = 0; k < n; k++) {
        const d = px * X[k] + py * Y[k] + pz * Z[k];
        if (d <= limit && d >= -limit) hits++;
      }
      (buckets[hits] ??= []).push([i, j]);
    }
  }

  // Merging places only ever lowers a raw count, so once the next bucket cannot beat the weakest
  // line already kept, the search is complete.
  const built: AtlasLine[] = [];
  for (let c = buckets.length - 1; c >= 3; c--) {
    for (const [i, j] of buckets[c] ?? []) {
      built.push(lineThrough(sites[i], sites[j], sites, widthKm));
    }
    if (built.length < count) continue;
    const kept = keepDistinct(built, count);
    if (kept.length === count && kept[count - 1].hits.length >= c) return kept;
  }
  return keepDistinct(built, count);
}

function keepDistinct(lines: AtlasLine[], count: number): AtlasLine[] {
  const ranked = [...lines].sort(
    (a, b) =>
      b.hits.length - a.hits.length ||
      b.circuits.length - a.circuits.length ||
      b.spanDeg - a.spanDeg
  );
  const kept: Array<{ line: AtlasLine; ids: Set<string> }> = [];
  for (const line of ranked) {
    const ids = line.hits.flatMap((h) => [h.site.id, ...h.also.map((s) => s.id)]);
    const copy = kept.some((k) => {
      const shared = ids.filter((id) => k.ids.has(id)).length;
      return shared > Math.min(ids.length, k.ids.size) / 2;
    });
    if (copy) continue;
    kept.push({ line, ids: new Set(ids) });
    if (kept.length >= count) break;
  }
  return kept.map((k) => k.line);
}

export interface SitePair {
  a: AtlasSite;
  b: AtlasSite;
  deg: number;
}

/**
 * Pairs of sites whose separation, seen from Earth's centre, is closest to `targetDeg`.
 * A pair joining the same two places as a closer one is skipped.
 */
export function pairsAtAngle(
  sites: AtlasSite[],
  targetDeg: number,
  count: number
): SitePair[] {
  const out: SitePair[] = [];
  for (let i = 0; i < sites.length; i++) {
    for (let j = i + 1; j < sites.length; j++) {
      const deg = angleDeg(siteVec(sites[i]), siteVec(sites[j]));
      out.push({ a: sites[i], b: sites[j], deg });
    }
  }
  out.sort((p, q) => Math.abs(p.deg - targetDeg) - Math.abs(q.deg - targetDeg));
  const samePlace = (p: AtlasSite, q: AtlasSite) =>
    angleDeg(siteVec(p), siteVec(q)) * RAD * EARTH_RADIUS_KM < SAME_PLACE_KM;
  const kept: SitePair[] = [];
  for (const p of out) {
    const repeat = kept.some(
      (k) =>
        (samePlace(k.a, p.a) && samePlace(k.b, p.b)) ||
        (samePlace(k.a, p.b) && samePlace(k.b, p.a))
    );
    if (!repeat) kept.push(p);
    if (kept.length === count) break;
  }
  return kept;
}

const SITE_ANGLES: Array<{ deg: number; label: string }> = [
  { deg: 60, label: 'Sixth of the globe, 60°' },
  { deg: 72, label: 'Pentagon, 72°' },
  { deg: 90, label: 'Quarter turn, 90°' },
  { deg: 120, label: 'Third of the globe, 120°' },
  { deg: 137.508, label: 'Golden angle, 137.5°' },
  { deg: 180, label: 'Far side of the Earth' },
];

/** For one site: the atlas site nearest to your chosen angle from it, then to each notable one. */
export function sitePartners(site: AtlasSite, sites: AtlasSite[], chosenDeg: number) {
  const p = siteVec(site);
  const others = sites
    .filter((s) => s.id !== site.id)
    .map((s) => ({ site: s, deg: angleDeg(p, siteVec(s)) }));
  const angles = [
    { deg: chosenDeg, label: `${chosenDeg}° away` },
    ...SITE_ANGLES.filter((a) => Math.abs(a.deg - chosenDeg) > 0.05),
  ];
  return angles.map(({ deg, label }) => {
    const m = others.reduce((best, o) =>
      Math.abs(o.deg - deg) < Math.abs(best.deg - deg) ? o : best
    );
    return {
      label,
      site: m.site,
      offKm: Math.abs(m.deg - deg) * RAD * EARTH_RADIUS_KM,
    };
  });
}
