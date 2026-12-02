const FEATURES = [
  {
    title: 'Real-time PTT',
    text: 'Low-latency push-to-talk with RX/TX indicators so everyone knows who is speaking.',
    icon: (
      <svg width="24" height="20" viewBox="0 0 46 38" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
        <circle cx="23" cy="19" r="5" fill="currentColor" stroke="none" />
        <path d="M15 11a11.5 11.5 0 0 0 0 16M31 11a11.5 11.5 0 0 1 0 16M9 5a20 20 0 0 0 0 28M37 5a20 20 0 0 1 0 28" />
      </svg>
    ),
  },
  {
    title: 'Voice to text',
    text: 'Live transcripts keep a written trail of every transmission for reviews and reporting.',
    icon: (
      <svg width="22" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 6h16M4 12h10M4 18h14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Secure channels',
    text: 'Encrypted connections and channel controls for security, operations, and management teams.',
    icon: (
      <svg width="22" height="24" viewBox="0 0 40 44" fill="none" stroke="currentColor" strokeWidth="3.4">
        <path d="M20 3 5 8.5v12C5 31 11.5 38 20 41.5 28.5 38 35 31 35 20.5v-12z" />
        <path d="M13 22l5 5 9-10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Multi-channel groups',
    text: 'Switch between Security, Management, Support, and custom talk groups in one tap.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="9" r="3" />
        <circle cx="17" cy="15" r="3" />
        <path d="M9 12v6M17 6v6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Cross-platform',
    text: 'Use the same experience on desktop control rooms and phones in the field.',
    icon: (
      <svg width="22" height="20" viewBox="0 0 44 40" fill="none" stroke="currentColor" strokeWidth="3.4">
        <rect x="3" y="3" width="38" height="26" rx="4" />
        <path d="M22 29v6M13 37h18" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Reliable performance',
    text: 'Optimized for fast connect, stable audio, and clear presence across your whole team.',
    icon: (
      <svg width="18" height="24" viewBox="0 0 30 44">
        <path d="M19 1 2 25h11l-3 18 18-26H16z" fill="currentColor" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">FEATURES</div>
          <h2>Everything your channel needs to stay in sync</h2>
          <p>Voice, text, presence, and security — designed as one workflow, not a stack of apps.</p>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <article className="feature" key={f.title}>
              <div className="ico">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
