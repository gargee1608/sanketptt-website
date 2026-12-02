export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-copy">
            <div
              className="eyebrow"
              style={{
                display: 'inline-flex',
                padding: '8px 14px',
                borderRadius: 999,
                background: '#fff',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '.06em',
                color: '#3a4f85',
                marginBottom: 8,
              }}
            >
              ABOUT SANKET PTT
            </div>
            <h2>Built for teams that can&apos;t afford a missed message.</h2>
            <p>
              From security patrols to field operations, Sanket PTT turns every push-to-talk into clear audio and searchable
              text — so your team hears it once and keeps a written record.
            </p>
            <ul className="about-points">
              <li>
                <span className="ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 3v10" />
                    <path d="M8 9a8 8 0 0 0 8 0" strokeLinecap="round" />
                    <circle cx="12" cy="18" r="2" />
                  </svg>
                </span>
                <div>
                  <strong>Instant voice channels</strong>
                  <span>Press, speak, and reach the whole channel in real time.</span>
                </div>
              </li>
              <li>
                <span className="ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M4 6h16M4 12h10M4 18h14" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <strong>Live transcription</strong>
                  <span>Every transmission is written automatically for audits and handovers.</span>
                </div>
              </li>
              <li>
                <span className="ico">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M12 3 4 6v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6z" />
                    <path d="m9 12 2 2 4-4" strokeLinecap="round" />
                  </svg>
                </span>
                <div>
                  <strong>Encrypted by default</strong>
                  <span>Secure channels designed for sensitive operational talk.</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="about-visual">
            <div>
              <div className="badge" style={{ marginBottom: 16 }}>
                Trusted for critical ops
              </div>
              <h3 style={{ fontSize: 26, letterSpacing: '-.03em', marginBottom: 10, color: 'var(--navy)' }}>
                Radio clarity.
                <br />
                Digital memory.
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 15 }}>
                One platform for talk groups, presence, playback, and transcripts — on desktop and mobile.
              </p>
            </div>
            <div className="stat-row">
              <div className="stat">
                <b>&lt;1s</b>
                <span>Talk latency</span>
              </div>
              <div className="stat">
                <b>99.9%</b>
                <span>Uptime target</span>
              </div>
              <div className="stat">
                <b>24/7</b>
                <span>Channel ready</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
