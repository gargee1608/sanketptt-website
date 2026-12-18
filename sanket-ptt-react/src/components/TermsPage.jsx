import LegalPage from './LegalPage.jsx';

const sections = [
  {
    title: 'Agreement',
    body: (
      <p>
        These Terms govern your use of the Sanket PTT website and services from Sensepart
        Technologies. By using them, you agree to these Terms. If you act for an organisation, you
        confirm you have authority to bind it.
      </p>
    ),
  },
  {
    title: 'Services',
    body: (
      <p>
        Sanket PTT provides push-to-talk tools and related features such as channels and speech
        intelligence where enabled. Website content is informational; formal quotes and deployment
        terms are confirmed separately in writing.
      </p>
    ),
  },
  {
    title: 'Accounts and access',
    body: (
      <ul>
        <li>Provide accurate registration and contact information</li>
        <li>Keep credentials confidential and report unauthorised use</li>
        <li>Use the service lawfully and per your organisation&apos;s policies</li>
        <li>Ensure users under your control follow these Terms</li>
      </ul>
    ),
  },
  {
    title: 'Acceptable use',
    body: (
      <ul>
        <li>No harassment, threats, or harm to others</li>
        <li>No unauthorised access to systems, channels, or data</li>
        <li>No interference with reliability or security</li>
        <li>No reverse engineering or scraping except as allowed by law</li>
        <li>No malware, illegal content, or unauthorised resale</li>
      </ul>
    ),
  },
  {
    title: 'Customer content',
    body: (
      <p>
        You retain rights to content you transmit, including voice and transcripts. You grant us a
        limited licence to process it to operate and support the service. You are responsible for
        consents required for recording or monitoring in your jurisdiction.
      </p>
    ),
  },
  {
    title: 'Intellectual property',
    body: (
      <p>
        Sanket PTT, branding, software, and documentation belong to Sensepart Technologies or our
        licensors. These Terms do not transfer ownership. Do not use our names or logos without
        written permission, except to identify that you use our products.
      </p>
    ),
  },
  {
    title: 'Fees and trials',
    body: (
      <p>
        Fees, payment, hardware, support, and trials are set in your order or quotation. Unless
        stated otherwise, fees are non-refundable once services have started.
      </p>
    ),
  },
  {
    title: 'Liability',
    body: (
      <>
        <p>
          Services are provided &quot;as is&quot; to the fullest extent permitted by law. We do not
          warrant uninterrupted or error-free operation.
        </p>
        <p>
          To the maximum extent permitted by law, we are not liable for indirect or consequential
          damages. Our total liability is limited to amounts paid for the relevant services in the
          prior twelve months, or INR 5,000 if no fees were paid.
        </p>
      </>
    ),
  },
  {
    title: 'Termination and law',
    body: (
      <>
        <p>
          We may suspend or terminate access for breach, legal requirement, or to protect the
          service. Intellectual property, disclaimers, and liability limits survive termination.
        </p>
        <p>
          These Terms are governed by the laws of India. Courts in Vadodara, Gujarat have exclusive
          jurisdiction, subject to mandatory consumer protections.
        </p>
        <p>
          See also our <a href="#/privacy">Privacy Policy</a>. Questions:{' '}
          <a href="mailto:support@sanketptt.com">support@sanketptt.com</a>
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      active="terms"
      title="Terms of Service"
      updated="18 Dec 2026"
      intro="Terms that govern use of the Sanket PTT website and related services."
      sections={sections}
    />
  );
}
