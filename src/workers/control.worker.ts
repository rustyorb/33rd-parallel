import {
  BINS,
  ControlAtlas,
  LineScan,
  atlasRandom,
  distinctCircles,
  expectedPlaces,
  pairBins,
  scanLines,
  shuffle,
} from '../utils/control';

export interface SetupMessage {
  type: 'setup';
  atlas: ControlAtlas;
  widthKm: number;
  moveKm: number;
  seed: number;
  /** Missing for the first worker, which works it out and sends it back. */
  grid?: Float32Array;
}

export interface BatchMessage {
  type: 'batch';
  from: number;
  count: number;
}

export interface ReadyMessage {
  type: 'ready';
  grid: Float32Array;
  real: LineScan & { bins: Uint8Array };
  /** The most surprising lines, as pairs of site positions, best first. */
  standouts: Array<[number, number]>;
}

export interface DoneMessage {
  type: 'done';
  from: number;
  most: Uint16Array;
  peaks: Float32Array;
  bins: Uint8Array;
}

/** Lines handed back for the list. */
const STANDOUTS = 24;

let job: (SetupMessage & { grid: Float32Array }) | null = null;

self.onmessage = (e: MessageEvent<SetupMessage | BatchMessage>) => {
  const msg = e.data;
  if (msg.type === 'setup') {
    const { atlas, widthKm, moveKm, seed } = msg;
    if (msg.grid) {
      job = { ...msg, grid: msg.grid };
      return;
    }
    const grid = expectedPlaces(atlas, moveKm, widthKm, seed);
    job = { ...msg, grid };
    const circles: Array<[number, number, number]> = [];
    const real = scanLines(atlas, widthKm, grid, (i, j, _count, score) =>
      circles.push([score, i, j])
    );
    circles.sort((a, b) => b[0] - a[0]);
    self.postMessage({
      type: 'ready',
      grid,
      real: { ...real, bins: pairBins(atlas) },
      standouts: distinctCircles(
        atlas,
        widthKm,
        circles.map(([, i, j]) => [i, j]),
        STANDOUTS
      ),
    } satisfies ReadyMessage);
    return;
  }

  if (!job) return;
  const { atlas, widthKm, moveKm, seed, grid } = job;
  const most = new Uint16Array(msg.count);
  const peaks = new Float32Array(msg.count);
  const bins = new Uint8Array(msg.count * BINS);
  for (let k = 0; k < msg.count; k++) {
    const copy = shuffle(atlas, moveKm, atlasRandom(seed, msg.from + k));
    const scan = scanLines(copy, widthKm, grid);
    most[k] = scan.most;
    peaks[k] = scan.peak;
    bins.set(pairBins(copy), k * BINS);
  }
  self.postMessage(
    { type: 'done', from: msg.from, most, peaks, bins } satisfies DoneMessage,
    { transfer: [most.buffer, peaks.buffer, bins.buffer] }
  );
};
