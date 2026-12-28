import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALL_ATLAS_SITES } from '../src/data/circuitsRegistry';
import { AtlasSite } from '../src/types/atlas';
import {
  angleDeg,
  dot,
  findStrongestLines,
  lineThrough,
  pairsAtAngle,
  pointOnLine,
  poleFromBearing,
  siteVec,
  toLatLng,
  toVec,
} from '../src/utils/alignments';
import {
  dawnDusk,
  minutesToSunrise,
  subsolarPoint,
  sunriseBearing,
} from '../src/utils/sun';

const near = (a: number, b: number, tol: number, what = '') =>
  assert.ok(Math.abs(a - b) <= tol, `${what} expected ${b} ± ${tol}, got ${a}`);
const fake = (id: string, lat: number, lng: number) =>
  ({ id, shortName: id, lat, lng, circuitId: 'ley-grid' }) as AtlasSite;

test('sites on the equator are found in walking order, one off it is not', () => {
  const s = [fake('c', 0, 40), fake('a', 0, 0), fake('off', 5, 20), fake('b', 0.1, 20)];
  const line = lineThrough(s[1], s[0], s, 50);
  assert.deepEqual(line.hits.map((h) => h.site.id), ['a', 'b', 'c']);
  near(line.spanDeg, 40, 1e-6);
  near(line.hits[1].offKm, 11.1, 0.1);
});

test('a walk across the date line starts after the longest gap', () => {
  const s = [fake('west', 0, -170), fake('east', 0, 170), fake('mid', 0, 180)];
  const line = lineThrough(s[1], s[0], s, 10);
  assert.equal(line.hits[1].site.id, 'mid');
  near(line.spanDeg, 20, 1e-6);
});

test('sites sharing a place are merged into one hit', () => {
  const s = [fake('a', 0, 0), fake('a2', 0.05, 0.05), fake('b', 0, 60)];
  const line = lineThrough(s[0], s[2], s, 50);
  assert.equal(line.hits.length, 2);
  assert.equal(line.hits.flatMap((h) => h.also).length, 1);
});

test('bearings, walking a line and coordinate round trips', () => {
  near(Math.abs(poleFromBearing(0, 12, 90)[2]), 1, 1e-9);
  near(Math.abs(poleFromBearing(40, 12, 0)[2]), 0, 1e-9);
  const line = lineThrough(ALL_ATLAS_SITES[3], ALL_ATLAS_SITES[200], ALL_ATLAS_SITES, 50);
  for (const h of line.hits) {
    near(angleDeg(pointOnLine(line, h.alongDeg), siteVec(h.site)) * 111.19, h.offKm, 0.01);
  }
  const back = toLatLng(toVec(-33.5, 151));
  near(back.lat, -33.5, 1e-9);
  near(back.lng, 151, 1e-9);
});

test('strongest lines on the real atlas are not beaten by brute force', () => {
  const t = performance.now();
  const lines = findStrongestLines(ALL_ATLAS_SITES, 50, 12);
  console.log(`search took ${Math.round(performance.now() - t)} ms`);
  assert.equal(lines.length, 12);
  for (const l of lines) {
    console.log(
      `${l.hits.length} places, ${l.circuits.length} circuits, ${l.spanDeg.toFixed(0)}°: ${l.title}`
    );
    for (const h of l.hits) {
      assert.ok(Math.abs(dot(l.pole, siteVec(h.site))) * 6371 <= 50.01);
    }
  }
  let best = 0;
  for (let i = 0; i < ALL_ATLAS_SITES.length; i++) {
    for (let j = i + 1; j < ALL_ATLAS_SITES.length; j += 5) {
      const [a, b] = [ALL_ATLAS_SITES[i], ALL_ATLAS_SITES[j]];
      if (angleDeg(siteVec(a), siteVec(b)) < 1) continue;
      best = Math.max(best, lineThrough(a, b, ALL_ATLAS_SITES, 50).hits.length);
    }
  }
  console.log(`brute force over a fifth of the pairs: best ${best}`);
  assert.ok(lines[0].hits.length >= best);
});

test('pairs reported at 33° really are 33° apart', () => {
  const pairs = pairsAtAngle(ALL_ATLAS_SITES, 33, 33);
  assert.equal(pairs.length, 33);
  for (const p of pairs) {
    near(p.deg, 33, 0.05);
    near(angleDeg(toVec(p.a.lat, p.a.lng), toVec(p.b.lat, p.b.lng)), p.deg, 1e-9);
  }
});

test('sun: solstices, equinox and known sunrises', () => {
  near(subsolarPoint(new Date('2026-06-21T08:24:00Z')).lat, 23.436, 0.02, 'June solstice');
  near(subsolarPoint(new Date('2026-12-21T20:50:00Z')).lat, -23.436, 0.02, 'December solstice');
  near(subsolarPoint(new Date('2026-03-20T14:46:00Z')).lat, 0, 0.03, 'March equinox');
  // The equation of time is about -14.2 minutes on 11 February, putting the noon sun 3.55°E.
  near(subsolarPoint(new Date('2026-02-11T12:00:00Z')).lng, 3.55, 0.1, 'equation of time');
  near(sunriseBearing(51.18, 23.436)!, 49, 1, 'Stonehenge midsummer sunrise');
  near(minutesToSunrise(51.48, 0, new Date('2026-06-21T03:00:00Z'))!, 43, 2, 'Greenwich 03:43 UTC');
  near(dawnDusk(33, new Date('2026-03-20T12:00:00Z'))!.dayHours, 12.13, 0.05, 'equinox day');
});
