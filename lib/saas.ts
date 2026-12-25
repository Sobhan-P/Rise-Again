/**
 * Calls to the Rise Again Gold Loan app (rise-again-saas) from this website's
 * server. The shared secret never reaches the browser.
 *
 * Env: SAAS_API_URL (e.g. https://app.riseagaintech.com), SAAS_API_SECRET
 * (same value as WEBSITE_API_SECRET in the app).
 */
import type { NextRequest } from 'next/server';

export class SaasError extends Error {
  constructor(message: string, public status: number, public data: Record<string, unknown> = {}) {
    super(message);
  }
}

/**
 * Is the website connected to the app? When not, the free trial page saves a
 * request for a call back and the pay page takes payments by itself.
 */
export function saasConfigured(): boolean {
  return Boolean(process.env.SAAS_API_URL && process.env.SAAS_API_SECRET);
}

export function clientIp(req: NextRequest): string {
  return (
    req.headers.get('x-nf-client-connection-ip') ||
    (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    req.headers.get('x-real-ip') ||
    ''
  );
}

export async function callSaas<T = Record<string, unknown>>(path: string, body: unknown, ip = ''): Promise<T> {
  const base = (process.env.SAAS_API_URL || '').replace(/\/$/, '');
  const secret = process.env.SAAS_API_SECRET || '';
  if (!base || !secret) {
    throw new SaasError('Online registration is not set up yet. Please call +91 75300 58236.', 503);
  }
  let res: Response;
  try {
    res = await fetch(`${base}/api/public/web/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-website-key': secret, 'x-client-ip': ip },
      body: JSON.stringify(body),
      cache: 'no-store',
    });
  } catch (e) {
    console.error('[saas] unreachable', path, e);
    throw new SaasError('Our server is busy. Please try again in a minute.', 502);
  }
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) throw new SaasError(String(data.error || 'Something went wrong. Please try again.'), res.status, data);
  return data as T;
}
