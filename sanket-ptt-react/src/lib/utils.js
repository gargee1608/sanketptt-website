// Format seconds as m:ss
export function fmt(sec) {
  const s = Math.max(0, Math.floor(sec));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

// Timestamp text shown on a new transmission, e.g. "12/1/2026, 2:14:08 PM · 8.0 s"
export function metaNow(sec) {
  const d = new Date();
  return (
    d.toLocaleDateString('en-US') +
    ', ' +
    d.toLocaleTimeString('en-US') +
    ' · ' +
    sec.toFixed(1) +
    ' s'
  );
}

// Bar heights for the decorative waveform
export function waveHeights(n, phone = false) {
  const heights = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const env = phone
      ? 0.35 + 0.65 * Math.pow(Math.sin(Math.PI * t), 0.7)
      : Math.pow(Math.sin(Math.PI * t), 1.6);
    const j = phone
      ? 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.53))
      : 0.5 + 0.5 * Math.abs(Math.cos(i * 1.3));
    const h = Math.max(phone ? 8 : 5, env * j * (phone ? 56 : 34));
    heights.push(h.toFixed(1) + 'px');
  }
  return heights;
}

// Turn a stored recording into an item the channel feed can display
export function recordingToItem(rec, isNew = false) {
  const duration = rec.duration || 1;
  return {
    key: 'rec-' + rec.id,
    name: rec.name || 'You',
    meta: rec.meta || metaNow(duration),
    dur: Math.max(1, Math.round(duration)),
    audioUrl: URL.createObjectURL(rec.blob),
    isNew,
    // kept so the card can be transcribed and the result saved back
    rec,
    transcript: rec.transcript,
    transcriptLang: rec.transcriptLang,
    translation: rec.translation,
    translationLang: rec.translationLang,
    translationError: !!rec.translationError,
    txStatus: rec.txStatus === 'done' ? 'done' : undefined,
  };
}
