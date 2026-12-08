import { useEffect, useRef, useState } from 'react';
import { fmt } from '../lib/utils.js';
import { langName } from '../lib/transcribe.js';

const RATES = [1, 1.25, 1.5, 0.75];

// One transmission in the channel feed. Plays a recording if it has audio,
// otherwise reads its text aloud. Only one card plays at a time; the parent
// decides which card is active via `isActive`.
export default function TxCard({ item, isActive, onPlayToggle, onEnded, onTranscribe }) {
  const [pos, setPos] = useState(0); // seconds played
  const [total, setTotal] = useState(item.dur); // seconds total
  const [rate, setRate] = useState(1);

  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const rateRef = useRef(1);
  const endedRef = useRef(onEnded);
  endedRef.current = onEnded;

  function stopPlayback() {
    clearInterval(timerRef.current);
    timerRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (window.speechSynthesis) speechSynthesis.cancel();
    setTotal(item.dur);
    setPos(0);
  }

  function startPlayback() {
    if (item.audioUrl) {
      const audio = new Audio(item.audioUrl);
      audio.playbackRate = rateRef.current;
      audioRef.current = audio;
      const finish = () => endedRef.current();
      audio.addEventListener('ended', finish);
      audio.addEventListener('error', finish);
      audio.play().catch(finish);
      timerRef.current = setInterval(() => {
        if (!audio.duration || !isFinite(audio.duration)) return;
        setTotal(audio.duration);
        setPos(audio.currentTime);
      }, 100);
      return;
    }

    // Demo transmissions have no audio file, so read the text aloud
    if (!window.speechSynthesis) {
      alert('Playback is not supported in this browser.');
      endedRef.current();
      return;
    }
    const utter = new SpeechSynthesisUtterance(item.text || '');
    utter.rate = rateRef.current;
    utter.pitch = 1;
    utter.volume = 1;
    const voices = speechSynthesis.getVoices();
    const pick = voices.find((v) => /^en/i.test(v.lang)) || voices[0];
    if (pick) utter.voice = pick;
    utter.onend = () => endedRef.current();
    utter.onerror = () => endedRef.current();
    speechSynthesis.speak(utter);

    let t = 0;
    timerRef.current = setInterval(() => {
      t += 0.1 * rateRef.current;
      if (t >= item.dur) t = item.dur;
      setPos(t);
      if (t >= item.dur) clearInterval(timerRef.current);
    }, 100);
  }

  // Start or stop playback when this card becomes active or inactive
  useEffect(() => {
    if (!isActive) return undefined;
    startPlayback();
    return stopPlayback;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

  function cycleRate() {
    const idx = RATES.indexOf(rate);
    const next = RATES[(idx + 1) % RATES.length];
    rateRef.current = next;
    setRate(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  }

  function seek(value) {
    const audio = audioRef.current;
    if (audio && audio.duration && isFinite(audio.duration)) {
      audio.currentTime = (value / 100) * audio.duration;
    }
    setPos((value / 100) * total);
  }

  const percent = total ? Math.min(100, (pos / total) * 100) : 0;

  return (
    <article className={`tx-card${item.isNew ? ' is-new' : ''}${isActive ? ' is-playing' : ''}`}>
      <div className="tx-head">
        <div className="tx-ico" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
            <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M6 6a8 8 0 0 0 0 12M18 6a8 8 0 0 1 0 12" />
          </svg>
        </div>
        <div className="tx-who">
          <span className="name">{item.name}</span>
          <span className="meta">{item.meta}</span>
        </div>
      </div>
      <div className="tx-player">
        <button className="tx-play" type="button" aria-label={`Play transmission from ${item.name}`} onClick={onPlayToggle}>
          <svg className="ico-play" viewBox="0 0 12 12" fill="currentColor">
            {isActive ? <rect x="2.5" y="2.5" width="7" height="7" rx="1" /> : <path d="M3 1.5v9l8-4.5z" />}
          </svg>
        </button>
        <input
          className="tx-seek"
          type="range"
          min="0"
          max="100"
          value={percent}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Seek"
        />
        <span className="tx-time">
          {fmt(pos)} / {fmt(total)}
        </span>
        <div className="tx-extras">
          <button className="tx-vol" type="button" aria-label="Volume" title="Volume">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 5 6 9H2v6h4l5 4V5z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" strokeLinecap="round" />
            </svg>
          </button>
          <button className="tx-speed" type="button" aria-label="Playback speed" onClick={cycleRate}>
            {rate.toFixed(1)}x
          </button>
        </div>
      </div>
      {/* Always show transcript/translation on audio cards so the feature is visible on the phone feed */}
      {(item.rec || item.txStatus || item.transcript || item.translation || item.translationError) && (
        <div className="tx-text">
          <div className="tx-block tx-transcript">
            <span className="tx-label">
              Transcript{item.transcriptLang ? ` · ${langName(item.transcriptLang)}` : ''}
            </span>
            <p className={PENDING_STATUSES.includes(item.txStatus) || !item.txStatus ? 'is-pending' : ''}>
              {transcriptText(item)}
              {onTranscribe && item.rec && RETRY_STATUSES.includes(item.txStatus || 'not_transcribed') && (
                <>
                  {' '}
                  <button type="button" className="tx-retry" onClick={() => onTranscribe(item.key)}>
                    Transcribe
                  </button>
                </>
              )}
            </p>
          </div>
          <div className="tx-block tx-translation">
            <span className="tx-label">
              Translation{item.translationLang ? ` · ${langName(item.translationLang)}` : ''}
            </span>
            <p
              className={
                !item.txStatus ||
                item.txStatus === 'queued' ||
                item.txStatus === 'transcribing' ||
                item.txStatus === 'translating' ||
                item.txStatus === 'not_transcribed' ||
                item.translationError
                  ? 'is-pending'
                  : ''
              }
            >
              {translationText(item)}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}

const PENDING_STATUSES = ['queued', 'transcribing', 'error', 'not_transcribed', 'too_short', 'skipped'];
const RETRY_STATUSES = ['not_transcribed', 'skipped', 'error'];

function transcriptText(item) {
  switch (item.txStatus) {
    case 'queued':
      return 'Waiting to transcribe…';
    case 'transcribing':
      return 'Transcribing…';
    case 'error':
      return 'Transcript unavailable';
    case 'not_transcribed':
      return 'Not transcribed';
    case 'too_short':
      return 'Too short to transcribe';
    case 'skipped':
      return 'Skipped (busy)';
    case 'done':
    case 'translating':
      return item.transcript || 'No speech detected';
    default:
      return item.transcript || 'Waiting to transcribe…';
  }
}

function translationText(item) {
  if (
    !item.txStatus ||
    item.txStatus === 'queued' ||
    item.txStatus === 'transcribing' ||
    item.txStatus === 'translating'
  ) {
    return 'Waiting for translation…';
  }
  if (item.txStatus === 'not_transcribed') return 'Tap Transcribe to translate';
  if (item.txStatus === 'too_short' || item.txStatus === 'skipped' || item.txStatus === 'error') {
    return 'Translation unavailable';
  }
  if (item.translationError) return 'Translation unavailable';
  if (item.translation) return item.translation;
  if (item.transcript) return 'Translation unavailable';
  return 'No translation';
}
