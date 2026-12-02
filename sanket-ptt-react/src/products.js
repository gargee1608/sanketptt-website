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
    tagline: 'Sanket PTT Cloud – Cloud-Connected Channels & Secure Data Storage',
    image: '/assets/products/sanket-ptt-cloud.jpg',
    badge: 'Popular',
    details:
      'Connect your channels to the Sanket PTT Cloud, where channel data, voice recordings, and communication history are securely stored and accessible through the cloud.',
    features: [
      'Real-time voice channels',
      'Sanket PTT Cloud – Cloud-connected channels',
      'Centralized cloud storage – Securely store and access channel data and recordings.',
    ],
    specs: [],
    price: '',
    cta: 'Enquire now',
  },
  {
    name: 'Sanket PTT Web Console',
    tagline: 'Sanket PTT Command – 100% Offline Communication & Control',
    image: '/assets/products/sanket-ptt-web-console.jpg',
    badge: '',
    details:
      'A fully offline communication solution with local hardware, on-premise storage, and a dedicated transcription server. All communication and data processing remain within your local setup, without requiring an internet connection.',
    features: [
      'Multi-channel monitoring',
      'User & group management',
      'Sanket PTT Command – 100% Offline Setup with Local Hardware, Storage & Transcription Server',
    ],
    specs: [],
    price: '',
    cta: 'Enquire now',
  },
  {
    name: 'Sanket SoundBridge',
    tagline: 'Channel-connected hardware for live voice communication',
    image: '/assets/products/sanket-soundbridge.jpg',
    badge: 'New',
    details:
      'Connect Sanket SoundBridge to your selected communication channel. Once connected, the channel is added to the SoundBridge device, allowing users to send and receive live voice communication through the assigned channel.',
    features: [
      'Channel-based connectivity',
      'Live voice transmission',
      'Send & receive audio through selected channels',
    ],
    specs: [],
    price: '',
    cta: 'Enquire now',
  },
];
