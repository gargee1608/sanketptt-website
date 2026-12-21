import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import DeviceShowcase from './DeviceShowcase.jsx';

const FEATURES = [
  {
    title: 'Real-time PTT',
    text: 'Instant voice communication with zero delay.',
    details:
      'Press and hold to speak. Everyone on the channel hears you as you talk, with talk latency under a second — so security patrols, field teams, and operations stay in sync.',
    points: [
      'Hold the push-to-talk control and speak to the whole channel',
      'Live audio on desktop, mobile, and radio devices',
      'Built for teams that cannot afford a missed message',
    ],
    icon: (
      <svg width="26" height="22" viewBox="0 0 46 38" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
        <circle cx="23" cy="19" r="5" fill="currentColor" stroke="none" />
        <path d="M15 11a11.5 11.5 0 0 0 0 16M31 11a11.5 11.5 0 0 1 0 16M9 5a20 20 0 0 0 0 28M37 5a20 20 0 0 1 0 28" />
      </svg>
    ),
  },
  {
    title: 'Voice to Text',
    text: 'Convert speech into accurate text.',
    details:
      'Every transmission is written automatically, so your team hears the message once and keeps a searchable written record for audits, reviews, and handovers.',
    points: [
      'Live transcription of channel traffic',
      'Readable history for later review',
      'Ready for audits and shift handovers',
    ],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 4h7l4 4v12H7z" />
        <path d="M14 4v4h4" />
        <path d="M10 13h5M10 16.5h3.5" />
      </svg>
    ),
  },
  {
    title: 'Secure Channels',
    text: 'Encrypted communication for complete security.',
    details:
      'Channels are designed for sensitive operational talk. Traffic is protected in transit, and access is limited to authorised people on the right talk groups.',
    points: [
      'Encrypted transport between clients and services',
      'Role- and channel-based access',
      'Recording and transcription controlled by your settings',
    ],
    icon: (
      <svg width="22" height="24" viewBox="0 0 40 44" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round">
        <path d="M20 3 5 8.5v12C5 31 11.5 38 20 41.5 28.5 38 35 31 35 20.5v-12z" />
        <path d="M13 22l5 5 9-10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Multi-channel Groups',
    text: 'Manage multiple channels for team collaboration.',
    details:
      'Run separate talk groups for security, operations, support, and other teams. Users join the channels they need, so conversations stay organised.',
    points: [
      'Multiple channels for different teams and duties',
      'Presence and talk-group organisation',
      'User and group management from the console',
    ],
    icon: (
      <svg width="24" height="22" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="9" cy="8" r="3.1" />
        <circle cx="16.2" cy="9.2" r="2.5" />
        <path d="M3.4 18.6c.4-3.2 2.7-5 5.6-5s5.2 1.8 5.6 5c.1.7-.4 1.2-1.1 1.2H4.5c-.7 0-1.2-.5-1.1-1.2z" />
        <path d="M14.2 19.8c.3-2.2 1.6-3.6 3.5-3.6 1.6 0 2.8 1 3.3 2.6.2.6-.2 1.2-.9 1.2h-5.1c-.6 0-1-.5-.8-1.2z" opacity=".85" />
      </svg>
    ),
  },
  {
    title: 'Cross-Platform',
    text: 'Access on web, mobile and radio devices.',
    details:
      'One platform for talk groups, presence, playback, and transcripts — on the web console, phones, and Sanket SoundBridge radio devices in the field.',
    points: [
      'Web console for monitoring and control',
      'Mobile access for teams on the move',
      'Radio and SoundBridge hardware on the same channels',
    ],
    icon: (
      <svg width="24" height="20" viewBox="0 0 44 40" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round">
        <rect x="3" y="3" width="28" height="22" rx="3.5" />
        <path d="M17 25v5M10 33h14" strokeLinecap="round" />
        <rect x="28" y="12" width="13" height="22" rx="2.5" />
      </svg>
    ),
  },
  {
    title: 'Reliable Performance',
    text: 'Stable and dependable performance always.',
    details:
      'Sanket PTT is built for critical operations that stay online around the clock, with a stable connection so channels remain ready when it matters.',
    points: [
      'Designed for 24/7 channel readiness',
      'Stable, dependable talk performance',
      'Trusted for professional and operational use',
    ],
    icon: (
      <svg width="18" height="24" viewBox="0 0 30 44">
        <path d="M19 1 2 25h11l-3 18 18-26H16z" fill="currentColor" />
      </svg>
    ),
  },
];

function FeatureModal({ feature, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const titleId = 'fp-feature-title';

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="fp-modal-root" role="presentation">
      <button className="fp-modal-backdrop" type="button" aria-label="Close feature details" onClick={onClose} />
      <div
        className="fp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <button className="fp-modal-close" type="button" aria-label="Close" onClick={onClose} ref={closeRef}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div className="fp-modal-body">
          <div className="fp-modal-ico" aria-hidden="true">
            {feature.icon}
          </div>
          <h2 id={titleId}>{feature.title}</h2>
          <p className="fp-modal-lead">{feature.text}</p>
          <p className="fp-modal-details">{feature.details}</p>
          <ul className="fp-modal-points">
            {feature.points.map((point) => (
              <li key={point}>
                <span className="fp-modal-tick" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <button className="btn btn-primary fp-modal-ok" type="button" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>,
    document.body,
  );
}

export default function Features() {
  const [openFeature, setOpenFeature] = useState(null);
  const triggerRef = useRef(null);

  const closeFeature = () => {
    setOpenFeature(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  };

  const openDetails = (feature, el) => {
    triggerRef.current = el;
    setOpenFeature(feature);
  };

  const scrollToFeatures = () => {
    document.getElementById('fp-features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="features-landing">
      <section className="fp-hero">
        <div className="fp-hero-bg" aria-hidden="true">
          <svg viewBox="0 0 1440 720" preserveAspectRatio="none">
            <defs>
              <linearGradient id="fpw1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity=".7" />
                <stop offset="100%" stopColor="#b7dcc4" stopOpacity=".35" />
              </linearGradient>
              <linearGradient id="fpw2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9dcea8" stopOpacity=".38" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity=".1" />
              </linearGradient>
            </defs>
            <path fill="url(#fpw1)" d="M-40 140C180 20 420 240 620 170S980 10 1180 140s260 220 420 160v460H-40z" />
            <path fill="url(#fpw2)" d="M-40 360C180 240 400 460 620 400s360-200 600-130 280 220 440 160 140-70 200-40v400H-40z" />
          </svg>
        </div>

        <div className="wrap fp-hero-grid">
          <div className="fp-copy">
            <div className="fp-badge">
              <i />
              Powerful Communication Platform
            </div>
            <h1>
              Everything you need
              <br />
              to <em>stay in sync</em>
            </h1>
            <p>
              From secure communication to real-time collaboration, SanketPTT keeps your team connected anytime, anywhere.
            </p>
            <div className="fp-ctas">
              <button className="btn btn-primary" type="button" onClick={scrollToFeatures}>
                Explore Features
              </button>
              <a
                className="btn btn-ghost fp-watch"
                href="https://www.youtube.com/@sanketptt"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="fp-play" aria-hidden="true">
                  <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
                    <path d="M1 1.2v9.6L9.2 6 1 1.2z" />
                  </svg>
                </span>
                Watch Video
              </a>
            </div>
          </div>
          <DeviceShowcase />
        </div>
      </section>

      <section className="fp-cards-section" id="fp-features">
        <div className="wrap">
          <div className="fp-card-grid">
            {FEATURES.map((f) => (
              <button
                className="fp-card"
                key={f.title}
                type="button"
                aria-haspopup="dialog"
                onClick={(e) => openDetails(f, e.currentTarget)}
              >
                <div className="fp-card-ico">{f.icon}</div>
                <div className="fp-card-copy">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
                <span className="fp-card-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="fp-trust-section">
        <div className="wrap">
          <div className="fp-trust">
            <div className="fp-trust-copy">
              <div className="fp-trust-shield" aria-hidden="true">
                <svg width="22" height="24" viewBox="0 0 40 44" fill="none">
                  <path d="M20 3 5 8.5v12C5 31 11.5 38 20 41.5 28.5 38 35 31 35 20.5v-12z" fill="#fff" />
                  <path d="M13 22l5 5 9-10" stroke="#28673c" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <strong>Trusted by Professionals</strong>
                <span>Secure • Reliable • Always Available</span>
              </div>
            </div>
            <div className="fp-trust-art" aria-hidden="true">
              <div className="fp-trust-wave">
                {[18, 28, 14, 36, 22, 40, 16, 32, 24, 38, 12, 30, 20, 34, 16, 26].map((h, i) => (
                  <i key={i} style={{ height: `${h}px` }} />
                ))}
              </div>
              <svg className="fp-skyline" viewBox="0 0 280 72" preserveAspectRatio="none">
                <path
                  fill="currentColor"
                  d="M0 72V48h14V36h10v12h8V28h12v20h6V18h8v8h6V8h10v20h8V22h12v26h8V32h10v16h6V14h14v20h8V26h10v22h12V38h10v10h8V30h12v18h10V40h14v12h10V34h12v38z"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {openFeature && <FeatureModal feature={openFeature} onClose={closeFeature} />}
    </div>
  );
}
