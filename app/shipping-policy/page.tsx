import type { Metadata } from 'next';
import LegalPage, { BusinessContact, type LegalSection } from '@/components/LegalPage';
import { BUSINESS } from '@/lib/business';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy',
  description: `How ${BUSINESS.name} delivers its software products, such as RisePledge: online access, no physical shipping.`,
  alternates: { canonical: 'https://www.riseagaintech.com/shipping-policy' },
};

const updated = '25 December 2026';

const sections: LegalSection[] = [
  {
    title: 'Nothing is shipped',
    body: (
      <p>
        Our software products, such as RisePledge, are online services. There is no physical product and nothing is sent by post
        or courier, so there are no shipping charges. You use them on your mobile (app or browser) and computer.
      </p>
    ),
  },
  {
    title: 'Free trial: instant',
    body: (
      <p>
        When you register for a free trial, your account is created straight away. For RisePledge, your Shop ID and login details
        are shown on screen, and you can start using the software immediately.
      </p>
    ),
  },
  {
    title: 'After payment: within minutes',
    body: (
      <ul>
        <li>
          Once your online payment succeeds, your account&apos;s paid period is updated automatically, usually within a few minutes.
          Razorpay emails you a receipt.
        </li>
        <li>
          If your payment succeeded but your account does not show the new period within <strong>24 hours</strong>, contact us with
          your Shop ID (or account details) and payment ID and we will fix it.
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
