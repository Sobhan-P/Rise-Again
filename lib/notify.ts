import nodemailer from 'nodemailer';

const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Email the team about a funnel event. Never throws: a mail failure must not break sign-up. */
export async function notifyTeam(subject: string, rows: [string, unknown][]) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_PASS) return;
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    const body = rows
      .filter(([, v]) => v !== undefined && v !== '')
      .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;font-weight:bold;color:#475569;vertical-align:top;">${esc(k)}</td><td style="padding:6px 0;">${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
      .join('');
    await transporter.sendMail({
      from: `"Rise Again Web" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_EMAIL || 'contact@riseagaintech.com',
      subject,
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;"><h2 style="color:#2563eb;">${esc(subject)}</h2><table style="border-collapse:collapse;">${body}</table><p style="color:#94a3b8;font-size:12px;margin-top:24px;">riseagaintech.com · pawn software funnel</p></div>`,
    });
  } catch (e) {
    console.error('[notify] mail failed', e);
  }
}
