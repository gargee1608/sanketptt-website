import { useState } from 'react';
import { PRODUCTS } from '../products.js';
import DeviceShowcase from './DeviceShowcase.jsx';

const CHECK = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2">
    <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ARROW = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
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
  const variants = product.variants?.length ? product.variants : null;
  const [activeVariantId, setActiveVariantId] = useState(variants?.[0]?.id ?? null);
  const activeVariant = variants?.find((v) => v.id === activeVariantId) ?? variants?.[0];
  const image = activeVariant?.image || product.image;
  const imageAlt = activeVariant
    ? `${product.name} ${activeVariant.label}`
    : product.name;

  return (
    <article className={`product-card${product.name === 'Sanket PTT Cloud' ? ' product-card--cloud' : ''}${product.name === 'Sanket Sound Bridge' ? ' product-card--soundbridge' : ''}`}>
      <div className="product-body">
        {product.badge && (
          <div className="product-meta">
            <span className="product-badge">{product.badge}</span>
          </div>
        )}
        <h3>{product.name}</h3>
        {product.tagline && <div className="product-tagline">{product.tagline}</div>}
        <p className="product-details">{product.details}</p>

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
            {product.cta || 'Inquire Now'}
            {ARROW}
          </a>
        </div>
      </div>

      <div className="product-media">
        <span className="product-orb" aria-hidden="true" />
        <div className="product-frame">
          {image ? (
            <img src={image} alt={imageAlt} loading="lazy" />
          ) : (
            <div className="product-placeholder">{PLACEHOLDER}</div>
          )}
        </div>
        {variants && (
          <div className="product-variants">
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
      </div>
    </article>
  );
}

export default function ProductPage() {
  return (
    <main className="product-page products-page">
      <section className="products-hero">
        <div className="products-hero-bg" aria-hidden="true">
          <svg className="products-hero-scene" viewBox="0 0 1440 560" preserveAspectRatio="none">
            <defs>
              <linearGradient id="phSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d4e6f2" />
                <stop offset="42%" stopColor="#e4f0ea" />
                <stop offset="100%" stopColor="#f3f7f4" />
              </linearGradient>
              <linearGradient id="phWave1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#eaf5ee" />
                <stop offset="100%" stopColor="#d7eadc" />
              </linearGradient>
              <linearGradient id="phWave2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c5ddc9" />
                <stop offset="100%" stopColor="#a8cbb0" />
              </linearGradient>
              <linearGradient id="phWave3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9fc9aa" />
                <stop offset="100%" stopColor="#7eae8a" />
              </linearGradient>
              <linearGradient id="phWave4" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d5ead9" />
                <stop offset="70%" stopColor="#e7f2ea" />
                <stop offset="100%" stopColor="#f6f8f6" />
              </linearGradient>
              <linearGradient id="phFade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f6f8f6" stopOpacity="0" />
                <stop offset="100%" stopColor="#f6f8f6" stopOpacity="1" />
              </linearGradient>
              <filter id="phCloudSoft" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>
            <rect width="1440" height="560" fill="url(#phSky)" />
            <g fill="#fff" opacity=".62" filter="url(#phCloudSoft)">
              <ellipse cx="150" cy="92" rx="78" ry="24" />
              <ellipse cx="206" cy="78" rx="62" ry="28" />
              <ellipse cx="108" cy="82" rx="46" ry="20" />
              <ellipse cx="168" cy="70" rx="40" ry="18" />
              <ellipse cx="1196" cy="84" rx="92" ry="26" />
              <ellipse cx="1262" cy="70" rx="68" ry="26" />
              <ellipse cx="1136" cy="74" rx="50" ry="20" />
              <ellipse cx="1218" cy="62" rx="38" ry="16" />
            </g>
            <path
              fill="url(#phWave1)"
              d="M0 184C150 128 300 132 450 182C600 232 750 236 900 184C1050 132 1200 128 1440 180V560H0Z"
            />
            <path
              fill="none"
              stroke="#ffffff"
              strokeOpacity=".42"
              strokeWidth="3"
              d="M0 184C150 128 300 132 450 182C600 232 750 236 900 184C1050 132 1200 128 1440 180"
            />
            <path
              fill="url(#phWave2)"
              opacity=".94"
              d="M0 248C160 196 320 200 480 250C640 300 800 304 960 250C1120 196 1280 194 1440 244V560H0Z"
            />
            <path
              fill="none"
              stroke="#ffffff"
              strokeOpacity=".28"
              strokeWidth="2.5"
              d="M0 248C160 196 320 200 480 250C640 300 800 304 960 250C1120 196 1280 194 1440 244"
            />
            <path
              fill="url(#phWave3)"
              opacity=".82"
              d="M0 314C170 268 340 272 510 318C680 364 850 368 1020 318C1190 268 1320 266 1440 308V560H0Z"
            />
            <path
              fill="url(#phWave4)"
              d="M0 388C180 356 360 360 540 396C720 432 900 434 1080 394C1240 360 1340 362 1440 386V560H0Z"
            />
            <rect y="468" width="1440" height="92" fill="url(#phFade)" />
          </svg>
        </div>

        <div className="wrap products-hero-grid">
          <header className="product-hero">
            <div className="eyebrow">PRODUCTS</div>
            <h1>Our products</h1>
            <p>Explore the Sanket PTT range and pick what fits your team.</p>
          </header>

          <div className="products-hero-visual">
            <DeviceShowcase />
          </div>
        </div>
      </section>

      <section className="section products-catalog">
        <div className="wrap">
          <div className="product-list">
            {PRODUCTS.map((p) => (
              <ProductCard product={p} key={p.name} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
