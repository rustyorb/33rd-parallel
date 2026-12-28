import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { BookOpen, FolderOpen, Magnet, Mic, Play, Settings, Square } from 'lucide-react';
import { CircumglobalDock } from './components/CircumglobalDock';
import { DossierPanel } from './components/DossierPanel';
import { ExpeditionIndexModal } from './components/ExpeditionIndexModal';
import { LiveVoiceGuide } from './components/LiveVoiceGuide';
import { InvestigationsModal } from './components/InvestigationsModal';
import { LodestonePanel, LodestoneTab } from './components/LodestonePanel';
import { SettingsModal } from './components/SettingsModal';
import {
  CameraCommand,
  ORBITAL_RANGE_METERS,
  SurfaceExplorer,
  SurfaceRenderMode,
} from './components/SurfaceExplorer';
import { GOOGLE_MAPS_API_KEY, HAS_GOOGLE } from './config';
import {
  ALL_ATLAS_SITES,
  CIRCUIT_LIST,
  CIRCUITS,
} from './data/circuitsRegistry';
import { useInvestigations } from './hooks/useInvestigations';
import { useLinePlayer } from './hooks/useLinePlayer';
import { useLiveLocationIntel } from './hooks/useLiveLocationIntel';
import { useLiveVoice } from './hooks/useLiveVoice';
import { useNarrator } from './hooks/useNarrator';
import { useVoiceSettings } from './hooks/useVoiceSettings';
import { AtlasSite, CircuitId } from './types/atlas';
import { Investigation } from './types/investigation';
import { AtlasLine, pointOnLine, toLatLng } from './utils/alignments';
import { CorridorMaskMode } from './utils/corridorGeometry';
import { clampLatToBand } from './utils/geoMath';
import { lineOf } from './utils/investigations';

const STORAGE_VISITED_KEY = 'parallel33_visited_sites_v1';

const MASK_CYCLE: CorridorMaskMode[] = ['isolated', 'dimmed', 'off'];

function loadVisitedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_VISITED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

const Parallel33Workspace: React.FC = () => {
  const [activeCircuitId, setActiveCircuitId] =
    useState<CircuitId>('parallel-33');
  const [overlayCircuitIds, setOverlayCircuitIds] = useState<CircuitId[]>([]);
  const [renderMode, setRenderMode] = useState<SurfaceRenderMode>(
    HAS_GOOGLE ? '3d' : 'orb'
  );
  const [maskMode, setMaskMode] = useState<CorridorMaskMode>('isolated');
  const [showArcs, setShowArcs] = useState<boolean>(true);

  const [activeSite, setActiveSite] = useState<AtlasSite | null>(null);
  const [freeCoord, setFreeCoord] = useState<{
    lat: number;
    lng: number;
    label?: string;
  } | null>(null);

  const [currentLng, setCurrentLng] = useState<number>(-42);
  const [currentRange, setCurrentRange] = useState<number>(ORBITAL_RANGE_METERS);
  const [tourActive, setTourActive] = useState(false);
  const [visitedIds, setVisitedIds] = useState<string[]>(loadVisitedIds);

  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [dossierCollapsed, setDossierCollapsed] = useState(false);
  const [modalMode, setModalMode] = useState<'index' | 'search' | null>(null);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const settings = useVoiceSettings(voiceOpen || settingsOpen);

  const [lodestone, setLodestone] = useState<LodestoneTab | null>(null);
  const [angle, setAngle] = useState({ deg: 33, within: 0.25 });
  const investigations = useInvestigations();
  const [caseFile, setCaseFile] = useState<{ id: string | null } | null>(null);
  const [line, setLine] = useState<AtlasLine | null>(null);
  const linePlayer = useLinePlayer();
  const stopLine = linePlayer.stop;
  const narrator = useNarrator(settings.voice, settings.start);
  const [tourVoice, setTourVoice] = useState(true);

  // Null follows the clock; otherwise the sun is held at the chosen moment.
  const [pickedDate, setPickedDate] = useState<Date | null>(null);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 20_000);
    return () => window.clearInterval(timer);
  }, []);
  const sunDate = pickedDate ?? now;

  const activeCircuit = CIRCUITS[activeCircuitId];

  const seqRef = useRef(0);
  const [cameraCommand, setCameraCommand] = useState<CameraCommand | null>(null);

  const dispatchCamera = useCallback(
    (
      cmd:
        | { kind: 'orbital'; lng: number; lat?: number; range?: number }
        | { kind: 'circuit'; camera: (typeof CIRCUITS)[CircuitId]['initialCamera'] }
        | { kind: 'site'; site: AtlasSite }
        | { kind: 'point'; lat: number; lng: number; range?: number }
        | { kind: 'longitude'; lng: number; lat?: number }
        | { kind: 'orbit'; lat: number; lng: number; site: AtlasSite | null }
    ) => {
      seqRef.current += 1;
      setCameraCommand({ ...cmd, seq: seqRef.current } as CameraCommand);
    },
    []
  );

  const markVisited = useCallback((siteId: string) => {
    setVisitedIds((prev) => {
      if (prev.includes(siteId)) return prev;
      const next = [...prev, siteId];
      try {
        localStorage.setItem(STORAGE_VISITED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }, []);

  // Keyboard shortcuts: H toggles bottom dock, L the Lodestone, Escape closes modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (settingsOpen) {
        if (e.key === 'Escape') setSettingsOpen(false);
        return;
      }
      if (caseFile) {
        if (e.key === 'Escape') setCaseFile(null);
        return;
      }
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'h' || e.key === 'H') {
        setHudCollapsed((v) => !v);
      } else if (e.key === 'l' || e.key === 'L') {
        setVoiceOpen(false);
        setLodestone((v) => (v ? null : 'strongest'));
      } else if (e.key === 'Escape' && modalMode) {
        setModalMode(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalMode, caseFile, settingsOpen]);

  const inspectedLat = activeSite?.lat ?? freeCoord?.lat ?? null;
  const inspectedLng = activeSite?.lng ?? freeCoord?.lng ?? null;

  // Live Google Maps Platform intel (Elevation, Street View availability, Places API New)
  const intel = useLiveLocationIntel(
    inspectedLat,
    inspectedLng,
    activeSite?.placeQuery ?? null
  );

  const handleSelectCircuit = useCallback(
    (nextId: CircuitId) => {
      const nextCircuit = CIRCUITS[nextId];
      setActiveCircuitId(nextId);
      setOverlayCircuitIds((prev) => prev.filter((id) => id !== nextId));
      setTourActive(false);
      setActiveSite(null);
      setFreeCoord(null);
      setShowArcs(true);
      setCurrentLng(nextCircuit.initialCamera.lng);
      if (renderMode === 'streetview') {
        setRenderMode('3d');
      }
      dispatchCamera({ kind: 'circuit', camera: nextCircuit.initialCamera });
    },
    [renderMode, dispatchCamera]
  );

  const handleToggleOverlayCircuit = useCallback(
    (overlayId: CircuitId) => {
      if (overlayId === activeCircuitId) return;
      setOverlayCircuitIds((prev) =>
        prev.includes(overlayId)
          ? prev.filter((id) => id !== overlayId)
          : [...prev, overlayId]
      );
      setShowArcs(true);
    },
    [activeCircuitId]
  );

  const handleClearOverlays = useCallback(() => {
    setOverlayCircuitIds([]);
  }, []);

  const handleSelectSite = useCallback(
    (site: AtlasSite) => {
      stopLine();
      if (site.circuitId !== activeCircuitId) {
        setActiveCircuitId(site.circuitId);
        setOverlayCircuitIds((prev) =>
          prev.filter((id) => id !== site.circuitId)
        );
        setShowArcs(true);
      }
      setActiveSite(site);
      setFreeCoord(null);
      setCurrentLng(site.lng);
      setDossierCollapsed(false);
      markVisited(site.id);
      if (renderMode === 'streetview') {
        setRenderMode('3d');
      }
      dispatchCamera({ kind: 'site', site });
    },
    [activeCircuitId, markVisited, renderMode, dispatchCamera, stopLine]
  );

  const handleShowLine = useCallback(
    (next: AtlasLine | null, fromStart = false) => {
      stopLine();
      setTourActive(false);
      setLine(next);
      if (!next) return;
      setActiveSite(null);
      setFreeCoord(null);
      const focus = toLatLng(pointOnLine(next, fromStart ? 0 : next.spanDeg / 2));
      dispatchCamera({
        kind: 'orbital',
        ...focus,
        range: Math.max(2_400_000, Math.min(9_800_000, next.spanDeg * 100_000)),
      });
    },
    [stopLine, dispatchCamera]
  );

  const handlePlayLine = useCallback(
    (next: AtlasLine) => {
      handleShowLine(next, true);
      linePlayer.play(next);
    },
    [handleShowLine, linePlayer.play]
  );

  const handleShowInvestigation = useCallback(
    (item: Investigation) => {
      setCaseFile(null);
      setVoiceOpen(false);
      if (item.finding.kind === 'angle') {
        setAngle({ deg: item.finding.deg, within: item.finding.within });
        setLodestone('pairs');
        return;
      }
      if (item.finding.kind === 'pair') {
        setAngle((a) => ({ ...a, deg: (item.finding as { targetDeg: number }).targetDeg }));
        setLodestone('pairs');
      }
      handleShowLine(lineOf(item));
    },
    [handleShowLine]
  );

  const shownSites = useMemo(
    () => [activeCircuitId, ...overlayCircuitIds].flatMap((id) => CIRCUITS[id].sites),
    [activeCircuitId, overlayCircuitIds]
  );

  const handleSelectFreePoint = useCallback(
    (lat: number, lng: number, shouldZoom = true, label?: string) => {
      const resolvedLat = activeCircuit.restrictToBand33
        ? clampLatToBand(lat)
        : lat;
      setTourActive(false);
      setActiveSite(null);
      setFreeCoord({ lat: resolvedLat, lng, label });
      setCurrentLng(lng);
      setDossierCollapsed(false);
      if (renderMode === 'streetview') {
        setRenderMode('3d');
      }
      if (shouldZoom) {
        dispatchCamera({
          kind: 'point',
          lat: resolvedLat,
          lng,
          range: label ? 12_000 : 28_000,
        });
      }
    },
    [activeCircuit.restrictToBand33, renderMode, dispatchCamera]
  );

  const handleRequestOrbitalView = useCallback(() => {
    setTourActive(false);
    if (renderMode === 'streetview') {
      setRenderMode('3d');
    }
    if (activeCircuit.restrictToBand33) {
      dispatchCamera({ kind: 'orbital', lng: currentLng });
    } else {
      dispatchCamera({ kind: 'circuit', camera: activeCircuit.initialCamera });
    }
  }, [activeCircuit, renderMode, currentLng, dispatchCamera]);

  const handleCycleMaskMode = useCallback(() => {
    setMaskMode((prev) => {
      const idx = MASK_CYCLE.indexOf(prev);
      return MASK_CYCLE[(idx + 1) % MASK_CYCLE.length];
    });
  }, []);

  const handleToggleTour = useCallback(() => {
    if (tourActive) {
      setTourActive(false);
      return;
    }
    const circuitSites = activeCircuit.sites;
    const startSite =
      activeSite && activeSite.circuitId === activeCircuit.id
        ? activeSite
        : circuitSites[0];
    setTourActive(true);
    setActiveSite(startSite);
    setFreeCoord(null);
    setCurrentLng(startSite.lng);
    setDossierCollapsed(false);
    markVisited(startSite.id);
    if (renderMode === 'streetview') {
      setRenderMode('3d');
    }
    dispatchCamera({ kind: 'site', site: startSite });
  }, [tourActive, activeCircuit, activeSite, markVisited, renderMode, dispatchCamera]);

  const handleStepStop = useCallback(
    (delta: number) => {
      const circuitSites = activeCircuit.sites;
      const currentIdx = activeSite
        ? circuitSites.findIndex((s) => s.id === activeSite.id)
        : 0;
      const safeIdx = currentIdx < 0 ? 0 : currentIdx;
      const nextIdx =
        (safeIdx + delta + circuitSites.length) % circuitSites.length;
      const nextSite = circuitSites[nextIdx];
      handleSelectSite(nextSite);
    },
    [activeCircuit.sites, activeSite, handleSelectSite]
  );

  const liveVoice = useLiveVoice({
    start: settings.start,
    volume: settings.voice.volume,
    activeCircuit,
    activeSite,
    overlayCircuitIds,
    onSelectSite: handleSelectSite,
    onSelectCircuit: handleSelectCircuit,
    onToggleOverlayCircuit: handleToggleOverlayCircuit,
    onReturnToOrbit: handleRequestOrbitalView,
  });

  // The tour reads each stop aloud, circles it, then moves on by itself.
  const stepRef = useRef(handleStepStop);
  stepRef.current = handleStepStop;
  const { speak, stop: hush, supported: canNarrate } = narrator;
  const guideLive = liveVoice.status === 'connected';
  useEffect(() => {
    if (!tourActive || !activeSite) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const next = () => stepRef.current(1);
    later(
      () =>
        dispatchCamera({
          kind: 'orbit',
          lat: activeSite.lat,
          lng: activeSite.lng,
          site: activeSite,
        }),
      4500
    );
    if (tourVoice && canNarrate && !guideLive) {
      const text = `${activeSite.name}. ${activeSite.wtfHook} ${activeSite.esotericTransmission}`;
      speak(text, () => later(next, 1500), () => later(next, 18_000));
      // Some browsers accept speech but never play it; move on once it must be over.
      later(next, 20_000 + text.split(' ').length * 600);
    } else {
      later(next, 18_000);
    }
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      hush();
    };
  }, [tourActive, activeSite, tourVoice, canNarrate, guideLive, speak, hush, dispatchCamera]);

  // Outside the tour, reading stops when the site changes.
  useEffect(() => hush, [activeSite, hush]);

  const handleToggleNarration = () => {
    if (tourActive) setTourVoice(!narrator.speaking);
    else if (narrator.speaking) hush();
    else if (activeSite) speak(`${activeSite.wtfHook} ${activeSite.esotericTransmission}`);
  };

  const isAtOrbitalAltitude = currentRange > 1_200_000;

  return (
    <div
      className="relative w-full h-full bg-[#060910] text-[#ece8df] overflow-hidden"
      style={{ '--dock': hudCollapsed ? '3.75rem' : '14rem' } as React.CSSProperties}
    >
      {/* Clean 3-Zone Top Bar (Brand | 5 Esoteric Circuit Tabs | Atlas + Primary Tour CTA) */}
      <header className="fixed top-0 left-0 right-0 z-30 h-16 px-4 sm:px-6 flex items-center justify-between gap-4 border-b border-white/10 bg-[#070a10]/94">
        {/* Zone 1: Single-element display wordmark */}
        <button
          onClick={handleRequestOrbitalView}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#f7f2e8] hover:text-[#e8b959] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Parallel 33
        </button>

        {/* Zone 2: 5 Selectable Global Esoteric Circuits (single-line, horizontally scrollable on compact viewports) */}
        <nav
          aria-label="Esoteric atlas circuits"
          className="flex items-center gap-4 lg:gap-6 overflow-x-auto no-scrollbar py-1 min-w-0"
        >
          {CIRCUIT_LIST.map((circuit) => {
            const isActive = circuit.id === activeCircuitId;
            return (
              <button
                key={circuit.id}
                onClick={() => handleSelectCircuit(circuit.id)}
                className={`inline-flex items-center gap-1.5 py-1.5 text-xs sm:text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#f7f2e8]'
                    : 'text-slate-400 border-transparent hover:text-[#f7f2e8]'
                }`}
                style={{
                  borderBottomColor: isActive
                    ? circuit.accentColor
                    : 'transparent',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: circuit.accentColor,
                    opacity: isActive ? 1 : 0.45,
                  }}
                />
                {circuit.shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Voice Guide + Atlas Index Trigger + Single Primary Tour CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              setVoiceOpen(false);
              setLodestone((v) => (v ? null : 'strongest'));
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              lodestone
                ? 'border-[#d4a359]/50 bg-[#d4a359]/12 text-[#f7dfa8]'
                : 'border-white/12 text-slate-300 hover:text-white hover:border-white/25'
            }`}
            title="Find great circles that thread your sites (L)"
          >
            <Magnet className="w-3.5 h-3.5 text-[#e8b959]" />
            <span className="hidden md:inline">Lodestone</span>
          </button>
          <button
            onClick={() => {
              setLodestone(null);
              setVoiceOpen((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              liveVoice.status === 'connected'
                ? 'border-[#38e8b0]/50 bg-[#38e8b0]/12 text-[#b8fce5]'
                : voiceOpen
                  ? 'border-[#d4a359]/50 bg-[#d4a359]/12 text-[#f7dfa8]'
                  : 'border-white/12 text-slate-300 hover:text-white hover:border-white/25'
            }`}
            title="Real-time voice conversation with your Initiate’s Guide"
          >
            <Mic
              className={`w-3.5 h-3.5 ${
                liveVoice.status === 'connected'
                  ? 'text-[#38e8b0]'
                  : 'text-[#e8b959]'
              }`}
            />
            <span className="hidden md:inline">
              {liveVoice.status === 'connected' ? 'Live' : 'Voice'}
            </span>
          </button>
          <button
            onClick={() => setCaseFile({ id: investigations.items[0]?.id ?? null })}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-white/12 text-slate-300 hover:text-white hover:border-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title="Your investigations: sources, dates and explanations"
            aria-label="Investigations"
          >
            <FolderOpen className="w-3.5 h-3.5 text-[#e8b959]" />
            <span className="hidden xl:inline">Investigations</span>
          </button>
          <button
            onClick={() => setModalMode('index')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-white/12 text-slate-300 hover:text-white hover:border-white/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            title={`Browse all ${ALL_ATLAS_SITES.length} locations across all 7 esoteric circuits`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#e8b959]" />
            Atlas
          </button>
          <button
            onClick={() => setSettingsOpen(true)}
            className="p-2 rounded-lg border border-white/12 text-slate-300 hover:text-white hover:border-white/25 transition-colors shrink-0 cursor-pointer"
            title="Settings: voices and keys"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4 text-[#e8b959]" />
          </button>
          <button
            onClick={handleToggleTour}
            aria-label={tourActive ? 'Exit Tour' : 'Start Tour'}
            className={`px-2.5 sm:px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tourActive
                ? 'border border-[#d4a359]/60 bg-[#d4a359]/15 text-[#f7dfa8] hover:bg-[#d4a359]/25'
                : 'bg-[#d4a359] text-[#090d14] hover:bg-[#e5b86e]'
            }`}
          >
            {/* On a phone the words would leave no room for the circuits. */}
            {tourActive ? (
              <Square className="sm:hidden w-4 h-4" />
            ) : (
              <Play className="sm:hidden w-4 h-4" />
            )}
            <span className="hidden sm:inline">
              {tourActive ? 'Exit Tour' : 'Start Tour'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Full-Viewport Real Google 3D Earth Globe & 2D Satellite Canvas */}
      <main className="w-full h-full pt-16">
        <SurfaceExplorer
          activeCircuit={activeCircuit}
          overlayCircuitIds={overlayCircuitIds}
          onToggleOverlayCircuit={handleToggleOverlayCircuit}
          onClearOverlays={handleClearOverlays}
          activeSite={activeSite}
          freeCoord={freeCoord}
          renderMode={renderMode}
          onRenderModeChange={setRenderMode}
          maskMode={maskMode}
          onCycleMaskMode={handleCycleMaskMode}
          showArcs={showArcs}
          onToggleArcs={() => setShowArcs((v) => !v)}
          cameraCommand={cameraCommand}
          streetViewAvailable={intel.streetViewAvailable}
          streetViewPanoId={intel.streetViewPanoId}
          streetViewLocation={intel.streetViewLocation}
          onSelectSite={handleSelectSite}
          onSelectCoordinate={(lat, lng, shouldZoom) =>
            handleSelectFreePoint(lat, lng, Boolean(shouldZoom))
          }
          onRequestOrbitalView={handleRequestOrbitalView}
          onCameraLngChange={setCurrentLng}
          onCameraRangeChange={setCurrentRange}
          line={line}
          lineHeadRef={linePlayer.headRef}
          lineHitId={
            line && linePlayer.hitIndex !== null
              ? line.hits[linePlayer.hitIndex].site.id
              : null
          }
          sunDate={sunDate}
          leftPanel={
            lodestone && (
              <LodestonePanel
                shownSites={shownSites}
                activeSite={activeSite}
                line={line}
                playingId={linePlayer.playingId}
                hitIndex={linePlayer.hitIndex}
                tab={lodestone}
                onTabChange={setLodestone}
                deg={angle.deg}
                within={angle.within}
                onAngleChange={(deg, within) => setAngle({ deg, within })}
                onInvestigate={(finding) =>
                  setCaseFile({ id: investigations.open(finding).id })
                }
                investigations={investigations.items.length}
                onOpenInvestigations={() =>
                  setCaseFile({ id: investigations.items[0]?.id ?? null })
                }
                onShowLine={handleShowLine}
                onPlay={handlePlayLine}
                onStop={stopLine}
                onSelectSite={handleSelectSite}
                onClose={() => {
                  setLodestone(null);
                  handleShowLine(null);
                }}
              />
            )
          }
        />
      </main>

      {/* Editorial Field Dossier Drawer */}
      <DossierPanel
        activeCircuit={activeCircuit}
        isAtOrbitalAltitude={isAtOrbitalAltitude}
        activeSite={activeSite}
        freeCoord={freeCoord}
        intel={intel}
        tourActive={tourActive}
        visitedIds={visitedIds}
        collapsed={dossierCollapsed}
        onToggleCollapse={() => setDossierCollapsed((v) => !v)}
        onClose={() => {
          setActiveSite(null);
          setFreeCoord(null);
        }}
        onFlyCloser={() => {
          if (activeSite) {
            dispatchCamera({ kind: 'site', site: activeSite });
          } else if (freeCoord) {
            dispatchCamera({
              kind: 'point',
              lat: freeCoord.lat,
              lng: freeCoord.lng,
              range: 8_000,
            });
          }
        }}
        onOpenStreetView={() => setRenderMode('streetview')}
        onTriggerOrbit={() => {
          const lat = activeSite?.lat ?? freeCoord?.lat;
          const lng = activeSite?.lng ?? freeCoord?.lng;
          if (lat !== undefined && lng !== undefined) {
            if (renderMode !== 'orb') setRenderMode('3d');
            dispatchCamera({ kind: 'orbit', lat, lng, site: activeSite });
          }
        }}
        onNextStop={() => handleStepStop(1)}
        onPrevStop={() => handleStepStop(-1)}
        onSelectNearbyPlace={(lat, lng, name) =>
          handleSelectFreePoint(lat, lng, true, name)
        }
        sunDate={sunDate}
        canNarrate={canNarrate}
        narrating={narrator.speaking}
        onToggleNarration={handleToggleNarration}
        narrationProblem={narrator.problem}
        onFindLines={() => {
          setVoiceOpen(false);
          setLodestone('site');
        }}
      />

      {/* Collapsible Unified Bottom 360° Meridian Scrubber Dock */}
      <CircumglobalDock
        activeCircuit={activeCircuit}
        collapsed={hudCollapsed}
        onToggleCollapse={() => setHudCollapsed((v) => !v)}
        currentLng={currentLng}
        activeSiteId={activeSite?.id ?? null}
        visitedIds={visitedIds}
        onSelectSite={handleSelectSite}
        onJumpToLongitude={(lat, lng) => {
          setCurrentLng(lng);
          if (renderMode === 'streetview') {
            setRenderMode('3d');
          }
          dispatchCamera({ kind: 'longitude', lat, lng });
        }}
        onOpenSearch={() => setModalMode('search')}
        sunDate={sunDate}
        sunLive={pickedDate === null}
        onSunDateChange={setPickedDate}
      />

      {/* Real-Time Voice Guide Console */}
      <LiveVoiceGuide
        open={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        activeCircuit={activeCircuit}
        activeSite={activeSite}
        status={liveVoice.status}
        voiceName={settings.start.voice}
        voices={settings.sameAccent}
        onVoiceNameChange={(voice) =>
          settings.update({
            [settings.provider]: { ...settings.voice[settings.provider], voice },
          })
        }
        needsKey={settings.server !== null && !settings.hasKey}
        onOpenSettings={() => setSettingsOpen(true)}
        muted={liveVoice.muted}
        onToggleMute={() => liveVoice.setMuted((m) => !m)}
        isSpeaking={liveVoice.isSpeaking}
        audioLevel={liveVoice.audioLevel}
        errorMessage={liveVoice.errorMessage}
        transcript={liveVoice.transcript}
        onConnect={liveVoice.connect}
        onDisconnect={liveVoice.disconnect}
        onSendText={liveVoice.sendTextPrompt}
        onClearTranscript={liveVoice.clearTranscript}
      />

      {caseFile && (
        <InvestigationsModal
          store={investigations}
          openId={caseFile.id}
          onOpen={(id) => setCaseFile({ id })}
          onShow={handleShowInvestigation}
          onClose={() => setCaseFile(null)}
        />
      )}

      {settingsOpen && (
        <SettingsModal
          settings={settings}
          narrator={narrator}
          guideLive={guideLive}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      {/* Expedition Index & Live Places Search Modal */}
      {modalMode && (
        <ExpeditionIndexModal
          mode={modalMode}
          activeCircuit={activeCircuit}
          currentLng={currentLng}
          activeSiteId={activeSite?.id ?? null}
          visitedIds={visitedIds}
          onClose={() => setModalMode(null)}
          onSelectSite={(site) => handleSelectSite(site)}
          onJumpToPoint={(lat, lng, label) =>
            handleSelectFreePoint(lat, lng, true, label)
          }
        />
      )}
    </div>
  );
};

export default function App() {
  if (!HAS_GOOGLE) return <Parallel33Workspace />;

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      version="weekly"
      libraries={['maps3d', 'maps', 'marker', 'places', 'elevation', 'streetView']}
      language="en"
      region="US"
    >
      <Parallel33Workspace />
    </APIProvider>
  );
}
