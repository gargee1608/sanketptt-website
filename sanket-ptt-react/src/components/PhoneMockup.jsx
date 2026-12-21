import { useEffect, useRef, useState } from 'react';
import TxCard from './TxCard.jsx';
import { RELAY_PUBLIC_CHANNEL_LABEL } from '../config.js';

// Phone preview of the live channel. Only one transmission plays at a time.
export default function PhoneMockup({ items, onlineCount = null, liveName = '', onTranscribe }) {
  const [activeKey, setActiveKey] = useState(null);
  const feedRef = useRef(null);

  // Keep the newest card (and its transcript) in view when a new clip arrives
  const topKey = items[0]?.key;
  useEffect(() => {
    if (!topKey || !feedRef.current) return;
    feedRef.current.scrollTop = 0;
  }, [topKey]);

  const toggle = (key) => setActiveKey((k) => (k === key ? null : key));
  const release = (key) => setActiveKey((k) => (k === key ? null : k));

  return (
    <div className="phone-col">
      <div className="phone-wrap">
        <div className="phone" aria-label="Mobile app preview">
          <div className="phone-hd">
            <div className="logo">
              <img className="mark" src="/assets/sanket-logo.jpg" width="22" height="22" alt="" />
              Sanket <b>PTT</b>
            </div>
            <svg width="20" height="14" viewBox="0 0 22 16" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
              <path d="M1 2h20M1 8h20M1 14h20" />
            </svg>
          </div>
          <div className="phone-body">
            <div className="phone-ch">
              <span>{RELAY_PUBLIC_CHANNEL_LABEL}</span>
              <span className="on3">
                <i></i>
                {onlineCount == null ? '…' : `${onlineCount} Online`}
              </span>
            </div>
            <div className="pills">
              <span className="on">{RELAY_PUBLIC_CHANNEL_LABEL}</span>
              <span>Management</span>
              <span>Support</span>
            </div>
            <div className="ch-feed" id="channelFeed" ref={feedRef}>
              {liveName ? (
                <article className="tx-card is-live">
                  <div className="tx-head">
                    <div className="tx-ico" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
                        <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M6 6a8 8 0 0 0 0 12M18 6a8 8 0 0 1 0 12" />
                      </svg>
                    </div>
                    <div className="tx-who">
                      <span className="name">{liveName}</span>
                      <span className="meta">Speaking now</span>
                    </div>
                  </div>
                </article>
              ) : null}
              {!liveName && items.length === 0 ? (
                <p className="feed-empty">Transmissions appear here when someone speaks.</p>
              ) : null}
              {items.map((item) => (
                <TxCard
                  key={item.key}
                  item={item}
                  isActive={activeKey === item.key}
                  onPlayToggle={() => toggle(item.key)}
                  onEnded={() => release(item.key)}
                  onTranscribe={onTranscribe}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
