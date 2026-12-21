const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/sanketptt',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.9A3.1 3.1 0 1 1 12 8.9a3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0ZM12 2.5c-2.45 0-2.76.01-3.72.05-.95.04-1.6.2-2.17.42a4.4 4.4 0 0 0-1.59 1.03 4.4 4.4 0 0 0-1.03 1.59c-.23.57-.38 1.22-.42 2.17C3.01 9.24 3 9.55 3 12s.01 2.76.05 3.72c.04.95.2 1.6.42 2.17a4.4 4.4 0 0 0 1.03 1.59 4.4 4.4 0 0 0 1.59 1.03c.57.23 1.22.38 2.17.42.96.04 1.27.05 3.72.05s2.76-.01 3.72-.05c.95-.04 1.6-.2 2.17-.42a4.4 4.4 0 0 0 1.59-1.03 4.4 4.4 0 0 0 1.03-1.59c.23-.57.38-1.22.42-2.17.04-.96.05-1.27.05-3.72s-.01-2.76-.05-3.72c-.04-.95-.2-1.6-.42-2.17a4.4 4.4 0 0 0-1.03-1.59 4.4 4.4 0 0 0-1.59-1.03c-.57-.23-1.22-.38-2.17-.42C14.76 2.51 14.45 2.5 12 2.5Zm0 1.7c2.41 0 2.7.01 3.64.05.88.04 1.36.19 1.68.31.42.16.72.36 1.04.68.32.32.52.62.68 1.04.12.32.27.8.31 1.68.04.94.05 1.23.05 3.64s-.01 2.7-.05 3.64c-.04.88-.19 1.36-.31 1.68-.16.42-.36.72-.68 1.04a2.8 2.8 0 0 1-1.04.68c-.32.12-.8.27-1.68.31-.94.04-1.23.05-3.64.05s-2.7-.01-3.64-.05c-.88-.04-1.36-.19-1.68-.31a2.8 2.8 0 0 1-1.04-.68 2.8 2.8 0 0 1-.68-1.04c-.12-.32-.27-.8-.31-1.68C4.71 14.7 4.7 14.41 4.7 12s.01-2.7.05-3.64c.04-.88.19-1.36.31-1.68.16-.42.36-.72.68-1.04.32-.32.62-.52 1.04-.68.32-.12.8-.27 1.68-.31.94-.04 1.23-.05 3.64-.05Z"
        />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/sanketptt',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4Z"
        />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/sanketptt',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M18.9 3H21l-6.5 7.4L22 21h-5.5l-4.3-5.6L7.2 21H5.1l7-8L2.5 3h5.6l3.9 5.2L18.9 3Zm-1.9 16.2h1.5L7.1 4.7H5.5l11.5 14.5Z"
        />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@sanketptt',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"
        />
      </svg>
    ),
  },
];

const companyLinks = [
  {
    name: 'Product',
    href: '#/product',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    name: 'Contact',
    href: '#/contact',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 6.5h16v11H4z" strokeLinejoin="round" />
        <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const legalLinks = [
  {
    name: 'Privacy',
    href: '#/privacy',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3 5.5 5.5v5.2c0 4.1 2.7 7.9 6.5 9.3 3.8-1.4 6.5-5.2 6.5-9.3V5.5L12 3Z" strokeLinejoin="round" />
        <path d="M9.5 12.1 11.2 13.8 14.7 10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Terms',
    href: '#/terms',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M7 3.5h7.5L19 8v12.5H7z" strokeLinejoin="round" />
        <path d="M14.5 3.5V8H19" strokeLinejoin="round" />
        <path d="M10 12h6M10 15.5h6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Security',
    href: '#/security',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="6" y="10" width="12" height="10" rx="2" />
        <path d="M9 10V7.5a3 3 0 0 1 6 0V10" strokeLinecap="round" />
        <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer({ onHome }) {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="brand" href="/" onClick={onHome}>
              <img className="mark" src="/assets/sanket-logo.jpg" width="42" height="42" alt="Sanket PTT logo" />
              <span className="name">
                Sanket <b>PTT</b>
              </span>
            </a>
            <p>Push-to-talk that is heard — and written — for modern security and operations teams.</p>
          </div>
          <div>
            <h4>Company</h4>
            <ul className="footer-nav-list">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <a className="footer-nav-link" href={item.href}>
                    {item.icon}
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>
              <a href="#/legal">Legal</a>
            </h4>
            <ul className="footer-nav-list">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <a className="footer-nav-link" href={item.href}>
                    {item.icon}
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul className="footer-social-list">
              {socialLinks.map((item) => (
                <li key={item.name}>
                  <a
                    className="footer-social-link"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Sensepart Technologies. All rights reserved.</span>
          <span>Push-to-Talk · Real-Time Communication</span>
        </div>
      </div>
    </footer>
  );
}
