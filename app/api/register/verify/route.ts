import { NextRequest, NextResponse } from 'next/server';
import { registrations } from '@/lib/mongo';
import { SaasError, callSaas, clientIp } from '@/lib/saas';
import { notifyTeam } from '@/lib/notify';
import { allowed, normaliseMobile } from '@/lib/validate';

// Step 4 of the ad funnel: WhatsApp code + app password → shop created with a 30-day trial.
export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (!allowed(`verify:${ip}`, 30)) {
    return NextResponse.json({ error: 'Too many attempts. Please try again later.' }, { status: 429 });
  }
  const b = await req.json().catch(() => ({}));
  const mobile = normaliseMobile(String(b.mobile || ''));
  const otp = String(b.otp || '').replace(/\D/g, '');
  const password = String(b.password || '');
  if (!mobile) return NextResponse.json({ error: 'Mobile number missing. Please start again.' }, { status: 400 });
  if (otp.length !== 6) return NextResponse.json({ error: 'Enter the 6-digit code. / 6 இலக்க குறியீட்டை உள்ளிடவும்.' }, { status: 400 });
  if (password.length < 6) return NextResponse.json({ error: 'Password must be at least 6 characters. / கடவுச்சொல் குறைந்தது 6 எழுத்துகள்.' }, { status: 400 });

  const col = await registrations();
  const reg = await col.findOne({ mobile });
  if (!reg) return NextResponse.json({ error: 'Please fill the registration form first.' }, { status: 400 });

  try {
    const r = await callSaas<{ shopCode: string; trialEndsAt: string; loginUrl: string }>(
      'signup',
      {
        mobile, otp, password,
        ownerName: reg.name, shopName: reg.shopName, email: reg.email, address: reg.address, city: reg.city, utm: reg.utm,
      },
      ip
    );
    await col.updateOne(
      { mobile },
      { $set: { status: 'trial_started', shopCode: r.shopCode, trialEndsAt: new Date(r.trialEndsAt), updatedAt: new Date() } }
    );
    notifyTeam(`Trial started: ${reg.shopName} — Shop ID ${r.shopCode}`, [
      ['Name', reg.name], ['Shop', reg.shopName], ['Shop ID', r.shopCode], ['Mobile', mobile], ['Email', reg.email],
      ['Address', reg.address], ['City', reg.city],
      ['Trial ends', new Date(r.trialEndsAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })],
      ['To do', 'Call within 24 hours to schedule free training'],
    ]);
    return NextResponse.json({ ok: true, shopCode: r.shopCode, trialEndsAt: r.trialEndsAt, loginUrl: r.loginUrl });
  } catch (e) {
    if (e instanceof SaasError) return NextResponse.json({ error: e.message, code: e.data.code }, { status: e.status });
    throw e;
  }
}
