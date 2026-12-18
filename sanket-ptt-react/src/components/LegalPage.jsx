import { useEffect, useState } from 'react';

export default function LegalPage({ active, title, updated, intro, sections }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [active]);

  const current = sections[activeIndex] ?? sections[0];
  const prev = hasIndex(sections, activeIndex - 1);
  const next = hasIndex(sections, activeIndex + 1);

  return (
    <main className="product-page legal-page">
      <section className="section legal-section">
        <div className="wrap legal-wrap">
          <a className="legal-back" href="#/legal">
            <span aria-hidden="true">←</span>
            Back to overview
          </a>

          <header className="legal-masthead">
            <div className="legal-meta-row">
              <span>Sensepart Technologies</span>
              {updated && <span>Updated {updated}</span>}
            </div>
            <h1>{title}</h1>
            {intro && <p>{intro}</p>}
          </header>

          <div className="legal-frame">
            <div className="legal-topics" role="tablist" aria-label="Sections">
              {sections.map((section, index) => (
                <button
                  key={section.title}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === index}
                  className={activeIndex === index ? 'is-active' : undefined}
                  onClick={() => setActiveIndex(index)}
                >
                  <em>{String(index + 1).padStart(2, '0')}</em>
                  {section.title}
                </button>
              ))}
            </div>

            <article className="legal-panel" aria-live="polite">
              <div className="legal-panel-top">
                <span>
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(sections.length).padStart(2, '0')}
                </span>
              </div>
              <h2>{current.title}</h2>
              <div className="legal-prose">{current.body}</div>

              <nav className="legal-pager" aria-label="Section navigation">
                <button
                  type="button"
                  className="legal-pager-btn"
                  disabled={!prev}
                  onClick={() => setActiveIndex((i) => i - 1)}
                >
                  <span>Previous</span>
                  <strong>{prev ? prev.title : '—'}</strong>
                </button>
                <button
                  type="button"
                  className="legal-pager-btn is-next"
                  disabled={!next}
                  onClick={() => setActiveIndex((i) => i + 1)}
                >
                  <span>Next</span>
                  <strong>{next ? next.title : '—'}</strong>
                </button>
              </nav>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

function hasIndex(sections, index) {
  return index >= 0 && index < sections.length ? sections[index] : null;
}
