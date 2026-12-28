import type { Request } from 'express';

export function fromThisComputer(req: Request): boolean {
  const from = (req.socket.remoteAddress ?? '').replace(/^::ffff:/, '');
  return from === '::1' || from.startsWith('127.');
}

/** False when another website, open in the same browser, is the one asking. */
export function fromTheApp(headers: { origin?: string; host?: string }): boolean {
  const { origin, host } = headers;
  return !origin || origin === `http://${host}` || origin === `https://${host}`;
}
