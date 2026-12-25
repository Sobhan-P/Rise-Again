import type { Metadata } from 'next';
import Funnel from './Funnel';
import { OFFER, inr } from '@/lib/offer';
import { saasConfigured } from '@/lib/saas';

// Read the env on each request: the page changes when the app gets connected.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'RisePledge: Pawn Broker & Gold Loan Software · 30 Days Free Trial + Free Training',
  description: `Run your pawn shop from your phone: pledges, interest, receipts, WhatsApp reminders and reports. 30 days free trial, free unlimited training, then ${inr(OFFER.firstPayment)} one-time and ${inr(OFFER.renewal)}/year hosting.`,
  alternates: { canonical: 'https://www.riseagaintech.com/risepledge/free-trial' },
  openGraph: {
    title: 'RisePledge: Pawn Broker & Gold Loan Software · 30 Days Free Trial',
    description: 'அடகு கடை மென்பொருள் — 30 நாட்கள் இலவசம், இலவச பயிற்சி.',
    url: 'https://www.riseagaintech.com/risepledge/free-trial',
  },
};

export default function RisePledgeTrialPage() {
  return <Funnel online={saasConfigured()} />;
}
