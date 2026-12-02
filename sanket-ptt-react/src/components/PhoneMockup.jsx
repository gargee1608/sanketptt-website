import { useEffect, useRef, useState } from 'react';
import TxCard from './TxCard.jsx';
import { RELAY_PUBLIC_CHANNEL_NAME } from '../config.js';

// Phone preview showing the channel feed. Only one transmission plays at a time.
export default function PhoneMockup({ items, onlineCount = null }) {
  const [activeKey, setActiveKey] = useState(null);
  const feedRef = useRef(null);

  // Jump back to the top when a new recording is added
  useEffect(() => {
    if (items[0] && items[0].isNew && feedRef.current) {
      feedRef.current.scrollTop = 0;
    }
  }, [items]);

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
              <span>{RELAY_PUBLIC_CHANNEL_NAME}</span>
              <span className="on3">
                <i></i>
                {onlineCount == null ? '…' : `${onlineCount} Online`}
              </span>
            </div>
            <div className="pills">
              <span className="on">{RELAY_PUBLIC_CHANNEL_NAME}</span>
              <span>Management</span>
              <span>Support</span>
            </div>
            <div className="ch-feed" id="channelFeed" ref={feedRef}>
              {items.map((item) => (
                <TxCard
                  key={item.key}
                  item={item}
                  isActive={activeKey === item.key}
                  onPlayToggle={() => toggle(item.key)}
                  onEnded={() => release(item.key)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
