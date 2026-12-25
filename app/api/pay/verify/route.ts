import { NextRequest, NextResponse } from 'next/server';
import { registrations } from '@/lib/mongo';
import { SaasError, callSaas } from '@/lib/saas';
import { notifyTeam } from '@/lib/notify';

// "Pay now": Razorpay success → the app checks the signature and extends the shop.
export async function POST(req: NextRequest) {
  const b = await req.json().catch(() => ({}));
  try {
    const r = await callSaas<{ shopCode: string; kind: 'first' | 'renewal'; amount: number; paidUntil: string }>('pay-verify', {
      razorpay_order_id: String(b.razorpay_order_id || ''),
      razorpay_payment_id: String(b.razorpay_payment_id || ''),
      razorpay_signature: String(b.razorpay_signature || ''),
    });
    try {
      const col = await registrations();
      const reg = await col.findOneAndUpdate(
        { shopCode: r.shopCode },
        { $set: { status: 'paid', paidAt: new Date(), paidAmount: r.amount, updatedAt: new Date() } }
      );
      notifyTeam(`Payment received: ₹${r.amount} — Shop ID ${r.shopCode}`, [
        ['Shop ID', r.shopCode], ['Shop', reg?.shopName], ['Name', reg?.name], ['Mobile', reg?.mobile],
        ['Type', r.kind === 'first' ? 'First payment (software + year 1)' : 'Yearly hosting renewal'],
        ['Amount', `₹${r.amount}`], ['Paid until', new Date(r.paidUntil).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })],
      ]);
    } catch (e) {
      console.error('[pay/verify] bookkeeping failed', e);
    }
    return NextResponse.json(r);
  } catch (e) {
    if (e instanceof SaasError) return NextResponse.json({ error: e.message }, { status: e.status });
    throw e;
  }
}
