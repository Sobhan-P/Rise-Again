import type { Metadata } from 'next';
import Link from 'next/link';
import ProductMark from '@/components/ProductMark';
import ProductPricing, { PricingNotes } from '@/components/ProductPricing';
import { RISEPLEDGE as P } from '@/lib/products';
import { BUSINESS } from '@/lib/business';
import { inr } from '@/lib/offer';

export const metadata: Metadata = {
  title: 'RisePledge: Gold Loan & Pawn Shop Software',
  description: `RisePledge is pawn broker and gold loan software for your mobile and computer: pledges, interest, WhatsApp reminders, gold-rate alerts and reports. ${P.pricing!.trialDays}-day free trial, then ${inr(P.pricing!.firstPayment)} one-time.`,
  keywords: ['RisePledge', 'pawn broker software', 'gold loan software', 'pawn shop software', 'adagu kadai software', 'gold loan software Tamil Nadu'],
  alternates: { canonical: 'https://www.riseagaintech.com/risepledge' },
  openGraph: {
    title: 'RisePledge: Gold Loan & Pawn Shop Software',
    description: 'Run your pawn shop on your mobile and computer. 30 days free trial, free training.',
    url: 'https://www.riseagaintech.com/risepledge',
  },
};

const steps = [
  ['Register free', `Start your ${P.pricing!.trialDays}-day free trial in two minutes. No payment details needed.`],
  ['Free training', 'We train you and your staff on call or at your shop, as many times as you need.'],
  ['Pay only if you like it', `After the trial, ${inr(P.pricing!.firstPayment)} one-time, then ${inr(P.pricing!.renewal)} a year for hosting.`],
];

const faqs = [
  ['Which devices does it work on?', 'Android phones (app or browser), and any computer with a browser. Your data is the same everywhere.'],
  ['Is my data safe?', 'Your shop’s data is kept in the cloud, separate from every other shop, with regular backups. Each staff member gets their own login, and an activity log shows who did what.'],
  ['Can I use it for more than one branch?', 'Yes. Add branches and staff logins, and see each branch on its own or all together.'],
  ['Which languages does the voice guide speak?', 'English, Tamil, Malayalam, Hindi, Telugu and Kannada.'],
  ['What happens when the trial ends?', 'You can still sign in, view and print your records. To add new entries, pay the one-time amount. Your trial days are never lost: the paid year starts when the trial ends.'],
  ['Can I get a refund?', 'Payments are not refundable, because you can try every feature free for 30 days first. See our Refund & Cancellation Policy.'],
];

function Check({ color }: { color: string }) {
  return (
    <svg className="w-5 h-5 shrink-0 mt-0.5" fill={color} viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );
}

export default function RisePledgePage() {
  const a = P.accent;
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 text-white" style={{ background: `linear-gradient(135deg, ${a.main} 0%, ${a.dark} 100%)` }}>
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-25" style={{ background: a.highlight }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-3">
              <ProductMark product={P} size="lg" />
              <div className="text-left">
                <div className="text-3xl font-black tracking-tight">{P.name}</div>
                <div className="text-sm font-semibold text-blue-100">{P.category}</div>
              </div>
            </div>
            <h1 className="mt-8 text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.08] tracking-tight">
              Run your pawn shop on your <span style={{ color: a.highlight }}>mobile &amp; computer</span>
            </h1>
            <p className="mt-6 text-lg text-blue-50 leading-relaxed max-w-xl mx-auto lg:mx-0">{P.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link
                href={P.trialHref!}
                className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-bold text-slate-900 shadow-lg shadow-black/20 transition-transform hover:-translate-y-px"
                style={{ background: a.highlight }}
              >
                Start {P.pricing!.trialDays}-day free trial →
              </Link>
              <a href="#pricing" className="inline-flex items-center rounded-xl px-7 py-3.5 font-semibold border border-white/40 bg-white/10 hover:bg-white/20">
                See pricing
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 justify-center lg:justify-start text-sm text-blue-100">
              {P.highlights.map((h) => (
                <span key={h} className="inline-flex items-center gap-1.5">
                  <Check color={a.highlight} /> {h}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl shadow-black/30 bg-black">
              <video
                className="w-full h-auto block"
                src="/videos/rise-again-gold-loan-desktop.mp4"
                poster="/videos/rise-again-gold-loan-desktop.jpg"
                controls
                preload="none"
                playsInline
              />
            </div>
            <p className="mt-3 text-center text-sm text-blue-100">See RisePledge in action</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Everything your pawn shop needs</h2>
            <p className="mt-4 text-lg text-slate-600">Made in Tamil Nadu for pawn brokers, for the way your shop really works.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {P.features.map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-slate-100 p-6 shadow-card">
                <div className="flex gap-3">
                  <Check color={a.main} />
                  <div>
                    <h3 className="font-bold text-slate-900">{t}</h3>
                    <p className="mt-1 text-sm text-slate-600">{d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ background: a.soft }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-12">How to get started</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map(([t, d], i) => (
              <div key={t} className="rounded-3xl bg-white p-7 shadow-card">
                <span className="w-10 h-10 rounded-full inline-flex items-center justify-center font-black text-white" style={{ background: a.main }}>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{t}</h3>
                <p className="mt-2 text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section bg-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Simple pricing</h2>
            <p className="mt-4 text-lg text-slate-600">Try free first. Pay only if you want to continue. GST included.</p>
          </div>
          <ProductPricing product={P} />
          <div className="mt-8">
            <PricingNotes />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-10">Questions</h2>
          <div className="space-y-3">
            {faqs.map(([q, ans]) => (
              <details key={q} className="group rounded-2xl bg-white border border-slate-200 p-5 open:shadow-card">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-slate-900">
                  {q}
                  <span className="text-slate-400 transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
                </summary>
                <p className="mt-3 text-slate-600 leading-relaxed">{ans}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="py-16 text-white" style={{ background: `linear-gradient(135deg, ${a.main}, ${a.dark})` }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">Try RisePledge free for {P.pricing!.trialDays} days</h2>
          <p className="mt-3 text-blue-100">Free training included. Questions? Call {BUSINESS.phone}.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link href={P.trialHref!} className="rounded-xl px-7 py-3.5 font-bold text-slate-900" style={{ background: a.highlight }}>
              Start free trial →
            </Link>
            <a href={BUSINESS.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-xl px-7 py-3.5 font-semibold border border-white/40 bg-white/10 hover:bg-white/20">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
