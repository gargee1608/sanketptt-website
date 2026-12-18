import LegalPage from './LegalPage.jsx';

const sections = [
  {
    title: 'Our approach',
    body: (
      <p>
        Sanket PTT is built for teams that need dependable communication. We protect channel traffic,
        account access, and organisational data. Security is shared: we secure the platform; you
        configure users, devices, and policies.
      </p>
    ),
  },
  {
    title: 'Secure channels',
    body: (
      <ul>
        <li>Encrypted transport between clients and our services</li>
        <li>Role- and channel-based access for authorised users only</li>
        <li>Recording and transcription controlled by your settings</li>
      </ul>
    ),
  },
  {
    title: 'Access control',
    body: (
      <>
        <ul>
          <li>Issue accounts only to people who need them</li>
          <li>Use strong credentials and rotate them when roles change</li>
          <li>Remove access promptly for lost devices or leavers</li>
          <li>Limit admin privileges to trusted operators</li>
        </ul>
        <p>
          Suspect unauthorised access? Email{' '}
          <a href="mailto:support@sanketptt.com">support@sanketptt.com</a> immediately.
        </p>
      </>
    ),
  },
  {
    title: 'Infrastructure',
    body: (
      <ul>
        <li>Hardened hosting with network and host-level controls</li>
        <li>Least-privilege access for engineering and support</li>
        <li>Backups and recovery for continuity</li>
        <li>Logging and monitoring to detect issues</li>
      </ul>
    ),
  },
  {
    title: 'Application and data',
    body: (
      <p>
        We follow secure development practices for authentication, sessions, and input handling.
        Personal and operational data are processed as described in our{' '}
        <a href="#/privacy">Privacy Policy</a>. We do not sell customer data.
      </p>
    ),
  },
  {
    title: 'Devices in the field',
    body: (
      <ul>
        <li>Track radios and handsets as assets</li>
        <li>Have clear procedures for lost or damaged units</li>
        <li>Train staff on authorised channels and features</li>
      </ul>
    ),
  },
  {
    title: 'Reporting and incidents',
    body: (
      <>
        <p>
          Report vulnerabilities privately to{' '}
          <a href="mailto:support@sanketptt.com">support@sanketptt.com</a>. Please avoid public
          disclosure until we can investigate and remediate.
        </p>
        <p>
          If a confirmed incident affects customer data or service integrity, we work to contain it,
          restore service, and notify affected customers as appropriate.
        </p>
      </>
    ),
  },
  {
    title: 'Questions',
    body: (
      <p>
        For security questionnaires or deployment discussions, use our{' '}
        <a href="#/contact">Contact</a> page or email{' '}
        <a href="mailto:akshat@sanketptt.com">akshat@sanketptt.com</a>.
      </p>
    ),
  },
];

export default function SecurityPage() {
  return (
    <LegalPage
      active="security"
      title="Security"
      updated="18 Dec 2026"
      intro="How we protect Sanket PTT — channels, access, infrastructure, and response."
      sections={sections}
    />
  );
}
