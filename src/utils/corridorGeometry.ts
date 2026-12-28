import { BAND_CENTER_LAT, BAND_MAX_LAT, BAND_MIN_LAT } from './geoMath';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface MaskTile {
  id: string;
  hemisphere: 'north' | 'south';
  centerLng: number;
  path: LatLngPoint[];
}

export interface RailSegment {
  id: string;
  lat: number;
  kind: 'boundary' | 'center';
  path: LatLngPoint[];
}

export type CorridorMaskMode = 'isolated' | 'dimmed' | 'off';

// 2D Satellite handles full-globe 60° tiles cleanly up to ±85°
const SECTOR_RANGES_2D: Array<[number, number]> = [
  [-179.95, -120],
  [-120, -60],
  [-60, 0],
  [0, 60],
  [60, 120],
  [120, 179.95],
];

// 3D Map uses compact 30°×34° strictly-convex low-vertex quads (no duplicate closing vertex,
// no ±85° polar singularity) so map3d.wasm tessellates cleanly with minimal memory.
const SECTOR_RANGES_3D: Array<[number, number]> = [
  [-179.9, -150],
  [-150, -120],
  [-120, -90],
  [-90, -60],
  [-60, -30],
  [-30, 0],
  [0, 30],
  [30, 60],
  [60, 90],
  [90, 120],
  [120, 150],
  [150, 179.9],
];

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
 * Shortest angular distance in degrees between two longitudes in [-180, 180].
 */
export function longitudeDeltaDeg(a: number, b: number): number {
  let diff = ((a - b + 540) % 360) - 180;
  if (diff < -180) diff += 360;
  return Math.abs(diff);
}

/**
 * Builds 12 full-globe polygons for 2D Google Satellite masking (34°N→85°N and -85°S→32°N).
 */
function build2DMaskTiles(): MaskTile[] {
  const tiles: MaskTile[] = [];
  for (let i = 0; i < SECTOR_RANGES_2D.length; i++) {
    const [west, east] = SECTOR_RANGES_2D[i];
    const centerLng = (west + east) / 2;
    const eastbound = sampleRange(west, east, 4);
    const westboundCap = sampleRange(east, west, 15);

    tiles.push({
      id: `mask2d-n-${i}`,
      hemisphere: 'north',
      centerLng,
      path: [
        ...eastbound.map((lng) => ({ lat: BAND_MAX_LAT, lng })),
        ...westboundCap.map((lng) => ({ lat: 85.0, lng })),
      ],
    });

    tiles.push({
      id: `mask2d-s-${i}`,
      hemisphere: 'south',
      centerLng,
      path: [
        ...eastbound.map((lng) => ({ lat: BAND_MIN_LAT, lng })),
        ...westboundCap.map((lng) => ({ lat: -85.0, lng })),
      ],
    });
  }
  return tiles;
}

/**
 * Builds compact, strictly convex 5-vertex tiles for 3D Earth masking.
 * Each tile spans only 30° longitude and <= 36° latitude with NO duplicate closing vertex
 * and safe latitude bounds [-64°, +68°] to avoid WASM polar tessellation overflows.
 */
function build3DMaskTiles(): MaskTile[] {
  const tiles: MaskTile[] = [];
  const latBands: Array<{
    key: string;
    hemisphere: 'north' | 'south';
    southLat: number;
    northLat: number;
    midEdge: 'south' | 'north' | 'none';
  }> = [
    { key: 'n1', hemisphere: 'north', southLat: BAND_MAX_LAT, northLat: 68.0, midEdge: 'south' },
    { key: 's1', hemisphere: 'south', southLat: -2.0, northLat: BAND_MIN_LAT, midEdge: 'north' },
    { key: 's2', hemisphere: 'south', southLat: -62.0, northLat: -2.0, midEdge: 'none' },
  ];

  for (const band of latBands) {
    for (let i = 0; i < SECTOR_RANGES_3D.length; i++) {
      const [west, east] = SECTOR_RANGES_3D[i];
      const mid = (west + east) / 2;

      // Counter-clockwise open ring (Polygon3DElement auto-closes the loop)
      const path: LatLngPoint[] =
        band.midEdge === 'south'
          ? [
              { lat: band.southLat, lng: west },
              { lat: band.southLat, lng: mid },
              { lat: band.southLat, lng: east },
              { lat: band.northLat, lng: east },
              { lat: band.northLat, lng: west },
            ]
          : band.midEdge === 'north'
            ? [
                { lat: band.southLat, lng: west },
                { lat: band.southLat, lng: east },
                { lat: band.northLat, lng: east },
                { lat: band.northLat, lng: mid },
                { lat: band.northLat, lng: west },
              ]
            : [
                { lat: band.southLat, lng: west },
                { lat: band.southLat, lng: east },
                { lat: band.northLat, lng: east },
                { lat: band.northLat, lng: west },
              ];

      tiles.push({
        id: `mask3d-${band.key}-${i}`,
        hemisphere: band.hemisphere,
        centerLng: mid,
        path,
      });
    }
  }

  return tiles;
}

/**
 * Builds continuous 360° circumglobal latitude rails at 34.0°N, 33.0°N, and 32.0°N,
 * split into six compact 60° segments with 5° vertex spacing.
 */
function buildCorridorRailSegments(): RailSegment[] {
  const segments: RailSegment[] = [];
  const specs: Array<{ lat: number; kind: 'boundary' | 'center'; prefix: string }> = [
    { lat: BAND_MAX_LAT, kind: 'boundary', prefix: 'rail-34' },
    { lat: BAND_CENTER_LAT, kind: 'center', prefix: 'rail-33' },
    { lat: BAND_MIN_LAT, kind: 'boundary', prefix: 'rail-32' },
  ];

  for (const spec of specs) {
    for (let i = 0; i < SECTOR_RANGES_2D.length; i++) {
      const [west, east] = SECTOR_RANGES_2D[i];
      const lngs = sampleRange(west, east, 5);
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

export const CORRIDOR_MASK_TILES_2D: MaskTile[] = build2DMaskTiles();
export const CORRIDOR_MASK_TILES_3D: MaskTile[] = build3DMaskTiles();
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
    fillHex3D: '#060910e6',
    fillHex2D: '#060910',
    fillOpacity2D: 0.9,
  },
  dimmed: {
    label: 'Dimmed Context',
    fillHex3D: '#06091096',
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
