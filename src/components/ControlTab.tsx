import React, { useEffect, useMemo, useRef } from 'react';
import { AtlasSite } from '../types/atlas';
import { AtlasLine } from '../utils/alignments';
import {
  AngleReading,
  ControlRun,
  LineReading,
  readAngle,
  readLine,
  scanAngles,
  standoutLines,
} from '../utils/control';
import { useControl } from '../hooks/useControl';
import { AngleChart, BusiestChart } from './ControlCharts';
import { KeepButton, countOf } from './LineRow';

const COUNTS = [1000, 2500, 5000, 10000];

interface ControlTabProps {
  control: ReturnType<typeof useControl>;
  sites: AtlasSite[];
  widthKm: number;
  deg: number;
  within: number;
  onDegChange: (deg: number) => void;
  angleControls: React.ReactNode;
  renderLine: (line: AtlasLine, reading: LineReading) => React.ReactNode;
  onKeepAngle: (reading: AngleReading, run: ControlRun) => void;
}

const Heading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h3 className="font-display text-lg font-semibold leading-tight text-[#f7f2e8]">
    {children}
  </h3>
);

export const ControlTab: React.FC<ControlTabProps> = ({
  control,
  sites,
  widthKm,
  deg,
  within,
  onDegChange,
  angleControls,
  renderLine,
  onKeepAngle,
}) => {
  const { run, progress, failed, start, stop, settings, setSettings } = control;
  const { atlases, moveKm, seed } = settings;
  const stale =
    run !== null &&
    (run.widthKm !== widthKm ||
      run.sites !== sites ||
      run.atlases !== atlases ||
      run.moveKm !== moveKm ||
      run.seed !== seed);

  // A finished run brings its results into view; opening the tab later does not move anything.
  const results = useRef<HTMLDivElement>(null);
  const seen = useRef(run);
  useEffect(() => {
    if (run === seen.current) return;
    seen.current = run;
    results.current?.scrollIntoView({ behavior: 'smooth' });
  }, [run]);

  const lines = useMemo(
    () =>
      run
        ? standoutLines(run).map((line) => ({ line, reading: readLine(line, run) }))
        : [],
    [run]
  );
  const scan = useMemo(() => (run ? scanAngles(run, within) : null), [run, within]);
  const angle = useMemo(
    () => (run ? readAngle(run, deg, within) : null),
    [run, deg, within]
  );

  const rare = run ? lines.filter((l) => l.reading.asGood * 20 <= run.atlases) : [];
  const rest = lines.filter((l) => !rare.includes(l)).slice(0, 5);
  const asMany = run ? run.most.filter((m) => m >= run.real.most).length : 0;

  return (
    <div className="pb-4 text-xs text-slate-300">
      <div className="px-4 py-3 space-y-3 border-b border-white/10">
        <p className="leading-relaxed text-slate-400">
          Shuffles the atlas and searches every copy the way it searches yours. Each place
          moves at random but stays on its own continent, or at sea. Parallel 33 sites
          stay between 32°N and 34°N. Crowded regions stay crowded, more loosely the
          farther places move.
        </p>
        <div className="flex items-center gap-3">
          <span id="control-count" className="w-[104px] shrink-0">
            Shuffled atlases
          </span>
          <div role="group" aria-labelledby="control-count" className="flex flex-1 gap-1">
            {COUNTS.map((n) => (
              <button
                key={n}
                onClick={() => setSettings({ atlases: n })}
                aria-pressed={atlases === n}
                className={`flex-1 py-1 rounded-md tabular-nums transition-colors cursor-pointer ${
                  atlases === n
                    ? 'bg-white/15 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {n.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-3">
          <span className="w-[104px] shrink-0 tabular-nums">Move by {moveKm} km</span>
          <input
            type="range"
            min={50}
            max={1000}
            step={50}
            value={moveKm}
            onChange={(e) => setSettings({ moveKm: Number(e.target.value) })}
            className="flex-1 min-w-0 accent-[#d4a359] cursor-pointer"
          />
        </label>
        <label
          className="flex items-center gap-3"
          title="The same seed gives the same shuffled atlases again"
        >
          <span className="w-[104px] shrink-0">Seed</span>
          <input
            type="number"
            value={seed}
            onChange={(e) =>
              setSettings({ seed: Math.trunc(Number(e.target.value)) || 0 })
            }
            className="w-24 px-2 py-1 rounded-md bg-white/[0.06] border border-white/12 text-[#f4efe4] tabular-nums"
          />
        </label>
        {progress ? (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between tabular-nums">
              <span role="status">
                {progress.done.toLocaleString()} of {progress.of.toLocaleString()} atlases
              </span>
              <button
                onClick={stop}
                className="text-[#e8b959] hover:text-white cursor-pointer"
              >
                Stop
              </button>
            </div>
            <div className="h-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#e8b959]"
                style={{ width: `${(progress.done / progress.of) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <button
            onClick={() => start(sites, widthKm)}
            disabled={sites.length < 3}
            className="w-full py-2 rounded-md bg-[#d4a359] text-[#090d14] font-semibold hover:bg-[#e5b86e] transition-colors cursor-pointer disabled:opacity-40"
          >
            Run the control
          </button>
        )}
        {failed && (
          <p role="alert" className="text-[#f0a58f]">
            The run stopped with an error. Reload the page and run it again.
          </p>
        )}
      </div>

      {run && scan && angle && (
        <>
          <p
            className={`px-4 py-2 border-b border-white/10 leading-relaxed ${
              stale ? 'text-[#f7dfa8]' : 'text-slate-400'
            }`}
          >
            Results for {run.sites.length} sites, lines within {run.widthKm} km,{' '}
            {run.atlases.toLocaleString()} shuffled atlases, moved by about {run.moveKm}{' '}
            km, seed {run.seed}.
            {stale && ' You have changed the settings since: run it again.'}
          </p>

          <div ref={results} className="px-4 pt-4 space-y-2">
            <Heading>The busiest line</Heading>
            <p className="leading-relaxed">
              Yours passes {run.real.most} places. {countOf(asMany, run.atlases)} have a
              line with as many.
            </p>
            <BusiestChart most={run.most} real={run.real.most} />
          </div>

          <div className="px-4 pt-5 pb-1 space-y-1">
            <Heading>Lines still unusual after geography</Heading>
            <p className="leading-relaxed text-slate-400">
              {rare.length
                ? 'At most 1 shuffled atlas in 20 has any line standing this far above what its direction usually passes.'
                : 'No line stands higher above its geography than 19 in 20 shuffled atlases manage somewhere.'}
            </p>
          </div>
          <ul className="divide-y divide-white/6">
            {rare.map((l) => renderLine(l.line, l.reading))}
          </ul>
          {rest.length > 0 && (
            <>
              <h4 className="px-4 pt-3 pb-1 text-slate-400">Next highest</h4>
              <ul className="divide-y divide-white/6">
                {rest.map((l) => renderLine(l.line, l.reading))}
              </ul>
            </>
          )}

          <div className="px-4 pt-5 space-y-3">
            <Heading>Angles between places</Heading>
            {angleControls}
            <p className="leading-relaxed">
              {angle.observed.toLocaleString()} pairs sit within {within}° of {angle.deg}
              °. The shuffled atlases average {angle.expected.toFixed(1)}, mostly{' '}
              {angle.low} to {angle.high}.{' '}
              {angle.observed >= angle.expected
                ? `${countOf(angle.asMany, run.atlases)} have as many.`
                : `${countOf(angle.asFew, run.atlases)} have as few.`}
            </p>
            <KeepButton onClick={() => onKeepAngle(angle, run)} />
            <AngleChart scan={scan} deg={deg} onPick={onDegChange} />
          </div>
          <h4 className="px-4 pt-4 pb-1 text-slate-400">
            Highest angles, and how many shuffled atlases get as high at any angle
          </h4>
          <ul>
            {scan.peaks.map((p) => (
              <li key={p.deg}>
                <button
                  onClick={() => onDegChange(p.deg)}
                  className={`w-full px-4 py-1.5 flex items-baseline justify-between gap-3 text-left cursor-pointer hover:bg-white/[0.04] ${
                    p.deg === deg ? 'bg-white/[0.06]' : ''
                  }`}
                >
                  <span className="text-[13px] text-[#f4efe4] tabular-nums">
                    {p.deg}°
                  </span>
                  <span className="text-slate-400 tabular-nums">
                    {p.anywhere.toLocaleString()} of {run.atlases.toLocaleString()}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};
