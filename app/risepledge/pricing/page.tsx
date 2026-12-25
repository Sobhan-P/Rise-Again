import type { Metadata } from 'next';
import Link from 'next/link';
import ProductMark from '@/components/ProductMark';
import ProductPricing, { PricingNotes } from '@/components/ProductPricing';
import { RISEPLEDGE as P } from '@/lib/products';
import { BUSINESS } from '@/lib/business';
import { inr } from '@/lib/offer';

export const metadata: Metadata = {
  title: 'RisePledge Pricing',
  description: `RisePledge pricing: ${P.pricing!.trialDays}-day free trial, then ${inr(P.pricing!.firstPayment)} one-time including the first year of hosting, and ${inr(P.pricing!.renewal)}/year from the second year. GST included.`,
  alternates: { canonical: 'https://www.riseagaintech.com/risepledge/pricing' },
};

export default function RisePledgePricingPage() {
  return (
    <>
      <section className="pt-32 pb-12 relative overflow-hidden" style={{ background: P.accent.soft }}>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href={P.href} className="inline-flex items-center gap-3 mb-6">
            <ProductMark product={P} />
            <span className="text-2xl font-black text-slate-900">{P.name}</span>
          </Link>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4">Pricing</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Try every feature free for {P.pricing!.trialDays} days. Pay only if you want to continue.
          </p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ProductPricing product={P} />
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">What&apos;s included</h2>
              <ul className="mt-4 space-y-2 text-slate-700 list-disc pl-5">
                {P.features.map(([t]) => (
                  <li key={t}>{t}</li>
                ))}
                <li>Free unlimited training for you and your staff</li>
                <li>1 year of free feature updates</li>
              </ul>
              <p className="mt-6 text-sm text-slate-600">
                Questions? Call <a href={BUSINESS.phoneHref} className="text-brand-600 font-semibold">{BUSINESS.phone}</a>.
              </p>
            </div>
            <PricingNotes />
          </div>
        </div>
      </section>
    </>
  );
}
