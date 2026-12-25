import { NextRequest, NextResponse } from 'next/server';
import { registrations } from '@/lib/mongo';
import { clientIp } from '@/lib/saas';
import { notifyTeam } from '@/lib/notify';
import { allowed, normaliseMobile } from '@/lib/validate';

// Step 1 of the ad funnel: name + WhatsApp number, before the software video plays.
export async function POST(req: NextRequest) {
  if (!allowed(`lead:${clientIp(req)}`, 15)) {
    return NextResponse.json({ error: 'Too many attempts. Please try again later or call +91 75300 58236.' }, { status: 429 });
  }
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || '').trim().slice(0, 80);
  const mobile = normaliseMobile(String(b.mobile || ''));
  const utm: Record<string, string> = {};
  if (b.utm && typeof b.utm === 'object') {
    for (const [k, v] of Object.entries(b.utm as Record<string, unknown>)) {
      if (/^(utm_[a-z]+|fbclid)$/.test(k) && typeof v === 'string' && v) utm[k] = v.slice(0, 200);
    }
  }
  if (!name) return NextResponse.json({ error: 'Enter your name. / உங்கள் பெயரை உள்ளிடவும்.' }, { status: 400 });
  if (!mobile) return NextResponse.json({ error: 'Enter a valid 10-digit WhatsApp number. / சரியான WhatsApp எண்ணை உள்ளிடவும்.' }, { status: 400 });

  try {
    const col = await registrations();
    const now = new Date();
    const prev = await col.findOne({ mobile });
    if (!prev) {
      await col.insertOne({ mobile, name, shopName: '', email: '', address: '', city: '', utm, status: 'lead', createdAt: now, updatedAt: now });
      notifyTeam(`New lead: ${name} — ${mobile}`, [
        ['Name', name],
        ['WhatsApp', mobile],
        ['Campaign', Object.entries(utm).map(([k, v]) => `${k}=${v}`).join('\n')],
        ['Status', 'Watching the software video (not registered yet)'],
      ]);
    } else if (prev.status === 'lead' || prev.status === 'otp_sent') {
      await col.updateOne({ mobile }, { $set: { name, ...(Object.keys(utm).length ? { utm } : {}), updatedAt: now } });
    }
    // Already has a shop: nothing to change. The page still plays the video.
    return NextResponse.json({ ok: true, registered: prev?.status === 'trial_started' || prev?.status === 'paid' });
  } catch (e) {
    console.error('[register/lead]', e);
    // Never block the video on a database hiccup.
    return NextResponse.json({ ok: true });
  }
}
