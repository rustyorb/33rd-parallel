import { BAND_CENTER_LAT, BAND_MAX_LAT, BAND_MIN_LAT } from './geoMath';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface MaskTile {
  id: string;
  hemisphere: 'north' | 'south';
  path: LatLngPoint[];
}

export interface RailSegment {
  id: string;
  lat: number;
  kind: 'boundary' | 'center';
  path: LatLngPoint[];
}

export type CorridorMaskMode = 'isolated' | 'dimmed' | 'off';

// Six 60-degree longitudinal sectors prevent antimeridian wrap artifacts on a 3D globe
// while keeping every polygon compact and mathematically well-behaved.
const SECTOR_RANGES: Array<[number, number]> = [
  [-179.98, -120],
  [-120, -60],
  [-60, 0],
  [0, 60],
  [60, 120],
  [120, 179.98],
];

const NORTH_CAP_LAT = 85.0;
const SOUTH_CAP_LAT = -85.0;
const CORRIDOR_LNG_STEP = 3; // Dense vertices along 32°N and 34°N prevent spherical great-circle bowing
const CAP_LNG_STEP = 10;

function sampleRange(start: number, end: number, step: number): number[] {
  const values: number[] = [];
  if (start <= end) {
    for (let v = start; v < end - 0.001; v += step) {
      values.push(v);
    }
    values.push(end);
  } else {
    for (let v = start; v > end + 0.001; v -= step) {
      values.push(v);
    }
    values.push(end);
  }
  return values;
}

/**
 * Builds 12 clean non-overlapping polygons masking everything north of 34.0°N
 * and everything south of 32.0°N across Earth's entire 360° circumference.
 */
export function buildCorridorMaskTiles(): MaskTile[] {
  const tiles: MaskTile[] = [];

  for (let i = 0; i < SECTOR_RANGES.length; i++) {
    const [west, east] = SECTOR_RANGES[i];
    const eastbound = sampleRange(west, east, CORRIDOR_LNG_STEP);
    const westboundCap = sampleRange(east, west, CAP_LNG_STEP);

    // Northern mask: 34.0°N → 85.0°N
    const northPath: LatLngPoint[] = [
      ...eastbound.map((lng) => ({ lat: BAND_MAX_LAT, lng })),
      ...westboundCap.map((lng) => ({ lat: NORTH_CAP_LAT, lng })),
      { lat: BAND_MAX_LAT, lng: west },
    ];
    tiles.push({
      id: `mask-n-${i}`,
      hemisphere: 'north',
      path: northPath,
    });

    // Southern mask: -85.0°S → 32.0°N
    const southPath: LatLngPoint[] = [
      ...eastbound.map((lng) => ({ lat: BAND_MIN_LAT, lng })),
      ...westboundCap.map((lng) => ({ lat: SOUTH_CAP_LAT, lng })),
      { lat: BAND_MIN_LAT, lng: west },
    ];
    tiles.push({
      id: `mask-s-${i}`,
      hemisphere: 'south',
      path: southPath,
    });
  }

  return tiles;
}

/**
 * Builds continuous 360° circumglobal latitude rails at 34.0°N, 33.0°N, and 32.0°N,
 * split into six clean 60° segments so they wrap smoothly around the 3D globe.
 */
export function buildCorridorRailSegments(): RailSegment[] {
  const segments: RailSegment[] = [];
  const specs: Array<{ lat: number; kind: 'boundary' | 'center'; prefix: string }> = [
    { lat: BAND_MAX_LAT, kind: 'boundary', prefix: 'rail-34' },
    { lat: BAND_CENTER_LAT, kind: 'center', prefix: 'rail-33' },
    { lat: BAND_MIN_LAT, kind: 'boundary', prefix: 'rail-32' },
  ];

  for (const spec of specs) {
    for (let i = 0; i < SECTOR_RANGES.length; i++) {
      const [west, east] = SECTOR_RANGES[i];
      const lngs = sampleRange(west, east, CORRIDOR_LNG_STEP);
      segments.push({
        id: `${spec.prefix}-${i}`,
        lat: spec.lat,
        kind: spec.kind,
        path: lngs.map((lng) => ({ lat: spec.lat, lng })),
      });
    }
  }

  return segments;
}

export const CORRIDOR_MASK_TILES: MaskTile[] = buildCorridorMaskTiles();
export const CORRIDOR_RAIL_SEGMENTS: RailSegment[] = buildCorridorRailSegments();

export const MASK_STYLE_BY_MODE: Record<
  CorridorMaskMode,
  {
    label: string;
    fillHex3D: string;
    fillHex2D: string;
    fillOpacity2D: number;
  }
> = {
  isolated: {
    label: 'Band Isolated',
    fillHex3D: '#060910eb', // ~92% opaque deep space shroud isolating 32°N–34°N
    fillHex2D: '#060910',
    fillOpacity2D: 0.9,
  },
  dimmed: {
    label: 'Dimmed Context',
    fillHex3D: '#06091099', // ~60% translucent context shroud
    fillHex2D: '#060910',
    fillOpacity2D: 0.6,
  },
  off: {
    label: 'Full Earth',
    fillHex3D: '#00000000',
    fillHex2D: '#000000',
    fillOpacity2D: 0,
  },
};
