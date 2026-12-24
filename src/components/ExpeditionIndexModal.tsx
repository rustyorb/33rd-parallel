import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import {
  AnomalyCategory,
  CATEGORY_META,
  PARALLEL_33_SITES,
  ParallelSite,
} from '../data/parallel33Sites';
import { useBandPlaceSearch } from '../hooks/useLiveLocationIntel';
import {
  BAND_CENTER_LAT,
  formatDecimalCoords,
  isInsideBand,
} from '../utils/geoMath';

interface ExpeditionIndexModalProps {
  mode: 'index' | 'search';
  currentLng: number;
  activeSiteId: string | null;
  visitedIds: string[];
  onClose: () => void;
  onSelectSite: (site: ParallelSite, diveImmediately: boolean) => void;
  onJumpToPoint: (lat: number, lng: number, label: string) => void;
}

const CATEGORIES: Array<{ id: 'all' | AnomalyCategory; label: string }> = [
  { id: 'all', label: 'All 18 Stops' },
  { id: 'enigma', label: 'Enigmas' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'geological', label: 'Geological' },
  { id: 'cold-war', label: 'Cold War' },
  { id: 'oceanic', label: 'Oceanic' },
];

export const ExpeditionIndexModal: React.FC<ExpeditionIndexModalProps> = ({
  mode,
  currentLng,
  activeSiteId,
  visitedIds,
  onClose,
  onSelectSite,
  onJumpToPoint,
}) => {
  const [activeTab, setActiveTab] = useState<'index' | 'search'>(mode);
  const [categoryFilter, setCategoryFilter] = useState<'all' | AnomalyCategory>(
    'all'
  );
  const [query, setQuery] = useState('');
  const [outsideMatch, setOutsideMatch] = useState<{
    name: string;
    lat: number;
    lng: number;
  } | null>(null);

  const visitedSet = new Set(visitedIds);
  const { predictions, searching, searchError, consumePlaceCoordinates } =
    useBandPlaceSearch(query, currentLng);

  const filteredSites =
    categoryFilter === 'all'
      ? PARALLEL_33_SITES
      : PARALLEL_33_SITES.filter((s) => s.category === categoryFilter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060b]/82 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[84vh] flex flex-col rounded-xl border border-white/15 bg-[#0a0f1a] shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-6">
            <h2 className="font-display text-2xl font-semibold text-[#f7f2e8]">
              Parallel 33 Atlas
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
                18 Anomalies
              </button>
              <button
                onClick={() => setActiveTab('search')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'search'
                    ? 'bg-[#d4a359] text-[#090d14]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Search Corridor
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
            {/* Category Filter Bar */}
            <div className="flex items-center justify-between flex-wrap gap-3 px-6 py-3 border-b border-white/8 bg-[#080c15]">
              <div className="flex items-center gap-1 flex-wrap">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      categoryFilter === cat.id
                        ? 'bg-white/12 text-[#f7f2e8]'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="text-xs font-mono-tabular text-slate-400">
                {visitedIds.length} of {PARALLEL_33_SITES.length} visited
              </div>
            </div>

            {/* Clean Editorial List Grid */}
            <div className="flex-1 overflow-y-auto atlas-scroll p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSites.map((site) => {
                const isSelected = site.id === activeSiteId;
                const isVisited = visitedSet.has(site.id);
                const cat = CATEGORY_META[site.category];

                return (
                  <div
                    key={site.id}
                    onClick={() => {
                      onSelectSite(site, true);
                      onClose();
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectSite(site, true);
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
                        <div className="flex items-center gap-2">
                          <span className="text-[#e8b959]">
                            {String(site.stopNumber).padStart(2, '0')}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span style={{ color: cat.color }}>{cat.label}</span>
                        </div>
                        {isVisited && (
                          <span className="inline-flex items-center gap-1 text-[#5ec99a]">
                            <Check className="w-3 h-3" />
                            Visited
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#f7f2e8] group-hover:text-[#e8b959] transition-colors leading-snug">
                        {site.name}
                      </h3>

                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                        {site.wtfHook}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/8 text-[11px]">
                      <span className="font-mono-tabular text-slate-400">
                        {formatDecimalCoords(site.lat, site.lng)}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#e8b959] font-medium">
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
          /* Live Places API (New) Corridor Search */
          <div className="flex-1 overflow-y-auto atlas-scroll p-6 space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="parallel-search-input"
                className="block text-xs text-slate-400"
              >
                Search any city, island, desert, or landmark worldwide via
                Google Places. Locations between 32°N and 34°N open directly;
                points outside can snap to their longitude on 33°N.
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
                  placeholder="Try San Diego, Bermuda, Casablanca, Damascus, Nagasaki, Phoenix, Madeira..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-[#070a10] border border-white/15 text-sm text-[#f7f2e8] placeholder:text-slate-500 focus:outline-none focus:border-[#d4a359]"
                />
              </div>
            </div>

            {searchError && (
              <div className="text-xs text-amber-400">{searchError}</div>
            )}

            {outsideMatch && (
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
                    That is outside the 32°N–34°N band. Jump straight to the
                    same longitude along the 33rd parallel instead?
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
                      if (isInsideBand(resolved.lat)) {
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
                Quick Oceanic & Extreme Jumps along 33°N
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: 'Mid-Atlantic Ridge', lat: 33.0, lng: -39.2 },
                  { label: 'Sargasso Sea', lat: 33.0, lng: -68.0 },
                  { label: 'Tibetan Changtang', lat: 33.2, lng: 88.5 },
                  { label: 'Izu-Bonin Trench', lat: 32.8, lng: 142.1 },
                ].map((spot) => (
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
