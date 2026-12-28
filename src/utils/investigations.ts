import { ALL_ATLAS_SITES } from '../data/circuitsRegistry';
import { AtlasSite } from '../types/atlas';
import { Finding, HistoricalDate, Investigation } from '../types/investigation';
import { AtlasLine, SitePair, buildLine, lineThrough } from './alignments';
import { AngleReading, ControlRun, LineReading } from './control';

const byId = new Map(ALL_ATLAS_SITES.map((s) => [s.id, s]));

/** crypto.randomUUID is missing when the app is opened over plain http from another computer. */
export function newId(): string {
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return [
    h.slice(0, 8),
    h.slice(8, 12),
    h.slice(12, 16),
    h.slice(16, 20),
    h.slice(20),
  ].join('-');
}

export function openInvestigation(finding: Finding): Investigation {
  const now = new Date().toISOString();
  return {
    id: newId(),
    title: finding.title,
    createdAt: now,
    updatedAt: now,
    notes: '',
    finding,
    sources: [],
    dates: [],
    explanations: [],
  };
}

export function lineFinding(
  line: AtlasLine,
  widthKm: number,
  reading?: LineReading,
  run?: ControlRun | null
): Finding {
  return {
    kind: 'line',
    title: line.title,
    pole: line.pole,
    widthKm,
    places: line.hits.map((h) => ({
      id: h.site.id,
      name: h.site.shortName,
      alongKm: Math.round(h.alongDeg * 111.2),
    })),
    control: reading &&
      run && {
        atlases: run.atlases,
        moveKm: run.moveKm,
        seed: run.seed,
        expected: reading.usual,
        asGood: reading.asGood,
        asMany: reading.asMany,
      },
  };
}

export function pairFinding(pair: SitePair, targetDeg: number): Finding {
  const end = (s: AtlasSite) => ({ id: s.id, name: s.shortName });
  return {
    kind: 'pair',
    title: `${pair.a.shortName} and ${pair.b.shortName}`,
    a: end(pair.a),
    b: end(pair.b),
    deg: pair.deg,
    targetDeg,
  };
}

export function angleFinding(
  reading: AngleReading,
  within: number,
  run: ControlRun
): Finding {
  return {
    kind: 'angle',
    title: `Places ${reading.deg}° apart`,
    deg: reading.deg,
    within,
    pairs: reading.observed,
    control: {
      atlases: run.atlases,
      moveKm: run.moveKm,
      seed: run.seed,
      expected: reading.expected,
      asMany: reading.asMany,
      asFew: reading.asFew,
    },
  };
}

/** Redraws a saved line or pair. Null when a pair's site has since left the atlas. */
export function lineOf(inv: Investigation): AtlasLine | null {
  const f = inv.finding;
  if (f.kind === 'line') {
    return buildLine(inv.id, f.title, f.pole, ALL_ATLAS_SITES, f.widthKm);
  }
  if (f.kind === 'pair') {
    const a = byId.get(f.a.id);
    const b = byId.get(f.b.id);
    return a && b ? lineThrough(a, b, ALL_ATLAS_SITES, 50) : null;
  }
  return null;
}

const UNIT =
  '(?!\\s*(?:km|m|ft|feet|mi|miles|yrs?|years?|tons?|tonnes|kg|lbs?|g|°|%)(?![a-z]))';
const BARE_YEAR = new RegExp(
  `(?<![\\d.,–-])(1\\d{3}|20\\d{2})s?\\b(?![.,]\\d)${UNIT}`,
  'i'
);

/** The year a written date begins with, for sorting: BCE is negative. Null when there is none. */
export function yearOf(when: string): number | null {
  const text = when.replace(/(\d),(?=\d{3})/g, '$1');
  const bce = /\bB\.?\s?C/i.test(text);
  const century = text.match(
    /(\d{1,2})(?:st|nd|rd|th)?[\s–-]*(?:\d{1,2})?(?:st|nd|rd|th)\s*(century|centuries|millennium|c\.)/i
  );
  if (century) {
    const span = century[2].toLowerCase() === 'millennium' ? 1000 : 100;
    const n = Number(century[1]);
    return bce ? -n * span : (n - 1) * span;
  }
  const year =
    text.match(/\b(?:A\.?\s?D|C\.?E)\b\.?\s*(\d{1,4})\b/i) ??
    text.match(/\b(\d{1,5})(?=\s*(?:[–-]\s*\d{1,5}\s*)?(?:B\.?\s?C|C\.?E|A\.?\s?D))/i) ??
    when.match(BARE_YEAR) ??
    when.match(/^\s*(?:c\.|ca\.?|circa|about|around)?\s*(\d{3})\s*$/i);
  if (!year) return null;
  return bce ? -Number(year[1]) : Number(year[1]);
}

/** Dates with a year in time order, then the ones without. */
export function inTimeOrder(dates: HistoricalDate[]): HistoricalDate[] {
  return [...dates].sort((a, b) => (yearOf(a.when) ?? 1e9) - (yearOf(b.when) ?? 1e9));
}

const DATED =
  /\b(founded|built|date|dated|dates|age|era|constructed|construction|completed|years?|erected|opened|closed|abandoned|established|events?|incident|period|century|moved|relocated|refuge|sighting|encounter)\b/i;

/** Dates already written in the dossiers of the places a finding touches. */
export function dossierDates(finding: Finding): HistoricalDate[] {
  const ids =
    finding.kind === 'line'
      ? finding.places.map((p) => p.id)
      : finding.kind === 'pair'
        ? [finding.a.id, finding.b.id]
        : [];
  return inTimeOrder(
    ids.flatMap((id) => {
      const site = byId.get(id);
      return (site?.facts ?? [])
        .filter((f) => {
          if (yearOf(f.value) === null) return false;
          // A bare number may be a height or a weight, so it needs a label that means a date.
          return (
            /\bB?\.?C\.?E\b|\bBC\b|\bAD\b|century|millennium/i.test(f.value) ||
            DATED.test(f.label)
          );
        })
        .map((f) => ({
          id: newId(),
          when: f.value,
          what: `${site!.shortName}: ${f.label}`,
          from: `Atlas dossier, ${site!.shortName}`,
        }));
    })
  );
}
