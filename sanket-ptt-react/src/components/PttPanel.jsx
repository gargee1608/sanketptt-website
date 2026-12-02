import { useMemo, useRef, useState } from 'react';
import { metaNow, recordingToItem, waveHeights } from '../lib/utils.js';
import { saveRecording } from '../lib/recordingStore.js';
import { RELAY_PUBLIC_CHANNEL_NAME } from '../config.js';

// Press-and-hold push-to-talk panel. Holding the button transmits live to the
// relay channel and records audio; releasing it stops transmitting and saves
// the recording to the channel feed.
export default function PttPanel({ onRecorded, relay }) {
  const [held, setHeld] = useState(false);
  const [live, setLive] = useState(false);
  const [status, setStatus] = useState('Ready to transmit.');

  const streamRef = useRef(null);
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const startRef = useRef(0);
  const recordingRef = useRef(false); // recorder is running
  const pressingRef = useRef(false); // button is currently held down
  const onRecordedRef = useRef(onRecorded);
  onRecordedRef.current = onRecorded;

  const waveBars = useMemo(() => waveHeights(28), []);

  async function startRecord(e) {
    e.preventDefault();
    if (recordingRef.current) return;
    pressingRef.current = true;
    setHeld(true);
    setLive(true);
    setStatus('Recording… release to save.');
    relay.press();

    try {
      if (!streamRef.current) {
        streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      // Button was released while the mic was still opening
      if (!pressingRef.current) {
        setStatus('Ready to transmit.');
        return;
      }

      chunksRef.current = [];
      const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : '';
      const recorder = mime
        ? new MediaRecorder(streamRef.current, { mimeType: mime })
        : new MediaRecorder(streamRef.current);
      recorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        const elapsed = Math.max(0.5, (Date.now() - startRef.current) / 1000);
        if (!chunksRef.current.length) {
          setStatus('No audio captured. Try again.');
          return;
        }
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const meta = metaNow(elapsed);
        const id = Date.now();
        const saved = await saveRecording({ id, name: 'You', blob, duration: elapsed, meta });
        onRecordedRef.current(recordingToItem({ id, name: 'You', blob, duration: elapsed, meta }, true));
        setStatus(saved ? 'Saved to channel.' : 'Could not save (browser storage full).');
        setTimeout(() => {
          if (!recordingRef.current) setStatus('Ready to transmit.');
        }, 1800);
      };

      startRef.current = Date.now();
      recordingRef.current = true;
      recorder.start();
    } catch (err) {
      recordingRef.current = false;
      pressingRef.current = false;
      setHeld(false);
      setLive(false);
      setStatus('Mic permission needed to record.');
      console.warn(err);
    }
  }

  function stopRecord() {
    relay.release();
    pressingRef.current = false;
    setHeld(false);
    setLive(false);
    if (!recordingRef.current || !recorderRef.current) {
      setStatus('Ready to transmit.');
      return;
    }
    recordingRef.current = false;
    if (recorderRef.current.state !== 'inactive') recorderRef.current.stop();
  }

  return (
    <aside className="panel" id="ptt-panel" aria-label="PTT control panel">
      <div className="panel-top">
        <div className="ch-select">
          <small>Channel:</small> {RELAY_PUBLIC_CHANNEL_NAME}
          <svg width="12" height="8" viewBox="0 0 12 8">
            <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <span className="status-pill">
          <i></i>{relay.link === 'online' ? 'Online' : relay.link === 'error' ? 'Unavailable' : 'Connecting'}
        </span>
      </div>

      <div className="meters">
        <span className="meter">
          <i className="dot g"></i>
          {relay.onlineCount == null ? '…' : `${relay.onlineCount} Online`}
        </span>
        <span className="meter">
          <i className="dot b"></i>RX
        </span>
        <span className="meter">
          <i className="dot p"></i>TX
        </span>
      </div>

      <div className="ptt-wrap">
        <div className="rings" aria-hidden="true"></div>
        <button
          className={`ptt${held ? ' held' : ''}`}
          type="button"
          aria-label="Press and hold to talk"
          onPointerDown={startRecord}
          onPointerUp={stopRecord}
          onPointerLeave={stopRecord}
          onPointerCancel={stopRecord}
          onContextMenu={(e) => e.preventDefault()}
        >
          <svg className="mic" width="38" height="48" viewBox="0 0 42 54" fill="none">
            <rect x="13" y="2" width="16" height="28" rx="8" fill="#fff" />
            <path d="M8 24a13 13 0 0 0 26 0" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M21 37v10M12 49h18" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <span className="label">{held ? 'TRANSMITTING…' : 'PRESS AND HOLD TO TALK'}</span>
        </button>
        <div className={`ready${live ? ' live' : ''}`}>
          <div className="wave" data-shape="desk">
            {waveBars.map((h, i) => (
              <i key={i} style={{ height: h }} />
            ))}
          </div>
          <span>{relay.message || status}</span>
        </div>
      </div>

      <div className="panel-foot">
        <button className="settings" type="button">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" strokeLinecap="round" />
          </svg>
          Settings
        </button>
        <div className="mic-toggle">
          Mic On <span className="toggle" aria-hidden="true"></span>
        </div>
      </div>
    </aside>
  );
}
