import React, { useState } from 'react';
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  MapPin,
  Magnet,
  Orbit,
  PanelRightClose,
  PanelRightOpen,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import { HAS_GOOGLE } from '../config';
import { describeCorridorLocation } from '../data/worldCoastlines';
import { LiveLocationIntel } from '../hooks/useLiveLocationIntel';
import { AtlasSite, CATEGORY_META, CircuitMeta } from '../types/atlas';
import {
  formatCoordPair,
  formatElevation,
  haversineKm,
  offsetFrom33Km,
  solarOffsetLabel,
} from '../utils/geoMath';
import { dawnDusk, subsolarPoint, sunriseBearing } from '../utils/sun';

interface DossierPanelProps {
  activeCircuit: CircuitMeta;
  isAtOrbitalAltitude: boolean;
  activeSite: AtlasSite | null;
  freeCoord: { lat: number; lng: number; label?: string } | null;
  intel: LiveLocationIntel;
  tourActive: boolean;
  visitedIds: string[];
  collapsed: boolean;
  onToggleCollapse: () => void;
  onClose: () => void;
  onFlyCloser: () => void;
  onOpenStreetView: () => void;
  onTriggerOrbit: () => void;
  onNextStop: () => void;
  onPrevStop: () => void;
  onSelectNearbyPlace: (lat: number, lng: number, name: string) => void;
  sunDate: Date;
  canNarrate: boolean;
  narrating: boolean;
  onToggleNarration: () => void;
  onFindLines: () => void;
}

/**
 * Safely parses **bold** and `tabular` inline spans in esoteric transmissions
 * into pure React nodes without raw HTML injection.
 */
function renderTransmissionText(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#f7f2e8]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <span key={idx} className="font-mono-tabular text-[#e8b959]">
          {token.slice(1, -1)}
        </span>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export const DossierPanel: React.FC<DossierPanelProps> = ({
  activeCircuit,
  isAtOrbitalAltitude,
  activeSite,
  freeCoord,
  intel,
  tourActive,
  visitedIds,
  collapsed,
  onToggleCollapse,
  onClose,
  onFlyCloser,
  onOpenStreetView,
  onTriggerOrbit,
  onNextStop,
  onPrevStop,
  onSelectNearbyPlace,
  sunDate,
  canNarrate,
  narrating,
  onToggleNarration,
  onFindLines,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const lat = activeSite?.lat ?? freeCoord?.lat ?? null;
  const lng = activeSite?.lng ?? freeCoord?.lng ?? null;

  // Reset image error state when target changes
  const targetKey = `${activeSite?.id ?? ''}:${lat?.toFixed(4) ?? ''}:${lng?.toFixed(4) ?? ''}`;
  const [prevKey, setPrevKey] = useState(targetKey);
  if (prevKey !== targetKey) {
    setPrevKey(targetKey);
    if (imgFailed) setImgFailed(false);
  }

  if (lat === null || lng === null) return null;

  if (collapsed) {
    return (
      <button
        onClick={onToggleCollapse}
        className="fixed top-20 right-5 z-20 flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/15 bg-[#090d16]/95 text-xs font-medium text-[#ece8df] hover:border-[#d4a359]/60 transition-colors shadow-xl cursor-pointer"
        title="Expand field dossier"
      >
        <PanelRightOpen
          className="w-4 h-4"
          style={{ color: activeCircuit.accentColor }}
        />
        <span className="max-w-[160px] truncate">
          {activeSite ? activeSite.shortName : freeCoord?.label || 'Field Dossier'}
        </span>
      </button>
    );
  }

  const daylight = dawnDusk(lat, sunDate);
  const sunrise = sunriseBearing(lat, subsolarPoint(sunDate).lat);
  const offset = offsetFrom33Km(lat);
  const sector = describeCorridorLocation(lat, lng);
  const circuitSites = activeCircuit.sites;
  const currentIdx = activeSite
    ? circuitSites.findIndex((s) => s.id === activeSite.id)
    : -1;
  const nextSite =
    currentIdx >= 0
      ? circuitSites[(currentIdx + 1) % circuitSites.length]
      : null;
  const distToNextKm =
    activeSite && nextSite
      ? Math.round(
          haversineKm(activeSite.lat, activeSite.lng, nextSite.lat, nextSite.lng)
        )
      : null;

  const visitedSet = new Set(visitedIds);
  const visitedInCircuit = circuitSites.filter((s) =>
    visitedSet.has(s.id)
  ).length;

  const photoUrl = !imgFailed ? intel.primaryPlace?.photoUrl : undefined;

  return (
    <aside
      aria-label="Location Field Dossier"
      className="fixed top-20 right-5 bottom-[var(--dock)] z-20 w-[min(420px,calc(100vw-2.5rem))] flex flex-col rounded-xl border border-white/12 bg-[#090d16]/95 shadow-2xl overflow-hidden"
    >
      {/* Dossier Header */}
      <div className="flex items-start justify-between gap-3 px-5 pt-4 pb-3 border-b border-white/10">
        <div className="min-w-0 space-y-1">
          <div
            className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-mono-tabular"
            style={{ color: activeCircuit.accentColor }}
          >
            {activeSite ? (
              <>
                <span>{activeSite.degreeTitle}</span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span style={{ color: CATEGORY_META[activeSite.category].color }}>
                  {CATEGORY_META[activeSite.category].label}
                </span>
              </>
            ) : (
              <>
                <span>
                  {activeCircuit.restrictToBand33
                    ? 'Corridor Probe'
                    : 'Global Probe'}
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-400">
                  {activeCircuit.restrictToBand33
                    ? sector.name
                    : activeCircuit.shortLabel}
                </span>
              </>
            )}
          </div>
          <h2 className="font-display text-2xl font-semibold leading-tight text-[#f7f2e8] text-balance">
            {activeSite
              ? activeSite.name
              : freeCoord?.label ||
                intel.primaryPlace?.displayName ||
                (activeCircuit.restrictToBand33 ? sector.name : 'Survey Point')}
          </h2>
          <p className="text-xs text-slate-400">
            {activeSite
              ? `${activeSite.region} · ${activeSite.country}`
              : activeCircuit.restrictToBand33
                ? `${offset.label} · ${solarOffsetLabel(lng)}`
                : `${formatCoordPair(lat, lng)} · ${solarOffsetLabel(lng)}`}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Collapse panel"
            aria-label="Collapse dossier"
          >
            <PanelRightClose className="w-4 h-4" />
          </button>
          {!tourActive && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="Close dossier"
              aria-label="Close dossier"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto atlas-scroll px-5 py-4 space-y-5">
        {/* Live Telemetry Strip (unboxed clean tabular grid) */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pb-4 border-b border-white/8 text-xs">
          <div>
            <div className="text-[11px] text-slate-500">Coordinates</div>
            <div className="font-mono-tabular text-[#ece8df] mt-0.5">
              {formatCoordPair(lat, lng)}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500">
              {activeCircuit.restrictToBand33
                ? 'Parallel Offset'
                : 'Active Circuit'}
            </div>
            <div
              className="font-mono-tabular mt-0.5"
              style={{ color: activeCircuit.accentColor }}
            >
              {activeCircuit.restrictToBand33
                ? offset.label
                : activeCircuit.shortLabel}
            </div>
          </div>
          {!HAS_GOOGLE && (
            <>
              <div>
                <div className="text-[11px] text-slate-500">Daylight</div>
                <div className="font-mono-tabular text-[#ece8df] mt-0.5">
                  {daylight
                    ? `${Math.floor(daylight.dayHours)} h ${Math.round((daylight.dayHours % 1) * 60)} min`
                    : 'Sun does not rise and set'}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Sunrise bearing</div>
                <div className="font-mono-tabular text-[#ece8df] mt-0.5">
                  {sunrise === null ? 'None' : `${sunrise.toFixed(1)}°`}
                </div>
              </div>
            </>
          )}
          {HAS_GOOGLE && (<>
          <div>
            <div className="text-[11px] text-slate-500">
              Live Google Elevation
            </div>
            <div className="font-mono-tabular text-[#ece8df] mt-0.5">
              {intel.loading
                ? 'Measuring...'
                : intel.elevationMeters !== null
                  ? formatElevation(intel.elevationMeters)
                  : activeCircuit.restrictToBand33
                    ? sector.typicalDepthOrElevation
                    : '—'}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-500">Street View</div>
            <div className="mt-0.5">
              {intel.loading ? (
                <span className="text-slate-400">Scanning...</span>
              ) : intel.streetViewAvailable ? (
                <button
                  onClick={onOpenStreetView}
                  className="inline-flex items-center gap-1 text-[#5ec99a] hover:underline font-medium cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Available nearby
                </button>
              ) : (
                <span className="text-slate-500">No ground capture</span>
              )}
            </div>
          </div>
          </>)}
        </div>

        {/* Live Google Maps Photo (when returned by Places API New) */}
        {photoUrl && (
          <figure className="space-y-1.5">
            <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-[#101726] border border-white/10">
              <img
                src={photoUrl}
                alt={
                  activeSite?.name ??
                  intel.primaryPlace?.displayName ??
                  'Location view'
                }
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
            {intel.primaryPlace?.photoAttribution && (
              <figcaption className="text-[11px] text-slate-500">
                Google Maps imagery · {intel.primaryPlace.photoAttribution}
              </figcaption>
            )}
          </figure>
        )}

        {/* Primary Action Bar */}
        <div className="flex items-center gap-2">
          {isAtOrbitalAltitude ? (
            <button
              onClick={onFlyCloser}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#d4a359] text-[#090d14] text-xs font-semibold hover:bg-[#e5b86e] transition-colors cursor-pointer"
            >
              <ArrowDownRight className="w-4 h-4" />
              Dive to 3D Surface
            </button>
          ) : (
            <button
              onClick={onTriggerOrbit}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#d4a359] text-[#090d14] text-xs font-semibold hover:bg-[#e5b86e] transition-colors cursor-pointer"
            >
              <Orbit className="w-4 h-4" />
              Orbit Landmark 360°
            </button>
          )}

          {intel.streetViewAvailable && (
            <button
              onClick={onOpenStreetView}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-white/15 bg-white/5 text-xs font-medium text-[#ece8df] hover:border-[#5ec99a]/60 hover:text-[#5ec99a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Street View
            </button>
          )}
        </div>

        {activeSite && (
          <div className="flex items-center gap-2 !mt-2">
            {canNarrate && (
              <button
                onClick={onToggleNarration}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/15 bg-white/5 text-xs font-medium text-[#ece8df] hover:border-[#d4a359]/60 transition-colors cursor-pointer"
              >
                {narrating ? (
                  <Square className="w-3 h-3 text-[#e8b959]" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#e8b959]" />
                )}
                {narrating ? 'Stop reading' : 'Read aloud'}
              </button>
            )}
            <button
              onClick={onFindLines}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/15 bg-white/5 text-xs font-medium text-[#ece8df] hover:border-[#d4a359]/60 transition-colors cursor-pointer"
            >
              <Magnet className="w-3.5 h-3.5 text-[#e8b959]" />
              Lines through here
            </button>
          </div>
        )}

        {/* Curated Initiatic Dossier & Esoteric Transmission */}
        {activeSite ? (
          <div className="space-y-4">
            {/* Quiet inline correspondences line (no pills) */}
            <div className="text-[11px] font-mono-tabular text-slate-400">
              {activeSite.correspondences.join('  ·  ')}
            </div>

            <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/8">
              <div
                className="text-[11px] font-medium mb-1"
                style={{ color: activeCircuit.accentColor }}
              >
                What is that doing there?
              </div>
              <p className="text-sm leading-relaxed text-[#f4efe4] font-medium">
                {activeSite.wtfHook}
              </p>
            </div>

            {/* Esoteric Initiation Transmission */}
            <div className="space-y-2 pt-1">
              <div
                className="text-[11px] font-mono-tabular uppercase tracking-wider"
                style={{ color: activeCircuit.accentColor }}
              >
                Initiate’s Briefing · {activeCircuit.stationTerm}{' '}
                {String(activeSite.stopNumber).padStart(2, '0')} of{' '}
                {circuitSites.length}
              </div>
              <p className="text-[13.5px] leading-relaxed text-[#ede6d8]">
                {renderTransmissionText(activeSite.esotericTransmission)}
              </p>
            </div>

            {/* Grounded Field Context */}
            <div className="space-y-2 pt-3 border-t border-white/8 text-[13px] leading-relaxed text-slate-400">
              <p>{activeSite.summary}</p>
              <p className="text-slate-500">{activeSite.significance}</p>
            </div>

            {/* Key Facts */}
            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/8">
              {activeSite.facts.map((fact) => (
                <div key={fact.label}>
                  <div className="text-[11px] text-slate-500">{fact.label}</div>
                  <div className="text-xs font-medium text-[#ece8df] mt-0.5 leading-snug">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Free-Clicked Probe Context */
          <div className="space-y-4">
            {activeCircuit.restrictToBand33 ? (
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#e8b959]">
                  Corridor Geography · {sector.name}
                </div>
                <p className="text-[13.5px] leading-relaxed text-slate-300">
                  {sector.summary}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div
                  className="text-xs font-medium"
                  style={{ color: activeCircuit.accentColor }}
                >
                  Live Planetary Probe · {solarOffsetLabel(lng)}
                </div>
                <p className="text-[13.5px] leading-relaxed text-slate-300">
                  {HAS_GOOGLE &&
                    'Inspecting live Google Maps elevation, Street View capture, and nearby landmarks at this coordinate. '}
                  Select any numbered
                  pin or step through the circuit below to open its full
                  Initiate’s Briefing.
                </p>
              </div>
            )}

            {intel.primaryPlace?.formattedAddress && (
              <div className="text-xs text-slate-400 pt-2 border-t border-white/8">
                <span className="text-slate-500">Nearest Mapped Place: </span>
                <span className="text-[#ece8df]">
                  {intel.primaryPlace.displayName}
                </span>{' '}
                — {intel.primaryPlace.formattedAddress}
              </div>
            )}
          </div>
        )}

        {/* Live Google Maps Places API (New) Discoveries */}
        {(intel.primaryPlace?.googleMapsURI || intel.nearbyPlaces.length > 0) && (
          <div className="pt-3 border-t border-white/8 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">
                Live Google Maps Data
              </span>
              {intel.primaryPlace?.googleMapsURI && (
                <a
                  href={intel.primaryPlace.googleMapsURI}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#e8b959] hover:underline"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {intel.nearbyPlaces.length > 0 && (
              <div className="space-y-1.5">
                {intel.nearbyPlaces.slice(0, 3).map((place) => (
                  <button
                    key={place.id}
                    onClick={() => {
                      if (place.lat !== undefined && place.lng !== undefined) {
                        onSelectNearbyPlace(
                          place.lat,
                          place.lng,
                          place.displayName
                        );
                      }
                    }}
                    disabled={place.lat === undefined || place.lng === undefined}
                    className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.025] hover:bg-white/[0.06] border border-white/6 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#ece8df] truncate">
                        {place.displayName}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {[
                          place.primaryType,
                          place.rating ? `${place.rating.toFixed(1)} ★` : null,
                        ]
                          .filter(Boolean)
                          .join(' · ') || place.formattedAddress}
                      </div>
                    </div>
                    <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tour / Sequence Navigation Footer */}
      {activeSite && (
        <div className="px-5 py-3 border-t border-white/10 bg-[#070a10]/90 flex items-center justify-between gap-3">
          <button
            onClick={onPrevStop}
            className="flex items-center gap-1 px-3 py-1.5 rounded-md border border-white/12 text-xs text-slate-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          <div className="text-center min-w-0">
            <div className="text-[11px] font-mono-tabular text-slate-400">
              {visitedInCircuit}/{circuitSites.length} in{' '}
              {activeCircuit.shortLabel}
            </div>
            {nextSite && distToNextKm !== null && (
              <div className="text-[10px] text-slate-500 truncate">
                Next: {nextSite.shortName} ({distToNextKm.toLocaleString()} km)
              </div>
            )}
          </div>

          <button
            onClick={onNextStop}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-md bg-[#d4a359] text-[#090d14] text-xs font-semibold hover:bg-[#e5b86e] transition-colors cursor-pointer"
          >
            Next Stop
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </aside>
  );
};
