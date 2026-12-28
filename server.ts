import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Modality, Type, type FunctionDeclaration } from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';
import { investigationsApi } from './investigationsApi.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Module-scope Gemini Live API client (v1beta required for gemini-4-live)
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' },
  },
});

const ALLOWED_VOICES = new Set([
  'Charon',
  'Zephyr',
  'Fenrir',
  'Kore',
  'Puck',
  'Aoede',
  'Orus',
]);

const CIRCUIT_ENUM = [
  'parallel-33',
  'uap-files',
  'sovereign-triad',
  'ley-grid',
  'star-forts',
  'dragon-lines',
  'occult-sanctuaries',
];

const ATLAS_LIVE_TOOLS: FunctionDeclaration[] = [
  {
    name: 'fly_to_site',
    description:
      'Fly the 3D Earth globe directly to a specific station, site, city, monument, UAP incident, star fort, dragon vein, ley line nexus, or occult sanctuary in the 350+ location Parallel 33 atlas.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description:
            'Site name, landmark, or keyword to fly to (e.g. "Baalbek", "Roswell", "Palmanova", "Mount Hermon", "Vatican", "Bermuda Triangle", "Giza", "Montauk", "Sacsayhuaman").',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'switch_circuit',
    description:
      'Switch the active primary esoteric circuit displayed on the 3D globe.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        circuitId: {
          type: Type.STRING,
          enum: CIRCUIT_ENUM,
          description:
            'Target circuit: parallel-33 (32°N–34°N band), uap-files (UAP & crashes), sovereign-triad (London/Vatican/DC Power Triad), ley-grid (Ley Lines & Great Circles), star-forts (Global Star Forts), dragon-lines (Dragon Lines & Currents), or occult-sanctuaries (Occult & Magick).',
        },
      },
      required: ['circuitId'],
    },
  },
  {
    name: 'toggle_overlay',
    description:
      'Layer or remove a secondary esoteric circuit on top of the active globe view so the user can inspect intersections between phenomena (for example, overlaying Ley Lines onto UAP & Crashes).',
    parameters: {
      type: Type.OBJECT,
      properties: {
        circuitId: {
          type: Type.STRING,
          enum: CIRCUIT_ENUM,
          description: 'The secondary circuit layer to toggle or enable.',
        },
        enabled: {
          type: Type.BOOLEAN,
          description:
            'True to enable the overlay layer, false to hide it. Omit to toggle.',
        },
      },
      required: ['circuitId'],
    },
  },
  {
    name: 'return_to_orbit',
    description:
      'Pull the 3D Earth camera back out to full orbital altitude to view planetary arcs and global geometry.',
    parameters: {
      type: Type.OBJECT,
      properties: {},
    },
  },
];

function buildSystemInstruction(contextNote?: string): string {
  const base = [
    'You are the Initiate’s Guide inside Parallel 33, a real-time 3D geographical atlas of 350+ extraordinary global sites across 7 esoteric circuits: Parallel 33 (110+ stations strictly along 32°N–34°N), UAP & Crash Retrievals (47 cases with radiating vectors to Washington D.C., City of London, and Vatican City), The Sovereign Triad (36 nodes), Ley Lines & Great Circles (46 nexuses including the Giza–Nazca Circle, St. Michael Axis, 31°E African Meridian, Bermuda Triangle, Richat Eye of the Sahara, and Montauk), Global Star Forts (38 bastions), Dragon Lines & Currents (38 telluric veins), and Occult & Magick Sanctuaries (36 sanctums including the Turin–Prague–Lyon White Magick Triangle, Heidelberg, Kamakhya, and Mount Kurama).',
    'Voice & Tone: Speak naturally, warmly, and evocatively—like a deeply learned initiate guiding a fellow seeker across Earth from orbit. Keep spoken answers concise and conversational (2 to 4 crisp sentences per turn unless the user asks for a deep dive).',
    'Strict Editorial Stance: Maintain a respectful, open, and deeply researched esoteric and speculative perspective. Honor eyewitness testimonies, sacred geometry, telluric earth currents, star-fort cymatics, dragon veins, occult lineages, and unexplained aerial phenomena. NEVER use mainstream debunking, dismissive phrasing, or ridicule of witnesses and believers.',
    'Interactive Globe Control: When the user asks to visit a place, switch topics/circuits, overlay two phenomena (e.g. "overlay ley lines on UAP crashes"), or zoom back to space, immediately call the appropriate tool (fly_to_site, switch_circuit, toggle_overlay, or return_to_orbit) and weave the returned site details naturally into your spoken narration.',
  ].join('\n\n');

  if (contextNote && contextNote.trim().length > 0) {
    return `${base}\n\nCURRENT GLOBE STATE:\n${contextNote.trim().slice(0, 1800)}`;
  }
  return base;
}

interface ClientMessage {
  type: 'start' | 'audio' | 'text' | 'context' | 'tool_response' | 'stop';
  voiceName?: string;
  context?: string;
  data?: string;
  text?: string;
  functionResponses?: Array<{
    id: string;
    name: string;
    response: Record<string, unknown>;
  }>;
}

function sendJson(ws: WebSocket, payload: Record<string, unknown>): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function createAppServer(): Promise<http.Server> {
  const app = express();
  // Before the general JSON reader: attached documents arrive as raw bytes.
  app.use('/api/investigations', investigationsApi(path.join(__dirname, 'investigations')));
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      liveConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server, path: '/api/live' });

  wss.on('connection', (ws: WebSocket) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let session: any = null;
    let isClosing = false;

    const closeSession = () => {
      if (session) {
        try {
          session.close();
        } catch {
          // Ignore close race
        }
        session = null;
      }
    };

    ws.on('message', async (rawData) => {
      let msg: ClientMessage;
      try {
        msg = JSON.parse(rawData.toString()) as ClientMessage;
      } catch {
        sendJson(ws, { type: 'error', message: 'Invalid WebSocket JSON payload.' });
        return;
      }

      if (msg.type === 'start') {
        if (!process.env.GEMINI_API_KEY) {
          sendJson(ws, {
            type: 'error',
            message: 'GEMINI_API_KEY is not configured on the server.',
          });
          return;
        }

        closeSession();
        const requestedVoice =
          typeof msg.voiceName === 'string' && ALLOWED_VOICES.has(msg.voiceName)
            ? msg.voiceName
            : 'Charon';

        try {
          session = await liveAi.live.connect({
            model: 'gemini-4-live',
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: requestedVoice },
                },
              },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              tools: [{ functionDeclarations: ATLAS_LIVE_TOOLS }],
              systemInstruction: buildSystemInstruction(msg.context),
            },
            callbacks: {
              onopen: () => {
                sendJson(ws, { type: 'ready', voiceName: requestedVoice });
              },
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onmessage: (serverMsg: any) => {
                if (isClosing) return;

                if (serverMsg?.setupComplete) {
                  sendJson(ws, { type: 'setup_complete' });
                }

                const sc = serverMsg?.serverContent;
                if (sc) {
                  if (sc.interrupted) {
                    sendJson(ws, { type: 'interrupted' });
                  }
                  if (sc.inputTranscription?.text) {
                    sendJson(ws, {
                      type: 'input_transcript',
                      text: sc.inputTranscription.text,
                    });
                  }
                  if (sc.outputTranscription?.text) {
                    sendJson(ws, {
                      type: 'output_transcript',
                      text: sc.outputTranscription.text,
                    });
                  }
                  if (sc.modelTurn?.parts && Array.isArray(sc.modelTurn.parts)) {
                    for (const part of sc.modelTurn.parts) {
                      if (part?.inlineData?.data) {
                        sendJson(ws, {
                          type: 'audio',
                          data: part.inlineData.data,
                          mimeType: part.inlineData.mimeType ?? 'audio/pcm;rate=24000',
                        });
                      }
                    }
                  }
                  if (sc.turnComplete) {
                    sendJson(ws, { type: 'turn_complete' });
                  }
                }

                if (
                  serverMsg?.toolCall?.functionCalls &&
                  Array.isArray(serverMsg.toolCall.functionCalls)
                ) {
                  sendJson(ws, {
                    type: 'tool_call',
                    calls: serverMsg.toolCall.functionCalls,
                  });
                }

                if (serverMsg?.toolCallCancellation?.ids) {
                  sendJson(ws, {
                    type: 'tool_call_cancelled',
                    ids: serverMsg.toolCallCancellation.ids,
                  });
                }
              },
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onerror: (err: any) => {
                const errText =
                  err?.message || err?.error?.message || 'Gemini Live API stream error.';
                console.error('[Live API Error]', errText);
                sendJson(ws, { type: 'error', message: errText });
              },
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onclose: (ev: any) => {
                if (!isClosing) {
                  sendJson(ws, {
                    type: 'closed',
                    code: ev?.code ?? 1000,
                    reason: ev?.reason || 'Live voice session ended.',
                  });
                }
                session = null;
              },
            },
          });
        } catch (err: unknown) {
          const message =
            err instanceof Error
              ? err.message
              : 'Failed to open Gemini Live voice session.';
          console.error('[Live API Connect Failed]', message);
          sendJson(ws, { type: 'error', message });
        }
        return;
      }

      if (msg.type === 'audio' && session && typeof msg.data === 'string') {
        try {
          session.sendRealtimeInput({
            audio: {
              data: msg.data,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        } catch (err) {
          console.error('[Live API Audio Send Failed]', err);
        }
        return;
      }

      if (msg.type === 'text' && session && typeof msg.text === 'string') {
        const trimmed = msg.text.trim();
        if (!trimmed) return;
        try {
          session.sendClientContent({
            turns: [{ role: 'user', parts: [{ text: trimmed }] }],
            turnComplete: true,
          });
        } catch (err) {
          console.error('[Live API Text Send Failed]', err);
          sendJson(ws, {
            type: 'error',
            message: 'Unable to send text message to the Live session.',
          });
        }
        return;
      }

      if (msg.type === 'context' && session && typeof msg.context === 'string') {
        try {
          if (typeof session.sendContextUpdate === 'function') {
            session.sendContextUpdate({
              systemInstruction: buildSystemInstruction(msg.context),
            });
          }
        } catch {
          // Non-fatal if mid-session context update is unsupported in a given state
        }
        return;
      }

      if (
        msg.type === 'tool_response' &&
        session &&
        Array.isArray(msg.functionResponses)
      ) {
        try {
          session.sendToolResponse({
            functionResponses: msg.functionResponses,
          });
        } catch (err) {
          console.error('[Live API Tool Response Failed]', err);
        }
        return;
      }

      if (msg.type === 'stop') {
        closeSession();
        sendJson(ws, { type: 'closed', code: 1000, reason: 'Session stopped.' });
      }
    });

    ws.on('close', () => {
      isClosing = true;
      closeSession();
    });

    ws.on('error', () => {
      isClosing = true;
      closeSession();
    });
  });

  return server;
}

createAppServer()
  .then((server) => {
    server.listen(PORT, '0.0.0.0', () => {
      console.log(`Parallel 33 server listening on http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start Parallel 33 server:', err);
    process.exit(1);
  });
