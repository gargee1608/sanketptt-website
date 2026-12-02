import { useEffect, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Features from './components/Features.jsx';
import Pricing from './components/Pricing.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import ProductPage from './components/ProductPage.jsx';

const PRODUCT_HASH = '#/product';

export default function App() {
  const [isProduct, setIsProduct] = useState(window.location.hash === PRODUCT_HASH);

  // Switch between the home page and the Product page based on the URL hash
  useEffect(() => {
    const onHash = () => setIsProduct(window.location.hash === PRODUCT_HASH);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // After the page changes, scroll to the top or to the requested section
  useEffect(() => {
    const id = window.location.hash.replace('#', '');
    const el = id && !id.startsWith('/') ? document.getElementById(id) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [isProduct]);

  return (
    <>
      <Nav isProduct={isProduct} />
      {isProduct ? (
        <ProductPage />
      ) : (
        <>
          <Hero />
          <About />
          <Features />
          <Pricing />
          <Contact />
        </>
      )}
      <Footer />
    </>
  );
}
