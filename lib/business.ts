/**
 * Official business details, as on the Udyam registration and GST records.
 * Razorpay checks that the website shows the same name and address as the KYC,
 * so every page (footer, contact, policies, schema) reads them from here.
 */
export const BUSINESS = {
  name: 'Rise Again Web Technologies',
  street: 'No. 245A, Jesus Reigns, Kuzhivilai',
  locality: 'Kulappuram, Methukummal',
  district: 'Kanniyakumari District',
  state: 'Tamil Nadu',
  pin: '629172',
  country: 'India',
  gstin: '33DAVPS2818J2Z2',
  phone: '+91 75300 58236',
  phoneHref: 'tel:+917530058236',
  whatsapp: 'https://wa.me/917530058236',
  email: 'contact@riseagaintech.com',
  hours: 'Monday to Saturday, 9 am to 6 pm IST',
};

/** The address as display lines. */
export const addressLines = [
  BUSINESS.street,
  BUSINESS.locality,
  `${BUSINESS.district}, ${BUSINESS.state} ${BUSINESS.pin}, ${BUSINESS.country}`,
];

/** The address on one line. */
export const addressOneLine = addressLines.join(', ');
