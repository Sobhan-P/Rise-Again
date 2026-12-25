import type { Metadata } from 'next';
import Link from 'next/link';
import { OFFER, inr } from '@/lib/offer';
import { BUSINESS } from '@/lib/business';

export const metadata: Metadata = {
  title: 'Pricing: Gold Loan Software',
  description: `Pawn broker software pricing: ${OFFER.trialDays}-day free trial, then ${inr(OFFER.firstPayment)} one-time including the first year of hosting, and ${inr(OFFER.renewal)}/year from the second year. GST included.`,
  alternates: { canonical: 'https://www.riseagaintech.com/pricing' },
};

const included = [
  'Full pawn / gold-loan software on mobile and computer',
  'Free unlimited training for you and your staff',
  '1 year of free feature updates',
  'Cloud hosting with regular backups',
  'Branches and staff logins',
  'WhatsApp reminders, reports and Excel export',
];

function Check() {
  return (
    <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="tag mb-6">Rise Again Gold Loan Software</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 mb-4">
            Simple <span className="gradient-text">Pricing</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Try every feature free for {OFFER.trialDays} days. Pay only if you want to continue. All prices in Indian Rupees, GST included.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-slate-200 p-7 flex flex-col">
              <div className="text-sm font-bold text-emerald-700 uppercase tracking-wider">Step 1</div>
              <h2 className="mt-2 text-xl font-bold text-slate-900">Free trial</h2>
              <div className="mt-4">
                <span className="text-4xl font-black text-slate-900">₹0</span>
                <span className="text-slate-500"> for {OFFER.trialDays} days</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 flex-1">Every feature, free training. No payment details needed to start.</p>
              <Link href="/pawn-software" className="btn-secondary mt-6 justify-center">Start free trial</Link>
            </div>

            <div className="rounded-3xl border-2 border-brand-500 p-7 flex flex-col shadow-lg relative">
              <span className="absolute -top-3 left-7 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">After the trial</span>
              <div className="text-sm font-bold text-brand-700 uppercase tracking-wider">Step 2 · One-time</div>
              <h2 className="mt-2 text-xl font-bold text-slate-900">Software + first year</h2>
              <div className="mt-4">
                <span className="text-4xl font-black text-slate-900">{inr(OFFER.firstPayment)}</span>
                <span className="text-slate-500"> one-time</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 flex-1">Software, setup, training and the first year of hosting.</p>
              <Link href="/pawn-software/pay" className="btn-primary mt-6 justify-center">Pay online</Link>
            </div>

            <div className="rounded-3xl border border-slate-200 p-7 flex flex-col">
              <div className="text-sm font-bold text-slate-500 uppercase tracking-wider">Step 3 · Yearly</div>
              <h2 className="mt-2 text-xl font-bold text-slate-900">Hosting renewal</h2>
              <div className="mt-4">
                <span className="text-4xl font-black text-slate-900">{inr(OFFER.renewal)}</span>
                <span className="text-slate-500"> / year</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 flex-1">From the second year. Paid by you each year; no auto-debit.</p>
              <Link href="/pawn-software/pay" className="btn-secondary mt-6 justify-center">Renew online</Link>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">What&apos;s included</h2>
              <ul className="mt-4 space-y-3">
                {included.map((t) => (
                  <li key={t} className="flex gap-3 text-slate-700">
                    <Check />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-7 text-sm text-slate-600 space-y-3">
              <h2 className="text-lg font-bold text-slate-900">Good to know</h2>
              <p>Pay securely by UPI, debit or credit card, or net banking through Razorpay. Razorpay emails your receipt; a GST invoice is available on request.</p>
              <p>Paying early never loses days: the paid year starts when your trial or current year ends.</p>
              <p>
                Payments are not refundable, because you can try everything free first. See our{' '}
                <Link href="/refund-policy" className="text-brand-600 font-semibold">Refund &amp; Cancellation Policy</Link> and{' '}
                <Link href="/terms" className="text-brand-600 font-semibold">Terms &amp; Conditions</Link>.
              </p>
              <p>
                Need custom software or a website instead? <Link href="/contact" className="text-brand-600 font-semibold">Ask for a free quote</Link>.
              </p>
              <p>
                Questions? Call <a href={BUSINESS.phoneHref} className="text-brand-600 font-semibold">{BUSINESS.phone}</a> or{' '}
                <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-emerald-600 font-semibold">WhatsApp us</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
