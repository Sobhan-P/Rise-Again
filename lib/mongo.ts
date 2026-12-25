import { MongoClient } from 'mongodb';

let client: MongoClient | null = null;

/** The website's own database (contact enquiries, ad-funnel registrations). */
export async function websiteDb() {
  if (!client) {
    client = new MongoClient(process.env.MONGODB_URI!);
    await client.connect();
  }
  return client.db('riseagain');
}

export interface Registration {
  mobile: string;
  name: string;
  shopName: string;
  email: string;
  address: string;
  city: string;
  utm?: Record<string, string>;
  /**
   * lead: gave name + number (step 1); otp_sent: filled the full form; trial_started: verified + shop created; paid: paid on the website.
   * trial_requested: filled the full form while the app is not connected, so the team sets the shop up by phone.
   */
  status: 'lead' | 'otp_sent' | 'trial_requested' | 'trial_started' | 'paid';
  shopCode?: string;
  trialEndsAt?: Date;
  paidAt?: Date;
  paidAmount?: number;
  createdAt: Date;
  updatedAt: Date;
}

let indexed = false;
export async function registrations() {
  const col = (await websiteDb()).collection<Registration>('registrations');
  if (!indexed) {
    indexed = true;
    await Promise.all([col.createIndex({ mobile: 1 }, { unique: true }), col.createIndex({ shopCode: 1 })]).catch((e) => {
      indexed = false;
      console.error('[registrations] index', e);
    });
  }
  return col;
}

/** Payments taken by the website itself (pay page, while the app is not connected). */
export interface WebPayment {
  orderId: string;
  plan: 'first' | 'renewal';
  amount: number;
  name: string;
  shopName: string;
  mobile: string;
  email: string;
  city: string;
  shopCode: string;
  status: 'created' | 'paid';
  paymentId?: string;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

let paymentsIndexed = false;
export async function webPayments() {
  const col = (await websiteDb()).collection<WebPayment>('payments');
  if (!paymentsIndexed) {
    paymentsIndexed = true;
    await col.createIndex({ orderId: 1 }, { unique: true }).catch((e) => {
      paymentsIndexed = false;
      console.error('[payments] index', e);
    });
  }
  return col;
}
