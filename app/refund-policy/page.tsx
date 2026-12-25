import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { BusinessContact, type LegalSection } from '@/components/LegalPage';
import { BUSINESS } from '@/lib/business';
import { OFFER, inr } from '@/lib/offer';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description: `Refund and cancellation policy for payments made to ${BUSINESS.name} for its software products, including RisePledge.`,
  alternates: { canonical: 'https://www.riseagaintech.com/refund-policy' },
};

const updated = '25 December 2026';

const sections: LegalSection[] = [
  {
    title: 'Try first, then pay',
    body: (
      <p>
        Our software products come with a free trial so you can decide fully before you pay anything. For example, every shop
        gets a <strong>{OFFER.trialDays}-day free trial</strong> of RisePledge with every feature, free training, and no payment
        details needed.
      </p>
    ),
  },
  {
    title: 'No refunds',
    body: (
      <>
        <p>
          Because you can try everything free before paying, <strong>all payments for our software products are final and
          non-refundable</strong> once made. For RisePledge, this includes the one-time payment of {inr(OFFER.firstPayment)} and the
          yearly hosting payment of {inr(OFFER.renewal)}.
        </p>
        <p>This does not affect any refund that Indian law requires.</p>
      </>
    ),
  },
  {
    title: 'Cancellation',
    body: (
      <ul>
        <li>
          There is <strong>no automatic renewal or auto-debit</strong>. To cancel, simply do not pay the next yearly renewal. Nothing
          more is charged.
        </li>
        <li>
          Your access continues until the end of the year you have paid for. After that you can still sign in, view and print your
          records, but cannot add or change entries until you renew.
        </li>
        <li>
          You can ask us to close your account and delete your data at any time by phone, WhatsApp or email. Closing an account
          early does not give a refund for the unused part of the year.
        </li>
      </ul>
    ),
  },
  {
    title: 'Failed or duplicate payments',
    body: (
      <p>
        If money was deducted but the payment failed, or you were charged twice for the same payment, the extra amount is refunded
        in full to the original payment method (UPI, card or bank account) within <strong>5 to 7 working days</strong> of us
        confirming it. Send us the Razorpay payment ID or your bank statement entry, and your account or Shop ID. Your bank may take a few more
        days to show the credit.
      </p>
    ),
  },
  {
    title: 'Custom software and websites',
    body: (
      <p>
        For custom software, websites and other projects, payment and refund terms are as written in that project&apos;s quotation or
        agreement.
      </p>
    ),
  },
  {
    title: 'Questions',
    body: (
      <>
        <p>
          Please contact us before paying if anything is unclear. See also our <Link href="/terms">Terms &amp; Conditions</Link>.
        </p>
        <BusinessContact />
      </>
    ),
  },
];

export default function RefundPolicyPage() {
  return <LegalPage title="Refund &" highlight="Cancellation" updated={updated} sections={sections} />;
}
