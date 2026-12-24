import React, { useCallback, useEffect, useRef, useState } from 'react';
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
  Compass,
  Eye,
  EyeOff,
  Globe,
  Layers,
  Map as MapIcon,
  Orbit,
  RotateCcw,
} from 'lucide-react';
import {
  CATEGORY_META,
  PARALLEL_33_SITES,
  ParallelSite,
} from '../data/parallel33Sites';
import {
  CORRIDOR_MASK_TILES,
  CORRIDOR_RAIL_SEGMENTS,
  CorridorMaskMode,
  MASK_STYLE_BY_MODE,
} from '../utils/corridorGeometry';
import {
  BAND_CENTER_LAT,
  clampLatToBand,
  formatDecimalCoords,
  isInsideBand,
} from '../utils/geoMath';

export type SurfaceRenderMode = '3d' | '2d' | 'streetview';

export type CameraCommand =
  | { seq: number; kind: 'orbital'; lng: number }
  | { seq: number; kind: 'site'; site: ParallelSite }
  | { seq: number; kind: 'point'; lat: number; lng: number; range?: number }
  | { seq: number; kind: 'longitude'; lng: number }
  | { seq: number; kind: 'orbit'; lat: number; lng: number; site: ParallelSite | null };

interface SurfaceExplorerProps {
  activeSite: ParallelSite | null;
  freeCoord: { lat: number; lng: number; label?: string } | null;
  renderMode: SurfaceRenderMode;
  onRenderModeChange: (mode: SurfaceRenderMode) => void;
  maskMode: CorridorMaskMode;
  onCycleMaskMode: () => void;
  cameraCommand: CameraCommand | null;
  streetViewAvailable: boolean;
  streetViewPanoId: string | null;
  streetViewLocation: { lat: number; lng: number } | null;
  onSelectSite: (site: ParallelSite) => void;
  onSelectCoordinate: (lat: number, lng: number, shouldZoomIn?: boolean) => void;
  onRequestOrbitalView: () => void;
  onCameraLngChange?: (lng: number) => void;
  onCameraRangeChange?: (range: number) => void;
}

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

export const ORBITAL_RANGE_METERS = 11_500_000;
const INITIAL_CENTER = { lat: BAND_CENTER_LAT, lng: -42.0, altitude: 0 };

/**
 * Helper inside 2D <GoogleMap> that enforces genuine Satellite/Hybrid tiles,
 * draws the 32°N–34°N isolation mask + gold corridor rails, and executes camera jumps.
 */
const Corridor2DOverlay: React.FC<{
  showLabels: boolean;
  maskMode: CorridorMaskMode;
  cameraCommand: CameraCommand | null;
}> = ({ showLabels, maskMode, cameraCommand }) => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');
  const polygonsRef = useRef<google.maps.Polygon[]>([]);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastCmdSeqRef = useRef<number>(-1);

  // Force genuine Google Satellite / Hybrid map type (never flat roadmap)
  useEffect(() => {
    if (!map) return;
    map.setMapTypeId(showLabels ? 'hybrid' : 'satellite');
  }, [map, showLabels]);

  // Execute camera navigation commands in 2D Satellite view
  useEffect(() => {
    if (!map || !cameraCommand || cameraCommand.seq === lastCmdSeqRef.current) {
      return;
    }
    lastCmdSeqRef.current = cameraCommand.seq;

    if (cameraCommand.kind === 'orbital') {
      map.panTo({ lat: BAND_CENTER_LAT, lng: cameraCommand.lng });
      map.setZoom(3);
    } else if (cameraCommand.kind === 'site') {
      map.panTo({ lat: cameraCommand.site.lat, lng: cameraCommand.site.lng });
      map.setZoom(cameraCommand.site.defaultZoom2D);
    } else if (cameraCommand.kind === 'point') {
      map.panTo({ lat: cameraCommand.lat, lng: cameraCommand.lng });
      map.setZoom(cameraCommand.range && cameraCommand.range < 10_000 ? 13 : 10);
    } else if (cameraCommand.kind === 'longitude') {
      map.panTo({ lat: BAND_CENTER_LAT, lng: cameraCommand.lng });
      const curZoom = map.getZoom() ?? 4;
      if (curZoom > 7) {
        map.setZoom(6);
      }
    }
  }, [map, cameraCommand]);

  // Draw the 360° 32°N–34°N corridor boundary rails once
  useEffect(() => {
    if (!map || !mapsLib) return;

    for (const line of polylinesRef.current) {
      line.setMap(null);
    }
    polylinesRef.current = [];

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

    return () => {
      for (const line of polylinesRef.current) {
        line.setMap(null);
      }
      polylinesRef.current = [];
    };
  }, [map, mapsLib]);

  // Draw & update the 12 global mask polygons isolating 32°N–34°N
  useEffect(() => {
    if (!map || !mapsLib) return;

    for (const poly of polygonsRef.current) {
      poly.setMap(null);
    }
    polygonsRef.current = [];

    const style = MASK_STYLE_BY_MODE[maskMode];
    if (maskMode === 'off') return;

    for (const tile of CORRIDOR_MASK_TILES) {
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
  }, [map, mapsLib, maskMode]);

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
  activeSite,
  freeCoord,
  renderMode,
  onRenderModeChange,
  maskMode,
  onCycleMaskMode,
  cameraCommand,
  streetViewAvailable,
  streetViewPanoId,
  streetViewLocation,
  onSelectSite,
  onSelectCoordinate,
  onRequestOrbitalView,
  onCameraLngChange,
  onCameraRangeChange,
}) => {
  const map3dRef = useRef<Map3DRef | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [isOrbiting, setIsOrbiting] = useState(false);
  const [map3dError, setMap3dError] = useState(false);
  const [map3dMountKey, setMap3dMountKey] = useState(0);

  const [liveCamera, setLiveCamera] = useState({
    lat: INITIAL_CENTER.lat,
    lng: INITIAL_CENTER.lng,
    range: ORBITAL_RANGE_METERS,
    tilt: 26,
    heading: 0,
  });

  const lastExecutedSeqRef = useRef<number>(-1);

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

      try {
        api.stopCameraAnimation();

        if (cameraCommand.kind === 'orbital') {
          api.flyCameraTo({
            endCamera: {
              center: { lat: BAND_CENTER_LAT, lng: cameraCommand.lng, altitude: 0 },
              range: ORBITAL_RANGE_METERS,
              tilt: 26,
              heading: 0,
              roll: 0,
            },
            durationMillis: 2200,
          });
        } else if (cameraCommand.kind === 'site') {
          const { site } = cameraCommand;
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
            durationMillis: 2600,
          });
        } else if (cameraCommand.kind === 'point') {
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
          const isOrbital = liveCamera.range > 1_200_000;
          api.flyCameraTo({
            endCamera: {
              center: {
                lat: BAND_CENTER_LAT,
                lng: cameraCommand.lng,
                altitude: 0,
              },
              range: isOrbital
                ? Math.max(liveCamera.range, 7_500_000)
                : Math.max(Math.min(liveCamera.range, 450_000), 80_000),
              tilt: isOrbital ? 26 : 45,
              heading: 0,
              roll: 0,
            },
            durationMillis: 1900,
          });
        } else if (cameraCommand.kind === 'orbit') {
          const cam = cameraCommand.site?.camera3D ?? {
            altitude: 50,
            range: Math.max(600, Math.min(liveCamera.range, 6_000)),
            tilt: 60,
            heading: liveCamera.heading,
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
  }, [renderMode, map3dError, cameraCommand, liveCamera.range, liveCamera.heading]);

  const handleOrbitToggle = useCallback(() => {
    const api = map3dRef.current;
    if (!api?.map3d) return;

    if (isOrbiting) {
      api.stopCameraAnimation();
      setIsOrbiting(false);
      return;
    }

    const focusLat = activeSite?.lat ?? freeCoord?.lat ?? liveCamera.lat;
    const focusLng = activeSite?.lng ?? freeCoord?.lng ?? liveCamera.lng;
    const cam = activeSite?.camera3D ?? {
      altitude: 40,
      range: Math.max(650, Math.min(liveCamera.range, 12_000)),
      tilt: 60,
      heading: liveCamera.heading,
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
  }, [isOrbiting, activeSite, freeCoord, liveCamera]);

  const handleCameraChanged = useCallback(
    (ev: Map3DCameraChangedEvent) => {
      const { center, range, tilt, heading } = ev.detail;
      setLiveCamera({
        lat: center.lat,
        lng: center.lng,
        range,
        tilt,
        heading,
      });
      onCameraLngChange?.(center.lng);
      onCameraRangeChange?.(range);
    },
    [onCameraLngChange, onCameraRangeChange]
  );

  const handleMap3DClick = useCallback(
    (ev: Map3DClickEvent) => {
      const pos = ev.detail.position;
      if (!pos) return;
      if (isInsideBand(pos.lat)) {
        // If clicking from high orbital altitude, smoothly zoom in to inspect the terrain/ocean
        const shouldZoomIn = liveCamera.range > 450_000;
        onSelectCoordinate(pos.lat, pos.lng, shouldZoomIn);
      }
    },
    [liveCamera.range, onSelectCoordinate]
  );

  const snapBackIntoCorridor = useCallback(() => {
    const clampedLat = clampLatToBand(liveCamera.lat);
    if (renderMode === '3d' && map3dRef.current?.map3d) {
      map3dRef.current.flyCameraTo({
        endCamera: {
          center: { lat: clampedLat, lng: liveCamera.lng, altitude: 60 },
          range: Math.min(liveCamera.range, 60_000),
          tilt: 52,
          heading: liveCamera.heading,
          roll: 0,
        },
        durationMillis: 1400,
      });
    }
    onSelectCoordinate(clampedLat, liveCamera.lng, false);
  }, [liveCamera, renderMode, onSelectCoordinate]);

  const handleSwitchTo3D = useCallback(() => {
    if (map3dError) {
      setMap3dError(false);
      setMap3dMountKey((k) => k + 1);
    }
    onRenderModeChange('3d');
  }, [map3dError, onRenderModeChange]);

  // Only show corridor drift warning when zoomed down inside regional/local altitude
  const isAtOrbitalAltitude = liveCamera.range > 1_800_000;
  const outOfBand = !isAtOrbitalAltitude && !isInsideBand(liveCamera.lat);

  const activeTargetLat = activeSite?.lat ?? freeCoord?.lat ?? liveCamera.lat;
  const activeTargetLng = activeSite?.lng ?? freeCoord?.lng ?? liveCamera.lng;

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

  return (
    <div className="relative w-full h-full bg-[#060910] overflow-hidden">
      {/* Primary Full-Viewport Canvas: Real Google Photorealistic 3D Globe OR 2D Google Satellite */}
      {renderMode === '3d' && !map3dError ? (
        <Map3D
          key={map3dMountKey}
          ref={map3dRef}
          style={{ width: '100%', height: '100%' }}
          mode={showLabels ? MapMode.HYBRID : MapMode.SATELLITE}
          gestureHandling={GestureHandling.GREEDY}
          defaultUIHidden={true}
          defaultCenter={INITIAL_CENTER}
          defaultRange={ORBITAL_RANGE_METERS}
          defaultTilt={26}
          defaultHeading={0}
          defaultRoll={0}
          internalUsageAttributionIds={ATTRIBUTION_IDS}
          onCameraChanged={handleCameraChanged}
          onClick={handleMap3DClick}
          onAnimationEnd={() => setIsOrbiting(false)}
          onError={() => {
            setMap3dError(true);
            onRenderModeChange('2d');
          }}
        >
          {/* Global 32°N–34°N Corridor Isolation Shroud directly on the 3D Google Earth globe */}
          {maskMode !== 'off' &&
            CORRIDOR_MASK_TILES.map((tile) => (
              <Polygon3D
                key={tile.id}
                path={tile.path}
                altitudeMode="CLAMP_TO_GROUND"
                fillColor={maskStyle.fillHex3D}
                strokeWidth={0}
                geodesic={false}
                drawsOccludedSegments={false}
              />
            ))}

          {/* Full 360° Circumglobal Gold Corridor Rails at 34.0°N, 33.0°N, and 32.0°N */}
          {CORRIDOR_RAIL_SEGMENTS.map((seg) => (
            <Polyline3D
              key={seg.id}
              path={seg.path}
              altitudeMode="CLAMP_TO_GROUND"
              strokeColor={
                seg.kind === 'boundary' ? '#e8b959e6' : '#f7dfa866'
              }
              strokeWidth={seg.kind === 'boundary' ? 3 : 1.25}
              geodesic={false}
              drawsOccludedSegments={false}
            />
          ))}

          {/* Interactive 3D Markers for all 18 Researched Anomalies around Parallel 33 */}
          {PARALLEL_33_SITES.map((site) => {
            const isSelected = activeSite?.id === site.id;
            const cat = CATEGORY_META[site.category];
            return (
              <Marker3D
                key={site.id}
                position={{ lat: site.lat, lng: site.lng, altitude: 60 }}
                altitudeMode="RELATIVE_TO_GROUND"
                extruded
                sizePreserved
                label={site.shortName}
                title={`${site.stopNumber}. ${site.name}`}
                onClick={() => onSelectSite(site)}
              >
                <Pin
                  background={isSelected ? '#e8b959' : cat.color}
                  borderColor={isSelected ? '#ffffff' : '#0b101b'}
                  glyphColor="#090d14"
                  glyphText={String(site.stopNumber)}
                  scale={isSelected ? 1.25 : 0.92}
                />
              </Marker3D>
            );
          })}

          {/* Free-Clicked Corridor Probe Marker */}
          {freeCoord && (
            <Marker3D
              position={{ lat: freeCoord.lat, lng: freeCoord.lng, altitude: 50 }}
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
            setLiveCamera((prev) => ({ ...prev, lat: c.lat, lng: c.lng }));
            onCameraLngChange?.(c.lng);
          }}
          onZoomChanged={(ev) => {
            const z = ev.detail.zoom;
            const approxRange = Math.round(40_000_000 / Math.pow(2, z));
            setLiveCamera((prev) => ({ ...prev, range: approxRange }));
            onCameraRangeChange?.(approxRange);
          }}
          onClick={(ev) => {
            const ll = ev.detail.latLng;
            if (ll && isInsideBand(ll.lat)) {
              onSelectCoordinate(ll.lat, ll.lng, false);
            }
          }}
        >
          <Corridor2DOverlay
            showLabels={showLabels}
            maskMode={maskMode}
            cameraCommand={cameraCommand}
          />
          {PARALLEL_33_SITES.map((site) => {
            const isSelected = activeSite?.id === site.id;
            const cat = CATEGORY_META[site.category];
            return (
              <AdvancedMarker
                key={site.id}
                position={{ lat: site.lat, lng: site.lng }}
                title={`${site.stopNumber}. ${site.name}`}
                onClick={() => onSelectSite(site)}
              >
                <Pin
                  background={isSelected ? '#e8b959' : cat.color}
                  borderColor={isSelected ? '#ffffff' : '#0b101b'}
                  glyphColor="#090d14"
                  glyphText={String(site.stopNumber)}
                  scale={isSelected ? 1.2 : 0.9}
                />
              </AdvancedMarker>
            );
          })}
          {freeCoord && (
            <AdvancedMarker
              position={{ lat: freeCoord.lat, lng: freeCoord.lng }}
              title={freeCoord.label ?? 'Corridor Probe'}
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
      <div className="fixed top-20 left-5 z-20 flex flex-col gap-2">
        <div className="flex items-center flex-wrap gap-1 p-1 rounded-lg border border-white/12 bg-[#090d16]/94 shadow-xl">
          {/* Primary View Mode Switcher: 3D Globe vs 2D Satellite */}
          <button
            onClick={handleSwitchTo3D}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              renderMode === '3d' && !map3dError
                ? 'bg-[#d4a359] text-[#090d14]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title="Google Photorealistic 3D Earth Globe"
          >
            <Globe className="w-3.5 h-3.5" />
            {map3dError ? 'Retry 3D' : '3D Globe'}
          </button>

          <button
            onClick={() => onRenderModeChange('2d')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              renderMode === '2d' || map3dError
                ? 'bg-[#d4a359] text-[#090d14]'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
            title="Top-down Google Satellite imagery"
          >
            <MapIcon className="w-3.5 h-3.5" />
            2D Satellite
          </button>

          <div className="w-px h-4 bg-white/12 mx-0.5" />

          {/* Zoom out to full Orbital Space view */}
          <button
            onClick={onRequestOrbitalView}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md text-[#ece8df] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Pull back to orbital view of the entire 32°N–34°N band"
          >
            <Compass className="w-3.5 h-3.5 text-[#e8b959]" />
            Space View
          </button>

          {/* Corridor Mask Isolation Cycle */}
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

          {/* Satellite Labels Toggle (HYBRID vs pure SATELLITE) */}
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

          {/* 360° Cinematic Landmark Orbit (3D mode) */}
          {renderMode === '3d' && !map3dError && (
            <button
              onClick={handleOrbitToggle}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isOrbiting
                  ? 'bg-[#d4a359] text-[#090d14]'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title="Orbit camera 360° around current target"
            >
              <Orbit className="w-3.5 h-3.5" />
              {isOrbiting ? 'Stop' : 'Orbit 360°'}
            </button>
          )}

          {/* Live Google Street View (shown when available at current location) */}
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

        {/* Quiet Live Coordinates & Altitude Readout */}
        <div className="inline-flex items-center gap-2.5 self-start px-3 py-1.5 rounded-md border border-white/10 bg-[#090d16]/90 text-[11px] font-mono-tabular text-slate-300">
          <span>{formatDecimalCoords(liveCamera.lat, liveCamera.lng)}</span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-400">
            {liveCamera.range >= 1_000_000
              ? `Orbit ${(liveCamera.range / 1_000).toLocaleString(undefined, { maximumFractionDigits: 0 })} km`
              : liveCamera.range >= 1000
                ? `Alt ${(liveCamera.range / 1000).toFixed(1)} km`
                : `Alt ${Math.round(liveCamera.range)} m`}
          </span>
          {renderMode === '3d' && !map3dError && (
            <>
              <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-500 hidden sm:inline">
                Drag to pan · Scroll to dive · Shift+drag to tilt
              </span>
            </>
          )}
        </div>
      </div>

      {/* Corridor Guard Banner when zoomed in outside 32°N–34°N */}
      {outOfBand && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-4 py-2 rounded-lg border border-[#d4a359]/45 bg-[#090d16]/96 shadow-xl">
          <span className="text-xs text-slate-300">
            Outside 32°N–34°N corridor (
            <span className="font-mono-tabular text-[#e8b959]">
              {Math.abs(liveCamera.lat).toFixed(2)}°
              {liveCamera.lat >= 0 ? 'N' : 'S'}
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
