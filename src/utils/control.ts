import { AtlasSite } from '../types/atlas';
import { continentAt } from '../data/continents';
import {
  AtlasLine,
  SAME_PLACE_KM,
  Vec3,
  lineThrough,
  normalize,
  cross,
  placeIds,
  siteVec,
  toLatLng,
} from './alignments';
import { EARTH_RADIUS_KM } from './geoMath';

/**
 * The control: the same searches run on shuffled copies of the atlas.
 *
 * Each place moves a random distance in a random direction, but stays on its own continent (or at
 * sea), stays between 32°N and 34°N if it belongs to the Parallel 33 circuit, and keeps its
 * distance from its neighbours. The crowding of the map survives; exact positions do not.
 */

const RAD = Math.PI / 180;
const TAU = Math.PI * 2;

export interface ControlAtlas {
  /** Unit vectors, x y z per site, with the sites of one place next to each other. */
  xyz: Float64Array;
  /** Place number of each site. */
  place: Int32Array;
  /** First site of each place, plus one closing entry. */
  first: Int32Array;
  /** Per place: continent code, and whether it must stay in the 33rd parallel band. */
  home: Uint8Array;
  band: Uint8Array;
}

/** The outline is coarse, so a town on the coast takes the continent beside it. */
function homeOf(site: AtlasSite): number {
  const here = continentAt(site.lat, site.lng);
  if (here || site.category === 'oceanic') return here;
  for (const [dy, dx] of [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ]) {
    const near = continentAt(site.lat + dy / 2, site.lng + dx / 2);
    if (near) return near;
  }
  return 0;
}

export function makeAtlas(sites: AtlasSite[]): {
  atlas: ControlAtlas;
  order: AtlasSite[];
} {
  const ids = placeIds(sites);
  const order = [...sites].sort((a, b) => ids.get(a)! - ids.get(b)!);
  const xyz = new Float64Array(order.length * 3);
  const place = new Int32Array(order.length);
  const first: number[] = [];
  const home: number[] = [];
  const band: number[] = [];
  order.forEach((s, i) => {
    xyz.set(siteVec(s), i * 3);
    if (i === 0 || ids.get(s) !== ids.get(order[i - 1])) {
      first.push(i);
      home.push(homeOf(s));
      band.push(0);
    }
    place[i] = first.length - 1;
    if (s.circuitId === 'parallel-33') band[place[i]] = 1;
  });
  first.push(order.length);
  return {
    atlas: {
      xyz,
      place,
      first: Int32Array.from(first),
      home: Uint8Array.from(home),
      band: Uint8Array.from(band),
    },
    order,
  };
}

/** Small seeded generator, so any run can be repeated exactly. */
export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** One shuffled copy. Sites that share a place move together. */
export function shuffle(
  real: ControlAtlas,
  moveKm: number,
  rnd: () => number
): ControlAtlas {
  const { xyz, first, home, band } = real;
  const out = new Float64Array(xyz.length);
  const places = home.length;
  const placed = new Float64Array(places * 3);
  const near = Math.cos(SAME_PLACE_KM / EARTH_RADIUS_KM);

  for (let p = 0; p < places; p++) {
    const o = first[p] * 3;
    const v: Vec3 = [xyz[o], xyz[o + 1], xyz[o + 2]];
    // Any two directions at right angles to v and each other.
    const h = Math.hypot(v[0], v[1]) || 1;
    const e: Vec3 = [-v[1] / h, v[0] / h, 0];
    const n: Vec3 = [-v[2] * e[1], v[2] * e[0], v[0] * e[1] - v[1] * e[0]];

    let q = v;
    let ex = 0;
    let en = 0;
    let arc = 0;
    for (let tries = 0; tries < 200; tries++) {
      const r = (moveKm / EARTH_RADIUS_KM) * Math.sqrt(-2 * Math.log(1 - rnd()));
      const b = rnd() * TAU;
      const c = Math.cos(r);
      const s = Math.sin(r);
      const cb = Math.cos(b);
      const sb = Math.sin(b);
      const t: Vec3 = [
        v[0] * c + (e[0] * sb + n[0] * cb) * s,
        v[1] * c + (e[1] * sb + n[1] * cb) * s,
        v[2] * c + (e[2] * sb + n[2] * cb) * s,
      ];
      const { lat, lng } = toLatLng(t);
      if (band[p] && (lat < 32 || lat > 34)) continue;
      if (continentAt(lat, lng) !== home[p]) continue;
      // A crowded corner may have no free spot; after many tries, accept a neighbour close by.
      if (tries < 120) {
        let clash = false;
        for (let k = 0; k < p * 3 && !clash; k += 3) {
          clash = placed[k] * t[0] + placed[k + 1] * t[1] + placed[k + 2] * t[2] > near;
        }
        if (clash) continue;
      }
      [q, ex, en, arc] = [t, sb, cb, r];
      break;
    }
    placed.set(q, p * 3);

    // Carry the rest of the place along with the same rotation.
    const axis: Vec3 = [
      v[1] * (e[2] * ex + n[2] * en) - v[2] * (e[1] * ex + n[1] * en),
      v[2] * (e[0] * ex + n[0] * en) - v[0] * (e[2] * ex + n[2] * en),
      v[0] * (e[1] * ex + n[1] * en) - v[1] * (e[0] * ex + n[0] * en),
    ];
    const c = Math.cos(arc);
    const s = Math.sin(arc);
    for (let i = first[p]; i < first[p + 1]; i++) {
      const [x, y, z] = [xyz[i * 3], xyz[i * 3 + 1], xyz[i * 3 + 2]];
      const d = (axis[0] * x + axis[1] * y + axis[2] * z) * (1 - c);
      out[i * 3] = x * c + (axis[1] * z - axis[2] * y) * s + axis[0] * d;
      out[i * 3 + 1] = y * c + (axis[2] * x - axis[0] * z) * s + axis[1] * d;
      out[i * 3 + 2] = z * c + (axis[0] * y - axis[1] * x) * s + axis[2] * d;
    }
  }
  return { ...real, xyz: out };
}

// ---- What the geography alone would give ------------------------------------------------------

const LATS = 91;
const LNGS = 360;
const REFERENCE_ATLASES = 40;

/**
 * For every direction a great circle can face, how many places it passes on average in shuffled
 * atlases. One entry per degree of the circle's pole.
 */
export function expectedPlaces(
  real: ControlAtlas,
  moveKm: number,
  widthKm: number,
  seed: number
): Float32Array {
  const rnd = random(seed ^ 0x5bd1e995);
  const grid = new Float32Array(LATS * LNGS);
  const limit = Math.sin(widthKm / EARTH_RADIUS_KM);
  const { place } = real;
  const n = place.length;
  for (let r = 0; r < REFERENCE_ATLASES; r++) {
    const { xyz } = shuffle(real, moveKm, rnd);
    for (let i = 0; i < LATS; i++) {
      const pz = Math.sin(i * RAD);
      const c = Math.cos(i * RAD);
      for (let j = 0; j < LNGS; j++) {
        const px = c * Math.cos(j * RAD);
        const py = c * Math.sin(j * RAD);
        let hits = 0;
        let last = -1;
        for (let k = 0; k < n; k++) {
          const d = px * xyz[k * 3] + py * xyz[k * 3 + 1] + pz * xyz[k * 3 + 2];
          if (d <= limit && d >= -limit && place[k] !== last) {
            hits++;
            last = place[k];
          }
        }
        grid[i * LNGS + j] += hits;
      }
    }
  }
  for (let i = 0; i < grid.length; i++) grid[i] /= REFERENCE_ATLASES;
  return grid;
}

/** Reads the grid between its points. A pole and its opposite are the same circle. */
export function expectedAt(grid: Float32Array, x: number, y: number, z: number): number {
  if (z < 0) {
    x = -x;
    y = -y;
    z = -z;
  }
  const lat = Math.asin(Math.min(1, z)) / RAD;
  const lng = (Math.atan2(y, x) / RAD + 360) % 360;
  const i = Math.min(LATS - 2, Math.floor(lat));
  const j = Math.floor(lng) % LNGS;
  const k = (j + 1) % LNGS;
  const u = lat - i;
  const w = lng - Math.floor(lng);
  return (
    (grid[i * LNGS + j] * (1 - w) + grid[i * LNGS + k] * w) * (1 - u) +
    (grid[(i + 1) * LNGS + j] * (1 - w) + grid[(i + 1) * LNGS + k] * w) * u
  );
}

/**
 * How surprising it is to pass `count` places where the geography gives `expected`: minus the
 * base-10 log of the Poisson tail. The two places that define a circle are on it by construction,
 * so they are not counted. Only used to rank; the shuffled atlases decide what a rank is worth.
 */
export function surprise(count: number, expected: number): number {
  const k = Math.max(0, count - 2);
  if (k === 0) return 0;
  const m = Math.max(0.05, expected);
  let term = Math.exp(-m);
  let below = term;
  for (let i = 1; i < k; i++) {
    term *= m / i;
    below += term;
  }
  let tail = 1 - below;
  if (tail < 1e-9) {
    // Too small for the subtraction: add the tail up directly.
    term *= m / k;
    tail = 0;
    for (let i = k; term > tail * 1e-12 && i < k + 200; i++) {
      tail += term;
      term *= m / (i + 1);
    }
  }
  return -Math.log10(tail);
}

const STEP = 0.05;
const MAX_EXPECTED = 60;
const MAX_COUNT = 80;
let table: Float32Array | null = null;
/** `surprise`, looked up: the search asks for it tens of thousands of times per atlas. */
function surpriseTable(): Float32Array {
  if (table) return table;
  const cols = MAX_EXPECTED / STEP + 1;
  table = new Float32Array(cols * (MAX_COUNT + 1));
  for (let e = 0; e < cols; e++) {
    for (let c = 0; c <= MAX_COUNT; c++) table[c * cols + e] = surprise(c, e * STEP);
  }
  return table;
}

function scoreAt(count: number, expected: number): number {
  const e = Math.round(Math.min(MAX_EXPECTED, expected) / STEP);
  return surpriseTable()[Math.min(MAX_COUNT, count) * (MAX_EXPECTED / STEP + 1) + e];
}

// ---- Lines ------------------------------------------------------------------------------------

export interface LineScan {
  /** Most places on any one circle. */
  most: number;
  /** Highest surprise of any one circle. */
  peak: number;
}

/** Runs the circle through every pair of sites. `onCircle` sees each one, when given. */
export function scanLines(
  atlas: ControlAtlas,
  widthKm: number,
  grid: Float32Array,
  onCircle?: (i: number, j: number, count: number, score: number) => void
): LineScan {
  const { xyz, place } = atlas;
  const n = place.length;
  const limit = Math.sin(widthKm / EARTH_RADIUS_KM);
  const minSep = Math.sin((SAME_PLACE_KM * 2) / EARTH_RADIUS_KM);
  let most = 0;
  let peak = 0;
  for (let i = 0; i < n; i++) {
    const ax = xyz[i * 3];
    const ay = xyz[i * 3 + 1];
    const az = xyz[i * 3 + 2];
    for (let j = i + 1; j < n; j++) {
      const bx = xyz[j * 3];
      const by = xyz[j * 3 + 1];
      const bz = xyz[j * 3 + 2];
      let px = ay * bz - az * by;
      let py = az * bx - ax * bz;
      let pz = ax * by - ay * bx;
      const l = Math.sqrt(px * px + py * py + pz * pz);
      if (l < minSep) continue;
      px /= l;
      py /= l;
      pz /= l;
      let hits = 0;
      let last = -1;
      for (let k = 0, m = 0; k < n; k++, m += 3) {
        const d = px * xyz[m] + py * xyz[m + 1] + pz * xyz[m + 2];
        if (d <= limit && d >= -limit && place[k] !== last) {
          hits++;
          last = place[k];
        }
      }
      if (hits > most) most = hits;
      if (hits < 4) continue;
      const score = scoreAt(hits, expectedAt(grid, px, py, pz));
      if (score > peak) peak = score;
      onCircle?.(i, j, hits, score);
    }
  }
  return { most, peak };
}

/**
 * The best circles, best first, passing over any that shares more than half its sites with one
 * already taken. Walks the whole ranking, so one strong line cannot crowd out the rest.
 */
export function distinctCircles(
  atlas: ControlAtlas,
  widthKm: number,
  ranked: Array<[number, number]>,
  count: number
): Array<[number, number]> {
  const { xyz } = atlas;
  const n = xyz.length / 3;
  const limit = Math.sin(widthKm / EARTH_RADIUS_KM);
  const kept: Array<{ pair: [number, number]; on: Uint8Array; size: number }> = [];
  const on: number[] = [];
  for (const [i, j] of ranked) {
    const a: Vec3 = [xyz[i * 3], xyz[i * 3 + 1], xyz[i * 3 + 2]];
    const b: Vec3 = [xyz[j * 3], xyz[j * 3 + 1], xyz[j * 3 + 2]];
    const p = normalize(cross(a, b));
    on.length = 0;
    for (let k = 0; k < n; k++) {
      const d = p[0] * xyz[k * 3] + p[1] * xyz[k * 3 + 1] + p[2] * xyz[k * 3 + 2];
      if (Math.abs(d) <= limit) on.push(k);
    }
    const copy = kept.some((other) => {
      let shared = 0;
      for (const k of on) shared += other.on[k];
      return shared > Math.min(on.length, other.size) / 2;
    });
    if (copy) continue;
    const mask = new Uint8Array(n);
    for (const k of on) mask[k] = 1;
    kept.push({ pair: [i, j], on: mask, size: on.length });
    if (kept.length === count) break;
  }
  return kept.map((k) => k.pair);
}

// ---- Angles -----------------------------------------------------------------------------------

/** Pair separations are kept in bins this wide, so any angle can be read from one run. */
export const BIN_DEG = 0.05;
export const BINS = 180 / BIN_DEG;

/** How many pairs of places fall in each bin of separation. */
export function pairBins(atlas: ControlAtlas): Uint8Array {
  const { xyz, first } = atlas;
  const places = first.length - 1;
  const bins = new Uint8Array(BINS);
  for (let a = 0; a < places; a++) {
    const i = first[a] * 3;
    for (let b = a + 1; b < places; b++) {
      const j = first[b] * 3;
      const d = xyz[i] * xyz[j] + xyz[i + 1] * xyz[j + 1] + xyz[i + 2] * xyz[j + 2];
      const deg = Math.acos(Math.max(-1, Math.min(1, d))) / RAD;
      const at = Math.min(BINS - 1, Math.floor(deg / BIN_DEG));
      if (bins[at] < 255) bins[at]++;
    }
  }
  return bins;
}

// ---- A whole run --------------------------------------------------------------------------------

export interface ControlSettings {
  atlases: number;
  widthKm: number;
  moveKm: number;
  seed: number;
}

export interface ControlRun extends ControlSettings {
  sites: AtlasSite[];
  grid: Float32Array;
  real: LineScan & { bins: Uint8Array };
  /** Per shuffled atlas: places on its busiest line, and its highest surprise. */
  most: Uint16Array;
  peaks: Float32Array;
  /** Per shuffled atlas, one row of pair bins after another. */
  bins: Uint8Array;
  /** The real atlas's most surprising lines, best first, as pairs of site ids. */
  standouts: Array<[string, string]>;
}

/** The generator for one shuffled atlas, so atlas 700 is the same however the work is shared. */
export const atlasRandom = (seed: number, index: number) =>
  random(seed + Math.imul(index + 1, 0x9e3779b1));

export interface LineReading {
  /** Places on a line facing this way in an average shuffled atlas, its two ends included. */
  usual: number;
  /** Shuffled atlases with any line standing this far above its geography. */
  asGood: number;
  /** Shuffled atlases with any line passing this many places. */
  asMany: number;
}

export function readLine(
  line: Pick<AtlasLine, 'pole' | 'hits'>,
  run: ControlRun
): LineReading {
  const expected = expectedAt(run.grid, ...line.pole);
  const score = scoreAt(line.hits.length, expected);
  return {
    usual: expected + 2,
    asGood: run.peaks.filter((p) => p >= score).length,
    asMany: run.most.filter((m) => m >= line.hits.length).length,
  };
}

/** The lines of the real atlas that stand furthest above their geography. */
export function standoutLines(run: ControlRun): AtlasLine[] {
  const byId = new Map(run.sites.map((s) => [s.id, s]));
  return run.standouts.map(([a, b]) =>
    lineThrough(byId.get(a)!, byId.get(b)!, run.sites, run.widthKm)
  );
}

export interface AngleReading {
  /** The angle that was read: the one asked for, to the nearest bin. */
  deg: number;
  observed: number;
  expected: number;
  /** The middle 95 of every 100 shuffled atlases fall between these. */
  low: number;
  high: number;
  /** Shuffled atlases with at least, and at most, this many pairs. */
  asMany: number;
  asFew: number;
}

/** Bins covered by a window of ±within around an angle. */
const windowOf = (deg: number, within: number): [number, number] => [
  Math.max(0, Math.round((deg - within) / BIN_DEG)),
  Math.min(BINS, Math.round((deg + within) / BIN_DEG)),
];

export function readAngle(run: ControlRun, asked: number, within: number): AngleReading {
  const deg = Number((Math.round(asked / BIN_DEG) * BIN_DEG).toFixed(2));
  const [from, to] = windowOf(deg, within);
  const pairs = (bins: Uint8Array, row: number) => {
    let n = 0;
    for (let i = from; i < to; i++) n += bins[row * BINS + i];
    return n;
  };
  const observed = pairs(run.real.bins, 0);
  const counts = Array.from({ length: run.atlases }, (_, r) => pairs(run.bins, r));
  counts.sort((a, b) => a - b);
  return {
    deg,
    observed,
    expected: counts.reduce((a, b) => a + b, 0) / run.atlases,
    low: counts[Math.floor(run.atlases * 0.025)],
    high: counts[Math.min(run.atlases - 1, Math.floor(run.atlases * 0.975))],
    asMany: counts.filter((c) => c >= observed).length,
    asFew: counts.filter((c) => c <= observed).length,
  };
}

export interface AngleScan {
  /** Every angle looked at, and how far the real count stands above the shuffled ones. */
  degs: Float32Array;
  height: Float32Array;
  /** Only 1 shuffled atlas in 20 reaches this height at any angle. */
  ceiling: number;
  /** The real atlas's highest angles; `anywhere` counts shuffled atlases as high at any angle. */
  peaks: Array<{ deg: number; height: number; anywhere: number }>;
}

const SCAN_STEP_BINS = 2;

/** Looks at every angle from 1° to 179° for more pairs than the geography gives. */
export function scanAngles(run: ControlRun, within: number): AngleScan {
  const first = Math.round(1 / BIN_DEG);
  const points = Math.floor((BINS - 2 * first) / SCAN_STEP_BINS) + 1;
  const degs = Float32Array.from(
    { length: points },
    (_, i) => (first + i * SCAN_STEP_BINS) * BIN_DEG
  );
  const windows = Array.from(degs, (d) => windowOf(d, within));
  const sums = new Uint32Array(BINS + 1);
  const count = (bins: Uint8Array, row: number, out: Float64Array) => {
    const o = row * BINS;
    for (let i = 0; i < BINS; i++) sums[i + 1] = sums[i] + bins[o + i];
    for (let i = 0; i < points; i++) out[i] = sums[windows[i][1]] - sums[windows[i][0]];
  };

  const c = new Float64Array(points);
  const mean = new Float64Array(points);
  const sd = new Float64Array(points);
  for (let r = 0; r < run.atlases; r++) {
    count(run.bins, r, c);
    for (let i = 0; i < points; i++) {
      mean[i] += c[i];
      sd[i] += c[i] * c[i];
    }
  }
  for (let i = 0; i < points; i++) {
    mean[i] /= run.atlases;
    // Where pairs are rare a single one would look enormous, so the spread has a floor.
    sd[i] = Math.max(1, Math.sqrt(Math.max(0, sd[i] / run.atlases - mean[i] * mean[i])));
  }

  const tops = new Float32Array(run.atlases);
  for (let r = 0; r < run.atlases; r++) {
    count(run.bins, r, c);
    let top = -Infinity;
    for (let i = 0; i < points; i++) top = Math.max(top, (c[i] - mean[i]) / sd[i]);
    tops[r] = top;
  }
  count(run.real.bins, 0, c);
  const height = Float32Array.from(c, (v, i) => (v - mean[i]) / sd[i]);

  const peaks: AngleScan['peaks'] = [];
  const order = Array.from(height, (_, i) => i).sort((a, b) => height[b] - height[a]);
  for (const i of order) {
    const deg = Math.round(degs[i] * 10) / 10;
    if (peaks.some((p) => Math.abs(p.deg - deg) < Math.max(1, within * 2))) continue;
    peaks.push({
      deg,
      height: height[i],
      anywhere: tops.filter((t) => t >= height[i]).length,
    });
    if (peaks.length === 6) break;
  }
  tops.sort();
  return {
    degs,
    height,
    ceiling: tops[Math.min(run.atlases - 1, Math.floor(run.atlases * 0.95))],
    peaks,
  };
}
