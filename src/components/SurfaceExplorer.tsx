import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  GestureHandling,
  Map3D,
  Map3DCameraChangedEvent,
  Map3DClickEvent,
  Map3DRef,
  MapMode,
  Marker3D,
  Polygon3D,
  Polyline3D,
} from '@vis.gl/react-google-maps/3d';
import {
  Check,
  CircleDot,
  Compass,
  Eye,
  EyeOff,
  GitBranch,
  Globe,
  Layers,
  Map as MapIcon,
  Orbit,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { HAS_GOOGLE } from '../config';
import {
  ALL_ATLAS_SITES,
  CIRCUIT_LIST,
  CIRCUITS,
} from '../data/circuitsRegistry';
import type { GlobeCamera, GlobeEngine } from '../globe/GlobeEngine';
import {
  AtlasSite,
  CATEGORY_META,
  CircuitId,
  CircuitMeta,
} from '../types/atlas';
import { AtlasLine, pointOnLine, toLatLng } from '../utils/alignments';
import {
  CORRIDOR_MASK_TILES_2D,
  CORRIDOR_MASK_TILES_3D,
  CORRIDOR_RAIL_SEGMENTS,
  CorridorMaskMode,
  MASK_STYLE_BY_MODE,
  longitudeDeltaDeg,
} from '../utils/corridorGeometry';
import {
  BAND_CENTER_LAT,
  clampLatToBand,
  formatDecimalCoords,
  isInsideBand,
} from '../utils/geoMath';
import { dawnDusk } from '../utils/sun';
import { ORBIT_SCALE, ObsidianGlobe } from './ObsidianGlobe';

/** 'orb' is the app's own globe; the rest are drawn by Google and need a key. */
export type SurfaceRenderMode = 'orb' | '3d' | '2d' | 'streetview';

export type CameraCommand =
  | { seq: number; kind: 'orbital'; lng: number; lat?: number; range?: number }
  | { seq: number; kind: 'circuit'; camera: CircuitMeta['initialCamera'] }
  | { seq: number; kind: 'site'; site: AtlasSite }
  | { seq: number; kind: 'point'; lat: number; lng: number; range?: number }
  | { seq: number; kind: 'longitude'; lng: number; lat?: number }
  | { seq: number; kind: 'orbit'; lat: number; lng: number; site: AtlasSite | null };

interface SurfaceExplorerProps {
  activeCircuit: CircuitMeta;
  overlayCircuitIds: CircuitId[];
  onToggleOverlayCircuit: (id: CircuitId) => void;
  onClearOverlays: () => void;
  activeSite: AtlasSite | null;
  freeCoord: { lat: number; lng: number; label?: string } | null;
  renderMode: SurfaceRenderMode;
  onRenderModeChange: (mode: SurfaceRenderMode) => void;
  maskMode: CorridorMaskMode;
  onCycleMaskMode: () => void;
  showArcs: boolean;
  onToggleArcs: () => void;
  cameraCommand: CameraCommand | null;
  streetViewAvailable: boolean;
  streetViewPanoId: string | null;
  streetViewLocation: { lat: number; lng: number } | null;
  onSelectSite: (site: AtlasSite) => void;
  onSelectCoordinate: (lat: number, lng: number, shouldZoomIn?: boolean) => void;
  onRequestOrbitalView: () => void;
  onCameraLngChange?: (lng: number) => void;
  onCameraRangeChange?: (range: number) => void;
  /** A great circle found by the Lodestone, drawn over whichever view is open. */
  line: AtlasLine | null;
  lineHeadRef: React.RefObject<number | null>;
  lineHitId: string | null;
  sunDate: Date;
  /** Sits under the toolbar in place of the vector legend. */
  leftPanel: React.ReactNode;
}

const LINE_COLOR = '#fae6b3';
const linePath = (line: AtlasLine) =>
  Array.from({ length: 73 }, (_, i) => toLatLng(pointOnLine(line, i * 5)));

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

export const ORBITAL_RANGE_METERS = 9_800_000;
const INITIAL_CENTER = { lat: BAND_CENTER_LAT, lng: -42.0, altitude: 0 };

// Module-level static position objects for ALL 99 sites so <Marker3D> never
// receives new object references on re-render (prevents map3d.wasm pin thrashing).
const ALL_SITE_POSITIONS_3D: Record<
  string,
  { lat: number; lng: number; altitude: number }
> = Object.fromEntries(
  ALL_ATLAS_SITES.map((s) => [
    s.id,
    { lat: s.lat, lng: s.lng, altitude: 60 },
  ])
);

/**
 * Strictly memoized 3D Marker so camera-movement HUD updates NEVER trigger
 * PinModern's DOM/WASM removeChild+append mutation inside map3d.wasm.
 */
const AnomalyMarker3D = React.memo<{
  site: AtlasSite;
  isSelected: boolean;
  accentColor: string;
  onSelectSite: (site: AtlasSite) => void;
}>(({ site, isSelected, accentColor, onSelectSite }) => {
  const cat = CATEGORY_META[site.category];
  const handleClick = useCallback(() => {
    onSelectSite(site);
  }, [onSelectSite, site]);

  const position = ALL_SITE_POSITIONS_3D[site.id] ?? {
    lat: site.lat,
    lng: site.lng,
    altitude: 60,
  };

  return (
    <Marker3D
      position={position}
      altitudeMode="RELATIVE_TO_GROUND"
      extruded
      sizePreserved
      label={site.shortName}
      title={`${String(site.stopNumber).padStart(2, '0')}. ${site.name}`}
      onClick={handleClick}
    >
      <Pin
        background={isSelected ? accentColor : cat.color}
        borderColor={isSelected ? '#ffffff' : '#0b101b'}
        glyphColor="#090d14"
        glyphText={String(site.stopNumber)}
        scale={isSelected ? 1.25 : 0.88}
      />
    </Marker3D>
  );
});
AnomalyMarker3D.displayName = 'AnomalyMarker3D';

/**
 * Strictly memoized Map3D viewport. Completely isolated from 60fps liveCamera state
 * so dragging, zooming, or flying the globe NEVER causes React to re-render Map3D children.
 */
const Map3DScene = React.memo<{
  map3dRef: React.RefObject<Map3DRef | null>;
  mountKey: number;
  activeCircuit: CircuitMeta;
  overlayCircuitIds: CircuitId[];
  showLabels: boolean;
  showArcs: boolean;
  maskMode: CorridorMaskMode;
  mask3DSupported: boolean;
  hemisphereBucketLng: number;
  activeSiteId: string | null;
  freeCoord: { lat: number; lng: number; label?: string } | null;
  line: AtlasLine | null;
  onSelectSite: (site: AtlasSite) => void;
  onCameraChanged: (ev: Map3DCameraChangedEvent) => void;
  onClick: (ev: Map3DClickEvent) => void;
  onAnimationEnd: () => void;
  onError: () => void;
}>(
  ({
    map3dRef,
    mountKey,
    activeCircuit,
    overlayCircuitIds,
    showLabels,
    showArcs,
    maskMode,
    mask3DSupported,
    hemisphereBucketLng,
    activeSiteId,
    freeCoord,
    line,
    onSelectSite,
    onCameraChanged,
    onClick,
    onAnimationEnd,
    onError,
  }) => {
    const foundPath = useMemo(() => line && linePath(line), [line]);
    const maskStyle = MASK_STYLE_BY_MODE[maskMode];
    const isBand33 = activeCircuit.restrictToBand33;

    const overlayCircuits = useMemo(
      () =>
        overlayCircuitIds
          .filter((id) => id !== activeCircuit.id)
          .map((id) => CIRCUITS[id]),
      [overlayCircuitIds, activeCircuit.id]
    );

    const visibleArcs = useMemo(() => {
      if (!showArcs) return [];
      return [
        ...activeCircuit.arcs,
        ...overlayCircuits.flatMap((c) => c.arcs),
      ];
    }, [showArcs, activeCircuit.arcs, overlayCircuits]);

    const visibleSites = useMemo(() => {
      const seen = new Set<string>();
      const out: Array<{ site: AtlasSite; accentColor: string }> = [];
      for (const s of activeCircuit.sites) {
        seen.add(s.id);
        out.push({ site: s, accentColor: activeCircuit.accentColor });
      }
      for (const c of overlayCircuits) {
        for (const s of c.sites) {
          if (!seen.has(s.id)) {
            seen.add(s.id);
            out.push({ site: s, accentColor: c.accentColor });
          }
        }
      }
      return out;
    }, [activeCircuit, overlayCircuits]);

    const showParallel33Rails =
      isBand33 || overlayCircuitIds.includes('parallel-33');

    // Mount only the compact convex 3D mask quads on the visible hemisphere (±105°)
    // ONLY when Parallel 33 band isolation is active.
    const visibleMaskTiles3D = useMemo(() => {
      if (!isBand33 || !mask3DSupported || maskMode === 'off') return [];
      return CORRIDOR_MASK_TILES_3D.filter(
        (tile) => longitudeDeltaDeg(tile.centerLng, hemisphereBucketLng) <= 105
      );
    }, [isBand33, mask3DSupported, maskMode, hemisphereBucketLng]);

    const freePos = useMemo(
      () =>
        freeCoord
          ? { lat: freeCoord.lat, lng: freeCoord.lng, altitude: 50 }
          : null,
      [freeCoord]
    );

    return (
      <Map3D
        key={mountKey}
        ref={map3dRef}
        style={{ width: '100%', height: '100%' }}
        mode={showLabels ? MapMode.HYBRID : MapMode.SATELLITE}
        gestureHandling={GestureHandling.GREEDY}
        defaultUIHidden={true}
        defaultCenter={INITIAL_CENTER}
        defaultRange={ORBITAL_RANGE_METERS}
        defaultTilt={24}
        defaultHeading={0}
        defaultRoll={0}
        internalUsageAttributionIds={ATTRIBUTION_IDS}
        onCameraChanged={onCameraChanged}
        onClick={onClick}
        onAnimationEnd={onAnimationEnd}
        onError={onError}
      >
        {/* Compact, strictly-convex 3D corridor shroud quads (Parallel 33 mode only) */}
        {visibleMaskTiles3D.map((tile) => (
          <Polygon3D
            key={tile.id}
            path={tile.path}
            altitudeMode="CLAMP_TO_GROUND"
            fillColor={maskStyle.fillHex3D}
            strokeColor="#06091000"
            strokeWidth={1}
            geodesic={true}
            drawsOccludedSegments={false}
          />
        ))}

        {/* Full 360° circumglobal gold rails at 34.0°N, 33.0°N, and 32.0°N */}
        {showParallel33Rails &&
          CORRIDOR_RAIL_SEGMENTS.map((seg) => (
            <Polyline3D
              key={seg.id}
              path={seg.path}
              altitudeMode="CLAMP_TO_GROUND"
              strokeColor={seg.kind === 'boundary' ? '#e8b959e6' : '#f7dfa866'}
              strokeWidth={seg.kind === 'boundary' ? 3 : 1.25}
              geodesic={true}
              drawsOccludedSegments={false}
            />
          ))}

        {/* Glowing Geodesic Connection Arcs (Active Circuit + Active GIS Overlays) */}
        {visibleArcs.map((arc) => (
          <Polyline3D
            key={arc.id}
            path={arc.path}
            altitudeMode="CLAMP_TO_GROUND"
            strokeColor={arc.color}
            strokeWidth={arc.width}
            geodesic={arc.geodesic}
            drawsOccludedSegments={false}
          />
        ))}

        {line && foundPath && (
          <Polyline3D
            key={line.id}
            path={foundPath}
            altitudeMode="CLAMP_TO_GROUND"
            strokeColor={LINE_COLOR}
            strokeWidth={5}
            geodesic={true}
            drawsOccludedSegments={false}
          />
        )}

        {/* Active Circuit + Overlaid GIS Stations */}
        {visibleSites.map(({ site, accentColor }) => (
          <AnomalyMarker3D
            key={site.id}
            site={site}
            isSelected={activeSiteId === site.id}
            accentColor={accentColor}
            onSelectSite={onSelectSite}
          />
        ))}

        {/* Free-Clicked Probe Marker */}
        {freeCoord && freePos && (
          <Marker3D
            position={freePos}
            altitudeMode="RELATIVE_TO_GROUND"
            extruded
            sizePreserved
            label={freeCoord.label ?? 'Probe'}
          >
            <Pin
              background="#5ec99a"
              borderColor="#ffffff"
              glyphColor="#090d14"
              scale={1.0}
            />
          </Marker3D>
        )}
      </Map3D>
    );
  }
);
Map3DScene.displayName = 'Map3DScene';

/**
 * Helper inside 2D <GoogleMap> that enforces genuine Satellite/Hybrid tiles,
 * draws the 32°N–34°N isolation mask (when on Parallel 33) or global geodesic circuit arcs,
 * and executes camera jumps.
 */
const Corridor2DOverlay: React.FC<{
  activeCircuit: CircuitMeta;
  overlayCircuitIds: CircuitId[];
  showLabels: boolean;
  showArcs: boolean;
  maskMode: CorridorMaskMode;
  cameraCommand: CameraCommand | null;
  line: AtlasLine | null;
}> = ({
  activeCircuit,
  overlayCircuitIds,
  showLabels,
  showArcs,
  maskMode,
  cameraCommand,
  line,
}) => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const polygonsRef = useRef<google.maps.Polygon[]>([]);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastCmdSeqRef = useRef<number>(-1);

  useEffect(() => {
    if (!map) return;
    map.setMapTypeId(showLabels ? 'hybrid' : 'satellite');
  }, [map, showLabels]);

  useEffect(() => {
    if (!map || !cameraCommand || cameraCommand.seq === lastCmdSeqRef.current) {
      return;
    }
    lastCmdSeqRef.current = cameraCommand.seq;

    if (cameraCommand.kind === 'orbital') {
      map.panTo({
        lat: cameraCommand.lat ?? BAND_CENTER_LAT,
        lng: cameraCommand.lng,
      });
      map.setZoom(3);
    } else if (cameraCommand.kind === 'circuit') {
      map.panTo({
        lat: cameraCommand.camera.lat,
        lng: cameraCommand.camera.lng,
      });
      map.setZoom(cameraCommand.camera.range < 7_000_000 ? 4 : 3);
    } else if (cameraCommand.kind === 'site') {
      map.panTo({ lat: cameraCommand.site.lat, lng: cameraCommand.site.lng });
      map.setZoom(cameraCommand.site.defaultZoom2D);
    } else if (cameraCommand.kind === 'point') {
      map.panTo({ lat: cameraCommand.lat, lng: cameraCommand.lng });
      map.setZoom(cameraCommand.range && cameraCommand.range < 10_000 ? 13 : 10);
    } else if (cameraCommand.kind === 'longitude') {
      map.panTo({
        lat: cameraCommand.lat ?? BAND_CENTER_LAT,
        lng: cameraCommand.lng,
      });
      const curZoom = map.getZoom() ?? 4;
      if (curZoom > 7) {
        map.setZoom(6);
      }
    }
  }, [map, cameraCommand]);

  // Draw Parallel 33 gold rails + active & overlaid global circuit geodesic arcs
  useEffect(() => {
    if (!map || !mapsLib) return;

    for (const line of polylinesRef.current) {
      line.setMap(null);
    }
    polylinesRef.current = [];

    if (
      activeCircuit.restrictToBand33 ||
      overlayCircuitIds.includes('parallel-33')
    ) {
      for (const seg of CORRIDOR_RAIL_SEGMENTS) {
        const polyline = new mapsLib.Polyline({
          path: seg.path,
          strokeColor: seg.kind === 'boundary' ? '#e8b959' : '#f7dfa8',
          strokeOpacity: seg.kind === 'boundary' ? 0.92 : 0.4,
          strokeWeight: seg.kind === 'boundary' ? 2.2 : 1,
          geodesic: false,
          clickable: false,
          zIndex: 4,
          map,
        });
        polylinesRef.current.push(polyline);
      }
    }

    if (showArcs) {
      const arcsToDraw = [
        ...activeCircuit.arcs,
        ...overlayCircuitIds
          .filter((id) => id !== activeCircuit.id)
          .flatMap((id) => CIRCUITS[id].arcs),
      ];
      for (const arc of arcsToDraw) {
        const polyline = new mapsLib.Polyline({
          path: arc.path,
          strokeColor: arc.strokeColor2D,
          strokeOpacity: 0.92,
          strokeWeight: Math.max(2, arc.width * 0.85),
          geodesic: arc.geodesic,
          clickable: false,
          zIndex: 5,
          map,
        });
        polylinesRef.current.push(polyline);
      }
    }

    return () => {
      for (const line of polylinesRef.current) {
        line.setMap(null);
      }
      polylinesRef.current = [];
    };
  }, [map, mapsLib, activeCircuit, overlayCircuitIds, showArcs]);

  useEffect(() => {
    if (!map || !mapsLib || !line) return;
    const polyline = new mapsLib.Polyline({
      path: linePath(line),
      strokeColor: LINE_COLOR,
      strokeWeight: 4,
      geodesic: true,
      clickable: false,
      zIndex: 6,
      map,
    });
    return () => polyline.setMap(null);
  }, [map, mapsLib, line]);

  // Draw 32°N–34°N corridor shroud polygons ONLY when Parallel 33 is active
  useEffect(() => {
    if (!map || !mapsLib) return;

    for (const poly of polygonsRef.current) {
      poly.setMap(null);
    }
    polygonsRef.current = [];

    if (!activeCircuit.restrictToBand33 || maskMode === 'off') return;

    const style = MASK_STYLE_BY_MODE[maskMode];
    for (const tile of CORRIDOR_MASK_TILES_2D) {
      const polygon = new mapsLib.Polygon({
        paths: tile.path,
        fillColor: style.fillHex2D,
        fillOpacity: style.fillOpacity2D,
        strokeWeight: 0,
        strokeOpacity: 0,
        geodesic: false,
        clickable: false,
        zIndex: 2,
        map,
      });
      polygonsRef.current.push(polygon);
    }

    return () => {
      for (const poly of polygonsRef.current) {
        poly.setMap(null);
      }
      polygonsRef.current = [];
    };
  }, [map, mapsLib, activeCircuit.restrictToBand33, maskMode]);

  return null;
};

/**
 * Interactive Google Street View panorama mounted via useMapsLibrary('streetView').
 */
const StreetViewViewport: React.FC<{
  panoId: string | null;
  lat: number;
  lng: number;
  onExit: () => void;
}> = ({ panoId, lat, lng, onExit }) => {
  const streetViewLib = useMapsLibrary('streetView');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!streetViewLib || !containerRef.current) return;

    const options: google.maps.StreetViewPanoramaOptions = {
      position: { lat, lng },
      pov: { heading: 0, pitch: 4 },
      zoom: 1,
      addressControl: true,
      fullscreenControl: false,
      motionTracking: false,
    };
    if (panoId) {
      options.pano = panoId;
    }

    const pano = new streetViewLib.StreetViewPanorama(
      containerRef.current,
      options
    );
    return () => {
      pano.setVisible(false);
    };
  }, [streetViewLib, panoId, lat, lng]);

  return (
    <div className="relative w-full h-full bg-[#070a10]">
      <div ref={containerRef} className="w-full h-full" />
      <button
        onClick={onExit}
        className="fixed top-20 left-5 z-20 flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-white/15 bg-[#090d16]/95 text-[#ece8df] hover:border-[#d4a359]/60 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5 text-[#e8b959]" />
        Return to 3D Globe
      </button>
    </div>
  );
};

export const SurfaceExplorer: React.FC<SurfaceExplorerProps> = ({
  activeCircuit,
  overlayCircuitIds,
  onToggleOverlayCircuit,
  onClearOverlays,
  activeSite,
  freeCoord,
  renderMode,
  onRenderModeChange,
  maskMode,
  onCycleMaskMode,
  showArcs,
  onToggleArcs,
  cameraCommand,
  streetViewAvailable,
  streetViewPanoId,
  streetViewLocation,
  onSelectSite,
  onSelectCoordinate,
  onRequestOrbitalView,
  onCameraLngChange,
  onCameraRangeChange,
  line,
  lineHeadRef,
  lineHitId,
  sunDate,
  leftPanel,
}) => {
  const engineRef = useRef<GlobeEngine | null>(null);
  const map3dRef = useRef<Map3DRef | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [overlaysMenuOpen, setOverlaysMenuOpen] = useState(false);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [map3dError, setMap3dError] = useState(false);
  const [mask3DSupported, setMask3DSupported] = useState(true);
  const [map3dMountKey, setMap3dMountKey] = useState(0);
  const [hemisphereBucketLng, setHemisphereBucketLng] = useState<number>(-30);

  const [firstCamera] = useState(() =>
    renderMode === 'orb'
      ? {
          // Open on the line between night and day, wherever it is right now.
          lat: 24,
          lng: dawnDusk(BAND_CENTER_LAT, sunDate)!.dawnLng,
          range: ORBITAL_RANGE_METERS * ORBIT_SCALE,
          tilt: 0,
          heading: 0,
        }
      : {
          lat: INITIAL_CENTER.lat,
          lng: INITIAL_CENTER.lng,
          range: ORBITAL_RANGE_METERS,
          tilt: 24,
          heading: 0,
        }
  );
  const liveCameraRef = useRef(firstCamera);

  const [hudCamera, setHudCamera] = useState(liveCameraRef.current);
  const hudThrottleRef = useRef<number | null>(null);
  const lastExecutedSeqRef = useRef<number>(-1);

  // Automatic self-healing recovery if map3d.wasm ever throws a WebAssembly RuntimeError
  useEffect(() => {
    if (renderMode !== '3d' || map3dError) return;

    const handleWasmFailure = (ev: ErrorEvent) => {
      const msg = `${ev.message ?? ''} ${ev.filename ?? ''}`;
      const isMap3DWasm =
        msg.includes('map3d.wasm') ||
        msg.includes('map3d_wasm') ||
        (msg.includes('memory access out of bounds') && renderMode === '3d');
      if (!isMap3DWasm) return;

      ev.preventDefault();
      if (mask3DSupported) {
        // Stage 1 recovery: drop 3D mask polygons while keeping real 3D Earth + geodesic lines + pins
        setMask3DSupported(false);
        setMap3dMountKey((k) => k + 1);
      } else {
        // Stage 2 recovery: cleanly fall back to full-featured 2D Satellite
        setMap3dError(true);
        onRenderModeChange('2d');
      }
    };

    window.addEventListener('error', handleWasmFailure);
    return () => window.removeEventListener('error', handleWasmFailure);
  }, [renderMode, map3dError, mask3DSupported, onRenderModeChange]);

  // Cleanup HUD throttle timer on unmount
  useEffect(() => {
    return () => {
      if (hudThrottleRef.current !== null) {
        window.clearTimeout(hudThrottleRef.current);
      }
    };
  }, []);

  // Execute camera flight commands smoothly on the live Google 3D Earth globe
  useEffect(() => {
    if (
      renderMode !== '3d' ||
      map3dError ||
      !cameraCommand ||
      cameraCommand.seq === lastExecutedSeqRef.current
    ) {
      return;
    }

    const executeFlight = () => {
      const api = map3dRef.current;
      if (!api?.map3d) return false;

      lastExecutedSeqRef.current = cameraCommand.seq;
      setIsOrbiting(false);

      const cur = liveCameraRef.current;

      try {
        api.stopCameraAnimation();

        if (cameraCommand.kind === 'orbital') {
          setHemisphereBucketLng(Math.round(cameraCommand.lng / 30) * 30);
          api.flyCameraTo({
            endCamera: {
              center: {
                lat: cameraCommand.lat ?? BAND_CENTER_LAT,
                lng: cameraCommand.lng,
                altitude: 0,
              },
              range: cameraCommand.range ?? ORBITAL_RANGE_METERS,
              tilt: 22,
              heading: 0,
              roll: 0,
            },
            durationMillis: 2200,
          });
        } else if (cameraCommand.kind === 'circuit') {
          const cam = cameraCommand.camera;
          setHemisphereBucketLng(Math.round(cam.lng / 30) * 30);
          api.flyCameraTo({
            endCamera: {
              center: { lat: cam.lat, lng: cam.lng, altitude: 0 },
              range: cam.range,
              tilt: cam.tilt,
              heading: cam.heading,
              roll: 0,
            },
            durationMillis: 2100,
          });
        } else if (cameraCommand.kind === 'site') {
          const { site } = cameraCommand;
          setHemisphereBucketLng(Math.round(site.lng / 30) * 30);
          api.flyCameraTo({
            endCamera: {
              center: {
                lat: site.lat,
                lng: site.lng,
                altitude: site.camera3D.altitude,
              },
              range: site.camera3D.range,
              tilt: site.camera3D.tilt,
              heading: site.camera3D.heading,
              roll: 0,
            },
            durationMillis: 2500,
          });
        } else if (cameraCommand.kind === 'point') {
          setHemisphereBucketLng(Math.round(cameraCommand.lng / 30) * 30);
          api.flyCameraTo({
            endCamera: {
              center: {
                lat: cameraCommand.lat,
                lng: cameraCommand.lng,
                altitude: 40,
              },
              range: cameraCommand.range ?? 24_000,
              tilt: 54,
              heading: 12,
              roll: 0,
            },
            durationMillis: 2200,
          });
        } else if (cameraCommand.kind === 'longitude') {
          setHemisphereBucketLng(Math.round(cameraCommand.lng / 30) * 30);
          const isOrbital = cur.range > 1_200_000;
          api.flyCameraTo({
            endCamera: {
              center: {
                lat: cameraCommand.lat ?? BAND_CENTER_LAT,
                lng: cameraCommand.lng,
                altitude: 0,
              },
              range: isOrbital
                ? Math.max(cur.range, 7_500_000)
                : Math.max(Math.min(cur.range, 450_000), 80_000),
              tilt: isOrbital ? 22 : 45,
              heading: 0,
              roll: 0,
            },
            durationMillis: 1900,
          });
        } else if (cameraCommand.kind === 'orbit') {
          const cam = cameraCommand.site?.camera3D ?? {
            altitude: 50,
            range: Math.max(600, Math.min(cur.range, 6_000)),
            tilt: 60,
            heading: cur.heading,
          };
          setIsOrbiting(true);
          api.flyCameraAround({
            camera: {
              center: {
                lat: cameraCommand.lat,
                lng: cameraCommand.lng,
                altitude: cam.altitude,
              },
              range: cam.range,
              tilt: cam.tilt,
              heading: cam.heading,
              roll: 0,
            },
            durationMillis: 26000,
            rounds: 1,
          });
        }
        return true;
      } catch {
        return false;
      }
    };

    if (!executeFlight()) {
      const timer = window.setTimeout(executeFlight, 450);
      return () => window.clearTimeout(timer);
    }
  }, [renderMode, map3dError, cameraCommand]);

  const handleOrbitToggle = useCallback(() => {
    if (renderMode === 'orb') {
      const engine = engineRef.current;
      if (!engine) return;
      if (isOrbiting) {
        engine.settle();
      } else {
        const cur = liveCameraRef.current;
        const close = cur.range < 1_200_000;
        engine.startOrbit({
          lat: activeSite?.lat ?? freeCoord?.lat ?? cur.lat,
          lng: activeSite?.lng ?? freeCoord?.lng ?? cur.lng,
          range: close ? cur.range : 9_000,
          tilt: 55,
        });
      }
      setIsOrbiting(!isOrbiting);
      return;
    }
    const api = map3dRef.current;
    if (!api?.map3d) return;

    if (isOrbiting) {
      api.stopCameraAnimation();
      setIsOrbiting(false);
      return;
    }

    const cur = liveCameraRef.current;
    const focusLat = activeSite?.lat ?? freeCoord?.lat ?? cur.lat;
    const focusLng = activeSite?.lng ?? freeCoord?.lng ?? cur.lng;
    const cam = activeSite?.camera3D ?? {
      altitude: 40,
      range: Math.max(650, Math.min(cur.range, 12_000)),
      tilt: 60,
      heading: cur.heading,
    };

    try {
      setIsOrbiting(true);
      api.flyCameraAround({
        camera: {
          center: { lat: focusLat, lng: focusLng, altitude: cam.altitude },
          range: cam.range,
          tilt: cam.tilt,
          heading: cam.heading,
          roll: 0,
        },
        durationMillis: 26000,
        rounds: 1,
      });
    } catch {
      setIsOrbiting(false);
    }
  }, [renderMode, isOrbiting, activeSite, freeCoord]);

  // Throttled camera listener so 60fps globe movement never causes React render storms
  const handleCameraChanged = useCallback(
    (ev: Map3DCameraChangedEvent) => {
      const { center, range, tilt, heading } = ev.detail;
      liveCameraRef.current = {
        lat: center.lat,
        lng: center.lng,
        range,
        tilt,
        heading,
      };

      if (hudThrottleRef.current === null) {
        hudThrottleRef.current = window.setTimeout(() => {
          hudThrottleRef.current = null;
          const latest = liveCameraRef.current;
          setHudCamera(latest);
          onCameraLngChange?.(latest.lng);
          onCameraRangeChange?.(latest.range);
          const nextBucket = Math.round(latest.lng / 30) * 30;
          setHemisphereBucketLng((prev) =>
            prev === nextBucket ? prev : nextBucket
          );
        }, 150);
      }
    },
    [onCameraLngChange, onCameraRangeChange]
  );

  const handleOrbCamera = useCallback(
    (cam: GlobeCamera) => {
      liveCameraRef.current = cam;
      setHudCamera(cam);
      onCameraLngChange?.(cam.lng);
      onCameraRangeChange?.(cam.range);
    },
    [onCameraLngChange, onCameraRangeChange]
  );

  const handleOrbClick = useCallback(
    (lat: number, lng: number) => {
      if (activeCircuit.restrictToBand33 && !isInsideBand(lat)) return;
      onSelectCoordinate(lat, lng, liveCameraRef.current.range > 450_000);
    },
    [activeCircuit.restrictToBand33, onSelectCoordinate]
  );

  const handleMap3DClick = useCallback(
    (ev: Map3DClickEvent) => {
      const pos = ev.detail.position;
      if (!pos) return;
      if (!activeCircuit.restrictToBand33 || isInsideBand(pos.lat)) {
        const shouldZoomIn = liveCameraRef.current.range > 450_000;
        onSelectCoordinate(pos.lat, pos.lng, shouldZoomIn);
      }
    },
    [activeCircuit.restrictToBand33, onSelectCoordinate]
  );

  const handleAnimationEnd = useCallback(() => {
    setIsOrbiting(false);
  }, []);

  const handleMap3DError = useCallback(() => {
    setMap3dError(true);
    onRenderModeChange('2d');
  }, [onRenderModeChange]);

  const snapBackIntoCorridor = useCallback(() => {
    const cur = liveCameraRef.current;
    const clampedLat = clampLatToBand(cur.lat);
    if (renderMode === 'orb') {
      engineRef.current?.flyTo({
        lat: clampedLat,
        range: Math.max(9_000, Math.min(cur.range, 60_000)),
      });
    } else if (renderMode === '3d' && map3dRef.current?.map3d) {
      map3dRef.current.flyCameraTo({
        endCamera: {
          center: { lat: clampedLat, lng: cur.lng, altitude: 60 },
          range: Math.min(cur.range, 60_000),
          tilt: 52,
          heading: cur.heading,
          roll: 0,
        },
        durationMillis: 1400,
      });
    }
    onSelectCoordinate(clampedLat, cur.lng, false);
  }, [renderMode, onSelectCoordinate]);

  const handleSwitchTo3D = useCallback(() => {
    if (map3dError) {
      setMap3dError(false);
      setMap3dMountKey((k) => k + 1);
    }
    onRenderModeChange('3d');
  }, [map3dError, onRenderModeChange]);

  const isAtOrbitalAltitude = hudCamera.range > 1_800_000;
  const outOfBand =
    activeCircuit.restrictToBand33 &&
    !isAtOrbitalAltitude &&
    !isInsideBand(hudCamera.lat);

  const activeTargetLat =
    activeSite?.lat ?? freeCoord?.lat ?? activeCircuit.initialCamera.lat;
  const activeTargetLng =
    activeSite?.lng ?? freeCoord?.lng ?? activeCircuit.initialCamera.lng;

  const visibleSites = useMemo(() => {
    const seen = new Set<string>();
    const out: Array<{ site: AtlasSite; accentColor: string }> = [];
    for (const s of activeCircuit.sites) {
      seen.add(s.id);
      out.push({ site: s, accentColor: activeCircuit.accentColor });
    }
    for (const id of overlayCircuitIds) {
      if (id === activeCircuit.id) continue;
      const c = CIRCUITS[id];
      for (const s of c.sites) {
        if (!seen.has(s.id)) {
          seen.add(s.id);
          out.push({ site: s, accentColor: c.accentColor });
        }
      }
    }
    return out;
  }, [activeCircuit, overlayCircuitIds]);

  const orbSites = useMemo(() => {
    const shown = visibleSites.map((v) => v.site);
    const ids = new Set(shown.map((s) => s.id));
    // A found line can thread circuits that are not switched on; show its places too.
    const extra = line?.hits.map((h) => h.site).filter((s) => !ids.has(s.id)) ?? [];
    return [...shown, ...extra];
  }, [visibleSites, line]);

  const orbArcs = useMemo(
    () =>
      showArcs
        ? [activeCircuit.id, ...overlayCircuitIds].flatMap((id) => CIRCUITS[id].arcs)
        : [],
    [showArcs, activeCircuit.id, overlayCircuitIds]
  );

  if (renderMode === 'streetview' && streetViewAvailable) {
    return (
      <StreetViewViewport
        panoId={streetViewPanoId}
        lat={streetViewLocation?.lat ?? activeTargetLat}
        lng={streetViewLocation?.lng ?? activeTargetLng}
        onExit={() => onRenderModeChange('3d')}
      />
    );
  }

  const maskStyle = MASK_STYLE_BY_MODE[maskMode];
  const hasAnyArcs =
    activeCircuit.arcs.length > 0 ||
    overlayCircuitIds.some((id) => CIRCUITS[id].arcs.length > 0);

  return (
    <div className="relative w-full h-full bg-[#060910] overflow-hidden">
      {/* Primary Full-Viewport Canvas: Real Google Photorealistic 3D Globe OR 2D Google Satellite */}
      {renderMode === 'orb' ? (
        <ObsidianGlobe
          start={liveCameraRef.current}
          sites={orbSites}
          arcs={orbArcs}
          showRails={
            activeCircuit.restrictToBand33 ||
            overlayCircuitIds.includes('parallel-33')
          }
          maskMode={activeCircuit.restrictToBand33 ? maskMode : null}
          line={line}
          lineHeadRef={lineHeadRef}
          lineHitId={lineHitId}
          sunDate={sunDate}
          activeSiteId={activeSite?.id ?? null}
          freeCoord={freeCoord}
          cameraCommand={cameraCommand}
          engineRef={engineRef}
          insets={
            window.innerWidth < 1000
              ? { left: 0, right: 0, bottom: 120 }
              : {
                  left: leftPanel ? 370 : 0,
                  right: activeSite || freeCoord ? 440 : 0,
                  bottom: 170,
                }
          }
          onSelectSite={onSelectSite}
          onSurfaceClick={handleOrbClick}
          onCamera={handleOrbCamera}
          onFlightEnd={handleAnimationEnd}
        />
      ) : renderMode === '3d' && !map3dError ? (
        <Map3DScene
          map3dRef={map3dRef}
          mountKey={map3dMountKey}
          activeCircuit={activeCircuit}
          overlayCircuitIds={overlayCircuitIds}
          showLabels={showLabels}
          showArcs={showArcs}
          maskMode={maskMode}
          mask3DSupported={mask3DSupported}
          hemisphereBucketLng={hemisphereBucketLng}
          activeSiteId={activeSite?.id ?? null}
          freeCoord={freeCoord}
          line={line}
          onSelectSite={onSelectSite}
          onCameraChanged={handleCameraChanged}
          onClick={handleMap3DClick}
          onAnimationEnd={handleAnimationEnd}
          onError={handleMap3DError}
        />
      ) : (
        <GoogleMap
          style={{ width: '100%', height: '100%' }}
          mapId="DEMO_MAP_ID"
          mapTypeId={showLabels ? 'hybrid' : 'satellite'}
          defaultCenter={{
            lat: activeTargetLat,
            lng: activeTargetLng,
          }}
          defaultZoom={activeSite ? activeSite.defaultZoom2D : 3}
          minZoom={2}
          gestureHandling="greedy"
          disableDefaultUI={false}
          streetViewControl={false}
          fullscreenControl={false}
          mapTypeControl={false}
          internalUsageAttributionIds={ATTRIBUTION_IDS}
          onCenterChanged={(ev) => {
            const c = ev.detail.center;
            liveCameraRef.current = {
              ...liveCameraRef.current,
              lat: c.lat,
              lng: c.lng,
            };
            setHudCamera(liveCameraRef.current);
            onCameraLngChange?.(c.lng);
          }}
          onZoomChanged={(ev) => {
            const z = ev.detail.zoom;
            const approxRange = Math.round(40_000_000 / Math.pow(2, z));
            liveCameraRef.current = {
              ...liveCameraRef.current,
              range: approxRange,
            };
            setHudCamera(liveCameraRef.current);
            onCameraRangeChange?.(approxRange);
          }}
          onClick={(ev) => {
            const ll = ev.detail.latLng;
            if (ll && (!activeCircuit.restrictToBand33 || isInsideBand(ll.lat))) {
              onSelectCoordinate(ll.lat, ll.lng, false);
            }
          }}
        >
          <Corridor2DOverlay
            activeCircuit={activeCircuit}
            overlayCircuitIds={overlayCircuitIds}
            showLabels={showLabels}
            showArcs={showArcs}
            maskMode={maskMode}
            cameraCommand={cameraCommand}
            line={line}
          />
          {visibleSites.map(({ site, accentColor }) => {
            const isSelected = activeSite?.id === site.id;
            const cat = CATEGORY_META[site.category];
            return (
              <AdvancedMarker
                key={site.id}
                position={{ lat: site.lat, lng: site.lng }}
                title={`${String(site.stopNumber).padStart(2, '0')}. ${site.name}`}
                onClick={() => onSelectSite(site)}
              >
                <Pin
                  background={isSelected ? accentColor : cat.color}
                  borderColor={isSelected ? '#ffffff' : '#0b101b'}
                  glyphColor="#090d14"
                  glyphText={String(site.stopNumber)}
                  scale={isSelected ? 1.2 : 0.86}
                />
              </AdvancedMarker>
            );
          })}
          {freeCoord && (
            <AdvancedMarker
              position={{ lat: freeCoord.lat, lng: freeCoord.lng }}
              title={freeCoord.label ?? 'Global Probe'}
            >
              <Pin
                background="#5ec99a"
                borderColor="#ffffff"
                glyphColor="#090d14"
                scale={1.0}
              />
            </AdvancedMarker>
          )}
        </GoogleMap>
      )}

      {/* Top-Left Compact Spatial Controls (solid obsidian, zero backdrop-filter over WebGL) */}
      <div className="fixed top-20 bottom-[var(--dock)] left-5 z-20 flex flex-col gap-2 max-w-[calc(100vw-2.5rem)] pointer-events-none *:pointer-events-auto">
        <div className="relative self-start flex items-center flex-wrap gap-1 p-1 rounded-lg border border-white/12 bg-[#090d16]/94 shadow-xl">
          <button
            onClick={() => onRenderModeChange('orb')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              renderMode === 'orb'
                ? 'bg-[#d4a359] text-[#090d14]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title="Live day and night, with satellite ground up close"
          >
            <CircleDot className="w-3.5 h-3.5" />
            Obsidian
          </button>

          <button
            onClick={handleSwitchTo3D}
            disabled={!HAS_GOOGLE}
            className={`disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              renderMode === '3d' && !map3dError
                ? 'bg-[#d4a359] text-[#090d14]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title={HAS_GOOGLE ? 'Google photorealistic 3D' : 'Needs a Google Maps key: add one in Settings'}
          >
            <Globe className="w-3.5 h-3.5" />
            {map3dError ? 'Retry 3D' : 'Google 3D'}
          </button>

          <button
            onClick={() => onRenderModeChange('2d')}
            disabled={!HAS_GOOGLE}
            className={`disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              renderMode === '2d' || (renderMode === '3d' && map3dError)
                ? 'bg-[#d4a359] text-[#090d14]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title={HAS_GOOGLE ? 'Top-down Google Satellite imagery' : 'Needs a Google Maps key: add one in Settings'}
          >
            <MapIcon className="w-3.5 h-3.5" />
            2D Satellite
          </button>

          <div className="w-px h-4 bg-white/12 mx-0.5" />

          <button
            onClick={onRequestOrbitalView}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md text-[#ece8df] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Pull back to orbital overview of active circuit"
          >
            <Compass
              className="w-3.5 h-3.5"
              style={{ color: activeCircuit.accentColor }}
            />
            Space View
          </button>

          {activeCircuit.restrictToBand33 &&
            (renderMode !== '3d' || mask3DSupported) && (
              <button
                onClick={onCycleMaskMode}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  maskMode !== 'off'
                    ? 'bg-white/10 text-[#f7dfa8]'
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
                title="Cycle 32°N–34°N corridor isolation mask (Isolated / Dimmed / Full Earth)"
              >
                {maskMode === 'off' ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-[#e8b959]" />
                )}
                {maskStyle.label}
              </button>
            )}

          {hasAnyArcs && (
            <button
              onClick={onToggleArcs}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showArcs
                  ? 'bg-white/10 text-[#f7f2e8]'
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
              title="Toggle geodesic connection vectors on the globe"
            >
              <GitBranch
                className="w-3.5 h-3.5"
                style={{ color: showArcs ? activeCircuit.accentColor : undefined }}
              />
              Vectors
            </button>
          )}

          {/* Multi-Layer GIS Overlay Picker */}
          <button
            onClick={() => setOverlaysMenuOpen((v) => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              overlaysMenuOpen || overlayCircuitIds.length > 0
                ? 'bg-white/12 text-[#f7f2e8]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title="Overlay additional GIS layers (Ley Lines, UAP, Power Triad, Star Forts, Dragon Lines) simultaneously"
          >
            <Plus
              className="w-3.5 h-3.5"
              style={{
                color:
                  overlayCircuitIds.length > 0
                    ? activeCircuit.accentColor
                    : undefined,
              }}
            />
            {overlayCircuitIds.length > 0
              ? `Overlays (${overlayCircuitIds.length})`
              : 'Overlays'}
          </button>

          {renderMode !== 'orb' && (
          <button
            onClick={() => setShowLabels((v) => !v)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showLabels
                ? 'bg-white/10 text-white'
                : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            title="Toggle place & border labels over satellite imagery"
          >
            <Layers className="w-3.5 h-3.5" />
            Labels
          </button>
          )}

          {(renderMode === 'orb' || (renderMode === '3d' && !map3dError)) && (
            <button
              onClick={handleOrbitToggle}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isOrbiting
                  ? 'bg-[#d4a359] text-[#090d14]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title="Orbit camera 360° around current station"
            >
              <Orbit className="w-3.5 h-3.5" />
              {isOrbiting ? 'Stop' : 'Orbit 360°'}
            </button>
          )}

          {streetViewAvailable && (
            <button
              onClick={() => onRenderModeChange('streetview')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md text-[#5ec99a] hover:bg-[#5ec99a]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Drop into live Google Street View"
            >
              <Eye className="w-3.5 h-3.5" />
              Street View
            </button>
          )}
        </div>

        {/* Multi-Layer GIS Overlay Checklist Dropdown */}
        {overlaysMenuOpen && (
          <div className="w-72 rounded-lg border border-white/14 bg-[#090d16]/96 shadow-2xl p-2.5 space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-mono-tabular uppercase tracking-wider text-slate-400">
                Overlay GIS Layers
              </span>
              {overlayCircuitIds.length > 0 && (
                <button
                  onClick={onClearOverlays}
                  className="text-[11px] text-[#e8b959] hover:underline cursor-pointer"
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="space-y-1">
              {CIRCUIT_LIST.filter((c) => c.id !== activeCircuit.id).map(
                (circuit) => {
                  const isOn = overlayCircuitIds.includes(circuit.id);
                  return (
                    <button
                      key={circuit.id}
                      onClick={() => onToggleOverlayCircuit(circuit.id)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                        isOn
                          ? 'bg-white/10 text-[#f7f2e8]'
                          : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: circuit.accentColor }}
                        />
                        <span className="truncate">{circuit.shortLabel}</span>
                        <span className="text-[10px] font-mono-tabular text-slate-500">
                          ({circuit.sites.length})
                        </span>
                      </span>
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          isOn
                            ? 'border-[#d4a359] bg-[#d4a359] text-[#090d14]'
                            : 'border-white/20 bg-transparent'
                        }`}
                      >
                        {isOn && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>
        )}

        {/* Quiet Live Coordinates & Altitude Readout */}
        <div className="inline-flex items-center gap-2.5 self-start px-3 py-1.5 rounded-md border border-white/10 bg-[#090d16]/90 text-[11px] font-mono-tabular text-slate-300">
          <span>{formatDecimalCoords(hudCamera.lat, hudCamera.lng)}</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-400">
            {hudCamera.range >= 1_000_000
              ? `Orbit ${(hudCamera.range / 1_000).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`
              : hudCamera.range >= 1000
                ? `Alt ${(hudCamera.range / 1000).toFixed(1)} km`
                : `Alt ${Math.round(hudCamera.range)} m`}
          </span>
          {(renderMode === 'orb' || (renderMode === '3d' && !map3dError)) && (
            <>
              <span
                className="text-slate-600 hidden sm:inline"
                aria-hidden="true"
              >
                ·
              </span>
              <span className="text-slate-500 hidden sm:inline">
                Drag to pan · Scroll to dive · Shift+drag to tilt
              </span>
            </>
          )}
        </div>

        {leftPanel}

        {/* Geodesic Vector Legend for Global Circuits & Active Overlays */}
        {!leftPanel && showArcs && hasAnyArcs && (
          <div className="hidden md:flex flex-wrap items-center gap-x-4 gap-y-1 self-start px-3 py-1.5 rounded-md border border-white/10 bg-[#090d16]/90 text-[11px] text-slate-300">
            {activeCircuit.arcs.length > 0 &&
              activeCircuit.legend.map((entry) => (
                <div
                  key={entry.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <span
                    className="inline-block w-3 h-[2px] rounded-full shrink-0"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-slate-300">{entry.label}</span>
                </div>
              ))}
            {overlayCircuitIds.map((id) => {
              const c = CIRCUITS[id];
              return (
                <div key={id} className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block w-3 h-[2px] rounded-full shrink-0"
                    style={{ backgroundColor: c.accentColor }}
                  />
                  <span className="text-slate-400">
                    +{c.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Corridor Guard Banner when zoomed in outside 32°N–34°N (Parallel 33 mode only) */}
      {outOfBand && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 rounded-lg border border-[#d4a359]/45 bg-[#090d16]/96 shadow-xl">
          <span className="text-xs text-slate-300">
            Outside 32°N–34°N corridor (
            <span className="font-mono-tabular text-[#e8b959]">
              {Math.abs(hudCamera.lat).toFixed(2)}°
              {hudCamera.lat >= 0 ? 'N' : 'S'}
            </span>
            )
          </span>
          <button
            onClick={snapBackIntoCorridor}
            className="px-3 py-1 text-xs font-medium rounded bg-[#d4a359] text-[#090d14] hover:bg-[#e5b86e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Return to 33°N
          </button>
        </div>
      )}
    </div>
  );
};
