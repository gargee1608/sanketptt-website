// Public demo channel hosted on the Relay (Virtual Radio) server.
// Guests are turned away, so the site signs in with this relay account and joins the channel.
export const RELAY_PUBLIC_CHANNEL_NAME = 'SANKET-PTT PUBLIC';
export const RELAY_PUBLIC_CHANNEL_LABEL = 'Sanket PTT Public';
export const RELAY_PUBLIC_CHANNEL_URL =
  'https://relay.canberravision.com/channel/SANKET-PTT%20PUBLIC';

export const RELAY_ACCOUNT_EMAIL = 'apple@apple.com';
export const RELAY_ACCOUNT_PASSWORD = '12345678';

// Socket server for live talk. Override with VITE_RELAY_URL (e.g. a local relay).
export const RELAY_URL = import.meta.env.VITE_RELAY_URL || 'https://relay.canberravision.com';

// Speech-to-text and translation servers (stlu-001).
// In local dev, Vite proxies these paths so the browser stays same-origin.
// CORS also allows localhost:5173 and sanketptt.com for direct calls.
export const STLU_TRANSCRIBE_URL = import.meta.env.VITE_STLU_TRANSCRIBE_URL
  || (import.meta.env.DEV ? '/stlu/api/transcribe' : 'https://stlu-001.sanketptt.com/api/transcribe');
export const STLU_TRANSLATE_URL = import.meta.env.VITE_STLU_TRANSLATE_URL
  || (import.meta.env.DEV ? '/stlu/v1/translate' : 'https://stlu-001.sanketptt.com/v1/translate');
// Language the transcript is translated into (English speech goes to Hindi instead)
export const TRANSLATION_TARGET_LANG = 'en';
