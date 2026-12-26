/**
 * DB-INFOSCREEN Lovelace Card (v10 design-token edition)
 */

const LitElement = window.LitElement || Object.getPrototypeOf(await customElements.whenDefined("ha-panel-lovelace"));
const { html, css } = LitElement.prototype;

const DEFAULT_COUNT = 6;

const TRANSLATIONS = {
  de: {
    initializing: "System wird initialisiert...",
    sentiment: "Stimmung",
    on_time: "Pünktlich",
    delayed: "Verspätet",
    cancelled: "AUSFALL",
    insight_title: "Kontext-Check",
    action_coffee: "Brauche Kaffee",
    action_sync: "Exit-Sync",
    action_announce: "Ansage",
    action_share: "Teilen",
    sentiments: ["Chaos-Modus", "Frustriert", "In Ordnung", "Sehr entspannt"],
    tts_attention: "Achtung. Zug {train} nach {dest} heute auf Gleis {plat}.",
    editor_entity: "Sensor Entität",
    editor_weather: "Wetter Entität (für Effekte)",
    status_stable: "STABIL",
    status_congested: "ÜBERLASTET",
    share_message: "{train} nach {dest}: {time} (+{delay}m Verspätung)",
    share_clipboard_copied: "Details in die Zwischenablage kopiert",
    share_clipboard_failed: "Kopieren fehlgeschlagen",
  },
  en: {
    initializing: "Initializing system...",
    sentiment: "Sentiment",
    on_time: "On time",
    delayed: "Delayed",
    cancelled: "CANCELLED",
    insight_title: "Intelligence Insight",
    action_coffee: "Need Coffee",
    action_sync: "Exit-Sync",
    action_announce: "Announce",
    action_share: "Share",
    sentiments: ["Total Chaos", "Frustrated", "Neutral", "Very Relaxed"],
    tts_attention: "Attention. Train {train} to {dest} is on platform {plat}.",
    editor_entity: "Sensor Entity",
    editor_weather: "Weather Entity (for effects)",
    status_stable: "STABLE",
    status_congested: "CONGESTED",
    share_message: "{train} to {dest}: {time} ({delay}m delay)",
    share_clipboard_copied: "Trip details copied to clipboard",
    share_clipboard_failed: "Failed to copy trip details",
  },
};

class DBInfoscreenCard extends LitElement {
  constructor() {
    super();
    this._expandedRows = new Set();
    this._clockInterval = null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._clockInterval = setInterval(() => this.requestUpdate(), 30000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._clockInterval) {
      clearInterval(this._clockInterval);
    }
  }

  static get properties() {
    return {
      hass: { type: Object },
      config: { type: Object },
      _expandedRows: { type: Object },
    };
  }

  _localize(key, dict = {}) {
    const lang = (this.hass?.language || "en").split("-")[0];
    const translations = TRANSLATIONS[lang] || TRANSLATIONS.en;
    let text = translations[key] || TRANSLATIONS.en[key] || key;
    Object.keys(dict).forEach((k) => {
      text = text.replace(`{${k}}`, dict[k]);
    });
    return text;
  }

  static get styles() {
    return css`
      :host { --db-accent: var(--accent, var(--primary-color)); --db-bg: var(--ha-card-background, var(--card-background-color, var(--surface))); --db-fg: var(--text, var(--primary-text-color)); --db-muted: var(--muted, var(--secondary-text-color)); --db-border: var(--border, var(--divider-color)); --db-ok: var(--ok, var(--success-color)); --db-err: var(--err, var(--error-color)); --db-warn: var(--warn, var(--warning-color)); }
      ha-card { background: var(--db-bg); color: var(--db-fg); border-radius: var(--radius-xl, 20px); border: 1px solid var(--db-border); overflow: hidden; font-family: var(--font, system-ui, sans-serif); position: relative; }
      .weather-particles { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
      .particle { position: absolute; background: var(--db-fg); opacity: 0.35; top: -10%; animation: fall linear infinite; }
      @keyframes fall { to { transform: translateY(110vh); } }
      .header { padding: 20px 24px 14px; position: relative; z-index: 1; border-bottom: 1px solid var(--db-border); }
      .station-name { font-size: clamp(1.35rem, 3.2vw, 2rem); font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; }
      .stats-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 12px; }
      .stat-pill { background: var(--surface-2, var(--secondary-background-color)); border: 1px solid var(--db-border); padding: 5px 11px; border-radius: 999px; font-size: 0.76rem; font-weight: 600; font-variant-numeric: tabular-nums; display: inline-flex; align-items: center; gap: 6px; }
      .board-table { width: 100%; border-collapse: collapse; position: relative; z-index: 1; }
      .row { border-bottom: 1px solid var(--db-border); cursor: pointer; transition: background 150ms ease; }
      .row:hover { background: var(--surface-2, var(--secondary-background-color)); }
      .row:focus-visible { outline: 2px solid var(--db-accent); outline-offset: -2px; }
      .row.ghost { opacity: 0.45; }
      .cell { padding: 12px 16px; vertical-align: middle; }
      .cell-center { text-align: center; }
      .dep-main { display: flex; align-items: center; gap: 12px; }
      .line-badge { background: var(--surface-2, var(--secondary-background-color)); color: var(--db-fg); border: 1px solid var(--db-border); padding: 4px 8px; border-radius: 6px; font-weight: 800; font-size: 0.76rem; font-family: var(--mono, monospace); min-width: 52px; text-align: center; }
      .line-ice { background: var(--db-err); color: var(--db-bg); border-color: var(--db-err); }
      .dest-main { font-size: 0.96rem; font-weight: 700; display: block; }
      .dest-sub { font-size: 0.76rem; color: var(--db-muted); }
      .time-v { font-family: var(--mono, monospace); font-variant-numeric: tabular-nums; font-size: 1.05rem; font-weight: 800; text-align: right; color: var(--db-accent); }
      .delay-v { color: var(--db-err); text-align: right; font-weight: 700; font-size: 0.78rem; font-variant-numeric: tabular-nums; }
      .platform-v { min-width: 34px; height: 32px; padding: 0 6px; border: 1px solid var(--db-border); border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; font-size: 0.9rem; font-weight: 800; font-variant-numeric: tabular-nums; }
      .details-area { padding: 14px 20px; border-left: 4px solid var(--db-accent); background: var(--surface-2, var(--secondary-background-color)); }
      .insight-label { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--db-muted); margin-bottom: 8px; }
      .context-actions { display: flex; flex-wrap: wrap; gap: 8px; }
      .action-btn { background: var(--db-bg); border: 1px solid var(--db-border); color: var(--db-fg); padding: 8px 12px; border-radius: 10px; font-weight: 600; cursor: pointer; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 6px; }
      .action-btn:hover { border-color: var(--db-accent); color: var(--db-accent); }
      .action-btn:focus-visible { outline: 2px solid var(--db-accent); outline-offset: 2px; }
      @media (prefers-reduced-motion: reduce) {
        .particle { animation: none; display: none; }
        .row { transition: none; }
      }
      .footer { padding: 10px 20px; font-size: 0.68rem; color: var(--db-muted); display: flex; justify-content: space-between; font-variant-numeric: tabular-nums; }
      .empty-card { padding: 20px; color: var(--db-muted); font-size: 0.9rem; }
      .editor-wrap { display: flex; flex-direction: column; gap: 12px; padding: 16px; }
    `;
  }

  render() {
    if (!this.hass || !this.config) return html``;
    const stateObj = this.hass.states[this.config.entity];
    if (!stateObj) {
      return html`<ha-card><div class="empty-card">${this._localize("initializing")}</div></ha-card>`;
    }

    const departures = stateObj.attributes.next_departures || [];
    const score = this._calcScore(departures);
    const sentiment = this._getSentiment(score);
    const weather = this.hass.states[this.config.weather_entity]?.state || "sunny";

    return html`
      <ha-card>
        <div class="weather-particles">${this._renderParticles(weather)}</div>
        <div class="header">
          <div class="station-name">${stateObj.attributes.station || stateObj.attributes.friendly_name}</div>
          <div class="stats-bar">
            <div class="stat-pill"><ha-icon icon="mdi:pulse"></ha-icon> ${score}%</div>
            <div class="stat-pill"><ha-icon icon="${sentiment.icon}"></ha-icon> ${sentiment.text}</div>
            <div class="stat-pill">
              <ha-icon icon="mdi:clock-outline"></ha-icon>
              ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </div>
          </div>
        </div>
        <table class="board-table">
          <tbody>
            ${departures.slice(0, this.config.count || DEFAULT_COUNT).map((dep, idx) => this._renderRow(dep, idx))}
          </tbody>
        </table>
        <div class="footer">
          <span>DB Infoscreen · v10</span>
          <span>${score > 80 ? this._localize("status_stable") : this._localize("status_congested")}</span>
        </div>
      </ha-card>
    `;
  }

  _renderRow(dep, idx) {
    const isGhost = dep.is_cancelled || dep.isCancelled;
    const tripId = dep.trip_id || `idx-${idx}`;
    const expanded = this._expandedRows.has(tripId);
    const trainLabel = (dep.train || dep.line || "").toString();
    const delay = parseInt(dep.delay, 10);
    const viaText = isGhost
      ? this._localize("cancelled")
      : dep.route
        ? "via " +
          dep.route
            .slice(0, 2)
            .map((r) => (r && r.name) || (typeof r === "string" ? r : ""))
            .filter(Boolean)
            .join(", ")
        : "Direct";

    return html`
      <tr class="row ${isGhost ? "ghost" : ""}" tabindex="0" role="button" aria-expanded="${expanded}" @click="${() => this._toggle(tripId)}" @keydown="${(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._toggle(tripId); } }}">
        <td class="cell">
          <div class="dep-main">
            <span class="line-badge ${trainLabel.toLowerCase().includes("ice") ? "line-ice" : ""}">${trainLabel}</span>
            <div>
              <span class="dest-main">${dep.destination}</span>
              <span class="dest-sub">${viaText}</span>
            </div>
          </div>
        </td>
        <td class="cell cell-center"><div class="platform-v">${dep.platform || "—"}</div></td>
        <td class="cell">
          <div class="time-v">${dep.departure_current || dep.scheduledDeparture || "--:--"}</div>
          ${Number.isFinite(delay) && delay > 0 ? html`<div class="delay-v">+${delay}’</div>` : ""}
        </td>
      </tr>
      ${expanded ? this._renderDetails(dep) : ""}
    `;
  }

  _renderDetails(dep) {
    const isLate = (dep.delay || 0) > 5;
    return html`
      <tr>
        <td colspan="3">
          <div class="details-area">
            <div class="insight-label">${this._localize("insight_title")}</div>
            <div class="context-actions">
              <button type="button" class="action-btn" @click="${() => this._runAction("exit_sync")}">
                <ha-icon icon="mdi:sync"></ha-icon> ${this._localize("action_sync")}
              </button>
              ${isLate
                ? html`<button type="button" class="action-btn" @click="${() => this._runAction("coffee")}">
                    <ha-icon icon="mdi:coffee"></ha-icon> ${this._localize("action_coffee")}
                  </button>`
                : ""}
              <button type="button" class="action-btn" @click="${() => this._announce(dep)}">
                <ha-icon icon="mdi:bullhorn"></ha-icon> ${this._localize("action_announce")}
              </button>
              <button type="button" class="action-btn" @click="${() => this._share(dep)}">
                <ha-icon icon="mdi:share-variant"></ha-icon> ${this._localize("action_share")}
              </button>
            </div>
          </div>
        </td>
      </tr>
    `;
  }

  _renderParticles(weather) {
    const weatherStr = (typeof weather === "string" ? weather : "sunny").toLowerCase();
    if (!["rainy", "snowy", "pouring"].some((s) => weatherStr.includes(s))) return html``;
    const isSnow = weatherStr.includes("snow");
    return Array.from({ length: 16 }).map(() => {
      const style = `left:${Math.random() * 100}%; animation-duration:${1 + Math.random() * 2}s; animation-delay:-${Math.random() * 5}s; width:${isSnow ? 5 : 1}px; height:${isSnow ? 5 : 15}px;`;
      return html`<div class="particle" style="${style}"></div>`;
    });
  }

  _getSentiment(score) {
    const texts = this._localize("sentiments");
    if (score > 90) return { icon: "mdi:emoticon-excited-outline", text: texts[3] };
    if (score > 75) return { icon: "mdi:emoticon-happy-outline", text: texts[2] };
    if (score > 50) return { icon: "mdi:emoticon-neutral-outline", text: texts[1] };
    return { icon: "mdi:emoticon-angry-outline", text: texts[0] };
  }

  _calcScore(deps) {
    if (!deps.length) return 100;
    return Math.round((deps.filter((d) => (d.delay || 0) < 5).length / deps.length) * 100);
  }

  _runAction(type) {
    const action = this.config?.actions?.[type];
    if (!action || typeof action.service !== "string" || !action.service.includes(".")) return;
    const [domain, service] = action.service.split(".");
    if (domain && service) this.hass.callService(domain, service, action.data || {});
  }

  _announce(dep) {
    if (typeof SpeechSynthesisUtterance === "undefined" || !window.speechSynthesis) return;
    try {
      const text = this._localize("tts_attention", {
        train: dep.train || "",
        dest: dep.destination || "",
        plat: dep.platform || "",
      });
      const sit = new SpeechSynthesisUtterance(text);
      const lang = this.hass.language || "en";
      sit.lang = lang.includes("-") ? lang : lang === "de" ? "de-DE" : "en-US";
      window.speechSynthesis.speak(sit);
    } catch (e) {
      console.error("[DB Infoscreen] Announcement failed", e);
    }
  }

  _share(dep) {
    const text = this._localize("share_message", {
      train: dep.train || "Train",
      dest: dep.destination || "Destination",
      time: dep.departure_current || dep.scheduledDeparture || "",
      delay: dep.delay || 0,
    });
    if (navigator.share) {
      navigator.share({ title: dep.train || "DB", text });
    } else if (navigator.clipboard) {
      navigator.clipboard
        .writeText(text)
        .then(() =>
          this.hass.callService("persistent_notification", "create", {
            title: "DB Infoscreen",
            message: this._localize("share_clipboard_copied"),
          }),
        )
        .catch(() =>
          this.hass.callService("persistent_notification", "create", {
            title: "DB Infoscreen",
            message: this._localize("share_clipboard_failed"),
          }),
        );
    }
  }

  _toggle(id) {
    const s = new Set(this._expandedRows);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    this._expandedRows = s;
    this.requestUpdate();
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("Missing required 'entity' in card configuration");
    this.config = config;
  }

  getCardSize() {
    return Math.ceil((this.config.count || DEFAULT_COUNT) * 1.5) + 1;
  }

  static getConfigElement() {
    return document.createElement("db-infoscreen-card-editor");
  }
}

class DBInfoscreenCardEditor extends LitElement {
  static get properties() {
    return {
      hass: { type: Object },
      _config: { type: Object },
    };
  }
  setConfig(config) {
    this._config = config;
  }
  _localize(key) {
    const lang = (this.hass?.language || "en").split("-")[0];
    return (TRANSLATIONS[lang] || TRANSLATIONS.en)[key] || key;
  }
  render() {
    if (!this.hass) return html``;
    const config = this._config || {};
    return html`<div class="editor-wrap">
      <ha-textfield label="${this._localize("editor_entity")}" .value="${config.entity || ""}" @input="${this._changed}" .configValue="${"entity"}"></ha-textfield>
      <ha-textfield label="${this._localize("editor_weather")}" .value="${config.weather_entity || ""}" @input="${this._changed}" .configValue="${"weather_entity"}"></ha-textfield>
    </div>`;
  }
  _changed(ev) {
    this._config = { ...this._config, [ev.target.configValue]: ev.target.value };
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("db-infoscreen-card-editor")) customElements.define("db-infoscreen-card-editor", DBInfoscreenCardEditor);
if (!customElements.get("db-infoscreen-card")) customElements.define("db-infoscreen-card", DBInfoscreenCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "db-infoscreen-card")) {
  window.customCards.push({ type: "db-infoscreen-card", name: "DB Infoscreen v10", preview: true });
}
