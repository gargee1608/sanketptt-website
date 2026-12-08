import { STLU_TRANSCRIBE_URL, STLU_TRANSLATE_URL, TRANSLATION_TARGET_LANG } from '../config.js';

const TIMEOUT_MS = 180000;

// The speech server is CPU-only: send one recording at a time so requests don't pile up and time out.
// The newest request goes first, so a fresh recording isn't stuck behind older ones.
// If more than MAX_PENDING jobs are waiting, the oldest waiting ones are dropped ("Skipped (busy)").
const MAX_PENDING = 3;
const MIN_CLIP_SECONDS = 0.8;

const pending = []; // waiting jobs, oldest first
let busy = false;
function enqueue(entry) {
  pending.push(entry);
  while (pending.length > MAX_PENDING) {
    const oldest = pending.shift();
    try {
      oldest.onDrop();
    } catch (err) {
      console.warn('Could not mark a skipped clip', err);
    }
    oldest.resolve();
  }
  pump();
}
async function pump() {
  if (busy) return;
  busy = true;
  while (pending.length) {
    const entry = pending.pop(); // newest first
    try {
      await entry.job();
    } catch (err) {
      console.warn('Transcription job failed', err);
    }
    entry.resolve();
  }
  busy = false;
}

const SAMPLE_RATE = 16000;

// Decode a recording and resample it to 16 kHz mono
async function toMono16k(blob) {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  try {
    const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
    const length = Math.max(1, Math.ceil(decoded.duration * SAMPLE_RATE));
    const offline = new OfflineAudioContext(1, length, SAMPLE_RATE);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start();
    const rendered = await offline.startRendering();
    return { samples: rendered.getChannelData(0), duration: decoded.duration };
  } finally {
    ctx.close?.();
  }
}

// Encode float samples as a 16-bit PCM mono WAV
function encodeWav(samples) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const str = (o, s) => [...s].forEach((c, i) => view.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  str(8, 'WAVE');
  str(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  str(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

async function post(url, body, contentType) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(new Error('Request timed out')), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body,
      signal: ctrl.signal,
    });
    const raw = await res.text();
    let data = null;
    try {
      data = raw ? JSON.parse(raw) : null;
    } catch {
      data = null;
    }
    if (!res.ok) {
      const detail = data?.detail || data?.error || data?.message || raw?.slice(0, 120) || res.status;
      throw new Error(`Server returned ${res.status}: ${detail}`);
    }
    return data || {};
  } finally {
    clearTimeout(timer);
  }
}

function normalizeLang(value, fallback = 'en') {
  const raw = String(value || '')
    .trim()
    .toLowerCase()
    .replace(/_/g, '-');
  if (!raw) return fallback;
  const short = raw.slice(0, 2);
  return /^[a-z]{2}$/.test(short) ? short : fallback;
}

function pickTranscript(out) {
  const direct = String(out?.text || out?.transcript || out?.transcription || '').trim();
  if (direct) return direct;
  if (Array.isArray(out?.segments) && out.segments.length) {
    return out.segments
      .map((seg) => String(seg?.text || '').trim())
      .filter(Boolean)
      .join(' ')
      .trim();
  }
  return '';
}

function pickTranslation(out) {
  return String(out?.text || out?.translation || out?.translated_text || out?.translated || '').trim();
}

const LANG_NAMES = {
  en: 'English',
  hi: 'Hindi',
  bn: 'Bengali',
  ta: 'Tamil',
  te: 'Telugu',
  mr: 'Marathi',
  gu: 'Gujarati',
  kn: 'Kannada',
  ml: 'Malayalam',
  pa: 'Punjabi',
  ur: 'Urdu',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  ar: 'Arabic',
  zh: 'Chinese',
  ja: 'Japanese',
};
export function langName(code) {
  const normalized = normalizeLang(code, '');
  return normalized ? LANG_NAMES[normalized] || normalized.toUpperCase() : '';
}

// Transcribe then translate one recording. `onUpdate` gets partial item fields as it goes.
// `knownDuration` (seconds, e.g. rec.duration) is used to skip very short clips before decoding.
export function transcribeAndTranslate(blob, onUpdate, knownDuration) {
  if (typeof knownDuration === 'number' && knownDuration > 0 && knownDuration < MIN_CLIP_SECONDS) {
    onUpdate({ txStatus: 'too_short' });
    return Promise.resolve();
  }
  // Queued until the speech server is free — show waiting, not "transcribing" yet.
  onUpdate({ txStatus: 'queued' });
  return new Promise((resolve) => {
    enqueue({
      job: () => runJob(blob, onUpdate, knownDuration),
      onDrop: () => onUpdate({ txStatus: 'skipped' }),
      resolve,
    });
  });
}

async function runJob(blob, onUpdate, knownDuration) {
  if (!blob || !blob.size) {
    onUpdate({ txStatus: 'error' });
    return;
  }

  let decodedAudio;
  try {
    decodedAudio = await toMono16k(blob);
  } catch (err) {
    console.warn('Transcription failed', err);
    onUpdate({ txStatus: 'error' });
    return;
  }
  const clipSeconds = typeof knownDuration === 'number' && knownDuration > 0 ? knownDuration : decodedAudio.duration;
  if (clipSeconds < MIN_CLIP_SECONDS) {
    onUpdate({ txStatus: 'too_short' });
    return;
  }

  onUpdate({ txStatus: 'transcribing' });

  let text = '';
  let language = 'en';
  try {
    const wav = encodeWav(decodedAudio.samples);
    const out = await post(STLU_TRANSCRIBE_URL, wav, 'audio/wav');
    text = pickTranscript(out);
    language = normalizeLang(out.language || out.lang, 'en');
  } catch (err) {
    console.warn('Transcription failed', err);
    onUpdate({ txStatus: 'error' });
    return;
  }

  if (!text) {
    onUpdate({
      txStatus: 'done',
      transcript: '',
      transcriptLang: language,
      translation: '',
      translationLang: '',
      translationError: false,
    });
    return;
  }

  onUpdate({ txStatus: 'translating', transcript: text, transcriptLang: language });
  const target = language === TRANSLATION_TARGET_LANG ? 'hi' : TRANSLATION_TARGET_LANG;

  try {
    const out = await post(
      STLU_TRANSLATE_URL,
      JSON.stringify({ text, source: language, target }),
      'application/json',
    );
    const translation = pickTranslation(out);
    const translationLang = normalizeLang(out.target || target, target);
    if (!translation) {
      onUpdate({
        txStatus: 'done',
        transcript: text,
        transcriptLang: language,
        translation: '',
        translationLang,
        translationError: true,
      });
      return;
    }
    onUpdate({
      txStatus: 'done',
      transcript: text,
      transcriptLang: language,
      translation,
      translationLang,
      translationError: false,
    });
  } catch (err) {
    console.warn('Translation failed', err);
    // Keep the transcript; translation is just unavailable
    onUpdate({
      txStatus: 'done',
      transcript: text,
      transcriptLang: language,
      translation: '',
      translationLang: target,
      translationError: true,
    });
  }
}
