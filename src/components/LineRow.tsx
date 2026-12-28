import React from 'react';
import { FolderPlus, Play, Square } from 'lucide-react';
import { CIRCUITS } from '../data/circuitsRegistry';
import { AtlasSite, CATEGORY_META } from '../types/atlas';
import { AtlasLine } from '../utils/alignments';
import { LineReading } from '../utils/control';

/** "3 of 2,000 shuffled atlases", or "None of the 2,000 shuffled atlases". */
export const countOf = (n: number, of: number) =>
  `${n === 0 ? 'None of the' : `${n.toLocaleString()} of`} ${of.toLocaleString()} shuffled atlases`;

export const KeepButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    onClick={onClick}
    className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#d4a359]/40 text-xs text-[#f7dfa8] hover:bg-[#d4a359]/15 transition-colors cursor-pointer"
  >
    <FolderPlus className="w-3.5 h-3.5" />
    Investigate this
  </button>
);

export const LineRow: React.FC<{
  line: AtlasLine;
  open: boolean;
  playing: boolean;
  hitIndex: number | null;
  onShow: () => void;
  onPlay: () => void;
  onStop: () => void;
  onSelectSite: (site: AtlasSite) => void;
  onKeep: () => void;
  /** How this line compares with the shuffled atlases, once a control has been run. */
  reading?: LineReading;
  atlases?: number;
}> = ({
  line,
  open,
  playing,
  hitIndex,
  onShow,
  onPlay,
  onStop,
  onSelectSite,
  onKeep,
  reading,
  atlases,
}) => (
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
          {reading && (
            <span className="block mt-0.5 text-[11px] text-slate-400">
              {Math.round(reading.usual * 10) / 10} is usual here,{' '}
              {reading.asGood.toLocaleString()} of {atlases!.toLocaleString()} do as well
            </span>
          )}
        </span>
      </button>
      <button
        onClick={playing ? onStop : onPlay}
        aria-label={playing ? 'Stop' : `Play ${line.title}`}
        title={playing ? 'Stop' : 'Hear this line'}
        className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
          playing ? 'bg-[#d4a359] text-[#090d14]' : 'text-[#e8b959] hover:bg-[#d4a359]/20'
        }`}
      >
        {playing ? <Square className="w-3 h-3" /> : <Play className="w-3.5 h-3.5" />}
      </button>
    </div>
    {open && (
      <div className="pb-3 pl-[52px] pr-4">
        <ol>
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
        <KeepButton onClick={onKeep} />
      </div>
    )}
  </li>
);
