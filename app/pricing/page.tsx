import type { Metadata } from 'next';
import Link from 'next/link';
import ProductMark from '@/components/ProductMark';
import ProductPricing, { PricingNotes } from '@/components/ProductPricing';
import { liveProducts } from '@/lib/products';
import { BUSINESS } from '@/lib/business';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Prices for every Rise Again software product, including RisePledge gold loan software. Free trial first, GST included.',
  alternates: { canonical: 'https://www.riseagaintech.com/pricing' },
};

export default function PricingPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="tag mb-6">Pricing</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 mb-4">
            Simple, <span className="gradient-text">honest pricing</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Try free first and pay only if you want to continue. All prices in Indian Rupees, GST included.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {liveProducts.map((p) => (
            <div key={p.slug}>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <Link href={p.href} className="flex items-center gap-3">
                  <ProductMark product={p} />
                  <div>
                    <h2 className="text-2xl font-black text-slate-900">{p.name}</h2>
                    <div className="text-sm font-semibold" style={{ color: p.accent.main }}>{p.category}</div>
                  </div>
                </Link>
                <Link href={p.href} className="text-sm font-semibold" style={{ color: p.accent.main }}>
                  About {p.name} →
                </Link>
              </div>
              <ProductPricing product={p} />
            </div>
          ))}

          <div className="grid md:grid-cols-2 gap-8">
            <PricingNotes />
            <div className="rounded-3xl border border-slate-200 p-7 text-sm text-slate-600 space-y-3">
              <h3 className="text-lg font-bold text-slate-900">Custom software and websites</h3>
              <p>Custom projects are priced by a written quotation, after we understand what you need.</p>
              <Link href="/contact" className="btn-primary">Ask for a free quote</Link>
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
