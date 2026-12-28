import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Type, type FunctionDeclaration } from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';
import { investigationsApi } from './investigationsApi.ts';
import { fromTheApp } from './ownComputer.ts';
import { settingsApi } from './settingsApi.ts';
import {
  openVoice,
  type Provider,
  type ToolResult,
  type VoiceSession,
  type Wait,
} from './voice.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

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
      'Fly the 3D Earth globe directly to a specific station, site, city, monument, UAP incident, star fort, dragon vein, ley line nexus, or occult sanctuary in the Parallel 33 atlas.',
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

const GUIDE = [
  'You are the Initiate’s Guide inside Parallel 33, a real-time 3D geographical atlas of extraordinary places in 7 esoteric circuits: Parallel 33 (stations strictly along 32°N–34°N), UAP & Crash Retrievals (cases with radiating vectors to Washington D.C., City of London, and Vatican City), The Sovereign Triad, Ley Lines & Great Circles (including the Giza–Nazca Circle, St. Michael Axis, 31°E African Meridian, Bermuda Triangle, Richat Eye of the Sahara, and Montauk), Global Star Forts, Dragon Lines & Currents, and Occult & Magick Sanctuaries (including the Turin–Prague–Lyon White Magick Triangle, Heidelberg, Kamakhya, and Mount Kurama).',
  'Voice & Tone: Speak naturally, warmly, and evocatively—like a deeply learned initiate guiding a fellow seeker across Earth from orbit. Keep spoken answers concise and conversational (2 to 4 crisp sentences per turn unless the user asks for a deep dive).',
  'Strict Editorial Stance: Maintain a respectful, open, and deeply researched esoteric and speculative perspective. Honor eyewitness testimonies, sacred geometry, telluric earth currents, star-fort cymatics, dragon veins, occult lineages, and unexplained aerial phenomena. NEVER use mainstream debunking, dismissive phrasing, or ridicule of witnesses and believers.',
  'Interactive Globe Control: When the user asks to visit a place, switch topics/circuits, overlay two phenomena (e.g. "overlay ley lines on UAP crashes"), or zoom back to space, immediately call the appropriate tool (fly_to_site, switch_circuit, toggle_overlay, or return_to_orbit) and weave the returned site details naturally into your spoken narration.',
];
const READER = [
  'You are a narrator. Read the text you are given aloud, word for word, from start to finish. Never answer it, and add nothing before or after it.',
];

function buildInstructions(role: string[], style = '', context = ''): string {
  const parts = [...role];
  if (style.trim()) parts.push(`HOW TO SOUND: ${style.trim()}`);
  if (context.trim())
    parts.push(`CURRENT GLOBE STATE:\n${context.trim().slice(0, 4000)}`);
  return parts.join('\n\n');
}

interface ClientMessage {
  type: 'start' | 'audio' | 'text' | 'context' | 'tool_response' | 'stop';
  provider?: Provider;
  model?: string;
  voice?: string;
  speed?: number;
  wait?: Wait;
  /** How the voice should sound, in the listener's own words. */
  style?: string;
  /** Given at the start, the voice reads this aloud instead of holding a conversation. */
  read?: string;
  context?: string;
  data?: string;
  text?: string;
  functionResponses?: ToolResult[];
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
  app.use('/api/settings', settingsApi(path.join(__dirname, '.env')));
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Google's map code runs in the browser, so its key has to reach the page. Handing it over
  // here, not in the build, lets a key saved in Settings work after a reload.
  app.get('/config.js', (_req, res) => {
    const key = process.env.VITE_GOOGLE_MAPS_API_KEY ?? '';
    res
      .type('js')
      .set('Cache-Control', 'no-store')
      .send(`window.GOOGLE_MAPS_API_KEY = ${JSON.stringify(key)};`);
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
  const wss = new WebSocketServer({
    server,
    path: '/api/live',
    // Another website open in the same browser must not be able to spend your credits.
    verifyClient: ({ req }: { req: http.IncomingMessage }) => fromTheApp(req.headers),
  });

  wss.on('connection', (ws: WebSocket) => {
    let session: VoiceSession | null = null;
    let role = GUIDE;
    let style = '';

    const closeSession = () => {
      session?.close();
      session = null;
    };

    ws.on('message', async (rawData) => {
      let msg: ClientMessage;
      try {
        msg = JSON.parse(rawData.toString()) as ClientMessage;
      } catch {
        sendJson(ws, { type: 'error', message: 'Invalid WebSocket JSON payload.' });
        return;
      }

      try {
        if (msg.type === 'start') {
          closeSession();
          const { read } = msg;
          role = read ? READER : GUIDE;
          style = msg.style ?? '';
          const provider = msg.provider === 'openai' ? 'openai' : 'gemini';
          // Say so only when the line is truly open: anything sent before that is lost.
          let ready = false;
          const begin = () => {
            if (!ready || !session) return;
            sendJson(ws, { type: 'ready' });
            if (read) session.text(read);
          };
          const opened = await openVoice(
            provider,
            {
              model: msg.model ?? '',
              voice: msg.voice ?? '',
              speed: msg.speed ?? 1,
              wait: msg.wait ?? 'normal',
              tools: read ? [] : ATLAS_LIVE_TOOLS,
              instructions: buildInstructions(role, style, msg.context),
            },
            (event) => {
              if (event.type === 'ready') {
                ready = true;
                begin();
              } else sendJson(ws, event);
            }
          );
          // The listener may have hung up while the line was opening.
          if (ws.readyState !== WebSocket.OPEN) {
            opened.close();
            return;
          }
          session = opened;
          begin();
        } else if (msg.type === 'stop') {
          closeSession();
          sendJson(ws, { type: 'closed' });
        } else if (!session) {
          return;
        } else if (msg.type === 'audio' && msg.data) {
          session.audio(msg.data);
        } else if (msg.type === 'text' && msg.text?.trim()) {
          session.text(msg.text.trim());
        } else if (msg.type === 'context') {
          session.instruct(buildInstructions(role, style, msg.context));
        } else if (msg.type === 'tool_response' && msg.functionResponses) {
          session.toolResults(msg.functionResponses);
        }
      } catch (err) {
        const message = (err as Error).message;
        console.error('[Voice]', msg.type, message);
        sendJson(ws, { type: 'error', message });
      }
    });

    ws.on('close', closeSession);
    ws.on('error', closeSession);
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
