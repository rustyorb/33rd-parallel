import React, { useEffect, useRef, useState } from 'react';
import {
  Compass,
  Mic,
  MicOff,
  PhoneOff,
  Radio,
  Send,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import {
  LiveConnectionState,
  LiveTranscriptItem,
} from '../hooks/useLiveVoice';
import { AtlasSite, CircuitMeta } from '../types/atlas';

interface LiveVoiceGuideProps {
  open: boolean;
  onClose: () => void;
  activeCircuit: CircuitMeta;
  activeSite: AtlasSite | null;
  status: LiveConnectionState;
  voiceName: string;
  voices: { id: string; name: string }[];
  onVoiceNameChange: (voice: string) => void;
  /** Set when the chosen service has no key yet. */
  needsKey: boolean;
  onOpenSettings: () => void;
  muted: boolean;
  onToggleMute: () => void;
  isSpeaking: boolean;
  audioLevel: number;
  errorMessage: string | null;
  transcript: LiveTranscriptItem[];
  onConnect: () => void;
  onDisconnect: () => void;
  onSendText: (text: string) => void;
  onClearTranscript: () => void;
}

const QUICK_PROMPTS = [
  'Fly to Baalbek and explain the 1,000-ton stones',
  'Overlay Ley Lines on UAP crashes',
  'Show me the Star Forts circuit',
  'Tell me how Roswell links to London and the Vatican',
];

export const LiveVoiceGuide: React.FC<LiveVoiceGuideProps> = ({
  open,
  onClose,
  activeCircuit,
  activeSite,
  status,
  voiceName,
  voices,
  onVoiceNameChange,
  needsKey,
  onOpenSettings,
  muted,
  onToggleMute,
  isSpeaking,
  audioLevel,
  errorMessage,
  transcript,
  onConnect,
  onDisconnect,
  onSendText,
  onClearTranscript,
}) => {
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcript]);

  if (!open) return null;

  const isConnected = status === 'connected';
  const isConnecting = status === 'connecting';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !isConnected) return;
    onSendText(draft);
    setDraft('');
  };

  // Five deterministic level-bar heights driven by live RMS amplitude
  const barMultipliers = [0.55, 0.85, 1.0, 0.8, 0.5];

  return (
    <aside
      aria-label="Live Voice Guide"
      className="fixed bottom-24 left-4 sm:left-6 z-30 w-[348px] max-w-[calc(100vw-2rem)] rounded-xl border border-white/14 bg-[#080c13]/96 shadow-[0_24px_64px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2 bg-[#0c111b]">
        <div className="flex items-center gap-2 min-w-0">
          <Radio
            className={`w-4 h-4 shrink-0 ${
              isConnected
                ? isSpeaking
                  ? 'text-[#e8b959]'
                  : 'text-[#38e8b0]'
                : 'text-slate-400'
            }`}
          />
          <div className="min-w-0">
            <h2 className="font-display text-sm font-semibold text-[#f7f2e8] truncate">
              Initiate’s Voice Guide
            </h2>
            <p className="text-[11px] text-slate-400 truncate">
              {activeSite
                ? `Focused · ${activeSite.shortName}`
                : `Orbit · ${activeCircuit.shortLabel}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <select
            aria-label="Voice timbre"
            value={voiceName}
            onChange={(e) => {
              onVoiceNameChange(e.target.value);
              if (isConnected) {
                onConnect();
              }
            }}
            className="w-24 bg-[#121825] border border-white/12 rounded-md px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-[#d4a359]/60 cursor-pointer"
          >
            {voices.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>

          <button
            onClick={onOpenSettings}
            title="Voice settings"
            aria-label="Voice settings"
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>

          {transcript.length > 0 && (
            <button
              onClick={onClearTranscript}
              title="Clear conversation"
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={onClose}
            title="Hide voice panel"
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Audio Bar & Controls Strip */}
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3 bg-[#090d16]">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Crisp 5-bar RMS meter */}
          <div
            className="flex items-center gap-1 h-6 px-2 rounded-md bg-[#0f1522] border border-white/10"
            aria-hidden="true"
          >
            {barMultipliers.map((mult, idx) => {
              const heightPct = isConnected
                ? Math.max(18, Math.min(100, Math.round(audioLevel * mult * 100)))
                : 18;
              const barColor = !isConnected
                ? '#475569'
                : isSpeaking
                  ? '#e8b959'
                  : muted
                    ? '#64748b'
                    : '#38e8b0';
              return (
                <span
                  key={idx}
                  className="w-1 rounded-full transition-all duration-75"
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: barColor,
                  }}
                />
              );
            })}
          </div>
          <span className="text-xs text-slate-300 truncate">
            {isConnecting
              ? 'Opening live channel…'
              : isConnected
                ? isSpeaking
                  ? 'Guide speaking'
                  : muted
                    ? 'Mic muted'
                    : 'Listening live'
                : needsKey
                  ? 'Needs a key to speak'
                  : 'Ready to converse'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isConnected && (
            <button
              onClick={onToggleMute}
              title={muted ? 'Unmute microphone' : 'Mute microphone'}
              className={`p-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                muted
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                  : 'border-white/12 bg-[#121825] text-slate-200 hover:border-white/25'
              }`}
            >
              {muted ? (
                <MicOff className="w-3.5 h-3.5" />
              ) : (
                <Mic className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {isConnected || isConnecting ? (
            <button
              onClick={onDisconnect}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-400/40 bg-red-500/15 text-red-200 hover:bg-red-500/25 transition-colors cursor-pointer"
            >
              <PhoneOff className="w-3.5 h-3.5" />
              End
            </button>
          ) : needsKey ? (
            <button
              onClick={onOpenSettings}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#d4a359] text-[#090d14] hover:bg-[#e5b86e] transition-colors cursor-pointer"
            >
              Add a key
            </button>
          ) : (
            <button
              onClick={onConnect}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#d4a359] text-[#090d14] hover:bg-[#e5b86e] transition-colors cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              Speak Live
            </button>
          )}
        </div>
      </div>

      {/* Error banner */}
      {errorMessage && (
        <div className="px-4 py-2 bg-red-950/80 border-b border-red-500/30 text-[11px] text-red-200 leading-snug">
          {errorMessage}
        </div>
      )}

      {/* Transcript / Starter Prompts */}
      <div
        ref={scrollRef}
        className="px-4 py-3 max-h-60 min-h-[150px] overflow-y-auto space-y-2.5 text-xs leading-relaxed"
      >
        {transcript.length === 0 ? (
          <div className="space-y-2.5">
            <p className="text-slate-400 leading-relaxed">
              Speak naturally in real time to explore every global station.
              Ask about any site, fly across the globe by voice, or layer
              circuits together.
            </p>
            <div className="space-y-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => {
                    if (isConnected) {
                      onSendText(prompt);
                    } else if (needsKey) {
                      onOpenSettings();
                    } else {
                      onConnect();
                    }
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#0e1420] text-slate-300 hover:text-[#f7dfa8] hover:border-[#d4a359]/40 transition-colors text-[11px] cursor-pointer"
                >
                  “{prompt}”
                </button>
              ))}
            </div>
          </div>
        ) : (
          transcript.map((item) => {
            if (item.role === 'action') {
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-1.5 text-[11px] text-[#e8b959] bg-[#d4a359]/10 border border-[#d4a359]/25 rounded-md px-2.5 py-1"
                >
                  <Compass className="w-3 h-3 shrink-0" />
                  <span className="truncate">{item.text}</span>
                </div>
              );
            }
            const isUser = item.role === 'user';
            return (
              <div
                key={item.id}
                className={`rounded-lg px-3 py-2 ${
                  isUser
                    ? 'bg-[#131b2b] border border-white/10 text-slate-200 ml-5'
                    : 'bg-[#0e131e] border border-[#d4a359]/20 text-[#ece8df] mr-3'
                }`}
              >
                <div className="text-[10px] uppercase tracking-wider mb-0.5 font-semibold text-slate-400">
                  {isUser ? 'You' : 'Guide'}
                </div>
                <p className="whitespace-pre-wrap">{item.text}</p>
              </div>
            );
          })
        )}
      </div>

      {/* Optional text send during active live session */}
      <form
        onSubmit={handleSubmit}
        className="px-3 py-2.5 border-t border-white/10 bg-[#0a0f18] flex items-center gap-2"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={!isConnected}
          placeholder={
            isConnected
              ? 'Speak aloud or send a note…'
              : 'Press Speak Live to start talking…'
          }
          className="flex-1 bg-[#111724] border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-[#f7f2e8] placeholder:text-slate-500 focus:outline-none focus:border-[#d4a359]/60 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={!isConnected || !draft.trim()}
          title="Send message"
          className="p-2 rounded-lg bg-[#d4a359]/20 border border-[#d4a359]/40 text-[#f7dfa8] hover:bg-[#d4a359]/30 disabled:opacity-35 transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </aside>
  );
};
