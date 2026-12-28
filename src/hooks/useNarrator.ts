import { useCallback, useEffect, useRef, useState } from 'react';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  const english = (synth?.getVoices() ?? []).filter((v) => v.lang.startsWith('en'));
  return (
    english.find((v) => /natural|online/i.test(v.name)) ??
    english.find((v) => v.name.startsWith('Google')) ??
    english[0] ??
    null
  );
}

/** Reads text aloud with the browser's own voices, so it works without any key. */
export function useNarrator() {
  const [speaking, setSpeaking] = useState(false);
  const run = useRef(0);

  const stop = useCallback(() => {
    run.current++;
    synth?.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string, onDone?: () => void, onFail?: () => void) => {
      stop();
      if (!synth) return;
      const id = run.current;
      // Chrome cuts off long passages, so read it a sentence at a time.
      const parts = text.replace(/[*`]/g, '').match(/[^.!?]+[.!?]*["”’]*\s*/g) ?? [text];
      const voice = pickVoice();
      setSpeaking(true);
      const next = (i: number) => {
        if (run.current !== id) return;
        if (i >= parts.length) {
          setSpeaking(false);
          onDone?.();
          return;
        }
        const u = new SpeechSynthesisUtterance(parts[i]);
        if (voice) u.voice = voice;
        u.rate = 0.96;
        u.onend = () => next(i + 1);
        u.onerror = () => {
          if (run.current !== id) return;
          setSpeaking(false);
          onFail?.();
        };
        synth.speak(u);
      };
      next(0);
    },
    [stop]
  );

  useEffect(() => stop, [stop]);

  return { supported: Boolean(synth), speaking, speak, stop };
}
