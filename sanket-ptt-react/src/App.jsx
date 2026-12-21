import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProductPage from './components/ProductPage.jsx';
import FeaturesPage from './components/FeaturesPage.jsx';
import VideoPage from './components/VideoPage.jsx';
import ContactPage from './components/ContactPage.jsx';
import LegalHubPage from './components/LegalHubPage.jsx';
import PrivacyPage from './components/PrivacyPage.jsx';
import TermsPage from './components/TermsPage.jsx';
import SecurityPage from './components/SecurityPage.jsx';

// URL hashes for the separate pages. Any other hash (e.g. #features) belongs to the home page.
const PAGE_HASHES = {
  '#/product': 'product',
  '#/features': 'features',
  '#/video': 'video',
  '#/contact': 'contact',
  '#/legal': 'legal',
  '#/privacy': 'privacy',
  '#/terms': 'terms',
  '#/security': 'security',
};
const pageFromHash = () => PAGE_HASHES[window.location.hash] || 'home';

export default function App() {
  // Every page load starts on the home page, even if the URL still has a page hash
  const [page, setPage] = useState('home');
  useEffect(() => {
    if (PAGE_HASHES[window.location.hash]) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  // Switch between pages based on the URL hash
  useEffect(() => {
    const onHash = () => setPage(pageFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // After the page changes, scroll to the top or to the requested section
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    const el = id && !id.startsWith('/') ? document.getElementById(id) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [page]);

  // Home links: show the home page at the top, without adding "#home" to the URL
  const goHome = (e) => {
    e.preventDefault();
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    setPage('home');
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Nav page={page} onHome={goHome} />
      {page === 'product' && <ProductPage />}
      {page === 'features' && <FeaturesPage />}
      {page === 'video' && <VideoPage />}
      {page === 'contact' && <ContactPage />}
      {page === 'legal' && <LegalHubPage />}
      {page === 'privacy' && <PrivacyPage />}
      {page === 'terms' && <TermsPage />}
      {page === 'security' && <SecurityPage />}
      {page === 'home' && (
        <>
          <Hero />
          <About />
          <HowItWorks />
          <Contact />
        </>
      )}
      <Footer onHome={goHome} />
    </>
  );
}
