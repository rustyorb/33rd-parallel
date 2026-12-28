import express from 'express';
import fs from 'node:fs/promises';
import { fromTheApp, fromThisComputer } from './ownComputer.ts';
import { listModels, listVoices, type Provider } from './voice.ts';

const KEYS = {
  openai: 'OPENAI_API_KEY',
  gemini: 'GEMINI_API_KEY',
  maps: 'VITE_GOOGLE_MAPS_API_KEY',
} as const;
type KeyName = keyof typeof KEYS;

/** Writes one line of `.env` and leaves the rest of the file as it is. */
async function saveKey(envFile: string, name: string, value: string): Promise<void> {
  const text = await fs.readFile(envFile, 'utf8').catch((err) => {
    if (err.code === 'ENOENT') return '';
    throw err;
  });
  const line = `${name}="${value}"`;
  const old = new RegExp(`^[ \\t]*(export[ \\t]+)?${name}[ \\t]*=.*$`, 'm');
  const next = old.test(text)
    ? text.replace(old, () => line)
    : `${text}${text && !text.endsWith('\n') ? '\n' : ''}${line}\n`;
  await fs.writeFile(envFile, next);
  process.env[name] = value;
}

/** Keys stay on the server: the page learns only whether each one is there. */
export function settingsApi(envFile: string): express.Router {
  const api = express.Router();

  api.get('/', (req, res) => {
    const has = (k: KeyName) => Boolean(process.env[KEYS[k]]);
    res.json({
      keys: { openai: has('openai'), gemini: has('gemini'), maps: has('maps') },
      canEditKeys: fromThisComputer(req),
    });
  });

  api.get('/voice/:provider', async (req, res) => {
    const provider = req.params.provider as Provider;
    if (provider !== 'openai' && provider !== 'gemini') {
      res.status(404).json({ error: 'No such voice service.' });
      return;
    }
    try {
      const [models, voices] = await Promise.all([
        listModels(provider),
        listVoices(provider),
      ]);
      res.json({ models, voices });
    } catch (err) {
      res.status(502).json({ error: (err as Error).message });
    }
  });

  api.put('/keys/:name', express.json(), async (req, res) => {
    if (!fromThisComputer(req) || !fromTheApp(req.headers)) {
      res
        .status(403)
        .json({ error: 'Keys can only be changed on the computer that runs the app.' });
      return;
    }
    const name = req.params.name;
    if (!Object.hasOwn(KEYS, name)) {
      res.status(404).json({ error: 'No such key.' });
      return;
    }
    const value = String(req.body?.value ?? '').trim();
    if (value && !/^[\w.-]{16,}$/.test(value)) {
      res.status(400).json({
        error:
          'That does not look like a key. Paste only the key, without spaces or quotes.',
      });
      return;
    }
    try {
      await saveKey(envFile, KEYS[name as KeyName], value);
      res.json({ ok: true });
    } catch (err) {
      console.error('Settings: cannot write', envFile, err);
      res.status(500).json({ error: 'Could not write the .env file.' });
    }
  });

  return api;
}
