import { NextRequest, NextResponse } from 'next/server';
import { webPayments } from '@/lib/mongo';
import { notifyTeam } from '@/lib/notify';
import { PLANS, validPaymentSignature } from '@/lib/razorpay';
import { OFFER } from '@/lib/offer';

// Pay page while the app is not connected: check Razorpay's signature, mark the payment paid, tell the team.
export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => ({}));
  const orderId = String(b.razorpay_order_id || '');
  const paymentId = String(b.razorpay_payment_id || '');
  const signature = String(b.razorpay_signature || '');
  if (!validPaymentSignature(orderId, paymentId, signature)) {
    return NextResponse.json({ error: `Payment could not be confirmed. If money was deducted, please call ${OFFER.phone}.` }, { status: 400 });
  }

  let amount = 0;
  let plan: 'first' | 'renewal' = 'first';
  try {
    const col = await webPayments();
    const p = await col.findOneAndUpdate(
      { orderId },
      { $set: { status: 'paid', paymentId, paidAt: new Date(), updatedAt: new Date() } },
      { returnDocument: 'after' }
    );
    if (p) {
      amount = p.amount;
      plan = p.plan;
      notifyTeam(`Payment received: ₹${p.amount} — ${p.shopName}`, [
        ['Shop', p.shopName], ['Name', p.name], ['Mobile', p.mobile], ['Email', p.email], ['City', p.city], ['Shop ID', p.shopCode],
        ['For', PLANS[p.plan].label], ['Amount', `₹${p.amount}`], ['Razorpay payment', paymentId], ['Razorpay order', orderId],
      ]);
    }
  } catch (e) {
    // The payment itself is safe in Razorpay; only our record failed.
    console.error('[pay/simple/verify] bookkeeping failed', e);
  }
  return NextResponse.json({ ok: true, paymentId, amount, plan });
}
