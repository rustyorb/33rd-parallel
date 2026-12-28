import { useCallback, useEffect, useRef, useState } from 'react';
import { PcmPlayer } from '../utils/pcmPlayer';
import { VoiceSettings, VoiceStart } from './useVoiceSettings';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

interface Outcome {
  onDone: () => void;
  onFail: (problem: string) => void;
}
interface Reading {
  stop: () => void;
  setVolume: (volume: number) => void;
}

function pickVoice(chosen: string): SpeechSynthesisVoice | null {
  const all = synth?.getVoices() ?? [];
  const english = all.filter((v) => v.lang.startsWith('en'));
  return (
    all.find((v) => v.voiceURI === chosen) ??
    english.find((v) => /natural|online/i.test(v.name)) ??
    english.find((v) => v.name.startsWith('Google')) ??
    english[0] ??
    null
  );
}

/** This computer's own voices: free, and they need no key. */
function readWithComputer(text: string, voice: VoiceSettings, out: Outcome): Reading {
  if (!synth) {
    out.onFail('This browser has no voices of its own.');
    return { stop: () => {}, setVolume: () => {} };
  }
  let stopped = false;
  let volume = voice.volume;
  // Chrome cuts off long passages, so read it a sentence at a time.
  const parts = text.match(/[^.!?]+[.!?]*["”’]*\s*/g) ?? [text];
  const speaker = pickVoice(voice.computerVoice);
  const next = (i: number) => {
    if (stopped) return;
    if (i >= parts.length) {
      out.onDone();
      return;
    }
    const u = new SpeechSynthesisUtterance(parts[i]);
    if (speaker) u.voice = speaker;
    u.rate = voice.computerSpeed;
    u.volume = volume;
    u.onend = () => next(i + 1);
    u.onerror = () => {
      if (!stopped) out.onFail('This computer’s voice stopped.');
    };
    synth.speak(u);
  };
  next(0);
  return {
    stop: () => {
      stopped = true;
      synth.cancel();
    },
    // Heard from the next sentence on.
    setVolume: (v) => {
      volume = v;
    },
  };
}

/** The guide's voice, reading word for word instead of talking with you. */
function readWithGuide(
  text: string,
  start: VoiceStart,
  volume: number,
  out: Outcome
): Reading {
  let over = false;
  let allSent = false;
  const finish = (report?: () => void) => {
    if (over) return;
    over = true;
    ws.close();
    player.close();
    report?.();
  };
  const player = new PcmPlayer(
    volume,
    () => {},
    (playing) => {
      if (!playing && allSent) finish(out.onDone);
    }
  );
  const ws = new WebSocket(
    `${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}/api/live`
  );
  ws.onopen = () => ws.send(JSON.stringify({ type: 'start', ...start, read: text }));
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (over) return;
    if (msg.type === 'audio') player.play(msg.data);
    else if (msg.type === 'turn_complete') {
      allSent = true;
      if (!player.busy) finish(out.onDone);
    } else if (msg.type === 'error') finish(() => out.onFail(msg.message));
  };
  ws.onclose = () => {
    if (!allSent) finish(() => out.onFail('The voice stopped before the end.'));
  };
  return { stop: () => finish(), setVolume: (v) => player.setVolume(v) };
}

/** Reads text aloud with the voice chosen in Settings. */
export function useNarrator(voice: VoiceSettings, start: VoiceStart) {
  const [speaking, setSpeaking] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const reading = useRef<Reading | null>(null);
  const chosen = useRef({ voice, start });
  chosen.current = { voice, start };

  const stop = useCallback(() => {
    reading.current?.stop();
    reading.current = null;
    setSpeaking(false);
    setProblem(null);
  }, []);

  const speak = useCallback(
    (
      text: string,
      onDone?: () => void,
      onFail?: () => void,
      readWith = chosen.current.voice.readWith
    ) => {
      stop();
      const { voice, start } = chosen.current;
      const plain = text.replace(/[*`]/g, '');
      const out = {
        onDone: () => {
          setSpeaking(false);
          onDone?.();
        },
        onFail: (why: string) => {
          setSpeaking(false);
          setProblem(why);
          onFail?.();
        },
      };
      setSpeaking(true);
      reading.current =
        readWith === 'guide'
          ? readWithGuide(plain, start, voice.volume, out)
          : readWithComputer(plain, voice, out);
    },
    [stop]
  );

  useEffect(() => reading.current?.setVolume(voice.volume), [voice.volume]);
  useEffect(() => stop, [stop]);

  return {
    supported: Boolean(synth) || voice.readWith === 'guide',
    speaking,
    problem,
    speak,
    stop,
  };
}
