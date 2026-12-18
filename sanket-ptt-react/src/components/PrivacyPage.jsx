import LegalPage from './LegalPage.jsx';

const sections = [
  {
    title: 'Who we are',
    body: (
      <>
        <p>
          Sanket PTT is operated by Sensepart Technologies. This policy covers information collected
          through our website, enquiries, and Sanket PTT services.
        </p>
        <p>
          Questions: <a href="mailto:support@sanketptt.com">support@sanketptt.com</a>
        </p>
      </>
    ),
  },
  {
    title: 'Information we collect',
    body: (
      <ul>
        <li>
          <strong>Contact details</strong> — name, email, phone, and company from forms or email
        </li>
        <li>
          <strong>Enquiry content</strong> — details you share about your team or deployment needs
        </li>
        <li>
          <strong>Usage data</strong> — browser, device, and pages visited via logs or analytics
        </li>
        <li>
          <strong>Service data</strong> — operational data needed to run push-to-talk and channels
        </li>
      </ul>
    ),
  },
  {
    title: 'How we use information',
    body: (
      <>
        <ul>
          <li>Respond to enquiries and provide product information</li>
          <li>Set up, operate, and support Sanket PTT</li>
          <li>Improve our website and products</li>
          <li>Send service-related communications</li>
          <li>Meet legal and security obligations</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    title: 'Voice and transcripts',
    body: (
      <p>
        Where enabled, audio, channel activity, and transcripts are processed to deliver the service
        you configure. Retention and access depend on your organisation&apos;s settings and agreement
        with us.
      </p>
    ),
  },
  {
    title: 'Sharing',
    body: (
      <ul>
        <li>Service providers who host or support our infrastructure, under agreement</li>
        <li>Your organisation&apos;s authorised administrators</li>
        <li>Authorities when required by law or to protect safety and security</li>
      </ul>
    ),
  },
  {
    title: 'Retention and security',
    body: (
      <>
        <p>
          We keep information only as long as needed for the purposes above, including support and
          legal requirements. We use technical and organisational measures to protect data against
          unauthorised access, loss, or misuse.
        </p>
        <p>
          More detail: <a href="#/security">Security</a>
        </p>
      </>
    ),
  },
  {
    title: 'Your choices',
    body: (
      <>
        <p>
          Depending on applicable law, you may request access, correction, or deletion of personal
          information, or object to certain processing.
        </p>
        <p>
          Email <a href="mailto:support@sanketptt.com">support@sanketptt.com</a> to make a request. We
          may need to verify your identity.
        </p>
      </>
    ),
  },
  {
    title: 'Cookies and children',
    body: (
      <>
        <p>
          We may use cookies needed for basic site function or to understand usage. You can control
          cookies in your browser; some features may be affected if they are disabled.
        </p>
        <p>
          Sanket PTT is intended for business use. We do not knowingly collect information from
          children.
        </p>
      </>
    ),
  },
  {
    title: 'Contact',
    body: (
      <p>
        Sensepart Technologies · 713 Samanvay Silver, Akota, Vadodara, Gujarat, India
        <br />
        <a href="mailto:support@sanketptt.com">support@sanketptt.com</a> · +91 99982 99023
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      active="privacy"
      title="Privacy Policy"
      updated="18 Dec 2026"
      intro="How we collect, use, and protect information when you use Sanket PTT."
      sections={sections}
    />
  );
}
