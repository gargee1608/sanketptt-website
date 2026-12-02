// Public demo channel hosted on the Relay (Virtual Radio) server.
// Guests are turned away, so the site signs in with this relay account and joins the channel.
export const RELAY_PUBLIC_CHANNEL_NAME = 'SANKET-PTT PUBLIC';
export const RELAY_PUBLIC_CHANNEL_URL =
  'https://relay.canberravision.com/channel/SANKET-PTT%20PUBLIC';

export const RELAY_ACCOUNT_EMAIL = 'apple@apple.com';
export const RELAY_ACCOUNT_PASSWORD = '12345678';

// Socket server for live talk. Override with VITE_RELAY_URL (e.g. a local relay).
export const RELAY_URL = import.meta.env.VITE_RELAY_URL || 'https://relay.canberravision.com';
