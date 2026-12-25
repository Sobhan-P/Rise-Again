import Link from 'next/link';
import type { Product } from '@/lib/products';
import { OFFER, inr } from '@/lib/offer';
import { saasConfigured } from '@/lib/saas';

/** The three-step price cards for one product: free trial, first payment, yearly renewal. */
export default function ProductPricing({ product }: { product: Product }) {
  const p = product.pricing;
  if (!p) return null;
  const a = product.accent;
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-7 flex flex-col">
        <div className="text-sm font-bold text-emerald-700 uppercase tracking-wider">Step 1</div>
        <h3 className="mt-2 text-xl font-bold text-slate-900">Free trial</h3>
        <div className="mt-4">
          <span className="text-4xl font-black text-slate-900">₹0</span>
          <span className="text-slate-500"> for {p.trialDays} days</span>
        </div>
        <p className="mt-3 text-sm text-slate-600 flex-1">Every feature, free training. No payment details needed to start.</p>
        {product.trialHref && (
          <Link href={product.trialHref} className="btn-secondary mt-6 justify-center">
            Start free trial
          </Link>
        )}
      </div>

      <div className="rounded-3xl border-2 bg-white p-7 flex flex-col shadow-lg relative" style={{ borderColor: a.main }}>
        <span className="absolute -top-3 left-7 rounded-full px-3 py-1 text-xs font-bold text-white" style={{ background: a.main }}>
          After the trial
        </span>
        <div className="text-sm font-bold uppercase tracking-wider" style={{ color: a.main }}>
          Step 2 · One-time
        </div>
        <h3 className="mt-2 text-xl font-bold text-slate-900">Software + first year</h3>
        <div className="mt-4">
          <span className="text-4xl font-black text-slate-900">{inr(p.firstPayment)}</span>
          <span className="text-slate-500"> {p.firstLabel}</span>
        </div>
        <p className="mt-3 text-sm text-slate-600 flex-1">{p.firstNote}</p>
        {product.payHref && (
          <Link
            href={product.payHref}
            className="mt-6 inline-flex justify-center items-center rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-px"
            style={{ background: `linear-gradient(135deg, ${a.main}, ${a.dark})` }}
          >
            Pay online
          </Link>
        )}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-7 flex flex-col">
        <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Step 3 · Yearly</div>
        <h3 className="mt-2 text-xl font-bold text-slate-900">Hosting renewal</h3>
        <div className="mt-4">
          <span className="text-4xl font-black text-slate-900">{inr(p.renewal)}</span>
          <span className="text-slate-500"> {p.renewalLabel}</span>
        </div>
        <p className="mt-3 text-sm text-slate-600 flex-1">{p.renewalNote}</p>
        {/* Renewal needs the shop's record in the app; until it is connected, renewals are taken by phone. */}
        {product.payHref && saasConfigured() ? (
          <Link href={product.payHref} className="btn-secondary mt-6 justify-center">
            Renew online
          </Link>
        ) : (
          <a href={OFFER.phoneHref} className="btn-secondary mt-6 justify-center">
            Call {OFFER.phone} to renew
          </a>
        )}
      </div>
    </div>
  );
}

/** Payment, GST and refund notes shown under any product's prices. */
export function PricingNotes() {
  return (
    <div className="rounded-3xl bg-slate-50 border border-slate-200 p-7 text-sm text-slate-600 space-y-3">
      <h3 className="text-lg font-bold text-slate-900">Good to know</h3>
      <p>All prices are in Indian Rupees and include GST.</p>
      <p>
        Pay securely by UPI, debit or credit card, or net banking through Razorpay. Razorpay emails your receipt; a GST invoice is
        available on request.
      </p>
      <p>Paying early never loses days: the paid year starts when your trial or current year ends.</p>
      <p>
        Payments are not refundable, because you can try everything free first. See our{' '}
        <Link href="/refund-policy" className="text-brand-600 font-semibold">Refund &amp; Cancellation Policy</Link> and{' '}
        <Link href="/terms" className="text-brand-600 font-semibold">Terms &amp; Conditions</Link>.
      </p>
    </div>
  );
}
