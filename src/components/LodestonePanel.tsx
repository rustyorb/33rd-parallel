import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { ALL_ATLAS_SITES } from '../data/circuitsRegistry';
import { useControl } from '../hooks/useControl';
import { AtlasSite } from '../types/atlas';
import { Finding } from '../types/investigation';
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
import { LineReading, readLine } from '../utils/control';
import { angleFinding, lineFinding, pairFinding } from '../utils/investigations';
import { SOLSTICE_LAT, sunriseBearing } from '../utils/sun';
import { ControlTab } from './ControlTab';
import { KeepButton, LineRow } from './LineRow';

export type LodestoneTab = 'strongest' | 'site' | 'pairs' | 'control';

const ANGLES = [13, 19.5, 23.5, 33, 51, 72, 108, 137.5];
const TOLERANCES = [0.1, 0.25, 0.5, 1];

interface LodestonePanelProps {
  /** Sites on the globe right now: the open circuit and its overlays. */
  shownSites: AtlasSite[];
  activeSite: AtlasSite | null;
  line: AtlasLine | null;
  playingId: string | null;
  hitIndex: number | null;
  tab: LodestoneTab;
  onTabChange: (tab: LodestoneTab) => void;
  /** The angle being looked for between places, and how close counts. */
  deg: number;
  within: number;
  onAngleChange: (deg: number, within: number) => void;
  onInvestigate: (finding: Finding) => void;
  investigations: number;
  onOpenInvestigations: () => void;
  onShowLine: (line: AtlasLine | null) => void;
  onPlay: (line: AtlasLine) => void;
  onStop: () => void;
  onSelectSite: (site: AtlasSite) => void;
  onClose: () => void;
}

/** Any angle can be typed; half-typed or impossible ones wait until they make sense. */
const AngleField: React.FC<{ deg: number; onChange: (deg: number) => void }> = ({
  deg,
  onChange,
}) => {
  const [text, setText] = useState(String(deg));
  useEffect(() => setText(String(deg)), [deg]);
  const typed = Number(text);
  const ok = text.trim() !== '' && typed > 0 && typed <= 180;
  return (
    <input
      type="text"
      inputMode="decimal"
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        const next = Number(e.target.value);
        if (/\d$/.test(e.target.value) && next > 0 && next <= 180) onChange(next);
      }}
      onBlur={() => !ok && setText(String(deg))}
      aria-label="Any angle, in degrees"
      aria-invalid={!ok}
      title="Any angle from 0 to 180"
      className={`w-[74px] px-2 py-1 rounded-md bg-white/[0.06] border text-[#f4efe4] tabular-nums ${
        ok ? 'border-white/12' : 'border-[#e07a5f]'
      }`}
    />
  );
};

/** The sunrise great circles for the two solstices at a site. */
function solsticeLines(
  site: AtlasSite,
  sites: AtlasSite[],
  widthKm: number
): AtlasLine[] {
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

export const LodestonePanel: React.FC<LodestonePanelProps> = ({
  shownSites,
  activeSite: chosenSite,
  line,
  playingId,
  hitIndex,
  tab,
  onTabChange,
  deg,
  within,
  onAngleChange,
  onInvestigate,
  investigations,
  onOpenInvestigations,
  onShowLine,
  onPlay,
  onStop,
  onSelectSite,
  onClose,
}) => {
  const [widthKm, setWidthKm] = useState(50);
  const [wholeAtlas, setWholeAtlas] = useState(true);
  const width = useDeferredValue(widthKm);
  const control = useControl();
  const sites = wholeAtlas ? ALL_ATLAS_SITES : shownSites;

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
      partners: sitePartners(activeSite, pool, deg),
    };
  }, [tab, sites, width, activeSite, deg]);
  const pairs = useMemo(
    () => (tab === 'pairs' ? pairsAtAngle(sites, deg, 33) : []),
    [tab, sites, deg]
  );

  // Lines read against the control only when it was run on the same sites and width.
  const run =
    control.run?.sites === sites && control.run.widthKm === width ? control.run : null;
  const readings = useMemo(
    () => new Map(run ? strongest.map((l) => [l, readLine(l, run)]) : []),
    [run, strongest]
  );

  const row = (l: AtlasLine, reading: LineReading | undefined, usedRun = run) => (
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
      onKeep={() =>
        onInvestigate(lineFinding(l, usedRun?.widthKm ?? width, reading, usedRun))
      }
      reading={reading}
      atlases={usedRun?.atlases}
    />
  );

  const angleControls = (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {ANGLES.map((a) => (
          <button
            key={a}
            onClick={() => onAngleChange(a, within)}
            aria-pressed={deg === a}
            className={`px-2 py-1 rounded-md tabular-nums transition-colors cursor-pointer ${
              deg === a
                ? 'bg-[#d4a359] text-[#090d14] font-semibold'
                : 'bg-white/[0.05] text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {a}°
          </button>
        ))}
        <AngleField deg={deg} onChange={(d) => onAngleChange(d, within)} />
      </div>
      {tab === 'control' && (
        <div className="flex items-center gap-1">
          <span className="mr-1 text-slate-400">Give or take</span>
          {TOLERANCES.map((t) => (
            <button
              key={t}
              onClick={() => onAngleChange(deg, t)}
              aria-pressed={within === t}
              className={`px-2 py-1 rounded-md tabular-nums transition-colors cursor-pointer ${
                within === t
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {t}°
            </button>
          ))}
        </div>
      )}
    </div>
  );
  const tabs: Array<{ id: LodestoneTab; label: string }> = [
    { id: 'strongest', label: 'Strongest' },
    { id: 'site', label: 'This site' },
    { id: 'pairs', label: `${deg}° apart` },
    { id: 'control', label: 'Control' },
  ];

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
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => onTabChange(t.id)}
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
        {tab === 'pairs' ? (
          angleControls
        ) : (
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
            <ul className="divide-y divide-white/6">
              {strongest.map((l) => row(l, readings.get(l)))}
            </ul>
          ) : (
            <p className="p-4 text-xs text-slate-400">
              No line passes through three or more places. Widen the line, or search all
              sites.
            </p>
          ))}

        {tab === 'site' &&
          (siteView && activeSite ? (
            <>
              <h3 className="px-4 pt-3 pb-1 text-xs text-slate-400">
                Lines through {activeSite.shortName}
              </h3>
              <ul className="divide-y divide-white/6">
                {siteView.lines.map((l) => row(l, undefined, null))}
              </ul>
              <h3 className="px-4 pt-4 pb-1 text-xs text-slate-400">
                Nearest site at each angle from here
              </h3>
              <ul className="pb-3">
                {siteView.partners.map((p) => (
                  <li key={p.label}>
                    <button
                      onClick={() =>
                        onShowLine(lineThrough(activeSite, p.site, sites, width))
                      }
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
              Choose a site on the globe to see its solstice sunrise lines, the strongest
              lines through it, and what lies at {deg}°, 90° and the far side of the
              Earth.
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
                {line?.id === `${p.a.id}|${p.b.id}` && (
                  <div className="px-4 pb-3 bg-white/[0.06]">
                    <KeepButton onClick={() => onInvestigate(pairFinding(p, deg))} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}

        {tab === 'control' && (
          <ControlTab
            control={control}
            sites={sites}
            widthKm={width}
            deg={deg}
            within={within}
            onDegChange={(d) => onAngleChange(d, within)}
            angleControls={angleControls}
            renderLine={(l, reading) => row(l, reading, control.run)}
            onKeepAngle={(reading, used) =>
              onInvestigate(angleFinding(reading, within, used))
            }
          />
        )}
      </div>

      <div className="flex items-baseline justify-between gap-3 px-4 py-2 border-t border-white/10 text-[11px] text-slate-500">
        <p>
          {tab === 'pairs'
            ? 'Angles are measured from the centre of the Earth.'
            : `Sites within ${SAME_PLACE_KM} km of each other count as one place.`}
        </p>
        <button
          onClick={onOpenInvestigations}
          className="shrink-0 text-[#e8b959] hover:text-white cursor-pointer"
        >
          Investigations{investigations > 0 && ` (${investigations})`}
        </button>
      </div>
    </section>
  );
};
