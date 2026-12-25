import Link from 'next/link';
import ProductMark from './ProductMark';
import type { Product } from '@/lib/products';
import { inr } from '@/lib/offer';

/** One product in a grid: mark, name, what it is for, highlights, starting price. */
export default function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link
      href={p.href}
      className="group relative flex flex-col rounded-3xl bg-white border border-slate-200 p-7 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all overflow-hidden"
    >
      <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: `linear-gradient(90deg, ${p.accent.main}, ${p.accent.highlight})` }} />
      <div className="flex items-center gap-3">
        <ProductMark product={p} />
        <div>
          <div className="text-xl font-black text-slate-900">{p.name}</div>
          <div className="text-sm font-semibold" style={{ color: p.accent.main }}>{p.category}</div>
        </div>
      </div>
      <p className="mt-5 text-slate-600 leading-relaxed flex-1">{p.summary}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {p.highlights.map((h) => (
          <li key={h} className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: p.accent.soft, color: p.accent.dark }}>
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
        {p.pricing ? (
          <span className="text-sm text-slate-500">
            Free {p.pricing.trialDays} days, then <b className="text-slate-900">{inr(p.pricing.firstPayment)}</b> {p.pricing.firstLabel}
          </span>
        ) : (
          <span className="text-sm text-slate-500">Coming soon</span>
        )}
        <span className="font-semibold text-sm group-hover:translate-x-0.5 transition-transform" style={{ color: p.accent.main }}>
          Learn more →
        </span>
      </div>
    </Link>
  );
}

/** The placeholder card shown after the products: more on the way, or ask for custom software. */
export function MoreProductsCard() {
  return (
    <Link
      href="/contact"
      className="flex flex-col justify-center rounded-3xl border-2 border-dashed border-slate-300 p-7 text-center hover:border-brand-400 hover:bg-brand-50/40 transition-colors"
    >
      <div className="text-4xl">＋</div>
      <div className="mt-3 text-xl font-bold text-slate-900">More products coming soon</div>
      <p className="mt-2 text-slate-600">Need software for your kind of business? Tell us, or ask for custom software built just for you.</p>
      <span className="mt-4 font-semibold text-brand-600">Talk to us →</span>
    </Link>
  );
}
