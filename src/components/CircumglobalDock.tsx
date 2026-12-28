import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Compass, Search, Sun } from 'lucide-react';
import { AtlasSite, CATEGORY_META, CircuitMeta } from '../types/atlas';
import {
  BAND_CENTER_LAT,
  PARALLEL_33_CIRCUMFERENCE_KM,
  lngToStripPercent,
} from '../utils/geoMath';
import { NightBand, SunClock } from './SunClock';

interface CircumglobalDockProps {
  activeCircuit: CircuitMeta;
  collapsed: boolean;
  onToggleCollapse: () => void;
  currentLng: number;
  activeSiteId: string | null;
  visitedIds: string[];
  onSelectSite: (site: AtlasSite) => void;
  onJumpToLongitude: (lat: number, lng: number) => void;
  onOpenSearch: () => void;
  sunDate: Date;
  sunLive: boolean;
  onSunDateChange: (date: Date | null) => void;
}

// Major landmass spans along 33°N for the Parallel 33 circumglobal strip
const PARALLEL_33_LAND_SPANS: Array<{
  startLng: number;
  endLng: number;
  label: string;
}> = [
  { startLng: -118.2, endLng: -79.2, label: 'N. America' },
  { startLng: -8.0, endLng: 11.2, label: 'Maghreb' },
  { startLng: 35.1, endLng: 120.8, label: 'Levant · Himalayas · Asia' },
  { startLng: 129.5, endLng: 136.0, label: 'Japan' },
];

// Broad planetary meridian sectors for the 4 global circuits
const GLOBAL_MERIDIAN_SECTORS: Array<{
  startLng: number;
  endLng: number;
  label: string;
}> = [
  { startLng: -130, endLng: -40, label: 'Americas' },
  { startLng: -12, endLng: 48, label: 'Europe · Mediterranean · Africa' },
  { startLng: 55, endLng: 155, label: 'Eurasia · Asia · Pacific' },
];

export const CircumglobalDock: React.FC<CircumglobalDockProps> = ({
  activeCircuit,
  collapsed,
  onToggleCollapse,
  currentLng,
  activeSiteId,
  visitedIds,
  onSelectSite,
  onJumpToLongitude,
  onOpenSearch,
  sunDate,
  sunLive,
  onSunDateChange,
}) => {
  const [sunOpen, setSunOpen] = useState(false);
  const visitedSet = new Set(visitedIds);
  const needlePct = lngToStripPercent(currentLng);
  const isBand33 = activeCircuit.restrictToBand33;

  const handleTrackClick = (ev: React.MouseEvent<HTMLDivElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
    const lng = ratio * 360 - 180;
    const targetLat = isBand33 ? BAND_CENTER_LAT : activeCircuit.initialCamera.lat;
    onJumpToLongitude(targetLat, lng);
  };

  return (
    <div
      className="fixed left-1/2 z-30 transition-transform duration-300"
      style={{
        bottom: 16,
        width: 'min(920px, 94vw)',
        transform: collapsed
          ? 'translate(-50%, calc(100% - 22px))'
          : 'translate(-50%, 0)',
      }}
    >
      {/* Collapse / Expand Handle */}
      <div className="flex justify-center mb-1.5">
        <button
          onClick={onToggleCollapse}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-white/12 bg-[#090d16]/95 text-[11px] font-medium text-slate-300 hover:text-white hover:border-[#d4a359]/50 transition-colors cursor-pointer"
          title="Toggle HUD (Shortcut: H)"
        >
          {collapsed ? (
            <>
              <ChevronUp
                className="w-3.5 h-3.5"
                style={{ color: activeCircuit.accentColor }}
              />
              Show Controls
            </>
          ) : (
            <>
              <ChevronDown
                className="w-3.5 h-3.5"
                style={{ color: activeCircuit.accentColor }}
              />
              Hide Controls
            </>
          )}
        </button>
      </div>

      {/* Main Unified Bottom Dock */}
      <div className="rounded-xl border border-white/12 bg-[#090d16]/95 px-4 py-3 shadow-2xl">
        <div className="flex items-center justify-between gap-4 mb-2">
          <div className="flex items-center gap-2 text-[11px] font-mono-tabular text-slate-400 min-w-0">
            <Compass
              className="w-3.5 h-3.5 shrink-0"
              style={{ color: activeCircuit.accentColor }}
            />
            <span className="text-[#ece8df] whitespace-nowrap">
              {activeCircuit.name}
            </span>
            <span aria-hidden="true" className="text-slate-600 hidden sm:inline">
              ·
            </span>
            <span className="truncate hidden sm:inline">
              {isBand33
                ? `${PARALLEL_33_CIRCUMFERENCE_KM.toLocaleString()} km circumference`
                : activeCircuit.tagline}
            </span>
            <span aria-hidden="true" className="text-slate-600 hidden md:inline">
              ·
            </span>
            <span
              className="hidden md:inline whitespace-nowrap"
              style={{ color: activeCircuit.accentColor }}
            >
              {Math.abs(currentLng).toFixed(1)}°{currentLng >= 0 ? 'E' : 'W'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSunOpen((v) => !v)}
              aria-expanded={sunOpen}
              title="Move the sun to another hour or season"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/12 bg-white/[0.04] text-[11px] text-slate-300 hover:text-white hover:border-[#d4a359]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sun className="w-3 h-3 text-[#f0b765]" />
              Move the sun
            </button>
            <button
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/12 bg-white/[0.04] text-[11px] text-slate-300 hover:text-white hover:border-[#d4a359]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search
                className="w-3 h-3"
                style={{ color: activeCircuit.accentColor }}
              />
              {isBand33 ? 'Search 33°N' : 'Search Earth'}
            </button>
          </div>
        </div>

        {/* Interactive 360° Meridian Scrubber */}
        <div
          onClick={handleTrackClick}
          role="slider"
          aria-label={`360 degree longitude scrubber for ${activeCircuit.name}`}
          aria-valuemin={-180}
          aria-valuemax={180}
          aria-valuenow={Math.round(currentLng)}
          tabIndex={0}
          className="relative h-9 rounded-lg bg-[#0d1829] border border-white/10 cursor-crosshair overflow-visible select-none"
        >
          {/* Continental guide spans */}
          {(isBand33 ? PARALLEL_33_LAND_SPANS : GLOBAL_MERIDIAN_SECTORS).map(
            (span) => {
              const left = lngToStripPercent(span.startLng);
              const right = lngToStripPercent(span.endLng);
              return (
                <div
                  key={span.label}
                  className="absolute top-1.5 bottom-1.5 rounded-sm bg-[#27384d]/75 border border-white/8 pointer-events-none flex items-center justify-center overflow-hidden"
                  style={{ left: `${left}%`, width: `${right - left}%` }}
                >
                  <span className="text-[9px] tracking-wide text-slate-300/70 truncate px-1">
                    {span.label}
                  </span>
                </div>
              );
            }
          )}

          {/* Ocean labels for Parallel 33 */}
          {isBand33 && (
            <>
              <span
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-[9px] text-sky-300/45"
                style={{ left: '5%' }}
              >
                Pacific
              </span>
              <span
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-[9px] text-sky-300/45"
                style={{ left: '36%' }}
              >
                Atlantic
              </span>
              <span
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-[9px] text-sky-300/45"
                style={{ left: '91%' }}
              >
                Pacific
              </span>
            </>
          )}

          <NightBand date={sunDate} />

          {/* Active camera longitude needle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5"
            style={{
              left: `${needlePct}%`,
              backgroundColor: activeCircuit.accentColor,
              boxShadow: `0 0 8px ${activeCircuit.accentColor}`,
            }}
          />

          {/* Interactive circuit station markers along all 360° */}
          {activeCircuit.sites.map((site) => {
            const left = lngToStripPercent(site.lng);
            const isSelected = site.id === activeSiteId;
            const isVisited = visitedSet.has(site.id);
            const cat = CATEGORY_META[site.category];

            return (
              <button
                key={site.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSite(site);
                }}
                title={`${site.degreeTitle} — ${site.name} (${Math.abs(site.lat).toFixed(2)}°${site.lat >= 0 ? 'N' : 'S'}, ${Math.abs(site.lng).toFixed(2)}°${site.lng >= 0 ? 'E' : 'W'})`}
                aria-label={`Jump to ${site.name}`}
                className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-7 flex items-center justify-center cursor-pointer focus:outline-none"
                style={{ left: `${left}%` }}
              >
                <span
                  className="block rounded-full transition-transform duration-150 group-hover:scale-150"
                  style={{
                    width: isSelected ? 11 : 7,
                    height: isSelected ? 11 : 7,
                    backgroundColor: isSelected ? '#ffffff' : cat.color,
                    border: isSelected
                      ? `2px solid ${activeCircuit.accentColor}`
                      : isVisited
                        ? '1px solid rgba(255,255,255,0.65)'
                        : '1px solid rgba(9,13,22,0.9)',
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Clean Meridian Degree Scale */}
        <div className="flex items-center justify-between text-[10px] font-mono-tabular text-slate-500 mt-1.5 px-0.5">
          <span>180°W</span>
          <span>120°W</span>
          <span>60°W</span>
          <span>0° Prime</span>
          <span>60°E</span>
          <span>120°E</span>
          <span>180°E</span>
        </div>

        <SunClock
          date={sunDate}
          live={sunLive}
          open={sunOpen}
          sites={activeCircuit.sites}
          onChange={onSunDateChange}
          onSelectSite={onSelectSite}
        />
      </div>
    </div>
  );
};
