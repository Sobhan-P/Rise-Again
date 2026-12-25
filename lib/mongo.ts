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
  /** lead: gave name + number (step 1); otp_sent: filled the full form; trial_started: verified + shop created; paid: paid on the website. */
  status: 'lead' | 'otp_sent' | 'trial_started' | 'paid';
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
