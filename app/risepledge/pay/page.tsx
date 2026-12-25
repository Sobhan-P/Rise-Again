import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import PayForm from './PayForm';
import SimplePayForm from './SimplePayForm';
import ProductMark from '@/components/ProductMark';
import { RISEPLEDGE } from '@/lib/products';
import { saasConfigured } from '@/lib/saas';
import { razorpayConfigured } from '@/lib/razorpay';

// Read the env on each request, so adding keys in Netlify takes effect without a code change.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Pay for RisePledge',
  description: 'Pay for RisePledge, the pawn broker software, or its yearly hosting online by UPI, card or net banking.',
  robots: { index: false, follow: false },
};

export default function PayPage() {
  return (
    <div className="bg-gradient-hero pt-10 pb-16 min-h-[80vh]">
      <div className="max-w-md mx-auto px-4">
        <Link href={RISEPLEDGE.href} className="flex items-center justify-center gap-2 mb-6">
          <ProductMark product={RISEPLEDGE} size="sm" />
          <span className="text-xl font-black text-slate-900">{RISEPLEDGE.name}</span>
        </Link>
        <Suspense>
          {/* Connected to the app: pay by Shop ID. Not connected yet: the website takes the payment itself. */}
          {saasConfigured() ? <PayForm /> : <SimplePayForm ready={razorpayConfigured()} />}
        </Suspense>
      </div>
    </div>
  );
}
