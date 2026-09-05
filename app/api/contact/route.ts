const attempts = new Map<string, { count: number; resetAt: number }>();

const clean = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[character] || character);

export async function POST(request: Request) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return Response.json({ error: 'Email service is not configured.' }, { status: 503 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const attempt = attempts.get(ip);
  if (attempt && attempt.resetAt > now && attempt.count >= 5) return Response.json({ error: 'Too many requests.' }, { status: 429 });
  attempts.set(ip, attempt && attempt.resetAt > now ? { ...attempt, count: attempt.count + 1 } : { count: 1, resetAt: now + 60 * 60 * 1000 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 180).toLowerCase();
  const organization = clean(body.organization, 150) || '—';
  const subject = clean(body.subject, 100) || 'General enquiry';
  const message = clean(body.message, 3000);
  if (!name || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: 'Invalid form fields.' }, { status: 400 });

  const brevo = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'api-key': apiKey },
    body: JSON.stringify({
      sender: { name: 'Floritech website', email: process.env.BREVO_SENDER_EMAIL || 'hello@floritech-inc.com' },
      to: [{ name: 'Floritech Inc.', email: process.env.CONTACT_RECIPIENT_EMAIL || 'hello@floritech-inc.com' }],
      replyTo: { name, email },
      subject: `Floritech — ${subject}`,
      htmlContent: `<h2>New website message</h2><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Organization:</strong> ${escapeHtml(organization)}</p><p><strong>Topic:</strong> ${escapeHtml(subject)}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
      textContent: `Name: ${name}\nEmail: ${email}\nOrganization: ${organization}\nTopic: ${subject}\n\n${message}`,
    }),
  });
  if (!brevo.ok) return Response.json({ error: 'Email delivery failed.' }, { status: 502 });
  return Response.json({ ok: true });
}
