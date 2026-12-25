import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage, { BusinessContact, type LegalSection } from '@/components/LegalPage';
import { BUSINESS } from '@/lib/business';
import { OFFER, inr } from '@/lib/offer';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Terms for using the ${BUSINESS.name} website, our software products such as RisePledge, and paying online.`,
  alternates: { canonical: 'https://www.riseagaintech.com/terms' },
};

const updated = '25 December 2026';

const sections: LegalSection[] = [
  {
    title: 'About these terms',
    body: (
      <p>
        This website (riseagaintech.com) is run by {BUSINESS.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), Kanniyakumari District,
        Tamil Nadu, India, GSTIN {BUSINESS.gstin}. By using this website, starting a free trial or paying us online, you agree
        to these terms, our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>, our{' '}
        <Link href="/shipping-policy">Shipping &amp; Delivery Policy</Link> and our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    title: 'What we offer',
    body: (
      <ul>
        <li>
          <strong>Software products</strong>: ready-to-use online software, listed on our <Link href="/products">Products</Link>{' '}
          page. Today this is <strong>RisePledge</strong>, software for running a gold-loan / pawn shop on mobile (Android app and
          browser) and computer. More products may be added; these terms apply to each of them.
        </li>
        <li>
          <strong>Custom software and websites</strong>: these are priced and delivered under a separate written quotation or
          agreement, and that document applies to them.
        </li>
      </ul>
    ),
  },
  {
    title: 'Free trial and prices',
    body: (
      <ul>
        <li>Each product&apos;s price is shown on its own page and on our <Link href="/pricing">Pricing</Link> page.</li>
        <li>
          <strong>RisePledge</strong>: a new shop gets a {OFFER.trialDays}-day free trial with every feature, with no payment details
          needed. To continue after the trial, the shop pays {inr(OFFER.firstPayment)} once (software, setup, training and the first
          year of hosting), then {inr(OFFER.renewal)} a year for hosting from the second year.
        </li>
        <li>All prices are in Indian Rupees (INR) and include GST.</li>
        <li>Paying early never loses days: the paid year starts when the current trial or year ends.</li>
        <li>We will give notice before changing prices. A new price applies from the next payment, never to a year already paid.</li>
      </ul>
    ),
  },
  {
    title: 'Payments',
    body: (
      <ul>
        <li>
          Online payments are processed securely by Razorpay, by UPI, debit or credit card, or net banking. We never see or store
          your card, UPI PIN or bank login details.
        </li>
        <li>There is no automatic renewal or auto-debit. Each yearly payment is made by you, when you choose to renew.</li>
        <li>Razorpay emails a receipt for every payment. A GST invoice is available on request.</li>
        <li>
          Payments are not refundable, as explained in our <Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>.
        </li>
      </ul>
    ),
  },
  {
    title: 'When the trial or paid year ends',
    body: (
      <p>
        If the trial or a paid year ends without renewal, the shop can still sign in, view and print its records, but cannot add or
        change entries until it renews. A shop can ask us to close its account and delete its data at any time.
      </p>
    ),
  },
  {
    title: "The shop's responsibilities",
    body: (
      <ul>
        <li>Keep passwords private, and give each staff member their own login.</li>
        <li>
          Enter correct information, follow the laws that apply to its business (including money-lending / pawnbroker rules and
          KYC), and have its customers&apos; consent to store their details.
        </li>
        <li>Check calculations such as interest and dues before relying on them. The software helps; the shop decides.</li>
        <li>Not misuse the software or website, or try to access other shops&apos; data.</li>
      </ul>
    ),
  },
  {
    title: 'Our responsibilities',
    body: (
      <ul>
        <li>Keep the service running, and keep each shop&apos;s data private and backed up, with reasonable care.</li>
        <li>Provide training and support by phone, WhatsApp or at the shop.</li>
      </ul>
    ),
  },
  {
    title: 'Ownership',
    body: (
      <p>
        The software, this website and their content belong to {BUSINESS.name}. Paying gives the shop the right to use the
        software for the period paid for; it does not transfer ownership of the software. The shop&apos;s own records always belong
        to the shop.
      </p>
    ),
  },
  {
    title: 'Limits of liability',
    body: (
      <p>
        The service is provided as is. We are not liable for indirect losses, lost profits, or decisions made using the software.
        Our total liability is limited to the amount the shop paid us in the previous 12 months.
      </p>
    ),
  },
  {
    title: 'Suspension',
    body: <p>We may block an account that is used for fraud or illegal activity, or that breaks these terms.</p>,
  },
  {
    title: 'Changes to these terms',
    body: <p>We may update these terms from time to time. The latest version is always on this page, with the date it was last updated.</p>,
  },
  {
    title: 'Law and disputes',
    body: <p>These terms are governed by the laws of India. Courts in Tamil Nadu have jurisdiction.</p>,
  },
  { title: 'Contact us', body: <BusinessContact /> },
];

export default function TermsPage() {
  return <LegalPage title="Terms &" highlight="Conditions" updated={updated} sections={sections} />;
}
