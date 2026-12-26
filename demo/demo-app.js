const STATIONS = [
  { id: "sensor.db_infoscreen_munchen_hbf", punct: "sensor.db_infoscreen_munchen_hbf_station_punctuality", name: "München Hbf", eva: "8000261" },
  { id: "sensor.db_infoscreen_frankfurt_main_hbf", punct: "sensor.db_infoscreen_frankfurt_main_hbf_station_punctuality", name: "Frankfurt(Main)Hbf", eva: "8000105" },
  { id: "sensor.db_infoscreen_berlin_hbf", punct: "sensor.db_infoscreen_berlin_hbf_station_punctuality", name: "Berlin Hbf", eva: "8011160" },
];

const state = { fixture: null, mock: null, stationIdx: 0, query: "", kind: "all", delaySim: false, paused: false, offsetMin: 0, expanded: -1, panelMounted: false };
const $ = (s) => document.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pingApi = (path, body) => fetch(`/api/demo/db/${path}`, { method: "POST", body: JSON.stringify(body || {}) }).catch(() => {});

function resolveTheme() {
  try {
    const stored = localStorage.getItem("faserf-theme") || localStorage.getItem("faserf-demo-theme");
    if (stored === "dark" || stored === "light") return stored;
  } catch {}
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setTheme(next, persist = true) {
  const theme = next === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-faserf-theme", theme);
  $("#theme-toggle").textContent = `Theme: ${theme === "dark" ? "Dark" : "Light"}`;
  if (persist) {
    try {
      localStorage.setItem("faserf-theme", theme);
      localStorage.setItem("faserf-demo-theme", theme);
    } catch {}
  }
}

function addOffset(hhmm, extraMin) {
  const [h, m] = String(hhmm).split(":").map(Number);
  const total = ((h || 0) * 60 + (m || 0) + extraMin) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function lineClass(line) {
  if (/^S\d/i.test(line)) return "s";
  if (/^(RE|RB)/i.test(line)) return "re";
  return "";
}

function renderBoard() {
  const st = STATIONS[state.stationIdx];
  const entity = state.mock.hass.states[st.id];
  const punct = state.mock.hass.states[st.punct];
  const baseDeps = entity.attributes.next_departures || [];
  const q = state.query.trim().toLowerCase();

  const deps = baseDeps.map((d, i) => {
    const extraDelay = state.delaySim ? (i === 0 ? 12 : i === 1 ? 6 : i === 2 ? 15 : 0) : 0;
    const platChanged = state.delaySim && i === 0 ? String(Number(d.platform) + 2 || "21") : d.platform;
    return { ...d, delay: (d.delayDeparture || 0) + extraDelay, actualPlat: platChanged, depTime: addOffset(d.scheduledDeparture, state.offsetMin) };
  }).filter((d) => {
    if (state.kind === "ice" && !/^ICE/i.test(d.line)) return false;
    if (state.kind === "reg" && !/^(RE|RB)/i.test(d.line)) return false;
    if (state.kind === "s" && !/^S\d/i.test(d.line)) return false;
    if (q && !`${d.line} ${d.destination} ${(d.route || []).join(" ")}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const delayedCount = deps.filter((d) => d.delay >= 5).length;
  const punctVal = state.delaySim ? Math.max(42, Number(punct.state) - 24).toFixed(1) : punct.state;

  $("#tab-board").innerHTML = `
    <div class="kpis">
      <div class="kpi"><div class="kpi-lbl">Active Hub</div><div class="kpi-val">${esc(st.name)}</div><div class="kpi-sub">EVA ${esc(st.eva)}</div></div>
      <div class="kpi"><div class="kpi-lbl">Punctuality (24h)</div><div class="kpi-val">${esc(punctVal)}%</div><div class="kpi-sub">${esc(punct.attributes.total_trains)} tracked trains</div></div>
      <div class="kpi"><div class="kpi-lbl">Active Delays</div><div class="kpi-val">${esc(delayedCount)}</div><div class="kpi-sub">${state.delaySim ? "Delay simulation active" : "Live baseline"}</div></div>
      <div class="kpi"><div class="kpi-lbl">Feed Status</div><div class="kpi-val">${state.paused ? "Paused" : "Live"}</div><div class="kpi-sub">Offset +${String(state.offsetMin).padStart(2, "0")} min</div></div>
    </div>
    <div class="card">
      <div class="row" style="margin-bottom:14px">
        <select id="station-select" aria-label="Select station">
          ${STATIONS.map((s, i) => `<option value="${i}" ${i === state.stationIdx ? "selected" : ""}>${esc(s.name)} (${esc(s.eva)})</option>`).join("")}
        </select>
        <input id="dep-search" type="search" placeholder="Search line, destination, stop..." value="${esc(state.query)}" aria-label="Search departures" />
        <select id="kind-filter" aria-label="Filter train type">
          <option value="all" ${state.kind === "all" ? "selected" : ""}>All Types</option>
          <option value="ice" ${state.kind === "ice" ? "selected" : ""}>ICE Only</option>
          <option value="reg" ${state.kind === "reg" ? "selected" : ""}>RE / RB</option>
          <option value="s" ${state.kind === "s" ? "selected" : ""}>S-Bahn</option>
        </select>
        <label class="muted row" style="gap:6px">Offset <input id="offset-range" type="range" min="0" max="30" step="5" value="${esc(state.offsetMin)}" aria-label="Departure offset minutes" /></label>
        <button id="pause-btn" class="btn sm" type="button">${state.paused ? "Resume Feed" : "Pause Updates"}</button>
      </div>
      <div class="board">
        ${deps.length ? deps.map((d, idx) => {
          const platDiff = d.actualPlat !== d.scheduledPlatform;
          const badge = d.isCancelled ? `<span class="pill err">Cancelled</span>` : d.delay >= 5 ? `<span class="pill err">+${esc(d.delay)} min</span>` : d.delay > 0 ? `<span class="pill warn">+${esc(d.delay)} min</span>` : `<span class="pill ok">On time</span>`;
          return `<article class="dep">
            <div class="dep-main">
              <div class="dep-time ${d.isCancelled ? "strike" : ""}">${esc(d.depTime)}</div>
              <div><span class="line-badge ${lineClass(d.line)}">${esc(d.line)}</span></div>
              <div class="dep-dest ${d.isCancelled ? "strike" : ""}">${esc(d.destination)}</div>
              <div><strong>Pl. ${esc(d.actualPlat)}</strong>${platDiff ? ` <span class="pill warn">was ${esc(d.scheduledPlatform)}</span>` : ""}</div>
              <div class="row">${badge}<button class="btn sm route-btn" data-idx="${idx}" type="button">${state.expanded === idx ? "Hide Route" : "Route"}</button></div>
            </div>
            ${state.expanded === idx ? `<div class="dep-route">
              <strong>Stops:</strong> ${(d.route || []).map(esc).join(" → ")}
              ${d.wagon_order_html ? `<br /><strong>Wagon order:</strong> ${esc(d.wagon_order_html)}` : ""}
              ${(d.messages || []).length ? `<br /><strong>Notice:</strong> ${d.messages.map(esc).join(" · ")}` : ""}
            </div>` : ""}
          </article>`;
        }).join("") : `<div class="muted" style="padding:14px">No departures match your filter.</div>`}
      </div>
    </div>`;

  $("#station-select").onchange = (e) => { state.stationIdx = Number(e.target.value); state.expanded = -1; pingApi("station", { station: STATIONS[state.stationIdx].name }); renderBoard(); };
  $("#dep-search").oninput = (e) => { state.query = e.target.value; renderBoard(); };
  $("#kind-filter").onchange = (e) => { state.kind = e.target.value; renderBoard(); };
  $("#offset-range").oninput = (e) => { state.offsetMin = Number(e.target.value); pingApi("set_offset", { offset: `00:${String(state.offsetMin).padStart(2, "0")}` }); renderBoard(); };
  $("#pause-btn").onclick = () => { state.paused = !state.paused; pingApi("set_paused", { paused: state.paused }); renderBoard(); };
  document.querySelectorAll(".route-btn").forEach((b) => { b.onclick = () => { const i = Number(b.dataset.idx); state.expanded = state.expanded === i ? -1 : i; renderBoard(); }; });
}

async function mountPanel() {
  if (state.panelMounted) return;
  state.panelMounted = true;
  await import("./bundle/db-infoscreen-panel.js");
  const el = document.createElement("db-infoscreen-panel");
  el.hass = state.mock.hass;
  el.narrow = window.innerWidth < 768;
  el.route = { path: "/", prefix: "/" };
  $("#ha-panel-mount").appendChild(el);
}

function showTab(id) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === id)));
  $("#tab-board").classList.toggle("hidden", id !== "board");
  $("#tab-panel").classList.toggle("hidden", id !== "panel");
  if (id === "board") renderBoard();
  if (id === "panel") void mountPanel();
}

async function boot() {
  state.fixture = await (await fetch("./demo-data.json")).json();
  state.mock = window.FaserfHaMockRuntime.createBrowserMockHass(state.fixture);
  setTheme(resolveTheme(), false);
  window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change", (ev) => {
    let saved = null;
    try { saved = localStorage.getItem("faserf-theme") || localStorage.getItem("faserf-demo-theme"); } catch {}
    if (!saved) setTheme(ev.matches ? "dark" : "light", false);
  });
  $("#theme-toggle").onclick = () => setTheme(document.documentElement.getAttribute("data-faserf-theme") === "dark" ? "light" : "dark");
  $("#delay-toggle").onclick = () => {
    state.delaySim = !state.delaySim;
    $("#delay-toggle").textContent = `Simulate Delays: ${state.delaySim ? "On" : "Off"}`;
    pingApi("simulate_delays", { enabled: state.delaySim });
    renderBoard();
  };
  document.querySelectorAll(".tab-btn").forEach((b) => { b.onclick = () => showTab(b.dataset.tab); });
  window.__FASERF_DEMO_RESET__ = () => { state.stationIdx = 0; state.query = ""; state.kind = "all"; state.delaySim = false; state.paused = false; state.offsetMin = 0; state.expanded = -1; $("#delay-toggle").textContent = "Simulate Delays: Off"; showTab("board"); };
  showTab("board");
}
boot();
