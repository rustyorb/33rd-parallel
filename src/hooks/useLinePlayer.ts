import { useCallback, useEffect, useRef, useState } from 'react';
import { AtlasLine } from '../utils/alignments';

/** Every note is a whole multiple of 33 Hz, so any two of them belong to one harmonic series. */
const ROOT_HZ = 33;
const HARMONICS = [6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 18, 20, 22, 24];

function noteFor(lat: number): number {
  const t = (Math.max(-45, Math.min(65, lat)) + 45) / 110;
  return ROOT_HZ * HARMONICS[Math.round(t * (HARMONICS.length - 1))];
}

/** When the pulse reaches each place: steady travel plus a beat per place, so clusters stay audible. */
function schedule(line: AtlasLine): number[] {
  // The first note waits for the camera to arrive.
  const times = [2.4];
  for (let i = 1; i < line.hits.length; i++) {
    const gap = line.hits[i].alongDeg - line.hits[i - 1].alongDeg;
    times.push(times[i - 1] + 0.3 + gap * 0.055);
  }
  return times;
}

function strike(ctx: AudioContext, out: AudioNode, hz: number, pan: number) {
  const now = ctx.currentTime;
  const panner = ctx.createStereoPanner();
  panner.pan.value = pan;
  panner.connect(out);
  // A bell: the note, its octave, and a quick bright partial that dies first.
  for (const [ratio, level, decay] of [
    [1, 0.22, 2.6],
    [2, 0.07, 1.4],
    [5, 0.025, 0.35],
  ]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = hz * ratio;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain).connect(panner);
    osc.start(now);
    osc.stop(now + decay);
  }
}

export function useLinePlayer() {
  const headRef = useRef<number | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [hitIndex, setHitIndex] = useState<number | null>(null);
  const run = useRef<{ ctx: AudioContext; raf: number } | null>(null);

  const stop = useCallback(() => {
    const r = run.current;
    run.current = null;
    if (r) {
      cancelAnimationFrame(r.raf);
      void r.ctx.close();
    }
    headRef.current = null;
    setPlayingId(null);
    setHitIndex(null);
  }, []);

  const play = useCallback(
    (line: AtlasLine) => {
      stop();
      if (!line.hits.length) return;
      const ctx = new AudioContext();
      const master = ctx.createGain();
      master.gain.value = 0.8;
      master.connect(ctx.destination);

      const times = schedule(line);
      const end = times[times.length - 1] + 2.6;
      const drone = ctx.createGain();
      drone.gain.setValueAtTime(0, 0);
      drone.gain.linearRampToValueAtTime(0.07, 1.2);
      drone.gain.setValueAtTime(0.07, end - 1.6);
      drone.gain.linearRampToValueAtTime(0, end);
      drone.connect(master);
      for (const harmonic of [2, 3, 4]) {
        const osc = ctx.createOscillator();
        osc.frequency.value = ROOT_HZ * harmonic;
        osc.connect(drone);
        osc.start();
        osc.stop(end);
      }

      const state = { ctx, raf: 0 };
      run.current = state;
      setPlayingId(line.id);
      const startedAt = performance.now();
      let next = 0;

      const step = () => {
        if (run.current !== state) return;
        const t = (performance.now() - startedAt) / 1000;
        while (next < times.length && t >= times[next]) {
          const { site } = line.hits[next];
          strike(ctx, master, noteFor(site.lat), Math.sin((site.lng * Math.PI) / 180) * 0.7);
          setHitIndex(next);
          next++;
        }
        if (t > end) return stop();
        const i = Math.max(0, next - 1);
        const a = line.hits[i].alongDeg;
        const b = line.hits[Math.min(i + 1, line.hits.length - 1)].alongDeg;
        const span = (times[i + 1] ?? end) - times[i];
        headRef.current = a + (b - a) * Math.max(0, Math.min(1, (t - times[i]) / span));
        state.raf = requestAnimationFrame(step);
      };
      state.raf = requestAnimationFrame(step);
    },
    [stop]
  );

  useEffect(() => stop, [stop]);

  return { headRef, playingId, hitIndex, play, stop };
}
