export type CircuitId =
  | 'parallel-33'
  | 'uap-files'
  | 'sovereign-triad'
  | 'ley-grid'
  | 'star-forts'
  | 'dragon-lines'
  | 'occult-sanctuaries';

export type AnomalyCategory =
  | 'sacred'
  | 'enigma'
  | 'cold-war'
  | 'engineering'
  | 'geological'
  | 'oceanic'
  | 'uap'
  | 'power'
  | 'ley'
  | 'star-fort'
  | 'dragon'
  | 'occult';

export interface AtlasSite {
  id: string;
  circuitId: CircuitId;
  stopNumber: number;
  degreeTitle: string;
  name: string;
  shortName: string;
  region: string;
  country: string;
  lat: number;
  lng: number;
  category: AnomalyCategory;
  correspondences: string[];
  wtfHook: string;
  esotericTransmission: string;
  summary: string;
  significance: string;
  facts: Array<{ label: string; value: string }>;
  placeQuery: string;
  camera3D: {
    altitude: number;
    range: number;
    tilt: number;
    heading: number;
  };
  defaultZoom2D: number;
}

export interface CircuitArc {
  id: string;
  label: string;
  color: string; // Hex with optional alpha (e.g. #e8b959e6)
  strokeColor2D: string; // 6-digit hex for 2D Google Maps Polyline
  width: number;
  geodesic: boolean;
  path: Array<{ lat: number; lng: number }>;
}

export interface CircuitMeta {
  id: CircuitId;
  name: string;
  shortLabel: string;
  tagline: string;
  accentColor: string;
  stationTerm: string; // e.g. 'Degree', 'Case', 'Node', 'Nexus', 'Bastion', 'Vein', 'Sanctum'
  restrictToBand33: boolean;
  initialCamera: {
    lat: number;
    lng: number;
    range: number;
    tilt: number;
    heading: number;
  };
  legend: Array<{ label: string; color: string }>;
  sites: AtlasSite[];
  arcs: CircuitArc[];
}

export const CATEGORY_META: Record<
  AnomalyCategory,
  { label: string; color: string }
> = {
  sacred: { label: 'Initiatic & Arcane', color: '#e8b959' },
  enigma: { label: 'Enigma & Anomaly', color: '#c88ef2' },
  'cold-war': { label: 'Atomic & Covert', color: '#e07a5f' },
  engineering: { label: 'Impossible Works', color: '#64b5f6' },
  geological: { label: 'Earth Thresholds', color: '#5ec99a' },
  oceanic: { label: 'Abyssal & Pelagic', color: '#58b4d1' },
  uap: { label: 'UAP / Retrieval', color: '#38e8b0' },
  power: { label: 'Sovereign Axis', color: '#ef5350' },
  ley: { label: 'Ley & Great Circle', color: '#f5b841' },
  'star-fort': { label: 'Star Bastion', color: '#38bdf8' },
  dragon: { label: 'Dragon Current', color: '#10b981' },
  occult: { label: 'Occult & Grimoire', color: '#b388ff' },
};
