import { useState, useEffect, useRef, useCallback } from "react";

/* ─── STYLES ─────────────────────────────────────────────── */
const css = `
  @import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3.19.0/dist/tabler-icons.min.css');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --purple:       #6B5EAB;
    --purple-light: #F0EEF9;
    --purple-mid:   #D4CEEE;
    --purple-dark:  #4A3D8C;
    --teal:         #2D8A6E;
    --teal-light:   #E8F4EF;
    --teal-mid:     #9DD4C0;
    --peach:        #C05E3A;
    --peach-light:  #FDF0EC;
    --sky:          #2A74A5;
    --sky-light:    #EAF3FB;
    --text-primary:   #1A1A1A;
    --text-secondary: #6B6B6B;
    --text-tertiary:  #A0A0A0;
    --bg-primary:   #FFFFFF;
    --bg-secondary: #F5F5F5;
    --border:       rgba(0,0,0,0.1);
    --radius-md: 8px;
    --radius-lg: 12px;
    --radius-xl: 16px;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --text-primary:   #F0F0F0;
      --text-secondary: #A0A0A0;
      --text-tertiary:  #666666;
      --bg-primary:     #1C1C1E;
      --bg-secondary:   #2C2C2E;
      --border:         rgba(255,255,255,0.1);
      --purple-light:   #2A2540;
      --teal-light:     #1A2E28;
      --peach-light:    #2E1E18;
      --sky-light:      #1A2836;
    }
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: #E5E5EA;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  .app-shell {
    width: 390px;
    min-height: 780px;
    background: var(--bg-primary);
    border-radius: var(--radius-xl);
    box-shadow: 0 20px 60px rgba(0,0,0,0.15);
    overflow: hidden;
    position: relative;
    display: flex;
    flex-direction: column;
  }

  .screen {
    display: flex;
    flex-direction: column;
    min-height: 780px;
  }

  /* STATUS BAR */
  .status-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px 6px;
    font-size: 12px;
    color: var(--text-secondary);
    background: var(--bg-primary);
  }
  .status-bar .icons { display: flex; gap: 4px; align-items: center; }
  .status-bar .icons i { font-size: 14px; }

  /* SCROLL AREA */
  .scroll-area {
    flex: 1;
    overflow-y: auto;
    padding: 0 20px 20px;
    scrollbar-width: none;
  }
  .scroll-area::-webkit-scrollbar { display: none; }

  /* NAV BAR */
  .nav-bar {
    display: flex;
    border-top: 0.5px solid var(--border);
    padding: 8px 0 16px;
    background: var(--bg-primary);
    position: sticky;
    bottom: 0;
    z-index: 10;
    margin-top: auto;
  }
  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    cursor: pointer;
    padding: 4px;
    border: none;
    background: none;
    font-size: 10px;
    color: var(--text-secondary);
    transition: color 0.2s;
  }
  .nav-item.active { color: var(--purple); }
  .nav-item i { font-size: 20px; }

  /* CARDS */
  .card {
    border-radius: var(--radius-lg);
    padding: 16px;
    margin-bottom: 12px;
    border: 0.5px solid var(--border);
  }
  .card-label {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 10px;
  }
  .card-purple { background: var(--purple-light); border-color: var(--purple-mid); }
  .card-muted  { background: var(--bg-secondary); }

  /* GREETING */
  .greeting-section { padding: 24px 20px 0; }
  .greeting-section h1 { font-size: 22px; font-weight: 500; color: var(--text-primary); line-height: 1.3; }
  .greeting-section p  { font-size: 14px; color: var(--text-secondary); margin-top: 4px; }

  .home-content { margin-top: 20px; }

  /* MOOD ROW */
  .mood-row { display: flex; gap: 8px; justify-content: space-between; margin-top: 8px; }
  .mood-hint { font-size: 13px; color: var(--purple); margin-bottom: 10px; }
  .mood-btn {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 4px;
    border-radius: 12px;
    cursor: pointer;
    border: 1.5px solid transparent;
    background: var(--bg-secondary);
    transition: all 0.15s;
    font-size: 18px;
  }
  .mood-btn span { font-size: 10px; color: var(--text-secondary); }
  .mood-btn.selected { border-color: var(--purple); background: var(--purple-light); }
  .mood-btn:hover { background: var(--purple-light); }

  /* ACTION BUTTONS */
  .action-btn {
    width: 100%;
    padding: 13px 16px;
    border-radius: var(--radius-lg);
    border: 0.5px solid var(--border);
    background: var(--bg-primary);
    font-size: 14px;
    font-weight: 500;
    color: var(--text-primary);
    cursor: pointer;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 10px;
    transition: background 0.15s;
    margin-bottom: 10px;
  }
  .action-btn:hover { background: var(--bg-secondary); }
  .action-btn > i:first-child { font-size: 18px; color: var(--purple); }
  .action-btn .chevron { margin-left: auto; font-size: 14px; color: var(--text-secondary); }
  .action-btn-text { display: flex; flex-direction: column; }
  .action-btn-sub { font-size: 12px; color: var(--text-secondary); font-weight: 400; margin-top: 1px; }

  /* WEEK TRACKER */
  .week-row { display: flex; gap: 6px; margin-top: 8px; }
  .day-dot { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .day-dot-circle {
    width: 28px; height: 28px; border-radius: 50%;
    background: var(--bg-secondary);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
  }
  .day-dot-circle.filled { background: var(--purple); }
  .day-dot-circle.today  { border: 1.5px dashed var(--purple-mid); }
  .day-dot-circle.future { opacity: 0.4; }
  .day-dot span { font-size: 9px; color: var(--text-secondary); }
  .streak-label { font-size: 12px; color: var(--purple); margin-top: 12px; }

  /* SUGGEST CARD */
  .suggest-card {
    border-radius: var(--radius-lg);
    padding: 14px 16px;
    background: var(--purple-light);
    border: 0.5px solid var(--purple-mid);
    display: flex; align-items: center; gap: 12px;
    cursor: pointer; margin-bottom: 12px;
    transition: opacity 0.15s;
  }
  .suggest-card:hover { opacity: 0.85; }
  .suggest-card > i { font-size: 22px; color: var(--purple); }
  .suggest-card-text p { font-size: 14px; font-weight: 500; color: var(--purple-dark); }
  .suggest-card-text span { font-size: 12px; color: var(--purple); }

  /* SCREEN HEADER */
  .screen-header { padding: 16px 20px 8px; display: flex; align-items: center; gap: 10px; }
  .screen-header h2 { font-size: 18px; font-weight: 500; color: var(--text-primary); }
  .screen-header .header-action { margin-left: auto; background: none; border: none; cursor: pointer; padding: 6px; }
  .screen-header .header-action i { font-size: 18px; color: var(--purple); }
  .back-btn {
    width: 32px; height: 32px; border-radius: 50%;
    background: var(--bg-secondary); border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
  }
  .back-btn i { font-size: 16px; color: var(--text-secondary); }

  /* PAGE TITLE */
  .page-title-section { padding: 20px 20px 12px; }
  .page-title-section h2 { font-size: 18px; font-weight: 500; color: var(--text-primary); }
  .page-title-section p  { font-size: 13px; color: var(--text-secondary); margin-top: 4px; }

  /* CHECK-IN */
  .mood-checkin-question { font-size: 20px; font-weight: 500; color: var(--text-primary); padding: 8px 20px 16px; line-height: 1.4; }
  .big-mood-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; padding: 0 20px; }
  .big-mood-btn {
    border-radius: var(--radius-lg);
    padding: 14px 8px;
    display: flex; flex-direction: column; align-items: center; gap: 6px;
    cursor: pointer; border: 1.5px solid var(--border);
    background: var(--bg-secondary); transition: all 0.15s;
  }
  .big-mood-btn .em { font-size: 28px; }
  .big-mood-btn span { font-size: 12px; color: var(--text-secondary); }
  .big-mood-btn.selected { border-color: var(--purple); background: var(--purple-light); }
  .big-mood-btn.selected span { color: var(--purple); }

  /* INTENSITY */
  .slider-section { padding: 20px 20px 0; }
  .slider-label { font-size: 13px; color: var(--text-secondary); margin-bottom: 8px; }
  .intensity-track { display: flex; gap: 6px; }
  .intensity-pip { flex: 1; height: 6px; border-radius: 3px; background: var(--bg-secondary); cursor: pointer; border: none; transition: background 0.15s; }
  .intensity-pip.filled { background: var(--purple); }
  .intensity-labels { display: flex; justify-content: space-between; margin-top: 5px; }
  .intensity-labels span { font-size: 11px; color: var(--text-secondary); }

  /* CAUSE CHIPS */
  .cause-section { padding: 16px 0 0; }
  .cause-section > p { font-size: 13px; color: var(--text-secondary); margin-bottom: 10px; }
  .cause-chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .cause-chip {
    padding: 7px 14px; border-radius: 20px; font-size: 13px;
    border: 0.5px solid var(--border); cursor: pointer;
    background: var(--bg-secondary); color: var(--text-secondary);
    transition: all 0.15s;
  }
  .cause-chip.selected { background: var(--purple-light); border-color: var(--purple); color: var(--purple); }

  /* NOTE TEXTAREA */
  .note-textarea {
    width: 100%; min-height: 80px;
    border: 0.5px solid var(--border); border-radius: var(--radius-lg);
    padding: 12px; font-size: 14px; resize: none;
    background: var(--bg-secondary); color: var(--text-primary);
    font-family: inherit; outline: none; margin-top: 16px;
  }
  .note-textarea::placeholder { color: var(--text-tertiary); }

  /* BOTTOM CTA */
  .bottom-cta { padding: 16px 20px; border-top: 0.5px solid var(--border); }
  .bottom-cta-slim { padding: 10px 20px 14px; }
  .primary-btn {
    width: 100%; padding: 14px; border-radius: var(--radius-lg);
    background: var(--purple); color: #fff; border: none;
    font-size: 15px; font-weight: 500; cursor: pointer;
    transition: opacity 0.15s;
  }
  .primary-btn:hover { opacity: 0.9; }

  /* JOURNAL */
  .prompt-area { padding: 0 20px 12px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .prompt-label { font-size: 12px; color: var(--text-secondary); margin-right: 2px; }
  .prompt-pill {
    display: inline-block; padding: 8px 14px; border-radius: 20px;
    background: var(--teal-light); border: 0.5px solid var(--teal-mid);
    font-size: 13px; color: var(--teal); cursor: pointer; transition: opacity 0.15s;
  }
  .prompt-pill:hover { opacity: 0.8; }
  .mood-tag-label { padding: 0 20px 8px; font-size: 13px; color: var(--text-secondary); }
  .mood-tag-row { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 20px 12px; }
  .mood-tag {
    padding: 5px 12px; border-radius: 20px; font-size: 12px;
    background: var(--bg-secondary); border: 0.5px solid var(--border);
    color: var(--text-secondary); cursor: pointer; transition: all 0.15s;
  }
  .mood-tag.selected { background: var(--teal-light); border-color: var(--teal-mid); color: var(--teal); }
  .divider { border-top: 0.5px solid var(--border); margin: 0 20px; }
  .journal-area { padding: 16px 0; flex: 1; }
  .journal-textarea {
    width: 100%; min-height: 200px; border: none; outline: none;
    resize: none; font-size: 15px; line-height: 1.7;
    color: var(--text-primary); background: transparent;
    font-family: inherit; padding: 0 20px;
  }
  .journal-textarea::placeholder { color: var(--text-tertiary); }
  .journal-footer { padding: 6px 20px; display: flex; align-items: center; gap: 8px; }
  .char-count { font-size: 12px; color: var(--text-secondary); }
  .journal-footer .spacer { flex: 1; }
  .lock-btn { background: none; border: none; cursor: pointer; padding: 4px; }
  .lock-btn i { font-size: 16px; color: var(--text-secondary); }

  /* TOOLKIT */
  .toolkit-section-label { margin-bottom: 10px; }
  .toolkit-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
  .toolkit-card {
    border-radius: var(--radius-lg); padding: 16px;
    border: 0.5px solid var(--border); cursor: pointer;
    transition: background 0.15s; background: var(--bg-primary);
  }
  .toolkit-card:hover { background: var(--bg-secondary); }
  .toolkit-card .tk-icon { font-size: 22px; margin-bottom: 8px; color: var(--purple); display: block; }
  .toolkit-card.teal  .tk-icon { color: var(--teal); }
  .toolkit-card.peach .tk-icon { color: var(--peach); }
  .toolkit-card.sky   .tk-icon { color: var(--sky); }
  .toolkit-card h3 { font-size: 13px; font-weight: 500; color: var(--text-primary); margin-bottom: 3px; }
  .toolkit-card p  { font-size: 11px; color: var(--text-secondary); line-height: 1.4; }
  .safety-strip {
    padding: 14px 16px; border-radius: var(--radius-lg);
    border: 0.5px solid #E6B8AA; background: var(--peach-light);
    font-size: 12px; color: #7A3E28; line-height: 1.5;
  }
  .safety-strip i { margin-right: 6px; color: var(--peach); font-size: 14px; }
  .safety-strip .helpline-link { color: var(--peach); font-weight: 500; cursor: pointer; }

  /* INSIGHTS */
  .insight-stat-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px; }
  .insight-stat { background: var(--bg-secondary); border-radius: var(--radius-lg); padding: 14px; border: 0.5px solid var(--border); }
  .insight-stat .stat-val { font-size: 24px; font-weight: 500; color: var(--text-primary); }
  .insight-stat .stat-lbl { font-size: 11px; color: var(--text-secondary); margin-top: 2px; }
  .chart-section { margin-bottom: 16px; }
  .chart-bars { display: flex; align-items: flex-end; gap: 6px; height: 80px; margin-bottom: 4px; }
  .chart-bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .chart-bar { width: 100%; border-radius: 4px 4px 0 0; background: var(--purple-mid); min-height: 4px; }
  .chart-bar.today  { background: var(--purple); }
  .chart-bar.future { opacity: 0.2; }
  .chart-bar-lbl { font-size: 9px; color: var(--text-secondary); }
  .insight-card { padding: 14px 16px; border-radius: var(--radius-lg); border: 0.5px solid var(--border); background: var(--teal-light); margin-bottom: 10px; }
  .insight-card p { font-size: 13px; color: #2D5A47; line-height: 1.5; }
  .insight-card i { color: var(--teal); font-size: 16px; margin-right: 6px; }
  .insight-card.purple { background: var(--purple-light); border-color: var(--purple-mid); }
  .insight-card.purple p { color: var(--purple-dark); }
  .insight-card.purple i { color: var(--purple); }
  .emotion-tags-card { padding: 14px 16px; border-radius: var(--radius-lg); border: 0.5px solid var(--border); margin-bottom: 10px; }
  .emotion-tags-card .label { font-size: 12px; color: var(--text-secondary); margin-bottom: 8px; }
  .emotion-tags { display: flex; gap: 6px; flex-wrap: wrap; }
  .emotion-tag { padding: 4px 10px; border-radius: 12px; font-size: 12px; }
  .emotion-tag.purple { background: var(--purple-light); color: var(--purple); }
  .emotion-tag.teal   { background: var(--teal-light);   color: var(--teal); }
  .emotion-tag.muted  { background: var(--bg-secondary);  color: var(--text-secondary); }

  /* BREATHING OVERLAY */
  .breathe-modal {
    display: none;
    position: absolute; inset: 0;
    background: var(--purple-light);
    border-radius: var(--radius-xl);
    flex-direction: column; align-items: center; justify-content: center;
    z-index: 20; padding: 40px 24px;
  }
  .breathe-modal.show { display: flex; }
  .breathe-instruction { font-size: 24px; font-weight: 500; color: var(--purple-dark); text-align: center; }
  .breathe-sub { font-size: 14px; color: var(--purple); text-align: center; margin-top: 6px; }
  .breathe-circle {
    width: 130px; height: 130px; border-radius: 50%;
    background: var(--purple-mid);
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; color: var(--purple); font-weight: 500;
    transition: transform 4s ease-in-out;
    margin: 24px 0;
  }
  .breathe-circle.inhale { transform: scale(1.5); }
  .breathe-circle.exhale { transform: scale(1); }
  .breathe-count { font-size: 13px; color: var(--purple); margin-top: 8px; }
  .close-breathe {
    margin-top: 40px; padding: 12px 40px;
    border-radius: var(--radius-lg); border: 1px solid var(--purple-mid);
    background: none; color: var(--purple); font-size: 14px; cursor: pointer;
  }

  /* TOAST */
  .toast {
    display: none;
    position: absolute; bottom: 90px; left: 20px; right: 20px;
    background: #2C2C2E; color: #fff;
    padding: 12px 16px; border-radius: var(--radius-lg);
    font-size: 13px; text-align: center; z-index: 30;
  }
  .toast.show { display: block; }
`;

/* ─── STATUS BAR ─────────────────────────────────────────── */
function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="icons">
        <i className="ti ti-wifi" />
        <i className="ti ti-battery" />
      </div>
    </div>
  );
}

/* ─── NAV BAR ────────────────────────────────────────────── */
const NAV = [
  { id: "home",     icon: "ti-home",       label: "Home" },
  { id: "checkin",  icon: "ti-mood-smile", label: "Check-in" },
  { id: "journal",  icon: "ti-pencil",     label: "Journal" },
  { id: "toolkit",  icon: "ti-heart",      label: "Toolkit" },
  { id: "insights", icon: "ti-chart-bar",  label: "Insights" },
];

function NavBar({ current, goTo }) {
  return (
    <nav className="nav-bar">
      {NAV.map(n => (
        <button key={n.id} className={`nav-item${current === n.id ? " active" : ""}`} onClick={() => goTo(n.id)}>
          <i className={`ti ${n.icon}`} />
          {n.label}
        </button>
      ))}
    </nav>
  );
}

/* ─── HOME SCREEN ────────────────────────────────────────── */
function HomeScreen({ goTo, openBreathe, showToast }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const moods = [
    { em: "😔", label: "Low" },
    { em: "😐", label: "Okay" },
    { em: "🙂", label: "Good" },
    { em: "😊", label: "Happy" },
    { em: "🤩", label: "Great" },
  ];
  const week = [
    { day: "Mon", em: "🙂", type: "filled" },
    { day: "Tue", em: "😊", type: "filled" },
    { day: "Wed", em: "😐", type: "filled" },
    { day: "Thu", em: "",   type: "today"  },
    { day: "Fri", em: "",   type: "future" },
    { day: "Sat", em: "",   type: "future" },
    { day: "Sun", em: "",   type: "future" },
  ];

  return (
    <div className="screen">
      <StatusBar />
      <div className="scroll-area">
        <div className="greeting-section">
          <h1>Good morning, Maya ☀️</h1>
          <p>Thursday, 19 June · How are you doing?</p>
        </div>

        <div className="home-content">
          {/* Mood quick-tap */}
          <div className="card card-purple">
            <div className="card-label">Today's mood</div>
            <p className="mood-hint">How are you feeling right now?</p>
            <div className="mood-row">
              {moods.map(m => (
                <button
                  key={m.label}
                  className={`mood-btn${selectedMood === m.label ? " selected" : ""}`}
                  onClick={() => { setSelectedMood(m.label); showToast(`Mood logged: ${m.em} ${m.label}`); }}
                >
                  <span>{m.em}</span>
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Journal shortcut */}
          <button className="action-btn" onClick={() => goTo("journal")}>
            <i className="ti ti-pencil" />
            <div className="action-btn-text">
              <span>Write what's on your mind</span>
              <span className="action-btn-sub">A private space for your thoughts</span>
            </div>
            <i className="ti ti-chevron-right chevron" />
          </button>

          {/* Breathing suggestion */}
          <div className="suggest-card" onClick={openBreathe}>
            <i className="ti ti-wind" />
            <div className="suggest-card-text">
              <p>Try a breathing exercise</p>
              <span>Calm in 2 minutes · Tap to begin</span>
            </div>
          </div>

          {/* Week tracker */}
          <div className="card card-muted">
            <div className="card-label">This week</div>
            <div className="week-row">
              {week.map(d => (
                <div className="day-dot" key={d.day}>
                  <div className={`day-dot-circle ${d.type}`}>{d.em}</div>
                  <span>{d.day}</span>
                </div>
              ))}
            </div>
            <p className="streak-label">3-day check-in streak · keep it up ✨</p>
          </div>

          {/* Insights shortcut */}
          <button className="action-btn" onClick={() => goTo("insights")}>
            <i className="ti ti-chart-line" />
            <div className="action-btn-text">
              <span>View your insights</span>
              <span className="action-btn-sub">Patterns from the past 7 days</span>
            </div>
            <i className="ti ti-chevron-right chevron" />
          </button>
        </div>
      </div>

      <NavBar current="home" goTo={goTo} />
    </div>
  );
}

/* ─── CHECK-IN SCREEN ────────────────────────────────────── */
function CheckInScreen({ goTo, showToast }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [intensity, setIntensity] = useState(3);
  const [chips, setChips] = useState([]);

  const moods = [
    { em: "😔", label: "Low" }, { em: "😟", label: "Anxious" },
    { em: "😤", label: "Frustrated" }, { em: "😐", label: "Neutral" },
    { em: "🙂", label: "Calm" }, { em: "😊", label: "Happy" },
  ];
  const causes = ["Work","Relationships","Sleep","Health","Finances","Just woke up","Not sure"];

  const toggleChip = (c) =>
    setChips(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);

  const save = () => { showToast("Check-in saved ✓"); setTimeout(() => goTo("home"), 1400); };

  return (
    <div className="screen">
      <StatusBar />
      <div className="screen-header">
        <button className="back-btn" onClick={() => goTo("home")}><i className="ti ti-arrow-left" /></button>
        <h2>Mood check-in</h2>
      </div>

      <div className="scroll-area">
        <p className="mood-checkin-question">How are you feeling right now?</p>
        <div className="big-mood-grid">
          {moods.map(m => (
            <button
              key={m.label}
              className={`big-mood-btn${selectedMood === m.label ? " selected" : ""}`}
              onClick={() => setSelectedMood(m.label)}
            >
              <span className="em">{m.em}</span>
              <span>{m.label}</span>
            </button>
          ))}
        </div>

        <div className="slider-section">
          <p className="slider-label">How intense does it feel?</p>
          <div className="intensity-track">
            {[1,2,3,4,5].map(n => (
              <button key={n} className={`intensity-pip${n <= intensity ? " filled" : ""}`} onClick={() => setIntensity(n)} />
            ))}
          </div>
          <div className="intensity-labels"><span>Barely noticeable</span><span>Very strong</span></div>
        </div>

        <div className="cause-section">
          <p>What brought this on? (optional)</p>
          <div className="cause-chips">
            {causes.map(c => (
              <button key={c} className={`cause-chip${chips.includes(c) ? " selected" : ""}`} onClick={() => toggleChip(c)}>{c}</button>
            ))}
          </div>
          <textarea className="note-textarea" placeholder="Add a short note... (optional)" />
        </div>
      </div>

      <div className="bottom-cta">
        <button className="primary-btn" onClick={save}>Save this check-in</button>
      </div>
      <NavBar current="checkin" goTo={goTo} />
    </div>
  );
}

/* ─── JOURNAL SCREEN ─────────────────────────────────────── */
function JournalScreen({ goTo, showToast }) {
  const [text, setText] = useState("");
  const [tags, setTags] = useState([]);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const moodTags = ["😊 Grateful","😤 Venting","💭 Reflective","😔 Heavy","🌱 Growing"];
  const prompts  = ["What felt heavy today?","What helped you feel calmer?","One thing I'm grateful for…"];

  const toggleTag = t => setTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
  const usePrompt = p => { setText(p + "\n\n"); };
  const save = () => showToast("Entry saved privately ✓");

  return (
    <div className="screen">
      <StatusBar />
      <div className="screen-header">
        <button className="back-btn" onClick={() => goTo("home")}><i className="ti ti-arrow-left" /></button>
        <h2>Journal</h2>
        <button className="header-action" onClick={save}><i className="ti ti-check" /></button>
      </div>

      <div className="prompt-area">
        <span className="prompt-label">Try a prompt:</span>
        {prompts.map(p => <button key={p} className="prompt-pill" onClick={() => usePrompt(p)}>{p}</button>)}
      </div>

      <p className="mood-tag-label">Tag today's mood</p>
      <div className="mood-tag-row">
        {moodTags.map(t => (
          <button key={t} className={`mood-tag${tags.includes(t) ? " selected" : ""}`} onClick={() => toggleTag(t)}>{t}</button>
        ))}
      </div>

      <div className="divider" />

      <div className="journal-area">
        <textarea
          className="journal-textarea"
          placeholder="Write whatever's on your mind. This is your space."
          value={text}
          onChange={e => setText(e.target.value)}
        />
      </div>

      <div className="journal-footer">
        <span className="char-count">{wordCount} {wordCount === 1 ? "word" : "words"}</span>
        <span className="spacer" />
        <button className="lock-btn"><i className="ti ti-lock" /></button>
      </div>

      <div className="bottom-cta bottom-cta-slim">
        <button className="primary-btn" onClick={save}>Save entry</button>
      </div>
      <NavBar current="journal" goTo={goTo} />
    </div>
  );
}

/* ─── TOOLKIT SCREEN ─────────────────────────────────────── */
function ToolkitScreen({ goTo, openBreathe, showToast }) {
  return (
    <div className="screen">
      <StatusBar />
      <div className="page-title-section">
        <h2>Your toolkit</h2>
        <p>Helpful exercises for moments you need support</p>
      </div>

      <div className="scroll-area" style={{ paddingTop: 0 }}>
        <p className="card-label toolkit-section-label">Breathe &amp; calm</p>
        <div className="toolkit-grid">
          <div className="toolkit-card" onClick={openBreathe}>
            <i className="ti ti-wind tk-icon" />
            <h3>4-7-8 breathing</h3>
            <p>Calm your nervous system in 2 minutes</p>
          </div>
          <div className="toolkit-card teal" onClick={() => showToast("Body scan coming soon...")}>
            <i className="ti ti-user-scan tk-icon" />
            <h3>Body scan</h3>
            <p>Ground yourself in the present moment</p>
          </div>
        </div>

        <p className="card-label toolkit-section-label">Reframe &amp; reflect</p>
        <div className="toolkit-grid">
          <div className="toolkit-card peach" onClick={() => showToast("Thought reframe coming soon...")}>
            <i className="ti ti-refresh tk-icon" />
            <h3>Reframe a thought</h3>
            <p>CBT-style exercise for difficult thinking</p>
          </div>
          <div className="toolkit-card sky" onClick={() => showToast("Affirmations coming soon...")}>
            <i className="ti ti-sun tk-icon" />
            <h3>Daily affirmation</h3>
            <p>A gentle reminder of your own strength</p>
          </div>
          <div className="toolkit-card" onClick={() => showToast("5-4-3-2-1 grounding coming soon...")}>
            <i className="ti ti-star tk-icon" />
            <h3>5-4-3-2-1 grounding</h3>
            <p>Anchor yourself when anxiety spikes</p>
          </div>
          <div className="toolkit-card teal" onClick={() => showToast("Sleep reset coming soon...")}>
            <i className="ti ti-moon tk-icon" />
            <h3>Sleep reset</h3>
            <p>A guided wind-down before bed</p>
          </div>
        </div>

        <div className="safety-strip">
          <i className="ti ti-heart" />
          Need immediate support?{" "}
          <span className="helpline-link" onClick={() => showToast("iCall: 9152987821 · Vandrevala: 1860-2662-345")}>
            View helplines →
          </span>
        </div>
      </div>

      <NavBar current="toolkit" goTo={goTo} />
    </div>
  );
}

/* ─── INSIGHTS SCREEN ────────────────────────────────────── */
function InsightsScreen({ goTo }) {
  const bars = [
    { day: "Mon", h: 52, cls: "" },
    { day: "Tue", h: 68, cls: "" },
    { day: "Wed", h: 36, cls: "" },
    { day: "Thu", h: 48, cls: "today" },
    { day: "Fri", h: 6,  cls: "future" },
    { day: "Sat", h: 6,  cls: "future" },
    { day: "Sun", h: 6,  cls: "future" },
  ];
  return (
    <div className="screen">
      <StatusBar />
      <div className="page-title-section">
        <h2>Your insights</h2>
        <p>June 13–19 · 3 check-ins this week</p>
      </div>

      <div className="scroll-area" style={{ paddingTop: 0 }}>
        <div className="insight-stat-row">
          {[
            { val: "3",    lbl: "Check-ins this week" },
            { val: "4",    lbl: "Journal entries" },
            { val: "🙂",  lbl: "Most common mood" },
            { val: "6:30p",lbl: "Hardest time of day" },
          ].map(s => (
            <div className="insight-stat" key={s.lbl}>
              <div className="stat-val">{s.val}</div>
              <div className="stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>

        <div className="chart-section">
          <div className="card-label" style={{ marginBottom: 10 }}>Mood this week</div>
          <div className="chart-bars">
            {bars.map(b => (
              <div className="chart-bar-col" key={b.day}>
                <div className={`chart-bar${b.cls ? " " + b.cls : ""}`} style={{ height: b.h }} />
                <div className="chart-bar-lbl">{b.day}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="insight-card">
          <p><i className="ti ti-bulb" />You felt calmer on days you wrote a journal entry. Writing seems to help you process.</p>
        </div>
        <div className="insight-card purple">
          <p><i className="ti ti-moon" />Evenings tend to feel harder than mornings for you this week.</p>
        </div>

        <div className="emotion-tags-card">
          <p className="label">Top emotions logged</p>
          <div className="emotion-tags">
            <span className="emotion-tag purple">Anxious · 4×</span>
            <span className="emotion-tag teal">Calm · 3×</span>
            <span className="emotion-tag muted">Hopeful · 2×</span>
          </div>
        </div>
      </div>

      <NavBar current="insights" goTo={goTo} />
    </div>
  );
}

/* ─── BREATHING OVERLAY ──────────────────────────────────── */
function BreatheModal({ show, onClose }) {
  const [instr, setInstr]   = useState("Get comfortable");
  const [sub, setSub]       = useState("Find a quiet spot and relax your shoulders");
  const [circleText, setCircleText] = useState("Breathe");
  const [phase, setPhase]   = useState(""); // inhale | exhale | ""
  const [count, setCount]   = useState("");
  const timers = useRef([]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const after = (fn, ms) => { const id = setTimeout(fn, ms); timers.current.push(id); };

  const runCycle = useCallback((cycleNum) => {
    setCount(`Round ${cycleNum + 1} of 3`);

    setInstr("Breathe in");
    setSub("Slowly through your nose — 4 counts");
    setCircleText("Inhale");
    setPhase("inhale");

    after(() => {
      setInstr("Hold");
      setSub("Hold gently — 7 counts");
      setCircleText("Hold");
      setPhase("");

      after(() => {
        setInstr("Breathe out");
        setSub("Slowly through your mouth — 8 counts");
        setCircleText("Exhale");
        setPhase("exhale");

        after(() => {
          if (cycleNum < 2) {
            runCycle(cycleNum + 1);
          } else {
            setInstr("Well done 🌿");
            setSub("Notice how you feel right now");
            setCount("");
          }
        }, 4000);
      }, 3000);
    }, 4000);
  }, []);

  useEffect(() => {
    if (show) {
      setInstr("Get comfortable");
      setSub("Find a quiet spot and relax your shoulders");
      setCircleText("Breathe");
      setPhase("");
      setCount("");
      after(() => runCycle(0), 800);
    } else {
      clear();
    }
    return clear;
  }, [show, runCycle]);

  return (
    <div className={`breathe-modal${show ? " show" : ""}`}>
      <p className="breathe-instruction">{instr}</p>
      <p className="breathe-sub">{sub}</p>
      <div className={`breathe-circle${phase ? " " + phase : ""}`}>{circleText}</div>
      <p className="breathe-count">{count}</p>
      <button className="close-breathe" onClick={onClose}>Done</button>
    </div>
  );
}

/* ─── TOAST ──────────────────────────────────────────────── */
function Toast({ msg, show }) {
  return <div className={`toast${show ? " show" : ""}`}>{msg}</div>;
}

/* ─── APP ────────────────────────────────────────────────── */
export default function App() {
  const [screen, setScreen] = useState("home");
  const [breatheOpen, setBreatheOpen] = useState(false);
  const [toast, setToast] = useState({ msg: "", show: false });
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ msg, show: true });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2800);
  };

  const screens = {
    home:     <HomeScreen     goTo={setScreen} openBreathe={() => setBreatheOpen(true)} showToast={showToast} />,
    checkin:  <CheckInScreen  goTo={setScreen} showToast={showToast} />,
    journal:  <JournalScreen  goTo={setScreen} showToast={showToast} />,
    toolkit:  <ToolkitScreen  goTo={setScreen} openBreathe={() => setBreatheOpen(true)} showToast={showToast} />,
    insights: <InsightsScreen goTo={setScreen} />,
  };

  return (
    <>
      <style>{css}</style>
      <div className="app-shell">
        {screens[screen]}
        <BreatheModal show={breatheOpen} onClose={() => setBreatheOpen(false)} />
        <Toast msg={toast.msg} show={toast.show} />
      </div>
    </>
  );
}
