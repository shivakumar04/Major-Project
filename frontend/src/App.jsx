import { useState } from "react";

const API_BASE = "http://localhost:5000";

const S = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:wght@700;800&family=DM+Mono:wght@400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --white: #ffffff;
  --off: #f8fafc;
  --border: #e2e8f0;
  --border2: #cbd5e1;
  --navy: #0f172a;
  --navy2: #1e293b;
  --blue: #2563eb;
  --blue2: #1d4ed8;
  --blue-light: #eff6ff;
  --muted: #64748b;
  --muted2: #94a3b8;
  --safe: #059669;
  --safe-bg: #f0fdf4;
  --safe-border: #bbf7d0;
  --danger: #dc2626;
  --danger-bg: #fef2f2;
  --danger-border: #fecaca;
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04);
  --shadow: 0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);
  --radius: 12px;
  --radius-sm: 8px;
}

html { scroll-behavior: smooth; }
body {
  font-family: 'DM Sans', sans-serif;
  background: var(--white);
  color: var(--navy);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.nav {
  position: sticky; top: 0; z-index: 100;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  padding: 0 2.5rem;
  height: 64px;
  display: flex; align-items: center; justify-content: space-between;
}
.nav-brand {
  display: flex; align-items: center; gap: 0.6rem;
  font-weight: 700; font-size: 1.05rem; color: var(--navy);
  cursor: pointer;
}
.nav-brand-icon {
  width: 32px; height: 32px; background: var(--navy);
  border-radius: 8px; display: flex; align-items: center;
  justify-content: center; color: white; font-size: 0.8rem;
  font-weight: 800; font-family: 'DM Mono', monospace; letter-spacing: -0.05em;
}
.nav-links { display: flex; align-items: center; gap: 0.5rem; }
.nav-link {
  padding: 0.45rem 0.9rem; border-radius: 6px;
  font-size: 0.875rem; font-weight: 500; color: var(--muted);
  cursor: pointer; border: none; background: none;
  transition: all 0.15s; font-family: 'DM Sans', sans-serif;
}
.nav-link:hover, .nav-link.active { color: var(--navy); background: var(--off); }
.nav-btn {
  padding: 0.5rem 1.1rem; background: var(--navy); color: white;
  border: none; border-radius: 8px; font-size: 0.875rem; font-weight: 600;
  cursor: pointer; transition: all 0.15s; font-family: 'DM Sans', sans-serif;
}
.nav-btn:hover { background: var(--navy2); transform: translateY(-1px); box-shadow: var(--shadow); }

.hero {
  padding: 6rem 2rem 5rem;
  max-width: 860px; margin: 0 auto;
  text-align: center;
}
.hero-tag {
  display: inline-flex; align-items: center; gap: 0.5rem;
  background: var(--blue-light); color: var(--blue);
  border: 1px solid #bfdbfe;
  padding: 0.35rem 1rem; border-radius: 100px;
  font-size: 0.8rem; font-weight: 600;
  margin-bottom: 2rem;
  animation: fadeUp 0.5s ease both;
}
.hero-dot { width: 6px; height: 6px; background: var(--blue); border-radius: 50%; display:inline-block; }
.hero-h1 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.4rem, 6vw, 4.2rem);
  font-weight: 800; line-height: 1.1;
  letter-spacing: -0.02em; color: var(--navy);
  margin-bottom: 1.5rem;
  animation: fadeUp 0.5s ease 0.1s both;
}
.hero-h1 em { font-style: normal; color: var(--blue); }
.hero-p {
  font-size: 1.1rem; color: var(--muted); max-width: 520px;
  margin: 0 auto 2.5rem; line-height: 1.75;
  animation: fadeUp 0.5s ease 0.2s both;
}
.hero-actions {
  display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;
  animation: fadeUp 0.5s ease 0.3s both;
}
.btn-primary {
  padding: 0.75rem 1.75rem; background: var(--blue); color: white;
  border: none; border-radius: 8px; font-size: 0.95rem; font-weight: 600;
  cursor: pointer; transition: all 0.15s; font-family: 'DM Sans', sans-serif;
  box-shadow: 0 2px 8px rgba(37,99,235,0.3);
}
.btn-primary:hover { background: var(--blue2); transform: translateY(-1px); box-shadow: 0 4px 16px rgba(37,99,235,0.4); }
.btn-outline {
  padding: 0.75rem 1.75rem; background: white; color: var(--navy);
  border: 1.5px solid var(--border2); border-radius: 8px;
  font-size: 0.95rem; font-weight: 600; cursor: pointer;
  transition: all 0.15s; font-family: 'DM Sans', sans-serif;
}
.btn-outline:hover { border-color: var(--navy); transform: translateY(-1px); }

.stats-strip {
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: var(--off); padding: 2rem;
}
.stats-inner {
  max-width: 860px; margin: 0 auto;
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem;
}
@media (max-width: 640px) { .stats-inner { grid-template-columns: repeat(2,1fr); } }
.stat-item { text-align: center; padding: 0.5rem; }
.stat-num {
  font-family: 'Playfair Display', serif;
  font-size: 1.9rem; font-weight: 800; color: var(--navy); line-height: 1;
}
.stat-lbl { font-size: 0.78rem; color: var(--muted); margin-top: 0.3rem; font-weight: 500; }

.section { max-width: 960px; margin: 0 auto; padding: 5rem 2rem; }
.section-eyebrow {
  font-size: 0.75rem; font-weight: 700; color: var(--blue);
  text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.6rem;
}
.section-h2 {
  font-family: 'Playfair Display', serif;
  font-size: clamp(1.7rem, 4vw, 2.4rem);
  font-weight: 800; color: var(--navy);
  letter-spacing: -0.02em; margin-bottom: 0.75rem;
}
.section-sub { color: var(--muted); font-size: 1rem; line-height: 1.7; max-width: 500px; margin-bottom: 3rem; }

.card {
  background: white; border: 1px solid var(--border);
  border-radius: var(--radius); padding: 1.75rem;
  box-shadow: var(--shadow-sm); transition: box-shadow 0.2s;
}

.pipeline-grid {
  display: grid; grid-template-columns: repeat(3,1fr); gap: 1.25rem; margin-bottom: 2.5rem;
}
@media (max-width: 640px) { .pipeline-grid { grid-template-columns: 1fr; } }
.pipe-card {
  background: white; border: 1px solid var(--border);
  border-radius: var(--radius); padding: 1.5rem;
  transition: all 0.2s;
}
.pipe-card:hover { border-color: #93c5fd; box-shadow: 0 4px 20px rgba(37,99,235,0.07); transform: translateY(-2px); }
.pipe-num {
  font-family: 'DM Mono', monospace; font-size: 0.68rem;
  font-weight: 500; color: var(--muted2); margin-bottom: 1rem;
  display: flex; align-items: center; gap: 0.5rem;
}
.pipe-num::after { content:''; flex:1; height:1px; background:var(--border); }
.pipe-icon {
  width: 42px; height: 42px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.2rem; margin-bottom: 0.9rem;
}
.pipe-title { font-weight: 700; font-size: 0.95rem; margin-bottom: 0.2rem; color: var(--navy); }
.pipe-model { font-family: 'DM Mono', monospace; font-size: 0.7rem; color: var(--blue); margin-bottom: 0.5rem; }
.pipe-desc { font-size: 0.83rem; color: var(--muted); line-height: 1.6; }
.pipe-acc {
  margin-top: 0.9rem; display: inline-block;
  font-family: 'DM Mono', monospace; font-size: 0.7rem;
  background: var(--off); border: 1px solid var(--border);
  padding: 0.2rem 0.55rem; border-radius: 100px; color: var(--muted);
}

.fusion-box {
  background: var(--off); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 1.5rem 2rem;
  display: flex; align-items: center; gap: 2rem; flex-wrap: wrap;
}

.demo-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start;
}
@media (max-width: 700px) { .demo-grid { grid-template-columns: 1fr; } }

.input-label {
  display: block; font-size: 0.8rem; font-weight: 600;
  color: var(--navy2); margin-bottom: 0.3rem;
}
.input-hint { font-size: 0.75rem; color: var(--muted2); margin-bottom: 0.45rem; }
.input-field {
  width: 100%; padding: 0.65rem 0.9rem;
  background: white; border: 1.5px solid var(--border);
  border-radius: 8px; font-size: 0.88rem; color: var(--navy);
  font-family: 'DM Sans', sans-serif; outline: none;
  transition: border-color 0.15s, box-shadow 0.15s; resize: none;
}
.input-field:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(37,99,235,0.08); }
.input-field::placeholder { color: var(--muted2); }
.input-group { margin-bottom: 1rem; }

.analyze-btn {
  width: 100%; padding: 0.8rem;
  background: var(--navy); color: white;
  border: none; border-radius: 8px; font-size: 0.92rem; font-weight: 600;
  cursor: pointer; transition: all 0.15s; font-family: 'DM Sans', sans-serif;
  display: flex; align-items: center; justify-content: center; gap: 0.5rem;
  margin-top: 0.25rem;
}
.analyze-btn:hover:not(:disabled) { background: var(--navy2); transform: translateY(-1px); box-shadow: var(--shadow); }
.analyze-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

.example-pills { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.25rem; font-size: 0.82rem; color: var(--muted); }
.pill {
  padding: 0.28rem 0.7rem; border-radius: 100px;
  font-size: 0.75rem; font-weight: 600; cursor: pointer;
  border: 1.5px solid; transition: all 0.15s; font-family: 'DM Sans', sans-serif; background: white;
}
.pill-danger { color: var(--danger); border-color: var(--danger-border); }
.pill-danger:hover { background: var(--danger-bg); }
.pill-safe { color: var(--safe); border-color: var(--safe-border); }
.pill-safe:hover { background: var(--safe-bg); }

.verdict {
  border-radius: var(--radius-sm); padding: 1.4rem;
  text-align: center; margin-bottom: 1.25rem;
  border: 1.5px solid; transition: all 0.3s;
}
.verdict-idle { border-color: var(--border); background: var(--off); }
.verdict-phish { border-color: var(--danger-border); background: var(--danger-bg); }
.verdict-safe { border-color: var(--safe-border); background: var(--safe-bg); }
.verdict-icon { font-size: 1.8rem; margin-bottom: 0.35rem; }
.verdict-label { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 800; margin-bottom: 0.2rem; }
.verdict-label-idle { color: var(--muted); }
.verdict-label-phish { color: var(--danger); }
.verdict-label-safe { color: var(--safe); }
.verdict-sub { font-size: 0.8rem; color: var(--muted); }

.stream { margin-bottom: 0.9rem; }
.stream-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem; }
.stream-name { font-size: 0.8rem; font-weight: 600; color: var(--navy2); display: flex; align-items: center; gap: 0.35rem; }
.stream-w { font-family: 'DM Mono', monospace; font-size: 0.65rem; color: var(--muted2); background: var(--off); border: 1px solid var(--border); padding: 0.1rem 0.35rem; border-radius: 4px; }
.stream-pct { font-family: 'DM Mono', monospace; font-size: 0.82rem; font-weight: 500; }
.bar-track { height: 4px; background: var(--off); border-radius:100px; overflow:hidden; border:1px solid var(--border); }
.bar-fill { height:100%; border-radius:100px; transition: width 0.7s cubic-bezier(0.4,0,0.2,1); }
.stream-verdict { font-size: 0.7rem; font-weight: 600; margin-top: 0.25rem; }

.metrics-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1rem; margin-bottom: 2.5rem; }
@media (max-width: 600px) { .metrics-grid { grid-template-columns: repeat(2,1fr); } }
.metric-card {
  background: white; border: 1px solid var(--border);
  border-radius: var(--radius-sm); padding: 1.25rem; text-align: center;
}
.metric-val { font-family: 'Playfair Display', serif; font-size: 1.7rem; font-weight: 800; color: var(--navy); line-height: 1; }
.metric-lbl { font-size: 0.73rem; color: var(--muted); margin-top: 0.25rem; font-weight: 500; }
.metric-model { font-family: 'DM Mono', monospace; font-size: 0.66rem; color: var(--muted2); margin-top: 0.2rem; }

.tbl { width:100%; border-collapse:collapse; font-size:0.84rem; }
.tbl th {
  text-align:left; padding: 0.65rem 1rem;
  font-size: 0.72rem; font-weight: 600; color: var(--muted);
  border-bottom: 2px solid var(--border); text-transform: uppercase; letter-spacing: 0.05em;
}
.tbl td { padding: 0.7rem 1rem; border-bottom: 1px solid var(--border); }
.tbl tr:last-child td { border-bottom: none; }
.tbl tr.hi td { background: var(--blue-light); }
.tbl tr.hi td:first-child { color: var(--blue); font-weight: 700; }

.team-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 1rem; }
@media (max-width: 540px) { .team-grid { grid-template-columns: 1fr; } }
.team-card { border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 1.25rem; }
.team-av {
  width: 34px; height: 34px; border-radius: 50%;
  background: var(--navy); color: white;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 0.85rem; margin-bottom: 0.7rem;
}
.team-name { font-weight: 600; font-size: 0.92rem; color: var(--navy); }
.team-role { font-size: 0.76rem; color: var(--muted); margin-top: 0.1rem; }
.team-email { font-family: 'DM Mono', monospace; font-size: 0.68rem; color: var(--blue); margin-top: 0.4rem; }

.stack-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.25rem; }
.tag { padding: 0.28rem 0.65rem; border: 1px solid var(--border); border-radius: 6px; font-family: 'DM Mono', monospace; font-size: 0.7rem; color: var(--muted); background: var(--off); }

.footer { border-top: 1px solid var(--border); padding: 1.75rem 2rem; text-align: center; font-size: 0.78rem; color: var(--muted2); }
.error-box { background: var(--danger-bg); border: 1px solid var(--danger-border); border-radius: 8px; padding: 0.7rem 1rem; font-size: 0.82rem; color: var(--danger); margin-bottom: 0.75rem; }

.spinner { width:15px; height:15px; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius:50%; animation: spin 0.65s linear infinite; }

@keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
@keyframes spin { to { transform:rotate(360deg); } }
`;

function StreamResult({ icon, name, weight, score, loaded }) {
  const pct = loaded ? Math.round(score * 100) : null;
  const isPhish = pct !== null && pct > 50;
  const col = !loaded ? "#94a3b8" : isPhish ? "#dc2626" : "#059669";
  const bar = !loaded ? "#e2e8f0" : isPhish ? "linear-gradient(90deg,#fca5a5,#dc2626)" : "linear-gradient(90deg,#6ee7b7,#059669)";
  return (
    <div className="stream">
      <div className="stream-head">
        <span className="stream-name">
          {icon} {name} <span className="stream-w">w={weight}</span>
        </span>
        <span className="stream-pct" style={{ color: col }}>{pct !== null ? `${pct}%` : "—"}</span>
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: pct !== null ? `${pct}%` : "50%", background: bar, opacity: loaded ? 1 : 0.3 }} />
      </div>
      <div className="stream-verdict" style={{ color: col }}>
        {!loaded ? "Not provided" : isPhish ? "⚠ Likely phishing" : "✓ Looks safe"}
      </div>
    </div>
  );
}

function VerdictBox({ result }) {
  if (!result) return (
    <div className="verdict verdict-idle">
      <div className="verdict-icon">🔍</div>
      <div className="verdict-label verdict-label-idle">Awaiting analysis</div>
      <div className="verdict-sub">Enter a message or URL above</div>
    </div>
  );
  const isPhish = result.final_label === "PHISHING";
  return (
    <div className={`verdict ${isPhish ? "verdict-phish" : "verdict-safe"}`}>
      <div className="verdict-icon">{isPhish ? "⚠️" : "✅"}</div>
      <div className={`verdict-label verdict-label-${isPhish ? "phish" : "safe"}`}>
        {isPhish ? "Phishing Detected" : "Looks Safe"}
      </div>
      <div className="verdict-sub">
        {Math.round(result.final_score * 100)}% phishing probability · Confidence: {result.confidence}
      </div>
    </div>
  );
}

function HomePage({ onNav }) {
  return (
    <>
      <div className="hero">
        <div className="hero-tag"><span className="hero-dot" /> AI-Powered Smishing Detection</div>
        <h1 className="hero-h1">Detect phishing attacks<br />with <em>three signals</em> at once</h1>
        <p className="hero-p">Tri-VectorNet analyzes SMS messages, embedded URLs, and webpage screenshots simultaneously — catching attacks that single-signal systems miss.</p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => onNav("demo")}>Try the demo →</button>
          <button className="btn-outline" onClick={() => onNav("how")}>How it works</button>
        </div>
      </div>

      <div className="stats-strip">
        <div className="stats-inner">
          {[["97.80%","System accuracy"],["99.19%","Text recall"],["100%","Zero missed phishing"],["3","Detection streams"]].map(([n,l]) => (
            <div key={l} className="stat-item"><div className="stat-num">{n}</div><div className="stat-lbl">{l}</div></div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section-eyebrow">How it works</div>
        <h2 className="section-h2">Three streams, one verdict</h2>
        <p className="section-sub">Each stream independently scores the input. A weighted fusion layer combines them into a final phishing probability.</p>
        <div className="pipeline-grid">
          {[
            { n:"01", icon:"🧠", bg:"#eff6ff", title:"Text Analysis", model:"RoBERTa", desc:"Fine-tuned transformer that understands semantic urgency in SMS messages, catching modern attack vocabulary that keyword filters miss.", acc:"99.19% recall" },
            { n:"02", icon:"🔗", bg:"#f0fdf4", title:"URL Analysis", model:"Random Forest", desc:"Classifies URLs using entropy-based structural features — dot density, hyphen patterns, and character randomness — without being fooled by URL length.", acc:"96.17% accuracy" },
            { n:"03", icon:"👁", bg:"#fff7ed", title:"Visual Analysis", model:"MobileNetV2", desc:"Renders the landing page and detects brand impersonation visually. Acts as a high-precision confirmer that validates the other two streams.", acc:"99.65% precision" },
          ].map(p => (
            <div key={p.n} className="pipe-card">
              <div className="pipe-num">{p.n}</div>
              <div className="pipe-icon" style={{background:p.bg}}>{p.icon}</div>
              <div className="pipe-title">{p.title}</div>
              <div className="pipe-model">{p.model}</div>
              <div className="pipe-desc">{p.desc}</div>
              <span className="pipe-acc">{p.acc}</span>
            </div>
          ))}
        </div>
        <div className="fusion-box">
          <div style={{flex:1,minWidth:200}}>
            <div style={{fontWeight:700,marginBottom:"0.3rem",fontSize:"0.95rem"}}>Weighted Soft Voting</div>
            <div style={{fontSize:"0.85rem",color:"var(--muted)",lineHeight:1.6}}>
              P<sub>final</sub> = 0.50 · P<sub>text</sub> + 0.20 · P<sub>url</sub> + 0.30 · P<sub>vision</sub>
            </div>
          </div>
          <div style={{display:"flex",gap:"1.5rem",flexWrap:"wrap"}}>
            {[["Text","0.50"],["URL","0.20"],["Vision","0.30"]].map(([k,w]) => (
              <div key={k} style={{textAlign:"center"}}>
                <div style={{fontFamily:"'DM Mono',monospace",fontSize:"1.2rem",fontWeight:700,color:"var(--navy)"}}>{w}</div>
                <div style={{fontSize:"0.72rem",color:"var(--muted)",marginTop:"0.1rem"}}>{k} weight</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function DemoPage() {
  const [message, setMessage] = useState("");
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const analyze = async () => {
    if (!message.trim() && !url.trim()) { setError("Please enter a message or URL."); return; }
    setError(""); setLoading(true); setResult(null);
    try {
      const res = await fetch(`${API_BASE}/predict/fusion`, { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({message, url}) });
      if (!res.ok) throw new Error();
      setResult(await res.json());
    } catch { setError("Cannot connect to backend. Make sure the Flask server is running on port 5000."); }
    finally { setLoading(false); }
  };

  const loadEx = (t) => {
    setResult(null); setError("");
    if (t === "p") { setMessage("URGENT: Your account has been locked. Verify immediately or lose access permanently."); setUrl("http://secure-banklogin.verify-account-now.com/confirm"); }
    else { setMessage("Hey, are you coming to the party tonight? Let me know! and also lets shop online at amazon");
setUrl("https://www.google.com"); }
  };

  const s = result?.streams ?? {};
  return (
    <div className="section">
      <div className="section-eyebrow">Live Demo</div>
      <h2 className="section-h2">Analyze a message</h2>
      <p className="section-sub">Paste an SMS and its URL. All three streams run in parallel and results are fused into a single verdict.</p>
      <div className="example-pills">
        <span>Try an example:</span>
        <button className="pill pill-danger" onClick={() => loadEx("p")}>⚠ Phishing</button>
        <button className="pill pill-safe" onClick={() => loadEx("s")}>✓ Safe</button>
      </div>
      <div className="demo-grid">
        <div className="card">
          <div style={{fontWeight:700,fontSize:"0.95rem",marginBottom:"1.1rem"}}>Input</div>
          <div className="input-group">
            <label className="input-label">SMS Message</label>
            <div className="input-hint">The text content of the suspicious message</div>
            <textarea className="input-field" rows={4} placeholder="Paste the SMS text here..." value={message} onChange={e=>setMessage(e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Embedded URL</label>
            <div className="input-hint">The link found in the message</div>
            <input className="input-field" type="text" placeholder="https://..." value={url} onChange={e=>setUrl(e.target.value)} />
          </div>
          {error && <div className="error-box">{error}</div>}
          <button className="analyze-btn" onClick={analyze} disabled={loading}>
            {loading ? <><div className="spinner"/>Analyzing...</> : "Analyze →"}
          </button>
          <div style={{marginTop:"0.9rem",fontSize:"0.72rem",color:"var(--muted2)",textAlign:"center",fontFamily:"'DM Mono',monospace"}}>
            RoBERTa · Random Forest · MobileNetV2
          </div>
        </div>
        <div className="card">
          <div style={{fontWeight:700,fontSize:"0.95rem",marginBottom:"1.1rem"}}>Results</div>
          <VerdictBox result={result} />
          <div className="input-label" style={{marginBottom:"0.7rem"}}>Stream breakdown</div>
          <StreamResult icon="🧠" name="Text" weight="0.50" score={s.text?.score} loaded={s.text?.loaded} />
          <StreamResult icon="🔗" name="URL" weight="0.20" score={s.url?.score} loaded={s.url?.loaded} />
          <StreamResult icon="👁" name="Vision" weight="0.30" score={s.vision?.score} loaded={s.vision?.loaded} />
          {result && (
            <div style={{borderTop:"1px solid var(--border)",paddingTop:"0.7rem",marginTop:"0.5rem",fontFamily:"'DM Mono',monospace",fontSize:"0.68rem",color:"var(--muted2)"}}>
              score: {result.final_score} · weights: {JSON.stringify(result.weights)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function HowPage() {
  return (
    <div className="section">
      <div className="section-eyebrow">Architecture</div>
      <h2 className="section-h2">Under the hood</h2>
      <p className="section-sub">Each modality captures a different aspect of a phishing attack. Combining them prevents attackers from evading detection by manipulating just one surface.</p>

      <div className="section-eyebrow" style={{marginBottom:"0.75rem"}}>Performance</div>
      <div className="metrics-grid">
        {[["97.80%","Fusion accuracy","All 3 streams"],["99.19%","Text recall","RoBERTa"],["96.17%","URL accuracy","Random Forest"],["90.79%","Vision accuracy","MobileNetV2"],["99.65%","Vision precision","MobileNetV2"],["1.000","Fusion recall","Zero missed"]].map(([v,l,m]) => (
          <div key={l} className="metric-card">
            <div className="metric-val">{v}</div>
            <div className="metric-lbl">{l}</div>
            <div className="metric-model">{m}</div>
          </div>
        ))}
      </div>

      <div className="section-eyebrow" style={{marginBottom:"0.75rem"}}>Ablation Study</div>
      <div className="card" style={{padding:0,overflow:"hidden",marginBottom:"2rem"}}>
        <table className="tbl">
          <thead><tr>{["Configuration","Accuracy","Precision","Recall","F1"].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {[
              ["Text only (RoBERTa)","97.73%","97.71%","100%","98.84%",false],
              ["Vision only (MobileNetV2)","90.86%","99.65%","90.91%","95.08%",false],
              ["URL only (Random Forest)","96.17%","96.15%","100%","96.57%",false],
              ["Fusion — Text + Vision","97.60%","97.80%","99.77%","98.78%",false],
              ["Fusion — Text + URL","96.88%","95.87%","100%","95.92%",false],
              ["Tri-VectorNet (proposed)","97.80%","97.79%","100%","98.88%",true],
            ].map(([c,a,p,r,f,hi])=>(
              <tr key={c} className={hi?"hi":""}>
                <td>{c}</td>
                <td style={{fontFamily:"'DM Mono',monospace"}}>{a}</td>
                <td style={{fontFamily:"'DM Mono',monospace"}}>{p}</td>
                <td style={{fontFamily:"'DM Mono',monospace",color:r==="100%"?"var(--safe)":"inherit"}}>{r}</td>
                <td style={{fontFamily:"'DM Mono',monospace"}}>{f}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-eyebrow" style={{marginBottom:"0.75rem"}}>External Validation</div>
      <div className="card" style={{padding:0,overflow:"hidden"}}>
        <table className="tbl">
          <thead><tr>{["Dataset","Source","Stream","Accuracy"].map(h=><th key={h}>{h}</th>)}</tr></thead>
          <tbody>
            {[["Mishra & Soni","Academic (2022)","Text","98.41%"],["WSPR-NCSU","Modern (2024)","Text","98.12%"],["PhiUSIIL","Elsevier (2024)","URL","91.00%"]].map(([d,s,m,a])=>(
              <tr key={d}>
                <td style={{fontWeight:600}}>{d}</td>
                <td style={{color:"var(--muted)"}}>{s}</td>
                <td>{m}</td>
                <td style={{fontFamily:"'DM Mono',monospace",color:"var(--safe)",fontWeight:600}}>{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="section">
      <div className="section-eyebrow">About</div>
      <h2 className="section-h2">The project</h2>
      <p className="section-sub">Developed as a final-year capstone at CMR Technical Campus, Hyderabad. Accepted for publication at ICADCS 2026.</p>

      <div style={{background:"var(--blue-light)",border:"1px solid #bfdbfe",borderRadius:"var(--radius)",padding:"1.25rem 1.5rem",marginBottom:"2.5rem"}}>
        <div style={{fontWeight:700,color:"var(--blue)",marginBottom:"0.3rem",fontSize:"0.82rem",textTransform:"uppercase",letterSpacing:"0.05em"}}>Published Paper</div>
        <div style={{fontSize:"0.88rem",color:"var(--navy2)",lineHeight:1.6}}>
          "Tri-VectorNet: A Multi-modal Framework for Correlating SMS Phishing with Visual and Structural Web Features" — ICADCS 2026
        </div>
      </div>

      <div className="section-eyebrow" style={{marginBottom:"0.75rem"}}>Team</div>
      <div className="team-grid" style={{marginBottom:"2.5rem"}}>
        {[["Gunda Shiva Kumar","2020shivakumarg@gmail.com"],["H. Dakshitha","hanumandladakshitha@gmail.com"],["Y. Ashok Kumar","yaragauiashokkumar@gmail.com"],["K. Sindhu","kolishalasindhu@gmail.com"]].map(([n,e])=>(
          <div key={n} className="team-card">
            <div className="team-av">{n[0]}</div>
            <div className="team-name">{n}</div>
            <div className="team-role">B.Tech CSE · CMR Technical Campus</div>
            <div className="team-email">{e}</div>
          </div>
        ))}
      </div>

      <div className="section-eyebrow" style={{marginBottom:"0.75rem"}}>Tech Stack</div>
      <div className="stack-tags">
        {["RoBERTa","Random Forest","MobileNetV2","PyTorch","HuggingFace Transformers","Flask","React","scikit-learn","NVIDIA L4 GPU","PhishTank","Tranco Top 1M"].map(t=>(
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  return (
    <>
      <style>{S}</style>
      <nav className="nav">
        <div className="nav-brand" onClick={() => setPage("home")}>
          <div className="nav-brand-icon">TV</div>
          Tri-VectorNet
        </div>
        <div className="nav-links">
          {[["how","How it works"],["demo","Demo"],["about","About"]].map(([id,lbl])=>(
            <button key={id} className={`nav-link${page===id?" active":""}`} onClick={()=>setPage(id)}>{lbl}</button>
          ))}
          <button className="nav-btn" onClick={()=>setPage("demo")}>Try demo</button>
        </div>
      </nav>
      <main>
        {page==="home" && <HomePage onNav={setPage}/>}
        {page==="demo" && <DemoPage/>}
        {page==="how"  && <HowPage/>}
        {page==="about"&& <AboutPage/>}
      </main>
      <footer className="footer">© 2025 Tri-VectorNet · CMR Technical Campus, Hyderabad</footer>
    </>
  );
}