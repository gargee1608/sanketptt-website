// Formspree endpoint. Submissions are delivered to akshat@sanketptt.com
// (the email on the Formspree account). Replace YOUR_FORM_ID with your form ID.
const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

export default function Contact({ title }) {
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        form.reset();
        alert('Thanks! We will get back to you shortly.');
      } else {
        alert('Something went wrong. Please email us at akshat@sanketptt.com.');
      }
    } catch (err) {
      alert('Network error. Please email us at akshat@sanketptt.com.');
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
            <div style={{ marginBottom: 28, paddingBottom: 24, borderBottom: '1px solid rgba(183,208,190,.28)' }}>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>Canberra Vision AI Systems</div>
              <p style={{ marginBottom: 0, fontSize: 14 }}>Sanket is designed for teams that need dependable communication, clear records and practical speech intelligence.</p>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.08em', color: '#b7d0be' }}>CONTACT</div>
            <h2>Ready to start talking?</h2>
            <p>Tell us about your team and we’ll help you set up Sanket PTT for your channels.</p>
            <div className="row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9dcea8" strokeWidth="2">
                <path d="M4 6h16v12H4z" />
                <path d="m4 7 8 6 8-6" strokeLinecap="round" />
              </svg>
              <span>akshat@sanketptt.com</span>
            </div>
            <div className="row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9dcea8" strokeWidth="2">
                <path d="M6 3h3l2 6-2 1a12 12 0 0 0 5 5l1-2 6 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z" />
              </svg>
              <span>+91 99982 99023</span>
            </div>
            <div className="row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9dcea8" strokeWidth="2">
                <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>713 Samanvay Silver, Akota, Vadodara, Gujarat, India</span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                Full name
                <input type="text" name="name" required />
              </label>
              <label>
                Email
                <input type="email" name="email" required />
              </label>
            </div>
            <label>
              Company
              <input type="text" name="company" />
            </label>
            <label>
              Message
              <textarea name="message" required></textarea>
            </label>
            <button className="btn btn-primary" type="submit" style={{ justifySelf: 'start' }}>
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
