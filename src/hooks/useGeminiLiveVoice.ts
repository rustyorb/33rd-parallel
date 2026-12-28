import { useCallback, useEffect, useRef, useState } from 'react';
import { ALL_ATLAS_SITES, CIRCUITS } from '../data/circuitsRegistry';
import { AtlasSite, CircuitId, CircuitMeta } from '../types/atlas';

export type LiveVoiceName = 'Charon' | 'Zephyr' | 'Fenrir' | 'Kore' | 'Puck';

export type LiveConnectionState =
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'error';

export interface LiveTranscriptItem {
  id: string;
  role: 'user' | 'guide' | 'action';
  text: string;
}

interface UseGeminiLiveVoiceOptions {
  activeCircuit: CircuitMeta;
  activeSite: AtlasSite | null;
  overlayCircuitIds: CircuitId[];
  onSelectSite: (site: AtlasSite) => void;
  onSelectCircuit: (id: CircuitId) => void;
  onToggleOverlayCircuit: (id: CircuitId) => void;
  onReturnToOrbit: () => void;
}

const VALID_CIRCUIT_IDS: CircuitId[] = [
  'parallel-33',
  'uap-files',
  'sovereign-triad',
  'ley-grid',
  'star-forts',
  'dragon-lines',
  'occult-sanctuaries',
];

function isCircuitId(val: unknown): val is CircuitId {
  return typeof val === 'string' && (VALID_CIRCUIT_IDS as string[]).includes(val);
}

function downsampleTo16k(
  samples: Float32Array,
  inputSampleRate: number
): Float32Array {
  if (inputSampleRate === 16000) return samples;
  const ratio = inputSampleRate / 16000;
  const newLength = Math.max(1, Math.round(samples.length / ratio));
  const result = new Float32Array(newLength);
  for (let i = 0; i < newLength; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(samples.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    let count = 0;
    for (let j = start; j < end; j++) {
      sum += samples[j];
      count++;
    }
    result[i] = count > 0 ? sum / count : samples[Math.min(start, samples.length - 1)];
  }
  return result;
}

function float32ToBase64Pcm16(samples: Float32Array): string {
  const bytes = new Uint8Array(samples.length * 2);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    const int16 = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
    view.setInt16(i * 2, int16, true);
  }
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array<ArrayBuffer> {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const floats = new Float32Array(new ArrayBuffer(sampleCount * 4));
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < sampleCount; i++) {
    floats[i] = view.getInt16(i * 2, true) / 32768;
  }
  return floats;
}

function computeRms(samples: Float32Array): number {
  if (samples.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) {
    sum += samples[i] * samples[i];
  }
  return Math.min(1, Math.sqrt(sum / samples.length) * 3.5);
}

function findBestSiteMatch(query: string): AtlasSite | null {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return null;

  const exact = ALL_ATLAS_SITES.find(
    (s) =>
      s.id.toLowerCase() === normalized ||
      s.name.toLowerCase() === normalized ||
      s.shortName.toLowerCase() === normalized
  );
  if (exact) return exact;

  const tokens = normalized
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  let bestSite: AtlasSite | null = null;
  let bestScore = 0;

  for (const site of ALL_ATLAS_SITES) {
    const haystack = [
      site.name,
      site.shortName,
      site.region,
      site.country,
      site.degreeTitle,
      ...site.correspondences,
    ]
      .join(' ')
      .toLowerCase();

    let score = 0;
    if (site.name.toLowerCase().includes(normalized)) score += 12;
    if (site.shortName.toLowerCase().includes(normalized)) score += 10;
    if (haystack.includes(normalized)) score += 6;

    for (const token of tokens) {
      if (site.shortName.toLowerCase().includes(token)) score += 4;
      else if (site.name.toLowerCase().includes(token)) score += 3;
      else if (haystack.includes(token)) score += 1.5;
    }

    if (score > bestScore) {
      bestScore = score;
      bestSite = site;
    }
  }

  return bestScore >= 2 ? bestSite : null;
}

function buildContextSummary(
  circuit: CircuitMeta,
  site: AtlasSite | null,
  overlays: CircuitId[]
): string {
  const overlayNames = overlays.map((id) => CIRCUITS[id].name).join(', ') || 'None';
  if (!site) {
    return [
      `Active Circuit: ${circuit.name} (${circuit.sites.length} locations) — ${circuit.tagline}`,
      `Active GIS Overlays: ${overlayNames}`,
      `Currently viewing orbital globe overview (no specific site pinned yet).`,
    ].join('\n');
  }
  return [
    `Active Circuit: ${circuit.name} (${circuit.sites.length} locations)`,
    `Active GIS Overlays: ${overlayNames}`,
    `Currently Inspecting: ${site.name} (${site.region}, ${site.country}) at ${site.lat.toFixed(4)}°N, ${site.lng.toFixed(4)}°E`,
    `Title: ${site.degreeTitle}`,
    `Hook: ${site.wtfHook}`,
    `Initiate’s Notes: ${site.esotericTransmission}`,
  ].join('\n');
}

export function useGeminiLiveVoice(options: UseGeminiLiveVoiceOptions) {
  const [status, setStatus] = useState<LiveConnectionState>('disconnected');
  const [voiceName, setVoiceName] = useState<LiveVoiceName>('Charon');
  const [muted, setMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<LiveTranscriptItem[]>([]);

  // Refs to prevent stale closures inside audio & WebSocket callbacks
  const wsRef = useRef<WebSocket | null>(null);
  const mutedRef = useRef(false);
  const statusRef = useRef<LiveConnectionState>('disconnected');
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const inputCtxRef = useRef<AudioContext | null>(null);
  const inputStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const msgCounterRef = useRef(0);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const appendTranscript = useCallback(
    (role: 'user' | 'guide' | 'action', chunk: string, forceNew = false) => {
      const cleaned = chunk;
      if (!cleaned.trim()) return;
      setTranscript((prev) => {
        const last = prev[prev.length - 1];
        if (!forceNew && last && last.role === role && role !== 'action') {
          const updated = [...prev];
          updated[updated.length - 1] = {
            ...last,
            text: `${last.text}${cleaned}`,
          };
          return updated.slice(-40);
        }
        msgCounterRef.current += 1;
        return [
          ...prev,
          { id: `lv-${msgCounterRef.current}`, role, text: cleaned.trimStart() },
        ].slice(-40);
      });
    },
    []
  );

  const stopAllPlayback = useCallback(() => {
    for (const source of activeSourcesRef.current) {
      try {
        source.stop();
        source.disconnect();
      } catch {
        // Ignore already stopped sources
      }
    }
    activeSourcesRef.current.clear();
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    }
    setIsSpeaking(false);
  }, []);

  const teardownAudio = useCallback(() => {
    stopAllPlayback();

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore
      }
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }

    if (inputStreamRef.current) {
      inputStreamRef.current.getTracks().forEach((track) => track.stop());
      inputStreamRef.current = null;
    }

    if (inputCtxRef.current) {
      inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }

    if (outputCtxRef.current) {
      outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }

    setAudioLevel(0);
  }, [stopAllPlayback]);

  const disconnect = useCallback(() => {
    const ws = wsRef.current;
    wsRef.current = null;
    if (ws) {
      try {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'stop' }));
        }
        ws.close();
      } catch {
        // Ignore
      }
    }
    teardownAudio();
    statusRef.current = 'disconnected';
    setStatus('disconnected');
  }, [teardownAudio]);

  const schedulePcmChunk = useCallback((base64Pcm: string) => {
    const outCtx = outputCtxRef.current;
    if (!outCtx) return;

    if (outCtx.state === 'suspended') {
      outCtx.resume().catch(() => {});
    }

    const floats = base64Pcm16ToFloat32(base64Pcm);
    if (floats.length === 0) return;

    const rms = computeRms(floats);
    setAudioLevel(rms);

    const audioBuffer = outCtx.createBuffer(1, floats.length, 24000);
    audioBuffer.copyToChannel(floats, 0);

    const source = outCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outCtx.destination);

    const now = outCtx.currentTime;
    const startAt = Math.max(now + 0.015, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + audioBuffer.duration;

    activeSourcesRef.current.add(source);
    setIsSpeaking(true);

    source.onended = () => {
      activeSourcesRef.current.delete(source);
      if (activeSourcesRef.current.size === 0) {
        setIsSpeaking(false);
        setAudioLevel(0);
      }
    };
  }, []);

  const handleToolCalls = useCallback(
    (
      ws: WebSocket,
      calls: Array<{ id: string; name: string; args?: Record<string, unknown> }>
    ) => {
      const opts = optionsRef.current;
      const functionResponses: Array<{
        id: string;
        name: string;
        response: Record<string, unknown>;
      }> = [];

      for (const call of calls) {
        const args = call.args ?? {};

        if (call.name === 'fly_to_site') {
          const query = typeof args.query === 'string' ? args.query : '';
          const match = findBestSiteMatch(query);
          if (match) {
            opts.onSelectSite(match);
            appendTranscript('action', `Flew to ${match.shortName} (${CIRCUITS[match.circuitId].shortLabel})`, true);
            functionResponses.push({
              id: call.id,
              name: call.name,
              response: {
                ok: true,
                site: {
                  name: match.name,
                  circuit: CIRCUITS[match.circuitId].name,
                  region: match.region,
                  country: match.country,
                  lat: match.lat,
                  lng: match.lng,
                  hook: match.wtfHook,
                  esotericTransmission: match.esotericTransmission,
                },
              },
            });
          } else {
            functionResponses.push({
              id: call.id,
              name: call.name,
              response: {
                ok: false,
                message: `No exact site matched "${query}" in the ${ALL_ATLAS_SITES.length}-location atlas. Offer nearby related stations instead.`,
              },
            });
          }
        } else if (call.name === 'switch_circuit') {
          const targetId = args.circuitId;
          if (isCircuitId(targetId)) {
            opts.onSelectCircuit(targetId);
            const c = CIRCUITS[targetId];
            appendTranscript('action', `Switched circuit → ${c.name}`, true);
            functionResponses.push({
              id: call.id,
              name: call.name,
              response: {
                ok: true,
                circuit: c.name,
                totalLocations: c.sites.length,
                tagline: c.tagline,
                sampleStations: c.sites.slice(0, 6).map((s) => s.shortName),
              },
            });
          } else {
            functionResponses.push({
              id: call.id,
              name: call.name,
              response: { ok: false, message: 'Unknown circuit ID.' },
            });
          }
        } else if (call.name === 'toggle_overlay') {
          const targetId = args.circuitId;
          const desired = args.enabled;
          if (isCircuitId(targetId)) {
            const alreadyActive = opts.overlayCircuitIds.includes(targetId);
            const shouldToggle =
              typeof desired === 'boolean' ? desired !== alreadyActive : true;
            if (shouldToggle && targetId !== opts.activeCircuit.id) {
              opts.onToggleOverlayCircuit(targetId);
            }
            const c = CIRCUITS[targetId];
            const nowEnabled =
              typeof desired === 'boolean' ? desired : !alreadyActive;
            appendTranscript(
              'action',
              `${nowEnabled ? 'Layered' : 'Removed'} overlay → ${c.shortLabel}`,
              true
            );
            functionResponses.push({
              id: call.id,
              name: call.name,
              response: {
                ok: true,
                overlayCircuit: c.name,
                enabled: nowEnabled,
              },
            });
          } else {
            functionResponses.push({
              id: call.id,
              name: call.name,
              response: { ok: false, message: 'Unknown overlay circuit ID.' },
            });
          }
        } else if (call.name === 'return_to_orbit') {
          opts.onReturnToOrbit();
          appendTranscript('action', 'Pulled camera back to orbital altitude', true);
          functionResponses.push({
            id: call.id,
            name: call.name,
            response: { ok: true, altitude: 'orbital' },
          });
        }
      }

      if (ws.readyState === WebSocket.OPEN && functionResponses.length > 0) {
        ws.send(
          JSON.stringify({
            type: 'tool_response',
            functionResponses,
          })
        );
      }
    },
    [appendTranscript]
  );

  const connect = useCallback(
    async (selectedVoice?: LiveVoiceName) => {
      const targetVoice = selectedVoice ?? voiceName;
      disconnect();
      setErrorMessage(null);
      statusRef.current = 'connecting';
      setStatus('connecting');

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
            channelCount: 1,
          },
        });
      } catch (err) {
        const msg =
          err instanceof Error
            ? `Microphone access needed: ${err.message}`
            : 'Microphone permission was denied.';
        setErrorMessage(msg);
        statusRef.current = 'error';
        setStatus('error');
        return;
      }

      inputStreamRef.current = stream;

      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;

      const inputCtx = new AudioCtxCtor({ sampleRate: 16000 });
      const outputCtx = new AudioCtxCtor({ sampleRate: 24000 });
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${protocol}//${window.location.host}/api/live`);
      wsRef.current = ws;

      ws.onopen = () => {
        const opts = optionsRef.current;
        ws.send(
          JSON.stringify({
            type: 'start',
            voiceName: targetVoice,
            context: buildContextSummary(
              opts.activeCircuit,
              opts.activeSite,
              opts.overlayCircuitIds
            ),
          })
        );
      };

      ws.onmessage = (event) => {
        let msg: {
          type: string;
          data?: string;
          text?: string;
          message?: string;
          reason?: string;
          calls?: Array<{ id: string; name: string; args?: Record<string, unknown> }>;
        };
        try {
          msg = JSON.parse(event.data as string);
        } catch {
          return;
        }

        if (msg.type === 'ready' || msg.type === 'setup_complete') {
          if (statusRef.current !== 'connected') {
            statusRef.current = 'connected';
            setStatus('connected');

            // Wire microphone PCM streamer once session is ready
            if (inputCtxRef.current && inputStreamRef.current && !processorRef.current) {
              const source = inputCtxRef.current.createMediaStreamSource(
                inputStreamRef.current
              );
              const processor = inputCtxRef.current.createScriptProcessor(2048, 1, 1);
              processorRef.current = processor;

              processor.onaudioprocess = (audioEvent) => {
                if (
                  mutedRef.current ||
                  wsRef.current?.readyState !== WebSocket.OPEN ||
                  statusRef.current !== 'connected'
                ) {
                  return;
                }
                const rawFloat = audioEvent.inputBuffer.getChannelData(0);
                const pcm16k = downsampleTo16k(
                  rawFloat,
                  inputCtxRef.current?.sampleRate ?? 16000
                );
                if (activeSourcesRef.current.size === 0) {
                  setAudioLevel(computeRms(pcm16k));
                }
                const base64 = float32ToBase64Pcm16(pcm16k);
                wsRef.current.send(
                  JSON.stringify({
                    type: 'audio',
                    data: base64,
                  })
                );
              };

              source.connect(processor);
              processor.connect(inputCtxRef.current.destination);
            }
          }
          return;
        }

        if (msg.type === 'audio' && msg.data) {
          schedulePcmChunk(msg.data);
          return;
        }

        if (msg.type === 'interrupted') {
          stopAllPlayback();
          return;
        }

        if (msg.type === 'input_transcript' && msg.text) {
          appendTranscript('user', msg.text);
          return;
        }

        if (msg.type === 'output_transcript' && msg.text) {
          appendTranscript('guide', msg.text);
          return;
        }

        if (msg.type === 'tool_call' && Array.isArray(msg.calls)) {
          handleToolCalls(ws, msg.calls);
          return;
        }

        if (msg.type === 'error') {
          setErrorMessage(msg.message || 'Voice connection error.');
          statusRef.current = 'error';
          setStatus('error');
          teardownAudio();
          return;
        }

        if (msg.type === 'closed') {
          if (statusRef.current === 'connected' || statusRef.current === 'connecting') {
            statusRef.current = 'disconnected';
            setStatus('disconnected');
            teardownAudio();
          }
        }
      };

      ws.onerror = () => {
        setErrorMessage('Could not connect to the live voice bridge.');
        statusRef.current = 'error';
        setStatus('error');
        teardownAudio();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          wsRef.current = null;
          teardownAudio();
          if (statusRef.current !== 'error') {
            statusRef.current = 'disconnected';
            setStatus('disconnected');
          }
        }
      };
    },
    [
      voiceName,
      disconnect,
      schedulePcmChunk,
      stopAllPlayback,
      appendTranscript,
      handleToolCalls,
      teardownAudio,
    ]
  );

  const sendTextPrompt = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      if (wsRef.current?.readyState !== WebSocket.OPEN) return;
      appendTranscript('user', trimmed, true);
      wsRef.current.send(JSON.stringify({ type: 'text', text: trimmed }));
    },
    [appendTranscript]
  );

  // Sync live globe context whenever user changes active circuit, site, or overlays
  useEffect(() => {
    if (status !== 'connected' || wsRef.current?.readyState !== WebSocket.OPEN) {
      return;
    }
    const context = buildContextSummary(
      options.activeCircuit,
      options.activeSite,
      options.overlayCircuitIds
    );
    wsRef.current.send(JSON.stringify({ type: 'context', context }));
  }, [
    status,
    options.activeCircuit,
    options.activeSite,
    options.overlayCircuitIds,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  const clearTranscript = useCallback(() => {
    setTranscript([]);
  }, []);

  return {
    status,
    voiceName,
    setVoiceName,
    muted,
    setMuted,
    isSpeaking,
    audioLevel,
    errorMessage,
    transcript,
    connect,
    disconnect,
    sendTextPrompt,
    clearTranscript,
  };
}
