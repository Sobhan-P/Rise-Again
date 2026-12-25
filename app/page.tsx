'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import Hero from '@/components/Hero';
import WhyUs from '@/components/WhyUs';
import Testimonials from '@/components/Testimonials';
import ProductCard, { MoreProductsCard } from '@/components/ProductCard';
import { PRODUCTS, RISEPLEDGE } from '@/lib/products';
import { BUSINESS } from '@/lib/business';

const customWork = [
  'Billing Software', 'POS Systems', 'Clinic & Hospital', 'Gym Software',
  'Ecommerce Website', 'Portfolio Website', 'Finance Software', 'Custom Web Apps',
];

export default function HomePage() {
  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Hero />

      {/* Products */}
      <section id="products" className="section bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="tag mb-4">Our products</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
              Made for <span className="gradient-text">your kind of business</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">Try free, get trained free, and get help from our own team.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
            <MoreProductsCard />
          </div>
        </div>
      </section>

      <WhyUs />

      {/* Custom development */}
      <section className="section bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-950 text-white p-8 md:p-14 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-semibold">Custom development</span>
              <h2 className="mt-4 text-3xl md:text-4xl font-extrabold">Need software made just for you?</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                We also design and build custom software and websites, priced by a clear written quotation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/services" className="btn-primary">See custom services</Link>
                <Link href="/portfolio" className="inline-flex items-center px-6 py-3 rounded-xl font-semibold text-sm border border-white/30 hover:bg-white/10">
                  Our work
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {customWork.map((s) => (
                <span key={s} className="px-4 py-2 rounded-full text-sm font-medium bg-white/10 border border-white/15 text-slate-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Final call to action */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-brand" />
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Ready to get started?</h2>
          <p className="mt-5 text-lg text-blue-100 max-w-2xl mx-auto">
            Try {RISEPLEDGE.name} free for {RISEPLEDGE.pricing?.trialDays} days, or tell us about the software you need.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={RISEPLEDGE.trialHref!} className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-brand-700 bg-white hover:bg-blue-50 shadow-lg">
              Try {RISEPLEDGE.name} free
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold border-2 border-white/40 hover:bg-white/10">
              Talk to us
            </Link>
            <a href={BUSINESS.phoneHref} className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold border-2 border-white/40 hover:bg-white/10">
              {BUSINESS.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
