import type { Metadata } from 'next';
import LegalPage, { BusinessContact, type LegalSection } from '@/components/LegalPage';
import { BUSINESS } from '@/lib/business';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy',
  description: `How ${BUSINESS.name} delivers the Rise Again Gold Loan Software: online access, no physical shipping.`,
  alternates: { canonical: 'https://www.riseagaintech.com/shipping-policy' },
};

const updated = '25 December 2026';

const sections: LegalSection[] = [
  {
    title: 'Nothing is shipped',
    body: (
      <p>
        The Rise Again Gold Loan Software is an online service. There is no physical product and nothing is sent by post or
        courier, so there are no shipping charges. You use it on your mobile (Android app or browser) and computer.
      </p>
    ),
  },
  {
    title: 'Free trial: instant',
    body: (
      <p>
        When you register for the free trial, your shop account is created straight away. Your Shop ID and login details are shown
        on screen, and you can start using the software immediately.
      </p>
    ),
  },
  {
    title: 'After payment: within minutes',
    body: (
      <ul>
        <li>
          Once your online payment succeeds, your shop&apos;s paid period is updated automatically, usually within a few minutes.
          Razorpay emails you a receipt.
        </li>
        <li>
          If your payment succeeded but your account does not show the new period within <strong>24 hours</strong>, contact us with
          your Shop ID and payment ID and we will fix it.
        </li>
      </ul>
    ),
  },
  {
    title: 'Training and support',
    body: (
      <p>
        Training is given by phone, WhatsApp video call or at your shop, at a time agreed with you. Support is available {BUSINESS.hours}.
      </p>
    ),
  },
  {
    title: 'Where we serve',
    body: <p>We serve customers in India. Prices are in Indian Rupees.</p>,
  },
  { title: 'Contact us', body: <BusinessContact /> },
];

export default function ShippingPolicyPage() {
  return <LegalPage title="Shipping &" highlight="Delivery" updated={updated} sections={sections} />;
}
