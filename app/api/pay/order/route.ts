import { NextRequest, NextResponse } from 'next/server';
import { SaasError, callSaas, clientIp } from '@/lib/saas';
import { allowed } from '@/lib/validate';

// "Pay now": Shop ID + mobile → Razorpay order (amount decided by the app's pricing).
export async function POST(req: NextRequest) {
  if (!allowed(`pay:${clientIp(req)}`, 20)) {
    return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 });
  }
  const b = await req.json().catch(() => ({}));
  try {
    const r = await callSaas('pay-order', { shopCode: String(b.shopCode || ''), mobile: String(b.mobile || '') });
    return NextResponse.json(r);
  } catch (e) {
    if (e instanceof SaasError) return NextResponse.json({ error: e.message }, { status: e.status });
    throw e;
  }
}
