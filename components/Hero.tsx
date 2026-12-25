import Link from 'next/link';
import ProductMark from './ProductMark';
import { RISEPLEDGE as P } from '@/lib/products';
import { inr } from '@/lib/offer';

export default function Hero() {
  const a = P.accent;
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-hero pt-28 pb-16">
      <div className="blob w-96 h-96 bg-brand-500 top-10 -left-20" />
      <div className="blob w-80 h-80 bg-violet-500 bottom-10 right-0" />
      <div className="absolute inset-0 dot-pattern opacity-40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="tag w-fit mx-auto lg:mx-0 hero-fade">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              Software products · Made in Tamil Nadu
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.08] tracking-tight text-slate-900">
              Software that
              <span className="block gradient-text">runs your business</span>
            </h1>

            <p className="hero-fade text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg mx-auto lg:mx-0" style={{ animationDelay: '120ms' }}>
              Ready-to-use software made for one kind of business at a time, starting with <strong className="text-slate-800">RisePledge</strong>{' '}
              for gold loan and pawn shops. And custom software when you need something of your own.
            </p>

            <div className="hero-fade flex flex-wrap gap-4 justify-center lg:justify-start" style={{ animationDelay: '240ms' }}>
              <Link href="/products" className="btn-primary text-base px-7 py-3.5">
                Explore products
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/services" className="btn-secondary text-base px-7 py-3.5">
                Custom software
              </Link>
            </div>
          </div>

          {/* Featured product */}
          <div className="hero-fade flex justify-center" style={{ animationDelay: '200ms' }}>
            <div className="w-full max-w-md rounded-3xl bg-white shadow-card-hover overflow-hidden border border-slate-100">
              <div className="p-7 text-white relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${a.main}, ${a.dark})` }}>
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-2xl opacity-30" style={{ background: a.highlight }} />
                <div className="relative flex items-center gap-3">
                  <ProductMark product={P} size="lg" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-100">Featured product</div>
                    <div className="text-3xl font-black">{P.name}</div>
                  </div>
                </div>
                <p className="relative mt-4 text-blue-50">{P.category}</p>
              </div>
              <div className="p-7 space-y-5">
                <p className="text-slate-700 font-medium">{P.tagline}</p>
                <ul className="space-y-2.5">
                  {P.features.slice(0, 4).map(([t]) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <svg className="w-5 h-5 shrink-0" fill={a.main} viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {t}
                    </li>
                  ))}
                </ul>
                {P.pricing && (
                  <div className="rounded-2xl p-4 text-sm" style={{ background: a.soft }}>
                    <b className="text-slate-900">Free for {P.pricing.trialDays} days</b>
                    <span className="text-slate-600">, then {inr(P.pricing.firstPayment)} one-time · free training</span>
                  </div>
                )}
                <div className="flex gap-3">
                  <Link
                    href={P.trialHref!}
                    className="flex-1 inline-flex justify-center rounded-xl px-5 py-3 text-sm font-bold text-slate-900"
                    style={{ background: a.highlight }}
                  >
                    Start free trial
                  </Link>
                  <Link href={P.href} className="flex-1 inline-flex justify-center rounded-xl px-5 py-3 text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50">
                    Learn more
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
