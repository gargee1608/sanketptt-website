import { useEffect, useState } from 'react';

const SECTION_IDS = ['home', 'about', 'contact'];

export default function Nav({ page = 'home', onHome }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');

  // Highlight the nav link for the section currently on screen
  useEffect(() => {
    if (page !== 'home') {
      setActive(page);
      return undefined;
    }
    const update = () => {
      const y = window.scrollY + 120;
      let current = 'home';
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [page]);

  const closeMenu = () => setMenuOpen(false);
  const linkClass = (id) => (active === id ? 'active' : undefined);

  return (
    <div className="nav-shell">
      <div className="wrap">
        <header className="nav">
          <a className="brand" href="/" onClick={onHome}>
            <img className="mark" src="/assets/sanket-logo.jpg" width="42" height="42" alt="Sanket PTT logo" />
            <span className="name">
              Sanket <b>PTT</b>
            </span>
          </a>
          <nav className="links" aria-label="Primary">
            <a className={linkClass('home')} href="/" onClick={onHome}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
                <path d="M3 11.5 12 4l9 7.5" />
                <path d="M6 10.5V20h12v-9.5" />
              </svg>
              Home
            </a>
            <a className={linkClass('product')} href="#/product">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
                <path d="M12 3 3 7.5v9L12 21l9-4.5v-9z" />
                <path d="M3 7.5 12 12l9-4.5M12 12v9" />
              </svg>
              Product
            </a>
            <a className={linkClass('features')} href="#/features">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
                <path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z" />
              </svg>
              Features
            </a>
            <a className={linkClass('contact')} href="#/contact">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Contact
            </a>
          </nav>
          <div className="nav-right">
            <button className="menu-btn" type="button" aria-label="Open menu" onClick={() => setMenuOpen((o) => !o)}>
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="#1a2a5e" strokeWidth="2.2" strokeLinecap="round">
                <path d="M1 1h16M1 7h16M1 13h16" />
              </svg>
            </button>
          </div>
        </header>
        <div className={`mobile-links${menuOpen ? ' open' : ''}`}>
          <a
            href="/"
            onClick={(e) => {
              onHome(e);
              closeMenu();
            }}
          >
            Home
          </a>
          <a href="#/product" onClick={closeMenu}>Product</a>
          <a href="#/features" onClick={closeMenu}>Features</a>
          <a href="#/contact" onClick={closeMenu}>Contact</a>
        </div>
      </div>
    </div>
  );
}
