'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { OFFER, inr } from '@/lib/offer';
import { track } from '@/lib/pixel';

/**
 * Pay page while the website is not connected to the app. Only the one-time
 * purchase is sold here: whether a shop owes ₹6,000 or a renewal depends on its
 * record in the app, so renewals wait for the Shop ID page (PayForm), which
 * works the amount out by itself once the app is connected.
 */

interface Order {
  orderId: string;
  amountPaise: number;
  keyId: string;
  amount: number;
  label: string;
  name: string;
  email: string;
  mobile: string;
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
type RazorpayCtor = new (opts: Record<string, unknown>) => { open(): void; on(ev: string, cb: (r: { error?: { description?: string } }) => void): void };

const field =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200';
const label = 'block text-sm font-semibold text-slate-700 mb-1';

export default function SimplePayForm({ ready }: { ready: boolean }) {
  const [form, setForm] = useState({ name: '', shopName: '', mobile: '', email: '', city: '' });
  const [paid, setPaid] = useState<{ amount: number; paymentId: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sdkReady, setSdkReady] = useState(false);

  useEffect(() => {
    if ((window as unknown as { Razorpay?: unknown }).Razorpay) setSdkReady(true);
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function start(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const Razorpay = (window as unknown as { Razorpay?: RazorpayCtor }).Razorpay;
    if (!Razorpay) {
      setError('Payment window is still loading. Please try again in a moment.');
      return;
    }
    setBusy(true);
    let order: Order;
    try {
      const res = await fetch('/api/pay/simple/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'Could not start the payment.');
      order = d;
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
      return;
    }
    setBusy(false);
    track('InitiateCheckout', { value: order.amount, currency: 'INR', num_items: 1 });

    const rzp = new Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amountPaise,
      currency: 'INR',
      name: 'Rise Again Web Technologies',
      description: order.label,
      prefill: { name: order.name, email: order.email, contact: `+91${order.mobile}` },
      theme: { color: '#0b57d0' },
      handler: async (resp: RazorpayResponse) => {
        setBusy(true);
        try {
          const res = await fetch('/api/pay/simple/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resp),
          });
          const d = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(d.error || 'Payment could not be confirmed.');
          setPaid({ amount: d.amount || order.amount, paymentId: d.paymentId });
          track('Purchase', { value: order.amount, currency: 'INR', content_name: 'Pawn broker software' }, resp.razorpay_payment_id);
        } catch (err) {
          setError(`${(err as Error).message}`);
        } finally {
          setBusy(false);
        }
      },
    });
    rzp.on('payment.failed', (r) => setError(r.error?.description || 'Payment failed. Please try again.'));
    rzp.open();
  }

  if (paid) {
    return (
      <div className="bg-white rounded-2xl shadow-card p-6 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="mt-3 text-xl font-extrabold text-slate-900">Payment received, thank you!</h1>
        <p className="text-sm text-slate-600">பணம் பெறப்பட்டது, நன்றி!</p>
        <div className="mt-4 rounded-xl bg-brand-50 border border-brand-100 p-4 text-sm text-slate-700 space-y-1">
          <div><b>{inr(paid.amount)}</b> for RisePledge</div>
          <div className="text-xs text-slate-500">Payment ID: {paid.paymentId}</div>
        </div>
        <p className="mt-4 text-sm text-slate-700">
          Our team will call you within 24 hours to set up your shop, give you your Shop ID and login, and start your training.
        </p>
        <p className="text-xs text-slate-500 mt-3">Razorpay will email your receipt. Need a GST invoice? Call {OFFER.phone}.</p>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onLoad={() => setSdkReady(true)} />
      <form onSubmit={start} className="bg-white rounded-2xl shadow-card p-6 space-y-4">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Pay for RisePledge</h1>
          <p className="text-sm text-slate-500">Pawn broker software / ஆன்லைனில் செலுத்துங்கள்</p>
        </div>

        <div className="rounded-xl border-2 border-brand-500 bg-brand-50 p-4">
          <div className="flex justify-between gap-2">
            <span className="font-bold text-slate-900">RisePledge software <span className="text-xs font-normal text-slate-500">மென்பொருள்</span></span>
            <span className="text-xl font-extrabold text-slate-900">{inr(OFFER.firstPayment)}</span>
          </div>
          <p className="text-xs text-slate-600 mt-1">One-time. Setup, free unlimited training, the first year of hosting and 1 year of free feature updates. GST included.</p>
          <p className="text-xs text-slate-500 mt-1">From the second year: {inr(OFFER.renewal)}/year hosting.</p>
        </div>

        <div>
          <label className={label}>Your name <span className="text-xs font-normal text-slate-500">உங்கள் பெயர்</span></label>
          <input className={field} value={form.name} onChange={set('name')} autoComplete="name" required maxLength={80} />
        </div>
        <div>
          <label className={label}>Shop name <span className="text-xs font-normal text-slate-500">கடையின் பெயர்</span></label>
          <input className={field} value={form.shopName} onChange={set('shopName')} autoComplete="organization" required maxLength={80} />
        </div>
        <div>
          <label className={label}>Mobile <span className="text-xs font-normal text-slate-500">மொபைல் எண்</span></label>
          <div className="flex gap-2">
            <span className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 font-semibold text-slate-700">+91</span>
            <input className={field} value={form.mobile} onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value.replace(/[^\d ]/g, '') }))} inputMode="numeric" autoComplete="tel-national" required />
          </div>
        </div>
        <div>
          <label className={label}>Email <span className="text-xs font-normal text-slate-500">for the receipt</span></label>
          <input className={field} type="email" value={form.email} onChange={set('email')} autoComplete="email" required maxLength={120} />
        </div>
        <div>
          <label className={label}>Town / city</label>
          <input className={field} value={form.city} onChange={set('city')} autoComplete="address-level2" maxLength={80} />
        </div>

        {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}

        {ready ? (
          <button disabled={busy || !sdkReady} className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60">
            {busy ? 'Please wait…' : `Pay ${inr(OFFER.firstPayment)}`}
          </button>
        ) : (
          <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
            Online payment is opening soon. To pay now, call <a href={OFFER.phoneHref} className="font-bold underline">{OFFER.phone}</a>.
          </p>
        )}

        <p className="text-[11px] text-slate-400 text-center">Secure payment by Razorpay · UPI, cards, net banking</p>
        <p className="text-[11px] text-slate-400 text-center">
          By paying you agree to our <Link href="/terms" className="underline">Terms</Link> and{' '}
          <Link href="/refund-policy" className="underline">Refund Policy</Link> (payments are non-refundable).
        </p>
        <p className="text-xs text-slate-500 text-center">
          Already a customer and need to renew? Call <a href={OFFER.phoneHref} className="text-brand-600 underline">{OFFER.phone}</a>.
          <br />
          Want to try it first? <Link href="/risepledge/free-trial" className="text-brand-600 underline">Get the free trial</Link>
        </p>
      </form>
    </>
  );
}
