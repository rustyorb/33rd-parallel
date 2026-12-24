import React, { useCallback, useEffect, useRef, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { CircumglobalDock } from './components/CircumglobalDock';
import { DossierPanel } from './components/DossierPanel';
import { ExpeditionIndexModal } from './components/ExpeditionIndexModal';
import {
  CameraCommand,
  ORBITAL_RANGE_METERS,
  SurfaceExplorer,
  SurfaceRenderMode,
} from './components/SurfaceExplorer';
import { PARALLEL_33_SITES, ParallelSite } from './data/parallel33Sites';
import { useLiveLocationIntel } from './hooks/useLiveLocationIntel';
import { CorridorMaskMode } from './utils/corridorGeometry';
import { clampLatToBand } from './utils/geoMath';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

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
  const [renderMode, setRenderMode] = useState<SurfaceRenderMode>('3d');
  const [maskMode, setMaskMode] = useState<CorridorMaskMode>('isolated');

  const [activeSite, setActiveSite] = useState<ParallelSite | null>(null);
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

  const seqRef = useRef(0);
  const [cameraCommand, setCameraCommand] = useState<CameraCommand | null>(null);

  const dispatchCamera = useCallback(
    (
      cmd:
        | { kind: 'orbital'; lng: number }
        | { kind: 'site'; site: ParallelSite }
        | { kind: 'point'; lat: number; lng: number; range?: number }
        | { kind: 'longitude'; lng: number }
        | { kind: 'orbit'; lat: number; lng: number; site: ParallelSite | null }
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

  // Keyboard shortcuts: H toggles bottom dock, Escape closes modal, Left/Right steps tour
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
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
      } else if (e.key === 'Escape' && modalMode) {
        setModalMode(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalMode]);

  const inspectedLat = activeSite?.lat ?? freeCoord?.lat ?? null;
  const inspectedLng = activeSite?.lng ?? freeCoord?.lng ?? null;

  // Live Google Maps Platform intel (Elevation, Street View availability, Places API New)
  const intel = useLiveLocationIntel(
    inspectedLat,
    inspectedLng,
    activeSite?.placeQuery ?? null
  );

  const handleSelectSite = useCallback(
    (site: ParallelSite) => {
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
    [markVisited, renderMode, dispatchCamera]
  );

  const handleSelectFreePoint = useCallback(
    (lat: number, lng: number, shouldZoom = true, label?: string) => {
      const clamped = clampLatToBand(lat);
      setTourActive(false);
      setActiveSite(null);
      setFreeCoord({ lat: clamped, lng, label });
      setCurrentLng(lng);
      setDossierCollapsed(false);
      if (renderMode === 'streetview') {
        setRenderMode('3d');
      }
      if (shouldZoom) {
        dispatchCamera({
          kind: 'point',
          lat: clamped,
          lng,
          range: label ? 12_000 : 28_000,
        });
      }
    },
    [renderMode, dispatchCamera]
  );

  const handleRequestOrbitalView = useCallback(() => {
    setTourActive(false);
    if (renderMode === 'streetview') {
      setRenderMode('3d');
    }
    dispatchCamera({ kind: 'orbital', lng: currentLng });
  }, [renderMode, currentLng, dispatchCamera]);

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
    const startSite = activeSite ?? PARALLEL_33_SITES[0];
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
  }, [tourActive, activeSite, markVisited, renderMode, dispatchCamera]);

  const handleStepStop = useCallback(
    (delta: number) => {
      const currentIdx = activeSite
        ? PARALLEL_33_SITES.findIndex((s) => s.id === activeSite.id)
        : 0;
      const nextIdx =
        (currentIdx + delta + PARALLEL_33_SITES.length) %
        PARALLEL_33_SITES.length;
      const nextSite = PARALLEL_33_SITES[nextIdx];
      handleSelectSite(nextSite);
    },
    [activeSite, handleSelectSite]
  );

  const isAtOrbitalAltitude = currentRange > 1_200_000;

  return (
    <div className="relative w-full h-full bg-[#060910] text-[#ece8df] overflow-hidden">
      {/* Clean 3-Zone Top Bar (Brand | Nav Links | Primary Action) */}
      <header className="fixed top-0 left-0 right-0 z-30 h-16 px-6 flex items-center justify-between gap-8 border-b border-white/10 bg-[#070a10]/94">
        {/* Zone 1: Single-element display wordmark */}
        <button
          onClick={handleRequestOrbitalView}
          className="font-display text-2xl font-semibold tracking-tight text-[#f7f2e8] hover:text-[#e8b959] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Parallel 33
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400"
        >
          <button
            onClick={handleRequestOrbitalView}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isAtOrbitalAltitude && renderMode === '3d'
                ? 'text-[#f7f2e8] border-[#d4a359]'
                : 'border-transparent hover:text-[#f7f2e8]'
            }`}
          >
            Orbital View
          </button>
          <button
            onClick={() => setRenderMode(renderMode === '2d' ? '3d' : '2d')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              renderMode === '2d'
                ? 'text-[#f7f2e8] border-[#d4a359]'
                : 'border-transparent hover:text-[#f7f2e8]'
            }`}
          >
            {renderMode === '2d' ? '2D Satellite' : '3D Earth'}
          </button>
          <button
            onClick={() => setModalMode('index')}
            className="py-1 border-b-2 border-transparent hover:text-[#f7f2e8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            All 18 Sites
          </button>
          <button
            onClick={() => setModalMode('search')}
            className="py-1 border-b-2 border-transparent hover:text-[#f7f2e8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Search Band
          </button>
        </nav>

        {/* Zone 3: Single primary action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleToggleTour}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tourActive
                ? 'border border-[#d4a359]/60 bg-[#d4a359]/15 text-[#f7dfa8] hover:bg-[#d4a359]/25'
                : 'bg-[#d4a359] text-[#090d14] hover:bg-[#e5b86e]'
            }`}
          >
            {tourActive ? 'Exit Guided Tour' : 'Start Guided Tour'}
          </button>
        </div>
      </header>

      {/* Main Full-Viewport Real Google 3D Earth Globe & 2D Satellite Canvas */}
      <main className="w-full h-full pt-16">
        <SurfaceExplorer
          activeSite={activeSite}
          freeCoord={freeCoord}
          renderMode={renderMode}
          onRenderModeChange={setRenderMode}
          maskMode={maskMode}
          onCycleMaskMode={handleCycleMaskMode}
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
        />
      </main>

      {/* Editorial Field Dossier Drawer */}
      <DossierPanel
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
            setRenderMode('3d');
            dispatchCamera({ kind: 'orbit', lat, lng, site: activeSite });
          }
        }}
        onNextStop={() => handleStepStop(1)}
        onPrevStop={() => handleStepStop(-1)}
        onSelectNearbyPlace={(lat, lng, name) =>
          handleSelectFreePoint(lat, lng, true, name)
        }
      />

      {/* Collapsible Unified Bottom 360° Circumglobal Scrubber Dock */}
      <CircumglobalDock
        collapsed={hudCollapsed}
        onToggleCollapse={() => setHudCollapsed((v) => !v)}
        currentLng={currentLng}
        activeSiteId={activeSite?.id ?? null}
        visitedIds={visitedIds}
        onSelectSite={handleSelectSite}
        onJumpToLongitude={(_lat, lng) => {
          setCurrentLng(lng);
          if (renderMode === 'streetview') {
            setRenderMode('3d');
          }
          dispatchCamera({ kind: 'longitude', lng });
        }}
        onOpenSearch={() => setModalMode('search')}
      />

      {/* Expedition Index & Live Places Corridor Search Modal */}
      {modalMode && (
        <ExpeditionIndexModal
          mode={modalMode}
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
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#060910] text-[#ece8df] p-8">
        <div className="max-w-md text-center space-y-3">
          <h1 className="font-display text-3xl text-[#e8b959]">Parallel 33</h1>
          <p className="text-sm text-slate-400">
            Configure{' '}
            <span className="font-mono-tabular">VITE_GOOGLE_MAPS_API_KEY</span>{' '}
            in your environment to load live Google Maps Platform 3D imagery and
            geographical services.
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      version="beta"
      libraries={['maps3d', 'maps', 'marker', 'places', 'elevation', 'streetView']}
      language="en"
      region="US"
    >
      <Parallel33Workspace />
    </APIProvider>
  );
}
