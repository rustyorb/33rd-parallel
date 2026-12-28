/** How loud a stretch of sound is, 0 to 1. */
export function loudness(samples: Float32Array): number {
  if (samples.length === 0) return 0;
  let sum = 0;
  for (const s of samples) sum += s * s;
  return Math.min(1, Math.sqrt(sum / samples.length) * 3.5);
}

function fromPcm16(base64: string): Float32Array<ArrayBuffer> {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const view = new DataView(bytes.buffer);
  const samples = new Float32Array(bytes.length >> 1);
  for (let i = 0; i < samples.length; i++) samples[i] = view.getInt16(i * 2, true) / 32768;
  return samples;
}

/** Plays the 24 kHz pieces a live voice arrives in, end to end. */
export class PcmPlayer {
  private ctx = new AudioContext({ sampleRate: 24000 });
  private gain = this.ctx.createGain();
  private playing = new Set<AudioBufferSourceNode>();
  private nextStart = 0;

  constructor(
    volume: number,
    private onLevel: (level: number) => void,
    private onPlaying: (playing: boolean) => void
  ) {
    this.gain.gain.value = volume;
    this.gain.connect(this.ctx.destination);
  }

  get busy(): boolean {
    return this.playing.size > 0;
  }

  setVolume(volume: number): void {
    this.gain.gain.value = volume;
  }

  play(base64: string): void {
    const samples = fromPcm16(base64);
    if (samples.length === 0) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.onLevel(loudness(samples));

    const buffer = this.ctx.createBuffer(1, samples.length, 24000);
    buffer.copyToChannel(samples, 0);
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.gain);
    const at = Math.max(this.ctx.currentTime + 0.015, this.nextStart);
    source.start(at);
    this.nextStart = at + buffer.duration;

    this.playing.add(source);
    this.onPlaying(true);
    source.onended = () => {
      if (!this.playing.delete(source) || this.busy) return;
      this.onLevel(0);
      this.onPlaying(false);
    };
  }

  stop(): void {
    const sources = [...this.playing];
    this.playing.clear();
    for (const source of sources) source.stop();
    this.nextStart = 0;
    this.onLevel(0);
    this.onPlaying(false);
  }

  close(): void {
    this.stop();
    this.ctx.close().catch(() => {});
  }
}
