import { useState } from 'react';
import { PRODUCTS } from '../products.js';

const CHECK = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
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

function ProductCard({ product, index }) {
  const number = String(index + 1).padStart(2, '0');
  const variants = product.variants?.length ? product.variants : null;
  const [activeVariantId, setActiveVariantId] = useState(variants?.[0]?.id ?? null);
  const activeVariant = variants?.find((v) => v.id === activeVariantId) ?? variants?.[0];
  const image = activeVariant?.image || product.image;
  const imageAlt = activeVariant
    ? `${product.name} ${activeVariant.label}`
    : product.name;

  return (
    <article className={`product-card${index % 2 ? ' reverse' : ''}`}>
      <div className="product-media">
        <div className="product-frame">
          {image ? (
            <img src={image} alt={imageAlt} loading="lazy" />
          ) : (
            <div className="product-placeholder">{PLACEHOLDER}</div>
          )}
        </div>
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </div>

      <div className="product-body">
        <div className="product-num">{number}</div>
        <h3>{product.name}</h3>
        {product.tagline && <div className="product-tagline">{product.tagline}</div>}
        <p className="product-details">{product.details}</p>

        {variants && (
          <div className="product-block product-variants">
            <div className="product-block-title">Units in this product</div>
            <div className="product-variant-tabs" role="tablist" aria-label={`${product.name} units`}>
              {variants.map((variant) => {
                const selected = variant.id === activeVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={`product-variant-tab${selected ? ' is-active' : ''}`}
                    onClick={() => setActiveVariantId(variant.id)}
                  >
                    <span className="product-variant-label">{variant.label}</span>
                    {variant.caption && (
                      <span className="product-variant-caption">{variant.caption}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {product.features?.length > 0 && (
          <div className="product-block">
            <div className="product-block-title">Key features</div>
            <ul className="product-features">
              {product.features.map((f) => (
                <li key={f}>
                  <span className="tick">{CHECK}</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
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
          <a className="btn btn-primary" href="#/contact">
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
          <header className="product-hero">
            <div className="eyebrow">PRODUCTS</div>
            <h1>Our products</h1>
            <p>Explore the Sanket PTT range and pick what fits your team.</p>
          </header>

          <div className="product-list">
            {PRODUCTS.map((p, i) => (
              <ProductCard product={p} index={i} key={p.name} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
