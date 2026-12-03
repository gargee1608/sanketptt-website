const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

export function microphoneMessage(error) {
  const name = error?.name || '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return 'Microphone permission denied. Allow microphone access and try again.';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'No microphone was detected.';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return 'The microphone is in use by another application.';
  }
  return 'Could not open the microphone.';
}

export async function listMicrophones() {
  if (!navigator.mediaDevices?.enumerateDevices) return [];
  const devices = await navigator.mediaDevices.enumerateDevices();
  return devices
    .filter((device) => device.kind === 'audioinput')
    .map((device, index) => ({
      deviceId: device.deviceId,
      label: device.label || `Microphone ${index + 1}`,
    }));
}

export class AudioEngine {
  constructor(sendSignal) {
    this.sendSignal = sendSignal;
    this.deviceId = '';
    this.localStream = null;
    this.outbound = new Map();
    this.inbound = new Map();
    this.generation = 0;
    this.onWarning = null;
    this.onClip = null;
    this.onLevel = null;
    this.meterStop = null;
    this.muted = false;
    this.monitor = false;
    this.monitorAudio = null;
    this.earlyIce = new Map();
    this.iceServers = ICE_SERVERS;
  }

  setIceServers(servers) {
    if (Array.isArray(servers) && servers.length > 0) this.iceServers = servers;
  }

  stashIce(userId, data) {
    const list = this.earlyIce.get(userId) || [];
    if (list.length < 32) list.push(data);
    this.earlyIce.set(userId, list);
  }

  setDevice(deviceId) {
    this.deviceId = deviceId || '';
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    for (const entry of this.inbound.values()) {
      if (entry.audio) entry.audio.muted = this.muted;
    }
  }

  setMonitor(enabled) {
    this.monitor = Boolean(enabled);
    if (this.monitor && this.localStream) this.startMonitor();
    else this.stopMonitor();
  }

  startMonitor() {
    if (!this.localStream) return;
    if (!this.monitorAudio) {
      this.monitorAudio = new Audio();
      this.monitorAudio.autoplay = true;
      this.monitorAudio.playsInline = true;
    }
    this.monitorAudio.srcObject = this.localStream;
    this.monitorAudio.play().catch(() => {});
  }

  stopMonitor() {
    if (this.monitorAudio) this.monitorAudio.srcObject = null;
  }

  async openMic() {
    this.closeMic();
    const audio = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    };
    if (this.deviceId) audio.deviceId = { exact: this.deviceId };
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({ audio, video: false });
      return { ok: true };
    } catch (error) {
      return { ok: false, message: microphoneMessage(error) };
    }
  }

  closeMic() {
    this.localStream?.getTracks().forEach((track) => track.stop());
    this.localStream = null;
  }

  startMeter() {
    this.stopMeter();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass || !this.localStream) return;
    const context = new AudioContextClass();
    const source = context.createMediaStreamSource(this.localStream);
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    let frame = 0;
    const tick = () => {
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (const value of data) {
        const sample = (value - 128) / 128;
        sum += sample * sample;
      }
      this.onLevel?.(Math.min(1, Math.sqrt(sum / data.length) * 4));
      frame = requestAnimationFrame(tick);
    };
    tick();
    this.meterStop = () => {
      cancelAnimationFrame(frame);
      source.disconnect();
      context.close().catch(() => {});
      this.onLevel?.(0);
    };
  }

  stopMeter() {
    this.meterStop?.();
    this.meterStop = null;
  }

  async startTransmitting(peers) {
    const opened = await this.openMic();
    if (!opened.ok) throw new Error(opened.message);
    this.startMeter();
    if (this.monitor) this.startMonitor();
    for (const peer of peers) {
      await this.offerTo(peer.userId);
    }
  }

  async offerTo(userId) {
    if (!this.localStream || this.outbound.has(userId)) return;
    const generation = this.generation;
    const entry = { pc: null, ice: [], closed: false };
    const pc = new RTCPeerConnection({ iceServers: this.iceServers });
    entry.pc = pc;
    this.outbound.set(userId, entry);
    this.localStream.getTracks().forEach((track) => pc.addTrack(track, this.localStream));
    pc.onicecandidate = (event) => {
      if (event.candidate && !entry.closed) this.sendSignal(userId, 'ice', event.candidate);
    };
    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed') this.onWarning?.('Audio connection failed. Release Push-to-Talk and try again.');
    };
    const offer = await pc.createOffer();
    if (generation !== this.generation || entry.closed) {
      this.closeEntry(this.outbound, userId);
      return;
    }
    await pc.setLocalDescription(offer);
    this.sendSignal(userId, 'offer', pc.localDescription);
  }

  async handle(fromUserId, kind, data) {
    if (kind === 'offer') {
      this.closeInbound(fromUserId);
      const queued = this.earlyIce.get(fromUserId) || [];
      this.earlyIce.delete(fromUserId);
      const entry = { pc: null, ice: queued, closed: false, audio: null, userId: fromUserId, recorder: null };
      const pc = new RTCPeerConnection({ iceServers: this.iceServers });
      entry.pc = pc;
      this.inbound.set(fromUserId, entry);
      pc.onicecandidate = (event) => {
        if (event.candidate && !entry.closed) this.sendSignal(fromUserId, 'ice', event.candidate);
      };
      pc.ontrack = (event) => {
        if (entry.closed) return;
        const stream = event.streams?.[0]?.getAudioTracks?.().length ? event.streams[0] : new MediaStream([event.track]);
        this.play(entry, stream);
      };
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed') this.onWarning?.('Audio connection failed.');
      };
      await pc.setRemoteDescription(new RTCSessionDescription(data));
      if (entry.closed) return;
      await this.flush(pc, entry);
      const answer = await pc.createAnswer();
      if (entry.closed) return;
      await pc.setLocalDescription(answer);
      this.sendSignal(fromUserId, 'answer', pc.localDescription);
      return;
    }
    if (kind === 'answer') {
      const entry = this.outbound.get(fromUserId);
      if (!entry?.pc) return;
      await entry.pc.setRemoteDescription(new RTCSessionDescription(data));
      await this.flush(entry.pc, entry);
      return;
    }
    if (kind === 'ice') {
      const entry = this.outbound.get(fromUserId) || this.inbound.get(fromUserId);
      if (!entry?.pc) {
        this.stashIce(fromUserId, data);
        return;
      }
      if (!entry.pc.remoteDescription) {
        entry.ice.push(data);
        return;
      }
      try {
        await entry.pc.addIceCandidate(new RTCIceCandidate(data));
      } catch {
        /* A late candidate can be ignored. */
      }
    }
  }

  async flush(pc, entry) {
    while (entry.ice.length && !entry.closed) {
      const candidate = entry.ice.shift();
      try {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      } catch {
        /* ignore */
      }
    }
  }

  /**
   * Remote WebRTC audio is played through a real <audio> element. Chrome delivers
   * silence when a remote stream is only routed into a Web Audio graph, so the
   * element is the output path.
   */
  play(entry, stream) {
    if (!entry.audio) {
      const audio = new Audio();
      audio.autoplay = true;
      audio.playsInline = true;
      entry.audio = audio;
    }
    entry.audio.muted = this.muted;
    entry.audio.volume = 1;
    entry.audio.srcObject = stream;
    entry.audio.play().catch(() => this.onWarning?.('autoplay'));
    this.capture(entry, stream);
  }

  // Keep a copy of the incoming transmission so the channel feed can play it back.
  capture(entry, stream) {
    if (typeof MediaRecorder === 'undefined') return;
    if (entry.recorder && entry.recorder.state !== 'inactive') return;
    const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
    const mime = types.find((type) => MediaRecorder.isTypeSupported(type)) || '';
    let recorder;
    try {
      recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    } catch {
      return;
    }
    const chunks = [];
    const started = Date.now();
    const userId = entry.userId;
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size) chunks.push(ev.data);
    };
    recorder.onstop = () => {
      const duration = Math.max(0.4, (Date.now() - started) / 1000);
      if (!chunks.length) return;
      const blob = new Blob(chunks, { type: recorder.mimeType || mime || 'audio/webm' });
      this.onClip?.(userId, blob, duration);
    };
    entry.recorder = recorder;
    try {
      recorder.start();
    } catch {
      entry.recorder = null;
    }
  }

  stopCapture(entry) {
    const recorder = entry?.recorder;
    if (!recorder || recorder.state === 'inactive') return;
    entry.recorder = null;
    try {
      recorder.stop();
    } catch {
      /* already stopped */
    }
  }

  unlock() {
    for (const entry of this.inbound.values()) {
      entry.audio?.play().catch(() => {});
    }
  }

  closeEntry(map, userId) {
    const entry = map.get(userId);
    if (!entry) return;
    entry.closed = true;
    this.stopCapture(entry);
    entry.pc?.close();
    if (entry.audio) entry.audio.srcObject = null;
    map.delete(userId);
  }

  closeInbound(userId) {
    if (userId) this.closeEntry(this.inbound, userId);
  }

  closeOutbound(userId) {
    if (userId) this.closeEntry(this.outbound, userId);
  }

  stopTransmitting() {
    this.generation += 1;
    this.stopMeter();
    this.stopMonitor();
    for (const userId of [...this.outbound.keys()]) this.closeEntry(this.outbound, userId);
    this.closeMic();
  }

  stopAll() {
    this.stopTransmitting();
    this.earlyIce.clear();
    for (const userId of [...this.inbound.keys()]) this.closeEntry(this.inbound, userId);
  }
}
