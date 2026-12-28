import React, { useMemo } from 'react';
import { AtlasSite } from '../types/atlas';
import { BAND_CENTER_LAT, lngToStripPercent } from '../utils/geoMath';
import { dawnDusk, minutesToSunrise } from '../utils/sun';

const DAY = 86_400_000;

/** The night half of the longitude strip at 33°N, with dawn and dusk marked. */
export const NightBand: React.FC<{ date: Date }> = ({ date }) => {
  const d = dawnDusk(BAND_CENTER_LAT, date)!;
  const dawn = lngToStripPercent(d.dawnLng);
  const dusk = lngToStripPercent(d.duskLng);
  // Night runs east from dusk to dawn, and may wrap past 180°.
  const spans = dusk < dawn ? [[dusk, dawn]] : [[0, dawn], [dusk, 100]];
  return (
    <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none">
      {spans.map(([a, b]) => (
        <div
          key={a}
          className="absolute inset-y-0 bg-[#03050a]/70"
          style={{ left: `${a}%`, width: `${b - a}%` }}
        />
      ))}
      <div
        className="absolute inset-y-0 w-8 -translate-x-1/2"
        style={{
          left: `${dawn}%`,
          background: 'linear-gradient(90deg, transparent, #f0a24a99, transparent)',
        }}
      />
      <div
        className="absolute inset-y-0 w-8 -translate-x-1/2"
        style={{
          left: `${dusk}%`,
          background: 'linear-gradient(90deg, transparent, #b0503f80, transparent)',
        }}
      />
    </div>
  );
};

interface SunClockProps {
  date: Date;
  live: boolean;
  open: boolean;
  sites: AtlasSite[];
  onChange: (date: Date | null) => void;
  onSelectSite: (site: AtlasSite) => void;
}

export const SunClock: React.FC<SunClockProps> = ({
  date,
  live,
  open,
  sites,
  onChange,
  onSelectSite,
}) => {
  const next = useMemo(() => {
    let best: { site: AtlasSite; min: number } | null = null;
    for (const site of sites) {
      const min = minutesToSunrise(site.lat, site.lng, date);
      if (min !== null && (!best || min < best.min)) best = { site, min };
    }
    return best;
  }, [sites, date]);

  const yearStart = Date.UTC(date.getUTCFullYear(), 0, 1);
  const dayOfYear = Math.floor((date.getTime() - yearStart) / DAY);
  const minuteOfDay = date.getUTCHours() * 60 + date.getUTCMinutes();
  const set = (day: number, minute: number) =>
    onChange(new Date(yearStart + day * DAY + minute * 60_000));
  const jump = (month: number, day: number) =>
    set((Date.UTC(date.getUTCFullYear(), month, day) - yearStart) / DAY, minuteOfDay);

  const wait = next && Math.round(next.min);

  return (
    <div className="mt-2 pt-2 border-t border-white/8 text-xs text-slate-400">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        {next && (
          <p>
            Next sunrise{live ? '' : ' at this time'}:{' '}
            <button
              onClick={() => onSelectSite(next.site)}
              className="text-[#f0b765] hover:underline cursor-pointer"
            >
              {next.site.shortName}
            </button>
            {wait === 0 ? ', now' : wait === 1 ? ', in 1 minute' : `, in ${wait} minutes`}
          </p>
        )}
        <p className="tabular-nums">
          {date.toLocaleString(undefined, {
            timeZone: 'UTC',
            day: 'numeric',
            month: 'long',
            hour: '2-digit',
            minute: '2-digit',
          })}{' '}
          UTC
          {!live && (
            <button
              onClick={() => onChange(null)}
              className="ml-3 text-[#e8b959] hover:underline cursor-pointer"
            >
              Back to now
            </button>
          )}
        </p>
      </div>
      {open && (
        <div className="mt-2.5 grid sm:grid-cols-[1fr_1fr_auto] items-center gap-x-5 gap-y-2">
          <label className="flex items-center gap-2.5">
            Hour
            <input
              type="range"
              min={0}
              max={1439}
              step={5}
              value={minuteOfDay}
              onChange={(e) => set(dayOfYear, Number(e.target.value))}
              className="flex-1 min-w-0 accent-[#d4a359] cursor-pointer"
            />
          </label>
          <label className="flex items-center gap-2.5">
            Day
            <input
              type="range"
              min={0}
              max={364}
              value={dayOfYear}
              onChange={(e) => set(Number(e.target.value), minuteOfDay)}
              className="flex-1 min-w-0 accent-[#d4a359] cursor-pointer"
            />
          </label>
          <div className="flex gap-3 whitespace-nowrap">
            <button onClick={() => jump(5, 21)} className="hover:text-white cursor-pointer">
              June solstice
            </button>
            <button onClick={() => jump(11, 21)} className="hover:text-white cursor-pointer">
              December solstice
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
