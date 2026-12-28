import React, { useEffect, useRef, useState } from 'react';
import { Square, Volume2, X } from 'lucide-react';
import { useNarrator } from '../hooks/useNarrator';
import { KeyName, Provider, useVoiceSettings, Wait } from '../hooks/useVoiceSettings';

interface SettingsModalProps {
  settings: ReturnType<typeof useVoiceSettings>;
  narrator: ReturnType<typeof useNarrator>;
  /** Changes to the guide are heard from its next conversation on. */
  guideLive: boolean;
  onClose: () => void;
}

const SAMPLE = 'Welcome to Parallel 33. Where on Earth shall we go first?';
const NAMES: Record<KeyName, string> = {
  openai: 'OpenAI',
  gemini: 'Gemini',
  maps: 'Google Maps',
};
const KEYS: { name: KeyName; gives: string; url: string }[] = [
  {
    name: 'openai',
    gives: 'The voice guide, with OpenAI’s voices.',
    url: 'https://platform.openai.com/api-keys',
  },
  {
    name: 'gemini',
    gives: 'The voice guide, with Gemini’s voices.',
    url: 'https://aistudio.google.com/apikey',
  },
  {
    name: 'maps',
    gives: 'Photorealistic 3D, satellite, Street View and place search.',
    url: 'https://console.cloud.google.com/google/maps-apis/credentials',
  },
];

const field =
  'w-full px-3 py-2 rounded-md bg-[#121825] border border-white/12 text-[13px] text-[#f4efe4] placeholder:text-slate-500 focus:border-[#d4a359]/60 focus:outline-none disabled:opacity-50';
const button =
  'inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-white/12 text-xs text-slate-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-40 disabled:cursor-default';

const Row: React.FC<{ label: string; note?: string; children: React.ReactNode }> = ({
  label,
  note,
  children,
}) => (
  <div className="grid sm:grid-cols-[10rem_1fr] gap-x-5 gap-y-1.5 py-3">
    <div className="text-[13px] text-slate-300 sm:pt-2">{label}</div>
    <div className="min-w-0">
      {children}
      {note && <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{note}</p>}
    </div>
  </div>
);

function Choice<T extends string>(props: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={props.label} className="flex gap-1.5">
      {props.options.map((o) => (
        <button
          key={o.id}
          aria-pressed={o.id === props.value}
          onClick={() => props.onChange(o.id)}
          className={`flex-1 px-3 py-2 rounded-md border text-[13px] transition-colors cursor-pointer ${
            o.id === props.value
              ? 'border-[#d4a359]/60 bg-[#d4a359]/15 text-[#f7dfa8]'
              : 'border-white/12 text-slate-300 hover:text-white hover:border-white/30'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

const Slider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  show: (v: number) => string;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, step, show, onChange }) => (
  <div className="flex items-center gap-4 h-9">
    <input
      type="range"
      aria-label={label}
      aria-valuetext={show(value)}
      {...{ value, min, max, step }}
      onChange={(e) => onChange(Number(e.target.value))}
      className="flex-1 accent-[#d4a359] cursor-pointer"
    />
    <span className="w-12 text-right text-[13px] tabular-nums text-[#f4efe4]">
      {show(value)}
    </span>
  </div>
);

const KeyRow: React.FC<{
  name: KeyName;
  gives: string;
  url: string;
  saved: boolean;
  canEdit: boolean;
  onSave: (value: string) => Promise<void>;
}> = ({ name, gives, url, saved, canEdit, onSave }) => {
  const [value, setValue] = useState('');
  const [editing, setEditing] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [changed, setChanged] = useState(false);
  const save = (next: string) =>
    onSave(next).then(
      () => {
        setValue('');
        setEditing(false);
        setProblem(null);
        setChanged(true);
      },
      (err: Error) => setProblem(err.message)
    );
  return (
    <Row label={NAMES[name]} note={gives}>
      {!canEdit ? (
        <p className="py-2 text-[13px] text-[#f4efe4]">{saved ? 'Saved' : 'No key'}</p>
      ) : saved && !editing ? (
        <div className="flex items-center gap-2">
          <p className="flex-1 text-[13px] text-[#38e8b0]">Saved</p>
          {name === 'maps' && changed && (
            <button className={button} onClick={() => window.location.reload()}>
              Reload to use it
            </button>
          )}
          <button className={button} onClick={() => setEditing(true)}>
            Replace
          </button>
          <button className={button} onClick={() => save('')}>
            Remove
          </button>
        </div>
      ) : (
        <form
          className="flex items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            save(value);
          }}
        >
          <input
            type="password"
            autoComplete="off"
            aria-label={`${NAMES[name]} key`}
            placeholder="Paste your key"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className={field}
          />
          <button type="submit" disabled={!value.trim()} className={button}>
            Save
          </button>
          {editing ? (
            <button type="button" className={button} onClick={() => setEditing(false)}>
              Cancel
            </button>
          ) : (
            <a href={url} target="_blank" rel="noreferrer" className={button}>
              Get a key
            </a>
          )}
        </form>
      )}
      {problem && (
        <p role="alert" className="mt-1.5 text-xs text-red-300">
          {problem}
        </p>
      )}
    </Row>
  );
};

/** This computer's voices arrive a moment after the page does. */
function useComputerVoices(): SpeechSynthesisVoice[] {
  const [voices, setVoices] = useState(() => window.speechSynthesis?.getVoices() ?? []);
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const read = () => setVoices(synth.getVoices());
    read();
    synth.addEventListener('voiceschanged', read);
    return () => synth.removeEventListener('voiceschanged', read);
  }, []);
  return voices;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  settings,
  narrator,
  guideLive,
  onClose,
}) => {
  const { voice, update, server, provider, hasKey, options, optionsProblem } = settings;
  const { chosen, sameAccent } = settings;
  const dialog = useRef<HTMLDivElement>(null);
  const computerVoices = useComputerVoices();
  const [hearing, setHearing] = useState<'guide' | 'computer' | null>(null);
  const { stop } = narrator;
  useEffect(() => dialog.current?.focus(), []);
  // Closing ends a sample, but not a tour that was already reading.
  const sampled = useRef(false);
  useEffect(
    () => () => {
      if (sampled.current) stop();
    },
    [stop]
  );

  const choice = voice[provider];
  const choose = (change: Partial<typeof choice>) =>
    update({ [provider]: { ...choice, ...change } });
  // A saved choice stays on the list even if the service no longer offers it.
  const models = [...new Set([choice.model, ...(options?.models ?? [])])];
  const [first, ...rest] = new Set(options?.voices.map((v) => v.accent));
  const accents = [first, ...rest.sort((a, b) => a.localeCompare(b))].filter(Boolean);

  const hear = (which: 'guide' | 'computer', disabled = false) => {
    const on = narrator.speaking && hearing === which;
    return (
      <button
        className={button}
        disabled={disabled}
        onClick={() => {
          setHearing(which);
          sampled.current = true;
          if (on) stop();
          else narrator.speak(SAMPLE, undefined, undefined, which);
        }}
      >
        {on ? (
          <Square className="w-3 h-3 text-[#e8b959]" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 text-[#e8b959]" />
        )}
        {on ? 'Stop' : 'Hear it'}
      </button>
    );
  };
  const trouble = (which: 'guide' | 'computer') =>
    narrator.problem &&
    hearing === which && (
      <p role="alert" className="mt-1.5 text-xs text-red-300">
        {narrator.problem}
      </p>
    );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialog}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        className="w-full max-w-2xl max-h-full flex flex-col rounded-xl border border-white/14 bg-[#090d16] shadow-[0_24px_64px_rgba(0,0,0,0.75)] focus:outline-none"
      >
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/10">
          <h2
            id="settings-title"
            className="font-display text-2xl font-semibold text-[#f7f2e8]"
          >
            Settings
          </h2>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 sm:px-7 pb-7">
          <section className="pt-5">
            <h3 className="font-display text-xl font-semibold text-[#f7f2e8]">
              Voice guide
            </h3>
            <div className="divide-y divide-white/8">
              <Row label="Service">
                <Choice<Provider>
                  label="Service"
                  value={provider}
                  options={[
                    { id: 'openai', label: 'OpenAI' },
                    { id: 'gemini', label: 'Gemini' },
                  ]}
                  onChange={(id) => update({ provider: id })}
                />
                {server && !hasKey && (
                  <p className="mt-1.5 text-xs text-[#f7dfa8]">
                    {NAMES[provider]} needs a key. Add one under Keys below.
                  </p>
                )}
                {optionsProblem && (
                  <p role="alert" className="mt-1.5 text-xs text-red-300">
                    {optionsProblem}
                  </p>
                )}
              </Row>
              {accents.length > 0 && (
                <Row label="Accent">
                  <select
                    aria-label="Accent"
                    value={chosen?.accent ?? ''}
                    onChange={(e) =>
                      choose({
                        voice: options!.voices.find((v) => v.accent === e.target.value)!.id,
                      })
                    }
                    className={field}
                  >
                    {!chosen && <option value="" disabled />}
                    {accents.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </select>
                </Row>
              )}
              <Row
                label="Voice"
                note={
                  hasKey && !options && !optionsProblem ? 'Fetching the voices…' : chosen?.about
                }
              >
                <div className="flex gap-2">
                  <select
                    aria-label="Guide voice"
                    value={choice.voice}
                    disabled={!options}
                    onChange={(e) => choose({ voice: e.target.value })}
                    className={field}
                  >
                    {sameAccent.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                  {hear('guide', !hasKey)}
                </div>
                {trouble('guide')}
              </Row>
              <Row
                label="How it sounds"
                note={
                  provider === 'gemini'
                    ? 'Gemini has no speed control, so ask for the pace here too.'
                    : undefined
                }
              >
                <textarea
                  aria-label="How it sounds"
                  rows={2}
                  placeholder="Slow and low, like a late-night radio host"
                  value={voice.style}
                  onChange={(e) => update({ style: e.target.value })}
                  className={`${field} resize-y leading-relaxed`}
                />
              </Row>
              {provider === 'openai' && (
                <Row label="Speed">
                  <Slider
                    label="Guide speed"
                    value={voice.speed}
                    min={0.25}
                    max={1.5}
                    step={0.05}
                    show={(v) => `${v.toFixed(2)}×`}
                    onChange={(speed) => update({ speed })}
                  />
                </Row>
              )}
              <Row
                label="Waits for you"
                note="How long a pause it allows before it takes its turn."
              >
                <Choice<Wait>
                  label="Waits for you"
                  value={voice.wait}
                  options={[
                    { id: 'quick', label: 'Briefly' },
                    { id: 'normal', label: 'Normally' },
                    { id: 'patient', label: 'Patiently' },
                  ]}
                  onChange={(wait) => update({ wait })}
                />
              </Row>
              <Row
                label="Model"
                note="Every model your key offers for spoken conversation. Translation and transcription models are left out."
              >
                <select
                  aria-label="Guide model"
                  value={choice.model}
                  disabled={!options}
                  onChange={(e) => choose({ model: e.target.value })}
                  className={field}
                >
                  {models.map((id) => (
                    <option key={id}>{id}</option>
                  ))}
                </select>
              </Row>
            </div>
            {guideLive && (
              <p className="text-xs text-[#f7dfa8]">
                The guide is on the line now. End the call and press Speak Live to hear
                these changes.
              </p>
            )}
          </section>

          <section className="pt-7">
            <h3 className="font-display text-xl font-semibold text-[#f7f2e8]">
              Read aloud and tours
            </h3>
            <div className="divide-y divide-white/8">
              <Row
                label="Read with"
                note={
                  voice.readWith === 'guide'
                    ? `Uses the voice above and your ${NAMES[provider]} credit, for every place it reads.`
                    : 'Free, and works without a key.'
                }
              >
                <Choice
                  label="Read with"
                  value={voice.readWith}
                  options={[
                    { id: 'computer', label: 'This computer’s voices' },
                    { id: 'guide', label: 'The guide’s voice' },
                  ]}
                  onChange={(readWith) => update({ readWith })}
                />
              </Row>
              {voice.readWith === 'computer' && (
                <>
                  <Row label="Voice">
                    <div className="flex gap-2">
                      <select
                        aria-label="Reading voice"
                        value={voice.computerVoice}
                        onChange={(e) => update({ computerVoice: e.target.value })}
                        className={field}
                      >
                        <option value="">Choose for me</option>
                        {computerVoices.map((v) => (
                          <option key={v.voiceURI} value={v.voiceURI}>
                            {v.name} ({v.lang})
                          </option>
                        ))}
                      </select>
                      {hear('computer')}
                    </div>
                    {trouble('computer')}
                  </Row>
                  <Row label="Speed">
                    <Slider
                      label="Reading speed"
                      value={voice.computerSpeed}
                      min={0.5}
                      max={2}
                      step={0.02}
                      show={(v) => `${v.toFixed(2)}×`}
                      onChange={(computerSpeed) => update({ computerSpeed })}
                    />
                  </Row>
                </>
              )}
              <Row label="Volume" note="For the guide and for reading aloud.">
                <Slider
                  label="Volume"
                  value={voice.volume}
                  min={0}
                  max={1}
                  step={0.01}
                  show={(v) => `${Math.round(v * 100)}%`}
                  onChange={(volume) => update({ volume })}
                />
              </Row>
            </div>
          </section>

          <section className="pt-7">
            <h3 className="font-display text-xl font-semibold text-[#f7f2e8]">Keys</h3>
            <p className="pt-1 text-[13px] leading-relaxed text-slate-400">
              {server && !server.canEditKeys
                ? 'Keys can only be changed on the computer that runs the app.'
                : 'Saved in the app’s .env file on this computer. The page never gets the OpenAI and Gemini keys back; Google’s map runs in the browser, so it does get that one.'}
            </p>
            {server && (
              <div className="divide-y divide-white/8">
                {KEYS.map((k) => (
                  <KeyRow
                    key={k.name}
                    {...k}
                    saved={server.keys[k.name]}
                    canEdit={server.canEditKeys}
                    onSave={(value) => settings.saveKey(k.name, value)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
