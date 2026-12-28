import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GlobeCamera, GlobeEngine, GlobePath } from '../globe/GlobeEngine';
import { TILE_CREDIT } from '../globe/TileLayer';
import { AtlasSite, CATEGORY_META, CircuitArc } from '../types/atlas';
import { AtlasLine } from '../utils/alignments';
import { CORRIDOR_RAIL_SEGMENTS, CorridorMaskMode } from '../utils/corridorGeometry';
import { BAND_CENTER_LAT } from '../utils/geoMath';
import { subsolarPoint } from '../utils/sun';
import type { CameraCommand } from './SurfaceExplorer';

interface ObsidianGlobeProps {
  start: GlobeCamera;
  sites: AtlasSite[];
  arcs: CircuitArc[];
  showRails: boolean;
  /** Null when the circuit on show is not limited to the 32°N–34°N band. */
  maskMode: CorridorMaskMode | null;
  line: AtlasLine | null;
  lineHeadRef: React.RefObject<number | null>;
  lineHitId: string | null;
  sunDate: Date;
  activeSiteId: string | null;
  freeCoord: { lat: number; lng: number; label?: string } | null;
  cameraCommand: CameraCommand | null;
  engineRef: React.RefObject<GlobeEngine | null>;
  /** Pixels hidden behind panels on each side. */
  insets: { left: number; right: number; bottom: number };
  onSelectSite: (site: AtlasSite) => void;
  onSurfaceClick: (lat: number, lng: number) => void;
  onCamera: (cam: GlobeCamera) => void;
  onFlightEnd: () => void;
}

/** The circuits' camera distances suit Google's globe; this pulls back to show the whole ball. */
export const ORBIT_SCALE = 1.75;
const MASK_AMOUNT: Record<CorridorMaskMode, number> = {
  isolated: 0.5,
  dimmed: 0.28,
  off: 0,
};

function runCommand(engine: GlobeEngine, cmd: CameraCommand, range: number) {
  switch (cmd.kind) {
    case 'orbital':
      return engine.flyTo({
        lat: cmd.lat ?? BAND_CENTER_LAT,
        lng: cmd.lng,
        range: (cmd.range ?? 9_800_000) * ORBIT_SCALE,
        tilt: 0,
        heading: 0,
      });
    case 'circuit':
      return engine.flyTo({
        lat: cmd.camera.lat,
        lng: cmd.camera.lng,
        range: cmd.camera.range * ORBIT_SCALE,
        tilt: 0,
        heading: 0,
      });
    case 'site': {
      // Satellite pixels are about 10 m, so stay high enough for them to read as a place.
      const { site } = cmd;
      // A star fort is a drawing on the ground: go lower and look straight down on it.
      const fort = site.category === 'star-fort';
      return engine.flyTo(
        {
          lat: site.lat,
          lng: site.lng,
          range: fort
            ? Math.max(site.camera3D.range * 1.8, 1_600)
            : Math.max(site.camera3D.range * 2, 7_000),
          tilt: Math.min(site.camera3D.tilt, fort ? 20 : 55),
          heading: site.camera3D.heading,
        },
        2600
      );
    }
    case 'point':
      return engine.flyTo({
        lat: cmd.lat,
        lng: cmd.lng,
        range: cmd.range ?? 24_000,
        tilt: 45,
        heading: 0,
      });
    case 'longitude':
      return engine.flyTo({
        lat: cmd.lat ?? BAND_CENTER_LAT,
        lng: cmd.lng,
        range: range > 1_200_000 ? range : Math.max(80_000, Math.min(range, 450_000)),
        tilt: range > 1_200_000 ? 0 : 45,
        heading: 0,
      });
    case 'orbit':
      return engine.startOrbit({
        lat: cmd.lat,
        lng: cmd.lng,
        range: Math.max(7_000, Math.min(range, 40_000)),
        tilt: 55,
      });
  }
}

export const ObsidianGlobe: React.FC<ObsidianGlobeProps> = (props) => {
  const {
    start,
    sites,
    arcs,
    showRails,
    maskMode,
    line,
    lineHeadRef,
    lineHitId,
    sunDate,
    activeSiteId,
    freeCoord,
    cameraCommand,
    engineRef,
    insets,
  } = props;
  const hostRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const lastSeq = useRef(-1);
  const rangeRef = useRef(start.range);
  const latest = useRef(props);
  latest.current = props;

  useEffect(() => {
    let engine: GlobeEngine;
    try {
      engine = new GlobeEngine(
        hostRef.current!,
        labelRef.current!,
        latest.current.start,
        {
          onCamera: (cam) => {
            rangeRef.current = cam.range;
            latest.current.onCamera(cam);
          },
          onGroundLoading: setLoading,
          onSite: (id) => {
            const site = latest.current.sites.find((s) => s.id === id);
            if (site) latest.current.onSelectSite(site);
          },
          onSurface: (lat, lng) => latest.current.onSurfaceClick(lat, lng),
          onFlightEnd: () => latest.current.onFlightEnd(),
        }
      );
    } catch {
      setFailed(true);
      return;
    }
    engine.headDeg = () => lineHeadRef.current;
    engineRef.current = engine;
    return () => {
      engineRef.current = null;
      engine.dispose();
    };
  }, [engineRef, lineHeadRef]);

  const paths = useMemo<GlobePath[]>(
    () => [
      ...(showRails
        ? CORRIDOR_RAIL_SEGMENTS.map((seg) => ({
            path: seg.path,
            color: seg.kind === 'boundary' ? '#e8b959' : '#f7dfa8',
            opacity: seg.kind === 'boundary' ? 0.85 : 0.4,
            width: seg.kind === 'boundary' ? 3 : 2,
            geodesic: false,
          }))
        : []),
      ...arcs.map((arc) => ({
        path: arc.path,
        color: arc.strokeColor2D,
        // Quiet the circuit's own arcs while a found line is on show.
        opacity: line ? 0.22 : 0.8,
        width: arc.width + 1,
        geodesic: arc.geodesic,
      })),
    ],
    [showRails, arcs, line]
  );

  const globeSites = useMemo(
    () =>
      sites.map((s) => ({
        id: s.id,
        name: s.shortName,
        lat: s.lat,
        lng: s.lng,
        color: CATEGORY_META[s.category].color,
      })),
    [sites]
  );

  const { left, right, bottom } = insets;
  useEffect(
    () => engineRef.current?.setInsets(left, right, bottom),
    [engineRef, left, right, bottom]
  );
  useEffect(() => engineRef.current?.setPaths(paths), [engineRef, paths]);
  useEffect(() => engineRef.current?.setSites(globeSites), [engineRef, globeSites]);
  useEffect(() => engineRef.current?.setLine(line), [engineRef, line]);
  useEffect(() => {
    if (lineHitId) engineRef.current?.ping(lineHitId);
  }, [engineRef, lineHitId]);
  useEffect(() => {
    const sun = subsolarPoint(sunDate);
    engineRef.current?.setSun(sun.lat, sun.lng);
  }, [engineRef, sunDate]);
  useEffect(() => {
    // A found line usually leaves the band, so never black out the Earth beneath it.
    const amount = maskMode ? MASK_AMOUNT[maskMode] : 0;
    engineRef.current?.setMask(line ? Math.min(amount, 0.3) : amount);
  }, [engineRef, maskMode, line]);
  useEffect(() => {
    engineRef.current?.setActive(
      activeSiteId,
      freeCoord && {
        lat: freeCoord.lat,
        lng: freeCoord.lng,
        label: freeCoord.label ?? 'Probe',
      }
    );
  }, [engineRef, activeSiteId, freeCoord]);
  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || !cameraCommand || cameraCommand.seq === lastSeq.current) return;
    lastSeq.current = cameraCommand.seq;
    runCommand(engine, cameraCommand, rangeRef.current);
  }, [engineRef, cameraCommand]);

  if (failed) {
    return (
      <div className="w-full h-full flex items-center justify-center p-8 text-center text-sm text-slate-400">
        This browser could not start WebGL. Turn on hardware acceleration in its
        settings, then reload.
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={hostRef} className="absolute inset-0" />
      <div
        ref={labelRef}
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      />
      <div className="absolute bottom-[calc(var(--dock)+6px)] left-3 max-w-[300px] xl:bottom-2 xl:max-w-[calc((100vw-920px)/2-24px)] flex flex-col items-start gap-1 text-slate-300">
        {loading && (
          <div role="status" className="rounded bg-black/55 px-1.5 py-0.5 text-[11px]">
            Loading ground imagery
          </div>
        )}
        <a
          href={TILE_CREDIT.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded bg-black/55 px-1.5 text-[10px] leading-tight hover:text-white"
        >
          {TILE_CREDIT.text}, NASA Blue Marble and Black Marble
        </a>
      </div>
    </div>
  );
};
