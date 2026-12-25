import Link from 'next/link';
import { BUSINESS, addressLines } from '@/lib/business';

export type LegalSection = { title: string; body: React.ReactNode };

export const legalLinks = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Refund & Cancellation', href: '/refund-policy' },
  { label: 'Shipping & Delivery', href: '/shipping-policy' },
  { label: 'Privacy Policy', href: '/privacy' },
];

/** Business name, address, GSTIN, phone and email: the closing section of every policy. */
export function BusinessContact() {
  return (
    <p>
      <strong>{BUSINESS.name}</strong>
      <br />
      {addressLines.map((l) => (
        <span key={l}>
          {l}
          <br />
        </span>
      ))}
      GSTIN: {BUSINESS.gstin}
      <br />
      Phone / WhatsApp: <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> ({BUSINESS.hours})
      <br />
      Email: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
    </p>
  );
}

export default function LegalPage({
  title,
  highlight,
  updated,
  sections,
}: {
  title: string;
  highlight: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <section className="pt-32 pb-12 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="tag mb-6">Legal</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 mb-4">
            {title} <span className="gradient-text">{highlight}</span>
          </h1>
          <p className="text-slate-500">Last updated: {updated}</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{s.title}</h2>
              <div className="text-slate-600 leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-brand-600 [&_a]:font-semibold [&_strong]:text-slate-800">
                {s.body}
              </div>
            </div>
          ))}

          <nav className="pt-6 border-t border-slate-200 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-slate-500 hover:text-brand-600">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
