
import { useState } from "react";
import {
  analyzeFull,
  translateReport,
  getPermissionGuidance,
  createConsentDraft,
  createErasureDraft
} from "./services/extraApi";

export default function EnhancedFeatures() {
  const [appName, setAppName] = useState("");
  const [policy, setPolicy] = useState("");
  const [permissions, setPermissions] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [language, setLanguage] = useState("Kannada");
  const [translated, setTranslated] = useState("");

  const [permission, setPermission] = useState("Camera");
  const [guidance, setGuidance] = useState("");

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [draft, setDraft] = useState("");

  async function handleFullAnalysis() {
    if (!appName.trim() || !policy.trim() || !permissions.trim()) {
      setMessage("Please enter the app name, policy and permissions.");
      return;
    }

    setLoading(true);
    setMessage("Analyzing privacy policy...");
    setReport(null);
    setTranslated("");

    try {
      const permissionList = permissions
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

      const result = await analyzeFull(
        appName,
        permissionList,
        policy
      );

      setReport(result);
      setMessage("Privacy analysis completed successfully.");
    } catch (error) {
      setMessage("Analysis failed: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleTranslation() {
    if (!report?.report_text) {
      setMessage("Please complete the full analysis first.");
      return;
    }

    setMessage("Translating report...");

    try {
      const result = await translateReport(
        report.report_text,
        language
      );

      setTranslated(result.translated_report);
      setMessage("Translation completed.");
    } catch (error) {
      setMessage("Translation failed: " + error.message);
    }
  }

  async function handlePermissionGuidance() {
    setMessage("Getting permission guidance...");

    try {
      const result = await getPermissionGuidance(permission);
      setGuidance(result.guidance);
      setMessage("Guidance loaded.");
    } catch (error) {
      setMessage("Request failed: " + error.message);
    }
  }

  async function handleConsentDraft() {
    if (!appName.trim() || !userName.trim()) {
      setMessage("Enter the app name and your name.");
      return;
    }

    try {
      const result = await createConsentDraft(appName, userName);
      setDraft(result.draft);
      setMessage("Consent withdrawal draft created.");
    } catch (error) {
      setMessage("Request failed: " + error.message);
    }
  }

  async function handleErasureDraft() {
    if (!appName.trim() || !userName.trim() || !email.trim()) {
      setMessage("Enter the app name, your name and email.");
      return;
    }

    try {
      const result = await createErasureDraft(
        appName,
        userName,
        email
      );

      setDraft(result.draft);
      setMessage("Data erasure draft created.");
    } catch (error) {
      setMessage("Request failed: " + error.message);
    }
  }

  const sectionStyle = {
    background: "#ffffff",
    padding: "20px",
    marginTop: "20px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb"
  };

  const inputStyle = {
    width: "100%",
    padding: "11px",
    marginTop: "8px",
    marginBottom: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "7px",
    boxSizing: "border-box"
  };

  const buttonStyle = {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "11px 18px",
    borderRadius: "7px",
    cursor: "pointer",
    marginTop: "8px"
  };

  return (
    <div style={{
      maxWidth: "900px",
      margin: "30px auto",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      color: "#1f2937"
    }}>
      <h1>Suraksha Sakhi</h1>
      <p>Digital Consent & Privacy Risk Auditor</p>

      {message && (
        <p style={{ color: "#2563eb" }}>{message}</p>
      )}

      <section style={sectionStyle}>
        <h2>1. Full Privacy Analysis</h2>

        <label>Application Name</label>
        <input
          style={inputStyle}
          value={appName}
          onChange={e => setAppName(e.target.value)}
          placeholder="Example: Example App"
        />

        <label>Requested Permissions (comma separated)</label>
        <input
          style={inputStyle}
          value={permissions}
          onChange={e => setPermissions(e.target.value)}
          placeholder="Camera, Location, Contacts"
        />

        <label>Privacy Policy</label>
        <textarea
          style={{ ...inputStyle, minHeight: "150px" }}
          value={policy}
          onChange={e => setPolicy(e.target.value)}
          placeholder="Paste the privacy policy here..."
        />

        <button
          style={buttonStyle}
          onClick={handleFullAnalysis}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze Privacy"}
        </button>

        {report && (
          <div>
            <h3>Privacy Risk Assessment</h3>
            <p>Risk Score: {report.risk?.risk_score ?? report.report?.risk_score ?? "Not available"}/100</p>
            <p>Risk Level: {report.risk?.risk_level ?? report.report?.risk_level ?? "Not available"}</p>

            <h3>Privacy Report</h3>
            <pre style={{
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              background: "#f3f4f6",
              padding: "15px",
              borderRadius: "8px"
            }}>
              {report.report_text}
            </pre>

            <h3>Alternative Apps</h3>
            {Array.isArray(report.alternatives) && report.alternatives.length > 0 ? (
              report.alternatives.map((item, index) => (
                <div key={index}>
                  <strong>{item.name}</strong>
                  <p>Category: {item.category}</p>
                  <p>Privacy highlights: {item.privacy_highlights?.join(", ")}</p>
                </div>
              ))
            ) : (
              <p>No matching alternatives found in the demo dataset.</p>
            )}

            <h3>Translate Report</h3>
            <select
              style={inputStyle}
              value={language}
              onChange={e => setLanguage(e.target.value)}
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Kannada</option>
              <option>Telugu</option>
              <option>Tamil</option>
              <option>Malayalam</option>
            </select>

            <button style={buttonStyle} onClick={handleTranslation}>
              Translate Report
            </button>

            {translated && (
              <pre style={{
                whiteSpace: "pre-wrap",
                background: "#f3f4f6",
                padding: "15px",
                borderRadius: "8px"
              }}>
                {translated}
              </pre>
            )}
          </div>
        )}
      </section>

      <section style={sectionStyle}>
        <h2>2. Permission Revocation Guidance</h2>

        <select
          style={inputStyle}
          value={permission}
          onChange={e => setPermission(e.target.value)}
        >
          <option>Camera</option>
          <option>Microphone</option>
          <option>Location</option>
          <option>Contacts</option>
          <option>Storage</option>
        </select>

        <button style={buttonStyle} onClick={handlePermissionGuidance}>
          Get Guidance
        </button>

        {guidance && <p>{guidance}</p>}
      </section>

      <section style={sectionStyle}>
        <h2>3. DPDP Rights Assistance</h2>

        <label>Your Name</label>
        <input
          style={inputStyle}
          value={userName}
          onChange={e => setUserName(e.target.value)}
          placeholder="Enter your name"
        />

        <label>Registered Email</label>
        <input
          style={inputStyle}
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <button style={buttonStyle} onClick={handleConsentDraft}>
          Create Consent Withdrawal Draft
        </button>

        <button
          style={{ ...buttonStyle, marginLeft: "10px" }}
          onClick={handleErasureDraft}
        >
          Create Data Erasure Draft
        </button>

        {draft && (
          <pre style={{
            whiteSpace: "pre-wrap",
            background: "#f3f4f6",
            padding: "15px",
            borderRadius: "8px"
          }}>
            {draft}
          </pre>
        )}
      </section>

      <p style={{ fontSize: "13px", color: "#6b7280" }}>
        Privacy assessments are based on submitted policy text.
        Alternative-app information is illustrative. Request drafts
        require user review and are not sent automatically.
      </p>
    </div>
  );
}
