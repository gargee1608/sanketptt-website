import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sendContactMessage, validateContactPayload } from './mail.js';
import { findProductVideo, saveProductVideo, uploadVideo } from './video.js';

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

function videoUploadAllowed() {
  if (process.env.VIDEO_UPLOAD_ENABLED === 'true') return true;
  if (process.env.VIDEO_UPLOAD_ENABLED === 'false') return false;
  const host = process.env.MAIL_API_HOST || '127.0.0.1';
  return host === '127.0.0.1' || host === 'localhost';
}

app.get('/api/video', (_req, res) => {
  const video = findProductVideo();
  if (!video) return res.json({ ok: true, url: null });
  return res.json({ ok: true, url: video.url, filename: video.filename });
});

app.post('/api/video', (req, res) => {
  if (!videoUploadAllowed()) {
    return res.status(403).json({ ok: false, error: 'Video upload is disabled on this server.' });
  }
  uploadVideo(req, res, (err) => {
    if (err) {
      const tooLarge = err.code === 'LIMIT_FILE_SIZE';
      return res.status(400).json({
        ok: false,
        error: tooLarge ? 'Video must be 200 MB or smaller.' : err.message || 'Unable to upload video.',
      });
    }
    if (!req.file) {
      return res.status(400).json({ ok: false, error: 'Choose a video file to upload.' });
    }
    try {
      const video = saveProductVideo(req.file);
      return res.json({ ok: true, url: video.url, filename: video.filename });
    } catch (saveErr) {
      console.error('[video] save failed:', saveErr.message);
      return res.status(500).json({ ok: false, error: 'Unable to save the video right now.' });
    }
  });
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
