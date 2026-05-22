// ── STATE ──
const params = new URLSearchParams(window.location.search);
const APP_ID = (params.get("app") || "").toLowerCase().trim();
console.log(APP_ID, "APP_ID");

let tabType =
  (params.get("type") || "tc").toLowerCase() === "privacy" ? "privacy" : "tc";
let policyData = null;

// ── LOAD APP FILE ──
function loadAppScript(appId) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `apps/${appId}.js`;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function init() {
  if (!APP_ID) {
    showError("no_app");
    return;
  }

  try {
    await loadAppScript(APP_ID);
  } catch {
    showError("not_found");
    return;
  }

  if (!window.POLICY_DATA) {
    showError("not_found");
    return;
  }

  policyData = window.POLICY_DATA;
  applyBrand();
  renderTab(tabType);
  setActiveTab(tabType);
}

// ── BRAND ──
function applyBrand() {
  const color = policyData.color || "#6C63FF";
  document.documentElement.style.setProperty("--app-color", color);
  document.getElementById("appIcon").textContent = policyData.icon || "📄";
  document.getElementById("appIcon").style.background = color;
  document.getElementById("appName").textContent = policyData.name;
  document.getElementById("appTagline").textContent = policyData.tagline || "";
  document.title = `${policyData.name} — Legal`;
}

// ── TAB SWITCH ──
function switchTab(type) {
  tabType = type;
  setActiveTab(type);
  renderTab(type);
  const url = new URL(window.location);
  url.searchParams.set("type", type);
  history.replaceState(null, "", url);
}

function setActiveTab(type) {
  document.getElementById("tabTc").classList.toggle("active", type === "tc");
  document.getElementById("tabPp").classList.toggle("active", type === "privacy");
}

// ── RENDER ──
function renderTab(type) {
  const doc = policyData[type];
  if (!doc) {
    document.getElementById("mainContent").innerHTML =
      '<div class="error-state"><div class="emoji">📭</div><h2>Not available</h2><p>This document has not been added yet.</p></div>';
    return;
  }

  const docLabel = type === "tc" ? "Terms &amp; Conditions" : "Privacy Policy";
  const heading =
    type === "tc"
      ? `Terms &amp; <em>Conditions</em>`
      : `Privacy <em>Policy</em>`;

  const sectionsHtml = doc.sections
    .map(
      (s, i) => `
        <div class="section-item" style="animation-delay: ${i * 50}ms">
          <div class="section-num">${String(i + 1).padStart(2, "0")}</div>
          <div class="section-content">
            <h2>${s.title}</h2>
            <p>${s.body.replace(/\n/g, "<br>")}</p>
          </div>
        </div>
      `,
    )
    .join("");

  document.getElementById("mainContent").innerHTML = `
        <div class="hero">
          <div class="doc-label">${docLabel}</div>
          <h1>${heading}</h1>
          <div class="meta-row">
            <span class="meta-item"><strong>Last updated:</strong> ${doc.last_updated}</span>
            <span class="meta-item"><strong>Effective:</strong> ${doc.effective_date}</span>
          </div>
        </div>
        <div class="sections-list">${sectionsHtml}</div>
        <div class="contact-bar">
          <p>Questions about this document?</p>
          <a class="contact-link" href="mailto:${policyData.contact_email}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            ${policyData.contact_email}
          </a>
        </div>
      `;
}

// ── ERRORS ──
function showError(type) {
  const msgs = {
    no_app: ["🔗", "No app specified", "Pass ?app=your_app_id in the URL"],
    not_found: ["🔍", "App not found", `No policy found for "${APP_ID}"`],
  };
  const [emoji, title, desc] = msgs[type] || ["⚠️", "Something went wrong", "Please try again"];
  document.getElementById("mainContent").innerHTML = `
        <div class="error-state">
          <div class="emoji">${emoji}</div>
          <h2>${title}</h2>
          <p>${desc}</p>
        </div>
      `;
}

init();
