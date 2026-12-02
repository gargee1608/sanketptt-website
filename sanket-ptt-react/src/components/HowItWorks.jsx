const STEPS = [
  {
    title: 'Connect your channel',
    text: 'Set up your talk groups and invite your team to the channel from the Sanket PTT app or console.',
  },
  {
    title: 'Press to talk',
    text: 'Hold the button and speak. Your whole channel hears you in real time, on phones and SoundBridge devices.',
  },
  {
    title: 'Review transcripts',
    text: 'Every transmission is saved with a written transcript, ready for audits, reviews, and handovers.',
  },
];

export default function HowItWorks() {
  return (
    <section className="section how" id="how-it-works">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">HOW IT WORKS</div>
          <h2>Three steps from setup to shared channel</h2>
          <p>Get your team talking in minutes, with a written record of every message.</p>
        </div>
        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <article className="step" key={s.title}>
              <div className="step-num">{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
