import { useEffect, useRef, useState } from 'react';

const VIDEO_API = import.meta.env.VITE_VIDEO_API_URL || '/api/video';
const STATIC_CANDIDATES = [
  '/assets/videos/sanket-ptt-product.mp4',
  '/assets/videos/sanket-ptt-product.webm',
  '/assets/videos/sanket-ptt-product.mov',
];
const ACCEPT = 'video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov';
const CAN_UPLOAD = import.meta.env.DEV;
const YOUTUBE_URL = 'https://www.youtube.com/@sanketptt';

async function findStaticVideo() {
  for (const url of STATIC_CANDIDATES) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      const type = res.headers.get('content-type') || '';
      if (res.ok && type.startsWith('video/')) return url;
    } catch {
      // Keep looking if a candidate is missing.
    }
  }
  return null;
}

export default function VideoPage() {
  const inputRef = useRef(null);
  const [videoUrl, setVideoUrl] = useState('');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadVideo = async () => {
    try {
      const res = await fetch(VIDEO_API);
      if (res.ok) {
        const data = await res.json();
        if (data?.url) {
          setVideoUrl(data.url);
          setStatus('ready');
          return;
        }
      }
    } catch {
      // Fall back to a video already placed in public assets.
    }
    const staticUrl = await findStaticVideo();
    setVideoUrl(staticUrl || '');
    setStatus(staticUrl ? 'ready' : 'empty');
  };

  useEffect(() => {
    loadVideo();
  }, []);

  const uploadFile = async (file) => {
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const body = new FormData();
      body.append('video', file);
      const res = await fetch(VIDEO_API, { method: 'POST', body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !data.url) {
        throw new Error(data.error || 'Unable to upload the video right now.');
      }
      setVideoUrl(data.url);
      setStatus('ready');
    } catch (err) {
      setError(err.message || 'Unable to upload the video right now.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    uploadFile(e.dataTransfer.files?.[0]);
  };

  return (
    <main className="product-page video-page">
      <section className="section">
        <div className="wrap">
          <div className="product-hero">
            <div className="eyebrow">PRODUCT VIDEO</div>
            <h1>See Sanket PTT in action</h1>
            <p>Watch the product video for Sanket PTT — real-time push-to-talk, live transcription, and secure team channels.</p>
          </div>

          <div className="video-stage">
            {status === 'loading' && <div className="video-empty">Loading video…</div>}
            {status !== 'loading' && videoUrl && (
              <video className="video-player" key={videoUrl} controls playsInline preload="metadata" src={videoUrl}>
                Your browser does not support video playback.
              </video>
            )}
            {status === 'empty' && (
              <div className="video-empty">
                <span className="video-empty-ico" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 6.8v10.4L18.2 12 8 6.8z" />
                  </svg>
                </span>
                <strong>{CAN_UPLOAD ? 'No product video yet' : 'Product video coming soon'}</strong>
                <span>
                  {CAN_UPLOAD
                    ? 'Upload an MP4, WebM, or MOV file to publish it on this page.'
                    : 'Watch Sanket PTT updates on our YouTube channel while the product video is being prepared.'}
                </span>
                {!CAN_UPLOAD && (
                  <a className="btn btn-primary" href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
                    Watch on YouTube
                  </a>
                )}
              </div>
            )}
          </div>

          {CAN_UPLOAD && (
            <div
              className={`video-upload${dragOver ? ' is-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
            >
              <div>
                <strong>{videoUrl ? 'Replace product video' : 'Upload product video'}</strong>
                <p>Drop a video here, or choose a file from your computer. MP4, WebM, or MOV up to 200 MB.</p>
                {error && <p className="video-upload-error">{error}</p>}
              </div>
              <div className="video-upload-actions">
                <input
                  ref={inputRef}
                  className="video-file-input"
                  type="file"
                  accept={ACCEPT}
                  onChange={(e) => uploadFile(e.target.files?.[0])}
                />
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={uploading}
                  onClick={() => inputRef.current?.click()}
                >
                  {uploading ? 'Uploading…' : videoUrl ? 'Choose new video' : 'Choose video'}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
