const CONTACT_API = import.meta.env.VITE_CONTACT_API_URL || '/api/contact';

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 6h16v12H4z" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 3h3l2 6-2 1a12 12 0 0 0 5 5l1-2 6 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function Contact({ title }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;

    try {
      const res = await fetch(CONTACT_API, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company,
          message: data.message,
        }),
      });

      const payload = await res.json().catch(() => ({}));

      if (res.ok && payload.ok !== false) {
        form.reset();
        alert('Thanks! We will get back to you shortly.');
      } else {
        alert(payload.error || 'Something went wrong. Please email us at support@sanketptt.com.');
      }
    } catch (err) {
      alert('Network error. Please email us at support@sanketptt.com.');
    } finally {
      if (button) button.disabled = false;
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        {title && (
          <header className="page-title">
            <h1>{title}</h1>
          </header>
        )}
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-brand-pill">
              <img src="/assets/sanket-logo.jpg" width="28" height="28" alt="" />
              <span>Canberra Vision AI</span>
            </div>
            <p className="contact-intro">
              Sanket is designed for teams that need dependable communication, clear records and practical speech intelligence.
            </p>

            <div className="contact-label">
              <span className="contact-label-line" />
              CONTACT
            </div>
            <h2>Ready to start talking?</h2>
            <p className="contact-lead">
              Tell us about your team and we’ll help you set up Sanket PTT for your channels.
            </p>

            <div className="contact-cards">
              <div className="contact-cards-emails">
                <a className="contact-card" href="mailto:akshat@sanketptt.com">
                  <span className="contact-card-icon"><MailIcon /></span>
                  <span className="contact-card-value">akshat@sanketptt.com</span>
                </a>
                <a className="contact-card" href="mailto:support@sanketptt.com">
                  <span className="contact-card-icon"><MailIcon /></span>
                  <span className="contact-card-value">support@sanketptt.com</span>
                </a>
              </div>

              <a className="contact-card contact-card-wide" href="tel:+919998299023">
                <span className="contact-card-icon"><PhoneIcon /></span>
                <span>
                  <span className="contact-card-label">Phone</span>
                  <span className="contact-card-value">+91 99982 99023</span>
                </span>
              </a>

              <div className="contact-card contact-card-wide">
                <span className="contact-card-icon"><PinIcon /></span>
                <span>
                  <span className="contact-card-label">Office</span>
                  <span className="contact-card-value">713 Samanvay Silver, Akota, Vadodara, Gujarat, India</span>
                </span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-head">
              <h3>Send us a message</h3>
              <p>Share a few details and we’ll get back to you.</p>
            </div>

            <div className="form-row">
              <label>
                <span className="label-text">Full name <span className="req">*</span></span>
                <input type="text" name="name" placeholder="Your full name" required />
              </label>
              <label>
                <span className="label-text">Email <span className="req">*</span></span>
                <input type="email" name="email" placeholder="you@company.com" required />
              </label>
            </div>

            <label>
              <span className="label-row">
                Company
                <span className="optional">Optional</span>
              </span>
              <input type="text" name="company" placeholder="Organisation or company name" />
            </label>

            <label>
              <span className="label-text">Message <span className="req">*</span></span>
              <textarea name="message" placeholder="Tell us about your team, channels, or questions…" required />
            </label>

            <button className="btn btn-primary contact-submit" type="submit">
              Send Message
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <p className="contact-privacy">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              We use your details only to reply to your enquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
