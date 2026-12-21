function MicIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0M12 17v3M9 20h6" strokeLinecap="round" />
    </svg>
  );
}

const RADIO_WAVE = [6, 11, 8, 15, 10, 18, 7, 14, 17, 9, 13, 8];
const DASH_WAVE = [7, 13, 9, 20, 12, 24, 8, 18, 22, 11, 16, 7, 19, 13, 21, 9, 15, 8, 17, 11, 14, 10];
const DASH_NAV = [
  { id: 'home', label: 'Dashboard', on: true },
  { id: 'wave', label: 'Channels' },
  { id: 'people', label: 'Contacts' },
  { id: 'gear', label: 'Settings' },
  { id: 'info', label: 'About' },
];
const DASH_TABS = [
  { id: 'doc', label: 'Transcript', on: true },
  { id: 'lang', label: 'Translation' },
  { id: 'clock', label: 'History' },
  { id: 'globe', label: 'Translation' },
];
const DASH_MSGS = [
  { who: 'Operator 01', time: '10:24 AM', text: 'All units, please confirm your status.', tone: 'g' },
  { who: 'Team Alpha', time: '10:24 AM', text: 'Copy. All systems are normal.', tone: 'b' },
  { who: 'Operator 01', time: '10:25 AM', text: 'Proceed to the next checkpoint.', tone: 'g' },
];
const DASH_TR = [
  { who: 'Operator 01', text: 'सभी इकाइयां, कृपया अपनी स्थिति की पुष्टि करें।' },
  { who: 'Team Alpha', text: 'ठीक है। सभी सिस्टम सामान्य हैं।' },
  { who: 'Operator 01', text: 'अगले जांच बिंदु पर आगे बढ़ें।' },
];

function DashIcon({ name, size = 11 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.1,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  if (name === 'home') {
    return (
      <svg {...common}>
        <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" />
      </svg>
    );
  }
  if (name === 'wave') {
    return (
      <svg {...common}>
        <path d="M8 9.5a5 5 0 0 0 0 5M16 9.5a5 5 0 0 1 0 5M5 7a9 9 0 0 0 0 10M19 7a9 9 0 0 1 0 10" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === 'people') {
    return (
      <svg {...common}>
        <circle cx="9" cy="8.2" r="2.6" />
        <circle cx="16" cy="9" r="2.1" />
        <path d="M4.2 18.4c.4-2.8 2.3-4.3 4.8-4.3s4.4 1.5 4.8 4.3" />
        <path d="M14.4 18.4c.3-1.8 1.4-3 3-3 1.3 0 2.3.8 2.7 2.2" />
      </svg>
    );
  }
  if (name === 'gear') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.2M12 18.3v2.2M4.9 7.1l1.6 1.5M17.5 15.4l1.6 1.5M3.5 12h2.2M18.3 12h2.2M4.9 16.9l1.6-1.5M17.5 8.6l1.6-1.5" />
      </svg>
    );
  }
  if (name === 'info') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.2" />
        <path d="M12 11.2V16M12 8.2h.01" />
      </svg>
    );
  }
  if (name === 'doc') {
    return (
      <svg {...common}>
        <path d="M7 4h7l4 4v12H7z" />
        <path d="M14 4v4h4M10 13h5M10 16.5h3.5" />
      </svg>
    );
  }
  if (name === 'lang') {
    return (
      <svg {...common}>
        <path d="M4 6h10M9 6c0 6-3 10-6 12" />
        <path d="M6.5 12c1.6 2.4 3.8 4.2 6.5 5.2" />
        <path d="m14 19 3.2-8h.4L21 19M15.2 16.4h4.6" />
      </svg>
    );
  }
  if (name === 'clock') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.2" />
        <path d="M12 7.6V12l3 2" />
      </svg>
    );
  }
  if (name === 'globe') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.2" />
        <path d="M3.8 12h16.4M12 3.8c2.4 2.6 3.6 5.4 3.6 8.2s-1.2 5.6-3.6 8.2c-2.4-2.6-3.6-5.4-3.6-8.2S9.6 6.4 12 3.8z" />
      </svg>
    );
  }
  if (name === 'spk') {
    return (
      <svg {...common}>
        <path d="M4.5 9.5h3l4.2-3.4v11.8L7.5 14.5h-3z" />
        <path d="M15.2 9.2a4.2 4.2 0 0 1 0 5.6M17.4 7.2a7 7 0 0 1 0 9.6" />
      </svg>
    );
  }
  if (name === 'user') {
    return (
      <svg {...common}>
        <circle cx="12" cy="8.4" r="3" />
        <path d="M5.4 19c.7-3.2 3-4.8 6.6-4.8s5.9 1.6 6.6 4.8" />
      </svg>
    );
  }
  return null;
}

export default function DeviceShowcase() {
  return (
    <div className="fp-stage" aria-hidden="true">
      <div className="fp-studio" />
      <div className="fp-orb" />
      <div className="fp-devices">
        <div className="fp-radio">
          <div className="fp-radio-ant">
            <i />
          </div>
          <div className="fp-radio-knob" />
          <i className="fp-radio-side" />
          <i className="fp-radio-side is-low" />
          <div className="fp-radio-body">
            <div className="fp-radio-top">
              <span className="fp-radio-led" />
            </div>
            <div className="fp-radio-screen">
              <span>CH 01</span>
              <b>SANKET</b>
              <div className="fp-radio-wave">
                {RADIO_WAVE.map((h, i) => (
                  <i key={i} style={{ height: `${h}px` }} />
                ))}
              </div>
            </div>
            <div className="fp-radio-grille">
              {Array.from({ length: 8 }).map((_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="fp-radio-ptt">PTT</div>
          </div>
        </div>

        <div className="fp-laptop">
          <div className="fp-laptop-lid">
            <div className="fp-laptop-cam" />
            <div className="fp-laptop-bezel">
              <div className="fp-dash">
                <div className="fp-dash-top">
                  <div className="fp-dash-brand">
                    <img src="/assets/sanket-logo.jpg" width="16" height="16" alt="" />
                    Sanket PTT
                  </div>
                  <div className="fp-dash-tools">
                    <span>
                      <i /> Connected
                    </span>
                    <em>
                      <DashIcon name="spk" size={10} />
                    </em>
                    <b>
                      <DashIcon name="user" size={10} />
                    </b>
                  </div>
                </div>
                <div className="fp-dash-body">
                  <aside className="fp-dash-nav">
                    {DASH_NAV.map((item) => (
                      <span key={item.label} className={item.on ? 'on' : undefined}>
                        <DashIcon name={item.id} size={10} />
                        {item.label}
                      </span>
                    ))}
                  </aside>
                  <div className="fp-dash-main">
                    <div className="fp-dash-rec">
                      <div className="fp-dash-mic">
                        <MicIcon size={13} />
                      </div>
                      <div>
                        <strong>Recording...</strong>
                        <small>00:01:24</small>
                      </div>
                      <div className="fp-dash-wave">
                        {DASH_WAVE.map((h, i) => (
                          <i key={i} style={{ height: `${h}px` }} />
                        ))}
                      </div>
                      <span className="fp-dash-pause">
                        <i />
                        <i />
                      </span>
                      <span className="fp-dash-stop">
                        <i />
                      </span>
                    </div>
                    <div className="fp-dash-tabs">
                      {DASH_TABS.map((tab) => (
                        <span key={tab.label + tab.id} className={tab.on ? 'on' : undefined}>
                          <DashIcon name={tab.id} size={9} />
                          {tab.label}
                        </span>
                      ))}
                    </div>
                    <div className="fp-dash-split">
                      <div className="fp-dash-feed">
                        {DASH_MSGS.map((msg) => (
                          <div className="fp-dash-msg" key={msg.time + msg.text}>
                            <i className={msg.tone}>{msg.who.slice(0, 1)}</i>
                            <div>
                              <strong>{msg.who}</strong>
                              <p>{msg.text}</p>
                            </div>
                            <time>{msg.time}</time>
                          </div>
                        ))}
                      </div>
                      <div className="fp-dash-tr">
                        <div className="fp-dash-lang">
                          English → Hindi
                          <i />
                        </div>
                        {DASH_TR.map((row) => (
                          <p key={row.who + row.text}>
                            <b>{row.who} :</b> {row.text}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="fp-glare" />
              </div>
            </div>
          </div>
          <div className="fp-laptop-hinge" />
          <div className="fp-laptop-deck">
            <div className="fp-laptop-keys">
              {Array.from({ length: 52 }).map((_, i) => (
                <i key={i} />
              ))}
            </div>
            <div className="fp-laptop-pad" />
          </div>
        </div>

        <div className="fp-phone">
          <i className="fp-phone-vol" />
          <i className="fp-phone-pwr" />
          <div className="fp-phone-island" />
          <div className="fp-phone-screen">
            <div className="fp-phone-bar">
              <span className="fp-phone-menu">
                <i />
                <i />
                <i />
              </span>
              <div className="fp-phone-hd">Sanket PTT</div>
              <span />
            </div>
            <div className="fp-ptt-btn is-sm">
              <MicIcon size={26} />
              <small>Push to Talk</small>
            </div>
            <div className="fp-phone-foot">
              <span>
                <i /> Connected
              </span>
              <b />
            </div>
            <div className="fp-glare" />
          </div>
        </div>
      </div>
      <div className="fp-reflect" />
    </div>
  );
}
