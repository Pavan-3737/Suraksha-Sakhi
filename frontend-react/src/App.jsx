
import { useState } from "react";
import "./App.css";

const API = "http://127.0.0.1:8001";

const styles = `
* { box-sizing: border-box; }
body { margin: 0; font-family: Inter, 'Segoe UI', sans-serif; background: #f4f5fb; color: #18213b; }
button, input, textarea, select { font: inherit; }
.app-shell { display:flex; min-height:100vh; }
.sidebar { width:255px; background:#111a35; color:white; padding:27px 18px; display:flex; flex-direction:column; position:fixed; top:0; bottom:0; left:0; z-index:5; }
.brand { display:flex; align-items:center; gap:12px; padding:0 8px 30px; }
.brand-icon { background:linear-gradient(135deg,#8876ff,#5544d7); width:43px;height:43px;border-radius:13px;display:grid;place-items:center;font-size:23px; }
.brand h2 { font-size:17px; margin:0; letter-spacing:.5px; }
.brand small { color:#aab5d1; font-size:11px; }
.nav-label { color:#8290b1; font-size:10px; letter-spacing:1.5px; padding:14px 12px 9px; }
.nav-button { width:100%; display:flex; align-items:center; gap:12px; border:0; background:transparent; color:#b9c4dc; padding:13px 14px; border-radius:11px; cursor:pointer; text-align:left; margin:3px 0; font-size:13px; transition:.2s; }
.nav-button:hover,.nav-button.active { background:#29345a; color:white; }
.nav-button.active { box-shadow:inset 3px 0 #9887ff; }
.sidebar-bottom { margin-top:auto; border-top:1px solid #303b5c; padding:18px 10px 0; color:#aab5d1; font-size:12px; }
.main { margin-left:255px; width:calc(100% - 255px); padding:30px 38px 45px; max-width:1600px; }
.topbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:25px; gap:15px; }
.topbar h1 { font-size:25px; margin:0 0 6px; }
.topbar p { margin:0; color:#78819a; font-size:13px; }
.status { background:#e8f8ef; color:#198754; padding:8px 13px; border-radius:30px; font-size:11px; font-weight:700; }
.hero { background:linear-gradient(115deg,#18264b,#34346e 65%,#6855c9); border-radius:20px; padding:34px; color:white; display:flex; align-items:center; justify-content:space-between; gap:20px; margin-bottom:25px; overflow:hidden; }
.hero h2 { font-size:30px; margin:0 0 12px; line-height:1.2; }
.hero h2 span { color:#b8aaff; }
.hero p { color:#d6d9ee; max-width:540px; font-size:14px; line-height:1.7; }
.hero-icon { font-size:85px; opacity:.9; padding:15px 35px; }
.card { background:white; border:1px solid #e9eaf2; border-radius:16px; padding:24px; margin-bottom:20px; box-shadow:0 5px 22px rgba(34,43,82,.035); }
.card h2 { font-size:18px; margin:0 0 8px; }
.muted { color:#7d859b; font-size:13px; line-height:1.6; }
.section-title { font-size:20px; margin:0 0 17px; }
.tool-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
.tool-card { background:white; border:1px solid #e9eaf2; border-radius:15px; padding:22px; cursor:pointer; text-align:left; transition:.2s; color:#18213b; }
.tool-card:hover { transform:translateY(-3px); border-color:#9b8cff; box-shadow:0 9px 24px #34346e12; }
.tool-icon { width:43px;height:43px;border-radius:12px;display:grid;place-items:center;font-size:22px;margin-bottom:15px; }
.tool-card h3 { margin:0 0 7px; font-size:15px; }
.tool-card p { color:#7d859b; font-size:12px; margin:0; line-height:1.6; }
label { display:block; font-size:13px; font-weight:650; margin:18px 0 8px; }
.field { width:100%; padding:13px 14px; border:1px solid #dfe2ec; border-radius:10px; outline:none; background:#fcfcff; color:#18213b; font-size:13px; }
.field:focus { border-color:#7968eb; box-shadow:0 0 0 3px #7968eb18; }
textarea.field { resize:vertical; min-height:145px; }
.permission-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }
.permission-item { display:flex; align-items:center; gap:8px; border:1px solid #e7e8f0; padding:11px; border-radius:9px; font-size:12px; cursor:pointer; }
.permission-item input { accent-color:#6959dc; }
.primary { background:linear-gradient(110deg,#6655dc,#8b70f5); color:white; border:0; border-radius:10px; padding:13px 20px; font-weight:700; font-size:13px; cursor:pointer; margin-top:20px; }
.primary:disabled { opacity:.6; cursor:wait; }
.secondary { background:#f0efff; color:#5c4bc5; border:0; border-radius:9px; padding:11px 15px; cursor:pointer; font-weight:650; font-size:12px; }
.notice { background:#f2f0ff; border:1px solid #e2ddff; color:#5547a6; padding:13px; border-radius:10px; font-size:12px; margin-top:15px; white-space:pre-wrap; line-height:1.6; }
.error { background:#fff0f0; color:#b42332; border:1px solid #ffd5d5; }
.stat-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:15px; margin:20px 0; }
.stat { background:#f7f7fc; padding:18px; border-radius:12px; }
.stat strong { display:block; font-size:25px; margin-top:7px; }
.finding { border:1px solid #ececf3; padding:15px; border-radius:11px; margin:10px 0; }
.finding h4 { margin:0 0 7px; font-size:13px; }
.finding p { margin:4px 0; font-size:12px; color:#747d93; line-height:1.5; }
.result-text { white-space:pre-wrap; overflow-wrap:anywhere; line-height:1.7; font-size:12px; color:#505a70; }
.footer { color:#9299ab; font-size:11px; text-align:center; margin-top:30px; }
@media(max-width:800px) {
.sidebar { width:75px; padding:20px 8px; }
.brand { padding:0 7px 25px; }
.brand-text,.nav-label,.nav-text,.sidebar-bottom { display:none; }
.nav-button { justify-content:center; font-size:19px; padding:13px 5px; }
.main { margin-left:75px; width:calc(100% - 75px); padding:20px 15px; }
.hero { padding:24px; }
.hero-icon { display:none; }
.permission-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
}
@media(max-width:520px) {
.tool-grid,.stat-grid { grid-template-columns:1fr; }
.topbar h1 { font-size:20px; }
.hero h2 { font-size:24px; }
.card { padding:17px; }
}
`;

const pages = [
  { id:"home", icon:"⌂", name:"Dashboard" },
  { id:"analyzer", icon:"⌕", name:"Privacy Analyzer" },
  { id:"report", icon:"▤", name:"Privacy Report" },
  { id:"rights", icon:"⚖", name:"DPDP Rights" },
  { id:"language", icon:"文", name:"Language & Translation" }
];

function App() {
  const [page, setPage] = useState("home");
  const [appName, setAppName] = useState("");
  const [policy, setPolicy] = useState("");
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState(null);
  const [guidance, setGuidance] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [draft, setDraft] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const [translated, setTranslated] = useState("");
  const [busy, setBusy] = useState(false);

  const permissionList = ["Camera","Microphone","Location","Contacts","Storage","SMS"];

  function togglePermission(item) {
    setPermissions(old => old.includes(item)
      ? old.filter(x => x !== item)
      : [...old,item]);
  }

  async function post(endpoint, payload) {
    const response = await fetch(API + endpoint, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || data.error || "Request failed");
    return data;
  }

  async function analyze() {
    setError("");
    if (!appName.trim() || !policy.trim() || permissions.length === 0) {
      setError("Please enter the application name, privacy policy and select at least one permission.");
      return;
    }
    setLoading(true);
    try {
      const data = await post("/analyze-full", {
        app_name:appName,
        permissions,
        policy_text:policy
      });
      setReport(data);
      setPage("report");
    } catch(e) {
      setError("Analysis failed: " + e.message);
    } finally {
      setLoading(false);
    }
  }

  async function getGuidance(permission) {
    setBusy(true);
    setError("");
    try {
      const data = await post("/rights/permission-guidance",{permission});
      setGuidance(data.guidance);
    } catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function createDraft(type) {
    setBusy(true);
    setError("");
    setDraft("");
    try {
      let data;
      if (type === "consent") {
        data = await post("/rights/consent-withdrawal",{
          app_name:appName,user_name:userName
        });
      } else {
        data = await post("/rights/data-erasure",{
          app_name:appName,user_name:userName,email
        });
      }
      setDraft(data.draft);
    } catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function translate() {
    if (!report?.report_text) {
      setError("Please analyze an application first.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const data = await post("/translate",{
        report_text:report.report_text,
        language
      });
      setTranslated(data.translated_report);
    } catch(e) { setError(e.message); }
    finally { setBusy(false); }
  }

  const risk = report?.risk || report?.report || {};
  const findings = report?.report?.findings || risk?.findings || [];
  const alternatives = report?.alternatives || [];

  return (
    <>
      <style>{styles}</style>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">🛡️</div>
            <div className="brand-text">
              <h2>SURAKSHA SAKHI</h2>
              <small>Digital Privacy Companion</small>
            </div>
          </div>

          <div className="nav-label">MAIN MENU</div>
          {pages.map(item => (
            <button key={item.id}
              className={"nav-button " + (page === item.id ? "active" : "")}
              onClick={() => {setPage(item.id);setError("");}}>
              <span>{item.icon}</span>
              <span className="nav-text">{item.name}</span>
            </button>
          ))}

          <div className="sidebar-bottom">
            <strong>Team Vision Coders</strong>
            <p>GMIT HackDay 2026</p>
            <small>Privacy. Protection. Empowerment.</small>
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <div>
              <h1>
                {pages.find(x => x.id === page)?.name}
              </h1>
              <p>Your personal space for understanding digital privacy.</p>
            </div>
            <span className="status">● Prototype Active</span>
          </header>

          {error && <div className="notice error">{error}</div>}

          {page === "home" && (
            <>
              <section className="hero">
                <div>
                  <p style={{color:"#c7bdff",fontWeight:700,letterSpacing:1}}>WELCOME TO SURAKSHA SAKHI</p>
                  <h2>Your privacy,<br/><span>your control.</span></h2>
                  <p>Understand app permissions, discover privacy risks and make informed decisions about your personal data.</p>
                  <button className="primary" onClick={() => setPage("analyzer")}>Start Privacy Analysis →</button>
                </div>
                <div className="hero-icon">🛡️</div>
              </section>

              <h2 className="section-title">Explore your privacy tools</h2>
              <div className="tool-grid">
                {[
                  ["analyzer","🔍","Privacy Analyzer","Examine application permissions and privacy policies.","#eeeaff"],
                  ["report","📊","Privacy Report","Review risk scores, findings and recommendations.","#e9f3ff"],
                  ["rights","⚖️","DPDP Rights Assistance","Get guidance and prepare privacy request drafts.","#e5f8f1"],
                  ["language","🌐","Language & Translation","Read your privacy report in your preferred language.","#fff2e4"]
                ].map(item => (
                  <button className="tool-card" key={item[0]} onClick={() => setPage(item[0])}>
                    <div className="tool-icon" style={{background:item[4]}}>{item[1]}</div>
                    <h3>{item[2]}</h3>
                    <p>{item[3]}</p>
                  </button>
                ))}
              </div>

              <section className="card" style={{marginTop:20}}>
                <h2>Why privacy awareness matters</h2>
                <p className="muted">Applications may request access to personal information. Suraksha Sakhi helps users examine permissions and understand what privacy policies disclose.</p>
              </section>
            </>
          )}

          {page === "analyzer" && (
            <section className="card">
              <h2>🔍 Analyze an Application</h2>
              <p className="muted">Enter the application details to begin a policy-based privacy assessment.</p>

              <label>Application Name</label>
              <input className="field" value={appName} onChange={e => setAppName(e.target.value)} placeholder="Example: Social Media App"/>

              <label>Application Permissions</label>
              <p className="muted">Select the permissions requested by the application.</p>
              <div className="permission-grid">
                {permissionList.map(item => (
                  <label className="permission-item" key={item}>
                    <input type="checkbox" checked={permissions.includes(item)} onChange={() => togglePermission(item)}/>
                    {item}
                  </label>
                ))}
              </div>

              <label>Privacy Policy</label>
              <textarea className="field" value={policy} onChange={e => setPolicy(e.target.value)} placeholder="Paste the application's privacy policy here..."/>
              <button className="primary" disabled={loading} onClick={analyze}>
                {loading ? "Analyzing... Please wait" : "Analyze Privacy Policy →"}
              </button>
              <p className="muted">The assessment is based on the permissions and policy text you provide.</p>
            </section>
          )}

          {page === "report" && (
            <>
              {!report ? (
                <section className="card">
                  <h2>📊 Your Privacy Report</h2>
                  <p className="muted">No report has been generated yet. Analyze an application to view its privacy report here.</p>
                  <button className="primary" onClick={() => setPage("analyzer")}>Go to Privacy Analyzer →</button>
                </section>
              ) : (
                <>
                  <section className="card">
                    <h2>Privacy Assessment: {appName}</h2>
                    <p className="muted">Generated privacy assessment based on the supplied policy and permissions.</p>
                    <div className="stat-grid">
                      <div className="stat">
                        <span className="muted">Risk Score</span>
                        <strong>{risk.risk_score ?? "—"}<small style={{fontSize:13}}>/100</small></strong>
                      </div>
                      <div className="stat">
                        <span className="muted">Risk Level</span>
                        <strong style={{fontSize:19}}>{risk.risk_level || "—"}</strong>
                      </div>
                      <div className="stat">
                        <span className="muted">Total Findings</span>
                        <strong>{findings.length}</strong>
                      </div>
                    </div>
                    <p className="muted">This is an indicative, policy-based assessment and not a certification of application safety.</p>
                  </section>

                  <section className="card">
                    <h2>Assessment Findings</h2>
                    {findings.length ? findings.map((f,i) => (
                      <div className="finding" key={i}>
                        <h4>{i+1}. {f.item || "Privacy finding"}</h4>
                        <p>Category: {f.category || "—"} · Status: {f.status || "—"}</p>
                        <p>Severity: {f.severity || "—"}</p>
                        <p>{f.explanation || ""}</p>
                      </div>
                    )) : <p className="muted">No structured findings were returned.</p>}
                  </section>

                  <section className="card">
                    <h2>Alternative Applications</h2>
                    <p className="muted">Illustrative alternatives for users to explore. These are not guaranteed to be completely safe.</p>
                    {alternatives.length ? alternatives.map((a,i) => (
                      <div className="finding" key={i}>
                        <h4>{a.name || a.app_name || "Alternative application"}</h4>
                        <p>{a.description || a.privacy_highlights || ""}</p>
                      </div>
                    )) : <p className="muted">No alternatives were returned for this application.</p>}
                  </section>

                  <section className="card">
                    <h2>Complete Report</h2>
                    <pre className="result-text">{report.report_text || "Report text unavailable."}</pre>
                  </section>
                </>
              )}
            </>
          )}

          {page === "rights" && (
            <>
              <section className="card">
                <h2>⚖️ DPDP Rights Assistance</h2>
                <p className="muted">Explore permission guidance and prepare consent withdrawal or data erasure request drafts. Review drafts before sending them.</p>
                <label>Application Name</label>
                <input className="field" value={appName} onChange={e => setAppName(e.target.value)} placeholder="Enter application name"/>
                <label>Your Name</label>
                <input className="field" value={userName} onChange={e => setUserName(e.target.value)} placeholder="Enter your name"/>
                <label>Email Address (for erasure request)</label>
                <input className="field" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address"/>
                <div className="tool-grid" style={{marginTop:15}}>
                  <button className="tool-card" onClick={() => createDraft("consent")} disabled={busy}>
                    <div className="tool-icon" style={{background:"#eeeaff"}}>📝</div>
                    <h3>Consent Withdrawal</h3>
                    <p>Prepare a consent withdrawal request draft.</p>
                  </button>
                  <button className="tool-card" onClick={() => createDraft("erasure")} disabled={busy}>
                    <div className="tool-icon" style={{background:"#e5f8f1"}}>🗑️</div>
                    <h3>Data Erasure Request</h3>
                    <p>Prepare a personal data erasure request draft.</p>
                  </button>
                </div>
                {draft && <div className="notice"><strong>Request Draft — Review Before Sending</strong><br/><br/>{draft}</div>}
              </section>

              <section className="card">
                <h2>Permission Revocation Guidance</h2>
                <p className="muted">Choose a permission to view general Android settings guidance.</p>
                <div className="tool-grid">
                  {permissionList.map(p => (
                    <button key={p} className="secondary" onClick={() => getGuidance(p)} disabled={busy}>{p}</button>
                  ))}
                </div>
                {guidance && <div className="notice">{guidance}</div>}
                <p className="muted">This web prototype provides instructions. It does not directly change device permissions.</p>
              </section>
            </>
          )}

          {page === "language" && (
            <section className="card">
              <h2>🌐 Language & Translation</h2>
              <p className="muted">Translate your generated privacy report into your preferred language.</p>
              <label>Select Language</label>
              <select className="field" value={language} onChange={e => setLanguage(e.target.value)}>
                {["English","Hindi","Kannada","Telugu","Tamil","Malayalam"].map(l => <option key={l}>{l}</option>)}
              </select>
              <button className="primary" disabled={busy} onClick={translate}>
                {busy ? "Translating..." : "Translate Privacy Report →"}
              </button>
              {!report && <p className="notice">First analyze an application to generate a report. Then return here to translate it.</p>}
              {translated && <section className="card" style={{marginTop:20}}>
                <h2>Translated Report — {language}</h2>
                <pre className="result-text">{translated}</pre>
              </section>}
            </section>
          )}

          <footer className="footer">SURAKSHA SAKHI · Built by Team Vision Coders · GMIT HackDay 2026</footer>
        </main>
      </div>
    </>
  );
}

export default App;
