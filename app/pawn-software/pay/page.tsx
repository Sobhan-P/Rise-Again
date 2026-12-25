import type { Metadata } from 'next';
import { Suspense } from 'react';
import PayForm from './PayForm';

export const metadata: Metadata = {
  title: 'Pay for Rise Again Gold Loan Software',
  description: 'Pay for your pawn broker software or yearly hosting online by UPI, card or net banking.',
  robots: { index: false, follow: false },
};

export default function PayPage() {
  return (
    <div className="bg-gradient-hero pt-10 pb-16 min-h-[80vh]">
      <div className="max-w-md mx-auto px-4">
        <Suspense>
          <PayForm />
        </Suspense>
      </div>
    </div>
  );
}
