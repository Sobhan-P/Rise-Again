import type { Metadata } from 'next';
import Link from 'next/link';
import ProductCard, { MoreProductsCard } from '@/components/ProductCard';
import { PRODUCTS } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Products: Ready-to-use Business Software',
  description:
    'Software products by Rise Again Web Technologies: RisePledge for gold loan and pawn shops, with more on the way. Free trials, free training, local support.',
  alternates: { canonical: 'https://www.riseagaintech.com/products' },
};

export default function ProductsPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="tag mb-6">Our products</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 mb-4">
            Software, <span className="gradient-text">ready to use</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Each product is made for one kind of business, so it fits the way you already work. Try it free, get trained free, and get
            help from our own team.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
            <MoreProductsCard />
          </div>

          <div className="mt-16 rounded-3xl bg-slate-950 text-white p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold">Need something made just for you?</h2>
              <p className="mt-2 text-slate-300">
                We also build custom software and websites: billing, POS, clinics, gyms, online stores and more.
              </p>
            </div>
            <Link href="/services" className="btn-primary justify-center">Custom software →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
