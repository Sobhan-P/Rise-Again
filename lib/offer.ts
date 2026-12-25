/** Shown on the website. The amount actually charged comes from the app's owner-panel pricing — keep them the same. */
export const OFFER = {
  firstPayment: 6000,
  renewal: 899,
  trialDays: 30,
  phone: '+91 75300 58236',
  phoneHref: 'tel:+917530058236',
  whatsapp: 'https://wa.me/917530058236',
};

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
