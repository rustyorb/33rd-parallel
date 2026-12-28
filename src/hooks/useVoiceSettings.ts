import { useCallback, useEffect, useMemo, useState } from 'react';

export type Provider = 'openai' | 'gemini';
export type KeyName = Provider | 'maps';
export type Wait = 'quick' | 'normal' | 'patient';

export interface VoiceSettings {
  /** Null until you choose: whichever service has a key, OpenAI first. */
  provider: Provider | null;
  openai: { model: string; voice: string };
  gemini: { model: string; voice: string };
  /** OpenAI only; Gemini takes its pace from `style`. */
  speed: number;
  wait: Wait;
  style: string;
  readWith: 'computer' | 'guide';
  /** The `voiceURI` of one of this computer's voices, or empty to pick by itself. */
  computerVoice: string;
  computerSpeed: number;
  /** 0 to 1, for every voice in the app. */
  volume: number;
}

/** What the server needs to open a voice. */
export type VoiceStart = Pick<VoiceSettings, 'speed' | 'wait' | 'style'> & {
  provider: Provider;
  model: string;
  voice: string;
};

interface ServerSettings {
  keys: Record<KeyName, boolean>;
  canEditKeys: boolean;
}

export interface VoiceOptions {
  models: string[];
  voices: { id: string; name: string; accent: string; about: string }[];
}

const STORAGE_KEY = 'parallel33_voice_v1';
const DEFAULTS: VoiceSettings = {
  provider: null,
  openai: { model: 'gpt-realtime-2.1', voice: 'marin' },
  gemini: { model: 'gemini-4-live', voice: 'charon' },
  speed: 1,
  wait: 'normal',
  style: '',
  readWith: 'computer',
  computerVoice: '',
  computerSpeed: 0.96,
  volume: 1,
};

function load(): VoiceSettings {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return DEFAULTS;
  }
}

async function ask<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init).catch(() => {
    throw new Error('The app’s server is not answering.');
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.error ?? `The server answered ${res.status}.`);
  return body;
}

/** `wanted` is true while something on screen needs the lists of models and voices. */
export function useVoiceSettings(wanted: boolean) {
  const [voice, setVoice] = useState(load);
  const [server, setServer] = useState<ServerSettings | null>(null);
  const [options, setOptions] = useState<VoiceOptions | null>(null);
  const [optionsProblem, setOptionsProblem] = useState<string | null>(null);
  const [keysSaved, setKeysSaved] = useState(0);

  useEffect(() => {
    ask<ServerSettings>('/api/settings').then(setServer, console.error);
  }, [keysSaved]);

  const provider: Provider =
    voice.provider ?? (server?.keys.openai || !server?.keys.gemini ? 'openai' : 'gemini');
  const hasKey = Boolean(server?.keys[provider]);

  useEffect(() => {
    setOptions(null);
    setOptionsProblem(null);
    if (!wanted || !hasKey) return;
    let current = true;
    ask<VoiceOptions>(`/api/settings/voice/${provider}`).then(
      (o) => current && setOptions(o),
      (err: Error) => current && setOptionsProblem(err.message)
    );
    return () => {
      current = false;
    };
  }, [wanted, hasKey, provider, keysSaved]);

  const update = useCallback((change: Partial<VoiceSettings>) => {
    setVoice((prev) => {
      const next = { ...prev, ...change };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be full or switched off; the choice still holds until the page closes.
      }
      return next;
    });
  }, []);

  /** An empty value removes the key. */
  const saveKey = useCallback(async (name: KeyName, value: string) => {
    await ask(`/api/settings/keys/${name}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value }),
    });
    setKeysSaved((n) => n + 1);
  }, []);

  const { speed, wait, style } = voice;
  const choice = voice[provider];
  const start: VoiceStart = useMemo(
    () => ({ provider, ...choice, speed, wait, style }),
    [provider, choice, speed, wait, style]
  );

  // The voices that share an accent with the chosen one, itself always among them.
  const chosen = options?.voices.find((v) => v.id === choice.voice);
  const sameAccent = chosen
    ? options!.voices.filter((v) => v.accent === chosen.accent)
    : [{ id: choice.voice, name: choice.voice, accent: '', about: '' }];

  return {
    voice,
    update,
    server,
    saveKey,
    provider,
    hasKey,
    start,
    options,
    optionsProblem,
    chosen,
    sameAccent,
  };
}
