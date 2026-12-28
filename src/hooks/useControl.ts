import { useSyncExternalStore } from 'react';
import { AtlasSite } from '../types/atlas';
import { BINS, ControlRun, ControlSettings, makeAtlas } from '../utils/control';
import type {
  BatchMessage,
  DoneMessage,
  ReadyMessage,
  SetupMessage,
} from '../workers/control.worker';

const BATCH = 10;

/** Shares the shuffled atlases out over the processor and gathers what each one found. */
function startRun(
  sites: AtlasSite[],
  settings: ControlSettings,
  onProgress: (done: number) => void,
  onDone: (run: ControlRun) => void,
  onFail: () => void
): () => void {
  const { atlases, widthKm, moveKm, seed } = settings;
  const { atlas, order } = makeAtlas(sites);
  const size = Math.max(1, Math.min(12, (navigator.hardwareConcurrency || 4) - 2));
  const most = new Uint16Array(atlases);
  const peaks = new Float32Array(atlases);
  const bins = new Uint8Array(atlases * BINS);
  let ready: ReadyMessage | null = null;
  let next = 0;
  let done = 0;

  const workers: Worker[] = [];
  const stop = () => workers.forEach((w) => w.terminate());

  const feed = (w: Worker) => {
    if (next >= atlases) return;
    const count = Math.min(BATCH, atlases - next);
    w.postMessage({ type: 'batch', from: next, count } satisfies BatchMessage);
    next += count;
  };

  const add = () => {
    const w = new Worker(new URL('../workers/control.worker.ts', import.meta.url), {
      type: 'module',
    });
    workers.push(w);
    w.onerror = () => {
      stop();
      onFail();
    };
    w.onmessage = (e: MessageEvent<ReadyMessage | DoneMessage>) => {
      const msg = e.data;
      if (msg.type === 'ready') {
        ready = msg;
        while (workers.length < size) add();
        workers.forEach(feed);
        return;
      }
      most.set(msg.most, msg.from);
      peaks.set(msg.peaks, msg.from);
      bins.set(msg.bins, msg.from * BINS);
      done += msg.most.length;
      onProgress(done);
      if (done < atlases) {
        feed(w);
        return;
      }
      stop();
      onDone({
        ...settings,
        sites,
        grid: ready!.grid,
        real: ready!.real,
        most,
        peaks,
        bins,
        standouts: ready!.standouts.map(([i, j]) => [order[i].id, order[j].id]),
      });
    };
    w.postMessage({
      type: 'setup',
      atlas,
      widthKm,
      moveKm,
      seed,
      grid: ready?.grid,
    } satisfies SetupMessage);
  };
  add();
  return stop;
}

interface ControlState {
  settings: Pick<ControlSettings, 'atlases' | 'moveKm' | 'seed'>;
  run: ControlRun | null;
  progress: { done: number; of: number } | null;
  failed: boolean;
}

/** Kept outside the panel: closing Lodestone neither stops a run nor loses its results. */
let state: ControlState = {
  settings: { atlases: 2500, moveKm: 200, seed: 33 },
  run: null,
  progress: null,
  failed: false,
};
const listeners = new Set<() => void>();
const update = (part: Partial<ControlState>) => {
  state = { ...state, ...part };
  listeners.forEach((l) => l());
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
let stopWorkers = () => {};

function stop() {
  stopWorkers();
  update({ progress: null });
}

function start(sites: AtlasSite[], widthKm: number) {
  stop();
  const settings = { ...state.settings, widthKm };
  update({ failed: false, progress: { done: 0, of: settings.atlases } });
  stopWorkers = startRun(
    sites,
    settings,
    (done) => update({ progress: { done, of: settings.atlases } }),
    (run) => update({ run, progress: null }),
    () => update({ failed: true, progress: null })
  );
}

const setSettings = (part: Partial<ControlState['settings']>) =>
  update({ settings: { ...state.settings, ...part } });

export function useControl() {
  return { ...useSyncExternalStore(subscribe, () => state), start, stop, setSettings };
}
