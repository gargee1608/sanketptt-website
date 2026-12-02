import { useCallback, useEffect, useState } from 'react';
import PttPanel from './PttPanel.jsx';
import PhoneMockup from './PhoneMockup.jsx';
import { DEMO_FEED } from '../data.js';
import { recordingToItem } from '../lib/utils.js';
import { RELAY_PUBLIC_CHANNEL_NAME } from '../config.js';
import { useRelayChannel } from '../lib/useRelayChannel.js';
import {
  loadSavedRecordings,
  migrateLegacyRecordings,
  requestPersistentStorage,
} from '../lib/recordingStore.js';

export default function Hero() {
  // Channel feed: saved recordings (newest first) above the demo transmissions
  const [feed, setFeed] = useState(DEMO_FEED);
  const relay = useRelayChannel();

  // Restore recordings saved on earlier visits
  useEffect(() => {
    let cancelled = false;
    requestPersistentStorage();
    (async () => {
      try {
        await migrateLegacyRecordings();
        const saved = await loadSavedRecordings();
        if (cancelled) return;
        const restored = saved.map((r) => recordingToItem(r, false));
        setFeed((prev) => [...restored, ...prev]);
      } catch (err) {
        console.warn('Could not load saved recordings', err);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const addRecording = useCallback((item) => setFeed((prev) => [item, ...prev]), []);

  // Join runs inside the site: the channel is already signed in and joined in the
  // background, so this retries if that failed and brings up the PTT panel.
  const handleJoin = useCallback(() => {
    if (relay.link === 'error') relay.reconnect();
    document.getElementById('ptt-panel')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [relay.link, relay.reconnect]);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="w1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity=".55" />
              <stop offset="100%" stopColor="#b8d9ff" stopOpacity=".25" />
            </linearGradient>
            <linearGradient id="w2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9ecfff" stopOpacity=".35" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity=".15" />
            </linearGradient>
          </defs>
          <path fill="url(#w1)" d="M-40 180C180 40 380 260 560 200S900 40 1100 160s320 280 520 220c80-20 120-40 160-20v620H-40z" />
          <path fill="url(#w2)" d="M-40 420C140 300 360 520 560 460s380-220 620-140 300 260 500 200 180-80 220-40v500H-40z" />
        </svg>
      </div>

      <div className="wrap" style={{ width: 'min(100% - 40px, 1240px)' }}>
        <div className="hero-grid">
          <PttPanel relay={relay} onRecorded={addRecording} />

          <div className="hero-copy">
            <div className="badge">
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="9" cy="7" r="1.6" fill="currentColor" stroke="none" />
                <path d="M5.5 3.5a5 5 0 0 0 0 7M12.5 3.5a5 5 0 0 1 0 7M2.5 1a8.5 8.5 0 0 0 0 12M15.5 1a8.5 8.5 0 0 1 0 12" />
              </svg>
              PUSH-TO-TALK • REAL-TIME COMMUNICATION
            </div>
            <h1>
              Sanket PTT - <em>Every Second.</em> <em>Every Message.</em> Delivered.
            </h1>
            <p>
              Sanket PTT is a powerful radio communication platform that delivers crystal-clear voice, live transcription,
              and secure team channels — instantly.
            </p>
            <div className="ctas">
              <a className="btn btn-primary" href="#contact">
                Connect Now <span aria-hidden="true">→</span>
              </a>
              <button type="button" className="btn btn-ghost" onClick={handleJoin}>
                Join {RELAY_PUBLIC_CHANNEL_NAME} <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>

          <PhoneMockup items={feed} onlineCount={relay.onlineCount} />
        </div>

        <div className="feat-strip" aria-label="Key benefits">
          <div className="feat">
            <svg width="40" height="32" viewBox="0 0 46 38" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
              <circle cx="23" cy="19" r="5" fill="currentColor" stroke="none" />
              <path d="M15 11a11.5 11.5 0 0 0 0 16M31 11a11.5 11.5 0 0 1 0 16M9 5a20 20 0 0 0 0 28M37 5a20 20 0 0 1 0 28" />
            </svg>
            <span>
              Real-Time
              <br />
              Communication
            </span>
          </div>
          <div className="feat">
            <svg width="34" height="38" viewBox="0 0 40 44" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round">
              <path d="M20 3 5 8.5v12C5 31 11.5 38 20 41.5 28.5 38 35 31 35 20.5v-12z" />
              <path d="M13 22l5 5 9-10" strokeLinecap="round" />
            </svg>
            <span>
              Secure &amp; Encrypted
              <br />
              Connection
            </span>
          </div>
          <div className="feat">
            <svg width="26" height="38" viewBox="0 0 30 44">
              <path d="M19 1 2 25h11l-3 18 18-26H16z" fill="currentColor" />
            </svg>
            <span>
              Fast &amp; Reliable
              <br />
              Performance
            </span>
          </div>
          <div className="feat">
            <svg width="38" height="34" viewBox="0 0 44 40" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinejoin="round">
              <rect x="3" y="3" width="38" height="26" rx="4" />
              <rect x="7.5" y="7.5" width="29" height="17" rx="1.5" fill="currentColor" stroke="none" opacity=".9" />
              <path d="M22 29v6M13 37h18" strokeLinecap="round" />
            </svg>
            <span>
              Cross-Platform
              <br />
              Support
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
