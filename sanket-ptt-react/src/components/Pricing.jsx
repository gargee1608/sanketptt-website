const CHECK = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PLANS = [
  {
    name: 'Starter',
    price: '₹999',
    desc: 'For small teams getting started with secure PTT.',
    features: ['Up to 10 users', '2 channels', 'Live transcription', 'Mobile + desktop'],
    button: { label: 'Get Started', variant: 'btn-ghost' },
  },
  {
    name: 'Business',
    price: '₹2,499',
    desc: 'Best for security and operations teams on duty.',
    features: ['Up to 50 users', 'Unlimited channels', 'Encrypted talk groups', 'Priority support'],
    button: { label: 'Connect Now', variant: 'btn-primary' },
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Advanced controls, SLA, and deployment options.',
    features: ['Unlimited users', 'Admin & audit tools', 'SSO & integrations', 'Dedicated success manager'],
    button: { label: 'Contact Sales', variant: 'btn-ghost' },
  },
];

export default function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">PRICING</div>
          <h2>Simple plans for every team size</h2>
          <p>Start with a small channel and scale as your operation grows.</p>
        </div>
        <div className="price-grid">
          {PLANS.map((plan) => (
            <div className={`price${plan.featured ? ' featured' : ''}`} key={plan.name}>
              <div className="plan">{plan.name}</div>
              <div className="amount">
                {plan.price}
                {plan.price !== 'Custom' && <small> / mo</small>}
              </div>
              <p className="desc">{plan.desc}</p>
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>
                    {CHECK}
                    {f}
                  </li>
                ))}
              </ul>
              <a className={`btn ${plan.button.variant}`} href="#contact">
                {plan.button.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
