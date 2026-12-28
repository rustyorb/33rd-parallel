import {
  EndSensitivity,
  GoogleGenAI,
  Modality,
  type FunctionDeclaration,
  type LiveServerMessage,
} from '@google/genai';
import { WebSocket } from 'ws';

export type Provider = 'openai' | 'gemini';
export type Wait = 'quick' | 'normal' | 'patient';

export interface VoiceRequest {
  model: string;
  voice: string;
  instructions: string;
  tools: FunctionDeclaration[];
  /** OpenAI only. Gemini takes its pace from the instructions. */
  speed: number;
  wait: Wait;
}

export interface ToolResult {
  id: string;
  name: string;
  response: Record<string, unknown>;
}

/** One spoken conversation, the same to the browser whichever service is speaking. */
export interface VoiceSession {
  /** Microphone sound as base64 PCM16: 24 kHz for OpenAI, 16 kHz for Gemini. */
  audio(data: string): void;
  text(text: string): void;
  instruct(instructions: string): void;
  toolResults(results: ToolResult[]): void;
  close(): void;
}

type Emit = (event: Record<string, unknown>) => void;

const OPENAI = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
const GEMINI = 'https://generativelanguage.googleapis.com/v1beta';
const NAMES = { openai: 'OpenAI', gemini: 'Gemini' };

function keyFor(provider: Provider): string {
  const key = process.env[provider === 'openai' ? 'OPENAI_API_KEY' : 'GEMINI_API_KEY'];
  if (!key) throw new Error(`There is no ${NAMES[provider]} key yet. Add one in Settings.`);
  return key;
}

async function get(provider: Provider, path: string) {
  const key = keyFor(provider);
  const res = await fetch((provider === 'openai' ? OPENAI : GEMINI) + path, {
    headers:
      provider === 'openai'
        ? { Authorization: `Bearer ${key}` }
        : { 'x-goog-api-key': key },
    signal: AbortSignal.timeout(15_000),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      `${NAMES[provider]}: ${body?.error?.message ?? `answered ${res.status}`}`
    );
  }
  return body;
}

/** Models this key can hold a spoken conversation with. Translators and transcribers cannot. */
export async function listModels(provider: Provider): Promise<string[]> {
  const cannotGuide = /translate|transcribe|whisper|robotics/;
  if (provider === 'openai') {
    const { data } = await get('openai', '/models');
    return (data as { id: string }[])
      .map((m) => m.id)
      .filter((id) => id.startsWith('gpt-realtime') && !cannotGuide.test(id))
      .sort()
      .reverse();
  }
  const { models } = await get('gemini', '/models?pageSize=1000');
  return (models as { name: string; supportedGenerationMethods?: string[] }[])
    .filter((m) => m.supportedGenerationMethods?.includes('bidiGenerateContent'))
    .map((m) => m.name.replace('models/', ''))
    .filter((id) => !cannotGuide.test(id))
    .sort()
    .reverse();
}

export interface Voice {
  id: string;
  name: string;
  /** Gemini has over two thousand voices, so they are sorted by accent. */
  accent: string;
  about: string;
}

/** Three slow pages, the same for everyone, so they are fetched once. */
let geminiVoices: Voice[] | null = null;

export async function listVoices(provider: Provider): Promise<Voice[]> {
  if (provider === 'openai') {
    // OpenAI has no address that lists them; its Realtime reference names these ten.
    const names =
      'marin cedar alloy ash ballad coral echo sage shimmer verse'.split(' ');
    return names.map((id) => ({ id, name: id, accent: '', about: '' }));
  }
  if (geminiVoices) return geminiVoices;
  const all: Record<string, string>[] = [];
  let page = '';
  do {
    const body = await get('gemini', `/voices?pageSize=1000&pageToken=${page}`);
    all.push(...(body.voices ?? []));
    page = body.next_page_token ?? body.nextPageToken ?? '';
  } while (page);
  geminiVoices = all.map((v) => ({
    id: v.id,
    name: [v.display_name || v.id, v.gender, v.pitch && `${v.pitch} pitch`]
      .filter(Boolean)
      .join(', '),
    // The thirty that go by a name of their own come first.
    accent: v.id.includes('-') ? v.accent || v.language_code : 'Named voices',
    about: v.description ?? '',
  }));
  return geminiVoices;
}

export async function openVoice(
  provider: Provider,
  ask: VoiceRequest,
  emit: Emit
): Promise<VoiceSession> {
  return provider === 'openai' ? openOpenAI(ask, emit) : openGemini(ask, emit);
}

async function openGemini(ask: VoiceRequest, emit: Emit): Promise<VoiceSession> {
  const ai = new GoogleGenAI({ apiKey: keyFor('gemini'), apiVersion: 'v1beta' });
  const session = await ai.live.connect({
    model: ask.model,
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: ask.voice } } },
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      realtimeInputConfig: {
        automaticActivityDetection: {
          quick: { endOfSpeechSensitivity: EndSensitivity.END_SENSITIVITY_HIGH },
          normal: {},
          patient: {
            endOfSpeechSensitivity: EndSensitivity.END_SENSITIVITY_LOW,
            silenceDurationMs: 1500,
          },
        }[ask.wait],
      },
      tools: ask.tools.length ? [{ functionDeclarations: ask.tools }] : undefined,
      systemInstruction: ask.instructions,
    },
    callbacks: {
      onmessage: (msg: LiveServerMessage) => {
        if (msg.setupComplete) emit({ type: 'ready' });
        const said = msg.serverContent;
        if (said?.interrupted) emit({ type: 'interrupted' });
        if (said?.inputTranscription?.text)
          emit({ type: 'input_transcript', text: said.inputTranscription.text });
        if (said?.outputTranscription?.text)
          emit({ type: 'output_transcript', text: said.outputTranscription.text });
        for (const part of said?.modelTurn?.parts ?? [])
          if (part.inlineData?.data) emit({ type: 'audio', data: part.inlineData.data });
        if (said?.turnComplete) emit({ type: 'turn_complete' });
        if (msg.toolCall?.functionCalls)
          emit({ type: 'tool_call', calls: msg.toolCall.functionCalls });
      },
      onerror: (err) => emit({ type: 'error', message: `Gemini: ${err.message}` }),
      onclose: (ev) =>
        // 1000 is an ordinary goodbye; anything else carries the reason it stopped.
        ev.code === 1000
          ? emit({ type: 'closed' })
          : emit({ type: 'error', message: `Gemini: ${ev.reason || 'the line dropped.'}` }),
    },
  });
  return {
    audio: (data) =>
      session.sendRealtimeInput({ audio: { data, mimeType: 'audio/pcm;rate=16000' } }),
    text: (text) =>
      session.sendClientContent({
        turns: [{ role: 'user', parts: [{ text }] }],
        turnComplete: true,
      }),
    instruct: (instructions) =>
      session.sendContextUpdate({ systemInstruction: { parts: [{ text: instructions }] } }),
    toolResults: (functionResponses) => session.sendToolResponse({ functionResponses }),
    close: () => session.close(),
  };
}

/** Gemini writes types in capitals ("OBJECT"); JSON Schema, which OpenAI reads, does not. */
function asJsonSchema(value: unknown): unknown {
  return JSON.parse(JSON.stringify(value), (key, v) =>
    key === 'type' && typeof v === 'string' ? v.toLowerCase() : v
  );
}

async function openOpenAI(ask: VoiceRequest, emit: Emit): Promise<VoiceSession> {
  const url = `${OPENAI.replace(/^http/, 'ws')}/realtime?model=${encodeURIComponent(ask.model)}`;
  const ws = new WebSocket(url, {
    headers: { Authorization: `Bearer ${keyFor('openai')}` },
  });
  const send = (event: Record<string, unknown>) => {
    if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(event));
  };
  const fail = (message: string) =>
    emit({ type: 'error', message: `OpenAI: ${message}` });

  let ready = false;
  let problem = '';
  // Your own words are written down after the guide has begun to answer. Hold the guide's
  // text until then, so the conversation reads in the order it was spoken.
  let hearing = false;
  let held = '';
  const release = () => {
    hearing = false;
    if (held) emit({ type: 'output_transcript', text: held });
    held = '';
  };

  ws.on('message', (raw) => {
    const e = JSON.parse(raw.toString());
    switch (e.type) {
      case 'session.created':
        send({
          type: 'session.update',
          session: {
            type: 'realtime',
            output_modalities: ['audio'],
            instructions: ask.instructions,
            tools: ask.tools.map((t) => ({
              type: 'function',
              name: t.name,
              description: t.description,
              parameters: asJsonSchema(t.parameters),
            })),
            audio: {
              input: {
                format: { type: 'audio/pcm', rate: 24000 },
                transcription: { model: 'gpt-transcribe' },
                turn_detection: {
                  type: 'semantic_vad',
                  eagerness: { quick: 'high', normal: 'auto', patient: 'low' }[ask.wait],
                },
              },
              output: {
                format: { type: 'audio/pcm', rate: 24000 },
                voice: ask.voice,
                speed: ask.speed,
              },
            },
          },
        });
        break;
      case 'session.updated':
        if (!ready) emit({ type: 'ready' });
        ready = true;
        break;
      case 'input_audio_buffer.speech_started':
        emit({ type: 'interrupted' });
        break;
      case 'input_audio_buffer.committed':
        hearing = true;
        break;
      case 'conversation.item.input_audio_transcription.completed':
        if (e.transcript) emit({ type: 'input_transcript', text: e.transcript });
        release();
        break;
      case 'conversation.item.input_audio_transcription.failed':
        release();
        break;
      case 'response.output_audio.delta':
        emit({ type: 'audio', data: e.delta });
        break;
      case 'response.output_audio_transcript.delta':
        if (hearing) held += e.delta;
        else emit({ type: 'output_transcript', text: e.delta });
        break;
      case 'response.done': {
        release();
        if (e.response.status === 'failed') {
          fail(e.response.status_details?.error?.message ?? 'the answer failed.');
          break;
        }
        const calls = (e.response.output ?? [])
          .filter((item: { type: string }) => item.type === 'function_call')
          .map((c: { call_id: string; name: string; arguments: string }) => ({
            id: c.call_id,
            name: c.name,
            args: JSON.parse(c.arguments || '{}'),
          }));
        if (calls.length) emit({ type: 'tool_call', calls });
        else emit({ type: 'turn_complete' });
        break;
      }
      case 'error':
        // Most of these leave the conversation running; if it does end, this is why.
        problem = e.error?.message ?? '';
        console.error('[OpenAI voice]', problem);
        if (!ready) fail(problem);
        break;
    }
  });
  ws.on('unexpected-response', (_req, res) => {
    problem =
      res.statusCode === 401
        ? 'it does not accept this key.'
        : `it answered ${res.statusCode}.`;
    ws.terminate();
  });
  ws.on('error', (err) => {
    problem ||= err.message;
  });
  ws.on('close', (code) => {
    if (problem && code !== 1000) fail(problem);
    else emit({ type: 'closed' });
  });

  return {
    audio: (audio) => send({ type: 'input_audio_buffer.append', audio }),
    text: (text) => {
      send({
        type: 'conversation.item.create',
        item: {
          type: 'message',
          role: 'user',
          content: [{ type: 'input_text', text }],
        },
      });
      send({ type: 'response.create' });
    },
    instruct: (instructions) =>
      send({ type: 'session.update', session: { type: 'realtime', instructions } }),
    toolResults: (results) => {
      for (const r of results)
        send({
          type: 'conversation.item.create',
          item: {
            type: 'function_call_output',
            call_id: r.id,
            output: JSON.stringify(r.response),
          },
        });
      send({ type: 'response.create' });
    },
    close: () => ws.close(1000),
  };
}
