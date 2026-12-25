import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';
import { webPayments } from '@/lib/mongo';
import { clientIp } from '@/lib/saas';
import { PLANS, type Plan, createRazorpayOrder, razorpayConfigured } from '@/lib/razorpay';
import { EMAIL_RE, allowed, normaliseMobile } from '@/lib/validate';
import { OFFER } from '@/lib/offer';

// Pay page while the app is not connected: customer details → Razorpay order for the one-time purchase.
// Renewals need the shop's record in the app, so they are not sold here. The amount never comes from the browser.
export async function POST(req: NextRequest) {
  if (!allowed(`spay:${clientIp(req)}`, 20)) {
    return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 });
  }
  if (!razorpayConfigured()) {
    return NextResponse.json({ error: `Online payment is opening soon. To pay now, please call ${OFFER.phone}.` }, { status: 503 });
  }
  const b = await req.json().catch(() => ({}));
  const plan: Plan = 'first';
  const name = String(b.name || '').trim().slice(0, 80);
  const shopName = String(b.shopName || '').trim().slice(0, 80);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 120);
  const city = String(b.city || '').trim().slice(0, 80);
  const shopCode = '';
  const mobile = normaliseMobile(String(b.mobile || ''));

  if (!name) return NextResponse.json({ error: 'Enter your name.' }, { status: 400 });
  if (!shopName) return NextResponse.json({ error: 'Enter your shop name.' }, { status: 400 });
  if (!mobile) return NextResponse.json({ error: 'Enter a valid 10-digit mobile number.' }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });

  const { amount, label } = PLANS[plan];
  try {
    const receipt = `rp_${Date.now().toString(36)}_${randomBytes(3).toString('hex')}`;
    const order = await createRazorpayOrder(amount, receipt, { product: 'RisePledge', plan, name, shopName, mobile });
    try {
      const now = new Date();
      await (await webPayments()).insertOne({
        orderId: order.orderId, plan, amount, name, shopName, mobile, email, city, shopCode, status: 'created', createdAt: now, updatedAt: now,
      });
    } catch (e) {
      console.error('[pay/simple/order] save failed', e);
    }
    return NextResponse.json({ ...order, amount, label, name, email, mobile });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 });
  }
}
