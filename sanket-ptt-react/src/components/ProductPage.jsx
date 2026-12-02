import { PRODUCTS } from '../products.js';

const CHECK = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PLACEHOLDER = (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="1.8" />
    <path d="m21 16-5-5-9 9" />
  </svg>
);

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-media">
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-placeholder">{PLACEHOLDER}</div>
        )}
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </div>

      <div className="product-body">
        <h3>{product.name}</h3>
        {product.tagline && <div className="product-tagline">{product.tagline}</div>}
        <p className="product-details">{product.details}</p>

        {product.features?.length > 0 && (
          <ul className="product-features">
            {product.features.map((f) => (
              <li key={f}>
                {CHECK}
                {f}
              </li>
            ))}
          </ul>
        )}

        {product.specs?.length > 0 && (
          <dl className="product-specs">
            {product.specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="product-foot">
          {product.price && <div className="product-price">{product.price}</div>}
          <a className="btn btn-primary" href="#contact">
            {product.cta || 'Enquire now'}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProductPage() {
  return (
    <main className="product-page">
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">PRODUCTS</div>
            <h2>Our products</h2>
            <p>Explore the Sanket PTT range and pick what fits your team.</p>
          </div>
          <div className="product-grid">
            {PRODUCTS.map((p) => (
              <ProductCard product={p} key={p.name} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
