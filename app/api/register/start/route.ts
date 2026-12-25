import { NextRequest, NextResponse } from 'next/server';
import { registrations } from '@/lib/mongo';
import { SaasError, callSaas, clientIp, saasConfigured } from '@/lib/saas';
import { notifyTeam } from '@/lib/notify';
import { EMAIL_RE, allowed, normaliseMobile } from '@/lib/validate';

// Step 3 of the ad funnel (after the video): save the full details, then send the WhatsApp code.
export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  if (!allowed(`start:${ip}`, 15)) {
    return NextResponse.json({ error: 'Too many attempts. Please try again later or call +91 75300 58236.' }, { status: 429 });
  }
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || '').trim().slice(0, 80);
  const shopName = String(b.shopName || '').trim().slice(0, 80);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 120);
  const address = String(b.address || '').trim().slice(0, 300);
  const city = String(b.city || '').trim().slice(0, 80);
  const mobile = normaliseMobile(String(b.mobile || ''));
  const utm: Record<string, string> = {};
  if (b.utm && typeof b.utm === 'object') {
    for (const [k, v] of Object.entries(b.utm as Record<string, unknown>)) {
      if (/^(utm_[a-z]+|fbclid)$/.test(k) && typeof v === 'string' && v) utm[k] = v.slice(0, 200);
    }
  }

  if (!name) return NextResponse.json({ error: 'Enter your name. / உங்கள் பெயரை உள்ளிடவும்.' }, { status: 400 });
  if (!shopName) return NextResponse.json({ error: 'Enter your shop name. / கடையின் பெயரை உள்ளிடவும்.' }, { status: 400 });
  if (!mobile) return NextResponse.json({ error: 'Enter a valid 10-digit mobile number. / சரியான மொபைல் எண்ணை உள்ளிடவும்.' }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Enter a valid email address. / சரியான மின்னஞ்சலை உள்ளிடவும்.' }, { status: 400 });
  if (!address) return NextResponse.json({ error: 'Enter your shop address. / கடை முகவரியை உள்ளிடவும்.' }, { status: 400 });

  // App not connected yet: register the request and the team sets the shop up by phone.
  if (!saasConfigured()) {
    try {
      const col = await registrations();
      const now = new Date();
      const prev = await col.findOne({ mobile });
      if (prev && (prev.status === 'trial_started' || prev.status === 'paid')) {
        return NextResponse.json({ ok: true, requested: true, existing: true });
      }
      if (prev) {
        await col.updateOne(
          { mobile },
          { $set: { name, shopName, email, address, city, status: 'trial_requested', ...(Object.keys(utm).length ? { utm } : {}), updatedAt: now } }
        );
      } else {
        await col.insertOne({ mobile, name, shopName, email, address, city, utm, status: 'trial_requested', createdAt: now, updatedAt: now });
      }
      if (prev?.status !== 'trial_requested') {
        notifyTeam(`Free trial request: ${shopName} (${city || 'city not given'}) — call ${mobile}`, [
          ['Name', name], ['Shop', shopName], ['Mobile', mobile], ['Email', email], ['Address', address], ['City', city],
          ['Campaign', Object.entries(utm).map(([k, v]) => `${k}=${v}`).join('\n')],
          ['Status', 'Registered for the free trial. Call to set up the shop.'],
        ]);
      }
      return NextResponse.json({ ok: true, requested: true });
    } catch (e) {
      console.error('[register/start] request save failed', e);
      return NextResponse.json({ error: 'Could not save your details. Please try again or call +91 75300 58236.' }, { status: 500 });
    }
  }

  // Save first: even if they never enter the code, the team can call them.
  try {
    const col = await registrations();
    const now = new Date();
    const prev = await col.findOne({ mobile });
    if (prev && (prev.status === 'trial_started' || prev.status === 'paid')) {
      // Already has a shop: keep the original record as it is.
    } else if (prev) {
      await col.updateOne(
        { mobile },
        { $set: { name, shopName, email, address, city, status: 'otp_sent', ...(Object.keys(utm).length ? { utm } : {}), updatedAt: now } }
      );
    } else {
      await col.insertOne({ mobile, name, shopName, email, address, city, utm, status: 'otp_sent', createdAt: now, updatedAt: now });
    }
    if (!prev) {
      notifyTeam(`New pawn software lead: ${shopName} (${city || 'city not given'})`, [
        ['Name', name], ['Shop', shopName], ['Mobile', mobile], ['Email', email], ['Address', address], ['City', city],
        ['Campaign', Object.entries(utm).map(([k, v]) => `${k}=${v}`).join('\n')],
        ['Status', 'Filled the form; waiting for WhatsApp code'],
      ]);
    }
  } catch (e) {
    console.error('[register/start] save failed', e);
  }

  try {
    const r = await callSaas<{ devOtp?: string }>('otp', { mobile }, ip);
    return NextResponse.json({ ok: true, mobile, ...(r.devOtp ? { devOtp: r.devOtp } : {}) });
  } catch (e) {
    if (e instanceof SaasError) {
      return NextResponse.json({ error: e.message, code: e.data.code }, { status: e.status });
    }
    throw e;
  }
}
