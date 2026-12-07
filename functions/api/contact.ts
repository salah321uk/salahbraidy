/**
 * POST /api/contact – Cloudflare Pages Function.
 *
 * Receives the contact form, checks it (honeypot, required fields, lengths,
 * same-site origin and, when configured, Cloudflare Turnstile) and emails it
 * to Dr Breidi through Resend. Nothing is stored.
 *
 * Cloudflare Pages → Settings → Variables and secrets:
 *   RESEND_API_KEY        (secret, required)  Resend API key
 *   TURNSTILE_SECRET_KEY  (secret, optional)  Turnstile secret; if set, every
 *                                             submission must pass Turnstile
 *   CONTACT_TO            (optional)          default: salahbraidy@hotmail.co.uk
 *   CONTACT_FROM          (optional)          default: Website enquiries <enquiries@toxwitness.co.uk>
 *                                             (its domain must be verified in Resend)
 */

interface Env {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

interface Context {
  request: Request;
  env: Env;
}

const DEFAULT_TO = 'salahbraidy@hotmail.co.uk';
const DEFAULT_FROM = 'Website enquiries <enquiries@toxwitness.co.uk>';

const SERVICES: Record<string, string> = {
  'expert-witness': 'Expert Witness',
  consultancy: 'Laboratory Consultancy',
  training: 'Training',
  other: 'Other',
};

const LIMITS = { name: 120, organisation: 160, email: 200, phone: 40, deadline: 120, message: 5000 };

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** Single-line value: trimmed, control characters and line breaks removed, length capped. */
const line = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .trim()
    .slice(0, max);

async function passesTurnstile(token: string, secret: string, ip: string | null) {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  // Only accept submissions from this site
  const origin = request.headers.get('Origin');
  if (origin) {
    let sameSite = false;
    try {
      sameSite = new URL(origin).host === new URL(request.url).host;
    } catch {
      sameSite = false;
    }
    if (!sameSite) return json({ ok: false, error: 'forbidden' }, 403);
  }

  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'not_configured' }, 503);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400);
  }

  // Honeypot filled in: pretend it worked so bots learn nothing
  if (line(form.get('_gotcha'), 200)) return json({ ok: true });

  const name = line(form.get('name'), LIMITS.name);
  const organisation = line(form.get('organisation'), LIMITS.organisation);
  const email = line(form.get('email'), LIMITS.email);
  const phone = line(form.get('phone'), LIMITS.phone);
  const deadline = line(form.get('deadline'), LIMITS.deadline);
  const serviceKey = line(form.get('service'), 40);
  const service = SERVICES[serviceKey];
  const message = String(form.get('message') ?? '').trim().slice(0, LIMITS.message);
  const confirmed = form.get('confidential_confirmed') === 'yes' && form.get('privacy_consent') === 'yes';

  const emailOk = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);
  if (!name || !emailOk || !service || message.length < 10 || !confirmed) {
    return json({ ok: false, error: 'invalid' }, 422);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    const token = line(form.get('cf-turnstile-response'), 4096);
    const ok = await passesTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP'));
    if (!ok) return json({ ok: false, error: 'spam_check' }, 403);
  }

  const rows: [string, string][] = [
    ['Name', name],
    ['Organisation', organisation || 'Not given'],
    ['Email', email],
    ['Phone', phone || 'Not given'],
    ['Service', service],
    ['Deadline or hearing date', deadline || 'Not given'],
  ];

  const text = [
    'New enquiry from the website contact form.',
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Message:',
    message,
    '',
    'Reply to this email to answer the enquiry directly.',
  ].join('\n');

  const html = `<!doctype html><html><body style="font-family:Arial,Helvetica,sans-serif;color:#12284a;line-height:1.5">
<p style="margin:0 0 16px">New enquiry from the website contact form.</p>
<table cellpadding="6" style="border-collapse:collapse;font-size:15px">
${rows.map(([k, v]) => `<tr><td style="color:#5b6577;vertical-align:top;padding-right:16px">${escapeHtml(k)}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join('\n')}
</table>
<p style="margin:20px 0 6px;color:#5b6577">Message</p>
<div style="white-space:pre-wrap;font-size:15px;border-left:3px solid #b08d57;padding-left:12px">${escapeHtml(message)}</div>
<p style="margin-top:24px;font-size:13px;color:#5b6577">Reply to this email to answer the enquiry directly.</p>
</body></html>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM || DEFAULT_FROM,
      to: [env.CONTACT_TO || DEFAULT_TO],
      reply_to: `${name.replace(/["<>]/g, '')} <${email}>`,
      subject: `Website enquiry: ${service} from ${name}`,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error('Resend error', res.status, await res.text().catch(() => ''));
    return json({ ok: false, error: 'send_failed' }, 502);
  }

  return json({ ok: true });
};
