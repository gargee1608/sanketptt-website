import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sendContactMessage, validateContactPayload } from './mail.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const port = Number(process.env.MAIL_API_PORT || 3001);
const host = process.env.MAIL_API_HOST || '127.0.0.1';

app.use(cors({ origin: true }));
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/contact', async (req, res) => {
  const parsed = validateContactPayload(req.body);
  if (!parsed.ok) {
    return res.status(400).json({ ok: false, error: parsed.error });
  }

  try {
    await sendContactMessage(parsed.data);
    return res.json({ ok: true });
  } catch (err) {
    console.error('[contact] SMTP send failed:', err.message);
    return res.status(500).json({
      ok: false,
      error: 'Unable to send message right now. Please email support@sanketptt.com.',
    });
  }
});

app.listen(port, host, () => {
  console.log(`[mail-api] listening on http://${host}:${port}`);
});
