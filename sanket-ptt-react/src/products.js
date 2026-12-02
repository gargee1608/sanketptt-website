// ─────────────────────────────────────────────────────────────
// Add your products here. Each object becomes one product card.
//
// To add a product:
//   1. Put its photo in  public/assets/products/  (e.g. my-product.jpg)
//   2. Copy one of the objects below and edit the fields.
//
// Fields:
//   name     - product name
//   tagline  - one short line under the name
//   image    - path to the photo, e.g. '/assets/products/my-product.jpg'
//              (leave '' to show a placeholder)
//   badge    - optional small label on the photo (e.g. 'New', 'Popular')
//   details  - short paragraph describing the product
//   features - bullet list of key points
//   specs    - label/value pairs shown as a small table
//   price    - optional text, e.g. '₹4,999' (leave '' to hide)
//   cta      - button label (the button opens the Contact section)
// ─────────────────────────────────────────────────────────────
export const PRODUCTS = [
  {
    name: 'Sanket PTT Cloud',
    tagline: 'Push-to-talk for Android & iOS',
    image: '',
    badge: 'Popular',
    details:
      'Turn any smartphone into a push-to-talk radio with live transcription, talk groups and full recording history.',
    features: ['Real-time voice channels', 'Live voice-to-text', 'Playback & history'],
    specs: [
      { label: 'Platform', value: 'Android, iOS' },
      { label: 'Latency', value: '< 1 second' },
      { label: 'Security', value: 'Encrypted' },
    ],
    price: '',
    cta: 'Enquire now',
  },
  {
    name: 'Sanket PTT Web Console',
    tagline: 'Dispatch & monitoring from your desktop',
    image: '',
    badge: '',
    details:
      'Monitor channels, manage users and review transcripts from one dashboard built for control rooms and supervisors.',
    features: ['Multi-channel monitoring', 'User & group management', 'Searchable transcripts'],
    specs: [
      { label: 'Platform', value: 'Web browser' },
      { label: 'Users', value: 'Unlimited' },
      { label: 'Access', value: 'Role based' },
    ],
    price: '',
    cta: 'Enquire now',
  },
  {
    name: 'Sanket SoundBridge',
    tagline: 'Rugged hardware handset',
    image: '/assets/products/sanket-ptt-device.jpg',
    badge: 'New',
    details:
      'A durable handheld with a dedicated PTT button, built for long shifts on patrol and in the field.',
    features: ['Dedicated PTT button', 'All-day battery', 'Dust & splash resistant'],
    specs: [
      { label: 'Battery', value: 'All-day' },
      { label: 'Network', value: '4G / Wi-Fi' },
      { label: 'Build', value: 'Rugged' },
    ],
    price: '',
    cta: 'Enquire now',
  },
];
