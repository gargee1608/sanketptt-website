import Contact from './Contact.jsx';

// Separate Contact page, opened from the header's Contact link and the product "Inquire Now" buttons (#/contact)
export default function ContactPage() {
  return (
    <main className="product-page contact-page">
      <Contact title="Contact Us" />
    </main>
  );
}
