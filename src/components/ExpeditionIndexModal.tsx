import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { HAS_GOOGLE } from '../config';
import {
  ALL_ATLAS_SITES,
  CIRCUIT_LIST,
  CIRCUITS,
} from '../data/circuitsRegistry';
import { useBandPlaceSearch } from '../hooks/useLiveLocationIntel';
import {
  AtlasSite,
  CATEGORY_META,
  CircuitId,
  CircuitMeta,
} from '../types/atlas';
import {
  BAND_CENTER_LAT,
  formatDecimalCoords,
  isInsideBand,
} from '../utils/geoMath';
import { richText } from '../utils/richText';

interface ExpeditionIndexModalProps {
  mode: 'index' | 'search';
  activeCircuit: CircuitMeta;
  currentLng: number;
  activeSiteId: string | null;
  visitedIds: string[];
  onClose: () => void;
  onSelectSite: (site: AtlasSite) => void;
  onJumpToPoint: (lat: number, lng: number, label: string) => void;
}

export const ExpeditionIndexModal: React.FC<ExpeditionIndexModalProps> = ({
  mode,
  activeCircuit,
  currentLng,
  activeSiteId,
  visitedIds,
  onClose,
  onSelectSite,
  onJumpToPoint,
}) => {
  const [activeTab, setActiveTab] = useState<'index' | 'search'>(mode);
  const [circuitFilter, setCircuitFilter] = useState<'all' | CircuitId>(
    activeCircuit.id
  );
  const [keyword, setKeyword] = useState('');
  const [query, setQuery] = useState('');
  const [outsideMatch, setOutsideMatch] = useState<{
    name: string;
    lat: number;
    lng: number;
  } | null>(null);

  const visitedSet = useMemo(() => new Set(visitedIds), [visitedIds]);
  const { predictions, searching, searchError, consumePlaceCoordinates } =
    useBandPlaceSearch(query, currentLng);

  const matches = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return ALL_ATLAS_SITES;
    return ALL_ATLAS_SITES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.degreeTitle.toLowerCase().includes(q) ||
        s.wtfHook.toLowerCase().includes(q) ||
        s.correspondences.some((c) => c.toLowerCase().includes(q))
    );
  }, [keyword]);
  const filteredSites =
    circuitFilter === 'all'
      ? matches
      : matches.filter((s) => s.circuitId === circuitFilter);

  const isBand33 = activeCircuit.restrictToBand33;

  // Without Google Places, the same box searches the atlas and accepts typed coordinates.
  const atlasMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (HAS_GOOGLE || q.length < 2) return [];
    return ALL_ATLAS_SITES.filter((s) =>
      [s.name, s.shortName, s.region, s.country, s.placeQuery].some((t) =>
        t.toLowerCase().includes(q)
      )
    ).slice(0, 12);
  }, [query]);
  const typedPoint = useMemo(() => {
    const m = query.trim().match(/^(-?\d+(?:\.\d+)?)\s*[, ]\s*(-?\d+(?:\.\d+)?)$/);
    if (!m) return null;
    const [lat, lng] = [Number(m[1]), Number(m[2])];
    if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
    // The camera needs a north to face, so the poles themselves are a kilometre off.
    return { lat: Math.max(-89.99, Math.min(89.99, lat)), lng };
  }, [query]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060b]/82 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[86vh] flex flex-col rounded-xl border border-white/15 bg-[#0a0f1a] shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-6">
            <h2 className="font-display text-2xl font-semibold text-[#f7f2e8]">
              Esoteric World Atlas
            </h2>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/8">
              <button
                onClick={() => setActiveTab('index')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'index'
                    ? 'bg-[#d4a359] text-[#090d14]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All {ALL_ATLAS_SITES.length} Stations
              </button>
              <button
                onClick={() => setActiveTab('search')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'search'
                    ? 'bg-[#d4a359] text-[#090d14]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {isBand33 ? 'Search 33°N Band' : 'Search Any Place'}
              </button>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {activeTab === 'index' ? (
          <>
            {/* Circuit Filter Bar + Instant Keyword Filter */}
            <div className="flex items-center justify-between flex-wrap gap-3 px-6 py-3 border-b border-white/8 bg-[#080c15]">
              <div className="flex items-center gap-1 flex-wrap">
                <button
                  onClick={() => setCircuitFilter('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    circuitFilter === 'all'
                      ? 'bg-white/12 text-[#f7f2e8]'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  All ({ALL_ATLAS_SITES.length})
                </button>
                {CIRCUIT_LIST.map((circuit) => {
                  const active = circuitFilter === circuit.id;
                  return (
                    <button
                      key={circuit.id}
                      onClick={() => setCircuitFilter(circuit.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white/12 text-[#f7f2e8]'
                          : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                      }`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: circuit.accentColor }}
                      />
                      {circuit.shortLabel} ({circuit.sites.length})
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Filter stations..."
                  className="w-full pl-8 pr-3 py-1.5 rounded-md bg-[#060910] border border-white/10 text-xs text-[#f7f2e8] placeholder:text-slate-500 focus:outline-none focus:border-[#d4a359]"
                />
              </div>
            </div>

            {/* Clean Editorial List Grid */}
            <div className="flex-1 overflow-y-auto atlas-scroll p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSites.length === 0 && (
                <div className="md:col-span-2 text-sm text-slate-400">
                  {matches.length === 0 ? (
                    'No station matches that.'
                  ) : (
                    <>
                      None in this circuit.{' '}
                      <button
                        type="button"
                        onClick={() => setCircuitFilter('all')}
                        className="text-[#e8b959] font-medium hover:underline"
                      >
                        Show {matches.length} in the whole atlas
                      </button>
                    </>
                  )}
                </div>
              )}
              {filteredSites.map((site) => {
                const isSelected = site.id === activeSiteId;
                const isVisited = visitedSet.has(site.id);
                const cat = CATEGORY_META[site.category];
                const siteCircuit = CIRCUITS[site.circuitId];

                return (
                  <div
                    key={site.id}
                    onClick={() => {
                      onSelectSite(site);
                      onClose();
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectSite(site);
                        onClose();
                      }
                    }}
                    className={`group flex flex-col justify-between p-4 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#d4a359] bg-[#d4a359]/[0.07]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular">
                        <div className="flex items-center gap-2 min-w-0">
                          <span style={{ color: siteCircuit.accentColor }}>
                            {String(site.stopNumber).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span className="text-slate-400 truncate">
                            {siteCircuit.shortLabel}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span
                            className="truncate"
                            style={{ color: cat.color }}
                          >
                            {cat.label}
                          </span>
                        </div>
                        {isVisited && (
                          <span className="inline-flex items-center gap-1 text-[#5ec99a] shrink-0">
                            <Check className="w-3 h-3" />
                            Visited
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#f7f2e8] group-hover:text-[#e8b959] transition-colors leading-snug">
                        {site.name}
                      </h3>

                      <div
                        className="text-[11px] font-mono-tabular"
                        style={{ color: `${siteCircuit.accentColor}cc` }}
                      >
                        {site.degreeTitle}
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {richText(site.wtfHook)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/8 text-[11px]">
                      <span className="font-mono-tabular text-slate-400">
                        {formatDecimalCoords(site.lat, site.lng)} ·{' '}
                        {site.country}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#e8b959] font-medium shrink-0">
                        Dive 3D
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* Live Places API (New) Worldwide or Band Search */
          <div className="flex-1 overflow-y-auto atlas-scroll p-6 space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="parallel-search-input"
                className="block text-xs text-slate-400"
              >
                {!HAS_GOOGLE
                  ? 'Search the atlas by name, region or country, or type coordinates such as 33.75, -84.39. Searching for any other place needs a Google Maps key.'
                  : isBand33
                  ? 'Search any city, island, desert, or landmark via Google Places. Locations between 32°N and 34°N open directly; points outside can snap to their longitude on 33°N.'
                  : 'Search any site, monument, military base, temple, or city anywhere on Earth via live Google Places and fly straight there in 3D.'}
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="parallel-search-input"
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setOutsideMatch(null);
                  }}
                  placeholder={
                    isBand33
                      ? 'Try San Diego, Bermuda, Casablanca, Damascus, Nagasaki, Phoenix...'
                      : 'Try Roswell, Vatican City, Giza Pyramids, Nazca Lines, Rosslyn Chapel, Sintra...'
                  }
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#070a10] border border-white/15 text-sm text-[#f7f2e8] placeholder:text-slate-500 focus:outline-none focus:border-[#d4a359]"
                />
              </div>
            </div>

            {searchError && (
              <div className="text-xs text-amber-400">{searchError}</div>
            )}

            {outsideMatch && isBand33 && (
              <div className="p-4 rounded-lg border border-[#d4a359]/40 bg-[#d4a359]/[0.06] flex items-center justify-between gap-4 flex-wrap">
                <div className="space-y-0.5">
                  <div className="text-sm font-medium text-[#f7f2e8]">
                    {outsideMatch.name} sits at{' '}
                    <span className="font-mono-tabular text-[#e8b959]">
                      {Math.abs(outsideMatch.lat).toFixed(2)}°
                      {outsideMatch.lat >= 0 ? 'N' : 'S'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    That is outside the 32°N–34°N band. Snap to the same
                    longitude on 33°N, or switch to a global circuit to explore
                    anywhere on Earth.
                  </div>
                </div>
                <button
                  onClick={() => {
                    onJumpToPoint(
                      BAND_CENTER_LAT,
                      outsideMatch.lng,
                      `33°N Meridian (${outsideMatch.name})`
                    );
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-lg bg-[#d4a359] text-[#090d14] text-xs font-semibold hover:bg-[#e5b86e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Jump to 33.00°N, {Math.abs(outsideMatch.lng).toFixed(2)}°
                  {outsideMatch.lng >= 0 ? 'E' : 'W'}
                </button>
              </div>
            )}

            {!HAS_GOOGLE &&
              query.trim().length > 1 &&
              !typedPoint &&
              atlasMatches.length === 0 && (
                <div className="text-sm text-slate-400">
                  No place in the atlas matches “{query.trim()}”. Try a country, or type
                  its coordinates.
                </div>
              )}

            {!HAS_GOOGLE && (typedPoint || atlasMatches.length > 0) && (
              <div className="divide-y divide-white/8 border border-white/10 rounded-lg overflow-hidden">
                {typedPoint && (
                  <button
                    onClick={() => {
                      if (isBand33 && !isInsideBand(typedPoint.lat)) {
                        setOutsideMatch({ name: 'That point', ...typedPoint });
                        return;
                      }
                      onJumpToPoint(
                        typedPoint.lat,
                        typedPoint.lng,
                        formatDecimalCoords(typedPoint.lat, typedPoint.lng)
                      );
                      onClose();
                    }}
                    className="w-full text-left flex items-center gap-3 px-4 py-3 bg-[#080c15] hover:bg-white/[0.05] text-sm text-[#f7f2e8] transition-colors cursor-pointer"
                  >
                    <Compass className="w-4 h-4 text-[#e8b959] shrink-0" />
                    Go to {formatDecimalCoords(typedPoint.lat, typedPoint.lng)}
                  </button>
                )}
                {atlasMatches.map((site) => (
                  <button
                    key={site.id}
                    onClick={() => {
                      onSelectSite(site);
                      onClose();
                    }}
                    className="w-full text-left flex items-center gap-3 px-4 py-3 bg-[#080c15] hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <MapPin
                      className="w-4 h-4 shrink-0"
                      style={{ color: CIRCUITS[site.circuitId].accentColor }}
                    />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-[#f7f2e8] truncate">
                        {site.name}
                      </span>
                      <span className="block text-xs text-slate-400 truncate">
                        {site.region}, {site.country}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            )}

            {searching && (
              <div className="text-xs text-slate-400">
                Searching Google Places...
              </div>
            )}

            {predictions.length > 0 && (
              <div className="divide-y divide-white/8 border border-white/10 rounded-lg overflow-hidden">
                {predictions.map((pred) => (
                  <button
                    key={pred.placeId}
                    onClick={async () => {
                      const resolved = await consumePlaceCoordinates(pred);
                      if (!resolved) return;
                      if (!isBand33 || isInsideBand(resolved.lat)) {
                        onJumpToPoint(resolved.lat, resolved.lng, resolved.name);
                        onClose();
                      } else {
                        setOutsideMatch(resolved);
                      }
                    }}
                    className="w-full text-left flex items-center justify-between gap-3 px-4 py-3 bg-[#080c15] hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MapPin className="w-4 h-4 text-[#e8b959] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#f7f2e8] truncate">
                          {pred.mainText}
                        </div>
                        {pred.secondaryText && (
                          <div className="text-xs text-slate-400 truncate">
                            {pred.secondaryText}
                          </div>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {/* Quick Coordinate Entry Jump */}
            <div className="pt-4 border-t border-white/8 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Compass className="w-3.5 h-3.5 text-[#e8b959]" />
                {isBand33
                  ? 'Quick Oceanic & Extreme Jumps along 33°N'
                  : 'Quick Global Esoteric Coordinates'}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(isBand33
                  ? [
                      { label: 'Mid-Atlantic Ridge', lat: 33.0, lng: -39.2 },
                      { label: 'Sargasso Sea', lat: 33.0, lng: -68.0 },
                      { label: 'Tibetan Changtang', lat: 33.2, lng: 88.5 },
                      { label: 'Izu-Bonin Trench', lat: 32.8, lng: 142.1 },
                    ]
                  : [
                      { label: 'Giza Great Pyramid', lat: 29.9792, lng: 31.1342 },
                      { label: 'St. Peter’s Obelisk', lat: 41.9022, lng: 12.4573 },
                      { label: 'Area 51 / Groom Lake', lat: 37.235, lng: -115.8111 },
                      { label: 'Nazca Geoglyphs', lat: -14.739, lng: -75.13 },
                    ]
                ).map((spot) => (
                  <button
                    key={spot.label}
                    onClick={() => {
                      onJumpToPoint(spot.lat, spot.lng, spot.label);
                      onClose();
                    }}
                    className="px-3 py-2 rounded-lg border border-white/10 bg-white/[0.02] hover:border-[#d4a359]/50 hover:bg-white/[0.05] text-left transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-medium text-[#ece8df]">
                      {spot.label}
                    </div>
                    <div className="text-[10px] font-mono-tabular text-slate-500 mt-0.5">
                      {formatDecimalCoords(spot.lat, spot.lng)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
