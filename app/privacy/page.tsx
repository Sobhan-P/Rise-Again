import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Rise Again Web Technologies',
  description:
    'How Rise Again Web Technologies collects, uses and protects the information you share with us through our website, ads and lead forms.',
  alternates: { canonical: 'https://www.riseagaintech.com/privacy' },
};

const updated = '27 November 2026';

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: 'Who we are',
    body: (
      <p>
        Rise Again Web Technologies (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a software and web development company based in
        Nagercoil, Kanyakumari, Tamil Nadu, India. This policy explains how we handle the personal information you share
        with us through our website (riseagaintech.com), our Facebook and Instagram ads and lead forms, phone calls and
        WhatsApp.
      </p>
    ),
  },
  {
    title: 'Information we collect',
    body: (
      <ul>
        <li>
          <strong>Details you give us</strong>: your name, phone number, email address, business or clinic name, city,
          and any message you send us, whether through our contact form, a Facebook/Instagram lead form, a phone call or
          WhatsApp.
        </li>
        <li>
          <strong>Website usage data</strong>: our website uses Google Tag Manager and related analytics tools, which may
          set cookies and collect information such as pages visited, device and browser type, and approximate location.
          This helps us understand how visitors use the site.
        </li>
      </ul>
    ),
  },
  {
    title: 'How we use your information',
    body: (
      <ul>
        <li>To call, message or email you about the product or service you asked about.</li>
        <li>To give you a demo, set up your software and provide training and support.</li>
        <li>To send quotes, invoices and process refunds.</li>
        <li>To improve our website, ads and services.</li>
      </ul>
    ),
  },
  {
    title: 'Sharing your information',
    body: (
      <p>
        We do <strong>not</strong> sell, rent or trade your personal information. We share it only with service providers
        that help us run our business (for example, our website hosting, database and email providers, and Meta when you
        submit a lead form on Facebook or Instagram), and only as needed for them to provide that service, or when required
        by law.
      </p>
    ),
  },
  {
    title: 'How long we keep it',
    body: (
      <p>
        We keep your details for as long as needed to respond to your enquiry and to serve you as a customer, and to meet
        any legal or accounting requirements. You can ask us to delete your details at any time.
      </p>
    ),
  },
  {
    title: 'Keeping your information safe',
    body: (
      <p>
        We use reasonable technical and organisational measures to protect your information from unauthorised access,
        loss or misuse. No method of transmission over the internet is completely secure, but we work to protect your data.
      </p>
    ),
  },
  {
    title: 'Your choices and rights',
    body: (
      <p>
        You can ask us to see, correct or delete the personal information we hold about you, or tell us to stop contacting
        you, by calling or emailing us using the details below. You can also block or delete cookies in your browser
        settings.
      </p>
    ),
  },
  {
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. The latest version will always be on this page with the date it was
        last updated.
      </p>
    ),
  },
  {
    title: 'Contact us',
    body: (
      <p>
        Rise Again Web Technologies, Nagercoil, Kanyakumari, Tamil Nadu, India
        <br />
        Phone: <a href="tel:+917530058236">+91 75300 58236</a>
        <br />
        Email: <a href="mailto:contact@riseagaintech.com">contact@riseagaintech.com</a>
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="pt-32 pb-12 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="tag mb-6">Legal</span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-4">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="text-slate-500">Last updated: {updated}</p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{s.title}</h2>
              <div className="text-slate-600 leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-brand-600 [&_a]:font-semibold [&_strong]:text-slate-800">
                {s.body}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
