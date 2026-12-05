
const API_BASE = "http://127.0.0.1:8001";

async function sendRequest(endpoint, payload) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || data.error || "Request failed");
  }

  return data;
}

export function analyzeFull(appName, permissions, policyText) {
  return sendRequest("/analyze-full", {
    app_name: appName,
    permissions,
    policy_text: policyText
  });
}

export function translateReport(reportText, language) {
  return sendRequest("/translate", {
    report_text: reportText,
    language
  });
}

export function getPermissionGuidance(permission) {
  return sendRequest("/rights/permission-guidance", {
    permission
  });
}

export function createConsentDraft(appName, userName) {
  return sendRequest("/rights/consent-withdrawal", {
    app_name: appName,
    user_name: userName
  });
}

export function createErasureDraft(appName, userName, email) {
  return sendRequest("/rights/data-erasure", {
    app_name: appName,
    user_name: userName,
    email
  });
}
