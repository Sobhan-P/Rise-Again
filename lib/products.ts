/**
 * Our software products. Each one gets its own page at /<slug>, its own accent
 * colour, and shows up automatically in the menu, footer, /products and /pricing.
 * To add a product: add an entry here, then create app/<slug>/page.tsx.
 */
import { OFFER } from './offer';

export type ProductPricing = {
  trialDays: number;
  firstPayment: number;
  firstLabel: string;
  firstNote: string;
  renewal: number;
  renewalLabel: string;
  renewalNote: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Two letters for the logo mark. */
  initials: string;
  category: string;
  tagline: string;
  summary: string;
  /** Brand colours: main, darker shade, and a highlight that sits on the main colour. */
  accent: { main: string; dark: string; highlight: string; soft: string };
  status: 'live' | 'soon';
  href: string;
  trialHref?: string;
  payHref?: string;
  pricingHref?: string;
  pricing?: ProductPricing;
  highlights: string[];
  features: [string, string][];
};

export const RISEPLEDGE: Product = {
  slug: 'risepledge',
  name: 'RisePledge',
  initials: 'RP',
  category: 'Gold loan & pawn shop software',
  tagline: 'Run your pawn shop on your mobile and computer.',
  summary:
    'New pawns in a minute, interest worked out for you, WhatsApp reminders in one tap, and gold-rate risk alerts. For pawn brokers and gold-loan shops, with one branch or many.',
  accent: { main: '#0b57d0', dark: '#0842a0', highlight: '#f5b301', soft: '#eaf1fd' },
  status: 'live',
  href: '/risepledge',
  trialHref: '/risepledge/free-trial',
  payHref: '/risepledge/pay',
  pricingHref: '/risepledge/pricing',
  pricing: {
    trialDays: OFFER.trialDays,
    firstPayment: OFFER.firstPayment,
    firstLabel: 'one-time',
    firstNote: 'Software, setup, training and the first year of hosting.',
    renewal: OFFER.renewal,
    renewalLabel: '/ year',
    renewalNote: 'Hosting from the second year. You pay each year yourself; no auto-debit.',
  },
  highlights: ['30 days free trial', 'Free unlimited training', 'Voice guide in 6 languages'],
  features: [
    ['New pawn in one minute', 'Customer, jewellery and ID photos in one screen.'],
    ['Interest worked out for you', 'Part payment, close, top-up and repledge.'],
    ['WhatsApp in one tap', 'Amount due, overdue reminders and gold price alerts.'],
    ['Gold rate risk alerts', 'See loans that are now worth less than the gold.'],
    ['Day book and cash count', 'Every rupee in and out, every day.'],
    ['Reports and Excel', 'Daily report, cash flow and profit.'],
    ['Bank repledge tracking', 'Bank loans and bank interest in one place.'],
    ['Branches and staff logins', 'With an activity log of who did what.'],
    ['Voice guide in 6 languages', 'English, தமிழ், മലയാളം, हिन्दी, తెలుగు, ಕನ್ನಡ'],
    ['Mobile and computer', 'Safe in the cloud, with regular backups.'],
  ],
};

export const PRODUCTS: Product[] = [RISEPLEDGE];

export const liveProducts = PRODUCTS.filter((p) => p.status === 'live');
