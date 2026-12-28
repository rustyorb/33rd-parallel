import { useCallback, useEffect, useRef, useState } from 'react';
import { Finding, Investigation, SourceDocument } from '../types/investigation';
import { openInvestigation } from '../utils/investigations';

const API = '/api/investigations';

async function call(url: string, init?: RequestInit) {
  const res = await fetch(url, init).catch(() => {
    throw new Error('The app’s server is not answering.');
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.error ?? `The server answered ${res.status}.`);
  return body;
}

/** Investigations, kept as files on the computer that runs the app and saved as you type. */
export function useInvestigations() {
  const [items, setItems] = useState<Investigation[]>([]);
  const [status, setStatus] = useState<'loading' | 'saved' | 'saving' | 'error'>(
    'loading'
  );
  const [error, setError] = useState('');
  const latest = useRef(items);
  const unsaved = useRef(new Set<string>());
  /** The version of each investigation that is on the disk, as far as this window knows. */
  const onDisk = useRef(new Map<string, string>());
  const timer = useRef<number | undefined>(undefined);
  // One request at a time: an older version never lands on a newer one, and the list is never
  // read while something is still being written.
  const queue = useRef(Promise.resolve());
  const inTurn = useCallback((job: () => Promise<void>) => {
    queue.current = queue.current.then(job);
    return queue.current;
  }, []);

  const set = useCallback((next: Investigation[]) => {
    latest.current = next;
    setItems(next);
  }, []);
  const fail = useCallback((err: unknown) => {
    setStatus('error');
    setError((err as Error).message);
  }, []);

  const reload = useCallback(
    () =>
      inTurn(async () => {
        try {
          const stored: Investigation[] = await call(API);
          for (const i of stored) {
            if (!unsaved.current.has(i.id)) onDisk.current.set(i.id, i.updatedAt);
          }
          // Keep anything not yet written over what the disk has.
          const mine = latest.current.filter((i) => unsaved.current.has(i.id));
          const ids = new Set(mine.map((i) => i.id));
          set([...mine, ...stored.filter((i) => !ids.has(i.id))]);
          if (!mine.length) setStatus('saved');
        } catch (err) {
          fail(err);
        }
      }),
    [inTurn, set, fail]
  );
  useEffect(() => {
    void reload();
  }, [reload]);

  const flush = useCallback(() => {
    window.clearTimeout(timer.current);
    return inTurn(async () => {
      for (const id of [...unsaved.current]) {
        const item = latest.current.find((i) => i.id === id);
        unsaved.current.delete(id);
        if (!item) continue;
        try {
          await call(`${API}/${id}`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              'X-Based-On': onDisk.current.get(id) ?? '',
            },
            body: JSON.stringify(item),
          });
          onDisk.current.set(id, item.updatedAt);
        } catch (err) {
          unsaved.current.add(id);
          fail(err);
          return;
        }
      }
      if (!unsaved.current.size) setStatus('saved');
    });
  }, [inTurn, fail]);

  const save = useCallback(
    (item: Investigation) => {
      const next = { ...item, updatedAt: new Date().toISOString() };
      const known = latest.current.some((i) => i.id === item.id);
      set(
        known
          ? latest.current.map((i) => (i.id === item.id ? next : i))
          : [next, ...latest.current]
      );
      unsaved.current.add(item.id);
      setStatus('saving');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, 500);
    },
    [set, flush]
  );

  /** Changes the newest copy, whatever was on screen when the change began. */
  const change = useCallback(
    (id: string, part: (now: Investigation) => Partial<Investigation>) => {
      const now = latest.current.find((i) => i.id === id);
      if (now) save({ ...now, ...part(now) });
    },
    [save]
  );

  // Leaving the page with something unwritten asks first, and writes it meanwhile.
  useEffect(() => {
    const leaving = (e: BeforeUnloadEvent) => {
      if (!unsaved.current.size) return;
      void flush();
      e.preventDefault();
    };
    window.addEventListener('beforeunload', leaving);
    return () => window.removeEventListener('beforeunload', leaving);
  }, [flush]);

  const open = useCallback(
    (finding: Finding): Investigation => {
      const item = openInvestigation(finding);
      save(item);
      void flush();
      return item;
    },
    [save, flush]
  );

  const remove = useCallback(
    async (id: string) => {
      void flush();
      await inTurn(async () => {
        try {
          await call(`${API}/${id}`, { method: 'DELETE' });
          set(latest.current.filter((i) => i.id !== id));
        } catch (err) {
          fail(err);
        }
      });
    },
    [inTurn, set, flush, fail]
  );

  const attach = useCallback(
    async (id: string, file: File): Promise<SourceDocument['file'] | null> => {
      try {
        await flush();
        return await call(`${API}/${id}/files?name=${encodeURIComponent(file.name)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: file,
        });
      } catch (err) {
        fail(err);
        return null;
      }
    },
    [flush, fail]
  );

  return { items, status, error, change, open, remove, attach, retry: flush, reload };
}

export const documentUrl = (id: string, stored: string) => `${API}/${id}/files/${stored}`;
