/**
 * Razorpay used directly by the website, for when the app is not connected
 * (see saasConfigured). Env: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET. Test-mode
 * keys work before the Razorpay account is activated.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';
import { OFFER } from './offer';

export type Plan = 'first' | 'renewal';

export const PLANS: Record<Plan, { amount: number; label: string; note: string }> = {
  first: { amount: OFFER.firstPayment, label: 'RisePledge software + first year hosting', note: 'One-time. Setup, free training and 1 year of free feature updates.' },
  renewal: { amount: OFFER.renewal, label: 'RisePledge yearly hosting renewal', note: 'For existing customers, from the second year.' },
};

export function razorpayConfigured(): boolean {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export async function createRazorpayOrder(amountRupees: number, receipt: string, notes: Record<string, string>) {
  const id = process.env.RAZORPAY_KEY_ID || '';
  const secret = process.env.RAZORPAY_KEY_SECRET || '';
  const res = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString('base64')}`,
    },
    body: JSON.stringify({ amount: Math.round(amountRupees * 100), currency: 'INR', receipt, notes }),
    cache: 'no-store',
  });
  const data = (await res.json().catch(() => ({}))) as { id?: string; amount?: number; error?: { description?: string } };
  if (!res.ok || !data.id) {
    console.error('[razorpay] order failed', res.status, data.error);
    throw new Error('Could not start the payment. Please try again in a minute.');
  }
  return { orderId: data.id, amountPaise: data.amount!, keyId: id };
}

/** Razorpay's checkout signature: HMAC-SHA256 of "order_id|payment_id" with the key secret. */
export function validPaymentSignature(orderId: string, paymentId: string, signature: string): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET || '';
  if (!secret || !orderId || !paymentId || !signature) return false;
  const expected = createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
