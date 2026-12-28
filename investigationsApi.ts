import express from 'express';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const ID = /^[0-9a-f-]{36}$/;
const STORED = /^[0-9a-f-]{36}(\.[a-z0-9]{1,8})?$/;
const LISTS = ['sources', 'dates', 'explanations'];

type Handler = (req: express.Request, res: express.Response) => Promise<void>;
/** Express 4 does not notice a rejected promise, so hand it on. */
const safe =
  (fn: Handler): express.RequestHandler =>
  (req, res, next) => {
    fn(req, res).catch(next);
  };

const missing = (err: unknown) => (err as NodeJS.ErrnoException).code === 'ENOENT';

/**
 * Investigations live as plain files: one folder each, with `investigation.json` and the
 * documents attached to it. Deleting one moves its folder to `deleted`.
 */
export function investigationsApi(root: string): express.Router {
  const api = express.Router();
  const folder = (id: string) => path.join(root, id);
  const record = (id: string) => path.join(root, id, 'investigation.json');

  // Private notes and scans: only this computer, unless the owner says otherwise.
  api.use((req, res, next) => {
    const from = (req.socket.remoteAddress ?? '').replace(/^::ffff:/, '');
    if (
      process.env.SHARE_INVESTIGATIONS === '1' ||
      from === '::1' ||
      from.startsWith('127.')
    ) {
      next();
      return;
    }
    res
      .status(403)
      .json({ error: 'Investigations open only on the computer that runs the app.' });
  });
  // Another website open in the same browser must not be able to write here.
  api.use((req, res, next) => {
    const origin = req.headers.origin;
    const own = [`http://${req.headers.host}`, `https://${req.headers.host}`];
    if (req.method !== 'GET' && origin && !own.includes(origin)) {
      res.status(403).json({ error: 'Investigations can only be changed from the app.' });
      return;
    }
    next();
  });
  api.param('id', (_req, res, next, id: string) => {
    if (ID.test(id)) next();
    else res.status(404).json({ error: 'No such investigation.' });
  });

  api.get(
    '/',
    safe(async (_req, res) => {
      const names = await fs.readdir(root).catch((err) => {
        if (missing(err)) return [] as string[];
        throw err;
      });
      const all = await Promise.all(
        names
          .filter((n) => ID.test(n))
          .map(async (n) => {
            try {
              return JSON.parse(await fs.readFile(record(n), 'utf8'));
            } catch (err) {
              // One damaged record must not hide the others.
              console.error('Investigations: cannot read', record(n), err);
              return null;
            }
          })
      ).then((read) => read.filter(Boolean));
      all.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
      res.json(all);
    })
  );

  api.put(
    '/:id',
    express.json({ limit: '5mb' }),
    safe(async (req, res) => {
      const { id } = req.params;
      const body = req.body;
      if (
        body?.id !== id ||
        !body.finding ||
        !LISTS.every((k) => Array.isArray(body[k]))
      ) {
        res.status(400).json({ error: 'That is not a complete investigation.' });
        return;
      }
      // The writer names the version it started from, so an old window cannot undo a newer one.
      const now = await fs.readFile(record(id), 'utf8').catch((err) => {
        if (missing(err)) return null;
        throw err;
      });
      if (now !== null && JSON.parse(now).updatedAt !== req.headers['x-based-on']) {
        res.status(409).json({
          error:
            'This was changed in another window. Copy what you typed here, then reload the page.',
        });
        return;
      }
      await fs.mkdir(folder(id), { recursive: true });
      // Write beside it and swap, so a crash never leaves half a file. Each write has its own name.
      const draft = `${record(id)}.${randomUUID()}`;
      await fs.writeFile(draft, JSON.stringify(body, null, 2));
      await fs.rename(draft, record(id));
      res.json({ ok: true });
    })
  );

  api.delete(
    '/:id',
    safe(async (req, res) => {
      await fs.mkdir(path.join(root, 'deleted'), { recursive: true });
      await fs.rename(folder(req.params.id), path.join(root, 'deleted', req.params.id));
      res.json({ ok: true });
    })
  );

  api.post(
    '/:id/files',
    express.raw({ type: () => true, limit: '100mb' }),
    safe(async (req, res) => {
      if (!Buffer.isBuffer(req.body) || req.body.length === 0) {
        res.status(400).json({ error: 'That file is empty.' });
        return;
      }
      const name = path.basename(String(req.query.name ?? 'document'));
      const ext = path.extname(name).toLowerCase();
      const stored = randomUUID() + (/^\.[a-z0-9]{1,8}$/.test(ext) ? ext : '');
      await fs.access(record(req.params.id));
      await fs.writeFile(path.join(folder(req.params.id), stored), req.body);
      res.json({ stored, name, size: req.body.length });
    })
  );

  api.get('/:id/files/:stored', (req, res) => {
    if (!STORED.test(req.params.stored)) {
      res.status(404).end();
      return;
    }
    // A saved web page may be read here but never run as part of the app. The browser's own PDF
    // reader does not open inside a sandbox, and a PDF cannot act as the app.
    if (!req.params.stored.endsWith('.pdf'))
      res.setHeader('Content-Security-Policy', 'sandbox');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(path.join(folder(req.params.id), req.params.stored));
  });

  api.use(
    (
      err: Error & { status?: number },
      _req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (res.headersSent) return next(err);
      if (missing(err)) res.status(404).json({ error: 'No such investigation.' });
      else {
        console.error('Investigations:', err);
        res.status(err.status ?? 500).json({
          error:
            err.status === 413 ? 'That file is over 100 MB.' : 'Could not save to disk.',
        });
      }
    }
  );
  return api;
}
