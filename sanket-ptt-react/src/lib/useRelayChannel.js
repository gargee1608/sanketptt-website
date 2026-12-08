import { useCallback, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { AudioEngine } from './relayAudio.js';
import { metaNow } from './utils.js';
import {
  RELAY_ACCOUNT_EMAIL,
  RELAY_ACCOUNT_PASSWORD,
  RELAY_PUBLIC_CHANNEL_NAME,
  RELAY_URL,
} from '../config.js';

async function relayApi(path, { method = 'GET', token, body } = {}) {
  const response = await fetch(`${RELAY_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data?.error?.message || 'Request failed.');
    error.code = data?.error?.code || '';
    throw error;
  }
  return data;
}

async function signIn() {
  const data = await relayApi('/api/auth/login', {
    method: 'POST',
    body: { email: RELAY_ACCOUNT_EMAIL, password: RELAY_ACCOUNT_PASSWORD },
  });
  if (!data?.token) throw new Error('Could not sign in to the channel.');
  return data.token;
}

// The socket joins by room id (for example RM-GVKH), not by the display name.
async function openChannel(token) {
  const data = await relayApi(
    `/api/channels/resolve?key=${encodeURIComponent(RELAY_PUBLIC_CHANNEL_NAME)}`,
    { token },
  );
  const room = data?.room;
  if (!room?.roomId) throw new Error('Could not find the channel.');
  if (room.roomStatus && room.roomStatus !== 'active') {
    throw new Error('This channel has been disabled.');
  }
  if (!room.isMember && !room.memberRole) {
    await relayApi(`/api/rooms/${encodeURIComponent(room.roomId)}/join`, {
      method: 'POST',
      token,
      body: room.hasPassword ? { password: RELAY_ACCOUNT_PASSWORD } : {},
    });
  }
  return room.roomId;
}

function personName(person) {
  return person?.username || person?.name || person?.displayName || '';
}

function rememberPerson(names, person) {
  const id = person?.userId || person?.id;
  const name = personName(person);
  if (id && name) names.set(id, name);
}

function onlineCountFrom(payload) {
  if (Array.isArray(payload?.participants)) return payload.participants.length;
  if (typeof payload?.onlineCount === 'number') return payload.onlineCount;
  if (typeof payload?.room?.onlineCount === 'number') return payload.room.onlineCount;
  return null;
}

// Messages for connection problems the relay reports at sign-in time.
const CONNECT_MESSAGES = {
  guest_full: 'All guest seats are in use. Try again shortly.',
  unauthorized: 'This channel is not open to guests right now.',
  maintenance: 'The relay is under maintenance.',
  tenant_suspended: 'This channel is unavailable.',
};

async function releaseToken(socket, roomId, token) {
  if (!socket || !roomId || !token) return;
  try {
    await socket.timeout(4000).emitWithAck('ptt:release', { roomId, token });
  } catch {
    socket.emit('ptt:release', { roomId, token });
  }
}

/**
 * Live connection to the public relay channel.
 * Hold to talk calls press(); letting go calls release(). Incoming audio plays
 * automatically while the relay grants the floor to someone else.
 */
export function useRelayChannel() {
  const [state, setState] = useState({
    link: 'connecting',
    speaker: null,
    transmitting: false,
    onlineCount: null,
    selfName: '',
    message: 'Signing in to channel…',
  });

  // Bumped by reconnect() to start a fresh sign-in and join.
  const [attempt, setAttempt] = useState(0);
  const socketRef = useRef(null);
  const engineRef = useRef(null);
  const roomIdRef = useRef('');
  const selfIdRef = useRef('');
  const tokenRef = useRef('');
  const holdRef = useRef(false);
  const transmittingRef = useRef(false);
  const namesRef = useRef(new Map());
  const speakingIdRef = useRef('');
  const heardHandlers = useRef(new Set());

  useEffect(() => {
    let active = true;
    let socket = null;
    let engine = null;
    let refreshing = false;
    speakingIdRef.current = '';

    async function start() {
      let token;
      try {
        token = await signIn();
        if (!active) return;
        setState((s) => ({ ...s, link: 'connecting', message: 'Connecting to channel…' }));
        roomIdRef.current = await openChannel(token);
      } catch (error) {
        // Server error text (for example rate limits) is logged, not shown on the page.
        console.warn('Could not connect to the channel', error);
        if (active) {
          setState((s) => ({
            ...s,
            link: 'error',
            message: '',
          }));
        }
        return;
      }
      if (!active) return;

      socket = io(RELAY_URL, {
        auth: { token },
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelayMax: 10000,
      });
      engine = new AudioEngine((to, kind, data) => {
        socket.emit('webrtc:signal', { roomId: roomIdRef.current, to, kind, data });
      });
      engine.onWarning = (message) => {
        if (message !== 'autoplay') setState((s) => ({ ...s, message }));
      };
      engine.onClip = (userId, blob, duration) => {
        if (!active || !blob) return;
        if (selfIdRef.current && userId === selfIdRef.current) return;
        const clip = {
          id: Date.now() + Math.random(),
          name: namesRef.current.get(userId) || 'Speaker',
          blob,
          duration,
          meta: metaNow(duration),
        };
        heardHandlers.current.forEach((handler) => {
          try {
            handler(clip);
          } catch (err) {
            console.warn('Could not show a transmission', err);
          }
        });
      };
      if (!active) {
        socket.disconnect();
        return;
      }
      socketRef.current = socket;
      engineRef.current = engine;

      async function join() {
        try {
          const ack = await socket.timeout(5000).emitWithAck('room:join', { roomId: roomIdRef.current });
          if (!active) return;
          if (!ack?.ok) {
            setState((s) => ({ ...s, link: 'error', message: ack?.message || 'Could not enter the channel.' }));
            return;
          }
          roomIdRef.current = ack.room?.roomId || roomIdRef.current;
          selfIdRef.current = ack.self?.userId || selfIdRef.current;
          rememberPerson(namesRef.current, ack.self);
          rememberPerson(namesRef.current, ack.speaker);
          const people = ack.participants || ack.users || ack.members;
          if (Array.isArray(people)) people.forEach((person) => rememberPerson(namesRef.current, person));
          const selfName = personName(ack.self);
          if (Array.isArray(ack.iceServers) && ack.iceServers.length) engine.setIceServers(ack.iceServers);
          const onlineCount = onlineCountFrom(ack);
          setState((s) => ({
            ...s,
            link: 'online',
            speaker: ack.speaker || null,
            selfName: selfName || s.selfName,
            onlineCount: onlineCount ?? s.onlineCount,
            message: ack.speaker ? `${personName(ack.speaker) || 'Someone'} is speaking…` : 'Ready to transmit.',
          }));
        } catch {
          if (active) setState((s) => ({ ...s, link: 'error', message: 'Could not reach the channel.' }));
        }
      }

      socket.on('connect', () => {
        if (active) join();
      });
    socket.on('connection:status', (payload) => {
      if (Array.isArray(payload?.iceServers) && payload.iceServers.length) engine.setIceServers(payload.iceServers);
    });
    socket.on('connect_error', (error) => {
      if (!active) return;
      const code = error?.message || '';
      if (code === 'unauthorized' && !refreshing) {
        refreshing = true;
        signIn()
          .then((fresh) => {
            if (!active) return;
            socket.auth = { token: fresh };
          })
          .catch(() => {
            if (!active) return;
            socket.disconnect();
            setState((s) => ({ ...s, link: 'error', message: 'Could not sign in to the channel.' }));
          })
          .finally(() => {
            refreshing = false;
          });
        setState((s) => ({ ...s, link: 'connecting', message: 'Signing in to channel…' }));
        return;
      }
      const message = CONNECT_MESSAGES[code];
      if (message && code !== 'unauthorized') socket.disconnect();
      setState((s) => ({ ...s, link: 'error', message: message || 'Reconnecting to channel…' }));
    });
    socket.on('disconnect', () => {
      if (!active) return;
      engine.stopAll();
      tokenRef.current = '';
      holdRef.current = false;
      transmittingRef.current = false;
      setState((s) => ({
        ...s,
        link: 'connecting',
        speaker: null,
        transmitting: false,
        message: 'Reconnecting to channel…',
      }));
    });
    socket.on('speaker:changed', (payload) => {
      if (!active) return;
      const speaker = payload?.speaker || null;
      rememberPerson(namesRef.current, speaker);
      const nextId = speaker?.userId || '';
      const prevId = speakingIdRef.current;
      if (prevId && prevId !== nextId && prevId !== selfIdRef.current) engine.closeInbound(prevId);
      speakingIdRef.current = nextId && nextId !== selfIdRef.current ? nextId : '';
      setState((s) => {
        if (transmittingRef.current || holdRef.current) return { ...s, speaker };
        if (speaker && speaker.userId !== selfIdRef.current) {
          return { ...s, speaker, message: `${personName(speaker) || 'Someone'} is speaking…` };
        }
        return { ...s, speaker: null, message: 'Ready to transmit.' };
      });
    });
    socket.on('room:participants', (payload) => {
      if (!active) return;
      const people = payload?.participants || payload?.users || payload?.members;
      if (Array.isArray(people)) people.forEach((person) => rememberPerson(namesRef.current, person));
      rememberPerson(namesRef.current, payload?.speaker);
      const onlineCount = onlineCountFrom(payload);
      setState((s) => ({
        ...s,
        speaker: payload?.speaker !== undefined ? payload.speaker : s.speaker,
        onlineCount: onlineCount ?? s.onlineCount,
      }));
    });
    socket.on('webrtc:signal', ({ fromUserId, kind, data }) => {
      if (active) engine.handle(fromUserId, kind, data).catch(() => {});
    });
    socket.on('webrtc:stop', ({ fromUserId }) => {
      if (active) engine.closeInbound(fromUserId);
    });
    socket.on('ptt:add-listener', ({ userId }) => {
      if (active && transmittingRef.current) engine.offerTo(userId).catch(() => {});
    });
    socket.on('ptt:drop-listener', ({ userId }) => {
      if (active) engine.closeOutbound(userId);
    });
    socket.on('ptt:revoked', (payload) => {
      if (!active) return;
      engine.stopTransmitting();
      tokenRef.current = '';
      holdRef.current = false;
      transmittingRef.current = false;
      setState((s) => ({ ...s, transmitting: false, message: payload?.message || 'Transmission ended.' }));
    });
    socket.on('session:ended', () => {
      if (active) setState((s) => ({ ...s, link: 'error', message: 'Your session on the channel ended.' }));
    });

    }

    start();

    return () => {
      active = false;
      speakingIdRef.current = '';
      engine?.stopAll();
      socket?.disconnect();
      socketRef.current = null;
      engineRef.current = null;
    };
  }, [attempt]);

  // Retry signing in and joining after a connection error.
  const reconnect = useCallback(() => {
    setState((s) => ({
      ...s,
      link: 'connecting',
      speaker: null,
      transmitting: false,
      message: 'Joining channel…',
    }));
    setAttempt((n) => n + 1);
  }, []);

  const press = useCallback(async () => {
    const socket = socketRef.current;
    const engine = engineRef.current;
    if (!socket || !roomIdRef.current || holdRef.current) return;
    // Browsers only play remote audio after a user gesture; pressing the button counts.
    engine.unlock();
    holdRef.current = true;
    setState((s) => ({ ...s, message: 'Requesting the channel…' }));

    let result;
    try {
      result = await socket.timeout(5000).emitWithAck('ptt:request', { roomId: roomIdRef.current });
    } catch {
      holdRef.current = false;
      setState((s) => ({ ...s, message: 'Could not reach the channel. Try again.' }));
      return;
    }
    if (!result?.ok) {
      holdRef.current = false;
      setState((s) => ({
        ...s,
        speaker: result?.speaker || s.speaker,
        message: result?.message || 'Transmission was denied.',
      }));
      return;
    }
    if (!holdRef.current) {
      // Released while the request was in flight.
      engine.stopTransmitting();
      await releaseToken(socket, roomIdRef.current, result.token);
      return;
    }

    tokenRef.current = result.token;
    try {
      await engine.startTransmitting(result.peers || []);
      if (!holdRef.current) {
        engine.stopTransmitting();
        await releaseToken(socket, roomIdRef.current, result.token);
        tokenRef.current = '';
        return;
      }
      transmittingRef.current = true;
      setState((s) => ({ ...s, transmitting: true, speaker: result.speaker || s.speaker, message: 'Transmitting…' }));
    } catch (error) {
      engine.stopTransmitting();
      await releaseToken(socket, roomIdRef.current, result.token);
      tokenRef.current = '';
      holdRef.current = false;
      setState((s) => ({ ...s, message: error.message || 'Could not start transmitting.' }));
    }
  }, []);

  const onHeard = useCallback((handler) => {
    heardHandlers.current.add(handler);
    return () => heardHandlers.current.delete(handler);
  }, []);

  const release = useCallback(async () => {
    if (!holdRef.current) return;
    holdRef.current = false;
    transmittingRef.current = false;
    const token = tokenRef.current;
    tokenRef.current = '';
    engineRef.current?.stopTransmitting();
    setState((s) => ({ ...s, transmitting: false, message: 'Ready to transmit.' }));
    await releaseToken(socketRef.current, roomIdRef.current, token);
  }, []);

  return { ...state, press, release, reconnect, onHeard };
}
