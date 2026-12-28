import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Play, Square, X } from 'lucide-react';
import { ALL_ATLAS_SITES, CIRCUITS } from '../data/circuitsRegistry';
import { AtlasSite, CATEGORY_META } from '../types/atlas';
import {
  AtlasLine,
  SAME_PLACE_KM,
  buildLine,
  findStrongestLines,
  lineThrough,
  pairsAtAngle,
  poleFromBearing,
  sitePartners,
} from '../utils/alignments';
import { SOLSTICE_LAT, sunriseBearing } from '../utils/sun';

type Tab = 'strongest' | 'site' | 'pairs';

interface LodestonePanelProps {
  /** Sites on the globe right now: the open circuit and its overlays. */
  shownSites: AtlasSite[];
  activeSite: AtlasSite | null;
  line: AtlasLine | null;
  playingId: string | null;
  hitIndex: number | null;
  initialTab: Tab;
  onShowLine: (line: AtlasLine | null) => void;
  onPlay: (line: AtlasLine) => void;
  onStop: () => void;
  onSelectSite: (site: AtlasSite) => void;
  onClose: () => void;
}

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'strongest', label: 'Strongest lines' },
  { id: 'site', label: 'This site' },
  { id: 'pairs', label: '33° apart' },
];

/** The sunrise great circles for the two solstices at a site. */
function solsticeLines(site: AtlasSite, sites: AtlasSite[], widthKm: number): AtlasLine[] {
  return [
    { key: 'midsummer', name: 'Midsummer sunrise', sun: Math.sign(site.lat || 1) },
    { key: 'midwinter', name: 'Midwinter sunrise', sun: -Math.sign(site.lat || 1) },
  ].flatMap(({ key, name, sun }) => {
    const bearing = sunriseBearing(site.lat, sun * SOLSTICE_LAT);
    if (bearing === null) return [];
    return buildLine(
      `${site.id}|${key}`,
      `${name}, bearing ${bearing.toFixed(1)}°`,
      poleFromBearing(site.lat, site.lng, bearing),
      sites,
      widthKm
    );
  });
}

const LineRow: React.FC<{
  line: AtlasLine;
  open: boolean;
  playing: boolean;
  hitIndex: number | null;
  onShow: () => void;
  onPlay: () => void;
  onStop: () => void;
  onSelectSite: (site: AtlasSite) => void;
}> = ({ line, open, playing, hitIndex, onShow, onPlay, onStop, onSelectSite }) => (
  <li className={open ? 'bg-white/[0.05]' : undefined}>
    <div className="flex items-center gap-1 pr-3">
      <button
        onClick={onShow}
        aria-expanded={open}
        className="flex-1 min-w-0 flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
      >
        <span className="font-display text-2xl leading-none w-7 text-right shrink-0 text-[#e8b959]">
          {line.hits.length}
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] font-medium text-[#f4efe4] leading-snug">
            {line.title}
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-[11px] text-slate-400">
            {line.circuits.map((id) => (
              <span
                key={id}
                title={CIRCUITS[id].shortLabel}
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: CIRCUITS[id].accentColor }}
              />
            ))}
            <span className="ml-1 truncate">
              {Math.round(line.spanDeg * 111.2).toLocaleString()} km
              {line.hits.length > 2 &&
                `, via ${line.hits[line.hits.length >> 1].site.shortName}`}
            </span>
          </span>
        </span>
      </button>
      <button
        onClick={playing ? onStop : onPlay}
        aria-label={playing ? 'Stop' : `Play ${line.title}`}
        title={playing ? 'Stop' : 'Hear this line'}
        className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
          playing
            ? 'bg-[#d4a359] text-[#090d14]'
            : 'text-[#e8b959] hover:bg-[#d4a359]/20'
        }`}
      >
        {playing ? <Square className="w-3 h-3" /> : <Play className="w-3.5 h-3.5" />}
      </button>
    </div>
    {open && (
      <ol className="pb-3 pl-[52px] pr-4">
        {line.hits.map((hit, i) => (
          <li key={hit.site.id}>
            <button
              onClick={() => onSelectSite(hit.site)}
              title={`${hit.offKm.toFixed(1)} km from the line`}
              className={`w-full flex items-center gap-2 py-1 text-left text-xs transition-colors cursor-pointer hover:text-white ${
                playing && hitIndex === i ? 'text-white' : 'text-slate-300'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0 transition-transform"
                style={{
                  backgroundColor: CATEGORY_META[hit.site.category].color,
                  transform: playing && hitIndex === i ? 'scale(1.8)' : undefined,
                }}
              />
              <span className="truncate">
                {hit.site.shortName}
                {hit.also.length > 0 && (
                  <span className="text-slate-500"> +{hit.also.length} here</span>
                )}
              </span>
              <span className="ml-auto pl-2 text-[11px] text-slate-500 tabular-nums shrink-0">
                {Math.round(hit.alongDeg * 111.2).toLocaleString()} km
              </span>
            </button>
          </li>
        ))}
      </ol>
    )}
  </li>
);

export const LodestonePanel: React.FC<LodestonePanelProps> = ({
  shownSites,
  activeSite: chosenSite,
  line,
  playingId,
  hitIndex,
  initialTab,
  onShowLine,
  onPlay,
  onStop,
  onSelectSite,
  onClose,
}) => {
  const [tab, setTab] = useState<Tab>(initialTab);
  const [widthKm, setWidthKm] = useState(50);
  const [wholeAtlas, setWholeAtlas] = useState(true);
  const width = useDeferredValue(widthKm);
  const sites = wholeAtlas ? ALL_ATLAS_SITES : shownSites;

  useEffect(() => setTab(initialTab), [initialTab]);

  // Showing a line closes the site on the globe; its list of lines stays open here.
  const [activeSite, setActiveSite] = useState(chosenSite);
  useEffect(() => {
    if (chosenSite) setActiveSite(chosenSite);
  }, [chosenSite]);

  const strongest = useMemo(
    () => (tab === 'strongest' ? findStrongestLines(sites, width, 24) : []),
    [tab, sites, width]
  );
  // A chosen site joins the search even when its circuit is not on the globe.
  const siteView = useMemo(() => {
    if (tab !== 'site' || !activeSite) return null;
    const pool = sites.includes(activeSite) ? sites : [...sites, activeSite];
    return {
      lines: [
        ...solsticeLines(activeSite, pool, width),
        ...findStrongestLines(pool, width, 6, activeSite),
      ],
      partners: sitePartners(activeSite, pool),
    };
  }, [tab, sites, width, activeSite]);
  const pairs = useMemo(
    () => (tab === 'pairs' ? pairsAtAngle(sites, 33, 33) : []),
    [tab, sites]
  );

  const row = (l: AtlasLine) => (
    <LineRow
      key={l.id}
      line={l}
      open={line?.id === l.id}
      playing={playingId === l.id}
      hitIndex={hitIndex}
      onShow={() => onShowLine(line?.id === l.id ? null : l)}
      onPlay={() => onPlay(l)}
      onStop={onStop}
      onSelectSite={onSelectSite}
    />
  );

  return (
    <section
      aria-label="Lodestone"
      className="w-[min(348px,calc(100vw-2.5rem))] min-h-0 flex flex-col rounded-xl border border-white/12 bg-[#090d16]/95 shadow-2xl overflow-hidden"
    >
      <div className="flex items-start justify-between gap-3 px-4 pt-3.5">
        <div>
          <h2 className="font-display text-2xl font-semibold leading-tight text-[#f7f2e8]">
            Lodestone
          </h2>
          <p className="mt-0.5 text-xs text-slate-400">
            Great circles that pass through the most places in your atlas.
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close Lodestone"
          className="p-1.5 -mr-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div role="tablist" className="flex gap-4 px-4 mt-2.5 border-b border-white/10">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`pb-2 text-xs font-medium border-b-2 -mb-px transition-colors cursor-pointer ${
              tab === t.id
                ? 'border-[#e8b959] text-[#f7f2e8]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="px-4 py-2.5 space-y-2 text-xs text-slate-300 border-b border-white/10">
        {tab !== 'pairs' && (
          <label className="flex items-center gap-3">
            <span className="w-[104px] shrink-0 tabular-nums">Within {widthKm} km</span>
            <input
              type="range"
              min={5}
              max={150}
              step={5}
              value={widthKm}
              onChange={(e) => setWidthKm(Number(e.target.value))}
              className="flex-1 min-w-0 accent-[#d4a359] cursor-pointer"
            />
          </label>
        )}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={wholeAtlas}
            onChange={(e) => setWholeAtlas(e.target.checked)}
            className="accent-[#d4a359]"
          />
          Search all {ALL_ATLAS_SITES.length} sites, not just the circuits on the globe
        </label>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto atlas-scroll">
        {tab === 'strongest' &&
          (strongest.length ? (
            <ul className="divide-y divide-white/6">{strongest.map(row)}</ul>
          ) : (
            <p className="p-4 text-xs text-slate-400">
              No line passes through three or more places. Widen the line, or search
              all sites.
            </p>
          ))}

        {tab === 'site' &&
          (siteView && activeSite ? (
            <>
              <h3 className="px-4 pt-3 pb-1 text-xs text-slate-400">
                Lines through {activeSite.shortName}
              </h3>
              <ul className="divide-y divide-white/6">{siteView.lines.map(row)}</ul>
              <h3 className="px-4 pt-4 pb-1 text-xs text-slate-400">
                Nearest site at each angle from here
              </h3>
              <ul className="pb-3">
                {siteView.partners.map((p) => (
                  <li key={p.label}>
                    <button
                      onClick={() => onShowLine(lineThrough(activeSite, p.site, sites, width))}
                      title={`Draw the line to ${p.site.name}`}
                      className="w-full px-4 py-1.5 flex items-baseline justify-between gap-3 text-left hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="min-w-0">
                        <span className="block text-[13px] text-[#f4efe4] truncate">
                          {p.site.shortName}
                        </span>
                        <span className="text-[11px] text-slate-500">{p.label}</span>
                      </span>
                      <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                        off by {Math.round(p.offKm).toLocaleString()} km
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="p-4 text-xs text-slate-400">
              Choose a site on the globe to see its solstice sunrise lines, the
              strongest lines through it, and what lies at 33°, 90° and the far side
              of the Earth.
            </p>
          ))}

        {tab === 'pairs' && (
          <ul className="py-1">
            {pairs.map((p) => (
              <li key={`${p.a.id}|${p.b.id}`}>
                <button
                  onClick={() => onShowLine(lineThrough(p.a, p.b, sites, width))}
                  className={`w-full px-4 py-2 flex items-baseline justify-between gap-3 text-left cursor-pointer hover:bg-white/[0.04] ${
                    line?.id === `${p.a.id}|${p.b.id}` ? 'bg-white/[0.06]' : ''
                  }`}
                >
                  <span className="text-[13px] text-[#f4efe4]">
                    {p.a.shortName}
                    <span className="text-slate-500"> and </span>
                    {p.b.shortName}
                  </span>
                  <span className="text-xs text-[#e8b959] tabular-nums shrink-0">
                    {p.deg.toFixed(4)}°
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="px-4 py-2 border-t border-white/10 text-[11px] text-slate-500">
        {tab === 'pairs'
          ? 'Angles are measured from the centre of the Earth.'
          : `Sites within ${SAME_PLACE_KM} km of each other count as one place.`}
      </p>
    </section>
  );
};
