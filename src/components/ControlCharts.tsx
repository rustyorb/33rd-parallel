import React, { useMemo, useState } from 'react';
import { AngleScan } from '../utils/control';

const W = 316;
const GOLD = '#e8b959';
const GREY = '#64748b';

/** How many shuffled atlases had a busiest line of each size, with the real atlas marked. */
export const BusiestChart: React.FC<{ most: Uint16Array; real: number }> = ({
  most,
  real,
}) => {
  const [hover, setHover] = useState<number | null>(null);
  const { from, bars, top } = useMemo(() => {
    let low = real;
    let high = real;
    for (const m of most) {
      low = Math.min(low, m);
      high = Math.max(high, m);
    }
    const counts = new Array<number>(high - low + 1).fill(0);
    for (const m of most) counts[m - low]++;
    return { from: low, bars: counts, top: Math.max(...counts) };
  }, [most, real]);

  const H = 64;
  const slot = W / bars.length;
  const shown = hover ?? real;
  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H + 30}`}
        className="w-full"
        role="img"
        aria-label={`Busiest line per shuffled atlas, from ${from} to ${from + bars.length - 1} places. The real atlas has ${real}.`}
        onMouseLeave={() => setHover(null)}
      >
        {bars.map((n, i) => {
          const h = n ? Math.max(2, (n / top) * H) : 0;
          const wide = Math.min(24, slot - 2);
          return (
            <g key={i} onMouseEnter={() => setHover(from + i)}>
              <rect x={i * slot} y={0} width={slot} height={H + 14} fill="transparent" />
              <rect
                x={i * slot + (slot - wide) / 2}
                y={16 + H - h}
                width={wide}
                height={h}
                rx={Math.min(3, h / 2)}
                fill={GREY}
                opacity={hover === from + i ? 1 : 0.7}
              />
            </g>
          );
        })}
        <line
          x1={(real - from + 0.5) * slot}
          x2={(real - from + 0.5) * slot}
          y1={12}
          y2={16 + H}
          stroke={GOLD}
          strokeWidth={2}
          pointerEvents="none"
        />
        <text
          x={Math.min(W - 34, Math.max(34, (real - from + 0.5) * slot))}
          y={8}
          textAnchor="middle"
          fontSize={10}
          fill="#f4efe4"
        >
          Your atlas: {real}
        </text>
        <line x1={0} x2={W} y1={16.5 + H} y2={16.5 + H} stroke="#ffffff22" />
        <text x={0} y={H + 28} fontSize={10} fill="#94a3b8">
          {from} places
        </text>
        <text x={W} y={H + 28} fontSize={10} fill="#94a3b8" textAnchor="end">
          {from + bars.length - 1}
        </text>
      </svg>
      <figcaption className="text-[11px] text-slate-400 tabular-nums">
        Busiest line of {shown} places: {(bars[shown - from] ?? 0).toLocaleString()}{' '}
        shuffled atlases
      </figcaption>
    </figure>
  );
};

/** Every angle from 1° to 179°: how far your pairs stand above the shuffled atlases. */
export const AngleChart: React.FC<{
  scan: AngleScan;
  deg: number;
  onPick: (deg: number) => void;
}> = ({ scan, deg, onPick }) => {
  const [hover, setHover] = useState<number | null>(null);
  const H = 96;
  const TOP = 14;
  const { degs, height, ceiling } = scan;
  const last = degs.length - 1;
  const { path, y, x } = useMemo(() => {
    let high = ceiling;
    let low = -ceiling;
    for (const h of height) {
      high = Math.max(high, h);
      low = Math.min(low, h);
    }
    const toY = (v: number) => TOP + ((high - v) / (high - low)) * H;
    const toX = (d: number) => (d / 180) * W;
    let d = '';
    for (let i = 0; i < height.length; i++) {
      d += `${i ? 'L' : 'M'}${toX(degs[i]).toFixed(1)} ${toY(height[i]).toFixed(1)}`;
    }
    return { path: d, y: toY, x: toX };
  }, [height, degs, ceiling]);

  const at = (e: React.MouseEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const d = ((e.clientX - box.left) / box.width) * 180;
    return Math.max(0, Math.min(last, Math.round((d - degs[0]) / (degs[1] - degs[0]))));
  };
  const value = (i: number) => {
    const h = height[i];
    return Math.abs(h) < 0.05
      ? 'as usual'
      : `${Math.abs(h).toFixed(1)} ${h > 0 ? 'above' : 'below'}`;
  };
  const chosen = Math.max(
    0,
    Math.min(last, Math.round((deg - degs[0]) / (degs[1] - degs[0])))
  );

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H + TOP + 16}`}
        className="w-full cursor-crosshair"
        role="img"
        aria-label="Pairs at every angle compared with the shuffled atlases"
        onMouseMove={(e) => setHover(at(e))}
        onMouseLeave={() => setHover(null)}
        onClick={(e) => onPick(Math.round(degs[at(e)] * 10) / 10)}
      >
        <line x1={0} x2={W} y1={y(0)} y2={y(0)} stroke="#ffffff33" />
        <line
          x1={0}
          x2={W}
          y1={y(ceiling)}
          y2={y(ceiling)}
          stroke={GREY}
          strokeDasharray="3 3"
        />
        <text x={W} y={y(ceiling) - 4} textAnchor="end" fontSize={9.5} fill="#94a3b8">
          1 shuffled atlas in 20 gets this high
        </text>
        <path d={path} fill="none" stroke={GOLD} strokeWidth={1} strokeLinejoin="round" />
        <line
          x1={x(deg)}
          x2={x(deg)}
          y1={TOP}
          y2={TOP + H}
          stroke="#f4efe4"
          opacity={0.7}
        />
        {hover !== null && (
          <>
            <line
              x1={x(degs[hover])}
              x2={x(degs[hover])}
              y1={TOP}
              y2={TOP + H}
              stroke="#ffffff55"
            />
            <circle
              cx={x(degs[hover])}
              cy={y(height[hover])}
              r={3.5}
              fill={GOLD}
              stroke="#090d16"
              strokeWidth={2}
            />
          </>
        )}
        {[0, 45, 90, 135, 180].map((d) => (
          <text
            key={d}
            x={x(d)}
            y={H + TOP + 13}
            fontSize={10}
            fill="#94a3b8"
            textAnchor={d === 0 ? 'start' : d === 180 ? 'end' : 'middle'}
          >
            {d}°
          </text>
        ))}
      </svg>
      <figcaption className="text-[11px] text-slate-400 tabular-nums">
        {degs[hover ?? chosen].toFixed(1)}°: {value(hover ?? chosen)}
        <span className="text-slate-500">
          {' '}
          (in standard deviations). Click to choose an angle.
        </span>
      </figcaption>
    </figure>
  );
};
