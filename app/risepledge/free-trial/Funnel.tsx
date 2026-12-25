'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ProductMark from '@/components/ProductMark';
import { RISEPLEDGE } from '@/lib/products';
import { OFFER, inr } from '@/lib/offer';
import { track } from '@/lib/pixel';

const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || '').replace(/\/$/, '');
const PLAY_STORE_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL || '';
const VIDEO = {
  mobile: { src: '/videos/rise-again-gold-loan-mobile.mp4', poster: '/videos/rise-again-gold-loan-mobile.jpg' },
  desktop: { src: '/videos/rise-again-gold-loan-desktop.mp4', poster: '/videos/rise-again-gold-loan-desktop.jpg' },
};
const SKIP_AFTER = 30; // seconds of video before "skip" appears

type Step = 'lead' | 'video' | 'details' | 'code' | 'done' | 'requested';

const field =
  'w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100';
const label = 'block text-sm font-bold text-slate-700 mb-1';
const ta = 'font-normal text-slate-500';
const bigBtn =
  'w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-brand px-6 py-4 text-lg font-extrabold text-white shadow-lg shadow-brand-600/30 transition hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-60 disabled:hover:translate-y-0';

const features = [
  ['New pawn in one minute', 'customer, jewellery & ID photos'],
  ['Interest calculated automatically', 'part payment, close, top-up, repledge'],
  ['WhatsApp in one tap', 'amount due, overdue reminder, gold price alert'],
  ['Gold rate risk alerts', 'see loans worth less than the gold'],
  ['Day book & cash count', 'every rupee in and out'],
  ['Reports & Excel', 'daily report, cash flow, profit'],
  ['Bank repledge tracking', 'bank loans and bank interest'],
  ['Branches & staff logins', 'with an activity log'],
  ['Voice guide in 6 languages', 'English, தமிழ், മലയാളം, हिन्दी, తెలుగు, ಕನ್ನಡ'],
  ['Mobile + computer', 'safe in the cloud, regular backups'],
];

function useUtm() {
  const [utm, setUtm] = useState<Record<string, string>>({});
  useEffect(() => {
    const out: Record<string, string> = {};
    try {
      Object.assign(out, JSON.parse(sessionStorage.getItem('ra_utm') || '{}'));
    } catch {}
    new URLSearchParams(window.location.search).forEach((v, k) => {
      if (/^(utm_[a-z]+|fbclid)$/.test(k) && v) out[k] = v.slice(0, 200);
    });
    try {
      sessionStorage.setItem('ra_utm', JSON.stringify(out));
    } catch {}
    setUtm(out);
  }, []);
  return utm;
}

async function post(url: string, body: unknown) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong. Please try again.') as Error & { code?: string };
    err.code = data.code;
    throw err;
  }
  return data;
}

function Check() {
  return (
    <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );
}

function StepDots({ step, online }: { step: Step; online: boolean }) {
  const idx = { lead: 0, video: 1, details: 2, code: 2, done: 3, requested: 3 }[step];
  const names = ['Your number', 'Watch video', 'Register', online ? 'Download' : 'Done'];
  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-5 text-[11px] sm:text-xs font-bold">
      {names.map((n, i) => (
        <div key={n} className="flex items-center gap-1.5 sm:gap-2">
          <span className={`flex items-center gap-1.5 ${i <= idx ? 'text-brand-700' : 'text-slate-400'}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center ${i < idx ? 'bg-emerald-500 text-white' : i === idx ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
              {i < idx ? '✓' : i + 1}
            </span>
            <span className="hidden sm:inline">{n}</span>
          </span>
          {i < names.length - 1 && <span className="w-4 sm:w-6 h-0.5 bg-slate-200" />}
        </div>
      ))}
    </div>
  );
}

/**
 * online: the website is connected to the app, so registering creates the shop
 * straight away (WhatsApp code + password). Not connected: registering saves a
 * request and the team calls to set the shop up.
 */
export default function Funnel({ online = true }: { online?: boolean }) {
  const utm = useUtm();
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wantPlay = useRef(false);

  const [step, setStep] = useState<Step>('lead');
  const [form, setForm] = useState({ name: '', mobile: '', shopName: '', email: '', address: '', city: '' });
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [taken, setTaken] = useState(false);
  const [result, setResult] = useState<{ shopCode: string; trialEndsAt: string; loginUrl: string } | null>(null);

  const [isMobile, setIsMobile] = useState(true);
  const [needsTap, setNeedsTap] = useState(false);
  const [watched, setWatched] = useState(0);

  useEffect(() => {
    setIsMobile(window.matchMedia('(max-width: 767px)').matches);
    track('ViewContent', { content_name: 'Pawn broker software', value: OFFER.firstPayment, currency: 'INR' });
  }, []);

  const video = isMobile ? VIDEO.mobile : VIDEO.desktop;
  const scrollToCard = () => setTimeout(() => cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function startVideo() {
    const v = videoRef.current;
    if (!v) return;
    wantPlay.current = true;
    v.muted = false;
    try {
      await v.play();
      setNeedsTap(false);
    } catch {
      // Browser blocked sound: play muted and offer a "tap for sound" button.
      v.muted = true;
      v.play().catch(() => {});
      setNeedsTap(true);
    }
  }

  async function submitLead(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    // Unlock playback inside the click, so the video can start with sound after the request.
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.play()
        .then(() => {
          if (!wantPlay.current) v.pause();
        })
        .catch(() => {});
    }
    setBusy(true);
    try {
      await post('/api/register/lead', { name: form.name, mobile: form.mobile, utm });
      track('Lead', { content_name: 'Pawn broker software video', value: OFFER.firstPayment, currency: 'INR' });
      scrollToCard();
      if (watched >= SKIP_AFTER) {
        setStep('details'); // came back only to fix the name or number
      } else {
        setStep('video');
        setTimeout(startVideo, 120);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function toDetails() {
    wantPlay.current = false;
    videoRef.current?.pause();
    setStep('details');
    scrollToCard();
  }

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault();
    setError('');
    setInfo('');
    setTaken(false);
    setBusy(true);
    try {
      const d = await post('/api/register/start', { ...form, utm });
      if (d.requested) {
        setStep('requested');
        track('CompleteRegistration', { content_name: 'Pawn broker software', value: OFFER.firstPayment, currency: 'INR' }, `req-${form.mobile}`);
        scrollToCard();
        return;
      }
      setStep('code');
      setInfo(
        d.devOtp ? `Test mode — code: ${d.devOtp}` : `We sent a 6-digit code to WhatsApp ${form.mobile}. / உங்கள் WhatsApp-க்கு குறியீடு அனுப்பப்பட்டது.`
      );
    } catch (err) {
      const x = err as Error & { code?: string };
      if (x.code === 'MOBILE_TAKEN') setTaken(true);
      setError(x.message);
    } finally {
      setBusy(false);
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match. / கடவுச்சொற்கள் பொருந்தவில்லை.');
      return;
    }
    setBusy(true);
    try {
      const d = await post('/api/register/verify', { mobile: form.mobile, otp, password });
      setResult(d);
      setStep('done');
      track('CompleteRegistration', { content_name: 'Pawn broker software', value: OFFER.firstPayment, currency: 'INR' }, `reg-${d.shopCode}`);
      track('StartTrial', { value: OFFER.firstPayment, currency: 'INR', predicted_ltv: OFFER.firstPayment }, `trial-${d.shopCode}`);
      scrollToCard();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const trialEnd = result ? new Date(result.trialEndsAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const wide = step === 'video';

  return (
    <div className="bg-surface">
      {/* ===================== SCREAMING HERO ===================== */}
      <section className="relative overflow-hidden bg-gradient-brand pt-5 pb-40 sm:pb-44">
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="blob w-[28rem] h-[28rem] bg-yellow-300 -top-24 -right-24 opacity-20" />
        <header className="relative max-w-5xl mx-auto px-4 flex items-center justify-between mb-8 sm:mb-10">
          <Link href={RISEPLEDGE.href} className="flex items-center gap-2 text-white">
            <ProductMark product={RISEPLEDGE} size="sm" />
            <span className="font-extrabold leading-tight text-lg">{RISEPLEDGE.name}<span className="block text-[10px] font-semibold tracking-[0.15em] text-blue-100">BY RISE AGAIN WEB TECHNOLOGIES</span></span>
          </Link>
          <a href={OFFER.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/30 px-4 py-2 text-sm font-bold text-white hover:bg-white/25">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            <span className="hidden sm:inline">{OFFER.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </header>
        <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
          <span className="inline-block rounded-full bg-white/15 border border-white/30 px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide uppercase">
            RisePledge · Pawn Broker &amp; Gold Loan Software
          </span>

          <h1 className="mt-5 font-black leading-[0.95] tracking-tight">
            <span className="block text-6xl sm:text-8xl md:text-9xl drop-shadow-lg">30 DAYS</span>
            <span className="block text-5xl sm:text-7xl md:text-8xl text-yellow-300 drop-shadow-lg">FREE TRIAL</span>
          </h1>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-yellow-300 px-5 sm:px-8 py-3 text-slate-900 shadow-xl shadow-black/20 animate-[ra-beat_1.8s_ease-in-out_infinite]">
            <span className="text-xl sm:text-3xl font-black">+ FREE UNLIMITED TRAINING</span>
          </div>

          <p className="mt-5 text-lg sm:text-2xl font-bold text-blue-50">30 நாட்கள் இலவசம் · அளவற்ற இலவச பயிற்சி</p>
          <p className="mt-2 text-sm sm:text-base text-blue-100">
            Run your pawn shop on your mobile &amp; computer · No payment to start · 1 year free feature updates
          </p>
        </div>
      </section>

      {/* ===================== FUNNEL CARD ===================== */}
      <section className="relative -mt-32 sm:-mt-36 px-3 sm:px-4 pb-12">
        <div ref={cardRef} className={`scroll-mt-20 mx-auto bg-white rounded-3xl shadow-2xl shadow-brand-900/20 border border-slate-100 p-4 sm:p-8 transition-all ${wide ? 'max-w-4xl' : 'max-w-xl'}`}>
          <StepDots step={step} online={online} />

          {/* Step 1 — name + WhatsApp */}
          {step === 'lead' && (
            <form onSubmit={submitLead} className="space-y-4">
              <div className="text-center">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Watch the full software video</h2>
                <p className="text-slate-600 mt-1">See every feature in 2 minutes · <span className="text-slate-500">முழு வீடியோவைப் பாருங்கள்</span></p>
              </div>
              <div>
                <label className={label}>Your name <span className={ta}>/ உங்கள் பெயர்</span></label>
                <input className={field} value={form.name} onChange={set('name')} autoComplete="name" required maxLength={80} />
              </div>
              <div>
                <label className={label}>WhatsApp number <span className={ta}>/ WhatsApp எண்</span></label>
                <div className="flex gap-2">
                  <span className="rounded-xl border-2 border-slate-200 bg-slate-50 px-3 py-3.5 font-bold text-slate-700">+91</span>
                  <input
                    className={`${field} tracking-wider font-semibold`}
                    value={form.mobile}
                    onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value.replace(/[^\d ]/g, '') }))}
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="98765 43210"
                    required
                  />
                </div>
              </div>
              {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}
              <button disabled={busy} className={bigBtn}>
                {busy ? 'Please wait…' : (
                  <>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    Watch the video / வீடியோ பார்க்க
                  </>
                )}
              </button>
              <p className="text-xs text-slate-400 text-center">
                Our team may call you on this number to help you. <Link href="/privacy" className="underline">Privacy policy</Link>
              </p>
            </form>
          )}

          {/* Step 2 — the video (kept mounted from step 1 so playback is unlocked by the click) */}
          <div className={step === 'video' ? '' : 'hidden'}>
            <div className="text-center mb-4">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {form.name ? `${form.name.split(' ')[0]}, here's` : "Here's"} RisePledge
              </h2>
              <p className="text-sm text-slate-500">After the video, register for your free trial · வீடியோவிற்குப் பிறகு பதிவு செய்யுங்கள்</p>
            </div>
            <div className={`relative mx-auto overflow-hidden rounded-2xl bg-black shadow-xl ${isMobile ? 'max-w-sm aspect-[9/16] max-h-[78vh]' : 'aspect-video'}`}>
              <video
                ref={videoRef}
                key={video.src}
                className="w-full h-full object-contain"
                src={video.src}
                poster={video.poster}
                playsInline
                preload="metadata"
                controls
                controlsList="nodownload"
                onTimeUpdate={(e) => {
                  const t = e.currentTarget.currentTime;
                  setWatched((w) => Math.max(w, t));
                }}
                onEnded={toDetails}
              />
              {needsTap && (
                <button
                  type="button"
                  onClick={() => {
                    const v = videoRef.current;
                    if (v) {
                      v.muted = false;
                      v.play().catch(() => {});
                    }
                    setNeedsTap(false);
                  }}
                  className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full bg-yellow-300 px-5 py-2.5 font-extrabold text-slate-900 shadow-lg"
                >
                  🔊 Tap for sound
                </button>
              )}
            </div>
            <div className="mt-4 text-center">
              {watched >= SKIP_AFTER ? (
                <button type="button" onClick={toDetails} className={`${bigBtn} max-w-md`}>
                  Register for free trial →
                </button>
              ) : (
                <p className="text-sm text-slate-400">Registration opens after the video</p>
              )}
            </div>
          </div>

          {/* Step 3 — full registration */}
          {step === 'details' && (
            <form onSubmit={sendCode} className="space-y-3">
              <div className="text-center mb-2">
                <h2 className="text-2xl font-black text-slate-900">Register for your free trial</h2>
                <p className="text-sm text-slate-500">30 days free · no payment now · இலவச பதிவு</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-sm text-slate-600 flex justify-between items-center">
                <span>{form.name} · +91 {form.mobile}</span>
                <button type="button" className="text-brand-600 font-semibold" onClick={() => setStep('lead')}>Change</button>
              </div>
              <div>
                <label className={label}>Shop name <span className={ta}>/ கடையின் பெயர்</span></label>
                <input className={field} value={form.shopName} onChange={set('shopName')} autoComplete="organization" required maxLength={80} />
              </div>
              <div>
                <label className={label}>Email <span className={ta}>/ மின்னஞ்சல்</span></label>
                <input className={field} type="email" value={form.email} onChange={set('email')} autoComplete="email" required maxLength={120} />
              </div>
              <div>
                <label className={label}>Shop address <span className={ta}>/ கடை முகவரி</span></label>
                <textarea className={field} rows={2} value={form.address} onChange={set('address')} autoComplete="street-address" required maxLength={300} />
              </div>
              <div>
                <label className={label}>Town / city <span className={ta}>/ ஊர்</span></label>
                <input className={field} value={form.city} onChange={set('city')} autoComplete="address-level2" maxLength={80} />
              </div>
              {error && (
                <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  {error}
                  {taken && (
                    <div className="mt-2 flex flex-wrap gap-3 font-semibold">
                      {APP_URL && <a className="text-brand-600 underline" href={`${APP_URL}/login`}>Open the app</a>}
                      <Link className="text-brand-600 underline" href="/risepledge/pay">Pay now</Link>
                    </div>
                  )}
                </div>
              )}
              <button disabled={busy} className={bigBtn}>{online
                  ? busy ? 'Sending code…' : 'Send code on WhatsApp / குறியீடு அனுப்பு'
                  : busy ? 'Registering…' : 'Register for free trial / பதிவு செய்'}</button>
            </form>
          )}

          {/* Step 3b — WhatsApp code + password */}
          {step === 'code' && (
            <form onSubmit={verify} className="space-y-3">
              <div className="text-center mb-2">
                <h2 className="text-2xl font-black text-slate-900">Almost done!</h2>
                <p className="text-sm text-slate-500">Enter the code and set your app password</p>
              </div>
              {info && <p className="text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">{info}</p>}
              <div>
                <label className={label}>6-digit code <span className={ta}>/ குறியீடு</span></label>
                <input
                  className={`${field} text-center text-2xl font-black tracking-[0.5em]`}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                />
              </div>
              <div>
                <label className={label}>Create app password <span className={ta}>/ App கடவுச்சொல்</span></label>
                <input className={field} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" minLength={6} required />
                <p className="text-xs text-slate-500 mt-1">At least 6 characters. You will use this to log in.</p>
              </div>
              <div>
                <label className={label}>Confirm password <span className={ta}>/ மீண்டும்</span></label>
                <input className={field} type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" minLength={6} required />
              </div>
              {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>}
              <button disabled={busy} className={bigBtn}>{busy ? 'Creating your account…' : 'Start my free trial / தொடங்கு'}</button>
              <div className="flex justify-between text-sm">
                <button type="button" className="text-slate-500 underline" onClick={() => { setStep('details'); setError(''); setOtp(''); }}>
                  ← Change details
                </button>
                <button type="button" disabled={busy} className="text-brand-600 underline" onClick={() => sendCode()}>
                  Resend code
                </button>
              </div>
            </form>
          )}

          {/* Step 4 (app not connected) — registered; the team calls to set up the shop */}
          {step === 'requested' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
                <svg className="w-9 h-9 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">You are registered for the free trial!</h2>
              <p className="text-slate-600">இலவச பயன்பாட்டிற்கு பதிவு செய்யப்பட்டது</p>

              <div className="mt-5 text-left text-sm text-slate-700 space-y-3 rounded-2xl bg-yellow-50 border border-yellow-200 p-4">
                <p>
                  <b>📞 What happens next:</b> our team will call you on <b>+91 {form.mobile}</b> within 24 hours to set up {form.shopName || 'your shop'}, give you your Shop ID and login, and start your free training.
                  <span className="block text-xs text-slate-500">24 மணி நேரத்தில் உங்களை அழைத்து கடையை அமைத்து, பயிற்சி தருவோம்.</span>
                </p>
                <p>
                  <b>📅 Free trial:</b> {OFFER.trialDays} days from the day your shop is set up. After that {inr(OFFER.firstPayment)} one-time (includes first year hosting), then {inr(OFFER.renewal)}/year hosting.
                </p>
              </div>

              <div className="mt-5 grid gap-3">
                <a href={OFFER.whatsapp} target="_blank" rel="noreferrer" className={bigBtn}>
                  Can&apos;t wait? WhatsApp us now
                </a>
                <a href={OFFER.phoneHref} className="btn-secondary justify-center py-3.5 text-base">Call {OFFER.phone}</a>
              </div>
            </div>
          )}

          {/* Step 4 — done: Shop ID + download */}
          {step === 'done' && result && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
                <svg className="w-9 h-9 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">Your 30-day free trial has started!</h2>
              <p className="text-slate-600">உங்கள் இலவச பயன்பாடு தொடங்கியது</p>

              <div className="mt-5 rounded-2xl bg-brand-50 border-2 border-brand-100 p-5">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Your Shop ID / கடை எண்</div>
                <div className="text-5xl font-black tracking-[0.2em] text-brand-700 mt-1">{result.shopCode}</div>
                <div className="text-sm text-slate-600 mt-2">
                  Log in with Shop ID <b>{result.shopCode}</b>, username <b>admin</b> and your password.
                  <br />
                  We also sent this to your WhatsApp.
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {PLAY_STORE_URL && (
                  <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-2xl bg-slate-900 px-6 py-4 text-white font-extrabold text-lg shadow-lg hover:bg-black">
                    <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor"><path d="M3.6 1.8c-.3.3-.4.7-.4 1.2v18c0 .5.1.9.4 1.2l10-10.2-10-10.2zm11 11.1 2.7 2.7-11.5 6.6 8.8-9.3zm0-1.8L5.8 1.8l11.5 6.6-2.7 2.7zm3.7-2 3 1.7c.9.5.9 1.8 0 2.3l-3 1.7-3-3 3-2.7z" /></svg>
                    Download from Play Store
                  </a>
                )}
                <a href={result.loginUrl} className={PLAY_STORE_URL ? 'btn-secondary justify-center py-3.5 text-base' : bigBtn}>
                  {PLAY_STORE_URL ? 'Or open in your browser →' : 'Open the app now →'}
                </a>
              </div>

              <div className="mt-6 text-left text-sm text-slate-700 space-y-3 rounded-2xl bg-yellow-50 border border-yellow-200 p-4">
                <p>
                  <b>📞 Free unlimited training:</b> our team will call you within 24 hours to set up your shop and train you and your staff, as many times as you need.
                  <span className="block text-xs text-slate-500">24 மணி நேரத்தில் இலவச பயிற்சிக்கு அழைப்போம்.</span>
                </p>
                <p>
                  <b>📅 Trial ends:</b> {trialEnd}. After that {inr(OFFER.firstPayment)} one-time (includes first year hosting), then {inr(OFFER.renewal)}/year hosting.
                </p>
                <p className="text-xs text-slate-500">
                  Ready to buy?{' '}
                  <Link className="text-brand-600 underline" href={`/risepledge/pay?shop=${result.shopCode}`}>Pay online</Link>. Your trial days are not lost: the paid year starts when the trial ends.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 text-center text-sm text-slate-600 space-y-1">
          <div>
            Questions? Call <a className="font-bold text-brand-600" href={OFFER.phoneHref}>{OFFER.phone}</a> or{' '}
            <a className="font-bold text-emerald-600" href={OFFER.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
          <div>
            Already registered? <Link className="font-bold text-brand-600" href="/risepledge/pay">Pay now →</Link>
          </div>
        </div>
      </section>

      {/* ===================== WHAT YOU GET ===================== */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl shadow-card p-6 sm:p-8">
            <h3 className="text-2xl font-black text-slate-900">What you get</h3>
            <div className="mt-4 space-y-3">
              {[
                ['30 days free trial', 'Use every feature. No payment to start.'],
                ['Free unlimited training', 'On call or at your shop, for you and your staff.'],
                ['1 year free feature updates', 'Every improvement we make, you get it.'],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-3 rounded-2xl bg-brand-50 border border-brand-100 p-4">
                  <Check />
                  <div>
                    <div className="font-extrabold text-brand-800">{t}</div>
                    <div className="text-sm text-slate-600">{d}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-5">
              <div className="text-sm font-bold text-emerald-800">After the free trial / இலவச காலத்திற்குப் பிறகு</div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-8 gap-y-2">
                <div>
                  <span className="text-4xl font-black text-slate-900">{inr(OFFER.firstPayment)}</span>
                  <span className="text-slate-600"> one-time</span>
                  <div className="text-xs text-slate-500">Software + first year hosting</div>
                </div>
                <div>
                  <span className="text-2xl font-black text-slate-900">{inr(OFFER.renewal)}</span>
                  <span className="text-slate-600"> / year</span>
                  <div className="text-xs text-slate-500">Hosting from the 2nd year</div>
                </div>
              </div>
              <div className="mt-2 text-xs text-slate-500">Prices include GST. Pay online by UPI, card or net banking.</div>
            </div>
          </div>
          <div className="bg-white rounded-3xl shadow-card p-6 sm:p-8">
            <h3 className="text-2xl font-black text-slate-900">Everything your pawn shop needs</h3>
            <ul className="mt-4 space-y-3">
              {features.map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <Check />
                  <div>
                    <div className="font-bold text-slate-900">{t}</div>
                    <div className="text-sm text-slate-500">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className={`${bigBtn} mt-6`}
            >
              Start my 30 days free trial ↑
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
