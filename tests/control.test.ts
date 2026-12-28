import assert from 'node:assert/strict';
import { test } from 'node:test';
import { continentAt } from '../src/data/continents';
import { ALL_ATLAS_SITES } from '../src/data/circuitsRegistry';
import { AtlasSite } from '../src/types/atlas';
import {
  angleDeg,
  findStrongestLines,
  placeIds,
  siteVec,
  toLatLng,
} from '../src/utils/alignments';
import {
  BINS,
  ControlRun,
  atlasRandom,
  distinctCircles,
  expectedPlaces,
  makeAtlas,
  pairBins,
  readAngle,
  scanAngles,
  scanLines,
  shuffle,
} from '../src/utils/control';
import { yearOf } from '../src/utils/investigations';

const { atlas, order } = makeAtlas(ALL_ATLAS_SITES);
const at = (xyz: Float64Array, i: number) =>
  [xyz[i * 3], xyz[i * 3 + 1], xyz[i * 3 + 2]] as [number, number, number];

test('no circuit lists one place twice', () => {
  const seen = new Set<string>();
  for (const s of ALL_ATLAS_SITES) {
    const key = `${s.circuitId} ${s.lat.toFixed(2)} ${s.lng.toFixed(2)}`;
    assert.ok(!seen.has(key), `${s.id} repeats a place`);
    seen.add(key);
  }
});

test('shuffled places keep their continent, their band and their company', () => {
  for (let k = 0; k < 20; k++) {
    const copy = shuffle(atlas, 300, atlasRandom(5, k));
    for (let p = 0; p < atlas.home.length; p++) {
      const i = atlas.first[p];
      const { lat, lng } = toLatLng(at(copy.xyz, i));
      if (angleDeg(at(copy.xyz, i), at(atlas.xyz, i)) < 1e-6) continue;
      assert.equal(continentAt(lat, lng), atlas.home[p], order[i].id);
      if (atlas.band[p]) assert.ok(lat >= 32 && lat <= 34, order[i].id);
      for (let j = i + 1; j < atlas.first[p + 1]; j++) {
        const before = angleDeg(at(atlas.xyz, i), at(atlas.xyz, j));
        assert.ok(Math.abs(angleDeg(at(copy.xyz, i), at(copy.xyz, j)) - before) < 1e-6);
      }
    }
  }
});

test('the same seed gives the same atlas, another gives a different one', () => {
  const a = shuffle(atlas, 200, atlasRandom(33, 7)).xyz;
  assert.deepEqual(a, shuffle(atlas, 200, atlasRandom(33, 7)).xyz);
  assert.notDeepEqual(a, shuffle(atlas, 200, atlasRandom(34, 7)).xyz);
});

test('the control counts places the way the line finder does', () => {
  const grid = new Float32Array(91 * 360).fill(5);
  for (const width of [20, 50]) {
    const best = findStrongestLines(ALL_ATLAS_SITES, width, 1)[0];
    assert.equal(scanLines(atlas, width, grid).most, best.hits.length);
  }
  assert.equal(new Set(placeIds(ALL_ATLAS_SITES).values()).size, atlas.home.length);
});

/** A small run in this thread, on any set of sites. */
function smallRun(sites: AtlasSite[], atlases: number): ControlRun {
  const { atlas: real } = makeAtlas(sites);
  const [widthKm, moveKm, seed] = [50, 300, 1];
  const grid = expectedPlaces(real, moveKm, widthKm, seed);
  const most = new Uint16Array(atlases);
  const peaks = new Float32Array(atlases);
  const bins = new Uint8Array(atlases * BINS);
  for (let k = 0; k < atlases; k++) {
    const copy = shuffle(real, moveKm, atlasRandom(seed, k));
    const scan = scanLines(copy, widthKm, grid);
    most[k] = scan.most;
    peaks[k] = scan.peak;
    bins.set(pairBins(copy), k * BINS);
  }
  return {
    sites,
    atlases,
    widthKm,
    moveKm,
    seed,
    grid,
    most,
    peaks,
    bins,
    standouts: [],
    real: { ...scanLines(real, widthKm, grid), bins: pairBins(real) },
  };
}

test('a line laid down on purpose stands out from its shuffled atlases', () => {
  const rnd = atlasRandom(9, 9);
  const site = (id: string, lat: number, lng: number) =>
    ({
      id,
      shortName: id,
      lat,
      lng,
      circuitId: 'ley-grid',
      category: 'ley',
    }) as AtlasSite;
  const sites = [
    ...Array.from({ length: 40 }, (_, i) =>
      site(`r${i}`, -5 + rnd() * 25, 12 + rnd() * 20)
    ),
    // Twelve places along one meridian through the same country.
    ...Array.from({ length: 12 }, (_, i) => site(`m${i}`, -4 + i * 2, 22)),
  ];
  const run = smallRun(sites, 60);
  assert.ok(run.real.most >= 12);
  assert.equal(run.peaks.filter((p) => p >= run.real.peak).length, 0);
});

test('one strong line does not crowd the others out of the list', () => {
  const pairs: Array<[number, number, number]> = [];
  const grid = new Float32Array(91 * 360).fill(5);
  scanLines(atlas, 100, grid, (i, j, count) => pairs.push([count, i, j]));
  pairs.sort((a, b) => b[0] - a[0]);
  const ranked = pairs.map(([, i, j]) => [i, j] as [number, number]);
  assert.equal(distinctCircles(atlas, 100, ranked, 24).length, 24);
  assert.deepEqual(distinctCircles(atlas, 100, ranked, 24)[0], ranked[0]);
});

test('an angle read from the bins matches a direct count of pairs', () => {
  const run = smallRun(ALL_ATLAS_SITES.slice(0, 120), 20);
  const ids = placeIds(run.sites);
  const firsts = run.sites.filter(
    (s, i) => run.sites.findIndex((t) => ids.get(t) === ids.get(s)) === i
  );
  let direct = 0;
  firsts.forEach((a, i) =>
    firsts.slice(i + 1).forEach((b) => {
      const deg = angleDeg(siteVec(a), siteVec(b));
      if (deg >= 19.25 && deg < 19.75) direct++;
    })
  );
  const reading = readAngle(run, 19.5, 0.25);
  assert.equal(reading.observed, direct);
  assert.ok(reading.low <= reading.expected && reading.expected <= reading.high);
  const scan = scanAngles(run, 0.25);
  assert.ok(scan.peaks[0].height >= Math.max(...scan.height) - 1e-6);
});

test('written dates sort by the year they begin', () => {
  const cases: Array<[string, number | null]> = [
    ['c. 2560 BCE', -2560],
    ['2,500 BC', -2500],
    ['11th century CE', 1000],
    ['5th century BCE', -500],
    ['531 CE (Athens Sages)', 531],
    ['Abandoned April 1974', 1974],
    ['AD 79', 79],
    ['A.D. 79', 79],
    ['476', 476],
    ['c. 900', 900],
    ['9th c.', 800],
    ['6th – 8th century CE', 500],
    ['300 BCE – 106 CE', -300],
    ['November 8, 1978', 1978],
    ['1586 (Fontana)', 1586],
    ['37 m (121 ft)', null],
    ['Est. > 1,000 G', null],
    ['450 – 2,000 yrs', null],
    ['1200 m', null],
    ['', null],
  ];
  for (const [text, year] of cases) assert.equal(yearOf(text), year, text);
});
