const DOCUMENTS = [
  {
    id: 'privacy',
    href: '#/privacy',
    num: '01',
    title: 'Privacy Policy',
    summary:
      'How Sensepart Technologies collects, uses, stores, and protects personal information when you use Sanket PTT.',
  },
  {
    id: 'terms',
    href: '#/terms',
    num: '02',
    title: 'Terms of Service',
    summary:
      'The conditions that govern use of our website and Sanket PTT services, including accounts, acceptable use, and liability.',
  },
  {
    id: 'security',
    href: '#/security',
    num: '03',
    title: 'Security',
    summary:
      'How we protect channels, access, infrastructure, and customer data — and how to report security concerns.',
  },
];

export default function LegalHubPage() {
  return (
    <main className="product-page legal-page">
      <section className="section legal-section">
        <div className="wrap legal-wrap">
          <header className="legal-masthead">
            <div className="legal-meta-row">
              <span>Sensepart Technologies</span>
              <span>Policies &amp; compliance</span>
            </div>
            <p>
              Official policies for Sanket PTT. Choose a document below to review privacy practices,
              service terms, or our security approach.
            </p>
          </header>

          <div className="legal-hub-grid">
            {DOCUMENTS.map((doc) => (
              <a key={doc.id} className="legal-hub-card" href={doc.href}>
                <div className="legal-hub-card-top">
                  <span>{doc.num}</span>
                  <span className="legal-hub-arrow" aria-hidden="true" />
                </div>
                <h2>{doc.title}</h2>
                <p>{doc.summary}</p>
                <span className="legal-hub-link">Read document</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
