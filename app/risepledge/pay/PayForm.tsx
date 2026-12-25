'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { useSearchParams } from 'next/navigation';
import { OFFER, inr } from '@/lib/offer';
import { track } from '@/lib/pixel';

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || '').replace(/\/$/, '');

interface Order {
  orderId: string;
  amountPaise: number;
  keyId: string;
  charge: { kind: 'first' | 'renewal'; base: number; gst: number; total: number; gstRate: number };
  shopName: string;
  ownerName: string;
  email: string;
  mobile: string;
  endsAt: string;
}

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}
type RazorpayCtor = new (opts: Record<string, unknown>) => { open(): void; on(ev: string, cb: (r: { error?: { description?: string } }) => void): void };

const field =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200';
const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function PayForm() {
  const params = useSearchParams();
  const [shopCode, setShopCode] = useState('');
  const [mobile, setMobile] = useState('');
  const [order, setOrder] = useState<Order | null>(null);
  const [paid, setPaid] = useState<{ amount: number; paidUntil: string; shopCode: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sdkReady, setSdkReady] = useState(false);

  useEffect(() => {
    const s = params.get('shop');
    if (s) setShopCode(s.replace(/\D/g, '').slice(0, 6));
    if ((window as unknown as { Razorpay?: unknown }).Razorpay) setSdkReady(true);
  }, [params]);

  async function findShop(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/pay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ shopCode, mobile }),
      });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'Could not start the payment.');
      setOrder(d);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function pay() {
    if (!order) return;
    const Razorpay = (window as unknown as { Razorpay?: RazorpayCtor }).Razorpay;
    if (!Razorpay) {
      setError('Payment window is still loading. Please try again in a moment.');
      return;
    }
    setError('');
    track('InitiateCheckout', { value: order.charge.total, currency: 'INR', num_items: 1 });
    const rzp = new Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amountPaise,
      currency: 'INR',
      name: 'Rise Again Web Technologies',
      description: order.charge.kind === 'first' ? 'RisePledge + 1 year hosting' : 'RisePledge yearly hosting renewal',
      prefill: { name: order.ownerName, email: order.email, contact: `+91${order.mobile}` },
      notes: { shopCode },
      theme: { color: '#2563eb' },
      handler: async (resp: RazorpayResponse) => {
        setBusy(true);
        try {
          const res = await fetch('/api/pay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(resp),
          });
          const d = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(d.error || 'Payment could not be confirmed.');
          setPaid(d);
          track('Purchase', { value: d.amount, currency: 'INR', content_name: d.kind === 'first' ? 'Pawn broker software' : 'Hosting renewal' }, resp.razorpay_payment_id);
        } catch (err) {
          setError(`${(err as Error).message} If money was deducted, it will be applied automatically within a few minutes. Call ${OFFER.phone} if not.`);
        } finally {
          setBusy(false);
        }
      },
    });
    rzp.on('payment.failed', (r) => setError(r.error?.description || 'Payment failed. Please try again.'));
    rzp.open();
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" onLoad={() => setSdkReady(true)} />
      <div className="bg-white rounded-2xl shadow-card p-6">
        {paid ? (
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="mt-3 text-xl font-extrabold text-slate-900">Payment received — thank you!</h1>
            <p className="text-sm text-slate-600">பணம் பெறப்பட்டது, நன்றி!</p>
            <div className="mt-4 rounded-xl bg-brand-50 border border-brand-100 p-4 text-sm text-slate-700">
              <div>{inr(paid.amount)} paid for Shop ID <b>{paid.shopCode}</b></div>
              <div className="mt-1">Your app is active until <b>{fmt(paid.paidUntil)}</b>.</div>
            </div>
            {APP_URL && (
              <a href={`${APP_URL}/login?shop=${paid.shopCode}`} className="btn-primary justify-center w-full py-3.5 mt-4">Open the app →</a>
            )}
            <p className="text-xs text-slate-500 mt-3">Razorpay will email your receipt. Need a GST invoice? Call {OFFER.phone}.</p>
          </div>
        ) : !order ? (
          <form onSubmit={findShop} className="space-y-4">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">Pay for RisePledge</h1>
              <p className="text-sm text-slate-500">Software purchase or yearly hosting / ஆன்லைனில் செலுத்துங்கள்</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Shop ID <span className="text-xs font-normal text-slate-500">கடை எண் (6 digits)</span></label>
              <input className={`${field} tracking-[0.3em] font-bold`} value={shopCode} onChange={(e) => setShopCode(e.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" required />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Registered mobile <span className="text-xs font-normal text-slate-500">பதிவு செய்த எண்</span></label>
              <div className="flex gap-2">
                <span className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 font-semibold text-slate-700">+91</span>
                <input className={field} value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^\d ]/g, ''))} inputMode="numeric" autoComplete="tel-national" required />
              </div>
            </div>
            {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}
            <button disabled={busy} className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60">{busy ? 'Checking…' : 'Continue'}</button>
            <p className="text-xs text-slate-500 text-center">
              Not registered yet? <Link href="/risepledge/free-trial" className="text-brand-600 underline">Start the free trial</Link>
            </p>
          </form>
        ) : (
          <div className="space-y-4">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">{order.shopName}</h1>
              <p className="text-sm text-slate-500">Shop ID {shopCode} · {order.ownerName}</p>
            </div>
            <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 text-sm">
              <div className="flex justify-between p-3">
                <span className="text-slate-600">{order.charge.kind === 'first' ? 'Software + first year hosting' : 'Yearly hosting renewal'}</span>
                <span className="font-semibold">{inr(order.charge.base)}</span>
              </div>
              <div className="flex justify-between p-3">
                <span className="text-slate-600">GST ({order.charge.gstRate}%)</span>
                <span className="font-semibold">{inr(order.charge.gst)}</span>
              </div>
              <div className="flex justify-between p-3 bg-slate-50">
                <span className="font-bold">Total</span>
                <span className="font-extrabold text-lg">{inr(order.charge.total)}</span>
              </div>
            </div>
            <p className="text-xs text-slate-500">
              Current access ends on {fmt(order.endsAt)}. The paid year starts from that date (or today, if it has already ended).
            </p>
            {order.charge.kind === 'first' && (
              <p className="text-xs text-slate-500">Includes free training and 1 year of free feature updates. From the 2nd year: {inr(OFFER.renewal)}/year hosting.</p>
            )}
            {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}
            <button onClick={pay} disabled={busy || !sdkReady} className="btn-primary w-full justify-center py-4 text-base disabled:opacity-60">
              {busy ? 'Confirming payment…' : `Pay ${inr(order.charge.total)}`}
            </button>
            <button type="button" className="text-sm text-slate-500 underline w-full" onClick={() => { setOrder(null); setError(''); }}>
              ← Different shop
            </button>
            <p className="text-[11px] text-slate-400 text-center">Secure payment by Razorpay · UPI, cards, net banking</p>
            <p className="text-[11px] text-slate-400 text-center">
              By paying you agree to our <Link href="/terms" className="underline">Terms</Link> and{' '}
              <Link href="/refund-policy" className="underline">Refund Policy</Link> (payments are non-refundable).
            </p>
          </div>
        )}
      </div>
    </>
  );
}
