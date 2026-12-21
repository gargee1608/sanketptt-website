import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import multer from 'multer';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const VIDEO_DIR = path.join(__dirname, '..', 'public', 'assets', 'videos');
const BASENAME = 'sanket-ptt-product';
const ALLOWED_EXT = new Set(['.mp4', '.webm', '.mov']);
export const MAX_VIDEO_BYTES = 200 * 1024 * 1024;

export function ensureVideoDir() {
  fs.mkdirSync(VIDEO_DIR, { recursive: true });
}

function extOf(name) {
  return path.extname(name || '').toLowerCase();
}

export function findProductVideo() {
  ensureVideoDir();
  for (const ext of ALLOWED_EXT) {
    const file = path.join(VIDEO_DIR, `${BASENAME}${ext}`);
    if (!fs.existsSync(file)) continue;
    const stamp = Math.round(fs.statSync(file).mtimeMs);
    return {
      file,
      filename: `${BASENAME}${ext}`,
      url: `/assets/videos/${BASENAME}${ext}?v=${stamp}`,
    };
  }
  return null;
}

export const uploadVideo = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_VIDEO_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    const ext = extOf(file.originalname);
    const mime = file.mimetype || '';
    const mimeOk = mime.startsWith('video/') || mime === 'application/octet-stream' || mime === '';
    if (!ALLOWED_EXT.has(ext) || !mimeOk) {
      cb(new Error('Please upload an MP4, WebM, or MOV video.'));
      return;
    }
    cb(null, true);
  },
}).single('video');

export function saveProductVideo(file) {
  ensureVideoDir();
  const ext = extOf(file.originalname);
  for (const oldExt of ALLOWED_EXT) {
    const oldPath = path.join(VIDEO_DIR, `${BASENAME}${oldExt}`);
    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
  }
  const dest = path.join(VIDEO_DIR, `${BASENAME}${ext}`);
  fs.writeFileSync(dest, file.buffer);
  return findProductVideo();
}
