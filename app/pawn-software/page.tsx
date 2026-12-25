import type { Metadata } from 'next';
import Funnel from './Funnel';
import { OFFER, inr } from '@/lib/offer';

export const metadata: Metadata = {
  title: 'Pawn Broker & Gold Loan Software — 30 Days Free Trial + Free Unlimited Training',
  description: `Run your pawn shop from your phone: pledges, interest, receipts, WhatsApp reminders and reports. 30 days free trial, free unlimited training, then ${inr(OFFER.firstPayment)} one-time and ${inr(OFFER.renewal)}/year hosting.`,
  alternates: { canonical: 'https://www.riseagaintech.com/pawn-software' },
  openGraph: {
    title: 'Pawn Broker & Gold Loan Software — 30 Days Free Trial',
    description: 'அடகு கடை மென்பொருள் — 30 நாட்கள் இலவசம், இலவச பயிற்சி.',
    url: 'https://www.riseagaintech.com/pawn-software',
  },
};

export default function PawnSoftwarePage() {
  return <Funnel />;
}
