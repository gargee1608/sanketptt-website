import nodemailer from 'nodemailer';

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export function createTransport() {
  const port = Number(process.env.SMTP_PORT || 465);
  // Port 465 = implicit SSL. Port 587 = STARTTLS.
  const secure = port === 465;

  return nodemailer.createTransport({
    host: required('SMTP_HOST'),
    port,
    secure,
    requireTLS: port === 587,
    auth: {
      user: required('SMTP_SUPPORT_USER'),
      pass: required('SMTP_SUPPORT_PASSWORD'),
    },
  });
}

export async function sendContactMessage({ name, email, company, message }) {
  const to = required('SMTP_SUPPORT_TO');
  const from = process.env.SMTP_SUPPORT_FROM_EMAIL || process.env.SMTP_SUPPORT_USER;
  const transport = createTransport();

  const safeCompany = company?.trim() || '—';
  const subject = `Sanket PTT contact: ${name.trim()}`;

  const text = [
    `New message from the Sanket PTT website contact form.`,
    '',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Company: ${safeCompany}`,
    '',
    'Message:',
    message.trim(),
  ].join('\n');

  const html = `
    <p>New message from the Sanket PTT website contact form.</p>
    <p><strong>Name:</strong> ${escapeHtml(name.trim())}<br/>
    <strong>Email:</strong> ${escapeHtml(email.trim())}<br/>
    <strong>Company:</strong> ${escapeHtml(safeCompany)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message.trim()).replace(/\n/g, '<br/>')}</p>
  `;

  await transport.sendMail({
    from: `"Sanket PTT Website" <${from}>`,
    to,
    replyTo: email.trim(),
    subject,
    text,
    html,
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export function validateContactPayload(body) {
  const name = String(body?.name || '').trim();
  const email = String(body?.email || '').trim();
  const company = String(body?.company || '').trim();
  const message = String(body?.message || '').trim();

  if (!name || !email || !message) {
    return { ok: false, error: 'Name, email, and message are required.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  return { ok: true, data: { name, email, company, message } };
}
