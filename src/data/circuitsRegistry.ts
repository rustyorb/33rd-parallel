import { AtlasSite, CircuitId, CircuitMeta } from '../types/atlas';
import {
  BONUS_DRAGON_LINE_ARCS,
  BONUS_DRAGON_LINE_SITES,
  BONUS_LEY_LINE_ARCS,
  BONUS_LEY_LINE_SITES,
  BONUS_OCCULT_ARCS,
  BONUS_OCCULT_SITES,
  BONUS_POWER_TRIAD_ARCS,
  BONUS_POWER_TRIAD_SITES,
  BONUS_STAR_FORT_ARCS,
  BONUS_STAR_FORT_SITES,
  BONUS_UAP_ARCS,
  BONUS_UAP_SITES,
} from './globalCircuitsBonusData';
import {
  WAVE3_LEY_LINE_ARCS,
  WAVE3_LEY_LINE_SITES,
  WAVE3_POWER_TRIAD_ARCS,
  WAVE3_POWER_TRIAD_SITES,
  WAVE3_UAP_ARCS,
  WAVE3_UAP_SITES,
} from './globalWave3Part1';
import {
  WAVE3_DRAGON_LINE_ARCS,
  WAVE3_DRAGON_LINE_SITES,
  WAVE3_OCCULT_ARCS,
  WAVE3_OCCULT_SITES,
  WAVE3_STAR_FORT_ARCS,
  WAVE3_STAR_FORT_SITES,
} from './globalWave3Part2';
import {
  LEY_LINE_ARCS,
  LEY_LINE_SITES,
  OCCULT_ARCS,
  OCCULT_SITES,
} from './leyAndOccultData';
import { PARALLEL_33_SITES as RAW_PARALLEL_33_SITES } from './parallel33Sites';
import { SOUTH_AFRICA_OCEANIA_SITES } from './southAfricaOceania';
import { SOUTH_AMERICA_SITES } from './southAmericas';
import { ANTARCTICA_SITES } from './southAntarctica';
import {
  DRAGON_LINE_ARCS,
  DRAGON_LINE_SITES,
  STAR_FORT_ARCS,
  STAR_FORT_SITES,
} from './starFortsAndDragonsData';
import {
  POWER_TRIAD_ARCS,
  POWER_TRIAD_SITES,
  UAP_ARCS,
  UAP_SITES,
} from './uapAndPowerData';

/** Entries written twice for one place, by the id of the entry that stays. */
const SAME_ENTRY: Record<string, string> = {
  'p33-ctesiphon-taq-kasra': 'taq-kasra',
  'p33-isfahan-naqsh-e-jahan': 'isfahan-naqsh-e-jahan',
  'p33-key-monastery-spiti': 'key-monastery',
  'p33-hashima-gunkanjima': 'hashima-island',
  'triad-vatican-obelisk-circus': 'triad-vatican-city',
};

/** Folds a second entry for the same place into the first, keeping both texts. */
function foldRepeats(sites: AtlasSite[]): AtlasSite[] {
  return sites
    .filter((s) => !SAME_ENTRY[s.id])
    .map((site) => {
      const twin = sites.find((s) => SAME_ENTRY[s.id] === site.id);
      if (!twin) return site;
      const labels = new Set(site.facts.map((f) => f.label));
      return {
        ...site,
        esotericTransmission: `${site.esotericTransmission}\n\n${twin.esotericTransmission}`,
        correspondences: [...new Set([...site.correspondences, ...twin.correspondences])],
        facts: [...site.facts, ...twin.facts.filter((f) => !labels.has(f.label))],
      };
    });
}

function mergeCircuitSites(...groups: AtlasSite[][]): AtlasSite[] {
  return foldRepeats(groups.flat()).map((site, idx) => ({
    ...site,
    stopNumber: idx + 1,
    // "Node 28" follows its station number. Degrees 1 to 33 are the first list's own numbering.
    degreeTitle: site.degreeTitle.replace(/^(?!Degree)([A-Z]\w+) \d+(?= ·)/, `$1 ${idx + 1}`),
  }));
}

const SOUTH = [
  ...ANTARCTICA_SITES,
  ...SOUTH_AMERICA_SITES,
  ...SOUTH_AFRICA_OCEANIA_SITES,
];
const south = (id: CircuitId) => SOUTH.filter((s) => s.circuitId === id);

const PARALLEL_33_SITES = mergeCircuitSites(RAW_PARALLEL_33_SITES);
const ALL_UAP_SITES = mergeCircuitSites(
  UAP_SITES,
  BONUS_UAP_SITES,
  WAVE3_UAP_SITES,
  south('uap-files')
);
const ALL_POWER_TRIAD_SITES = mergeCircuitSites(
  POWER_TRIAD_SITES,
  BONUS_POWER_TRIAD_SITES,
  WAVE3_POWER_TRIAD_SITES,
  south('sovereign-triad')
);
const ALL_LEY_LINE_SITES = mergeCircuitSites(
  LEY_LINE_SITES,
  BONUS_LEY_LINE_SITES,
  WAVE3_LEY_LINE_SITES,
  south('ley-grid')
);
const ALL_STAR_FORT_SITES = mergeCircuitSites(
  STAR_FORT_SITES,
  BONUS_STAR_FORT_SITES,
  WAVE3_STAR_FORT_SITES,
  south('star-forts')
);
const ALL_DRAGON_LINE_SITES = mergeCircuitSites(
  DRAGON_LINE_SITES,
  BONUS_DRAGON_LINE_SITES,
  WAVE3_DRAGON_LINE_SITES,
  south('dragon-lines')
);
const ALL_OCCULT_SITES = mergeCircuitSites(
  OCCULT_SITES,
  BONUS_OCCULT_SITES,
  WAVE3_OCCULT_SITES,
  south('occult-sanctuaries')
);

export const CIRCUITS: Record<CircuitId, CircuitMeta> = {
  'parallel-33': {
    id: 'parallel-33',
    name: 'Parallel 33',
    shortLabel: 'Parallel 33',
    tagline: `${PARALLEL_33_SITES.length} Initiatic Stations · 32°N–34°N Circumglobal Band`,
    accentColor: '#e8b959',
    stationTerm: 'Station',
    restrictToBand33: true,
    initialCamera: {
      lat: 33.0,
      lng: -42.0,
      range: 9_800_000,
      tilt: 24,
      heading: 0,
    },
    legend: [
      { label: '32°N–34°N Corridor Boundaries', color: '#e8b959' },
      { label: '33.00°N Centerline', color: '#f7dfa8' },
    ],
    sites: PARALLEL_33_SITES,
    arcs: [],
  },
  'uap-files': {
    id: 'uap-files',
    name: 'UAP & Crash Retrievals',
    shortLabel: 'UAP & Crashes',
    tagline: `${ALL_UAP_SITES.length} Global Crash, Radar & Intercept Cases · Radiating Links to D.C., London & Vatican`,
    accentColor: '#38e8b0',
    stationTerm: 'Case',
    restrictToBand33: false,
    initialCamera: {
      lat: 30.0,
      lng: -54.0,
      range: 11_800_000,
      tilt: 18,
      heading: 0,
    },
    legend: [
      { label: 'US Retrieval, Nuclear Silo & Pacific-Arctic Vectors', color: '#38e8b0' },
      { label: 'Radiating Triad Links (D.C. · London · Vatican)', color: '#ef5350' },
      { label: 'Andean–Amazonian & Transatlantic Trace Spines', color: '#58b4d1' },
      { label: 'Eurasian, Nordic & Kalahari Axis', color: '#c88ef2' },
    ],
    sites: ALL_UAP_SITES,
    arcs: [...UAP_ARCS, ...BONUS_UAP_ARCS, ...WAVE3_UAP_ARCS],
  },
  'sovereign-triad': {
    id: 'sovereign-triad',
    name: 'The Sovereign Triad',
    shortLabel: 'Power Triad',
    tagline: `${ALL_POWER_TRIAD_SITES.length} Sovereign Nodes · London ↔ Vatican ↔ Washington D.C. & Global Meridian Capitals`,
    accentColor: '#ef5350',
    stationTerm: 'Node',
    restrictToBand33: false,
    initialCamera: {
      lat: 43.0,
      lng: -24.0,
      range: 9_600_000,
      tilt: 20,
      heading: 0,
    },
    legend: [
      { label: 'London ↔ Vatican ↔ D.C. Triad & Monetary Spine', color: '#ef5350' },
      { label: 'Heliopolis Obelisk & Prime Meridian Capitals', color: '#e8b959' },
      { label: 'Luxor → Paris → NYC → Denver', color: '#f5b841' },
      { label: 'European & Pacific Conclave Vectors', color: '#e07a5f' },
    ],
    sites: ALL_POWER_TRIAD_SITES,
    arcs: [
      ...POWER_TRIAD_ARCS,
      ...BONUS_POWER_TRIAD_ARCS,
      ...WAVE3_POWER_TRIAD_ARCS,
    ],
  },
  'ley-grid': {
    id: 'ley-grid',
    name: 'Ley Lines & Great Circles',
    shortLabel: 'Ley Lines',
    tagline: `${ALL_LEY_LINE_SITES.length} Planetary Grid Nexuses · Giza–Nazca Circle, St. Michael, 31°E Meridian, Bermuda & Montauk`,
    accentColor: '#f5b841',
    stationTerm: 'Nexus',
    restrictToBand33: false,
    initialCamera: {
      lat: 36.0,
      lng: -22.0,
      range: 11_400_000,
      tilt: 20,
      heading: 0,
    },
    legend: [
      { label: 'Giza–Nazca, Celtic & 31°E African Great Circles', color: '#f5b841' },
      { label: 'St. Michael–Apollo & Eurasian Steppe Spines', color: '#b388ff' },
      { label: 'Bermuda Vortex & Chaco–Sahara Axis', color: '#38e8b0' },
      { label: 'Montauk & Pacific Megalithic Ring', color: '#58b4d1' },
    ],
    sites: ALL_LEY_LINE_SITES,
    arcs: [...LEY_LINE_ARCS, ...BONUS_LEY_LINE_ARCS, ...WAVE3_LEY_LINE_ARCS],
  },
  'star-forts': {
    id: 'star-forts',
    name: 'Global Star Forts',
    shortLabel: 'Star Forts',
    tagline: `${ALL_STAR_FORT_SITES.length} Cymatic & Geometric Star Bastions Across Europe, Americas, Africa, India & Pacific`,
    accentColor: '#38bdf8',
    stationTerm: 'Bastion',
    restrictToBand33: false,
    initialCamera: {
      lat: 44.0,
      lng: -18.0,
      range: 10_600_000,
      tilt: 20,
      heading: 0,
    },
    legend: [
      { label: 'European, Nordic–Baltic & Danube Star Web', color: '#38bdf8' },
      { label: 'Transatlantic & Caribbean Star Resonance', color: '#e8b959' },
      { label: 'Cape Town → Goa → Galle → Makassar → Manila Ring', color: '#5ec99a' },
    ],
    sites: ALL_STAR_FORT_SITES,
    arcs: [
      ...STAR_FORT_ARCS,
      ...BONUS_STAR_FORT_ARCS,
      ...WAVE3_STAR_FORT_ARCS,
    ],
  },
  'dragon-lines': {
    id: 'dragon-lines',
    name: 'Dragon Lines & Currents',
    shortLabel: 'Dragon Lines',
    tagline: `${ALL_DRAGON_LINE_SITES.length} Telluric Dragon Veins · Longmai, Plumed Serpents, Pendragon, Potala & Rainbow Serpent`,
    accentColor: '#10b981',
    stationTerm: 'Vein',
    restrictToBand33: false,
    initialCamera: {
      lat: 34.0,
      lng: 42.0,
      range: 11_800_000,
      tilt: 20,
      heading: 0,
    },
    legend: [
      { label: 'American Ring-of-Fire & Plumed Serpent Spines', color: '#10b981' },
      { label: 'European Pendragon & Telluric Spine', color: '#34d399' },
      { label: 'Atlantic → Olympus → Potala → Huangshan → Kata Tjuta', color: '#f5b841' },
      { label: 'Dragon’s Sea → Rainbow Serpent & Taniwha', color: '#58b4d1' },
    ],
    sites: ALL_DRAGON_LINE_SITES,
    arcs: [
      ...DRAGON_LINE_ARCS,
      ...BONUS_DRAGON_LINE_ARCS,
      ...WAVE3_DRAGON_LINE_ARCS,
    ],
  },
  'occult-sanctuaries': {
    id: 'occult-sanctuaries',
    name: 'Occult & Magick Sanctuaries',
    shortLabel: 'Occult & Magick',
    tagline: `${ALL_OCCULT_SITES.length} Hermetic, Alchemical, Rosicrucian, White-Magick Triangle & Tantric Thresholds`,
    accentColor: '#b388ff',
    stationTerm: 'Sanctum',
    restrictToBand33: false,
    initialCamera: {
      lat: 45.5,
      lng: 10.0,
      range: 5_900_000,
      tilt: 24,
      heading: 0,
    },
    legend: [
      { label: 'White Magick Triangle (Prague · Turin · Lyon) & Grail Chain', color: '#b388ff' },
      { label: 'Fez → Toledo → Delphi → Samothrace → Kamakhya → Kurama', color: '#e8b959' },
      { label: 'Alchemical & Thelemic Axis', color: '#c88ef2' },
      { label: 'North American Craft & Southwest Vortexes', color: '#e07a5f' },
    ],
    sites: ALL_OCCULT_SITES,
    arcs: [...OCCULT_ARCS, ...BONUS_OCCULT_ARCS, ...WAVE3_OCCULT_ARCS],
  },
};

export const CIRCUIT_ORDER: CircuitId[] = [
  'parallel-33',
  'uap-files',
  'sovereign-triad',
  'ley-grid',
  'star-forts',
  'dragon-lines',
  'occult-sanctuaries',
];

export const CIRCUIT_LIST: CircuitMeta[] = CIRCUIT_ORDER.map(
  (id) => CIRCUITS[id]
);

export const ALL_ATLAS_SITES: AtlasSite[] = CIRCUIT_LIST.flatMap(
  (circuit) => circuit.sites
);

export function getSiteById(id: string): AtlasSite | undefined {
  return ALL_ATLAS_SITES.find((s) => s.id === id);
}
