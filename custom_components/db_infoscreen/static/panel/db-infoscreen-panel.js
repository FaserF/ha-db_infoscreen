// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/decorators/custom-element.js
var e = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, t = globalThis, n = t.ShadowRoot && (t.ShadyCSS === void 0 || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, r = Symbol(), i = /* @__PURE__ */ new WeakMap(), a = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== r) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (n && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = i.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && i.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, o = (e) => new a(typeof e == "string" ? e : e + "", void 0, r), s = (e, ...t) => new a(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, r), c = (e, r) => {
	if (n) e.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of r) {
		let r = document.createElement("style"), i = t.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = n.cssText, e.appendChild(r);
	}
}, l = n ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return o(t);
})(e) : e, { is: u, defineProperty: d, getOwnPropertyDescriptor: f, getOwnPropertyNames: p, getOwnPropertySymbols: ee, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, te = (e, t) => !u(e, t), x = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: te
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var S = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = x) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && d(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = f(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? x;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...p(e), ...ee(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(l(e));
		} else e !== void 0 && t.push(l(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return c(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? te)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[y("elementProperties")] = /* @__PURE__ */ new Map(), S[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: S }), (h.reactiveElementVersions ??= []).push("2.1.2");
// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/decorators/property.js
var ne = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	hasChanged: te
}, re = (e = ne, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function C(e) {
	return (t, n) => typeof n == "object" ? re(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/decorators/state.js
function w(e) {
	return C({
		...e,
		state: !0,
		attribute: !1
	});
}
// ../../repo-template/frontend-template/node_modules/@lit/reactive-element/decorators/base.js
var ie = (e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n), T = {
	name: "db-infoscreen",
	domain: "db_infoscreen",
	version: "2026.11.3-dev0",
	githubRepo: "",
	documentation: "https://faserf.github.io/ha-db_infoscreen/",
	issueTracker: "https://github.com/FaserF/ha-db_infoscreen/issues",
	codeowners: ["@FaserF"],
	license: "GNU AFFERO GENERAL PUBLIC LICENSE",
	credits: [],
	readmeSections: [
		{
			id: "overview",
			title: "Overview",
			html: "<p>  &lt;img src=&quot;https://capsule-render.vercel.app/api?type=waving&amp;color=03a9f4&amp;height=200&amp;section=header&amp;text=db-infoscreen&amp;fontSize=44&amp;fontColor=ffffff&amp;fontAlignY=40&amp;desc=db-infoscreen%20Homeassistant%20fetching%20%28superior%20of%20ha-deutschebahn%29&amp;descAlignY=68&amp;descSize=18&quot; alt=&quot;db-infoscreen Banner&quot; width=&quot;100%&quot;&gt;</p>\n<p><a href=\"https://github.com/FaserF/ha-db_infoscreen/actions/workflows/ci.yml/badge.svg\" target=\"_blank\" rel=\"noopener noreferrer\">![CI</a>](https://github.com/FaserF/ha-db_infoscreen/actions/workflows/ci.yml)</p>\n<p><a href=\"https://img.shields.io/github/downloads/FaserF/ha-db_infoscreen/latest/db_infoscreen.zip?label=Downloads%20(Current%20release\" target=\"_blank\" rel=\"noopener noreferrer\">![Downloads (Current release)</a>&amp;style=flat-square)](https://github.com/FaserF/ha-db_infoscreen/releases)</p>\n<p><a href=\"https://img.shields.io/github/v/release/FaserF/ha-db_infoscreen?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![GitHub Release</a>](https://github.com/FaserF/ha-db_infoscreen/releases)</p>\n<p><a href=\"https://img.shields.io/github/license/FaserF/ha-db_infoscreen.svg?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![License</a>](LICENSE)</p>\n<p><a href=\"https://img.shields.io/badge/HA-Marketplace-blue.svg?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![Home Assistant Marketplace (fka HACS)</a>](https://my.home-assistant.io/redirect/marketplace_repository/?repository=FaserF/ha-db_infoscreen&amp;category=integration)</p>\n<p><a href=\"https://my.home-assistant.io/badges/config_flow_start.svg\" target=\"_blank\" rel=\"noopener noreferrer\">![Add to Home Assistant</a>](https://my.home-assistant.io/redirect/config_flow_start/?domain=db_infoscreen)</p>\n<p><a href=\"https://img.shields.io/badge/docs-Astro_Starlight-blue.svg?style=flat-square\" target=\"_blank\" rel=\"noopener noreferrer\">![Documentation</a>](https://faserf.github.io/ha-db_infoscreen/)</p>\n<p>db-infoscreen Homeassistant fetching (superior of ha-deutschebahn)</p>"
		},
		{
			id: "quick-links",
			title: "🧭 Quick Links",
			html: "<p>| | | | |</p>\n<p>| :--- | :--- | :--- | :--- |</p>\n<p>| <a href=\"https://faserf.github.io/ha-db_infoscreen/\" target=\"_blank\" rel=\"noopener noreferrer\">📖 Docs</a> | [✨ Features](#-features) | [📦 Installation](#-installation) | <a href=\"https://github.com/FaserF/ha-db_infoscreen/issues\" target=\"_blank\" rel=\"noopener noreferrer\">🐛 Issues</a> |</p>\n<p>| <a href=\"https://fabiseitz.de/ha\" target=\"_blank\" rel=\"noopener noreferrer\">🏠 All HA Projects</a> | [🤝 Contributing](#-contributing) | [❤️ Support](#-support-this-project) | [📄 License](#-license) |</p>"
		},
		{
			id: "documentation-guides",
			title: "📖 Documentation & Guides",
			html: "<p>&gt; Browse the interactive documentation UI at <strong><a href=\"https://faserf.github.io/ha-db_infoscreen/\" target=\"_blank\" rel=\"noopener noreferrer\">https://faserf.github.io/ha-db_infoscreen/</a></strong> — featuring full-text search, dark/light mode, configuration guides, and FAQ.</p>\n<p><a href=\"https://faserf.github.io/ha-db_infoscreen/installation/\" target=\"_blank\" rel=\"noopener noreferrer\">📦 Installation</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/configuration/\" target=\"_blank\" rel=\"noopener noreferrer\">⚙️ Configuration</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/troubleshooting/\" target=\"_blank\" rel=\"noopener noreferrer\">🛠️ Troubleshooting</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/development/\" target=\"_blank\" rel=\"noopener noreferrer\">🧪 Development</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/security/\" target=\"_blank\" rel=\"noopener noreferrer\">🛡️ Security</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/advanced/\" target=\"_blank\" rel=\"noopener noreferrer\">📄 Advanced</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/automations/\" target=\"_blank\" rel=\"noopener noreferrer\">📄 Automations</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/data-sources/\" target=\"_blank\" rel=\"noopener noreferrer\">📄 Data Sources</a></p>"
		},
		{
			id: "architecture-overview",
			title: "🏗️ Architecture Overview",
			html: "<p>db-infoscreen Homeassistant fetching (superior of ha-deutschebahn) (<code>v2026.11.3-dev0</code>)</p>\n<ul>\n<li><strong>Type:</strong> <code>ha-integration</code></li>\n<li><strong>Repository:</strong> <code>https://github.com/FaserF/ha-db_infoscreen</code></li>\n<li><strong>HA Domain:</strong> <code>db_infoscreen</code> (<code>cloud_polling</code>)</li>\n<li><strong>Detected CLI Flags:</strong> 3 option(s)</li>\n</ul>"
		},
		{
			id: "prerequisites",
			title: "📋 Prerequisites",
			html: "<ul>\n<li>Home Assistant <code>2025.1.0+</code></li>\n<li>HACS / Home Assistant Marketplace (recommended) or manual copy</li>\n</ul>"
		},
		{
			id: "quickstart",
			title: "🚀 Quickstart",
			html: "<p>1. Install via <strong>Home Assistant Marketplace (fka HACS)</strong> or copy <code>custom_components/db_infoscreen</code> into your HA <code>/config/custom_components/</code>.</p>\n<p>2. Restart Home Assistant.</p>\n<p>3. Go to <strong>Settings → Devices &amp; Services → Add Integration</strong> and select <strong>db-infoscreen</strong>.</p>"
		},
		{
			id: "configuration",
			title: "⚙️ Configuration",
			html: "<p>| Key | Scope | Type | Description |</p>\n<p>| :--- | :--- | :--- | :--- |</p>\n<p>| <code>server_type</code> | <code>config:user, config:reconfigure, options:server_options</code> | <code>string/auto</code> | Server Type |</p>\n<p>| <code>server_url</code> | <code>config:user, config:reconfigure, options:server_options</code> | <code>string/auto</code> | Server URL/IP (e.g. <code>http://your-server:8092</code> or Home Assistant Add-on URL <code>http://127.0.0.1:8092</code>) |</p>\n<p>| <code>station</code> | <code>config:station_search, config:choose, config:reconfigure, options:user</code> | <code>string/auto</code> | Station Name |</p>\n<p>| <code>data_source</code> | <code>config:station_search, config:advanced, config:manual_config, config:reconfigure, options:user, options:advanced_options</code> | <code>string/auto</code> | Data Source (Standard used for trains) |</p>\n<p>| <code>back</code> | <code>config:choose</code> | <code>string/auto</code> | ← Back (Change Search / Data Source) |</p>\n<p>| <code>next_departures</code> | <code>config:details, config:manual_config, options:user, options:general_options</code> | <code>string/auto</code> | Number of Upcoming Departures to show |</p>\n<p>| <code>update_interval</code> | <code>config:details, config:manual_config, options:general_options</code> | <code>string/auto</code> | Update Interval (minutes) |</p>\n<p>| <code>walk_time</code> | <code>config:details, options:general_options</code> | <code>string/auto</code> | Walk Time to Station (minutes) |</p>\n<p>| <code>advanced</code> | <code>config:details</code> | <code>string/auto</code> | Show Advanced Options (Filter Settings / Special Handling) |</p>\n<p>| <code>paused</code> | <code>config:details, options:general_options</code> | <code>string/auto</code> | Pause periodic updates (Stop data fetching) |</p>\n<p>| <code>hidelowdelay</code> | <code>config:advanced, options:display_options</code> | <code>string/auto</code> | Hide Low Delays (under 5 mins) |</p>\n<p>| <code>drop_late_trains</code> | <code>config:advanced, options:advanced_options</code> | <code>string/auto</code> | Remove trains that are already gone |</p>\n<p>| <code>deduplicate_departures</code> | <code>config:advanced, options:advanced_options</code> | <code>string/auto</code> | Filter out duplicate entries |</p>\n<p>| <code>detailed</code> | <code>config:advanced, options:display_options</code> | <code>string/auto</code> | Show Detailed Information |</p>\n<p>| <code>past_60_minutes</code> | <code>config:advanced, options:advanced_options</code> | <code>string/auto</code> | Include departures from the last 60 minutes |</p>\n<p>| <code>keep_route</code> | <code>config:advanced, options:advanced_options</code> | <code>string/auto</code> | Keep full route details (intermediate stops) |</p>\n<p>| <code>keep_endstation</code> | <code>config:advanced, options:advanced_options</code> | <code>string/auto</code> | Keep departure even if this is the end station |</p>\n<p>| <code>offset</code> | <code>config:advanced, options:general_options</code> | <code>string/auto</code> | Time Offset (HH:MM) |</p>\n<p>| <code>admode</code> | <code>config:advanced, options:display_options</code> | <code>string/auto</code> | Display Mode (Arrival vs Departure) |</p>\n<p>| <code>platforms</code> | <code>config:advanced, config:manual_config, options:user, options:filter_options</code> | <code>string/auto</code> | Filter by Platforms (comma separated, e.g. 1, 2, 5-7) |</p>\n<p>| <code>via_stations</code> | <code>config:advanced, config:manual_config, options:user, options:filter_options</code> | <code>string/auto</code> | Filter by Via Stations (comma separated) |</p>\n<p>| <code>via_stations_logic</code> | <code>config:advanced, config:manual_config, options:filter_options</code> | <code>string/auto</code> | Via Station Search Logic (AND = all must match, OR = at least one) |</p>\n<p>| <code>direction</code> | <code>config:advanced, options:user, options:filter_options</code> | <code>string/auto</code> | Filter by Final Destination |</p>\n<p>| <code>excluded_directions</code> | <code>config:advanced, options:filter_options</code> | <code>string/auto</code> | Exclude Final Destinations |</p>\n<p>| <code>ignored_train_types</code> | <code>config:advanced, options:filter_options</code> | <code>string/auto</code> | Ignored Train Types (e.g. 'ICE') |</p>\n<p>| <code>show_occupancy</code> | <code>config:advanced, options:display_options</code> | <code>string/auto</code> | Show Occupancy Information (if available) |</p>\n<p>| <code>max_size_bytes</code> | <code>config:advanced, options:advanced_options</code> | <code>string/auto</code> | Maximum JSON Size (Bytes) |</p>\n<p>| <code>exclude_cancelled</code> | <code>config:advanced, options:filter_options</code> | <code>string/auto</code> | Remove Cancelled Trains |</p>\n<p>| <code>favorite_trains</code> | <code>config:advanced, options:filter_options</code> | <code>string/auto</code> | Multiple Favorite Trains (comma separated e.g. 'ICE 1, RE 2') |</p>\n<p>| <code>deduplicate_key</code> | <code>config:advanced, options:advanced_options</code> | <code>string/auto</code> | Custom Deduplication Key (e.g. ｛line｝ - Leave empty for default: ｛journeyID｝｛journeyId｝｛id｝｛key｝｛trainNumber｝) |</p>\n<p>| <code>privacy_accepted</code> | <code>config:privacy</code> | <code>string/auto</code> | I understand and accept this data processing |</p>\n<p>| <code>sentinel_issues_opt_in</code> | <code>config:privacy</code> | <code>string/auto</code> | Optional: Share redacted error &amp; diagnostic reports via HA Sentinel |</p>\n<p>| <code>sentinel_analytics_opt_in</code> | <code>config:privacy</code> | <code>string/auto</code> | Optional: Share anonymous usage counters via HA Sentinel |</p>\n<p>| <code>cache_ttl</code> | <code>options:general_options</code> | <code>option</code> | Cache TTL (seconds) |</p>\n<p>| <code>calendar_event_duration</code> | <code>options:general_options</code> | <code>option</code> | Calendar Event Duration (minutes) |</p>\n<p>| <code>calendar_only_favorites</code> | <code>options:general_options</code> | <code>option</code> | Calendar: Only include favorite trains |</p>\n<p>| <code>calendar_only_delayed</code> | <code>options:general_options</code> | <code>option</code> | Calendar: Only include delayed trains |</p>\n<p>| <code>enable_text_view</code> | <code>options:display_options</code> | <code>option</code> | Enable Simplified Text View |</p>\n<p>| <code>text_view_template</code> | <code>options:display_options</code> | <code>option</code> | Template for Simplified Text View |</p>"
		},
		{
			id: "services-endpoints",
			title: "🔌 Services & Endpoints",
			html: "<p><strong>Home Assistant Services:</strong> <code>db_infoscreen.refresh_departures</code>, <code>db_infoscreen.set_offset</code>, <code>db_infoscreen.set_paused</code>, <code>db_infoscreen.track_connection</code>, <code>db_infoscreen.watch_train</code></p>"
		},
		{
			id: "automatic-faserf-ecosystem-connectors",
			title: "🔗 Automatic FaserF Ecosystem Connectors",
			html: "<p>| Connector | Protocol | Integration |</p>\n<p>| :--- | :--- | :--- |</p>\n<p>| <strong>Home Assistant Supervisor / Core</strong> | <code>native</code> | Standardized <code>faserf-ha-templates</code> / <code>faserf-addon-sdk</code> lifecycle &amp; repairs |</p>"
		},
		{
			id: "troubleshooting",
			title: "🛠️ Troubleshooting",
			html: "<ul>\n<li><code>addon_install_error</code>: Failed to install the DBF (DB-Infoscreen) Add-on. Please check the Supervisor logs.</li>\n<li><code>cannot_connect</code>: Could not connect to the server. Please check your internet connection.</li>\n<li><code>cannot_connect_faserf</code>: Could not connect to the FaserF server. Please note: The FaserF server (dbf.fabiseitz.de) is a privately hosted server. 24/7 availability cannot be guaranteed, but it is attempted.</li>\n<li><code>cannot_connect_official</code>: Could not connect to the official server. Please note: The official server (dbf.finalrewind.org) is a privately hosted server. 24/7 availability cannot be guaranteed, but it is attempted.</li>\n<li><code>invalid_auth</code>: Invalid authentication credentials.</li>\n<li><code>invalid_url</code>: Invalid URL format.</li>\n<li><code>max_sensors_reached</code>: Maximum number of departure boards reached (30).</li>\n<li><code>no_results</code>: No matching results found. Please adjust your search.</li>\n<li><code>no_stations_found</code>: No matching stations found. You can try a different search term or use Manual Entry.</li>\n<li><code>privacy_required</code>: Please confirm the data processing notice to continue.</li>\n<li><code>station_ambiguous</code>: ⚠️ The station name is ambiguous. Please be more specific or check the selected Data Source.</li>\n<li><code>station_invalid</code>: ❌ Could not retrieve data for this station. {error_detail}</li>\n</ul>"
		},
		{
			id: "installation",
			title: "📦 Installation",
			html: "<h4>Home Assistant Marketplace (fka HACS) (Recommended)</h4>\n<p>1. Open <strong>Home Assistant Marketplace</strong> (or <strong>HACS</strong>) in Home Assistant.</p>\n<p>2. Search for <strong>ha-db_infoscreen</strong> (or add <code>https://github.com/FaserF/ha-db_infoscreen</code> as a custom repository).</p>\n<p>3. Download the integration and restart Home Assistant.</p>\n<p>4. Add the integration via <strong>Settings → Devices &amp; Services → Add Integration</strong> (<code>db_infoscreen</code>).</p>\n<p>&gt; 💡 <strong>Browse all FaserF Home Assistant integrations &amp; add-ons:</strong> <a href=\"https://fabiseitz.de/ha\" target=\"_blank\" rel=\"noopener noreferrer\">https://fabiseitz.de/ha</a></p>"
		},
		{
			id: "support-this-project",
			title: "❤️ Support This Project",
			html: "<p>&gt; I maintain this project in my <strong>free time</strong> — bug hunting, new features, and testing on real hardware. Every donation helps keep open-source projects independent and 100% free.</p>\n<p>&lt;div align=&quot;center&quot;&gt;</p>\n<p><a href=\"https://img.shields.io/badge/Sponsor%20on-GitHub-%23EA4AAA?style=for-the-badge&amp;logo=github-sponsors&amp;logoColor=white\" target=\"_blank\" rel=\"noopener noreferrer\">![GitHub Sponsors</a>](https://github.com/sponsors/FaserF)&amp;nbsp;&amp;nbsp;</p>\n<p><a href=\"https://img.shields.io/badge/Donate%20via-PayPal-%2300457C?style=for-the-badge&amp;logo=paypal&amp;logoColor=white\" target=\"_blank\" rel=\"noopener noreferrer\">![PayPal</a>](https://paypal.me/FaserF)</p>\n<p>&lt;/div&gt;</p>\n<p>More sponsorship options: <a href=\"https://github.com/sponsors/FaserF\" target=\"_blank\" rel=\"noopener noreferrer\">https://github.com/sponsors/FaserF</a></p>"
		},
		{
			id: "autonomous-agent-commands",
			title: "🤖 Autonomous Agent Commands",
			html: "<p>Interact with <code>faserf-hermes-agent[bot]</code> in issues and pull requests:</p>\n<ul>\n<li><code>@faserf-hermes-agent review</code> — Request an on-demand automated code review.</li>\n<li><code>@faserf-hermes-agent resolve</code> — Request autonomous investigation and bugfix PR generation.</li>\n<li><code>@faserf-hermes-agent help</code> — Display supported commands and capabilities.</li>\n</ul>"
		},
		{
			id: "contributing",
			title: "🤝 Contributing",
			html: "<p>Contributions, issues, and feature requests are welcome via the <a href=\"https://github.com/FaserF/ha-db_infoscreen/issues\" target=\"_blank\" rel=\"noopener noreferrer\">issues page</a>.</p>"
		},
		{
			id: "license",
			title: "📄 License",
			html: "<p>Distributed under the [MIT License](LICENSE).</p>"
		}
	],
	readmeConfigSectionId: "configuration",
	panelConfig: {
		showInSidebar: !1,
		startTab: "overview",
		overviewMode: "default",
		customSubpage: {
			enabled: !0,
			id: "custom",
			label: "Details"
		},
		title: "db-infoscreen",
		icon: "mdi:puzzle"
	},
	fieldDocs: {
		steps: {
			user: {
				data: {
					server_type: "Server Type",
					server_url: "Server URL/IP (e.g. `http://your-server:8092` or Home Assistant Add-on URL `http://127.0.0.1:8092`)",
					station: "Station Name / ID",
					data_source: "Data Source",
					next_departures: "Number of Upcoming Departures",
					via_stations: "Via Stations (comma separated)",
					direction: "Direction",
					platforms: "Platforms (comma separated)"
				},
				dataDescriptions: {
					server_type: "Choose whether to connect to a self-hosted DBF instance or one of the public servers.",
					server_url: "Base URL of your custom DBF server (for example http://127.0.0.1:8092 when using the local add-on).",
					station: "Station name, EVA ID, or backend-specific station identifier to monitor.",
					data_source: "Timetable backend to query. Use IRIS-TTS for Deutsche Bahn trains or select a regional transit provider.",
					next_departures: "Maximum number of upcoming departures exposed in the sensor attributes.",
					via_stations: "Only include trips that stop at these intermediate stations (comma-separated).",
					direction: "Only include departures heading to this final destination.",
					platforms: "Only include departures from these platforms (comma-separated, ranges like 5-7 allowed)."
				},
				title: "Add DB Infoscreen",
				description: "Configure your station connectivity."
			},
			station_search: {
				data: {
					station: "Station Name",
					data_source: "Data Source (Standard used for trains)"
				},
				dataDescriptions: {
					station: "Station name, EVA ID, or backend-specific station identifier to monitor.",
					data_source: "Timetable backend to query. Use IRIS-TTS for Deutsche Bahn trains or select a regional transit provider."
				},
				title: "Find your Station",
				description: "Please enter the name of your station (e.g. 'Berlin Hbf') and select the matching provider.\n\n**Tip**: For train stations (Deutsche Bahn, RE, S-Bahn), the default provider is usually correct. Only select a different provider if you are looking for local public transport (bus, tram, subway)."
			},
			choose: {
				data: {
					station: "Station",
					back: "← Back (Change Search / Data Source)"
				},
				dataDescriptions: {
					station: "Station name, EVA ID, or backend-specific station identifier to monitor.",
					back: "Return to the previous step to adjust your search term or data source."
				},
				title: "Select Station",
				description: "Please select the correct station from the list below.\n\n**Station not found?** If your station isn't listed, you can select 'Manual Entry' to configure it manually."
			},
			details: {
				data: {
					next_departures: "Number of Upcoming Departures to show",
					update_interval: "Update Interval (minutes)",
					walk_time: "Walk Time to Station (minutes)",
					advanced: "Show Advanced Options (Filter Settings / Special Handling)",
					paused: "Pause periodic updates (Stop data fetching)"
				},
				dataDescriptions: {
					next_departures: "Maximum number of upcoming departures exposed in the sensor attributes.",
					update_interval: "How often the integration fetches fresh timetable data from the API server (in minutes).",
					walk_time: "Minutes needed to walk to the station; used by the Leave Now alarm sensor.",
					advanced: "Enable to configure filters, deduplication, and additional display options during setup.",
					paused: "Temporarily stop periodic API requests while keeping the last known departure data."
				},
				title: "Configure Departure Board",
				description: "Configure options for **{station}**. If you need to fine-tune filters or advanced handling, please enable **Show Advanced Options**."
			},
			advanced: {
				data: {
					hidelowdelay: "Hide Low Delays (under 5 mins)",
					drop_late_trains: "Remove trains that are already gone",
					deduplicate_departures: "Filter out duplicate entries",
					detailed: "Show Detailed Information",
					past_60_minutes: "Include departures from the last 60 minutes",
					keep_route: "Keep full route details (intermediate stops)",
					keep_endstation: "Keep departure even if this is the end station",
					data_source: "Data Source (Backend)",
					offset: "Time Offset (HH:MM)",
					admode: "Display Mode (Arrival vs Departure)",
					platforms: "Filter by Platforms (comma separated, e.g. 1, 2, 5-7)",
					via_stations: "Filter by Via Stations (comma separated)",
					via_stations_logic: "Via Station Search Logic (AND = all must match, OR = at least one)",
					direction: "Filter by Final Destination",
					excluded_directions: "Exclude Final Destinations",
					ignored_train_types: "Ignored Train Types (e.g. 'ICE')",
					show_occupancy: "Show Occupancy Information (if available)",
					max_size_bytes: "Maximum JSON Size (Bytes)",
					exclude_cancelled: "Remove Cancelled Trains",
					favorite_trains: "Multiple Favorite Trains (comma separated e.g. 'ICE 1, RE 2')",
					deduplicate_key: "Custom Deduplication Key (e.g. ｛line｝ - Leave empty for default: ｛journeyID｝｛journeyId｝｛id｝｛key｝｛trainNumber｝)"
				},
				dataDescriptions: {
					hidelowdelay: "Treat minor delays under 5 minutes as on time to reduce visual noise.",
					drop_late_trains: "Exclude departures whose scheduled time has already passed.",
					deduplicate_departures: "Remove duplicate entries representing the same physical trip within a 2-minute window.",
					detailed: "Include extended trip details such as route stops, notices, and wagon order when provided by the API.",
					past_60_minutes: "Also include departures from the previous 60 minutes in the API query.",
					keep_route: "Preserve the full list of intermediate stops in departure attributes.",
					keep_endstation: "Include trips that terminate at this station instead of filtering them out.",
					data_source: "Timetable backend to query. Use IRIS-TTS for Deutsche Bahn trains or select a regional transit provider.",
					offset: "Shift the queried departure window forward using HH:MM format (for example 00:10).",
					admode: "Select whether to display departure times, arrival times, or the server's preferred mode.",
					platforms: "Only include departures from these platforms (comma-separated, ranges like 5-7 allowed).",
					via_stations: "Only include trips that stop at these intermediate stations (comma-separated).",
					via_stations_logic: "Match any listed via station (OR) or require every listed via station (AND).",
					direction: "Only include departures heading to this final destination.",
					excluded_directions: "Hide departures heading to these final destinations (comma-separated).",
					ignored_train_types: "Select train categories to exclude from this departure board.",
					show_occupancy: "Expose seat occupancy estimates when supplied by the backend.",
					max_size_bytes: "Upper limit for serialized departure attributes to stay within Home Assistant recorder limits.",
					exclude_cancelled: "Omit cancelled departures from the sensor list.",
					favorite_trains: "Comma-separated train numbers to highlight and prioritize in alerts and calendar options.",
					deduplicate_key: "Format template used to detect duplicate departures. Leave blank for the default journey key."
				},
				title: "Advanced Configuration",
				description: "Here you can fine-tune the sensor for **{station}**.\n\n**Deduplication**: Use this to filter out redundant entries for the same physical train (common with local transport like KVV). It compares departures within a 2-minute window based on the 'Key' below."
			},
			manual_config: {
				data: {
					data_source: "Data Source (Required)",
					next_departures: "Number of Upcoming Departures",
					update_interval: "Update Interval (minutes)",
					platforms: "Filter by Platforms",
					via_stations: "Filter by Via Stations",
					via_stations_logic: "Via Station Search Logic"
				},
				dataDescriptions: {
					data_source: "Timetable backend to query. Use IRIS-TTS for Deutsche Bahn trains or select a regional transit provider.",
					next_departures: "Maximum number of upcoming departures exposed in the sensor attributes.",
					update_interval: "How often the integration fetches fresh timetable data from the API server (in minutes).",
					platforms: "Only include departures from these platforms (comma-separated, ranges like 5-7 allowed).",
					via_stations: "Only include trips that stop at these intermediate stations (comma-separated).",
					via_stations_logic: "Match any listed via station (OR) or require every listed via station (AND)."
				},
				title: "Configure Custom Station",
				description: "Setting up **{station}**.\n\n⚠️ **Important**: Since this station was not found automatically with the selected provider, you **must verify the Data Source** below. For example, select 'MVV' for Munich local transport or 'VRN' for Rhein-Neckar."
			},
			hassio_confirm: {
				data: {},
				dataDescriptions: {},
				title: "Install official Add-on",
				description: "Do you want to install the official DBF (DB-Infoscreen) Add-on? This is the recommended way to run a local server on Home Assistant OS."
			},
			discovery_confirm: {
				data: {},
				dataDescriptions: {},
				title: "Discovered DBF (DB-Infoscreen)",
				description: "Discovered local DBF instance at {url}. Click Submit to proceed with station search."
			},
			reconfigure: {
				data: {
					station: "Station Name / ID",
					server_type: "Server Type",
					server_url: "Server URL/IP",
					data_source: "Data Source"
				},
				dataDescriptions: {
					station: "Station name, EVA ID, or backend-specific station identifier to monitor.",
					server_type: "Choose whether to connect to a self-hosted DBF instance or one of the public servers.",
					server_url: "Base URL of your custom DBF server (for example http://127.0.0.1:8092 when using the local add-on).",
					data_source: "Timetable backend to query. Use IRIS-TTS for Deutsche Bahn trains or select a regional transit provider."
				},
				title: "Reconfigure Departure Board",
				description: "Update the core settings for **{station}**. All other options (filters, display, advanced) remain unchanged and can be adjusted via the ⚙ Configure button."
			},
			privacy: {
				data: {
					privacy_accepted: "I understand and accept this data processing",
					sentinel_issues_opt_in: "Optional: Share redacted error & diagnostic reports via HA Sentinel",
					sentinel_analytics_opt_in: "Optional: Share anonymous usage counters via HA Sentinel"
				},
				dataDescriptions: {
					privacy_accepted: "Required confirmation that you reviewed how station queries and API requests are handled.",
					sentinel_issues_opt_in: "Optionally send redacted diagnostics and error reports to HA Sentinel if installed.",
					sentinel_analytics_opt_in: "Optionally share anonymous usage counts with HA Sentinel if installed."
				},
				title: "Data Processing & Privacy",
				description: "**{integration_name}** — Transparency Summary:\n\n- **Data processed:** {data_scope}\n- **External APIs / Data sources:** {external_apis}\n- **Destination:** {destination}\n- **Update frequency:** {frequency}\n- **Local storage:** {storage}\n\n{sentinel_status_hint}"
			},
			init: {
				data: {},
				dataDescriptions: {},
				title: "Options Menu"
			},
			general_options: {
				data: {
					next_departures: "Number of Upcoming Departures",
					update_interval: "Update Interval (minutes)",
					cache_ttl: "Cache TTL (seconds)",
					offset: "Offset (HH:MM)",
					walk_time: "Walk Time to Station (minutes)",
					paused: "Pause periodic updates (Stop data fetching)",
					calendar_event_duration: "Calendar Event Duration (minutes)",
					calendar_only_favorites: "Calendar: Only include favorite trains",
					calendar_only_delayed: "Calendar: Only include delayed trains"
				},
				dataDescriptions: {
					next_departures: "Maximum number of upcoming departures exposed in the sensor attributes.",
					update_interval: "How often the integration fetches fresh timetable data from the API server (in minutes).",
					cache_ttl: "How long identical API responses are reused across entries before refetching (in seconds).",
					offset: "Shift the queried departure window forward using HH:MM format (for example 00:10).",
					walk_time: "Minutes needed to walk to the station; used by the Leave Now alarm sensor.",
					paused: "Temporarily stop periodic API requests while keeping the last known departure data.",
					calendar_event_duration: "Duration in minutes assigned to each generated calendar departure event.",
					calendar_only_favorites: "Limit calendar events to trains listed in Favorite Trains.",
					calendar_only_delayed: "Limit calendar events to departures that are currently delayed."
				},
				title: "General Settings",
				description: "Configure basic update and query settings."
			},
			server_options: {
				data: {
					server_type: "Server Type",
					server_url: "Server URL"
				},
				dataDescriptions: {
					server_type: "Choose whether to connect to a self-hosted DBF instance or one of the public servers.",
					server_url: "Base URL of your custom DBF server (for example http://127.0.0.1:8092 when using the local add-on)."
				},
				title: "Server Settings",
				description: "Configure the API server to use for this station."
			},
			filter_options: {
				data: {
					platforms: "Platforms",
					via_stations: "Via Stations",
					via_stations_logic: "Via Station Search Logic",
					direction: "Direction",
					excluded_directions: "Excluded Directions",
					ignored_train_types: "Ignored Train Types",
					exclude_cancelled: "Exclude Cancelled Trains",
					favorite_trains: "Multiple Favorite Trains (comma separated e.g. 'ICE 1, RE 2')"
				},
				dataDescriptions: {
					platforms: "Only include departures from these platforms (comma-separated, ranges like 5-7 allowed).",
					via_stations: "Only include trips that stop at these intermediate stations (comma-separated).",
					via_stations_logic: "Match any listed via station (OR) or require every listed via station (AND).",
					direction: "Only include departures heading to this final destination.",
					excluded_directions: "Hide departures heading to these final destinations (comma-separated).",
					ignored_train_types: "Select train categories to exclude from this departure board.",
					exclude_cancelled: "Omit cancelled departures from the sensor list.",
					favorite_trains: "Comma-separated train numbers to highlight and prioritize in alerts and calendar options."
				},
				title: "Filter Settings",
				description: "Filter departures by direction, platform, or train type."
			},
			display_options: {
				data: {
					detailed: "Detailed Information",
					enable_text_view: "Enable Simplified Text View",
					text_view_template: "Template for Simplified Text View",
					admode: "Display Mode",
					hidelowdelay: "Hide Low Delay",
					show_occupancy: "Show Occupancy Information"
				},
				dataDescriptions: {
					detailed: "Include extended trip details such as route stops, notices, and wagon order when provided by the API.",
					enable_text_view: "Add a formatted next_departures_text attribute for dashboards and voice assistants.",
					text_view_template: "Python format template for each line in next_departures_text.",
					admode: "Select whether to display departure times, arrival times, or the server's preferred mode.",
					hidelowdelay: "Treat minor delays under 5 minutes as on time to reduce visual noise.",
					show_occupancy: "Expose seat occupancy estimates when supplied by the backend."
				},
				title: "Display Settings",
				description: "Configure how the data is displayed."
			},
			advanced_options: {
				data: {
					deduplicate_departures: "Deduplicate Departures",
					keep_route: "Keep Route Details",
					keep_endstation: "Keep Endstation",
					drop_late_trains: "Drop Late Trains",
					past_60_minutes: "Include Past 60 Minutes",
					data_source: "Data Source",
					deduplicate_key: "Custom Deduplication Key (e.g. ｛line｝ - Leave empty for default: ｛journeyID｝｛journeyId｝｛id｝｛key｝｛trainNumber｝)",
					max_size_bytes: "Maximum JSON Size (Bytes)"
				},
				dataDescriptions: {
					deduplicate_departures: "Remove duplicate entries representing the same physical trip within a 2-minute window.",
					keep_route: "Preserve the full list of intermediate stops in departure attributes.",
					keep_endstation: "Include trips that terminate at this station instead of filtering them out.",
					drop_late_trains: "Exclude departures whose scheduled time has already passed.",
					past_60_minutes: "Also include departures from the previous 60 minutes in the API query.",
					data_source: "Timetable backend to query. Use IRIS-TTS for Deutsche Bahn trains or select a regional transit provider.",
					deduplicate_key: "Format template used to detect duplicate departures. Leave blank for the default journey key.",
					max_size_bytes: "Upper limit for serialized departure attributes to stay within Home Assistant recorder limits."
				},
				title: "Advanced Settings",
				description: "Advanced configuration for API and data handling.\n\n**Deduplication**: Filters out redundant entries for the same physical train using the 'Key' below as a unique identifier. Entries within 2 minutes of each other with the same key are merged."
			}
		},
		flatLabels: {
			server_type: "Server Type",
			server_url: "Server URL",
			station: "Station Name / ID",
			data_source: "Data Source",
			back: "← Back (Change Search / Data Source)",
			next_departures: "Number of Upcoming Departures",
			update_interval: "Update Interval (minutes)",
			walk_time: "Walk Time to Station (minutes)",
			advanced: "Show Advanced Options (Filter Settings / Special Handling)",
			paused: "Pause periodic updates (Stop data fetching)",
			hidelowdelay: "Hide Low Delay",
			drop_late_trains: "Drop Late Trains",
			deduplicate_departures: "Deduplicate Departures",
			detailed: "Detailed Information",
			past_60_minutes: "Include Past 60 Minutes",
			keep_route: "Keep Route Details",
			keep_endstation: "Keep Endstation",
			offset: "Offset (HH:MM)",
			admode: "Display Mode",
			platforms: "Platforms",
			via_stations: "Via Stations",
			via_stations_logic: "Via Station Search Logic",
			direction: "Direction",
			excluded_directions: "Excluded Directions",
			ignored_train_types: "Ignored Train Types",
			show_occupancy: "Show Occupancy Information",
			max_size_bytes: "Maximum JSON Size (Bytes)",
			exclude_cancelled: "Exclude Cancelled Trains",
			favorite_trains: "Multiple Favorite Trains (comma separated e.g. 'ICE 1, RE 2')",
			deduplicate_key: "Custom Deduplication Key (e.g. ｛line｝ - Leave empty for default: ｛journeyID｝｛journeyId｝｛id｝｛key｝｛trainNumber｝)",
			privacy_accepted: "I understand and accept this data processing",
			sentinel_issues_opt_in: "Optional: Share redacted error & diagnostic reports via HA Sentinel",
			sentinel_analytics_opt_in: "Optional: Share anonymous usage counters via HA Sentinel",
			cache_ttl: "Cache TTL (seconds)",
			calendar_event_duration: "Calendar Event Duration (minutes)",
			calendar_only_favorites: "Calendar: Only include favorite trains",
			calendar_only_delayed: "Calendar: Only include delayed trains",
			enable_text_view: "Enable Simplified Text View",
			text_view_template: "Template for Simplified Text View"
		},
		flatDescriptions: {
			server_type: "Choose whether to connect to a self-hosted DBF instance or one of the public servers.",
			server_url: "Base URL of your custom DBF server (for example http://127.0.0.1:8092 when using the local add-on).",
			station: "Station name, EVA ID, or backend-specific station identifier to monitor.",
			data_source: "Timetable backend to query. Use IRIS-TTS for Deutsche Bahn trains or select a regional transit provider.",
			back: "Return to the previous step to adjust your search term or data source.",
			next_departures: "Maximum number of upcoming departures exposed in the sensor attributes.",
			update_interval: "How often the integration fetches fresh timetable data from the API server (in minutes).",
			walk_time: "Minutes needed to walk to the station; used by the Leave Now alarm sensor.",
			advanced: "Enable to configure filters, deduplication, and additional display options during setup.",
			paused: "Temporarily stop periodic API requests while keeping the last known departure data.",
			hidelowdelay: "Treat minor delays under 5 minutes as on time to reduce visual noise.",
			drop_late_trains: "Exclude departures whose scheduled time has already passed.",
			deduplicate_departures: "Remove duplicate entries representing the same physical trip within a 2-minute window.",
			detailed: "Include extended trip details such as route stops, notices, and wagon order when provided by the API.",
			past_60_minutes: "Also include departures from the previous 60 minutes in the API query.",
			keep_route: "Preserve the full list of intermediate stops in departure attributes.",
			keep_endstation: "Include trips that terminate at this station instead of filtering them out.",
			offset: "Shift the queried departure window forward using HH:MM format (for example 00:10).",
			admode: "Select whether to display departure times, arrival times, or the server's preferred mode.",
			platforms: "Only include departures from these platforms (comma-separated, ranges like 5-7 allowed).",
			via_stations: "Only include trips that stop at these intermediate stations (comma-separated).",
			via_stations_logic: "Match any listed via station (OR) or require every listed via station (AND).",
			direction: "Only include departures heading to this final destination.",
			excluded_directions: "Hide departures heading to these final destinations (comma-separated).",
			ignored_train_types: "Select train categories to exclude from this departure board.",
			show_occupancy: "Expose seat occupancy estimates when supplied by the backend.",
			max_size_bytes: "Upper limit for serialized departure attributes to stay within Home Assistant recorder limits.",
			exclude_cancelled: "Omit cancelled departures from the sensor list.",
			favorite_trains: "Comma-separated train numbers to highlight and prioritize in alerts and calendar options.",
			deduplicate_key: "Format template used to detect duplicate departures. Leave blank for the default journey key.",
			privacy_accepted: "Required confirmation that you reviewed how station queries and API requests are handled.",
			sentinel_issues_opt_in: "Optionally send redacted diagnostics and error reports to HA Sentinel if installed.",
			sentinel_analytics_opt_in: "Optionally share anonymous usage counts with HA Sentinel if installed.",
			cache_ttl: "How long identical API responses are reused across entries before refetching (in seconds).",
			calendar_event_duration: "Duration in minutes assigned to each generated calendar departure event.",
			calendar_only_favorites: "Limit calendar events to trains listed in Favorite Trains.",
			calendar_only_delayed: "Limit calendar events to departures that are currently delayed.",
			enable_text_view: "Add a formatted next_departures_text attribute for dashboards and voice assistants.",
			text_view_template: "Python format template for each line in next_departures_text."
		}
	}
}, ae = "faserf-theme", oe = "faserf-oled", se = "data-faserf-eco", ce = "data-faserf-brand", le = "data-faserf-theme", ue = "data-faserf-oled", de = [
	"faserf_addon_theme",
	"faserf_theme",
	"faserf-theme-pref",
	"theme"
];
function fe(e) {
	if (!e) return null;
	let t = e.trim().toLowerCase();
	return t === "auto" ? { theme: "auto" } : t === "light" ? {
		theme: "light",
		oled: !1
	} : t === "dark" ? { theme: "dark" } : t === "glass" ? {
		theme: "dark",
		oled: !1
	} : t === "minimal" ? {
		theme: "light",
		oled: !1
	} : t === "oled" ? {
		theme: "dark",
		oled: !0
	} : null;
}
function pe(e) {
	try {
		return globalThis.localStorage?.getItem(e) ?? null;
	} catch {
		return null;
	}
}
function me(e, t) {
	try {
		globalThis.localStorage?.setItem(e, t);
	} catch {}
}
function he(e) {
	let t = e.trim().toLowerCase();
	if (!t) return null;
	let n = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t);
	if (n) {
		let e = n[1], t = e.length === 3 ? e.split("").map((e) => e + e).join("") : e, r = Number.parseInt(t.slice(0, 2), 16) / 255, i = Number.parseInt(t.slice(2, 4), 16) / 255, a = Number.parseInt(t.slice(4, 6), 16) / 255;
		return .2126 * r + .7152 * i + .0722 * a;
	}
	let r = /^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/.exec(t);
	if (r) {
		let e = Number(r[1]) / 255, t = Number(r[2]) / 255, n = Number(r[3]) / 255;
		return .2126 * e + .7152 * t + .0722 * n;
	}
	let i = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)/.exec(t);
	if (i) {
		let e = i[2] === "%" ? Number(i[1]) / 100 : Number(i[1]);
		return Math.max(0, Math.min(1, e * e));
	}
	let a = /^hsla?\(\s*[\d.]+(?:deg|rad|turn|grad)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/.exec(t);
	if (a) {
		let e = Number(a[2]) / 100;
		return Math.max(0, Math.min(1, e));
	}
	return null;
}
function ge(e, t) {
	if (typeof e?.themes?.darkMode == "boolean") return e.themes.darkMode;
	let n = t ?? globalThis.document?.documentElement;
	if (n && typeof globalThis.getComputedStyle == "function") {
		let e = he(globalThis.getComputedStyle(n).getPropertyValue("--primary-background-color"));
		if (e !== null) return e < .5;
	}
	return null;
}
function _e(e, t, n) {
	if (e === "light") return "light";
	if (e === "dark") return "dark";
	let r = ge(t, n);
	return r === null ? typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark" : r ? "dark" : "light";
}
function et(e = globalThis.document?.documentElement ?? null) {
	let t = pe(ae), n = pe(oe), r = fe(t);
	if (r) {
		let e = n === "1" || n !== "0" && !!r.oled;
		return t !== r.theme && me(ae, r.theme), n === null && r.oled !== void 0 && me(oe, e ? "1" : "0"), {
			theme: r.theme,
			oled: e
		};
	}
	for (let e of de) {
		let t = fe(pe(e));
		if (t) {
			let e = !!t.oled;
			return me(ae, t.theme), me(oe, e ? "1" : "0"), {
				theme: t.theme,
				oled: e
			};
		}
	}
	let i = fe(e?.getAttribute("data-faserf-theme"));
	if (i) {
		let e = !!i.oled;
		return me(ae, i.theme), me(oe, e ? "1" : "0"), {
			theme: i.theme,
			oled: e
		};
	}
	return {
		theme: "auto",
		oled: n === "1"
	};
}
function tt(e, t, n) {
	let r = n?.root ?? globalThis.document?.documentElement ?? null, i = _e(e, n?.hass, r), a = i === "dark" && t;
	return n?.persist !== !1 && (me(ae, e), me(oe, t ? "1" : "0")), r && (r.setAttribute(le, e), r.style.colorScheme = i, a ? r.setAttribute(ue, "") : r.removeAttribute(ue), n?.eco && r.setAttribute(se, n.eco), n?.brand && r.setAttribute(ce, n.brand), r.dispatchEvent(new CustomEvent("faserf:theme-change", {
		bubbles: !0,
		detail: {
			theme: e,
			oled: t,
			resolved: i
		}
	}))), {
		theme: e,
		oled: t,
		resolved: i
	};
}
function nt(e, t) {
	if (typeof globalThis.matchMedia != "function") return () => void 0;
	let n = globalThis.matchMedia("(prefers-color-scheme: light)"), r = () => {
		let n = et(t?.root);
		n.theme === "auto" && e(tt("auto", n.oled, {
			root: t?.root,
			hass: t?.hass,
			persist: !1
		}));
	};
	return n.addEventListener?.("change", r), () => n.removeEventListener?.("change", r);
}
function E(e) {
	if (e && typeof e == "string") try {
		return Intl.getCanonicalLocales(e.replace("_", "-"))[0];
	} catch {}
}
function rt(e) {
	if (typeof e == "string") return E(e) ?? rt();
	let t = e ?? {}, n = t.hass ?? (t.locale && typeof t.locale == "object" ? t : void 0), r = [
		typeof t.locale == "string" ? t.locale : void 0,
		n?.locale && typeof n.locale == "object" ? n.locale.language : void 0,
		n?.language ?? (typeof t.language == "string" ? t.language : void 0),
		typeof document < "u" ? document.documentElement?.lang : void 0,
		typeof navigator < "u" ? navigator.language : void 0
	];
	for (let e of r) {
		let t = E(e);
		if (t) return t;
	}
	return "en";
}
function it(e) {
	return e == null ? !0 : typeof e == "string" ? e.trim() === "" : typeof e == "number" ? !Number.isFinite(e) : e instanceof Date && Number.isNaN(e.getTime());
}
function at(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "bigint") return Number(e);
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	return null;
}
function ot(e) {
	if (e == null || e === "") return null;
	let t = e instanceof Date ? e : new Date(e);
	return Number.isNaN(t.getTime()) ? null : t;
}
function st(e) {
	let { locale: t, hass: n, fallback: r, ...i } = e ?? {};
	return {
		locale: rt({
			locale: t,
			hass: n
		}),
		fallback: r ?? "—",
		intl: i
	};
}
function D(e, t) {
	let { locale: n, fallback: r, intl: i } = st(t), a = at(e);
	if (a === null) return r;
	try {
		return new Intl.NumberFormat(n, {
			maximumFractionDigits: 2,
			...i
		}).format(a);
	} catch {
		return String(a);
	}
}
function ct(e, t) {
	return D(e, {
		style: "percent",
		maximumFractionDigits: 1,
		...t
	});
}
function lt(e, t) {
	let { locale: n, fallback: r, intl: i } = st(t), a = ot(e);
	if (!a) return r;
	let o = Object.keys(i).some((e) => e !== "timeZone" && e !== "hour12");
	try {
		return new Intl.DateTimeFormat(n, o ? i : {
			dateStyle: "medium",
			...i
		}).format(a);
	} catch {
		return a.toISOString();
	}
}
function ut(e, t) {
	return lt(e, {
		dateStyle: "medium",
		timeStyle: "short",
		...t
	});
}
var O = [
	["year", 31536e3],
	["month", 2592e3],
	["week", 604800],
	["day", 86400],
	["hour", 3600],
	["minute", 60],
	["second", 1]
];
function dt(e, t) {
	let { locale: n, fallback: r } = st(t), i = ot(e), a = ot(t?.now ?? Date.now());
	if (!i || !a) return r;
	let o = Math.round((i.getTime() - a.getTime()) / 1e3), s = Math.abs(o), [c, l] = O.find(([, e]) => s >= e) ?? ["second", 1];
	try {
		return new Intl.RelativeTimeFormat(n, {
			numeric: t?.numeric ?? "auto",
			style: t?.style ?? "long"
		}).format(Math.round(o / l), c);
	} catch {
		return ut(i, {
			locale: n,
			fallback: r
		});
	}
}
function k(e, t) {
	let n = t?.fallback ?? "—";
	if (it(e)) return n;
	if (typeof e == "string") {
		let t = e.trim();
		return t === "undefined" || t === "null" || t === "NaN" || t === "Invalid Date" || t === "[object Object]" ? n : e;
	}
	if (typeof e == "number" || typeof e == "bigint") return D(e, t);
	if (typeof e == "boolean") return e ? "✓" : "✗";
	if (e instanceof Date) return ut(e, t);
	if (Array.isArray(e)) {
		let r = e.map((e) => k(e, {
			...t,
			fallback: ""
		})).filter(Boolean);
		return r.length ? r.join(", ") : n;
	}
	if (typeof e == "object") {
		let r = e;
		for (let e of [
			"label",
			"name",
			"title",
			"value",
			"state"
		]) if (e in r && !it(r[e]) && typeof r[e] != "object") return k(r[e], t);
		let i = e.toString;
		if (i && i !== Object.prototype.toString) {
			let t = String(e);
			return t && t !== "[object Object]" ? t : n;
		}
		return n;
	}
	return n;
}
function ft(e, t = "Unexpected error") {
	if (it(e)) return t;
	if (typeof e == "string") return e;
	if (e instanceof Error) return e.message || e.name || t;
	if (typeof e == "object") {
		let t = e;
		for (let e of [
			"message",
			"error",
			"detail",
			"statusText",
			"reason"
		]) {
			let n = t[e];
			if (typeof n == "string" && n.trim()) return n;
			if (n && typeof n == "object") {
				let e = ft(n, "");
				if (e) return e;
			}
		}
		if (typeof t.status == "number") return `HTTP ${t.status}`;
	}
	return k(e, { fallback: t });
}
// ../../repo-template/frontend-template/node_modules/lit-html/lit-html.js
var pt = globalThis, mt = (e) => e, ht = pt.trustedTypes, gt = ht ? ht.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, _t = "$lit$", en = `lit$${Math.random().toFixed(9).slice(2)}$`, tn = "?" + en, nn = `<${tn}>`, rn = document, an = () => rn.createComment(""), on = (e) => e === null || typeof e != "object" && typeof e != "function", sn = Array.isArray, cn = (e) => sn(e) || typeof e?.[Symbol.iterator] == "function", ln = "[ 	\n\f\r]", un = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, dn = /-->/g, fn = />/g, pn = RegExp(`>|${ln}(?:([^\\s"'>=/]+)(${ln}*=${ln}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), mn = /'/g, hn = /"/g, gn = /^(?:script|style|textarea|title)$/i, _n = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), A = _n(1), er = _n(2), tr = Symbol.for("lit-noChange"), j = Symbol.for("lit-nothing"), nr = /* @__PURE__ */ new WeakMap(), rr = rn.createTreeWalker(rn, 129);
function ir(e, t) {
	if (!sn(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return gt === void 0 ? t : gt.createHTML(t);
}
var ar = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = un;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === un ? c[1] === "!--" ? o = dn : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = pn) : (gn.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = pn) : o = fn : o === pn ? c[0] === ">" ? (o = i ?? un, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? pn : c[3] === "\"" ? hn : mn) : o === hn || o === mn ? o = pn : o === dn || o === fn ? o = un : (o = pn, i = void 0);
		let d = o === pn && e[t + 1].startsWith("/>") ? " " : "";
		a += o === un ? n + nn : l >= 0 ? (r.push(s), n.slice(0, l) + _t + n.slice(l) + en + d) : n + en + (l === -2 ? t : d);
	}
	return [ir(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, or = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ar(t, n);
		if (this.el = e.createElement(l, r), rr.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = rr.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(_t)) {
					let t = u[o++], n = i.getAttribute(e).split(en), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ur : r[1] === "?" ? dr : r[1] === "@" ? fr : M
					}), i.removeAttribute(e);
				} else e.startsWith(en) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (gn.test(i.tagName)) {
					let e = i.textContent.split(en), t = e.length - 1;
					if (t > 0) {
						i.textContent = ht ? ht.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], an()), rr.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], an());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === tn) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(en, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += en.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = rn.createElement("template");
		return n.innerHTML = e, n;
	}
};
function sr(e, t, n = e, r) {
	if (t === tr) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = on(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = sr(e, i._$AS(e, t.values), i, r)), t;
}
var cr = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? rn).importNode(t, !0);
		rr.currentNode = r;
		let i = rr.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new lr(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new pr(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = rr.nextNode(), a++);
		}
		return rr.currentNode = rn, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, lr = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = j, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = sr(this, e, t), on(e) ? e === j || e == null || e === "" ? (this._$AH !== j && this._$AR(), this._$AH = j) : e !== this._$AH && e !== tr && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? cn(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== j && on(this._$AH) ? this._$AA.nextSibling.data = e : this.T(rn.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = or.createElement(ir(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new cr(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = nr.get(e.strings);
		return t === void 0 && nr.set(e.strings, t = new or(e)), t;
	}
	k(t) {
		sn(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(an()), this.O(an()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = mt(e).nextSibling;
			mt(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, M = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = j, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = j;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = sr(this, e, t, 0), (a = !on(e) || e !== this._$AH && e !== tr) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = sr(this, r[n + o], t, o)) === tr && (s = this._$AH[o]), a ||= !on(s) || s !== this._$AH[o], s === j ? e = j : e !== j && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === j ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ur = class extends M {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === j ? void 0 : e;
	}
}, dr = class extends M {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== j);
	}
}, fr = class extends M {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = sr(this, e, t, 0) ?? j) === tr) return;
		let n = this._$AH, r = e === j && n !== j || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== j && (n === j || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, pr = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		sr(this, e);
	}
};
(0, pt.litHtmlPolyfillSupport)?.(or, lr), (pt.litHtmlVersions ??= []).push("3.3.3");
var mr = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new lr(t.insertBefore(an(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, hr = globalThis, N = class extends S {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = mr(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return tr;
	}
};
N._$litElement$ = !0, N.finalized = !0, hr.litElementHydrateSupport?.({ LitElement: N }), (0, hr.litElementPolyfillSupport)?.({ LitElement: N }), (hr.litElementVersions ??= []).push("4.2.2");
// ../../repo-template/frontend-template/ui-core/dist/components/states.js
var gr, _r, ei, ti = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, P = class extends N {
	constructor() {
		super(...arguments), this.heading = "No data available", this.description = "", this.actionLabel = "";
	}
	render() {
		return A`
      <div class="wrap" role="status" data-faserf-empty>
        <h3>${this.heading}</h3>
        ${this.description ? A`<p>${this.description}</p>` : null}
        <slot></slot>
        ${this.actionLabel ? A`
              <button
                type="button"
                @click=${() => this.dispatchEvent(new CustomEvent("action", {
			bubbles: !0,
			composed: !0
		}))}
              >
                ${this.actionLabel}
              </button>
            ` : null}
      </div>
    `;
	}
};
gr = P, gr.styles = s`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-2xl, 2.5rem) var(--faserf-space-md, 1rem);
      border: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, transparent);
      color: var(--faserf-text-muted, #94a3b8);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 600;
      color: var(--faserf-text, #f3f6fb);
    }
    p {
      margin: 0;
      max-width: 44ch;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    button {
      margin-top: var(--faserf-space-xs, 0.5rem);
      appearance: none;
      border: 1px solid transparent;
      border-radius: var(--faserf-radius-full, 999px);
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-lg, 1.25rem);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, ti([C({ type: String })], P.prototype, "heading", void 0), ti([C({ type: String })], P.prototype, "description", void 0), ti([C({
	type: String,
	attribute: "action-label"
})], P.prototype, "actionLabel", void 0);
var ni = class extends N {
	constructor() {
		super(...arguments), this.heading = "Something went wrong", this.message = "", this.retryLabel = "Retry", this.hideRetry = !1;
	}
	_onRetry() {
		this.dispatchEvent(new CustomEvent("retry", {
			bubbles: !0,
			composed: !0
		})), this.dispatchEvent(new CustomEvent("faserf-retry", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		return A`
      <div class="wrap" role="alert" data-faserf-error>
        <h3>${this.heading}</h3>
        ${this.message ? A`<p>${this.message}</p>` : null}
        <slot></slot>
        ${this.hideRetry ? null : A`<button type="button" data-retry-btn @click=${this._onRetry}>${this.retryLabel}</button>`}
      </div>
    `;
	}
};
_r = ni, _r.styles = s`
    :host {
      display: block;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-xl, 2rem) var(--faserf-space-md, 1rem);
      border: 1px solid color-mix(in oklch, var(--faserf-err, #ef4444) 40%, transparent);
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.08));
      color: var(--faserf-text, #f3f6fb);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
      color: var(--faserf-err, #ef4444);
    }
    p {
      margin: 0;
      max-width: 48ch;
      font-size: var(--faserf-text-sm, 0.875rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    button {
      margin-top: var(--faserf-space-xs, 0.5rem);
      appearance: none;
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      border-radius: var(--faserf-radius-full, 999px);
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-lg, 1.25rem);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, ti([C({ type: String })], ni.prototype, "heading", void 0), ti([C({ type: String })], ni.prototype, "message", void 0), ti([C({
	type: String,
	attribute: "retry-label"
})], ni.prototype, "retryLabel", void 0), ti([C({
	type: Boolean,
	attribute: "hide-retry"
})], ni.prototype, "hideRetry", void 0);
var ri = class extends N {
	constructor() {
		super(...arguments), this.count = 3, this.height = "1.25rem", this.label = "Loading…";
	}
	render() {
		let e = Array.from({ length: Math.max(1, this.count) });
		return A`
      <div class="stack" role="status" aria-busy="true" aria-label=${this.label} data-faserf-skeleton>
        ${e.map(() => A`<div class="bar" style=${`--skeleton-height:${this.height}`}></div>`)}
      </div>
    `;
	}
};
ei = ri, ei.styles = s`
    :host {
      display: block;
    }
    .stack {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    .bar {
      position: relative;
      overflow: hidden;
      border-radius: var(--faserf-radius-sm, 10px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.14));
      height: var(--skeleton-height, 1.25rem);
    }
    .bar::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(
        90deg,
        transparent 0%,
        color-mix(in oklch, var(--faserf-text, #ffffff) 12%, transparent) 50%,
        transparent 100%
      );
      animation: shimmer 1.35s var(--faserf-ease-standard, ease) infinite;
    }
    @keyframes shimmer {
      from {
        transform: translate3d(-100%, 0, 0);
      }
      to {
        transform: translate3d(100%, 0, 0);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .bar::after {
        animation: none;
      }
    }
  `, ti([C({ type: Number })], ri.prototype, "count", void 0), ti([C({ type: String })], ri.prototype, "height", void 0), ti([C({ type: String })], ri.prototype, "label", void 0), customElements.get("faserf-empty-state") || customElements.define("faserf-empty-state", P), customElements.get("faserf-error-state") || customElements.define("faserf-error-state", ni), customElements.get("faserf-skeleton") || customElements.define("faserf-skeleton", ri);
// ../../repo-template/frontend-template/ui-core/dist/view-state.js
function ii(e) {
	if (!e || typeof e != "object") return !1;
	let t = e.status;
	return t === "loading" || t === "empty" || t === "error" || t === "data";
}
function ai(e) {
	return it(e) ? !0 : Array.isArray(e) ? e.length === 0 : e instanceof Map || e instanceof Set ? e.size === 0 : typeof e == "object" && Object.getPrototypeOf(e) === Object.prototype && Object.keys(e).length === 0;
}
function oi(e) {
	if (ii(e)) return e.status === "error" ? {
		...e,
		message: e.message || ft(e.error)
	} : e;
	if (e.loading) return { status: "loading" };
	if (e.error !== null && e.error !== void 0 && e.error !== "") return {
		status: "error",
		error: e.error,
		message: ft(e.error),
		heading: e.errorHeading,
		retryLabel: e.retryLabel
	};
	let t = e.data;
	return t == null || (e.isEmpty ? e.isEmpty(t) : ai(t)) ? {
		status: "empty",
		heading: e.emptyHeading,
		description: e.emptyDescription,
		actionLabel: e.emptyActionLabel
	} : {
		status: "data",
		data: t
	};
}
function si(e, t) {
	let n = oi(e);
	switch (n.status) {
		case "loading": return t.loading();
		case "error": return t.error(n.message, n);
		case "empty": return t.empty(n);
		case "data": return t.data(n.data);
	}
}
function ci(e, t) {
	return si(e, {
		loading: () => A`
      <faserf-skeleton
        .count=${t.skeletonCount ?? 3}
        .height=${t.skeletonHeight ?? "1.25rem"}
        .label=${t.skeletonLabel ?? "Loading…"}
      ></faserf-skeleton>
    `,
		error: (e, n) => A`
      <faserf-error-state
        .heading=${n.heading ?? t.errorHeading ?? "Something went wrong"}
        .message=${e}
        .retryLabel=${n.retryLabel ?? t.retryLabel ?? "Retry"}
        ?hide-retry=${!t.onRetry}
        @retry=${() => t.onRetry?.()}
      ></faserf-error-state>
    `,
		empty: (e) => A`
      <faserf-empty-state
        .heading=${e.heading ?? t.emptyHeading ?? "No data available"}
        .description=${e.description ?? t.emptyDescription ?? ""}
        .actionLabel=${e.actionLabel ?? t.emptyActionLabel ?? ""}
        @action=${() => t.onEmptyAction?.()}
      ></faserf-empty-state>
    `,
		data: (e) => t.renderData(e)
	});
}
// ../../repo-template/frontend-template/ui-core/dist/tokens.generated.js
var li = {
	snappy: {
		cssVar: "--faserf-spring-snappy",
		linear: "linear(0, 0.0085 1.7%, 0.0318 3.3%, 0.1101 6.7%, 0.5267 19.2%, 0.7155 25.8%, 0.8516 32.5%, 0.9387 39.2%, 0.9921 46.7%, 1.0096 51.7%, 1.0177 56.7%, 1.019 65.8%, 1)",
		durationMs: 356
	},
	fluid: {
		cssVar: "--faserf-spring-fluid",
		linear: "linear(0, 0.0194 2.5%, 0.0901 5.8%, 0.5185 19.2%, 0.6956 25.8%, 0.8229 32.5%, 0.9062 39.2%, 0.9407 43.3%, 0.965 47.5%, 0.9841 52.5%, 0.9967 58.3%, 1.005 71.7%, 1)",
		durationMs: 468
	},
	bouncy: {
		cssVar: "--faserf-spring-bouncy",
		linear: "linear(0, 0.0279 2.5%, 0.1319 5.8%, 0.6487 16.7%, 0.8779 22.5%, 1.0082 27.5%, 1.08 32.5%, 1.104 36.7%, 1.1031 41.7%, 1.0181 60%, 0.993 70%, 0.9889 80%, 1)",
		durationMs: 484
	},
	playerSheet: {
		cssVar: "--faserf-spring-player-sheet",
		linear: "linear(0, 0.0209 2.5%, 0.0726 5%, 0.4553 17.5%, 0.627 24.2%, 0.7536 30.8%, 0.85 38.3%, 0.8937 43.3%, 0.9252 48.3%, 0.9509 54.2%, 0.968 60%, 0.9896 75%, 1)",
		durationMs: 630
	},
	tabPill: {
		cssVar: "--faserf-spring-tab-pill",
		linear: "linear(0, 0.0076 1.7%, 0.0285 3.3%, 0.1005 6.7%, 0.5608 20.8%, 0.7464 27.5%, 0.8811 34.2%, 0.9673 40.8%, 0.995 44.2%, 1.0183 48.3%, 1.0316 52.5%, 1.038 57.5%, 1.0356 65%, 1)",
		durationMs: 426
	},
	spatialSnappy: {
		cssVar: "--faserf-spring-spatial-snappy",
		linear: "linear(0, 0.0034 0.8%, 0.0284 2.5%, 0.1332 5.8%, 0.6399 16.7%, 0.8329 21.7%, 0.9672 26.7%, 1.0452 31.7%, 1.0756 35.8%, 1.0831 40.8%, 1.0718 45.8%, 1.0183 60%, 0.9998 68.3%, 0.993 80%, 1)",
		durationMs: 380
	},
	spatialStandard: {
		cssVar: "--faserf-spring-spatial-standard",
		linear: "linear(0, 0.0085 1.7%, 0.0317 3.3%, 0.1099 6.7%, 0.526 19.2%, 0.7148 25.8%, 0.851 32.5%, 0.9383 39.2%, 0.9919 46.7%, 1.0095 51.7%, 1.0177 56.7%, 1.0191 65.8%, 1)",
		durationMs: 416
	},
	spatialGentle: {
		cssVar: "--faserf-spring-spatial-gentle",
		linear: "linear(0, 0.0186 2.5%, 0.0863 5.8%, 0.4997 19.2%, 0.6738 25.8%, 0.8013 32.5%, 0.8873 39.2%, 0.9241 43.3%, 0.9552 48.3%, 0.9756 53.3%, 0.99 59.2%, 1.0022 73.3%, 1)",
		durationMs: 508
	},
	pressScale: {
		cssVar: "--faserf-spring-press-scale",
		linear: "linear(0, 0.0052 0.8%, 0.0436 2.5%, 0.1547 5%, 0.694 13.3%, 0.9213 17.5%, 1.0727 21.7%, 1.1113 23.3%, 1.1478 25.8%, 1.1623 28.3%, 1.1555 31.7%, 1.1294 35%, 1.0187 45.8%, 0.9917 50%, 0.9773 54.2%, 0.9747 60.8%, 1.003 81.7%, 1)",
		durationMs: 322
	},
	transportPress: {
		cssVar: "--faserf-spring-transport-press",
		linear: "linear(0, 0.0034 0.8%, 0.0282 2.5%, 0.1329 5.8%, 0.6454 16.7%, 0.8425 21.7%, 0.9796 26.7%, 1.0587 31.7%, 1.0884 35.8%, 1.0945 40%, 1.0826 45%, 1.018 60%, 0.9977 68.3%, 0.991 79.2%, 1)",
		durationMs: 378
	},
	nextKick: {
		cssVar: "--faserf-spring-next-kick",
		linear: "linear(0, 0.0052 0.8%, 0.043 2.5%, 0.1522 5%, 0.6793 13.3%, 0.9017 17.5%, 1.0515 21.7%, 1.1285 25.8%, 1.1474 29.2%, 1.1395 32.5%, 1.0177 46.7%, 0.9943 50.8%, 0.9818 55%, 0.979 61.7%, 1.0023 83.3%, 1)",
		durationMs: 534
	},
	glyphSwap: {
		cssVar: "--faserf-spring-glyph-swap",
		linear: "linear(0, 0.0049 0.8%, 0.0411 2.5%, 0.1453 5%, 0.6958 14.2%, 0.8991 18.3%, 1.035 22.5%, 1.106 26.7%, 1.1255 30%, 1.1215 33.3%, 1.0178 48.3%, 0.9987 52.5%, 0.9867 57.5%, 0.9846 64.2%, 1.0011 85.8%, 1)",
		durationMs: 608
	},
	pauseShrink: {
		cssVar: "--faserf-spring-pause-shrink",
		linear: "linear(0, 0.008 1.7%, 0.0301 3.3%, 0.1052 6.7%, 0.5437 20%, 0.7307 26.7%, 0.866 33.3%, 0.9525 40%, 0.9807 43.3%, 1.0047 47.5%, 1.019 51.7%, 1.027 56.7%, 1.0268 65%, 1)",
		durationMs: 556
	},
	navRepulsion: {
		cssVar: "--faserf-spring-nav-repulsion",
		linear: "linear(0, 0.0415 1.7%, 0.1519 3.3%, 1.0837 12.5%, 1.2326 15%, 1.3018 17.5%, 1.3081 19.2%, 1.2885 20.8%, 0.9827 30.8%, 0.9331 33.3%, 0.9139 35%, 0.9052 36.7%, 0.9137 40%, 1.0026 49.2%, 1.019 51.7%, 1.029 55%, 1.0256 59.2%, 1.0001 67.5%, 0.9917 72.5%, 1.0025 90.8%, 1)",
		durationMs: 1036
	},
	containerMorph: {
		cssVar: "--faserf-spring-container-morph",
		linear: "linear(0, 0.0194 2.5%, 0.0905 5.8%, 0.5291 19.2%, 0.712 25.8%, 0.8289 31.7%, 0.9177 38.3%, 0.9537 42.5%, 0.9783 46.7%, 0.9965 51.7%, 1.0062 56.7%, 1.0109 68.3%, 1)",
		durationMs: 452
	},
	focusGlide: {
		cssVar: "--faserf-spring-focus-glide",
		linear: "linear(0, 0.0085 1.7%, 0.0318 3.3%, 0.1101 6.7%, 0.5267 19.2%, 0.7155 25.8%, 0.8516 32.5%, 0.9387 39.2%, 0.9921 46.7%, 1.0096 51.7%, 1.0177 56.7%, 1.019 65.8%, 1)",
		durationMs: 356
	},
	dragSettle: {
		cssVar: "--faserf-spring-drag-settle",
		linear: "linear(0, 0.0079 1.7%, 0.0297 3.3%, 0.1042 6.7%, 0.5689 20.8%, 0.7513 27.5%, 0.8682 33.3%, 0.9559 40%, 0.9844 43.3%, 1.0086 47.5%, 1.0229 51.7%, 1.0305 56.7%, 1.0294 65%, 1)",
		durationMs: 364
	},
	predictiveBack: {
		cssVar: "--faserf-spring-predictive-back",
		linear: "linear(0, 0.0071 1.7%, 0.0264 3.3%, 0.0911 6.7%, 0.485 20.8%, 0.6612 28.3%, 0.7783 35%, 0.87 42.5%, 0.9059 46.7%, 0.9379 51.7%, 0.9635 57.5%, 0.98 63.3%, 0.9976 77.5%, 1)",
		durationMs: 362
	}
};
// ../../repo-template/frontend-template/ui-core/dist/motion.js
function ui(e, t, n = 1) {
	return Number((2 * e * Math.sqrt(t * n)).toFixed(2));
}
ui(.78, 520), ui(.86, 320), ui(.58, 420);
function di(e) {
	let t = globalThis.document;
	if (!t || typeof t.startViewTransition != "function" || typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) try {
		let t = e();
		return t instanceof Promise ? t.then(() => void 0) : Promise.resolve();
	} catch (e) {
		return Promise.reject(e);
	}
	try {
		let n = t.startViewTransition(() => e());
		return Promise.resolve(n?.finished ?? n?.updateCallbackDone).then(() => void 0, () => void 0);
	} catch {
		let t = e();
		return t instanceof Promise ? t.then(() => void 0) : Promise.resolve();
	}
}
[
	{
		name: "private_key",
		pattern: "-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\\s\\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----",
		replacement: "[REDACTED_PRIVATE_KEY]",
		ignore_case: !1
	},
	{
		name: "github_token",
		pattern: "\\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,255}\\b|\\bgithub_pat_[A-Za-z0-9_]{20,255}\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "jwt",
		pattern: "\\beyJ[A-Za-z0-9_-]{8,}\\.eyJ[A-Za-z0-9_-]{8,}\\.[A-Za-z0-9_-]{8,}\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "known_api_token",
		pattern: "\\b(?:sk-[A-Za-z0-9_-]{20,}|xox[baprs]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|\\d{8,10}:[A-Za-z0-9_-]{35})\\b",
		replacement: "[REDACTED_TOKEN]",
		ignore_case: !1
	},
	{
		name: "auth_header",
		pattern: "((?:Authorization|X-Api-Key|X-Auth-Token|Cookie|Set-Cookie)\\s*[:=]\\s*(?:(?:Bearer|Basic|Token)\\s+)?)([^\\s;\"']+)",
		replacement: "$1[REDACTED_TOKEN]",
		ignore_case: !0
	},
	{
		name: "bearer_inline",
		pattern: "(\\bBearer\\s+)([A-Za-z0-9._~+/=-]{8,})",
		replacement: "$1[REDACTED_TOKEN]",
		ignore_case: !0
	},
	{
		name: "url_credentials",
		pattern: "\\b([a-zA-Z][a-zA-Z0-9+.-]*://)([^:@/\\s]+):([^@/\\s]+)@",
		replacement: "$1[REDACTED_CRED]@",
		ignore_case: !1
	},
	{
		name: "kv_secret",
		pattern: "((?:password|passwd|pwd|secret|token|api[_-]?key|access_token|refresh_token|client_secret|pin|passphrase|session_id|session_token|cookie)\\s*[:=]\\s*['\"]?)([^\\s'\",;}\\]]+)",
		replacement: "$1[REDACTED_SECRET]",
		ignore_case: !0
	},
	{
		name: "private_domain",
		pattern: "\\b[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9-]+)*\\.(?:tailnet\\.[a-zA-Z0-9.-]+|ts\\.net|local|lan|home\\.arpa|internal|fritz\\.box)\\b",
		replacement: "[REDACTED_HOST]",
		ignore_case: !0
	},
	{
		name: "email",
		pattern: "\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}\\b",
		replacement: "[REDACTED_EMAIL]",
		ignore_case: !1
	},
	{
		name: "ipv4",
		pattern: "\\b(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b",
		replacement: "[REDACTED_IP]",
		ignore_case: !1
	},
	{
		name: "mac",
		pattern: "\\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\\b",
		replacement: "[REDACTED_MAC]",
		ignore_case: !1
	},
	{
		name: "uuid",
		pattern: "\\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\\b",
		replacement: "[REDACTED_UUID]",
		ignore_case: !1
	},
	{
		name: "unix_user_path",
		pattern: "(?:/home|/Users)/[^/\\s]+",
		replacement: "/home/[REDACTED_USER]",
		ignore_case: !1
	},
	{
		name: "win_user_path",
		pattern: "C:\\\\Users\\\\[^\\\\\\s]+",
		replacement: "C:\\Users\\[REDACTED_USER]",
		ignore_case: !0
	}
].map((e) => [new RegExp(e.pattern, e.ignore_case ? "gi" : "g"), e.replacement]);
// ../../repo-template/frontend-template/ui-core/dist/settings-pillars.js
var fi = [
	"media_cinema",
	"music_player",
	"video_hub",
	"streaming_hub",
	"hermes_agents",
	"remote_cast_handoff",
	"automations_messaging",
	"plugins_extensions"
];
(function(e = "web_pwa") {
	let t = [];
	return e === "android_tv" || e === "android_phone" ? t.push({
		id: "os_settings",
		label: "Android Settings",
		iconKey: "android_settings",
		order: 0
	}) : e === "windows_desktop" && t.push({
		id: "os_settings",
		label: "Windows Settings",
		iconKey: "android_settings",
		order: 0
	}), t.push({
		id: "launcher_settings",
		label: "Launcher Settings",
		iconKey: "launcher",
		order: 1
	}, {
		id: "in_app_settings",
		label: "In-App Settings",
		iconKey: "apps",
		order: 2,
		modules: fi
	}, {
		id: "updates",
		label: "Updates",
		iconKey: "updates",
		order: 3,
		defaultHiddenInLauncher: !0
	}, {
		id: "about",
		label: "About",
		iconKey: "about",
		order: 4
	}), t;
})("web_pwa");
// ../../repo-template/frontend-template/ui-core/dist/components/connector-badge.js
var pi, mi = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, hi = {
	connected: {
		label: "Connected",
		icon: "●",
		tone: "ok"
	},
	degraded: {
		label: "Degraded",
		icon: "◐",
		tone: "warn"
	},
	auth_required: {
		label: "Auth Required",
		icon: "!",
		tone: "err"
	},
	discovering: {
		label: "Discovering…",
		icon: "○",
		tone: "info"
	},
	unconfigured: {
		label: "Not Linked",
		icon: "○",
		tone: "muted"
	}
}, gi = class extends N {
	constructor() {
		super(...arguments), this.service = "", this.label = "", this.status = "unconfigured", this.href = "", this.actionLabel = "";
	}
	_emit(e) {
		this.dispatchEvent(new CustomEvent(e, {
			bubbles: !0,
			composed: !0,
			detail: {
				service: this.service,
				status: this.status,
				href: this.href
			}
		}));
	}
	render() {
		let e = hi[this.status] ?? hi.unconfigured, t = this.label || this.service || "Service", n = typeof this.latencyMs == "number" && Number.isFinite(this.latencyMs) && this.latencyMs >= 0, r = this.status === "auth_required" ? "Re-auth" : this.status === "unconfigured" ? "Connect" : this.href ? "Open" : "", i = this.actionLabel || r, a = this.status === "auth_required" ? "reauth" : "connect";
		return A`
      <span
        class=${`badge ${e.tone}`}
        role="status"
        data-faserf-connector=${this.service || t}
        data-status=${this.status}
      >
        <span class="dot" aria-hidden="true">${e.icon}</span>
        <span class="label">${t}</span>
        <span class="meta">${e.label}${n ? ` · ${Math.round(this.latencyMs)}ms` : ""}</span>
        ${i && this.href && this.status === "connected" ? A`<a class="link" href=${this.href}>${i}</a>` : i ? A`
                <button type="button" class="action" @click=${() => this._emit(a)}>
                  ${i}
                </button>
              ` : null}
      </span>
    `;
	}
};
pi = gi, pi.styles = s`
    :host {
      display: inline-block;
      max-width: 100%;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      max-width: 100%;
      padding: 0.35rem 0.75rem;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.28));
      background: var(--faserf-surface, rgba(25, 32, 46, 0.92));
      color: var(--faserf-text, #f3f6fb);
      font-size: var(--faserf-text-xs, 0.78rem);
      line-height: 1.25;
      vertical-align: middle;
    }
    .badge.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 42%, transparent);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.12));
    }
    .badge.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 45%, transparent);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.12));
    }
    .badge.err {
      border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 48%, transparent);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.12));
    }
    .badge.info {
      border-color: color-mix(in oklch, var(--faserf-info, #38bdf8) 45%, transparent);
      background: var(--faserf-info-soft, rgba(56, 189, 248, 0.12));
    }
    .dot {
      font-size: 0.7rem;
      font-weight: 800;
      flex: 0 0 auto;
    }
    .ok .dot {
      color: var(--faserf-ok, #22c55e);
    }
    .warn .dot {
      color: var(--faserf-warn, #f59e0b);
    }
    .err .dot {
      color: var(--faserf-err, #ef4444);
    }
    .info .dot {
      color: var(--faserf-info, #38bdf8);
    }
    .muted .dot {
      color: var(--faserf-text-muted, #94a3b8);
    }
    .label {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .meta {
      color: var(--faserf-text-muted, #94a3b8);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .action,
    a.link {
      appearance: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      margin-block: -0.35rem;
      margin-inline-end: -0.5rem;
      padding: 0 0.7rem;
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-xs, 0.76rem);
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      white-space: nowrap;
    }
    .action:hover,
    a.link:hover {
      border-color: var(--faserf-accent, oklch(0.58 0.17 265));
    }
    .action:focus-visible,
    a.link:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, mi([C({ type: String })], gi.prototype, "service", void 0), mi([C({ type: String })], gi.prototype, "label", void 0), mi([C({ type: String })], gi.prototype, "status", void 0), mi([C({
	type: Number,
	attribute: "latency-ms"
})], gi.prototype, "latencyMs", void 0), mi([C({ type: String })], gi.prototype, "href", void 0), mi([C({
	type: String,
	attribute: "action-label"
})], gi.prototype, "actionLabel", void 0), customElements.get("faserf-connector-badge") || customElements.define("faserf-connector-badge", gi);
// ../../repo-template/frontend-template/ui-core/dist/components/peer-onboarding.js
var F, _i = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ea = class extends N {
	constructor() {
		super(...arguments), this.peers = [], this.scanning = !1, this.heading = "Connected FaserF Services", this.description = "Auto-discovered peers on your network via MQTT/mDNS.", this.allowManual = !0, this._manualUrl = "", this._manualError = "";
	}
	_onManualSubmit(e) {
		e.preventDefault();
		let t = this._manualUrl.trim();
		try {
			let e = new URL(t);
			if (e.protocol !== "http:" && e.protocol !== "https:") throw Error("URL must start with http:// or https://");
			this._manualError = "", this.dispatchEvent(new CustomEvent("manual-connect", {
				bubbles: !0,
				composed: !0,
				detail: { base_url: e.origin + e.pathname.replace(/\/$/, "") }
			})), this._manualUrl = "";
		} catch {
			this._manualError = "Enter a valid URL starting with http:// or https://";
		}
	}
	render() {
		return A`
      <section class="panel" aria-label=${this.heading} data-faserf-peer-onboarding>
        <div class="head">
          <div>
            <h3>${this.heading}</h3>
            <p class="sub">${this.description}</p>
          </div>
          <button
            type="button"
            @click=${() => this.dispatchEvent(new CustomEvent("refresh", {
			bubbles: !0,
			composed: !0
		}))}
          >
            ${this.scanning ? "Scanning…" : "Scan Again"}
          </button>
        </div>

        ${this.scanning && !this.peers.length ? A`<faserf-skeleton count="2" height="3.5rem" label="Scanning for peer services"></faserf-skeleton>` : this.peers.length ? A`
                <div class="peer-list">
                  ${this.peers.map((e) => A`
                      <article class="peer" data-peer=${e.service}>
                        <div class="peer-info">
                          <faserf-connector-badge
                            service=${e.service}
                            label=${`${e.service} (${e.instance_id})`}
                            status=${e.status ?? "unconfigured"}
                            .latencyMs=${e.latency_ms}
                            href=${e.base_url}
                            @connect=${() => this.dispatchEvent(new CustomEvent("pair", {
			bubbles: !0,
			composed: !0,
			detail: e
		}))}
                            @reauth=${() => this.dispatchEvent(new CustomEvent("reauth", {
			bubbles: !0,
			composed: !0,
			detail: e
		}))}
                          ></faserf-connector-badge>
                          <span class="peer-url">${e.base_url} · v${e.version}</span>
                          ${e.capabilities.length ? A`
                                <div class="chips">
                                  ${e.capabilities.map((e) => A`<span class="chip">${e.replace(/_/g, " ")}</span>`)}
                                </div>
                              ` : null}
                        </div>
                      </article>
                    `)}
                </div>
              ` : A`<div class="empty">No peers discovered yet. Start a peer service or add a URL manually below.</div>`}
        ${this.allowManual ? A`
              <form class="manual" novalidate @submit=${this._onManualSubmit}>
                <input
                  type="url"
                  required
                  placeholder="https://service.local:8080"
                  aria-label="Manual service URL"
                  .value=${this._manualUrl}
                  @input=${(e) => {
			this._manualUrl = e.target.value, this._manualError &&= "";
		}}
                />
                <button type="submit" class="primary">Add URL</button>
                ${this._manualError ? A`<p class="err-msg" role="alert">${this._manualError}</p>` : null}
              </form>
            ` : null}
      </section>
    `;
	}
};
F = ea, F.styles = s`
    :host {
      display: block;
    }
    .panel {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-md, 1rem);
      padding: var(--faserf-space-lg, 1.25rem);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, #141923);
      color: var(--faserf-text, #f3f6fb);
    }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      flex-wrap: wrap;
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
    }
    .sub {
      margin: 0.25rem 0 0;
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .peer-list {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-sm, 0.75rem);
    }
    .peer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      flex-wrap: wrap;
      padding: 0.85rem 1rem;
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.24));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.08));
    }
    .peer-info {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      min-width: 0;
      flex: 1 1 200px;
    }
    .peer-url {
      font-size: var(--faserf-text-xs, 0.76rem);
      color: var(--faserf-text-muted, #94a3b8);
      font-family: var(--faserf-font-mono, ui-monospace, monospace);
      word-break: break-all;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.3rem;
    }
    .chip {
      padding: 0.15rem 0.5rem;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.18));
      font-size: 0.72rem;
      color: var(--faserf-text-muted, #cbd5e1);
    }
    .empty {
      padding: 1.25rem;
      text-align: center;
      border: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.28));
      border-radius: var(--faserf-radius-md, 14px);
      color: var(--faserf-text-muted, #94a3b8);
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    form.manual {
      display: flex;
      gap: var(--faserf-space-xs, 0.5rem);
      flex-wrap: wrap;
      align-items: flex-start;
      padding-top: var(--faserf-space-xs, 0.5rem);
      border-top: 1px dashed var(--faserf-border, rgba(127, 127, 127, 0.24));
    }
    input[type="url"] {
      flex: 1 1 220px;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 0.85rem;
      border-radius: var(--faserf-radius-md, 12px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.08));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    input[type="url"]:user-invalid {
      border-color: var(--faserf-err, #ef4444);
    }
    button {
      appearance: none;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 1rem;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.16));
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-sm, 0.85rem);
      font-weight: 600;
      cursor: pointer;
    }
    button.primary {
      border-color: transparent;
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .err-msg {
      width: 100%;
      margin: 0;
      font-size: var(--faserf-text-xs, 0.78rem);
      color: var(--faserf-err, #ef4444);
    }
  `, _i([C({ type: Array })], ea.prototype, "peers", void 0), _i([C({ type: Boolean })], ea.prototype, "scanning", void 0), _i([C({ type: String })], ea.prototype, "heading", void 0), _i([C({ type: String })], ea.prototype, "description", void 0), _i([C({
	type: Boolean,
	attribute: "allow-manual"
})], ea.prototype, "allowManual", void 0), _i([w()], ea.prototype, "_manualUrl", void 0), _i([w()], ea.prototype, "_manualError", void 0), customElements.get("faserf-peer-onboarding") || customElements.define("faserf-peer-onboarding", ea);
// ../../repo-template/frontend-template/ui-core/dist/components/app-shell.js
var ta, na = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ra = class extends N {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.hasNav = !1, this.headingLevel = 1;
	}
	_renderHeading() {
		if (!this.heading) return null;
		switch (this.headingLevel) {
			case 2: return A`<h2 class="title">${this.heading}</h2>`;
			case 3: return A`<h3 class="title">${this.heading}</h3>`;
			case 4: return A`<h4 class="title">${this.heading}</h4>`;
			case 5: return A`<h5 class="title">${this.heading}</h5>`;
			case 6: return A`<h6 class="title">${this.heading}</h6>`;
			default: return A`<h1 class="title">${this.heading}</h1>`;
		}
	}
	render() {
		return A`
      <a class="skip-link" href="#main-content">Skip to content</a>
      <header>
        <div class="brand">
          <slot name="brand"></slot>
          ${this.heading || this.subtitle ? A`
                <div class="titles">
                  ${this._renderHeading()}
                  ${this.subtitle ? A`<p class="subtitle">${this.subtitle}</p>` : null}
                </div>
              ` : null}
        </div>
        <div class="actions"><slot name="actions"></slot></div>
      </header>
      <div class=${`layout ${this.hasNav ? "has-nav" : ""}`}>
        <aside aria-label="Sidebar navigation"><slot name="nav"></slot></aside>
        <main id="main-content">
          <slot name="banners"></slot>
          <slot></slot>
          <slot name="footer"></slot>
        </main>
      </div>
      <div class="dock"><slot name="dock"></slot></div>
    `;
	}
};
ta = ra, ta.styles = s`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100dvh;
      background: var(--faserf-bg, #0b0f17);
      color: var(--faserf-text, #f3f6fb);
    }
    header {
      position: sticky;
      top: 0;
      z-index: var(--faserf-z-sticky, 30);
      min-height: var(--faserf-nav-height, 3.75rem);
      padding: env(safe-area-inset-top, 0px) var(--faserf-space-md, 1rem) 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      background: var(--faserf-glass-elevated, var(--faserf-surface, rgba(16, 22, 32, 0.85)));
      border-bottom: 1px solid var(--faserf-glass-border, var(--faserf-border, rgba(127, 127, 127, 0.22)));
      backdrop-filter: var(--faserf-nav-blur, blur(20px) saturate(160%));
      -webkit-backdrop-filter: var(--faserf-nav-blur, blur(20px) saturate(160%));
    }
    .skip-link {
      position: absolute;
      inset-inline-start: 0.75rem;
      inset-block-start: -100%;
      z-index: var(--faserf-z-toast, 100);
      padding: 0.6rem 1rem;
      border-radius: var(--faserf-radius-md, 12px);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      font-weight: 600;
      text-decoration: none;
    }
    .skip-link:focus {
      inset-block-start: 0.75rem;
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    @media (prefers-reduced-motion: reduce) {
      header {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: var(--faserf-surface, #101620);
      }
    }
    .brand {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      min-width: 0;
    }
    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .title {
      margin: 0;
      font-size: var(--faserf-text-base, 1rem);
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .subtitle {
      margin: 0;
      font-size: var(--faserf-text-xs, 0.75rem);
      color: var(--faserf-text-muted, #94a3b8);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .layout {
      flex: 1;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      width: 100%;
      max-width: var(--faserf-container-max, 1200px);
      margin: 0 auto;
    }
    @media (min-width: 641px) {
      .layout.has-nav {
        grid-template-columns: 14rem minmax(0, 1fr);
      }
      .dock {
        display: none;
      }
    }
    aside {
      display: none;
      padding: var(--faserf-space-md, 1rem);
      border-inline-end: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
    }
    @media (min-width: 641px) {
      .layout.has-nav aside {
        display: block;
      }
    }
    main {
      padding: var(--faserf-space-md, 1rem);
      padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
      min-width: 0;
    }
    @media (min-width: 641px) {
      main {
        padding: var(--faserf-space-lg, 1.5rem);
      }
    }
    .dock {
      position: fixed;
      inset-inline: var(--faserf-space-sm, 0.75rem);
      bottom: max(var(--faserf-space-sm, 0.75rem), env(safe-area-inset-bottom, 0px));
      z-index: var(--faserf-z-sticky, 40);
      display: flex;
      justify-content: center;
      pointer-events: none;
    }
    .dock ::slotted(*) {
      pointer-events: auto;
    }
  `, na([C({ type: String })], ra.prototype, "heading", void 0), na([C({ type: String })], ra.prototype, "subtitle", void 0), na([C({
	type: Boolean,
	attribute: "has-nav"
})], ra.prototype, "hasNav", void 0), na([C({
	type: Number,
	attribute: "heading-level"
})], ra.prototype, "headingLevel", void 0), customElements.get("faserf-app-shell") || customElements.define("faserf-app-shell", ra);
// ../../repo-template/frontend-template/ui-core/dist/components/footer.js
var ia, aa = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, oa = "https://github.com/FaserF", sa = "https://github.com/FaserF/repo-template", ca = "AI Transparency: Artificial intelligence assists in developing, reviewing, and maintaining FaserF open-source repositories under human oversight.", la = class extends N {
	constructor() {
		super(...arguments), this.repoUrl = sa, this.profileUrl = oa, this.sponsorUrl = "", this.attributionUrl = sa, this.attributionLabel = "FaserF/repo-template", this.showAiNotice = !0, this.aiNotice = ca;
	}
	render() {
		return A`
      <footer data-faserf-footer>
        <div class="extra"><slot></slot></div>
        <div class="links">
          <a href=${this.repoUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-repo>
            GitHub Repository ↗
          </a>
          <a href=${this.profileUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>
            @FaserF ↗
          </a>
          ${this.sponsorUrl ? A`<a href=${this.sponsorUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-sponsor class="sponsor">♥ Support / Donate</a>` : null}
          <a href=${this.attributionUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>
            ${this.attributionLabel}
          </a>
        </div>
        ${this.showAiNotice ? A`<p class="ai" data-faserf-ai-notice>${this.aiNotice}</p>` : null}
      </footer>
    `;
	}
};
ia = la, ia.styles = s`
    :host {
      display: block;
      margin-top: var(--faserf-space-xl, 2rem);
    }
    footer {
      border-top: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      padding: var(--faserf-space-lg, 1.5rem) var(--faserf-space-md, 1rem) calc(var(--faserf-space-lg, 1.5rem) + env(safe-area-inset-bottom, 0px));
      color: var(--faserf-text-muted, #94a3b8);
      font-size: var(--faserf-text-xs, 0.8rem);
      text-align: center;
    }
    .links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
    }
    a {
      color: var(--faserf-text-muted, #94a3b8);
      text-decoration: none;
      min-height: var(--faserf-tap-min, 44px);
      display: inline-flex;
      align-items: center;
      padding-inline: var(--faserf-space-2xs, 0.25rem);
      border-radius: var(--faserf-radius-sm, 8px);
    }
    a:hover {
      color: var(--faserf-accent-text, var(--faserf-accent, oklch(0.58 0.17 265)));
      text-decoration: underline;
    }
    a:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .sponsor {
      color: var(--faserf-accent-text, var(--faserf-accent, oklch(0.58 0.17 265)));
      font-weight: 600;
    }
    .ai {
      margin: var(--faserf-space-sm, 0.75rem) auto 0;
      max-width: 60ch;
      line-height: 1.5;
      color: var(--faserf-text-subtle, #94a3b8);
    }
    .extra {
      margin-bottom: var(--faserf-space-sm, 0.75rem);
    }
  `, aa([C({
	type: String,
	attribute: "repo-url"
})], la.prototype, "repoUrl", void 0), aa([C({
	type: String,
	attribute: "profile-url"
})], la.prototype, "profileUrl", void 0), aa([C({
	type: String,
	attribute: "sponsor-url"
})], la.prototype, "sponsorUrl", void 0), aa([C({
	type: String,
	attribute: "attribution-url"
})], la.prototype, "attributionUrl", void 0), aa([C({
	type: String,
	attribute: "attribution-label"
})], la.prototype, "attributionLabel", void 0), aa([C({
	type: Boolean,
	attribute: "show-ai-notice"
})], la.prototype, "showAiNotice", void 0), aa([C({
	type: String,
	attribute: "ai-notice"
})], la.prototype, "aiNotice", void 0), customElements.get("faserf-footer") || customElements.define("faserf-footer", la);
// ../../repo-template/frontend-template/ui-core/dist/components/theme-switch.js
var ua, da = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, fa = o(li.tabPill.linear), pa = o(`${li.tabPill.durationMs}ms`), ma = class extends N {
	constructor() {
		super(...arguments), this.theme = "auto", this.oled = !1, this.hideOled = !1, this._onExternalChange = (e) => {
			let t = e.detail;
			t && (this.theme = t.theme, this.oled = t.oled);
		};
	}
	connectedCallback() {
		super.connectedCallback();
		let e = et();
		this.theme = e.theme, this.oled = e.oled, tt(this.theme, this.oled, { persist: !1 }), this._unwatch = nt((e) => {
			this.theme = e.theme, this.oled = e.oled;
		}), globalThis.document?.documentElement?.addEventListener("faserf:theme-change", this._onExternalChange);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unwatch?.(), globalThis.document?.documentElement?.removeEventListener("faserf:theme-change", this._onExternalChange);
	}
	updated() {
		this._syncThumb();
	}
	_syncThumb() {
		let e = this.renderRoot.querySelector(".group"), t = e?.querySelector("[role=\"radio\"][aria-checked=\"true\"]");
		if (!e || !t) return;
		let n = t.offsetWidth;
		n > 0 && (e.style.setProperty("--thumb-x", `${t.offsetLeft}px`), e.style.setProperty("--thumb-w", `${n}px`), e.dataset.thumbReady = "true");
	}
	_selectTheme(e) {
		di(() => {
			this.theme = e;
			let t = tt(e, this.oled, { persist: !0 });
			this.dispatchEvent(new CustomEvent("change", {
				bubbles: !0,
				composed: !0,
				detail: t
			}));
		});
	}
	_toggleOled() {
		di(() => {
			this.oled = !this.oled;
			let e = tt(this.theme, this.oled, { persist: !0 });
			this.dispatchEvent(new CustomEvent("change", {
				bubbles: !0,
				composed: !0,
				detail: e
			}));
		});
	}
	_onRadioKeyDown(e, t) {
		let n = [
			"auto",
			"light",
			"dark"
		], r = -1;
		if (e.key === "ArrowRight" || e.key === "ArrowDown") r = (t + 1) % n.length;
		else if (e.key === "ArrowLeft" || e.key === "ArrowUp") r = (t - 1 + n.length) % n.length;
		else if (e.key === "Home") r = 0;
		else if (e.key === "End") r = n.length - 1;
		else return;
		e.preventDefault();
		let i = n[r];
		this._selectTheme(i), this.renderRoot.querySelectorAll("[role=\"radio\"]")[r]?.focus();
	}
	render() {
		let e = [
			{
				id: "auto",
				label: "Auto"
			},
			{
				id: "light",
				label: "Light"
			},
			{
				id: "dark",
				label: "Dark"
			}
		], t = this.theme === "light";
		return A`
      <div class="group" role="radiogroup" aria-label="Color theme">
        <span class="thumb" aria-hidden="true"></span>
        ${e.map((e, t) => A`
            <button
              type="button"
              role="radio"
              data-faserf-theme-option=${e.id}
              aria-checked=${String(this.theme === e.id)}
              tabindex=${this.theme === e.id ? 0 : -1}
              @click=${() => this._selectTheme(e.id)}
              @keydown=${(e) => this._onRadioKeyDown(e, t)}
            >
              ${e.label}
            </button>
          `)}
      </div>
      ${this.hideOled ? null : A`
            <button
              type="button"
              class="oled"
              data-oled-toggle
              aria-pressed=${String(this.oled && !t)}
              ?disabled=${t}
              @click=${this._toggleOled}
            >
              OLED
            </button>
          `}
    `;
	}
};
ua = ma, ua.styles = s`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      flex-wrap: wrap;
    }
    .group {
      position: relative;
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.1));
      gap: 2px;
      isolation: isolate;
    }
    .thumb {
      position: absolute;
      top: 3px;
      bottom: 3px;
      left: 0;
      z-index: 0;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      pointer-events: none;
      opacity: 0;
      transform: translate3d(var(--thumb-x, 3px), 0, 0);
      width: var(--thumb-w, 0px);
      transition:
        transform var(--faserf-spring-tab-pill-dur, ${pa}) var(--faserf-spring-tab-pill, ${fa}),
        width var(--faserf-spring-tab-pill-dur, ${pa}) var(--faserf-spring-tab-pill, ${fa}),
        opacity var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease);
    }
    .group[data-thumb-ready="true"] .thumb {
      opacity: 1;
    }
    button {
      position: relative;
      z-index: 1;
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--faserf-text-muted, oklch(0.712 0.012 286));
      font: inherit;
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-sm, 0.75rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition:
        color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        border-color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        transform var(--faserf-duration-xs, 120ms) var(--faserf-ease-emphasized, ease-out);
    }
    button:hover:not(:disabled) {
      color: var(--faserf-text, oklch(0.985 0 0));
    }
    button:active:not(:disabled) {
      transform: scale(0.97);
    }
    button[aria-pressed="true"],
    button[aria-checked="true"] {
      color: var(--faserf-on-accent, oklch(0.99 0 0));
    }
    .group:not([data-thumb-ready="true"]) button[aria-checked="true"],
    .oled[aria-pressed="true"] {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent, oklch(0.58 0.17 265)));
      outline-offset: 2px;
    }
    .oled {
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.1));
    }
    .oled:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    @media (prefers-reduced-motion: reduce) {
      .thumb,
      button {
        transition: none;
      }
      button:active:not(:disabled) {
        transform: none;
      }
    }
  `, da([C({ type: String })], ma.prototype, "theme", void 0), da([C({ type: Boolean })], ma.prototype, "oled", void 0), da([C({
	type: Boolean,
	attribute: "hide-oled"
})], ma.prototype, "hideOled", void 0), customElements.get("faserf-theme-switch") || customElements.define("faserf-theme-switch", ma);
// ../../repo-template/frontend-template/ui-core/dist/components/about-sheet.js
var ha, ga = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, _a = class extends N {
	constructor() {
		super(...arguments), this.open = !1, this.heading = "About", this.version = "", this.license = "MIT", this.githubRepo = "", this.credits = [], this._lastFocus = null;
	}
	_getDeepActiveElement() {
		let e = globalThis.document?.activeElement ?? null;
		for (; e && "shadowRoot" in e && e.shadowRoot?.activeElement;) e = e.shadowRoot.activeElement;
		return e;
	}
	updated(e) {
		if (!e.has("open")) return;
		let t = this._dialog;
		t && (this.open ? (this._lastFocus = this._getDeepActiveElement(), t.open || (typeof t.showModal == "function" ? t.showModal() : t.setAttribute("open", ""))) : t.open && (typeof t.close == "function" ? t.close() : t.removeAttribute("open"), this._lastFocus?.focus?.(), this._lastFocus = null));
	}
	_requestClose() {
		this.open && (this.open = !1, this.dispatchEvent(new CustomEvent("close", {
			bubbles: !0,
			composed: !0
		})));
	}
	_onBackdropClick(e) {
		e.target === this._dialog && this._requestClose();
	}
	render() {
		let e = this.githubRepo ? `https://github.com/${this.githubRepo}` : "", t = e ? `${e}/issues/new/choose` : "";
		return A`
      <dialog
        aria-labelledby="about-sheet-title"
        @cancel=${(e) => {
			e.preventDefault(), this._requestClose();
		}}
        @click=${this._onBackdropClick}
      >
        <div class="panel">
          <header>
            <div>
              <h2 id="about-sheet-title">${this.heading}</h2>
              <p class="meta">
                ${this.version ? `v${this.version} · ` : ""}${this.license}
              </p>
            </div>
            <button type="button" class="close" aria-label="Close dialog" @click=${this._requestClose}>
              ✕
            </button>
          </header>
          <div class="body">
            <div class="actions">
              ${e ? A`<a class="action" href=${e} target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>` : null}
              ${t ? A`<a class="action primary" href=${t} target="_blank" rel="noopener noreferrer">Report Issue ↗</a>` : null}
            </div>
            ${this.credits.length > 0 ? A`
                  <div class="credits">
                    ${this.credits.map((e) => A`<span class="chip">${e}</span>`)}
                  </div>
                ` : null}
            <slot></slot>
          </div>
        </div>
      </dialog>
    `;
	}
};
ha = _a, ha.styles = s`
    dialog {
      padding: 0;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      border-radius: var(--faserf-radius-xl, 24px);
      background: var(--faserf-surface, #141923);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-4, 0 24px 64px rgba(0, 0, 0, 0.45));
      width: min(34rem, calc(100vw - 2rem));
      max-height: min(86dvh, 42rem);
      overflow: hidden;
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
      transition:
        opacity var(--faserf-duration-base, 220ms) var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1)),
        transform var(--faserf-duration-base, 220ms) var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1)),
        overlay var(--faserf-duration-base, 220ms) allow-discrete,
        display var(--faserf-duration-base, 220ms) allow-discrete;
    }
    @starting-style {
      dialog[open] {
        opacity: 0;
        transform: translate3d(0, 14px, 0) scale(0.97);
      }
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
    dialog::backdrop {
      background: var(--faserf-overlay, rgba(0, 0, 0, 0.6));
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      opacity: 1;
      transition:
        opacity var(--faserf-duration-base, 220ms) ease,
        overlay var(--faserf-duration-base, 220ms) allow-discrete,
        display var(--faserf-duration-base, 220ms) allow-discrete;
    }
    @media (prefers-reduced-motion: reduce) {
      dialog,
      dialog::backdrop {
        transition: none;
        transform: none;
      }
      dialog::backdrop {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
      }
    }
    .panel {
      display: flex;
      flex-direction: column;
      max-height: min(86dvh, 42rem);
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-md, 1rem) var(--faserf-space-lg, 1.5rem);
      border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
    }
    h2 {
      margin: 0;
      font-size: var(--faserf-text-lg, 1.125rem);
      font-weight: 700;
    }
    .meta {
      margin: 2px 0 0;
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .close {
      appearance: none;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      color: var(--faserf-text, #f3f6fb);
      min-width: var(--faserf-tap-min, 44px);
      min-height: var(--faserf-tap-min, 44px);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    .close:focus-visible,
    .action:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
    .body {
      padding: var(--faserf-space-lg, 1.5rem);
      overflow-y: auto;
      overscroll-behavior: contain;
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-md, 1rem);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    .action {
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      display: inline-flex;
      align-items: center;
      text-decoration: none;
      font-size: var(--faserf-text-sm, 0.875rem);
      font-weight: 600;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      color: var(--faserf-text, #f3f6fb);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
    }
    .action.primary {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      border-color: transparent;
    }
    .credits {
      display: flex;
      flex-wrap: wrap;
      gap: var(--faserf-space-2xs, 0.35rem);
    }
    .chip {
      padding: 4px 10px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      font-size: var(--faserf-text-xs, 0.78rem);
    }
  `, ga([C({
	type: Boolean,
	reflect: !0
})], _a.prototype, "open", void 0), ga([C({ type: String })], _a.prototype, "heading", void 0), ga([C({ type: String })], _a.prototype, "version", void 0), ga([C({ type: String })], _a.prototype, "license", void 0), ga([C({
	type: String,
	attribute: "github-repo"
})], _a.prototype, "githubRepo", void 0), ga([C({ type: Array })], _a.prototype, "credits", void 0), ga([function(e, t) {
	return (t, n, r) => {
		let i = (t) => t.renderRoot?.querySelector(e) ?? null;
		return ie(t, n, { get() {
			return i(this);
		} });
	};
}("dialog")], _a.prototype, "_dialog", void 0), customElements.get("faserf-about-sheet") || customElements.define("faserf-about-sheet", _a);
// ../../repo-template/frontend-template/ui-core/dist/components/status-banner.js
var eo, to = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, no = class extends N {
	constructor() {
		super(...arguments), this.mode = "hidden", this.message = "", this.autoListen = !0, this._updateCallback = null, this._onNeedRefresh = (e) => {
			let t = e.detail;
			this._updateCallback = typeof t?.updateSW == "function" ? t.updateSW : null, this.mode = "update", this.message = t?.message ?? "A new version is available.";
		}, this._onOfflineReady = (e) => {
			let t = e.detail;
			this.mode = "offline-ready", this.message = t?.message ?? "App is ready to work offline.";
		}, this._onOffline = () => {
			this.mode = "offline", this.message = "You are offline. Changes will sync when reconnected.";
		}, this._onOnline = () => {
			this.mode === "offline" && (this.mode = "hidden");
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.autoListen && globalThis.window !== void 0 && (globalThis.window.addEventListener("faserf:sw-need-refresh", this._onNeedRefresh), globalThis.window.addEventListener("faserf:sw-offline-ready", this._onOfflineReady), globalThis.window.addEventListener("offline", this._onOffline), globalThis.window.addEventListener("online", this._onOnline), globalThis.navigator !== void 0 && globalThis.navigator.onLine === !1 && this.mode === "hidden" && this._onOffline());
	}
	disconnectedCallback() {
		super.disconnectedCallback(), globalThis.window !== void 0 && (globalThis.window.removeEventListener("faserf:sw-need-refresh", this._onNeedRefresh), globalThis.window.removeEventListener("faserf:sw-offline-ready", this._onOfflineReady), globalThis.window.removeEventListener("offline", this._onOffline), globalThis.window.removeEventListener("online", this._onOnline));
	}
	_onReload() {
		this._updateCallback ? this._updateCallback() : globalThis.location?.reload(), this.dispatchEvent(new CustomEvent("reload", {
			bubbles: !0,
			composed: !0
		}));
	}
	_onDismiss() {
		this.mode = "hidden", this.dispatchEvent(new CustomEvent("dismiss", {
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (this.mode === "hidden") return null;
		let e = this.mode === "offline" ? "warn" : this.mode === "offline-ready" ? "ok" : "info", t = this.message || (this.mode === "offline" ? "You are currently offline." : this.mode === "update" ? "A new version is available." : "App is ready to work offline.");
		return A`
      <div class=${`banner ${e}`} role="status" aria-live="polite" data-faserf-status-banner=${this.mode}>
        <span>${t}</span>
        <div class="actions">
          ${this.mode === "update" ? A`<button type="button" class="primary" @click=${this._onReload}>Reload</button>` : null}
          <button type="button" aria-label="Dismiss status message" @click=${this._onDismiss}>Dismiss</button>
        </div>
      </div>
    `;
	}
};
eo = no, eo.styles = s`
    :host {
      display: block;
    }
    .banner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-sm, 0.75rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, #18202c);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.2));
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    .banner.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 45%, transparent);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.12));
    }
    .banner.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 45%, transparent);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.12));
    }
    .banner.info {
      border-color: color-mix(in oklch, var(--faserf-info, var(--faserf-accent)) 45%, transparent);
      background: var(--faserf-info-soft, var(--faserf-accent-soft));
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    button {
      appearance: none;
      min-height: var(--faserf-tap-min, 44px);
      padding: 0 var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border-strong, rgba(127, 127, 127, 0.35));
      background: var(--faserf-surface, transparent);
      color: var(--faserf-text, #f3f6fb);
      font: inherit;
      font-size: var(--faserf-text-xs, 0.8rem);
      font-weight: 600;
      cursor: pointer;
    }
    button.primary {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
      border-color: transparent;
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, to([C({ type: String })], no.prototype, "mode", void 0), to([C({ type: String })], no.prototype, "message", void 0), to([C({
	type: Boolean,
	attribute: "auto-listen"
})], no.prototype, "autoListen", void 0), to([w()], no.prototype, "_updateCallback", void 0), customElements.get("faserf-status-banner") || customElements.define("faserf-status-banner", no);
// ../../repo-template/frontend-template/ui-core/dist/components/toast.js
var ro, io = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ao = class extends N {
	constructor() {
		super(...arguments), this.open = !1, this.message = "", this.tone = "info", this.actionLabel = "";
	}
	render() {
		return !this.open || !this.message ? null : A`
      <div class=${`toast ${this.tone}`} role="status" aria-live="polite" data-faserf-toast>
        <span>${this.message}</span>
        <div class="actions">
          ${this.actionLabel ? A`
                <button
                  type="button"
                  @click=${() => this.dispatchEvent(new CustomEvent("action", {
			bubbles: !0,
			composed: !0
		}))}
                >
                  ${this.actionLabel}
                </button>
              ` : null}
          <button
            type="button"
            aria-label="Dismiss notification"
            @click=${() => {
			this.open = !1, this.dispatchEvent(new CustomEvent("dismiss", {
				bubbles: !0,
				composed: !0
			}));
		}}
          >
            ✕
          </button>
        </div>
      </div>
    `;
	}
};
ro = ao, ro.styles = s`
    :host {
      display: block;
    }
    .toast {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, #18202c);
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-3, 0 18px 44px rgba(0, 0, 0, 0.35));
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    .toast.ok {
      border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 50%, transparent);
    }
    .toast.warn {
      border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 50%, transparent);
    }
    .toast.err {
      border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 50%, transparent);
    }
    .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-2xs, 0.25rem);
    }
    button {
      appearance: none;
      border: none;
      background: transparent;
      color: var(--faserf-text, #f3f6fb);
      min-width: var(--faserf-tap-min, 44px);
      min-height: var(--faserf-tap-min, 44px);
      padding-inline: var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    button:hover {
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.14));
    }
    button:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent));
      outline-offset: 2px;
    }
  `, io([C({
	type: Boolean,
	reflect: !0
})], ao.prototype, "open", void 0), io([C({ type: String })], ao.prototype, "message", void 0), io([C({ type: String })], ao.prototype, "tone", void 0), io([C({
	type: String,
	attribute: "action-label"
})], ao.prototype, "actionLabel", void 0), customElements.get("faserf-toast") || customElements.define("faserf-toast", ao);
// ../../repo-template/frontend-template/ui-core/dist/components/faserf-live-card.js
var oo, I = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, L = class extends N {
	constructor() {
		super(...arguments), this.open = !0, this.variant = "card", this.tone = "info", this.heading = "", this.message = "", this.badge = "", this.occurrenceCount = 1, this.progress = null, this.eta = "", this.details = "", this.expanded = !1, this.checklist = [], this.silent = !1, this.actions = [], this.undoLabel = "", this.dismissible = !0;
	}
	emit(e, t) {
		this.dispatchEvent(new CustomEvent(e, {
			detail: t,
			bubbles: !0,
			composed: !0
		}));
	}
	render() {
		if (!this.open) return j;
		let e = this.progress !== null && Number.isFinite(this.progress) ? Math.min(100, Math.max(0, this.progress)) : null, t = this.silent ? "off" : this.tone === "err" ? "assertive" : "polite";
		return A`
      <section class=${`shell ${this.tone}`} role=${this.silent ? "region" : "status"} aria-live=${t} data-faserf-live-card>
        <div class="top">
          <div class="pills">
            ${this.badge ? A`<span class="pill" data-live-badge>${this.badge}</span>` : j}
            ${this.occurrenceCount > 1 ? A`<span class="pill count" data-occurrence-count>×${this.occurrenceCount}</span>` : j}
            ${this.silent ? A`<span class="pill silent" data-silent-indicator>Silent</span>` : j}
            ${this.heading ? A`<h3>${this.heading}</h3>` : j}
          </div>
          ${this.dismissible ? A`<button type="button" class="link" aria-label="Dismiss notification" data-dismiss-btn @click=${() => {
			this.open = !1, this.emit("dismiss");
		}}>✕</button>` : j}
        </div>
        ${this.message ? A`<p class="msg">${this.message}</p>` : j}
        ${e !== null || this.eta ? A`
              <div class="progress-wrap">
                <div class="progress-meta">
                  ${e === null ? j : A`<span class="eta">${Math.round(e)}%</span>`}
                  ${this.eta ? A`<span class="eta" data-live-eta>${this.eta}</span>` : j}
                </div>
                ${e === null ? j : A`<div class="track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${Math.round(e)}><div class="fill" style=${`width:${e}%`}></div></div>`}
              </div>
            ` : j}
        ${this.checklist.length > 0 ? A`
              <ul class="checklist" data-live-checklist>
                ${this.checklist.map((e) => A`
                  <li>
                    <label>
                      <input type="checkbox" .checked=${e.checked} @change=${(t) => this.emit("checklist-toggle", {
			id: e.id,
			checked: t.target.checked
		})} />
                      <span>${e.label}</span>
                    </label>
                  </li>
                `)}
              </ul>
            ` : j}
        ${this.details ? A`
              <div>
                <button type="button" class="link" aria-expanded=${String(this.expanded)} data-details-toggle @click=${() => {
			this.expanded = !this.expanded, this.emit("details-toggle", { expanded: this.expanded });
		}}>
                  ${this.expanded ? "Hide details" : "Show details"}
                </button>
                ${this.expanded ? A`<div class="details-box" data-details-panel>${this.details}</div>` : j}
              </div>
            ` : j}
        ${this.actions.length > 0 || this.undoLabel ? A`
              <div class="actions">
                ${this.undoLabel ? A`<button type="button" data-undo-btn @click=${() => this.emit("undo")}>${this.undoLabel}</button>` : j}
                ${this.actions.map((e) => A`
                  <button type="button" class=${e.tone ?? ""} data-action-id=${e.id} @click=${() => this.emit("live-action", { actionId: e.id })}>${e.label}</button>
                `)}
              </div>
            ` : j}
      </section>
    `;
	}
};
oo = L, oo.styles = s`
    :host {
      display: block;
      container-type: inline-size;
    }
    .shell {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-xs, 0.5rem);
      padding: var(--faserf-space-md, 1rem) var(--faserf-space-lg, 1.25rem);
      border-radius: var(--faserf-radius-lg, 18px);
      border: 1px solid var(--faserf-glass-border, var(--faserf-border, rgba(127, 127, 127, 0.22)));
      background: var(--faserf-glass-bg, var(--faserf-surface, #18202c));
      color: var(--faserf-text, #f3f6fb);
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.24));
      font-family: var(--faserf-font-sans, system-ui, sans-serif);
    }
    :host([variant="toast"]) .shell {
      padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-xl, 24px);
    }
    .shell.ok { border-color: color-mix(in oklch, var(--faserf-ok, #22c55e) 50%, transparent); }
    .shell.warn { border-color: color-mix(in oklch, var(--faserf-warn, #f59e0b) 50%, transparent); }
    .shell.err { border-color: color-mix(in oklch, var(--faserf-err, #ef4444) 55%, transparent); }
    .top, .pills, .progress-meta, .actions {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-2xs, 0.25rem);
      flex-wrap: wrap;
    }
    .top, .progress-meta { justify-content: space-between; }
    .pill {
      display: inline-flex;
      align-items: center;
      padding: 2px var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-full, 999px);
      font-size: var(--faserf-text-xs, 0.75rem);
      font-weight: 600;
      background: var(--faserf-accent-soft, rgba(99, 102, 241, 0.16));
      color: var(--faserf-accent-text, var(--faserf-text, #f3f6fb));
    }
    .pill.count {
      font-family: var(--faserf-font-mono, monospace);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.16));
      color: var(--faserf-warn, #f59e0b);
    }
    .pill.silent {
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.18));
      color: var(--faserf-text-muted, #94a3b8);
    }
    h3 { margin: 0; font-size: var(--faserf-text-base, 0.95rem); font-weight: 700; }
    .msg { margin: 0; font-size: var(--faserf-text-sm, 0.875rem); color: var(--faserf-text-muted, #cbd5e1); }
    .track {
      width: 100%;
      height: 6px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-3, rgba(127, 127, 127, 0.22));
      overflow: hidden;
    }
    .fill {
      height: 100%;
      border-radius: inherit;
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      transition: width 180ms ease;
    }
    .eta { font-family: var(--faserf-font-mono, monospace); font-size: var(--faserf-text-xs, 0.75rem); color: var(--faserf-text-muted, #94a3b8); }
    .details-box {
      padding: var(--faserf-space-xs, 0.5rem);
      border-radius: var(--faserf-radius-md, 12px);
      background: var(--faserf-surface-2, rgba(15, 23, 42, 0.5));
      font-size: var(--faserf-text-xs, 0.78rem);
      color: var(--faserf-text-muted, #94a3b8);
      white-space: pre-wrap;
    }
    .checklist { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
    .checklist label { display: flex; align-items: center; gap: var(--faserf-space-xs, 0.5rem); font-size: var(--faserf-text-sm, 0.85rem); cursor: pointer; }
    button {
      appearance: none;
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.12));
      color: var(--faserf-text, #f3f6fb);
      min-height: var(--faserf-tap-min, 44px);
      min-width: var(--faserf-tap-min, 44px);
      padding-inline: var(--faserf-space-sm, 0.75rem);
      border-radius: var(--faserf-radius-full, 999px);
      cursor: pointer;
      font: inherit;
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
    }
    button.primary { background: var(--faserf-accent, oklch(0.58 0.17 265)); color: var(--faserf-on-accent, #0b1220); border-color: transparent; }
    button.danger { background: var(--faserf-err-soft, rgba(239, 68, 68, 0.16)); color: var(--faserf-err, #ef4444); }
    button.link { border: none; background: transparent; min-height: 32px; padding-inline: var(--faserf-space-2xs, 0.25rem); color: var(--faserf-accent-text, #38bdf8); }
    button:focus-visible { outline: 2px solid var(--faserf-focus-ring, var(--faserf-accent)); outline-offset: 2px; }
  `, I([C({
	type: Boolean,
	reflect: !0
})], L.prototype, "open", void 0), I([C({
	type: String,
	reflect: !0
})], L.prototype, "variant", void 0), I([C({
	type: String,
	reflect: !0
})], L.prototype, "tone", void 0), I([C({ type: String })], L.prototype, "heading", void 0), I([C({ type: String })], L.prototype, "message", void 0), I([C({ type: String })], L.prototype, "badge", void 0), I([C({
	type: Number,
	attribute: "occurrence-count"
})], L.prototype, "occurrenceCount", void 0), I([C({ type: Number })], L.prototype, "progress", void 0), I([C({ type: String })], L.prototype, "eta", void 0), I([C({ type: String })], L.prototype, "details", void 0), I([C({ type: Boolean })], L.prototype, "expanded", void 0), I([C({ attribute: !1 })], L.prototype, "checklist", void 0), I([C({
	type: Boolean,
	reflect: !0
})], L.prototype, "silent", void 0), I([C({ attribute: !1 })], L.prototype, "actions", void 0), I([C({
	type: String,
	attribute: "undo-label"
})], L.prototype, "undoLabel", void 0), I([C({ type: Boolean })], L.prototype, "dismissible", void 0), customElements.get("faserf-live-card") || customElements.define("faserf-live-card", L);
// ../../repo-template/frontend-template/ui-core/dist/components/card.js
var so, co = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, lo = class extends N {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.interactive = !1;
	}
	render() {
		return A`
      <article data-faserf-card>
        ${this.heading || this.subtitle ? A`
              <header>
                <div>
                  ${this.heading ? A`<h3>${this.heading}</h3>` : null}
                  ${this.subtitle ? A`<p class="sub">${this.subtitle}</p>` : null}
                </div>
                <slot name="actions"></slot>
              </header>
            ` : null}
        <div class="body"><slot></slot></div>
        <div class="footer"><slot name="footer"></slot></div>
      </article>
    `;
	}
};
so = lo, so.styles = s`
    :host {
      display: block;
      container-type: inline-size;
    }
    article {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-sm, 0.75rem);
      padding: var(--faserf-space-lg, 1.25rem);
      border-radius: var(--faserf-radius-lg, 18px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
      box-shadow: var(--faserf-shadow-1, 0 4px 16px rgba(0, 0, 0, 0.12));
      color: var(--faserf-text, #f3f6fb);
    }
    :host([interactive]) article:hover {
      border-color: var(--faserf-accent, oklch(0.58 0.17 265));
      box-shadow: var(--faserf-shadow-2, 0 8px 28px rgba(0, 0, 0, 0.2));
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--faserf-space-xs, 0.5rem);
    }
    h3 {
      margin: 0;
      font-size: var(--faserf-text-lg, 1.05rem);
      font-weight: 700;
    }
    .sub {
      margin: 2px 0 0;
      font-size: var(--faserf-text-xs, 0.82rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .footer:empty {
      display: none;
    }
  `, co([C({ type: String })], lo.prototype, "heading", void 0), co([C({ type: String })], lo.prototype, "subtitle", void 0), co([C({
	type: Boolean,
	reflect: !0
})], lo.prototype, "interactive", void 0), customElements.get("faserf-card") || customElements.define("faserf-card", lo);
// ../../repo-template/frontend-template/ui-core/dist/components/stat.js
var uo, fo = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, po = class extends N {
	constructor() {
		super(...arguments), this.label = "", this.value = "", this.delta = "", this.trend = "neutral", this.subtitle = "";
	}
	render() {
		return A`
      <div class="stat" data-faserf-stat>
        <div class="label">${this.label}</div>
        <div class="value">${k(this.value)}</div>
        ${this.delta || this.subtitle ? A`
              <div class="meta">
                ${this.delta ? A`<span class=${`delta ${this.trend}`}>${this.delta}</span>` : null}
                ${this.subtitle ? A`<span>${this.subtitle}</span>` : null}
              </div>
            ` : null}
      </div>
    `;
	}
};
uo = po, uo.styles = s`
    :host {
      display: block;
    }
    .stat {
      display: flex;
      flex-direction: column;
      gap: var(--faserf-space-2xs, 0.25rem);
      padding: var(--faserf-space-md, 1rem);
      border-radius: var(--faserf-radius-md, 14px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
    }
    .label {
      font-size: var(--faserf-text-xs, 0.78rem);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--faserf-text-muted, #94a3b8);
    }
    .value {
      font-size: var(--faserf-text-3xl, clamp(1.5rem, 3vw, 2.1rem));
      font-weight: 800;
      letter-spacing: -0.025em;
      font-variant-numeric: tabular-nums;
      color: var(--faserf-text, #f3f6fb);
    }
    .meta {
      display: flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      font-size: var(--faserf-text-xs, 0.8rem);
      color: var(--faserf-text-muted, #94a3b8);
    }
    .delta {
      font-weight: 700;
      padding: 2px 8px;
      border-radius: var(--faserf-radius-full, 999px);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.14));
    }
    .delta.ok {
      color: var(--faserf-ok, #22c55e);
      background: var(--faserf-ok-soft, rgba(34, 197, 94, 0.14));
    }
    .delta.warn {
      color: var(--faserf-warn, #f59e0b);
      background: var(--faserf-warn-soft, rgba(245, 158, 11, 0.14));
    }
    .delta.err {
      color: var(--faserf-err, #ef4444);
      background: var(--faserf-err-soft, rgba(239, 68, 68, 0.14));
    }
  `, fo([C({ type: String })], po.prototype, "label", void 0), fo([C({ type: String })], po.prototype, "value", void 0), fo([C({ type: String })], po.prototype, "delta", void 0), fo([C({ type: String })], po.prototype, "trend", void 0), fo([C({ type: String })], po.prototype, "subtitle", void 0), customElements.get("faserf-stat") || customElements.define("faserf-stat", po);
// ../../repo-template/frontend-template/ui-core/dist/components/data-table.js
var mo, ho = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, go = class extends N {
	constructor() {
		super(...arguments), this.columns = [], this.rows = [], this.loading = !1, this.error = "", this.emptyTitle = "No records found", this.emptyDescription = "", this.caption = "";
	}
	render() {
		return this.loading ? A`<faserf-skeleton count="4" height="2.25rem"></faserf-skeleton>` : this.error ? A`
        <faserf-error-state
          heading="Failed to load data"
          .message=${ft(this.error)}
          @retry=${(e) => {
			e.stopPropagation(), this.dispatchEvent(new CustomEvent("retry", {
				bubbles: !0,
				composed: !0
			}));
		}}
        ></faserf-error-state>
      ` : this.rows.length ? A`
      <div class="table-wrap" data-faserf-data-table>
        <table role="table">
          ${this.caption ? A`<caption>${this.caption}</caption>` : null}
          <thead role="rowgroup">
            <tr role="row">
              ${this.columns.map((e) => A`<th scope="col" role="columnheader" class=${`align-${e.align ?? "left"}`}>${e.label}</th>`)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            ${this.rows.map((e) => A`
                <tr role="row">
                  ${this.columns.map((t) => A`
                      <td role="cell" data-label=${t.label} class=${`align-${t.align ?? "left"}`}>
                        ${k(e[t.key])}
                      </td>
                    `)}
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    ` : A`
        <faserf-empty-state
          .heading=${this.emptyTitle}
          .description=${this.emptyDescription}
        ></faserf-empty-state>
      `;
	}
};
mo = go, mo.styles = s`
    :host {
      display: block;
      container-type: inline-size;
    }
    .table-wrap {
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
      border-radius: var(--faserf-radius-lg, 18px);
      background: var(--faserf-surface, rgba(20, 25, 35, 0.8));
      overflow-x: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: var(--faserf-text-sm, 0.875rem);
    }
    th,
    td {
      padding: var(--faserf-space-sm, 0.75rem) var(--faserf-space-md, 1rem);
      border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.16));
      text-align: start;
      font-variant-numeric: tabular-nums;
    }
    .align-left {
      text-align: start;
    }
    .align-right {
      text-align: end;
    }
    .align-center {
      text-align: center;
    }
    th {
      font-size: var(--faserf-text-xs, 0.75rem);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--faserf-text-muted, #94a3b8);
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.06));
    }
    tr:last-child td {
      border-bottom: none;
    }
    @container (max-width: 34rem) {
      table,
      thead,
      tbody,
      tr,
      td {
        display: block;
        width: 100%;
        box-sizing: border-box;
      }
      thead {
        display: none;
      }
      tr {
        border-bottom: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
        padding: var(--faserf-space-xs, 0.5rem) var(--faserf-space-sm, 0.75rem);
      }
      td,
      td.align-left,
      td.align-right,
      td.align-center {
        display: flex;
        justify-content: space-between;
        gap: var(--faserf-space-sm, 0.75rem);
        border-bottom: none;
        padding: 4px 0;
        text-align: end;
      }
      td::before {
        content: attr(data-label);
        font-weight: 600;
        color: var(--faserf-text-muted, #94a3b8);
        text-align: start;
      }
    }
  `, ho([C({ type: Array })], go.prototype, "columns", void 0), ho([C({ type: Array })], go.prototype, "rows", void 0), ho([C({ type: Boolean })], go.prototype, "loading", void 0), ho([C({ type: String })], go.prototype, "error", void 0), ho([C({
	type: String,
	attribute: "empty-title"
})], go.prototype, "emptyTitle", void 0), ho([C({
	type: String,
	attribute: "empty-description"
})], go.prototype, "emptyDescription", void 0), ho([C({ type: String })], go.prototype, "caption", void 0), customElements.get("faserf-data-table") || customElements.define("faserf-data-table", go);
// ../../repo-template/frontend-template/ui-core/dist/components/charts.js
function _o(e, t = 64, n = 22, r = 2) {
	let i = e.filter((e) => typeof e == "number" && Number.isFinite(e));
	if (i.length < 2) return "";
	let a = Math.min(...i), o = Math.max(...i) - a || 1, s = Math.max(1, n - r * 2);
	return i.map((e, c) => {
		let l = c / (i.length - 1) * t, u = n - r - (e - a) / o * s;
		return `${l.toFixed(1)},${u.toFixed(1)}`;
	}).join(" ");
}
function es(e, t = {}) {
	let n = t.width ?? 64, r = t.height ?? 22, i = _o(e, n, r);
	if (!i) return null;
	let a = t.color ?? "var(--faserf-accent)";
	return A`
    <svg
      role="img"
      aria-label=${t.label ?? "Trend sparkline"}
      viewBox="0 0 ${n} ${r}"
      preserveAspectRatio="none"
      style="width:${n}px;height:${r}px;overflow:visible;flex-shrink:0;"
    >
      <polyline
        fill="none"
        stroke=${a}
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        points=${i}
      />
    </svg>
  `;
}
function ts(e, t = {}) {
	if (!e.length) return A`<faserf-empty-state heading=${t.emptyHeading ?? "No breakdown data available"}></faserf-empty-state>`;
	let n = e.slice(0, t.maxItems ?? 12), r = Math.max(...n.map((e) => Math.max(0, e.pct ?? e.value)), 1);
	return A`
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${n.map((e) => {
		let n = Math.min(100, Math.max(0, (e.pct ?? e.value) / r * 100)), i = e.color ?? t.defaultColor ?? "var(--faserf-accent)", a = e.displayValue ?? D(e.value), o = e.pct === void 0 ? null : `${e.pct.toFixed(1)}%`;
		return A`
          <div
            role=${t.onSelect ? "button" : "presentation"}
            tabindex=${t.onSelect ? "0" : "-1"}
            style="display:flex;flex-direction:column;gap:4px;cursor:${t.onSelect ? "pointer" : "default"};"
            @click=${() => t.onSelect?.(e.label)}
            @keydown=${(n) => {
			t.onSelect && (n.key === "Enter" || n.key === " ") && (n.preventDefault(), t.onSelect(e.label));
		}}
          >
            <div style="display:flex;justify-content:space-between;gap:8px;font-size:var(--faserf-text-sm,0.875rem);">
              <span>${e.label}</span>
              <span class="faserf-num">
                <strong>${a}</strong>
                ${o ? A` <span style="color:var(--faserf-text-muted);">· ${o}</span>` : null}
              </span>
            </div>
            <div style="height:8px;border-radius:999px;background:var(--faserf-surface-2);overflow:hidden;">
              <div style="height:100%;width:${n.toFixed(1)}%;border-radius:999px;background:${i};transition:width 240ms var(--faserf-ease-emphasized);"></div>
            </div>
          </div>
        `;
	})}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-shell/styles.js
var ns = s`
  ${s`
  :host {
    position: relative;
    isolation: isolate;
    overflow-x: clip;
    display: block;
    min-height: 100dvh;
    background: var(--ha-panel-background, var(--primary-background-color, var(--faserf-bg)));
    color: var(--primary-text-color, var(--faserf-text));
    font-family: var(--ha-font-family-body, var(--faserf-font-sans));
    -webkit-font-smoothing: antialiased;
    --accent: var(--primary-color, var(--faserf-accent));
    --accent-fg: var(--text-primary-color, var(--faserf-on-accent));
    --surface: var(--ha-card-background, var(--card-background-color, var(--faserf-surface)));
    --surface-2: var(--secondary-background-color, var(--faserf-surface-2));
    --border: var(--divider-color, var(--faserf-border));
    --muted: var(--secondary-text-color, var(--faserf-text-muted));
    --pos: var(--success-color, var(--faserf-ok));
    --neg: var(--error-color, var(--faserf-err));
    --warn: var(--warning-color, var(--faserf-warn));
    --card-radius: var(--ha-card-border-radius, var(--faserf-radius-md));
    --ha-rail-width: 224px;
  }

  :host::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background: var(--ha-ui-ambient-mesh, none);
  }

  :host([data-faserf-oled])::before,
  :host([data-faserf-eco])::before {
    background: none;
  }

  .ha-topbar,
  .ha-content {
    position: relative;
    z-index: 1;
  }

  * {
    box-sizing: border-box;
  }

  .ha-topbar {
    position: sticky;
    top: 0;
    z-index: 30;
    width: 100%;
    max-width: 100%;
    height: calc(56px + env(safe-area-inset-top, 0px));
    padding: env(safe-area-inset-top, 0px) max(10px, env(safe-area-inset-right, 0px)) 0 max(8px, env(safe-area-inset-left, 0px));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    background: var(--ha-panel-toolbar-background, var(--ha-ui-glass-elevated, var(--surface)));
    color: var(--app-header-text-color, var(--primary-text-color));
    border-bottom: 1px solid var(--ha-ui-glass-border, var(--border));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(185%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(185%));
    transition:
      height 260ms var(--ha-ui-spring, cubic-bezier(0.22, 1, 0.36, 1)),
      box-shadow 220ms ease,
      background 220ms ease;
  }

  :host([data-scroll-compact]) .ha-topbar {
    height: calc(46px + env(safe-area-inset-top, 0px));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-soft);
  }

  .ha-topbar-left,
  .ha-topbar-right {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
  }

  .ha-topbar-left {
    flex: 1 1 auto;
    overflow: hidden;
  }

  .ha-topbar-right {
    flex: 0 0 auto;
  }

  @media (max-width: 519px) {
    .ha-topbar {
      gap: 4px;
      padding-left: max(4px, env(safe-area-inset-left, 0px));
      padding-right: max(6px, env(safe-area-inset-right, 0px));
    }
    .ha-topbar-left,
    .ha-topbar-right {
      gap: 2px;
    }
    .ha-topbar .ha-icon-btn {
      min-width: 38px;
      min-height: 38px;
      width: 38px;
      height: 38px;
    }
    .ha-topbar-title {
      font-size: 0.96rem;
    }
  }

  .ha-mobile-more-wrap {
    display: inline-flex;
    position: relative;
  }

  .ha-desktop-action {
    display: none !important;
  }

  @media (min-width: 520px) {
    .ha-mobile-more-wrap {
      display: none !important;
    }
    .ha-desktop-action {
      display: inline-flex !important;
    }
  }

  .ha-overflow-menu {
    position: absolute;
    top: 48px;
    right: 0;
    z-index: 60;
    min-width: 196px;
    max-width: calc(100vw - 24px);
    background: var(--ha-ui-glass-elevated, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-radius: 14px;
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ha-overflow-item {
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.84rem;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 10px;
    border-radius: 9px;
    text-align: left;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .ha-overflow-item:hover {
    background: var(--surface-2);
  }

  .ha-topbar-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    margin-left: 2px;
  }

  .ha-topbar-icon {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    background: color-mix(in oklch, var(--accent) 16%, transparent);
    color: var(--accent);
  }

  .ha-topbar-title {
    margin: 0;
    font-size: 1.04rem;
    font-weight: 700;
    letter-spacing: -0.015em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-icon-btn {
    position: relative;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--app-header-text-color, var(--primary-text-color));
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.15s ease, transform 0.14s ease;
  }

  .ha-icon-btn:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }

  .ha-icon-btn:hover:not(:disabled) {
    background: var(--surface-2);
  }

  .ha-icon-btn:active:not(:disabled) {
    transform: scale(0.94);
  }

  .ha-icon-btn.active {
    color: var(--accent);
    background: color-mix(in oklch, var(--accent) 14%, transparent);
  }

  .ha-icon-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .ha-badge-dot {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    border: 2px solid var(--app-header-background-color, var(--surface));
  }

  @keyframes ha-spin {
    to {
      transform: rotate(360deg);
    }
  }

  .ha-spin {
    animation: ha-spin 0.9s linear infinite;
  }

  .ha-dock {
    position: fixed;
    left: max(12px, env(safe-area-inset-left, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    z-index: 35;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    pointer-events: none;
    transform: translate3d(0, 0, 0) scale(1);
    opacity: 1;
    will-change: transform, opacity;
    transition:
      transform 320ms var(--ha-ui-spring, cubic-bezier(0.22, 1, 0.36, 1)),
      opacity 220ms ease;
  }

  :host([data-scroll-hidden]) .ha-dock {
    transform: translate3d(0, calc(100% + 28px), 0) scale(0.94);
    opacity: 0;
  }

  :host([data-scroll-hidden]) .ha-dock .ha-nav-strip,
  :host([data-scroll-hidden]) .ha-dock .ha-dock-action {
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-topbar,
    .ha-dock,
    .ha-icon-btn,
    .ha-nav-strip button,
    .ha-dock-action,
    .ha-skeleton {
      transition: none !important;
      animation: none !important;
    }
  }

  .ha-nav-strip {
    pointer-events: auto;
    flex: 1 1 auto;
    min-width: 0;
    max-width: 480px;
    overflow: hidden;
    display: flex;
    align-items: stretch;
    justify-content: space-around;
    gap: 2px;
    padding: 4px;
    border-radius: 999px;
    background: var(--ha-ui-glass-elevated, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
  }

  .ha-dock-action {
    pointer-events: auto;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    background: var(--ha-ui-glass-elevated, var(--surface));
    color: var(--primary-text-color);
    font: inherit;
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
    cursor: pointer;
    transition: transform var(--ha-ui-spring-fast, 200ms ease), color 160ms ease, border-color 160ms ease;
  }

  .ha-dock-action-label {
    display: none;
    font-size: 0.84rem;
    font-weight: 600;
  }
`}

  .ha-dock-action:hover {
    border-color: var(--accent);
  }

  .ha-dock-action:active {
    transform: scale(0.94);
  }

  .ha-dock-action.active {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 45%, var(--ha-ui-glass-border));
    background: color-mix(in srgb, var(--accent) 16%, var(--ha-ui-glass-elevated));
  }

  .ha-nav-strip button {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    min-height: var(--faserf-tap-min, 44px);
    border: none;
    border-radius: 999px;
    padding: 7px 8px;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.69rem;
    font-weight: 600;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    cursor: pointer;
    transition: background 180ms ease, color 180ms ease, transform 140ms ease;
  }

  .ha-nav-strip button:focus-visible,
  .ha-dock-action:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }

  .ha-nav-strip button .ha-nav-label {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ha-nav-badge {
    font-size: 0.66rem;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent);
    display: none;
  }

  .ha-nav-strip button:hover {
    color: var(--primary-text-color);
    background: var(--surface-2);
  }

  .ha-nav-strip button.active {
    background: color-mix(in oklch, var(--accent) 14%, transparent);
    color: var(--accent);
  }

  .ha-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 14px max(12px, env(safe-area-inset-right, 0px)) calc(104px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
  }

  .ha-kpi-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }

  .ha-desktop-only {
    display: none;
  }

  .ha-mobile-only {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .ha-mobile-row {
    background: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  @keyframes ha-shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .ha-skeleton {
    border-radius: 10px;
    background: linear-gradient(
      90deg,
      var(--surface-2) 25%,
      color-mix(in srgb, var(--muted) 18%, transparent) 50%,
      var(--surface-2) 75%
    );
    background-size: 200% 100%;
    animation: ha-shimmer 1.3s ease-in-out infinite;
  }

  .ha-toast {
    position: fixed;
    left: max(12px, env(safe-area-inset-left, 0px));
    right: max(12px, env(safe-area-inset-right, 0px));
    bottom: calc(76px + env(safe-area-inset-bottom, 0px));
    z-index: 45;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 12px;
    background: var(--ha-ui-glass-elevated, var(--surface));
    color: var(--primary-text-color);
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-left: 4px solid var(--accent);
    backdrop-filter: var(--ha-ui-glass-blur, blur(20px));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(20px));
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-3));
    font-size: 0.85rem;
  }

  .ha-toast.ok {
    border-left-color: var(--pos);
  }

  .ha-toast.err {
    border-left-color: var(--neg);
  }

  @media (min-width: 641px) {
    .ha-kpi-grid {
      grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
      gap: 12px;
    }
    .ha-desktop-only {
      display: block;
    }
    .ha-mobile-only {
      display: none;
    }
    .ha-dock {
      top: calc(56px + env(safe-area-inset-top, 0px) + 10px);
      bottom: auto;
    }
    .ha-content {
      padding-top: 76px;
      padding-bottom: calc(28px + env(safe-area-inset-bottom, 0px));
    }
    .ha-toast {
      left: auto;
      right: max(20px, env(safe-area-inset-right, 0px));
      bottom: calc(20px + env(safe-area-inset-bottom, 0px));
      max-width: 420px;
    }
  }

  @media (min-width: 960px) {
    .ha-topbar {
      padding-left: calc(var(--ha-rail-width) + 16px);
      padding-right: 18px;
    }
    .ha-dock {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: var(--ha-rail-width);
      flex-direction: column;
      justify-content: flex-start;
      align-items: stretch;
      padding: calc(14px + env(safe-area-inset-top, 0px)) 10px calc(16px + env(safe-area-inset-bottom, 0px));
      background: var(--ha-ui-glass-elevated, var(--surface));
      border-right: 1px solid var(--ha-ui-glass-border, var(--border));
      backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      pointer-events: auto;
      gap: 12px;
      transform: none !important;
      opacity: 1 !important;
    }
    .ha-nav-strip {
      position: sticky;
      top: 14px;
      max-width: none;
      flex-direction: column;
      justify-content: flex-start;
      gap: 4px;
      padding: 0;
      border-radius: 0;
      background: transparent;
      border: none;
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
    .ha-nav-strip button {
      flex: 0 0 auto;
      flex-direction: row;
      justify-content: flex-start;
      gap: 10px;
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 0.84rem;
    }
    .ha-nav-badge {
      display: inline-block;
      margin-left: auto;
    }
    .ha-dock-action {
      width: 100%;
      height: auto;
      border-radius: 12px;
      padding: 10px 12px;
      justify-content: flex-start;
      box-shadow: none;
      background: var(--surface-2);
    }
    .ha-dock-action-label {
      display: inline;
    }
    .ha-content {
      max-width: none;
      margin-left: var(--ha-rail-width);
      padding: 20px 24px 36px;
    }
  }
`;
function rs(e, t = !1) {
	let n = e || "/";
	try {
		let e = window.parent && window.parent !== window ? window.parent : window;
		if (e.history?.pushState) {
			t ? e.history.replaceState(e.history.state, "", n) : e.history.pushState(null, "", n), e.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: t } }));
			return;
		}
	} catch {}
	try {
		window.parent?.location?.assign(n);
	} catch {
		window.location.assign(n);
	}
}
function is() {
	try {
		if (window.parent && window.parent !== window) {
			if (window.parent.history.length > 1) {
				window.parent.history.back();
				return;
			}
			window.parent.location.assign("/");
			return;
		}
	} catch {}
	window.history.length > 1 ? window.history.back() : window.location.assign("/");
}
function as(e, t) {
	let n = et(e), r = typeof t == "boolean" ? t : e.hass?.themes?.darkMode, i = n.theme === "auto" && typeof r == "boolean" ? r ? "dark" : "light" : n.theme;
	return tt(i, i === "dark" && n.oled, {
		root: e,
		persist: !1
	}), i;
}
function os(e) {
	e.host.hasAttribute("data-faserf-theme") || as(e.host);
	let t = e.standalone ? !1 : e.showSidebarToggle ?? !0, n = e.standalone ? !1 : e.showBack ?? !0;
	return A`
    <header class="ha-topbar">
      <div class="ha-topbar-left">
        ${t ? A`
              <button
                class="ha-icon-btn"
                title="Toggle Home Assistant sidebar"
                aria-label="Toggle Home Assistant sidebar"
                @click=${() => function(e) {
		e.dispatchEvent(new CustomEvent("hass-toggle-menu", {
			bubbles: !0,
			composed: !0
		}));
		try {
			((window.parent?.document)?.querySelector("home-assistant"))?.dispatchEvent(new CustomEvent("hass-toggle-menu", {
				bubbles: !0,
				composed: !0
			}));
		} catch {}
	}(e.host)}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
                </svg>
              </button>
            ` : j}
        ${n ? A`
              <button
                class="ha-icon-btn"
                title="Back to Home Assistant"
                aria-label="Back to Home Assistant"
                @click=${() => e.onBack ? e.onBack() : is()}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                </svg>
              </button>
            ` : j}
        <div class="ha-topbar-title-wrap">
          <div class="ha-topbar-icon" aria-hidden="true">${e.icon}</div>
          <h1 class="ha-topbar-title">${e.title}</h1>
        </div>
      </div>
      <div class="ha-topbar-right">${e.actions ?? j}</div>
    </header>
  `;
}
function ss(e, t, n, r = "Panel sections", i) {
	let a = A`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>
    </svg>
  `;
	return A`
    <div class="ha-dock">
      <nav class="ha-nav-strip" aria-label=${r}>
        ${e.map((e) => A`
            <button
              class=${t === e.id ? "active" : ""}
              aria-current=${t === e.id ? "page" : "false"}
              @click=${() => n(e.id)}
            >
              ${e.icon ?? j}
              <span class="ha-nav-label">${e.shortLabel ?? e.label}</span>
              ${e.badge === void 0 ? j : A`<span class="ha-nav-badge">${e.badge}</span>`}
            </button>
          `)}
      </nav>
      ${i ? A`
            <button
              class="ha-dock-action ${i.active ? "active" : ""}"
              title=${i.label ?? "Settings & About"}
              aria-label=${i.label ?? "Settings & About"}
              @click=${i.onClick}
            >
              ${i.icon ?? a}
              <span class="ha-dock-action-label">${i.label ?? "System"}</span>
            </button>
          ` : j}
    </div>
  `;
}
function cs(e, t = typeof window < "u" ? window.location.search : "", n = typeof window < "u" ? window.location.pathname : "", r = typeof window < "u" ? window.location.hash : "") {
	let i = new URLSearchParams(t), a = function(e) {
		let t = (e || "").replace(/^#/, "").trim();
		return t ? t.includes("=") ? new URLSearchParams(t) : new URLSearchParams(`tab=${encodeURIComponent(t)}`) : new URLSearchParams();
	}(r), o = i.get("config_entry") || a.get("config_entry") || void 0, s = i.get("step") || a.get("step") || void 0, c = (i.get("tab") || i.get("view") || a.get("tab") || a.get("view") || "").toLowerCase(), l = (i.get("sub") || a.get("sub") || "").toLowerCase(), u = i.get("section") || a.get("section") || void 0, d = (n || "").replace(/\/+$/, "").toLowerCase();
	if (o || c === "settings" || c === "config" || d.endsWith("/settings") || d.endsWith("/config")) return {
		tab: "system",
		sysTab: "config",
		entryId: o,
		...s ? { stepId: s } : {}
	};
	if (c === "about" || d.endsWith("/about")) return {
		tab: "system",
		sysTab: "about",
		aboutSubTab: l === "readme" || l === "issues" || l === "overview" ? l : void 0,
		readmeSectionId: u
	};
	if (c === "custom" && e?.customSubpage?.enabled !== !1) return {
		tab: "custom",
		sysTab: "config"
	};
	if (c === "overview" && e?.overviewMode !== "disabled") return {
		tab: "overview",
		sysTab: "config"
	};
	let f = e?.startTab;
	return f === "settings" ? {
		tab: "system",
		sysTab: "config"
	} : f === "about" ? {
		tab: "system",
		sysTab: "about"
	} : f === "custom" && e?.customSubpage?.enabled !== !1 || e?.overviewMode === "disabled" && e?.customSubpage?.enabled !== !1 ? {
		tab: "custom",
		sysTab: "config"
	} : {
		tab: "overview",
		sysTab: "config"
	};
}
function ls(e, t) {
	let n = `/config/integrations/integration/${encodeURIComponent(e)}`;
	return t ? `${n}#config_entry=${encodeURIComponent(t)}` : n;
}
function us(e) {
	if (typeof window < "u" && window.history?.replaceState) try {
		let t = new URL(window.location.href), n = t.searchParams;
		n.delete("config_entry"), n.delete("step"), n.delete("sub"), n.delete("section"), e.tab === "system" ? e.sysTab === "about" ? (n.set("tab", "about"), e.aboutSubTab && e.aboutSubTab !== "overview" && (n.set("sub", e.aboutSubTab), e.aboutSubTab === "readme" && e.readmeSectionId && n.set("section", e.readmeSectionId))) : (n.set("tab", "settings"), e.entryId && n.set("config_entry", e.entryId), e.stepId && n.set("step", e.stepId)) : e.tab && e.tab !== "overview" ? n.set("tab", e.tab) : n.delete("tab");
		let r = n.toString(), i = `${t.pathname}${r ? `?${r}` : ""}${t.hash}`;
		i !== `${window.location.pathname}${window.location.search}${window.location.hash}` && window.history.replaceState(window.history.state, "", i);
	} catch {}
}
s`
  .rf-card {
    background: var(--faserf-surface, var(--ha-card-background));
    border: 1px solid var(--faserf-border, var(--divider-color));
    border-radius: var(--faserf-radius-lg, 16px);
    padding: 0.875rem 1rem;
    color: var(--faserf-text, var(--primary-text-color));
  }
  .rf-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .rf-title-group {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 0;
  }
  .rf-dot {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    flex: 0 0 auto;
    background: var(--faserf-text-subtle);
  }
  .rf-dot.is-online {
    background: var(--faserf-ok);
  }
  .rf-dot.is-offline {
    background: var(--faserf-err);
  }
  .rf-title {
    font-weight: 600;
    font-size: 0.95rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .rf-sub {
    font-size: 0.8rem;
    color: var(--faserf-text-muted, var(--secondary-text-color));
  }
  .rf-actions {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }
  .rf-btn {
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 0.75rem;
    border-radius: var(--faserf-radius-md, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: inherit;
    font: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
  }
  .rf-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 0.5rem;
    margin-top: 0.75rem;
  }
  .rf-metric {
    background: var(--faserf-surface-2);
    border-radius: var(--faserf-radius-sm, 8px);
    padding: 0.5rem 0.65rem;
  }
  .rf-metric-label {
    font-size: 0.75rem;
    color: var(--faserf-text-muted);
  }
  .rf-metric-val {
    font-size: 0.95rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`;
// ../../repo-template/frontend-template/node_modules/lit-html/directive.js
var ds = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, fs = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), ps = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, ms = class extends ps {
	constructor(e) {
		if (super(e), this.it = j, e.type !== ds.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === j || e == null) return this._t = void 0, this.it = e;
		if (e === tr) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.it) return this._t;
		this.it = e;
		let t = [e];
		return t.raw = t, this._t = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
ms.directiveName = "unsafeHTML", ms.resultType = 1;
var hs = fs(ms), gs = s`
  .ha-subtabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ha-subtab {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text-muted, var(--muted));
    border-radius: 999px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 8px 14px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 180ms var(--ha-ui-spring);
  }
  .ha-subtab:focus-visible,
  .ha-link-tile:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-subtab.active {
    background: var(--faserf-accent, var(--accent));
    color: var(--faserf-on-accent, var(--accent-fg));
    border-color: transparent;
  }
  .ha-link-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }
  .ha-link-tile {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 13px 15px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--ha-ui-glass-bg, var(--faserf-surface, var(--surface)));
    border: 1px solid var(--ha-ui-glass-border, var(--faserf-border, var(--border)));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: transform var(--ha-ui-spring-fast), border-color 180ms ease;
  }
  button.ha-link-tile {
    width: 100%;
  }
  .ha-link-tile:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
  }
  .ha-link-tile-sub {
    font-size: 0.74rem;
    color: var(--muted);
  }
  .ha-about-owner {
    color: var(--accent);
    font-weight: 600;
    text-decoration: none;
  }
  .ha-about-owner:hover {
    text-decoration: underline;
  }
  .ha-md h4 {
    margin: 14px 0 6px;
    font-size: 0.94rem;
    color: var(--primary-text-color);
  }
  .ha-md p,
  .ha-md li {
    font-size: 0.85rem;
    line-height: 1.55;
    color: var(--primary-text-color);
  }
  .ha-md code {
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--surface-2);
    font-size: 0.8em;
  }
  .ha-md pre {
    overflow-x: auto;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    font-size: 0.78rem;
  }
  .ha-md a {
    color: var(--accent);
  }
  .ha-issue-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    padding: 11px 0;
    border-bottom: 1px solid var(--ha-ui-glass-border);
    text-decoration: none;
    color: inherit;
  }
  .ha-issue-row:last-child {
    border-bottom: none;
  }
  .ha-issue-row:hover strong {
    color: var(--accent);
  }
  .ha-about-footer {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--ha-ui-glass-border);
    font-size: 0.75rem;
    color: var(--muted);
    text-align: center;
  }
  .ha-about-footer a {
    color: var(--accent);
    margin: 0 8px;
    text-decoration: none;
    font-weight: 500;
  }
  .ha-about-footer a:hover {
    text-decoration: underline;
  }
  @media (prefers-reduced-motion: reduce) {
    .ha-subtab,
    .ha-link-tile {
      transition: none !important;
    }
  }
`, _s = s`
  .ha-glass-card,
  .ha-ui-card {
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-glass-border);
    border-radius: var(--card-radius, 14px);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-card-box-shadow, 0 4px 18px rgba(0, 0, 0, 0.08));
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 16px;
    margin-bottom: 12px;
    contain: layout style;
    transition:
      transform var(--ha-ui-spring-fast),
      border-color 160ms ease,
      box-shadow 180ms ease;
  }

  .ha-glass-card.interactive:hover,
  .ha-ui-card.interactive:hover {
    border-color: color-mix(in srgb, var(--accent) 44%, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float);
    transform: translate3d(0, -2px, 0);
  }

  .ha-glass-card.interactive:active,
  .ha-ui-card.interactive:active {
    transform: translate3d(0, 0, 0) scale(0.985);
  }

  .ha-hero-card {
    position: relative;
    overflow: hidden;
    background:
      radial-gradient(
        120% 90% at 10% 0%,
        color-mix(in srgb, var(--accent) 16%, transparent) 0%,
        transparent 60%
      ),
      var(--ha-ui-glass-elevated);
    border: 1px solid color-mix(in srgb, var(--accent) 24%, var(--ha-ui-glass-border));
    border-radius: calc(var(--card-radius, 14px) + 2px);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-soft);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 18px 20px;
    margin-bottom: 14px;
  }

  .ha-hero-eyebrow {
    font-size: 0.74rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
  }

  .ha-hero-value {
    font-size: clamp(1.7rem, 3.6vw, 2.35rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    margin: 4px 0 6px;
    line-height: 1.1;
  }

  .ha-hero-sub {
    font-size: 0.84rem;
    color: var(--muted);
  }

  .ha-ui-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.75rem;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 999px;
    background: var(--surface-2);
    color: var(--primary-text-color);
    border: 1px solid transparent;
    white-space: nowrap;
  }

  .ha-ui-pill.pos {
    background: rgba(16, 185, 129, 0.14);
    border-color: rgba(16, 185, 129, 0.25);
    color: var(--pos);
  }

  .ha-ui-pill.neg {
    background: rgba(239, 68, 68, 0.14);
    border-color: rgba(239, 68, 68, 0.25);
    color: var(--neg);
  }

  .ha-ui-pill.warn {
    background: rgba(245, 158, 11, 0.14);
    border-color: rgba(245, 158, 11, 0.25);
    color: var(--warn);
  }

  .ha-ui-pill.accent {
    background: color-mix(in srgb, var(--accent) 16%, transparent);
    border-color: color-mix(in srgb, var(--accent) 30%, transparent);
    color: color-mix(in srgb, var(--accent) 82%, var(--primary-text-color));
  }

  .ha-ui-btn {
    border: 1px solid var(--ha-ui-glass-border);
    border-radius: 10px;
    padding: 8px 14px;
    cursor: pointer;
    font: inherit;
    font-size: 0.84rem;
    font-weight: 600;
    background: var(--surface);
    color: var(--primary-text-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition:
      transform 120ms var(--ha-ui-spring),
      border-color 160ms ease,
      background-color 160ms ease;
  }

  .ha-ui-btn:hover:not(:disabled) {
    border-color: var(--accent);
  }

  .ha-ui-btn:active:not(:disabled) {
    transform: scale(0.97);
  }

  .ha-ui-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .ha-ui-btn.primary {
    background: var(--accent);
    color: var(--accent-fg, #ffffff);
    border-color: transparent;
  }

  .ha-ui-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgba(0, 0, 0, 0.56);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .ha-ui-modal {
    width: min(560px, 100%);
    max-height: 86vh;
    overflow-y: auto;
    border-radius: 16px;
    background: var(--ha-ui-glass-elevated);
    border: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    padding: 18px 20px;
    animation: ha-modal-in 240ms var(--ha-ui-spring) both;
  }

  .ha-ui-empty {
    text-align: center;
    padding: 28px 16px;
    color: var(--muted);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .ha-ui-empty-title {
    font-size: 0.96rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .ha-ui-skeleton {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    background: var(--surface-2);
    contain: strict;
  }

  .ha-ui-skeleton::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      transparent 0%,
      color-mix(in srgb, var(--muted) 16%, transparent) 50%,
      transparent 100%
    );
    animation: ha-shimmer-gpu 1.35s var(--ha-ui-spring) infinite;
    will-change: transform;
  }

  @keyframes ha-shimmer-gpu {
    from {
      transform: translate3d(-100%, 0, 0);
    }
    to {
      transform: translate3d(100%, 0, 0);
    }
  }

  /* Shared layout, typography, and compact control utilities */
  .ha-stack { display: flex; flex-direction: column; gap: 12px; }
  .ha-stack-sm { display: flex; flex-direction: column; gap: 8px; }
  .ha-stack-xs { display: flex; flex-direction: column; gap: 4px; }
  .ha-row { display: flex; align-items: center; gap: 8px; }
  .ha-row-wrap { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .ha-row-between { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
  .ha-row-around { display: flex; justify-content: space-around; align-items: center; flex-wrap: wrap; gap: 16px; }
  .ha-flex-1 { flex: 1; min-width: 0; }
  .ha-divider-top { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--ha-ui-glass-border); }
  .ha-heading-sm { margin: 0; font-size: 0.96rem; font-weight: 600; }
  .ha-muted { color: var(--muted); font-size: 0.85rem; }
  .ha-caption { color: var(--muted); font-size: 0.76rem; }
  .ha-mono { font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace); }
  .ha-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .ha-text-pos { color: var(--pos); }
  .ha-text-warn { color: var(--warn); }
  .ha-text-neg { color: var(--neg); }
  .ha-text-accent { color: var(--accent); }
  .ha-check-label { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.82rem; }
  .ha-card-danger { border-color: color-mix(in srgb, var(--neg) 45%, transparent); }
  .ha-ui-btn.sm { min-height: 28px; padding: 3px 9px; font-size: 0.74rem; border-radius: 8px; }
  .ha-ui-btn.danger { color: var(--neg); }
  .ha-ui-input-code {
    width: 100%; box-sizing: border-box; font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace);
    font-size: 0.78rem; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2); color: inherit;
  }
  a.ha-ui-btn { text-decoration: none; }
  .ha-card-warn { border-color: color-mix(in srgb, var(--warn) 45%, transparent); }
  .ha-kpi-value { font-size: 1.35rem; font-weight: 800; margin-top: 4px; font-variant-numeric: tabular-nums; }
  .ha-kpi-value.lg { font-size: 1.45rem; }
  .ha-kpi-value.sm { font-size: 1.15rem; }
  .ha-kpi-label { font-size: 0.74rem; color: var(--muted); }
  .ha-code-block {
    margin: 0; padding: 10px; border-radius: 10px;
    background: var(--surface-2); overflow: auto; font-size: 0.76rem;
    font-family: var(--faserf-font-mono, "IBM Plex Mono", ui-monospace, monospace);
  }
  .ha-input {
    border: 1px solid var(--ha-ui-glass-border); border-radius: 10px;
    background: var(--surface-2); color: inherit; padding: 6px 10px;
    font-size: 0.82rem; font-weight: 400; text-align: left; box-sizing: border-box;
  }
  .ha-input.full { width: 100%; }
  .ha-btn-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
  .ha-btn-row.end { justify-content: flex-end; }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/primitives.js
function ec(e, t = "neutral") {
	return A`<span class="ha-ui-pill ${t === "neutral" ? "" : t}">${e}</span>`;
}
function tc(e) {
	return A`
    <section class="ha-hero-card gpu-layer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div>
          <div class="ha-hero-eyebrow">${e.eyebrow}</div>
          <div class="ha-hero-value">${e.value}</div>
          ${e.subtitle ? A`<div class="ha-hero-sub">${e.subtitle}</div>` : j}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${e.badge ?? j}
          ${e.actions ?? j}
        </div>
      </div>
    </section>
  `;
}
function nc(e = 4, t = 88) {
	return A`
    <div class="ha-kpi-grid" aria-busy="true" aria-label="Loading">
      ${Array.from({ length: e }).map(() => A`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function rc(e = 4, t = 44) {
	return A`
    <div style="display:flex;flex-direction:column;gap:8px" aria-busy="true">
      ${Array.from({ length: e }).map(() => A`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function ic(e) {
	return A`
    <div class="ha-ui-empty">
      <div class="ha-ui-empty-title">${e.title}</div>
      ${e.subtitle ? A`<div style="font-size:0.84rem;max-width:380px">${e.subtitle}</div>` : j}
      ${e.actionLabel && e.onAction ? A`<button class="ha-ui-btn primary" @click=${e.onAction}>${e.actionLabel}</button>` : j}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/about-view.js
var ac = 3e5, oc = /* @__PURE__ */ new Map();
async function sc(e, t = !1, n) {
	if (!e) return [];
	let r = oc.get(e);
	if (!t && r && Date.now() - r.at < ac) return r.items;
	let i = `/repos/${e}/issues?state=open&per_page=8`;
	if (n && typeof n.callWS == "function") try {
		let t = await n.callWS({
			type: "ha_sentinel/github_proxy",
			path: i
		});
		if (t?.status === 200 && Array.isArray(t.data)) {
			let n = t.data.filter((e) => !e.pull_request);
			return oc.set(e, {
				at: Date.now(),
				items: n
			}), n;
		}
	} catch {}
	let a = typeof AbortController < "u" ? new AbortController() : void 0, o = a ? setTimeout(() => a.abort(), 5e3) : void 0;
	try {
		let t = await fetch(`https://api.github.com${i}`, {
			headers: { Accept: "application/vnd.github+json" },
			signal: a?.signal
		});
		if (!t.ok) throw Error(`GitHub API ${t.status}`);
		let n = (await t.json()).filter((e) => !e.pull_request);
		return oc.set(e, {
			at: Date.now(),
			items: n
		}), n;
	} catch (e) {
		if (r) return r.items;
		throw e;
	} finally {
		o !== void 0 && clearTimeout(o);
	}
}
function cc(e, t, n, r, i) {
	let a = i?.locale === "de", o = e.issueTracker ? `${e.issueTracker.replace(/\/$/, "")}/new/choose` : "", s = e.githubRepo ? `https://github.com/${e.githubRepo}/releases` : "", c = ls(e.domain), l = (e) => {
		i?.onNavigateHa ? i.onNavigateHa(e) : rs(e);
	}, u = `${e.domain} v${e.version}`;
	return A`
    <div class="ha-tab-enter">
      ${tc({
		eyebrow: e.domain,
		value: e.name,
		subtitle: `${a ? "Lizenz" : "License"}: ${e.license}${e.codeowners.length ? ` • ${a ? "Betreuer" : "Maintainers"}: ${e.codeowners.join(", ")}` : ""}`,
		badge: ec(`v${e.version}`, "accent"),
		actions: A`
          ${i?.onOpenSettings ? A`
                <button type="button" class="ha-ui-btn" @click=${i.onOpenSettings}>
                  ${a ? "Einstellungen" : "Settings"}
                </button>
              ` : j}
          ${o ? A`
                <a class="ha-ui-btn primary" href=${o} target="_blank" rel="noopener noreferrer">
                  ${a ? "Problem melden" : "Report Issue"}
                </a>
              ` : j}
        `
	})}

      <div class="ha-subtabs" role="tablist" aria-label=${a ? "Über-Bereiche" : "About sections"}>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "overview" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "overview" ? "active" : ""}"
          @click=${() => n({ subTab: "overview" })}
        >
          ${a ? "Übersicht & Credits" : "Overview & Credits"}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "readme" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "readme" ? "active" : ""}"
          @click=${() => n({ subTab: "readme" })}
        >
          README (${e.readmeSections.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected=${t.subTab === "issues" ? "true" : "false"}
          class="ha-subtab ${t.subTab === "issues" ? "active" : ""}"
          @click=${() => n({ subTab: "issues" })}
        >
          ${a ? "Offene Issues" : "Open Issues"} ${t.issues ? `(${t.issues.length})` : ""}
        </button>
      </div>

      ${t.subTab === "overview" ? A`
            <div class="ha-link-grid">
              ${e.documentation ? A`
                    <a class="ha-link-tile" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Repository</span>
                      <strong>GitHub &amp; Docs ↗</strong>
                      <span class="ha-link-tile-sub">${e.githubRepo || (a ? "Dokumentation öffnen" : "Open documentation")}</span>
                    </a>
                  ` : j}
              ${s ? A`
                    <a class="ha-link-tile" href=${s} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">${a ? "Änderungen" : "Changelog"}</span>
                      <strong>${a ? "Releases & Hinweise ↗" : "Releases & Notes ↗"}</strong>
                      <span class="ha-link-tile-sub">v${e.version}</span>
                    </a>
                  ` : j}
              ${e.issueTracker ? A`
                    <a class="ha-link-tile" href=${e.issueTracker} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Support</span>
                      <strong>Issue Tracker ↗</strong>
                      <span class="ha-link-tile-sub">${a ? "Bugs & Ideen melden" : "Report bugs & features"}</span>
                    </a>
                  ` : j}
              ${i?.standalone ? j : A`
                    <a
                      class="ha-link-tile"
                      href=${c}
                      target="_top"
                      @click=${(e) => {
		i?.onNavigateHa && (e.preventDefault(), l(c));
	}}
                    >
                      <span class="ha-hero-eyebrow">Home Assistant</span>
                      <strong>${a ? "Geräte & Dienste ↗" : "Devices & Services ↗"}</strong>
                      <span class="ha-link-tile-sub">${e.domain}</span>
                    </a>
                  `}
              ${i?.onCopyText ? A`
                    <button
                      type="button"
                      class="ha-link-tile"
                      @click=${() => i.onCopyText?.(u)}
                    >
                      <span class="ha-hero-eyebrow">${a ? "Diagnose-Info" : "Diagnostic Info"}</span>
                      <strong>${u}</strong>
                      <span class="ha-link-tile-sub">${a ? "Zum Kopieren tippen" : "Tap to copy for bug reports"}</span>
                    </button>
                  ` : A`
                    <div class="ha-link-tile" style="cursor:default">
                      <span class="ha-hero-eyebrow">${a ? "Lizenz" : "License"}</span>
                      <strong>${e.license}</strong>
                      <span class="ha-link-tile-sub">${u}</span>
                    </div>
                  `}
            </div>

            <div class="ha-glass-card">
              <div class="ha-hero-eyebrow">${a ? "Credits & Danksagung" : "Credits & Attribution"}</div>
              <p style="margin:8px 0 0;font-size:0.86rem;line-height:1.55">
                ${a ? "Basierend auf dem " : "Powered by the "}
                <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" class="ha-about-owner">
                  HA-UI Standard (FaserF/repo-template) ↗
                </a>
                ${a ? " — einem einheitlichen, modernen Home-Assistant-Panel- und Konfigurationsframework von " : " — a unified, glassmorphic Home Assistant panel & configuration framework maintained by "}
                <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" class="ha-about-owner">@FaserF</a>${e.codeowners.length ? A` (${function(e) {
		return A`${e.map((e, t) => {
			let n = e.replace(/^@/, "").trim();
			return A`${t > 0 ? ", " : ""}<a class="ha-about-owner" href=${`https://github.com/${encodeURIComponent(n)}`} target="_blank" rel="noopener noreferrer">@${n}</a>`;
		})}`;
	}(e.codeowners)})` : ""}.
              </p>
              ${e.credits.length ? A`
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
                      ${e.credits.map((e) => ec(e, "neutral"))}
                    </div>
                  ` : j}
            </div>
          ` : t.subTab === "readme" ? lc(e, t, n, a) : uc(e, t, o, a, r)}

      ${function(e, t) {
		return A`
    <footer class="ha-about-footer" data-faserf-footer>
      <div>
        <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>@FaserF ↗</a>
        ${""}
        <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>FaserF/repo-template</a>
      </div>
      <div data-faserf-ai-notice style="margin-top:6px;opacity:0.82;">
        ${e ? "KI-Transparenz: Künstliche Intelligenz unterstützt die Entwicklung und Wartung von FaserF Open-Source-Repositories unter menschlicher Kontrolle." : "AI Transparency: Artificial intelligence assists in developing and maintaining FaserF open-source repositories under human oversight."}
      </div>
    </footer>
  `;
	}(a)}
    </div>
  `;
}
function lc(e, t, n, r) {
	if (!e.readmeSections.length) return ic({
		title: r ? "Keine README gefunden" : "No README found",
		subtitle: r ? "Lege eine README.md im Repository-Root an." : "Add a README.md to the repository root."
	});
	let i = e.readmeSections.find((e) => e.id === t.readmeSectionId) ?? e.readmeSections[0];
	return A`
    <div class="ha-subtabs" role="tablist" aria-label=${r ? "README-Kapitel" : "README chapters"}>
      ${e.readmeSections.map((e) => A`
          <button
            type="button"
            role="tab"
            aria-selected=${e.id === i.id ? "true" : "false"}
            class="ha-subtab ${e.id === i.id ? "active" : ""}"
            @click=${() => n({ readmeSectionId: e.id })}
          >
            ${e.title}
          </button>
        `)}
    </div>
    <div class="ha-glass-card ha-md">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <h3 style="margin:0;font-size:1.05rem">${i.title}</h3>
        ${e.documentation ? A`
              <a class="ha-ui-btn" style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            ` : j}
      </div>
      ${hs(i.html)}
    </div>
  `;
}
function uc(e, t, n, r, i) {
	if (t.issuesLoading) return rc(4, 52);
	if (t.issuesError) return ic({
		title: r ? "GitHub-Issues konnten nicht geladen werden" : "Could not load GitHub issues",
		subtitle: t.issuesError,
		actionLabel: i ? r ? "Erneut versuchen" : "Retry" : void 0,
		onAction: i
	});
	let a = t.issues ?? [];
	return a.length ? A`
    <div class="ha-glass-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap">
        <span class="ha-hero-eyebrow">${r ? "Offene GitHub-Issues" : "Open GitHub Issues"} (${e.githubRepo})</span>
        ${i ? A`<button type="button" class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem;min-height:var(--faserf-tap-min,44px)" @click=${i}>${r ? "Aktualisieren" : "Refresh"}</button>` : j}
      </div>
      ${a.map((e) => A`
          <a class="ha-issue-row" href=${e.html_url} target="_blank" rel="noopener noreferrer">
            <div>
              <strong>#${e.number} ${e.title}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-top:3px">
                ${r ? "Erstellt am" : "Opened"} ${e.created_at.slice(0, 10)}
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              ${(e.labels ?? []).slice(0, 2).map((e) => ec(e.name, "accent"))}
            </div>
          </a>
        `)}
    </div>
  ` : ic({
		title: r ? "Keine offenen Issues" : "No Open Issues",
		subtitle: e.githubRepo ? r ? `Alles sieht sauber aus in ${e.githubRepo}.` : `Everything looks clean in ${e.githubRepo}.` : r ? "Kein GitHub-Repository verknüpft." : "No GitHub repository linked.",
		actionLabel: n ? r ? "Neues Issue öffnen" : "Open New Issue" : void 0,
		onAction: n ? () => window.open(n, "_blank", "noopener,noreferrer") : void 0
	});
}
// ../../repo-template/frontend-template/node_modules/dompurify/dist/purify.es.mjs
function dc(e, t) {
	this.v = e, this.k = t;
}
function fc(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function pc(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && (o = n.return) != null && (o = o.call(n), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function mc(e, t) {
	return pc(e, t) || hc(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function hc(e, t) {
	if (e) {
		if (typeof e == "string") return fc(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fc(e, t) : void 0;
	}
}
function gc(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof dc;
			Promise.resolve(s ? o.v : o).then(function(n) {
				if (s) {
					var c = t === "return" && o.k ? t : "next";
					if (!o.k || n.done) return r(c, n);
					n = e[c](n).value;
				}
				i(!!a.done, n);
			}, function(e) {
				r("throw", e);
			});
		} catch (e) {
			i(2, e);
		}
	}
	function i(e, i) {
		e === 2 ? t.reject(i) : t.resolve({
			value: i,
			done: e
		}), (t = t.next) ? r(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, i) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: i,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, r(e, i));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
gc.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, gc.prototype.next = function(e) {
	return this._invoke("next", e);
}, gc.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, gc.prototype.return = function(e) {
	return this._invoke("return", e);
};
var _c = Object.entries, el = Object.keys, tl = Object.setPrototypeOf, nl = Object.getPrototypeOf, rl = Object.getOwnPropertyDescriptor, R = Object.freeze, z = Object.seal, il = Object.create, al = Reflect.apply, ol = Reflect.construct, B = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
}, V = G(Array.prototype.forEach), sl = G(Array.prototype.lastIndexOf), cl = G(Array.prototype.pop), ll = G(Array.prototype.push), ul = G(Array.prototype.slice), dl = G(Array.prototype.splice), fl = Array.isArray, pl = mu(Set), ml = G(Set.prototype.add), hl = G(Set.prototype.has), gl = G(Set.prototype.delete), _l = mu(Map), eu = G(Map.prototype.get), tu = G(Map.prototype.set), nu = G(String.prototype.toLowerCase), ru = G(String.prototype.toString), iu = G(String.prototype.match), au = G(String.prototype.replace), H = G(String.prototype.indexOf), ou = G(String.prototype.trim), su = G(Number.prototype.toString), cu = G(Boolean.prototype.toString), lu = typeof BigInt > "u" ? null : G(BigInt.prototype.toString), uu = typeof Symbol > "u" ? null : G(Symbol.prototype.toString), U = G(Object.prototype.hasOwnProperty), du = G(Object.prototype.toString), fu = RegExp.prototype.test, W = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), al(fu, e, [t]);
}, pu = mu(TypeError);
function G(e) {
	return function(t) {
		return al(e, t, [...arguments].slice(1));
	};
}
function mu(e) {
	return function() {
		return ol(e, [...arguments]);
	};
}
function K(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : nu;
	if (tl(e, null), !fl(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		e[typeof i == "string" ? n(i) : i] = !0;
	}
	return e;
}
function hu(e) {
	let t = [];
	for (let n = 0; n < e.length; n++) t[n] = U(e, n) ? e[n] : null;
	return t;
}
function gu(e) {
	let t = il(null);
	for (let r of _c(e)) {
		var n = mc(r, 2);
		let e = n[0], i = n[1];
		t[e] = fl(i) ? hu(i) : i && typeof i == "object" && i.constructor === Object ? gu(i) : i;
	}
	return t;
}
function _u(e) {
	let t = il(null), n = el(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function ed(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return su(e);
		case "boolean": return cu(e);
		case "bigint": return lu ? lu(e) : "0";
		case "symbol": return uu ? uu(e) : "Symbol()";
		case "undefined": return du(e);
		case "function":
		case "object": {
			if (e === null) return du(e);
			let t = e, n = td(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : du(e);
			}
			return du(e);
		}
		default: return du(e);
	}
}
function td(e, t) {
	for (; e !== null;) {
		let n = rl(e, t);
		if (n) {
			if (n.get) return G(n.get);
			if (typeof n.value == "function") return G(n.value);
		}
		e = nl(e);
	}
	return function() {
		return null;
	};
}
function nd(e, t) {
	for (; e !== null;) {
		let n = rl(e, t);
		if (n) return n.get ? G(n.get) : null;
		e = nl(e);
	}
	return null;
}
function rd(e) {
	if (!e) return !1;
	try {
		return W(e, ""), !0;
	} catch {
		return !1;
	}
}
var id = R(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), ad = R(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), od = R([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), sd = R([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), cd = R(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), ld = R([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"none"
]), ud = R(["#text"]), dd = R(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), fd = R(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), pd = R(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), md = R([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), hd = z(/{{[\w\W]*|^[\w\W]*}}/g), gd = z(/<%[\w\W]*|^[\w\W]*%>/g), _d = z(/\${[\w\W]*/g), ef = z(/{{|}}|\${|<%|%>/), tf = z(/[{}%$<]+$/g), nf = z(/[^\t\n\f\r ]/), rf = z(/\u0000/g), af = z(/^data-[\-\w.\u00B7-\uFFFF]+$/), of = z(/^aria-[\-\w]+$/), sf = z(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), cf = z(/^(?:\w+script|data):/i), lf = z(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), uf = z(/^html$/i), df = z(/^[a-z][.\w]*(-[.\w]+)+$/i), ff = z(/<[/\w!]/g), pf = z(/<[/\w]/g), mf = z(/<[/\w]|^-?>|--!?>|<!-$/g), hf = z(/<\/no(script|embed|frames)/i), gf = z(/\/>/i), _f = z(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), ep = z(/^[\r\n\t ]+/);
function tp(e) {
	let t = e.getAttributes, n = e.getChildNodes, r = e.getParentNode, i = e.getShadowRoot, a = e.removeChild, o = e.MutationObserver, s = e.readNodeType, c = e.readNodeName, l = e.isDocumentFragment, u = e.stripAttributeNode, d = e.isPatchLinkageAttribute, f = e.transformCase, p = e.isAllowedAttribute, ee = e.isSafeForXml, m = e.getRemoved, h = e.createNodeIterator, g = e.sanitizeNode, _ = e.runShadowNodeHooks, v = null, y = null, b = function() {
		return {
			visitedNodes: v,
			returnCounts: y
		};
	}, te = function() {
		v = pl(), y = _l();
	}, x = function(e) {
		v = e.visitedNodes, y = e.returnCounts;
	}, S = function(e, t) {
		let r = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], a = [e];
		for (; a.length > 0;) {
			let e = a.pop();
			if (t(e) === !1) continue;
			if (r && s(e) === B.element) {
				let t = i(e);
				l(t) && a.push(t);
			}
			let o = n(e);
			if (o) for (let e = o.length - 1; e >= 0; --e) a.push(o[e]);
		}
	}, ne = function(e, n) {
		let r = t(e);
		if (r) for (let t = r.length - 1; t >= 0; --t) {
			let i = r[t], a = i && i.name;
			typeof a == "string" && !(n && p(a)) && u(e, i, a);
		}
	}, re = function(e) {
		S(e, (e) => {
			s(e) === B.element && ne(e, !0);
		});
	}, C = function(e) {
		re(e);
		let t = n(e);
		t && V(ul(t), (t) => {
			try {
				a(e, t);
			} catch {}
		}), s(e) === B.element && ne(e, !1);
	}, w = function(e) {
		let t = [];
		return S(e, (e) => {
			t.push(e);
		}, !0), t;
	}, ie = function(e) {
		let t = null;
		return o && V(e, (e) => {
			s(e) === B.element && f(c(e)) === "selectedcontent" && (t ||= new o(() => void 0)).observe(e, { childList: !0 });
		}), t;
	}, T = function(e) {
		V(e.takeRecords(), (e) => {
			V(e.addedNodes, re), V(e.removedNodes, re);
		}), e.disconnect();
	}, ae = function(e, t) {
		let n = pl();
		V(w(e), (e) => {
			s(e) === B.element && ml(n, e);
		}), V(t, (e) => {
			s(e) === B.element && !hl(n, e) && ne(e, !0);
		});
	}, oe = function(e, t) {
		let n = !1;
		return V(m(), (t) => {
			t.element && (n ||= t.element === e, re(t.element));
		}), ae(e, t), n;
	}, se = function(e, t) {
		C(e), oe(e, t);
	}, ce = "the tree kept changing during in-place sanitization; refusing to return it", le = function(e) {
		if (!v) return;
		ml(v, e);
		let t = eu(y, e);
		if (t !== void 0) {
			if (t >= 8) throw pu(ce);
			tu(y, e, t + 1);
		}
	}, ue = function(e) {
		v && (gl(v, e), eu(y, e) === void 0 && tu(y, e, 0));
	}, de = function(e, t, n, r) {
		let i = h(e), a;
		for (; a = i.nextNode();) hl(r, a) && !hl(v, a) && (t && _(a), g(a, n));
	};
	return {
		saveTracking: b,
		startTracking: te,
		restoreTracking: x,
		markVisited: le,
		unmarkVisited: ue,
		neutralizeSubtree: re,
		neutralizePatchLinkage: function(e) {
			ee() && S(e, (t) => {
				let n = s(t);
				if (n === B.processingInstruction || n === B.comment && W(pf, t.data)) {
					let n = t === e ? null : r(t);
					return n && (ll(m(), { element: t }), a(n, t)), !1;
				}
				if (n === B.element) {
					let e = t, n = f(c(t));
					try {
						e.hasAttribute && e.hasAttribute("patchsrc") && e.removeAttribute("patchsrc"), e.hasAttribute && e.hasAttribute("for") && d("for", n) && e.removeAttribute("for");
					} catch {}
				}
				return !0;
			});
		},
		collectLiveNodes: w,
		observeMirrorTargets: ie,
		neutralizeMirrorCopies: T,
		sanitizeUnvisitedNodes: function(e, t) {
			let n = v, r = null, i = () => (r || (r = pl(), V(t, (e) => {
				ml(r, e);
			})), r);
			for (let t = 0;; t++) {
				let r = w(e), a = [e], o = !1;
				if (V(r, (e) => {
					s(e) === B.documentFragment ? ll(a, e) : !o && !hl(n, e) && (o = hl(i(), e));
				}), !o) return;
				if (t >= 8) throw pu(ce);
				V(a, (t, n) => {
					de(t, n > 0, e, i());
				});
			}
		},
		neutralizeDiscarded: oe,
		failClosed: se
	};
}
var np = R(K({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), rp = R(K({}, ["textarea", "title"])), ip = R(K({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), ap = function() {
	return typeof window > "u" ? null : window;
}, op = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, sp = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, cp = function(e, t, n, r) {
	return U(e, t) && fl(e[t]) ? K(r.base ? _u(r.base) : {}, e[t], r.transform) : n;
}, lp = function(e, t, n) {
	let r = U(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? gu(r) : n;
};
function up() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ap(), t = (e) => up(e);
	if (t.version = "3.5.2", t.removed = [], !e || !e.document || e.document.nodeType !== B.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = e.HTMLTemplateElement, a = e.Node, o = e.Element, s = e.NodeFilter, c = e.DOMParser, l = e.MutationObserver, u = e.trustedTypes, d = o.prototype, f = td(d, "removeChild"), p = td(d, "removeAttributeNode"), ee = td(d, "nextSibling"), m = td(d, "closest"), h = td(d, "childNodes"), g = td(d, "parentNode"), _ = td(d, "shadowRoot"), v = td(d, "attributes"), y = a && a.prototype ? td(a.prototype, "nodeType") : null, b = a && a.prototype ? td(a.prototype, "nodeName") : null, te = a && a.prototype ? td(a.prototype, "ownerDocument") : null, x = function(e) {
		return y ? y(e) : e.nodeType;
	}, S = function(e) {
		return b ? b(e) : e.nodeName;
	}, ne = r.currentScript, re = ne && b && nu(b(ne)) === "script" ? ne : null, C = nd(d, "namespaceURI"), w = function(e) {
		return C ? C(e) : e.namespaceURI;
	}, ie = function(e) {
		return x(e) === B.element ? v(e) : null;
	};
	if (typeof i == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let T, ae = "", oe, se = !1, ce = 0, le = function() {
		if (ce > 0) throw pu("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, ue = function(e, t) {
		le(), ce++;
		try {
			return T[e](t);
		} finally {
			ce--;
		}
	}, de = function(e) {
		return ue("createHTML", e);
	}, fe = function(e) {
		return ue("createScriptURL", e);
	}, pe = function(e) {
		return T && mn ? de(e) : e;
	}, me = function() {
		return se ||= (oe = op(u, re), !0), oe;
	}, he = n, ge = he.implementation, _e = he.createNodeIterator, et = he.createDocumentFragment, tt = he.getElementsByTagName, nt = r.importNode, E = sp();
	t.isSupported = !!ge && typeof ge.createDocument == "function";
	let rt = hd, it = gd, at = _d, ot = af, st = of, D = cf, ct = lf, lt = df, ut = sf, O = null, dt = K({}, [
		...id,
		...ad,
		...od,
		...cd,
		...ud
	]), k = null, ft = K({}, [
		...dd,
		...fd,
		...pd,
		...md
	]), pt = null, mt = null, ht = null, gt = null, _t = null, en = !0, tn = !0, nn = !1, rn = !0, an = !1, on = !0, sn = !1, cn = !1, ln = null, un = null, dn = !1, fn = !1, pn = !1, mn = !1, hn = !0, gn = !1, _n = "user-content-", A = !0, er = !1, tr = null, j = !1, nr = null, rr = K({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), ir = null, ar = K({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), or = null, sr = K({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), cr = "http://www.w3.org/1998/Math/MathML", lr = "http://www.w3.org/2000/svg", M = "http://www.w3.org/1999/xhtml", ur = M, dr = null, fr = K({}, [
		cr,
		lr,
		M
	], ru), pr = R(K({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), mr = null, hr = R(K({}, ["annotation-xml"])), N = null, gr = R(il(null)), _r = K({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), ei = null, ti = ["application/xhtml+xml", "text/html"], P = null, ni = null, ri = null, ii = n.createElement("form"), ai = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, oi = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = gu(e), ei = ti.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, P = ei === "application/xhtml+xml" ? ru : nu, O = cp(e, "ALLOWED_TAGS", dt, { transform: P }), k = cp(e, "ALLOWED_ATTR", ft, { transform: P }), dr = cp(e, "ALLOWED_NAMESPACES", fr, { transform: ru }), or = cp(e, "ADD_URI_SAFE_ATTR", sr, {
			transform: P,
			base: sr
		}), ir = cp(e, "ADD_DATA_URI_TAGS", ar, {
			transform: P,
			base: ar
		}), nr = cp(e, "FORBID_CONTENTS", rr, { transform: P }), mt = cp(e, "FORBID_TAGS", il(null), { transform: P }), ht = cp(e, "FORBID_ATTR", il(null), { transform: P }), j = U(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? gu(e.USE_PROFILES) : e.USE_PROFILES : !1, en = e.ALLOW_ARIA_ATTR !== !1, tn = e.ALLOW_DATA_ATTR !== !1, nn = e.ALLOW_UNKNOWN_PROTOCOLS || !1, rn = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, an = e.SAFE_FOR_TEMPLATES || !1, on = e.SAFE_FOR_XML !== !1, sn = e.WHOLE_DOCUMENT || !1, fn = e.RETURN_DOM || !1, pn = e.RETURN_DOM_FRAGMENT || !1, mn = e.RETURN_TRUSTED_TYPE || !1, dn = e.FORCE_BODY || !1, hn = e.SANITIZE_DOM !== !1, gn = e.SANITIZE_NAMED_PROPS || !1, A = e.KEEP_CONTENT !== !1, er = e.IN_PLACE || !1, ut = rd(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : sf, ur = typeof e.NAMESPACE == "string" ? e.NAMESPACE : M, mr = lp(e, "MATHML_TEXT_INTEGRATION_POINTS", pr), N = lp(e, "HTML_INTEGRATION_POINTS", hr);
		let t = lp(e, "CUSTOM_ELEMENT_HANDLING", gr);
		if (pt = il(null), U(t, "tagNameCheck") && ai(t.tagNameCheck) && (pt.tagNameCheck = t.tagNameCheck), U(t, "attributeNameCheck") && ai(t.attributeNameCheck) && (pt.attributeNameCheck = t.attributeNameCheck), U(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (pt.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), z(pt), an && (tn = !1), pn && (fn = !0), j && ((U(e, "ALLOWED_TAGS") || U(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), O = K({}, ud), k = il(null), j.html === !0 && (K(O, id), K(k, dd)), j.svg === !0 && (K(O, ad), K(k, fd), K(k, md)), j.svgFilters === !0 && (K(O, od), K(k, fd), K(k, md)), j.mathMl === !0 && (K(O, cd), K(k, pd), K(k, md))), gt = null, _t = null, U(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? gt = e.ADD_TAGS : fl(e.ADD_TAGS) && (O === dt && (O = _u(O)), K(O, e.ADD_TAGS, P))), U(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? _t = e.ADD_ATTR : fl(e.ADD_ATTR) && (k === ft && (k = _u(k)), K(k, e.ADD_ATTR, P))), U(e, "ADD_FORBID_CONTENTS") && fl(e.ADD_FORBID_CONTENTS) && (nr === rr && (nr = _u(nr)), K(nr, e.ADD_FORBID_CONTENTS, P)), A && (O["#text"] = !0), sn && K(O, [
			"html",
			"head",
			"body"
		]), O.table && (O.tbody = !0, delete mt.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw pu("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw pu("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = T;
			T = e.TRUSTED_TYPES_POLICY;
			try {
				ae = de("");
			} catch (e) {
				throw T = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (T = void 0, ae = "") : (T === void 0 && (T = me()), T && typeof ae == "string" && (ae = de("")));
		ni = R(e);
	}, si = K({}, [
		...ad,
		...od,
		...sd
	]), ci = K({}, [...cd, ...ld]), li = function(e, t, n) {
		return t === M ? e === "svg" : t === cr ? e === "svg" && (n === "annotation-xml" || mr[n]) : !!si[e];
	}, ui = function(e, t, n) {
		return t === M ? e === "math" : t === lr ? e === "math" && N[n] : !!ci[e];
	}, di = function(e, t, n) {
		return t === lr && !N[n] || t === cr && !mr[n] ? !1 : !ci[e] && (_r[e] || !si[e]);
	}, fi = function(e) {
		let t = w(e), n = nu(S(e)), r = g(e), i = ur, a = "template";
		return r && x(r) === B.element && (i = w(r), a = nu(S(r))), dr[t] ? t === lr ? li(n, i, a) : t === cr ? ui(n, i, a) : t === M ? di(n, i, a) : ei === "application/xhtml+xml" : !1;
	}, pi = function(e) {
		ll(t.removed, { element: e }), F.unmarkVisited(e);
		let n = e ? g(e) : null;
		if (!n) throw pu("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		f(n, e);
	}, mi = function(e, t, n) {
		try {
			p(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, hi = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (ll(t.removed, {
			attribute: r || null,
			from: n
		}), r) mi(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (fn || pn) try {
				pi(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, gi = function(e, t) {
		return on ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, F = tp({
		getAttributes: v,
		getChildNodes: h,
		getParentNode: g,
		getShadowRoot: _,
		removeChild: f,
		MutationObserver: l,
		readNodeType: x,
		readNodeName: S,
		isDocumentFragment: (e) => da(e),
		stripAttributeNode: mi,
		isPatchLinkageAttribute: gi,
		transformCase: (e) => P(e),
		isAllowedAttribute: (e) => !!k[P(e)],
		isSafeForXml: () => on,
		getRemoved: () => t.removed,
		createNodeIterator: (e) => ta(e),
		sanitizeNode(e, t) {
			co(e, t);
		},
		runShadowNodeHooks(e) {
			pa(E.uponSanitizeShadowNode, e, null);
		}
	}), _i = function(e) {
		let t = h(e)[0];
		t && nu(S(t)) === "remove" && pi(t);
	}, ea = function(e) {
		let t = null, r = null;
		if (dn) e = "<remove></remove>" + e;
		else {
			let t = iu(e, ep);
			r = t && t[0];
		}
		ei === "application/xhtml+xml" && ur === M && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = T ? de(e) : e;
		if (ur === M) try {
			t = new c().parseFromString(i, ei);
		} catch {}
		if (!t || !t.documentElement) {
			t = ge.createDocument(ur, "template", null);
			try {
				t.documentElement.innerHTML = i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return dn && _i(a), e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), ur === M ? tt.call(t, sn ? "html" : "body")[0] : sn ? t.documentElement : a;
	}, ta = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = te ? te(e) : e.ownerDocument;
		return _e.call(n || e, e, (t ? 0 : s.SHOW_ELEMENT) | s.SHOW_COMMENT | s.SHOW_TEXT | s.SHOW_PROCESSING_INSTRUCTION | s.SHOW_CDATA_SECTION, null);
	}, na = function(e) {
		return e = au(e, rt, " "), e = au(e, it, " "), e = au(e, at, " ");
	}, ra = function(e) {
		ca(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && V(t, (e) => {
			da(e.content) && ra(e.content);
		});
	}, ia = K({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), aa = function(e) {
		if (ei === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && V(t, (t) => {
			V(ul(h(t)), (n) => {
				let r = x(n);
				if (!(r === B.text ? W(nf, n.data) : r === B.element && !ia[nu(S(n))])) return;
				let i = t;
				for (; i && nu(S(i)) !== "table";) i = i === e ? null : g(i);
				let a = i && i !== e ? g(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, oa = function(e) {
		if (ei === "application/xhtml+xml") return !1;
		let t = e.querySelectorAll?.call(e, "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr");
		if (!t || t.length === 0) return !1;
		let n = !1;
		return V(t, (e) => {
			if (n) return;
			let t = g(e), r = t && x(t) === B.element ? m(t, "table,caption,td,th") : null;
			r && nu(S(r)) !== "table" && (n = !0);
		}), n;
	}, sa = function(e, t) {
		return H(e, "{") !== -1 && H(t, "{") !== -1 || H(e, "}") !== -1 && H(t, "}") !== -1 || H(e, "$") !== -1 && H(t, "{") !== -1 || H(e, "<") !== -1 && H(t, "%") !== -1 || H(e, "%") !== -1 && H(t, ">") !== -1;
	}, ca = function(e) {
		aa(e), e.normalize();
		let t = ta(e, !0), n = null, r = [], i = "", a = "", o = t.nextNode();
		for (; o;) {
			let e = o.data;
			if (W(rf, e) && (e = au(e, rf, ""), o.data = e), W(ef, e) && (e = na(e), o.data = e), e && x(o) === B.text) {
				let t = e[0], s = e.slice(-1);
				if (H("{}%$<", s) !== -1 && (i += s, ll(r, o)), H("{}%>", t) !== -1 && (a += t), n) {
					let t = n.data;
					W(ef, t[t.length - 1] + e[0]) && (n.data = na(t + e[0]));
				}
				n = o;
			}
			o = t.nextNode();
		}
		sa(i, a) && oa(e) && V(r, (e) => {
			e.data = au(e.data, tf, "");
		});
	}, la = function(e) {
		let t = b ? b(e) : null;
		return typeof t != "string" || P(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== v(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== y(e) || e.childNodes !== h(e);
	}, ua = function(e) {
		if (!y || typeof e != "object" || !e) return null;
		try {
			let t = y(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, da = function(e) {
		return ua(e) === B.documentFragment;
	}, fa = function(e) {
		return ua(e) !== null;
	};
	function pa(e, n, r) {
		e.length !== 0 && V(e, (e) => {
			e.call(t, n, r, ni);
		});
	}
	let ma = function(e, t) {
		let n = !!ip[t], r = !!np[t];
		return !n && !r && !rp[t] || w(e) !== M ? !1 : n ? e.hasChildNodes() : fa(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && W(ff, e.textContent);
	}, ha = function(e, t, n, r) {
		return !!(on && n === B.element && (t !== "body" || g(e) !== r) && e.hasChildNodes() && !fa(e.firstElementChild) && W(ff, e.textContent) && W(ff, e.innerHTML) || on && n === B.element && ma(e, t) || n === B.processingInstruction || on && n === B.comment && W(mf, e.data));
	}, ga = function(e, t) {
		return e instanceof RegExp ? W(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, _a = function(e, t, n) {
		if (!mt[t] && ao(t) && ga(pt.tagNameCheck, t)) return !1;
		if (A && !nr[t] && !nr[nu(t)]) {
			let t = g(e), r = h(e);
			if (r && t && e !== n) {
				let n = r.length;
				for (let i = n - 1; i >= 0; --i) t.insertBefore(r[i], ee(e));
			}
		}
		return pi(e), !0;
	}, eo = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? _u(t) : t;
	}, to = function(e, t) {
		return e === t || g(e) !== null ? !1 : (er && F.neutralizeSubtree(e), F.unmarkVisited(e), !0);
	}, no = function(e, n) {
		if (F.markVisited(e), pa(E.beforeSanitizeElements, e, null), to(e, n)) return !0;
		if (la(e)) return pi(e), !0;
		let r = P(S(e)), i = x(e);
		if (O = eo(E.uponSanitizeElement, O, dt, ln), pa(E.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: O
		}), to(e, n)) return !0;
		if (ha(e, r, i, n)) return pi(e), !0;
		if ((mt[r] || !O[r] && !(gt && gt(r))) && _a(e, r, n)) return !0;
		if (i === B.element && !fi(e) || (r === "noscript" || r === "noembed" || r === "noframes") && W(hf, e.innerHTML)) return pi(e), !0;
		if (an && i === B.text) {
			let n = e.textContent, r = na(n);
			n !== r && (ll(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return pa(E.afterSanitizeElements, e, null), to(e, n);
	}, ro = function(e, t, r) {
		if (ht[t] || gi(t, e) || hn && (t === "id" || t === "name") && (r in n || r in ii)) return !1;
		if (tn && W(ot, t) || en && W(st, t)) return !0;
		if (!(k[t] || _t && _t(t, e))) return ao(e) && ga(pt.tagNameCheck, e) && ga(pt.attributeNameCheck, t, e) || t === "is" && pt.allowCustomizedBuiltInElements && ga(pt.tagNameCheck, r);
		if (or[t]) return !0;
		let i = au(r, ct, "");
		return W(ut, i) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && H(r, "data:") === 0 && ir[e] || nn && !W(D, i) ? !0 : !r;
	}, io = K({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), ao = function(e) {
		return !io[nu(e)] && W(lt, e);
	}, oo = function(e, t, n, r) {
		if (T && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return de(r);
			case "TrustedScriptURL": return fe(r);
		}
		return r;
	}, I = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !la(e) || (pi(e), !1);
		} catch {
			return hi(t, e), !1;
		}
	}, L = function(e, t) {
		return on && W(_f, t) ? !0 : nu(e) === "attributename" && H(t, "href") !== -1;
	}, so = function(e, n) {
		if (pa(E.beforeSanitizeAttributes, e, null), to(e, n)) return;
		let r = ie(e);
		if (!r || la(e)) return;
		k = eo(E.uponSanitizeAttribute, k, ft, un);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: k,
			forceKeepAttr: void 0
		}, a = r.length, o = P(S(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = P(s), d = l, f = s === "value" ? d : ou(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, pa(E.uponSanitizeAttribute, e, i), f = i.attrValue, gn && (u === "id" || u === "name") && H(f, _n) !== 0 && (hi(s, e, n), f = _n + f, p = !0), L(s, f) ? hi(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !rn && W(gf, f) ? hi(s, e, n) : (an && (f = na(f)), ro(o, u, f) ? (f = oo(o, u, c, f)) !== d && I(e, s, c, f) && p && cl(t.removed) : hi(s, e, n)) : hi(s, e, n));
		}
		pa(E.afterSanitizeAttributes, e, null), to(e, n);
	}, co = function(e, t) {
		no(e, t), so(e, t), da(e.content) && fo(e.content);
	}, lo = function(e) {
		if (!O.selectedcontent && !gt) return;
		let t = e.querySelectorAll?.call(e, "selectedcontent");
		t && t.length !== 0 && V(ul(t), (e) => {
			let t = ta(e), n = t.nextNode();
			for (; n = t.nextNode();) co(n, e);
		});
	}, uo = function(e) {
		return tr !== null && hl(tr, e);
	}, fo = function(e) {
		tr && ml(tr, e);
		let t = null, n = ta(e);
		for (pa(E.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if (pa(E.uponSanitizeShadowNode, t, null), co(t, e), x(t) === B.element) {
			let e = _(t);
			da(e) && !uo(e) && (po(e), fo(e));
		}
		lo(e), an && ca(e), pa(E.afterSanitizeShadowDOM, e, null);
	}, po = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				uo(e.shadow) || fo(e.shadow);
				continue;
			}
			let n = e.node, r = x(n) === B.element, i = h(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = b ? b(n) : null;
				if (typeof e == "string" && P(e) === "template") {
					let e = n.content;
					da(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = _(n);
				da(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, mo = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (typeof (e ||= "") != "string" && !fa(e) && typeof (e = ed(e)) != "string") throw pu("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		cn ? (O = ln, k = un) : oi(n), ri = ni, t.removed = [];
		let c = er && typeof e != "string" && fa(e), l = [], u = F.saveTracking();
		if (tr = fa(e) ? pl() : null, c) {
			F.neutralizePatchLinkage(e), l = F.collectLiveNodes(e);
			let t = S(e);
			if (typeof t == "string") {
				let n = P(t);
				if (!O[n] || mt[n]) throw F.failClosed(e, l), pu("root node is forbidden and cannot be sanitized in-place");
			}
			if (la(e)) throw F.failClosed(e, l), pu("root node is clobbered and cannot be sanitized in-place");
			F.startTracking();
		} else if (fa(e)) {
			i = ea("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === B.element && w(a) === M;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), po(i);
		} else {
			if (!fn && !an && !sn && e.indexOf("<") === -1) return pe(e);
			if (!(i = ea(e))) return fn ? null : mn ? ae : "";
		}
		let d = c ? e : i, f = null;
		try {
			c && (f = F.observeMirrorTargets(l), po(e));
			let t = ta(d);
			for (; o = t.nextNode();) co(o, d);
			c ? F.sanitizeUnvisitedNodes(e, l) : lo(i);
		} catch (t) {
			throw c && F.failClosed(e, l), t;
		} finally {
			f && F.neutralizeMirrorCopies(f), F.restoreTracking(u);
		}
		if (c) {
			if (F.neutralizeDiscarded(e, l)) throw pu("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return an && ra(e), e;
		}
		if (fn) {
			if (an && ra(i), pn) for (s = et.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (k.shadowroot || k.shadowrootmode) && (s = nt.call(r, s, !0)), s;
		}
		an && ca(i);
		let p = sn ? i.outerHTML : i.innerHTML;
		return sn && O["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && W(uf, i.ownerDocument.doctype.name) && (p = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + p), pe(p);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = ri, i = O, a = k, o = t.removed, s = tr;
		ri = null;
		try {
			return mo(e, n);
		} finally {
			ri = r, tr = s, r && (cn || oi(r), O = i, k = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		oi(e), cn = !0, ln = O, un = k;
	}, t.clearConfig = function() {
		ni = null, cn = !1, ln = null, un = null, T = oe, ae = "";
	}, t.isValidAttribute = function(e, t, n) {
		ni || oi({});
		let r = P(e), i = P(t);
		return typeof n == "string" && (L(t, n) || !rn && W(gf, n)) ? !1 : ro(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && U(E, e) && ll(E[e], t);
	}, t.removeHook = function(e, t) {
		if (U(E, e)) {
			if (t !== void 0) {
				let n = sl(E[e], t);
				return n === -1 ? void 0 : dl(E[e], n, 1)[0];
			}
			return cl(E[e]);
		}
	}, t.removeHooks = function(e) {
		U(E, e) && (E[e] = []);
	}, t.removeAllHooks = function() {
		E = sp();
	}, t;
}
up();
// \0@oxc-project+runtime@0.163.0/helpers/esm/typeof.js
function dp(e) {
	"@babel/helpers - typeof";
	return dp = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, dp(e);
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/toPrimitive.js
function fp(e, t) {
	if (dp(e) != "object" || !e) return e;
	var n;
	if (typeof Symbol < "u" && (n = e[Symbol.toPrimitive]) !== void 0) {
		var r = n.call(e, t || "default");
		if (dp(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/defineProperty.js
function q(e, t, n) {
	return (t = function(e) {
		var t = fp(e, "string");
		return dp(t) == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
// ../../repo-template/frontend-template/node_modules/marked/lib/marked.esm.js
var pp;
function mp() {
	return {
		async: !1,
		breaks: !1,
		extensions: null,
		gfm: !0,
		hooks: null,
		pedantic: !1,
		renderer: null,
		silent: !1,
		tokenizer: null,
		walkTokens: null
	};
}
var hp = mp();
function gp(e) {
	hp = e;
}
var _p = { exec: () => null };
function J(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(Y.caret, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var Y = {
	codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
	outputLinkReplace: /\\([\[\]])/g,
	indentCodeCompensation: /^(\s+)(?:```)/,
	beginningSpace: /^\s+/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	multipleSpaceGlobal: /\s+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	listReplaceTabs: /^\t+/,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: /^\[[ xX]\] /,
	listReplaceTask: /^\[[ xX]\] +/,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<(.*)>$/,
	tableDelimiter: /[:|]/,
	tableAlignChars: /^\||\| *$/g,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignRight: /^ *-+: *$/,
	tableAlignCenter: /^ *:-+: *$/,
	tableAlignLeft: /^ *:-+ *$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/gi,
	caret: /(^|[^\[])\^/g,
	percentDecode: /%25/g,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
	hrRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
	fencesBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
	headingBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
	htmlBeginRegex: (e) => RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, em = /^(?:[ \t]*(?:\n|$))+/, tm = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, nm = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, rm = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, im = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, am = /(?:[*+-]|\d{1,9}[.)])/, om = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, sm = J(om).replace(/bull/g, am).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), cm = J(om).replace(/bull/g, am).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), lm = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, um = /^[^\n]+/, dm = /(?!\s*\])(?:\\.|[^\[\]\\])+/, fm = J(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", dm).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), pm = J(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, am).getRegex(), mm = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", hm = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, gm = J("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", hm).replace("tag", mm).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), _m = J(lm).replace("hr", rm).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", mm).getRegex(), eh = {
	blockquote: J(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", _m).getRegex(),
	code: tm,
	def: fm,
	fences: nm,
	heading: im,
	hr: rm,
	html: gm,
	lheading: sm,
	list: pm,
	newline: em,
	paragraph: _m,
	table: _p,
	text: um
}, th = J("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", rm).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", mm).getRegex(), nh = {
	...eh,
	lheading: cm,
	table: th,
	paragraph: J(lm).replace("hr", rm).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", th).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", mm).getRegex()
}, rh = {
	...eh,
	html: J("^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))").replace("comment", hm).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: _p,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: J(lm).replace("hr", rm).replace("heading", " *#{1,6} *[^\n]").replace("lheading", sm).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, ih = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, ah = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, oh = /^( {2,}|\\)\n(?!\s*$)/, sh = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, ch = /[\p{P}\p{S}]/u, lh = /[\s\p{P}\p{S}]/u, uh = /[^\s\p{P}\p{S}]/u, dh = J(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, lh).getRegex(), fh = /(?!~)[\p{P}\p{S}]/u, ph = /(?!~)[\s\p{P}\p{S}]/u, mh = /(?:[^\s\p{P}\p{S}]|~)/u, hh = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, gh = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, _h = J(gh, "u").replace(/punct/g, ch).getRegex(), eg = J(gh, "u").replace(/punct/g, fh).getRegex(), tg = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", ng = J(tg, "gu").replace(/notPunctSpace/g, uh).replace(/punctSpace/g, lh).replace(/punct/g, ch).getRegex(), rg = J(tg, "gu").replace(/notPunctSpace/g, mh).replace(/punctSpace/g, ph).replace(/punct/g, fh).getRegex(), ig = J("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, uh).replace(/punctSpace/g, lh).replace(/punct/g, ch).getRegex(), ag = J(/\\(punct)/, "gu").replace(/punct/g, ch).getRegex(), og = J(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), sg = J(hm).replace("(?:-->|$)", "-->").getRegex(), cg = J("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", sg).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), lg = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, ug = J(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", lg).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), dg = J(/^!?\[(label)\]\[(ref)\]/).replace("label", lg).replace("ref", dm).getRegex(), fg = J(/^!?\[(ref)\](?:\[\])?/).replace("ref", dm).getRegex(), pg = {
	_backpedal: _p,
	anyPunctuation: ag,
	autolink: og,
	blockSkip: hh,
	br: oh,
	code: ah,
	del: _p,
	emStrongLDelim: _h,
	emStrongRDelimAst: ng,
	emStrongRDelimUnd: ig,
	escape: ih,
	link: ug,
	nolink: fg,
	punctuation: dh,
	reflink: dg,
	reflinkSearch: J("reflink|nolink(?!\\()", "g").replace("reflink", dg).replace("nolink", fg).getRegex(),
	tag: cg,
	text: sh,
	url: _p
}, mg = {
	...pg,
	link: J(/^!?\[(label)\]\((.*?)\)/).replace("label", lg).getRegex(),
	reflink: J(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", lg).getRegex()
}, hg = {
	...pg,
	emStrongRDelimAst: rg,
	emStrongLDelim: eg,
	url: J(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
	_backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
	del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
	text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, gg = {
	...hg,
	br: J(oh).replace("{2,}", "*").getRegex(),
	text: J(hg.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, _g = {
	normal: eh,
	gfm: nh,
	pedantic: rh
}, e_ = {
	normal: pg,
	gfm: hg,
	breaks: gg,
	pedantic: mg
}, t_ = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, n_ = (e) => t_[e];
function r_(e, t) {
	if (t) {
		if (Y.escapeTest.test(e)) return e.replace(Y.escapeReplace, n_);
	} else if (Y.escapeTestNoEncode.test(e)) return e.replace(Y.escapeReplaceNoEncode, n_);
	return e;
}
function i_(e) {
	try {
		e = encodeURI(e).replace(Y.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function a_(e, t) {
	let n = e.replace(Y.findPipe, (e, t, n) => {
		let r = !1, i = t;
		for (; --i >= 0 && n[i] === "\\";) r = !r;
		return r ? "|" : " |";
	}).split(Y.splitPipe), r = 0;
	if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), t) {
		if (n.length > t) n.splice(t);
		else for (; n.length < t;) n.push("");
	}
	for (; r < n.length; r++) n[r] = n[r].trim().replace(Y.slashPipe, "|");
	return n;
}
function o_(e, t, n) {
	let r = e.length;
	if (r === 0) return "";
	let i = 0;
	for (; i < r;) {
		let a = e.charAt(r - i - 1);
		if (a === t && !n) i++;
		else if (a !== t && n) i++;
		else break;
	}
	return e.slice(0, r - i);
}
function s_(e, t) {
	if (e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && --n < 0) return r;
	return n > 0 ? -2 : -1;
}
function c_(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = e[1].replace(i.other.outputLinkReplace, "$1");
	r.state.inLink = !0;
	let c = {
		type: e[0].charAt(0) === "!" ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: r.inlineTokens(s)
	};
	return r.state.inLink = !1, c;
}
function l_(e, t, n) {
	let r = e.match(n.other.indentCodeCompensation);
	if (r === null) return t;
	let i = r[1];
	return t.split("\n").map((e) => {
		let t = e.match(n.other.beginningSpace);
		if (t === null) return e;
		let [r] = t;
		return r.length >= i.length ? e.slice(i.length) : e;
	}).join("\n");
}
var u_ = class {
	constructor(e) {
		q(this, "options", void 0), q(this, "rules", void 0), q(this, "lexer", void 0), this.options = e || hp;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.rules.block.code.exec(e);
		if (t) {
			let e = t[0].replace(this.rules.other.codeRemoveIndent, "");
			return {
				type: "code",
				raw: t[0],
				codeBlockStyle: "indented",
				text: this.options.pedantic ? e : o_(e, "\n")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = l_(e, t[3] || "", this.rules);
			return {
				type: "code",
				raw: e,
				lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e = t[2].trim();
			if (this.rules.other.endingHash.test(e)) {
				let t = o_(e, "#");
				(this.options.pedantic || !t || this.rules.other.endingSpaceChar.test(t)) && (e = t.trim());
			}
			return {
				type: "heading",
				raw: t[0],
				depth: t[1].length,
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	hr(e) {
		let t = this.rules.block.hr.exec(e);
		if (t) return {
			type: "hr",
			raw: o_(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let e = o_(t[0], "\n").split("\n"), n = "", r = "", i = [];
			for (; e.length > 0;) {
				let t = !1, a = [], o = 0;
				for (; o < e.length; o++) if (this.rules.other.blockquoteStart.test(e[o])) a.push(e[o]), t = !0;
				else if (!t) a.push(e[o]);
				else break;
				e = e.slice(o);
				let s = a.join("\n"), c = s.replace(this.rules.other.blockquoteSetextReplace, "\n    $1").replace(this.rules.other.blockquoteSetextReplace2, "");
				n = n ? `${n}
${s}` : s, r = r ? `${r}
${c}` : c;
				let l = this.lexer.state.top;
				if (this.lexer.state.top = !0, this.lexer.blockTokens(c, i, !0), this.lexer.state.top = l, e.length === 0) break;
				let u = i.at(-1);
				if (u?.type === "code") break;
				if (u?.type === "blockquote") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.blockquote(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - t.raw.length) + o.raw, r = r.substring(0, r.length - t.text.length) + o.text;
					break;
				}
				if (u?.type === "list") {
					let t = u, a = t.raw + "\n" + e.join("\n"), o = this.list(a);
					i[i.length - 1] = o, n = n.substring(0, n.length - u.raw.length) + o.raw, r = r.substring(0, r.length - t.raw.length) + o.raw, e = a.substring(i.at(-1).raw.length).split("\n");
				}
			}
			return {
				type: "blockquote",
				raw: n,
				tokens: i,
				text: r
			};
		}
	}
	list(e) {
		let t = this.rules.block.list.exec(e);
		if (t) {
			let n = t[1].trim(), r = n.length > 1, i = {
				type: "list",
				raw: "",
				ordered: r,
				start: r ? +n.slice(0, -1) : "",
				loose: !1,
				items: []
			};
			n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
			let a = this.rules.other.listItemRegex(n), o = !1;
			for (; e;) {
				let n = !1, r = "", s = "";
				if (!(t = a.exec(e)) || this.rules.block.hr.test(e)) break;
				r = t[0], e = e.substring(r.length);
				let c = t[2].split("\n", 1)[0].replace(this.rules.other.listReplaceTabs, (e) => " ".repeat(3 * e.length)), l = e.split("\n", 1)[0], u = !c.trim(), d = 0;
				if (this.options.pedantic ? (d = 2, s = c.trimStart()) : u ? d = t[1].length + 1 : (d = t[2].search(this.rules.other.nonSpaceChar), d = d > 4 ? 1 : d, s = c.slice(d), d += t[1].length), u && this.rules.other.blankLine.test(l) && (r += l + "\n", e = e.substring(l.length + 1), n = !0), !n) {
					let t = this.rules.other.nextBulletRegex(d), n = this.rules.other.hrRegex(d), i = this.rules.other.fencesBeginRegex(d), a = this.rules.other.headingBeginRegex(d), o = this.rules.other.htmlBeginRegex(d);
					for (; e;) {
						let f = e.split("\n", 1)[0], p;
						if (l = f, this.options.pedantic ? (l = l.replace(this.rules.other.listReplaceNesting, "  "), p = l) : p = l.replace(this.rules.other.tabCharGlobal, "    "), i.test(l) || a.test(l) || o.test(l) || t.test(l) || n.test(l)) break;
						if (p.search(this.rules.other.nonSpaceChar) >= d || !l.trim()) s += "\n" + p.slice(d);
						else {
							if (u || c.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || i.test(c) || a.test(c) || n.test(c)) break;
							s += "\n" + l;
						}
						!u && !l.trim() && (u = !0), r += f + "\n", e = e.substring(f.length + 1), c = p.slice(d);
					}
				}
				i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(r) && (o = !0));
				let f = null, p;
				this.options.gfm && (f = this.rules.other.listIsTask.exec(s)) && (p = f[0] !== "[ ] ", s = s.replace(this.rules.other.listReplaceTask, "")), i.items.push({
					type: "list_item",
					raw: r,
					task: !!f,
					checked: p,
					loose: !1,
					text: s,
					tokens: []
				}), i.raw += r;
			}
			let s = i.items.at(-1);
			if (s) s.raw = s.raw.trimEnd(), s.text = s.text.trimEnd();
			else return;
			i.raw = i.raw.trimEnd();
			for (let e = 0; e < i.items.length; e++) if (this.lexer.state.top = !1, i.items[e].tokens = this.lexer.blockTokens(i.items[e].text, []), !i.loose) {
				let t = i.items[e].tokens.filter((e) => e.type === "space");
				i.loose = t.length > 0 && t.some((e) => this.rules.other.anyLine.test(e.raw));
			}
			if (i.loose) for (let e = 0; e < i.items.length; e++) i.items[e].loose = !0;
			return i;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) return {
			type: "html",
			block: !0,
			raw: t[0],
			pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
			text: t[0]
		};
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			let e = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: t[0],
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let t = this.rules.block.table.exec(e);
		if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
		let n = a_(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split("\n") : [], a = {
			type: "table",
			raw: t[0],
			header: [],
			align: [],
			rows: []
		};
		if (n.length === r.length) {
			for (let e of r) this.rules.other.tableAlignRight.test(e) ? a.align.push("right") : this.rules.other.tableAlignCenter.test(e) ? a.align.push("center") : this.rules.other.tableAlignLeft.test(e) ? a.align.push("left") : a.align.push(null);
			for (let e = 0; e < n.length; e++) a.header.push({
				text: n[e],
				tokens: this.lexer.inline(n[e]),
				header: !0,
				align: a.align[e]
			});
			for (let e of i) a.rows.push(a_(e, a.header.length).map((e, t) => ({
				text: e,
				tokens: this.lexer.inline(e),
				header: !1,
				align: a.align[t]
			})));
			return a;
		}
	}
	lheading(e) {
		let t = this.rules.block.lheading.exec(e);
		if (t) return {
			type: "heading",
			raw: t[0],
			depth: t[2].charAt(0) === "=" ? 1 : 2,
			text: t[1],
			tokens: this.lexer.inline(t[1])
		};
	}
	paragraph(e) {
		let t = this.rules.block.paragraph.exec(e);
		if (t) {
			let e = t[1].charAt(t[1].length - 1) === "\n" ? t[1].slice(0, -1) : t[1];
			return {
				type: "paragraph",
				raw: t[0],
				text: e,
				tokens: this.lexer.inline(e)
			};
		}
	}
	text(e) {
		let t = this.rules.block.text.exec(e);
		if (t) return {
			type: "text",
			raw: t[0],
			text: t[0],
			tokens: this.lexer.inline(t[0])
		};
	}
	escape(e) {
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		let t = this.rules.inline.tag.exec(e);
		if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
			type: "html",
			raw: t[0],
			inLink: this.lexer.state.inLink,
			inRawBlock: this.lexer.state.inRawBlock,
			block: !1,
			text: t[0]
		};
	}
	link(e) {
		let t = this.rules.inline.link.exec(e);
		if (t) {
			let e = t[2].trim();
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(e)) {
				if (!this.rules.other.endAngleBracket.test(e)) return;
				let t = o_(e.slice(0, -1), "\\");
				if ((e.length - t.length) % 2 == 0) return;
			} else {
				let e = s_(t[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let n = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + e;
					t[2] = t[2].substring(0, e), t[0] = t[0].substring(0, n).trim(), t[3] = "";
				}
			}
			let n = t[2], r = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(n);
				e && (n = e[1], r = e[3]);
			} else r = t[3] ? t[3].slice(1, -1) : "";
			return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (n = this.options.pedantic && !this.rules.other.endAngleBracket.test(e) ? n.slice(1) : n.slice(1, -1)), c_(t, {
				href: n && n.replace(this.rules.inline.anyPunctuation, "$1"),
				title: r && r.replace(this.rules.inline.anyPunctuation, "$1")
			}, t[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n;
		if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
			let e = t[(n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " ").toLowerCase()];
			if (!e) {
				let e = n[0].charAt(0);
				return {
					type: "text",
					raw: e,
					text: e
				};
			}
			return c_(n, e, n[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = this.rules.inline.emStrongLDelim.exec(e);
		if (r && !(r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) && (!(r[1] || r[2]) || !n || this.rules.inline.punctuation.exec(n))) {
			let n = [...r[0]].length - 1, i, a, o = n, s = 0, c = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
			for (c.lastIndex = 0, t = t.slice(-1 * e.length + n); (r = c.exec(t)) != null;) {
				if (!(i = r[1] || r[2] || r[3] || r[4] || r[5] || r[6])) continue;
				if (a = [...i].length, r[3] || r[4]) {
					o += a;
					continue;
				}
				if ((r[5] || r[6]) && n % 3 && !((n + a) % 3)) {
					s += a;
					continue;
				}
				if ((o -= a) > 0) continue;
				a = Math.min(a, a + o + s);
				let t = [...r[0]][0].length, c = e.slice(0, n + r.index + t + a);
				if (Math.min(n, a) % 2) {
					let e = c.slice(1, -1);
					return {
						type: "em",
						raw: c,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let l = c.slice(2, -2);
				return {
					type: "strong",
					raw: c,
					text: l,
					tokens: this.lexer.inlineTokens(l)
				};
			}
		}
	}
	codespan(e) {
		let t = this.rules.inline.code.exec(e);
		if (t) {
			let e = t[2].replace(this.rules.other.newLineCharGlobal, " "), n = this.rules.other.nonSpaceChar.test(e), r = this.rules.other.startingSpaceChar.test(e) && this.rules.other.endingSpaceChar.test(e);
			return n && r && (e = e.substring(1, e.length - 1)), {
				type: "codespan",
				raw: t[0],
				text: e
			};
		}
	}
	br(e) {
		let t = this.rules.inline.br.exec(e);
		if (t) return {
			type: "br",
			raw: t[0]
		};
	}
	del(e) {
		let t = this.rules.inline.del.exec(e);
		if (t) return {
			type: "del",
			raw: t[0],
			text: t[2],
			tokens: this.lexer.inlineTokens(t[2])
		};
	}
	autolink(e) {
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	url(e) {
		let t;
		if (t = this.rules.inline.url.exec(e)) {
			let e, n;
			if (t[2] === "@") e = t[0], n = "mailto:" + e;
			else {
				let r;
				do
					r = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
				while (r !== t[0]);
				e = t[0], n = t[1] === "www." ? "http://" + t[0] : t[0];
			}
			return {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				tokens: [{
					type: "text",
					raw: e,
					text: e
				}]
			};
		}
	}
	inlineText(e) {
		let t = this.rules.inline.text.exec(e);
		if (t) {
			let e = this.lexer.state.inRawBlock;
			return {
				type: "text",
				raw: t[0],
				text: t[0],
				escaped: e
			};
		}
	}
}, d_ = class e {
	constructor(e) {
		q(this, "tokens", void 0), q(this, "options", void 0), q(this, "state", void 0), q(this, "tokenizer", void 0), q(this, "inlineQueue", void 0), this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || hp, this.options.tokenizer = this.options.tokenizer || new u_(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			top: !0
		};
		let t = {
			other: Y,
			block: _g.normal,
			inline: e_.normal
		};
		this.options.pedantic ? (t.block = _g.pedantic, t.inline = e_.pedantic) : this.options.gfm && (t.block = _g.gfm, t.inline = this.options.breaks ? e_.breaks : e_.gfm), this.tokenizer.rules = t;
	}
	static get rules() {
		return {
			block: _g,
			inline: e_
		};
	}
	static lex(t, n) {
		return new e(n).lex(t);
	}
	static lexInline(t, n) {
		return new e(n).inlineTokens(t);
	}
	lex(e) {
		e = e.replace(Y.carriageReturn, "\n"), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		for (this.options.pedantic && (e = e.replace(Y.tabCharGlobal, "    ").replace(Y.spaceLine, "")); e;) {
			let r;
			if (this.options.extensions?.block?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if (r = this.tokenizer.space(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.raw.length === 1 && n !== void 0 ? n.raw += "\n" : t.push(r);
				continue;
			}
			if (r = this.tokenizer.code(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += "\n" + r.raw, n.text += "\n" + r.text, this.inlineQueue.at(-1).src = n.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.fences(e)) || (r = this.tokenizer.heading(e)) || (r = this.tokenizer.hr(e)) || (r = this.tokenizer.blockquote(e)) || (r = this.tokenizer.list(e)) || (r = this.tokenizer.html(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.def(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (n.raw += "\n" + r.raw, n.text += "\n" + r.raw, this.inlineQueue.at(-1).src = n.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = {
					href: r.href,
					title: r.title
				});
				continue;
			}
			if ((r = this.tokenizer.table(e)) || (r = this.tokenizer.lheading(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let i = e;
			if (this.options.extensions?.startBlock) {
				let t = 1e400, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1e400 && t >= 0 && (i = e.substring(0, t + 1));
			}
			if (this.state.top && (r = this.tokenizer.paragraph(i))) {
				let a = t.at(-1);
				n && a?.type === "paragraph" ? (a.raw += "\n" + r.raw, a.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = a.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
			} else if (r = this.tokenizer.text(e)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += "\n" + r.raw, n.text += "\n" + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return this.state.top = !0, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	inlineTokens(e, t = []) {
		let n = e, r = null;
		if (this.tokens.links) {
			let e = Object.keys(this.tokens.links);
			if (e.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null;) e.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
		}
		for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null;) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
		for (; (r = this.tokenizer.rules.inline.blockSkip.exec(n)) != null;) n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
		let i = !1, a = "";
		for (; e;) {
			i || (a = ""), i = !1;
			let r;
			if (this.options.extensions?.inline?.some((n) => (r = n.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), !0) : !1)) continue;
			if ((r = this.tokenizer.escape(e)) || (r = this.tokenizer.tag(e)) || (r = this.tokenizer.link(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			if (r = this.tokenizer.reflink(e, this.tokens.links)) {
				e = e.substring(r.raw.length);
				let n = t.at(-1);
				r.type === "text" && n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
				continue;
			}
			if ((r = this.tokenizer.emStrong(e, n, a)) || (r = this.tokenizer.codespan(e)) || (r = this.tokenizer.br(e)) || (r = this.tokenizer.del(e)) || (r = this.tokenizer.autolink(e)) || !this.state.inLink && (r = this.tokenizer.url(e))) {
				e = e.substring(r.raw.length), t.push(r);
				continue;
			}
			let o = e;
			if (this.options.extensions?.startInline) {
				let t = 1e400, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1e400 && t >= 0 && (o = e.substring(0, t + 1));
			}
			if (r = this.tokenizer.inlineText(o)) {
				e = e.substring(r.raw.length), r.raw.slice(-1) !== "_" && (a = r.raw.slice(-1)), i = !0;
				let n = t.at(-1);
				n?.type === "text" ? (n.raw += r.raw, n.text += r.text) : t.push(r);
			} else if (e) {
				let t = "Infinite loop on byte: " + e.charCodeAt(0);
				if (this.options.silent) {
					console.error(t);
					break;
				}
				throw Error(t);
			}
		}
		return t;
	}
}, f_ = class {
	constructor(e) {
		q(this, "options", void 0), q(this, "parser", void 0), this.options = e || hp;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").match(Y.notSpaceStart)?.[0], i = e.replace(Y.endingNewline, "") + "\n";
		return r ? "<pre><code class=\"language-" + r_(r) + "\">" + (n ? i : r_(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : r_(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	heading({ tokens: e, depth: t }) {
		return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
	}
	hr(e) {
		return "<hr>\n";
	}
	list(e) {
		let t = e.ordered, n = e.start, r = "";
		for (let t = 0; t < e.items.length; t++) {
			let n = e.items[t];
			r += this.listitem(n);
		}
		let i = t ? "ol" : "ul", a = t && n !== 1 ? " start=\"" + n + "\"" : "";
		return "<" + i + a + ">\n" + r + "</" + i + ">\n";
	}
	listitem(e) {
		let t = "";
		if (e.task) {
			let n = this.checkbox({ checked: !!e.checked });
			e.loose ? e.tokens[0]?.type === "paragraph" ? (e.tokens[0].text = n + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = n + " " + r_(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
				type: "text",
				raw: n + " ",
				text: n + " ",
				escaped: !0
			}) : t += n + " ";
		}
		return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\">";
	}
	paragraph({ tokens: e }) {
		return `<p>${this.parser.parseInline(e)}</p>
`;
	}
	table(e) {
		let t = "", n = "";
		for (let t = 0; t < e.header.length; t++) n += this.tablecell(e.header[t]);
		t += this.tablerow({ text: n });
		let r = "";
		for (let t = 0; t < e.rows.length; t++) {
			let i = e.rows[t];
			n = "";
			for (let e = 0; e < i.length; e++) n += this.tablecell(i[e]);
			r += this.tablerow({ text: n });
		}
		return r &&= `<tbody>${r}</tbody>`, "<table>\n<thead>\n" + t + "</thead>\n" + r + "</table>\n";
	}
	tablerow({ text: e }) {
		return `<tr>
${e}</tr>
`;
	}
	tablecell(e) {
		let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
		return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
	}
	strong({ tokens: e }) {
		return `<strong>${this.parser.parseInline(e)}</strong>`;
	}
	em({ tokens: e }) {
		return `<em>${this.parser.parseInline(e)}</em>`;
	}
	codespan({ text: e }) {
		return `<code>${r_(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, tokens: n }) {
		let r = this.parser.parseInline(n), i = i_(e);
		if (i === null) return r;
		e = i;
		let a = "<a href=\"" + e + "\"";
		return t && (a += " title=\"" + r_(t) + "\""), a += ">" + r + "</a>";
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(r, this.parser.textRenderer));
		let i = i_(e);
		if (i === null) return r_(n);
		e = i;
		let a = `<img src="${e}" alt="${n}"`;
		return t && (a += ` title="${r_(t)}"`), a += ">";
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : r_(e.text);
	}
}, p_ = class {
	strong({ text: e }) {
		return e;
	}
	em({ text: e }) {
		return e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e }) {
		return e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e }) {
		return "" + e;
	}
	image({ text: e }) {
		return "" + e;
	}
	br() {
		return "";
	}
}, m_ = class e {
	constructor(e) {
		q(this, "options", void 0), q(this, "renderer", void 0), q(this, "textRenderer", void 0), this.options = e || hp, this.options.renderer = this.options.renderer || new f_(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new p_();
	}
	static parse(t, n) {
		return new e(n).parse(t);
	}
	static parseInline(t, n) {
		return new e(n).parseInline(t);
	}
	parse(e, t = !0) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = i, t = this.options.extensions.renderers[e.type].call({ parser: this }, e);
				if (t !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"html",
					"paragraph",
					"text"
				].includes(e.type)) {
					n += t || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "space":
					n += this.renderer.space(a);
					continue;
				case "hr":
					n += this.renderer.hr(a);
					continue;
				case "heading":
					n += this.renderer.heading(a);
					continue;
				case "code":
					n += this.renderer.code(a);
					continue;
				case "table":
					n += this.renderer.table(a);
					continue;
				case "blockquote":
					n += this.renderer.blockquote(a);
					continue;
				case "list":
					n += this.renderer.list(a);
					continue;
				case "html":
					n += this.renderer.html(a);
					continue;
				case "paragraph":
					n += this.renderer.paragraph(a);
					continue;
				case "text": {
					let i = a, o = this.renderer.text(i);
					for (; r + 1 < e.length && e[r + 1].type === "text";) i = e[++r], o += "\n" + this.renderer.text(i);
					n += t ? this.renderer.paragraph({
						type: "paragraph",
						raw: o,
						text: o,
						tokens: [{
							type: "text",
							raw: o,
							text: o,
							escaped: !0
						}]
					}) : o;
					continue;
				}
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
	parseInline(e, t = this.renderer) {
		let n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (this.options.extensions?.renderers?.[i.type]) {
				let e = this.options.extensions.renderers[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(i.type)) {
					n += e || "";
					continue;
				}
			}
			let a = i;
			switch (a.type) {
				case "escape":
					n += t.text(a);
					break;
				case "html":
					n += t.html(a);
					break;
				case "link":
					n += t.link(a);
					break;
				case "image":
					n += t.image(a);
					break;
				case "strong":
					n += t.strong(a);
					break;
				case "em":
					n += t.em(a);
					break;
				case "codespan":
					n += t.codespan(a);
					break;
				case "br":
					n += t.br(a);
					break;
				case "del":
					n += t.del(a);
					break;
				case "text":
					n += t.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
}, h_ = (pp = class {
	constructor(e) {
		q(this, "options", void 0), q(this, "block", void 0), this.options = e || hp;
	}
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	provideLexer() {
		return this.block ? d_.lex : d_.lexInline;
	}
	provideParser() {
		return this.block ? m_.parse : m_.parseInline;
	}
}, q(pp, "passThroughHooks", /* @__PURE__ */ new Set([
	"preprocess",
	"postprocess",
	"processAllTokens"
])), pp), g_ = new class {
	constructor(...e) {
		q(this, "defaults", mp()), q(this, "options", this.setOptions), q(this, "parse", this.parseMarkdown(!0)), q(this, "parseInline", this.parseMarkdown(!1)), q(this, "Parser", m_), q(this, "Renderer", f_), q(this, "TextRenderer", p_), q(this, "Lexer", d_), q(this, "Tokenizer", u_), q(this, "Hooks", h_), this.use(...e);
	}
	walkTokens(e, t) {
		let n = [];
		for (let r of e) switch (n = n.concat(t.call(this, r)), r.type) {
			case "table": {
				let e = r;
				for (let r of e.header) n = n.concat(this.walkTokens(r.tokens, t));
				for (let r of e.rows) for (let e of r) n = n.concat(this.walkTokens(e.tokens, t));
				break;
			}
			case "list": {
				let e = r;
				n = n.concat(this.walkTokens(e.items, t));
				break;
			}
			default: {
				let e = r;
				this.defaults.extensions?.childTokens?.[e.type] ? this.defaults.extensions.childTokens[e.type].forEach((r) => {
					let i = e[r].flat(1e400);
					n = n.concat(this.walkTokens(i, t));
				}) : e.tokens && (n = n.concat(this.walkTokens(e.tokens, t)));
			}
		}
		return n;
	}
	use(...e) {
		let t = this.defaults.extensions || {
			renderers: {},
			childTokens: {}
		};
		return e.forEach((e) => {
			let n = { ...e };
			if (n.async = this.defaults.async || n.async || !1, e.extensions && (e.extensions.forEach((e) => {
				if (!e.name) throw Error("extension name required");
				if ("renderer" in e) {
					let n = t.renderers[e.name];
					n ? t.renderers[e.name] = function(...t) {
						let r = e.renderer.apply(this, t);
						return r === !1 && (r = n.apply(this, t)), r;
					} : t.renderers[e.name] = e.renderer;
				}
				if ("tokenizer" in e) {
					if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
					let n = t[e.level];
					n ? n.unshift(e.tokenizer) : t[e.level] = [e.tokenizer], e.start && (e.level === "block" ? t.startBlock ? t.startBlock.push(e.start) : t.startBlock = [e.start] : e.level === "inline" && (t.startInline ? t.startInline.push(e.start) : t.startInline = [e.start]));
				}
				"childTokens" in e && e.childTokens && (t.childTokens[e.name] = e.childTokens);
			}), n.extensions = t), e.renderer) {
				let t = this.defaults.renderer || new f_(this.defaults);
				for (let n in e.renderer) {
					if (!(n in t)) throw Error(`renderer '${n}' does not exist`);
					if (["options", "parser"].includes(n)) continue;
					let r = n, i = e.renderer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n || "";
					};
				}
				n.renderer = t;
			}
			if (e.tokenizer) {
				let t = this.defaults.tokenizer || new u_(this.defaults);
				for (let n in e.tokenizer) {
					if (!(n in t)) throw Error(`tokenizer '${n}' does not exist`);
					if ([
						"options",
						"rules",
						"lexer"
					].includes(n)) continue;
					let r = n, i = e.tokenizer[r], a = t[r];
					t[r] = (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.tokenizer = t;
			}
			if (e.hooks) {
				let t = this.defaults.hooks || new h_();
				for (let n in e.hooks) {
					if (!(n in t)) throw Error(`hook '${n}' does not exist`);
					if (["options", "block"].includes(n)) continue;
					let r = n, i = e.hooks[r], a = t[r];
					t[r] = h_.passThroughHooks.has(n) ? (e) => {
						if (this.defaults.async) return Promise.resolve(i.call(t, e)).then((e) => a.call(t, e));
						let n = i.call(t, e);
						return a.call(t, n);
					} : (...e) => {
						let n = i.apply(t, e);
						return n === !1 && (n = a.apply(t, e)), n;
					};
				}
				n.hooks = t;
			}
			if (e.walkTokens) {
				let t = this.defaults.walkTokens, r = e.walkTokens;
				n.walkTokens = function(e) {
					let n = [];
					return n.push(r.call(this, e)), t && (n = n.concat(t.call(this, e))), n;
				};
			}
			this.defaults = {
				...this.defaults,
				...n
			};
		}), this;
	}
	setOptions(e) {
		return this.defaults = {
			...this.defaults,
			...e
		}, this;
	}
	lexer(e, t) {
		return d_.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return m_.parse(e, t ?? this.defaults);
	}
	parseMarkdown(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.onError(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (t == null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			i.hooks && (i.hooks.options = i, i.hooks.block = e);
			let o = i.hooks ? i.hooks.provideLexer() : e ? d_.lex : d_.lexInline, s = i.hooks ? i.hooks.provideParser() : e ? m_.parse : m_.parseInline;
			if (i.async) return Promise.resolve(i.hooks ? i.hooks.preprocess(t) : t).then((e) => o(e, i)).then((e) => i.hooks ? i.hooks.processAllTokens(e) : e).then((e) => i.walkTokens ? Promise.all(this.walkTokens(e, i.walkTokens)).then(() => e) : e).then((e) => s(e, i)).then((e) => i.hooks ? i.hooks.postprocess(e) : e).catch(a);
			try {
				i.hooks && (t = i.hooks.preprocess(t));
				let e = o(t, i);
				i.hooks && (e = i.hooks.processAllTokens(e)), i.walkTokens && this.walkTokens(e, i.walkTokens);
				let n = s(e, i);
				return i.hooks && (n = i.hooks.postprocess(n)), n;
			} catch (e) {
				return a(e);
			}
		};
	}
	onError(e, t) {
		return (n) => {
			if (n.message += "\nPlease report this to https://github.com/markedjs/marked.", e) {
				let e = "<p>An error occurred:</p><pre>" + r_(n.message + "", !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			if (t) return Promise.reject(n);
			throw n;
		};
	}
}();
function X(e, t) {
	return g_.parse(e, t);
}
X.options = X.setOptions = function(e) {
	return g_.setOptions(e), X.defaults = g_.defaults, gp(X.defaults), X;
}, X.getDefaults = mp, X.defaults = hp, X.use = function(...e) {
	return g_.use(...e), X.defaults = g_.defaults, gp(X.defaults), X;
}, X.walkTokens = function(e, t) {
	return g_.walkTokens(e, t);
}, X.parseInline = g_.parseInline, X.Parser = m_, X.parser = m_.parse, X.Renderer = f_, X.TextRenderer = p_, X.Lexer = d_, X.lexer = d_.lex, X.Tokenizer = u_, X.Hooks = h_, X.parse = X, X.options, X.setOptions, X.use, X.walkTokens, X.parseInline, m_.parse, d_.lex, s`
  .ha-md-rich {
    font-size: 0.88rem;
    line-height: 1.52;
    word-break: break-word;
  }
  .ha-md-rich h1,
  .ha-md-rich h2,
  .ha-md-rich h3,
  .ha-md-rich h4 {
    margin: 10px 0 4px;
    font-weight: 700;
    line-height: 1.3;
  }
  .ha-md-rich p {
    margin: 0 0 8px;
  }
  .ha-md-rich p:last-child {
    margin-bottom: 0;
  }
  .ha-md-rich ul,
  .ha-md-rich ol {
    margin: 4px 0 8px;
    padding-left: 20px;
  }
  .ha-md-rich blockquote {
    margin: 6px 0;
    padding: 6px 12px;
    border-left: 3px solid var(--accent);
    background: var(--surface-2);
    border-radius: 0 8px 8px 0;
    color: var(--muted);
  }
  .ha-md-rich code {
    font-family: var(--paper-font-code_-_font-family, ui-monospace, SFMono-Regular, monospace);
    font-size: 0.82em;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--surface-2);
  }
  .ha-md-rich pre {
    margin: 8px 0;
    padding: 10px 12px;
    border-radius: 10px;
    background: rgba(0, 0, 0, 0.28);
    border: 1px solid var(--ha-ui-glass-border);
    overflow-x: auto;
    font-size: 0.8rem;
  }
  .ha-md-rich pre code {
    background: transparent;
    padding: 0;
  }
  .ha-md-rich table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0;
    font-size: 0.82rem;
  }
  .ha-md-rich th,
  .ha-md-rich td {
    padding: 6px 8px;
    border: 1px solid var(--ha-ui-glass-border);
    text-align: left;
  }
  .ha-file-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 1px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--accent) 14%, transparent);
    border: 1px solid color-mix(in srgb, var(--accent) 28%, transparent);
    color: var(--accent);
    font-family: var(--paper-font-code_-_font-family, ui-monospace, monospace);
    font-size: 0.78em;
    cursor: pointer;
    text-decoration: none;
  }
`, s`
    .ha-chat-shell {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ha-chat-master-detail {
      display: grid;
      grid-template-columns: 320px minmax(0, 1fr);
      min-height: min(68dvh, 720px);
      height: min(74dvh, 780px);
      border-radius: 18px;
      overflow: hidden;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-bg);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    }
    .ha-chat-sidebar {
      display: flex;
      flex-direction: column;
      border-right: 1px solid var(--ha-ui-glass-border);
      background: var(--surface-1, var(--ha-ui-glass-bg));
      min-height: 0;
    }
    .ha-chat-sidebar-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-sidebar-search {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px 10px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-sidebar-search input {
      width: 100%;
      box-sizing: border-box;
      border-radius: 10px;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--surface-2, rgba(255, 255, 255, 0.04));
      color: var(--primary-text-color);
      padding: 7px 10px;
      font: inherit;
      font-size: 0.82rem;
    }
    .ha-chat-sidebar-search input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, Highlight);
      outline-offset: 2px;
      border-color: color-mix(in srgb, var(--accent) 55%, var(--ha-ui-glass-border));
    }
    .ha-chat-sidebar-filters {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 0.72rem;
      color: var(--muted);
    }
    .ha-chat-session-list {
      flex: 1 1 auto;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      padding: 6px;
      gap: 4px;
    }
    .ha-chat-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-bottom: 4px;
    }
    .ha-chat-group-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      padding: 6px 8px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--muted);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      cursor: pointer;
    }
    .ha-chat-group-head:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.04));
      color: var(--primary-text-color);
    }
    .ha-chat-group-body {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding-left: 2px;
    }
    .ha-chat-session-wrap {
      position: relative;
      display: flex;
      align-items: stretch;
      border-radius: 12px;
      border: 1px solid transparent;
      transition: background 140ms ease, border-color 140ms ease;
    }
    .ha-chat-session-wrap:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.05));
    }
    .ha-chat-session-wrap.active {
      background: color-mix(in srgb, var(--accent) 16%, var(--ha-ui-glass-elevated));
      border-color: color-mix(in srgb, var(--accent) 34%, var(--ha-ui-glass-border));
    }
    .ha-chat-session-item {
      display: flex;
      align-items: center;
      gap: 9px;
      flex: 1 1 auto;
      min-width: 0;
      text-align: left;
      padding: 8px 10px;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
    }
    .ha-chat-avatar {
      position: relative;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      font-size: 0.76rem;
      font-weight: 700;
      background: color-mix(in srgb, var(--accent) 20%, var(--surface-2));
      color: var(--primary-text-color);
    }
    .ha-chat-avatar-dot {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--pos, #22c55e);
      border: 2px solid var(--surface-1, var(--ha-ui-glass-bg));
    }
    .ha-chat-session-content {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .ha-chat-session-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      min-width: 0;
    }
    .ha-chat-session-title {
      font-size: 0.84rem;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ha-chat-session-sub {
      font-size: 0.72rem;
      color: var(--muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ha-chat-session-actions {
      display: none;
      align-items: center;
      gap: 2px;
      padding-right: 4px;
      flex-shrink: 0;
    }
    .ha-chat-session-wrap:hover .ha-chat-session-actions,
    .ha-chat-session-wrap:focus-within .ha-chat-session-actions,
    .ha-chat-session-wrap.active .ha-chat-session-actions {
      display: flex;
    }
    .ha-chat-mini-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: none;
      background: transparent;
      color: var(--muted);
      cursor: pointer;
      font-size: 0.74rem;
      padding: 0;
    }
    .ha-chat-mini-btn:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.1));
      color: var(--primary-text-color);
    }
    .ha-chat-mini-btn.danger:hover {
      color: var(--neg);
    }
    .ha-chat-detail {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
    }
    .ha-chat-detail-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 14px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-elevated);
      flex-wrap: wrap;
    }
    .ha-chat-readonly-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 14px;
      font-size: 0.76rem;
      color: var(--warn, #f59e0b);
      background: color-mix(in srgb, var(--warn, #f59e0b) 10%, transparent);
      border-bottom: 1px solid var(--ha-ui-glass-border);
    }
    .ha-chat-detail-body {
      flex: 1 1 auto;
      overflow-y: auto;
      padding: 12px 14px;
      min-height: 0;
    }
    .ha-chat-detail-foot {
      padding: 10px 12px;
      border-top: 1px solid var(--ha-ui-glass-border);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .ha-chat-toolbar {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 0.74rem;
    }
    .ha-chat-back-btn {
      display: none;
    }
    @media (max-width: 780px) {
      .ha-chat-master-detail {
        grid-template-columns: 1fr;
        height: calc(100dvh - 180px - env(safe-area-inset-bottom, 0px));
        min-height: 440px;
      }
      .ha-chat-master-detail.show-detail .ha-chat-sidebar {
        display: none;
      }
      .ha-chat-master-detail:not(.show-detail) .ha-chat-detail {
        display: none;
      }
      .ha-chat-back-btn {
        display: inline-flex;
      }
      .ha-chat-session-actions {
        display: flex;
      }
    }
    .ha-chat-feed {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 58vh;
      overflow-y: auto;
      padding: 4px 2px;
    }
    .ha-chat-detail-body .ha-chat-feed {
      max-height: none;
      height: 100%;
    }
    .ha-chat-msg {
      max-width: min(88%, 720px);
      padding: 11px 14px;
      border-radius: 16px;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-bg);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
      animation: ha-tab-enter 200ms var(--ha-ui-spring) both;
    }
    .ha-chat-msg.user {
      align-self: flex-end;
      background: color-mix(in srgb, var(--accent) 18%, var(--ha-ui-glass-elevated));
      border-color: color-mix(in srgb, var(--accent) 34%, var(--ha-ui-glass-border));
      border-bottom-right-radius: 5px;
    }
    .ha-chat-msg.assistant {
      align-self: flex-start;
      border-bottom-left-radius: 5px;
    }
    .ha-chat-msg.system {
      align-self: center;
      max-width: 100%;
      font-size: 0.78rem;
      color: var(--muted);
    }
    .ha-chat-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.72rem;
      color: var(--muted);
      margin-bottom: 5px;
    }
    .ha-chat-time {
      font-size: 0.68rem;
      color: var(--muted);
      text-align: right;
      margin-top: 5px;
      opacity: 0.78;
    }
    @keyframes ha-blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .ha-stream-cursor {
      display: inline-block;
      width: 7px;
      height: 14px;
      margin-left: 2px;
      vertical-align: text-bottom;
      border-radius: 2px;
      background: var(--accent);
      animation: ha-blink 900ms steps(1) infinite;
    }
    .ha-steps-card,
    .ha-tool-group {
      margin-top: 8px;
      padding: 8px 10px;
      border-radius: 12px;
      background: var(--surface-2);
      border: 1px solid var(--ha-ui-glass-border);
      font-size: 0.8rem;
    }
    .ha-step-row {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 3px 0;
    }
    .ha-diff-block {
      margin-top: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.25);
      border: 1px solid var(--ha-ui-glass-border);
      font-family: var(--paper-font-code_-_font-family, ui-monospace, monospace);
      font-size: 0.76rem;
      white-space: pre-wrap;
      overflow-x: auto;
    }
    .ha-quick-replies {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .ha-chat-composer {
      display: flex;
      gap: 8px;
      align-items: flex-end;
      padding: 8px;
      border-radius: 16px;
      background: var(--ha-ui-glass-elevated);
      border: 1px solid var(--ha-ui-glass-border);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    }
    .ha-chat-input {
      flex: 1 1 auto;
      min-height: 40px;
      max-height: 150px;
      resize: vertical;
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 0.88rem;
      padding: 6px 8px;
    }
    .ha-chat-input:focus-visible {
      outline: 2px solid var(--faserf-focus-ring, Highlight);
      outline-offset: 2px;
      border-radius: 6px;
    }
  `;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/styles.js
var __ = s`
  .ha-cfg-appearance-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 9px 14px;
    margin-bottom: 12px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-glass-border);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
  }
  .ha-cfg-appearance-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .ha-cfg-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ha-cfg-label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ha-cfg-label {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .ha-cfg-req {
    color: var(--neg);
    margin-left: 3px;
    font-weight: 700;
  }
  .ha-cfg-info-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    border-radius: 50%;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--muted);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
    transition: border-color 150ms ease, color 150ms ease, background 150ms ease;
  }
  .ha-cfg-info-btn:hover,
  .ha-cfg-info-btn.active {
    border-color: var(--accent);
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 14%, transparent);
  }
  .ha-cfg-info-btn:focus-visible,
  .ha-cfg-pill-opt:focus-visible,
  .ha-cfg-menu-card:focus-visible,
  .ha-cfg-input:focus-visible,
  .ha-cfg-select:focus-visible,
  .ha-cfg-textarea:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-cfg-info-box {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--accent) 8%, var(--surface-2));
    border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--ha-ui-glass-border));
    font-size: 0.78rem;
    line-height: 1.45;
    color: var(--primary-text-color);
  }
  .ha-cfg-info-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 8px;
  }
  .ha-cfg-input,
  .ha-cfg-select,
  .ha-cfg-textarea {
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 12px;
    border-radius: 10px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-cfg-input:focus,
  .ha-cfg-select:focus,
  .ha-cfg-textarea:focus {
    border-color: var(--accent);
  }
  .ha-cfg-input[aria-invalid="true"],
  .ha-cfg-select[aria-invalid="true"],
  .ha-cfg-textarea[aria-invalid="true"] {
    border-color: var(--neg);
  }
  .ha-cfg-toggle-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 11px 13px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    margin-bottom: 12px;
  }
  .ha-cfg-toggle-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .ha-switch {
    position: relative;
    display: inline-flex;
    align-items: center;
    min-width: var(--faserf-tap-min, 44px);
    min-height: var(--faserf-tap-min, 44px);
    flex-shrink: 0;
    cursor: pointer;
  }
  .ha-switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  .ha-switch-track {
    position: relative;
    display: block;
    width: 44px;
    height: 24px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--muted) 35%, transparent);
    border: 1px solid var(--ha-ui-glass-border);
    transition: background 180ms ease, border-color 180ms ease;
  }
  .ha-switch-track::after {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.25);
    transition: transform 180ms var(--ha-ui-spring);
  }
  .ha-switch input:checked + .ha-switch-track {
    background: var(--accent);
    border-color: transparent;
  }
  .ha-switch input:checked + .ha-switch-track::after {
    transform: translateX(20px);
  }
  .ha-cfg-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .ha-cfg-pill-opt {
    min-height: var(--faserf-tap-min, 44px);
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--muted);
    border-radius: 10px;
    padding: 7px 14px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 150ms ease;
  }
  .ha-cfg-pill-opt.active {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 50%, transparent);
  }
  .ha-cfg-range-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .ha-cfg-range-row input[type="range"] {
    flex: 1 1 auto;
    accent-color: var(--accent);
    min-height: var(--faserf-tap-min, 44px);
  }
  .ha-cfg-menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 10px;
  }
  .ha-cfg-menu-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 14px 16px;
    border-radius: 12px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 160ms ease, transform var(--ha-ui-spring-fast), background 160ms ease;
  }
  .ha-cfg-menu-card:hover {
    border-color: var(--accent);
    background: color-mix(in srgb, var(--accent) 6%, var(--surface-2));
    transform: translate3d(0, -1px, 0);
  }
  .ha-cfg-err {
    font-size: 0.77rem;
    color: var(--neg);
    margin-top: 2px;
    font-weight: 500;
  }
  .ha-cfg-err-banner {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--neg) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--neg) 35%, transparent);
    color: var(--neg);
    font-size: 0.82rem;
    margin-bottom: 12px;
  }
  .ha-cfg-saved-banner {
    padding: 10px 12px;
    border-radius: 10px;
    background: color-mix(in srgb, var(--pos) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--pos) 35%, transparent);
    color: var(--pos);
    font-size: 0.82rem;
    margin-bottom: 12px;
  }
  .ha-cfg-step-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
  }
  .ha-cfg-step-badges {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
  }
  .ha-cfg-actions {
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--ha-ui-glass-border);
  }
  .ha-cfg-actions-right {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-left: auto;
  }
  @media (prefers-reduced-motion: reduce) {
    .ha-switch-track,
    .ha-switch-track::after,
    .ha-cfg-menu-card,
    .ha-cfg-pill-opt {
      transition: none !important;
    }
  }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/api.js
function e1(e, t) {
	if (!e) return !1;
	let n = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
	for (let r of n) {
		let n = e[r], i = t[r];
		if (n !== i && JSON.stringify(n ?? null) !== JSON.stringify(i ?? null)) return !0;
	}
	return !1;
}
function t1(e) {
	let t = {};
	for (let n of e?.data_schema ?? []) {
		let e = n.description?.suggested_value;
		e === void 0 ? n.default === void 0 ? n.type === "boolean" || n.selector?.boolean !== void 0 ? t[n.name] = !1 : n.selector?.select?.multiple ? t[n.name] = [] : t[n.name] = "" : t[n.name] = n.default : t[n.name] = e;
	}
	return t;
}
function n1(e) {
	return (e?.locale?.language || e?.language || "en").toLowerCase();
}
function r1(e, t) {
	return e === "de" || e === "en" ? e : n1(t).startsWith("de") ? "de" : "en";
}
function i1(e, t, n) {
	if (n) return n[`component.${e}.options.${t}`] || n[`component.${e}.config.${t}`];
}
function a1(e, t, n, r = "en") {
	let i = i1(e, `error.${t}`, n);
	if (i) return i;
	let a = {
		cannot_connect: ["Failed to connect.", "Verbindung fehlgeschlagen."],
		invalid_auth: ["Invalid authentication credentials.", "Ungültige Zugangsdaten."],
		unknown: ["Unexpected error occurred.", "Ein unerwarteter Fehler ist aufgetreten."]
	}[t];
	return a ? r === "de" ? a[1] : a[0] : t.replace(/_/g, " ");
}
function o1(e, t, n, r = "en") {
	return t ? i1(e, `abort.${t}`, n) || (t === "already_configured" ? r === "de" ? "Dieser Dienst ist bereits eingerichtet." : "This service is already configured." : t.replace(/_/g, " ")) : r === "de" ? "Der Konfigurationsdialog wurde beendet." : "The configuration flow ended.";
}
async function s1(e, t) {
	if (!e.callWS) return {};
	let n = n1(e) || "en", r = (r) => e.callWS({
		type: "frontend/get_translations",
		category: r,
		integration: t,
		language: n
	}).then((e) => e?.resources ?? {}).catch(() => ({})), [i, a] = await Promise.all([r("options"), r("config")]);
	return {
		...a,
		...i
	};
}
async function c1(e, t, n, r) {
	let i = r?.entries && r.entries.length > 0 ? r.entries : await e.callApi("GET", `config/config_entries/entry?domain=${encodeURIComponent(t)}`);
	if (!i.length) return {
		entries: [],
		flow: null,
		values: {},
		initialValues: {},
		dirty: !1,
		stepHistory: [],
		loading: !1
	};
	let a = i.find((e) => e.entry_id === n) ?? i[0];
	if (a.supports_options === !1) return {
		entries: i,
		selectedEntryId: a.entry_id,
		flow: null,
		values: {},
		initialValues: {},
		dirty: !1,
		stepHistory: [],
		liveTranslations: r?.liveTranslations ?? {},
		loading: !1
	};
	let o = r?.liveTranslations !== void 0 && Object.keys(r.liveTranslations).length > 0 ? Promise.resolve(r.liveTranslations) : s1(e, t), [s, c] = await Promise.all([e.callApi("POST", "config/config_entries/options/flow", { handler: a.entry_id }), o]), l = t1(s);
	return {
		entries: i,
		selectedEntryId: a.entry_id,
		flow: s,
		stepHistory: s.step_id ? [s.step_id] : [],
		values: { ...l },
		initialValues: l,
		dirty: !1,
		liveTranslations: c,
		loading: !1,
		error: ""
	};
}
async function l1(e, t, n, r) {
	let i = r ? u1(r, n) : n;
	return e.callApi("POST", `config/config_entries/options/flow/${t}`, i);
}
function u1(e, t) {
	let n = {}, r = new Map(e.map((e) => [e.name, e]));
	for (let [e, i] of Object.entries(t)) (!r.get(e)?.optional || i !== "" && i != null) && (n[e] = i);
	return n;
}
async function d1(e, t) {
	await e.callApi("POST", `config/config_entries/entry/${encodeURIComponent(t)}/reload`);
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/field-controls.js
function f1(e, t, n) {
	let { field: r, value: i, labelEl: a, infoBtn: o, infoBox: s, errEl: c, invalid: l, onValueChange: u } = e, d = Array.isArray(t) ? t.map((e) => Array.isArray(e) ? [String(e[0]), String(e[1])] : e && typeof e == "object" && "value" in e ? [String(e.value), String(e.label ?? e.value)] : [String(e), String(e)]) : Object.entries(t).map(([e, t]) => [e, String(t)]);
	if (n) {
		let e = Array.isArray(i) ? i.map(String) : [];
		return A`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${a}${o}</div>
        ${s}
        <div class="ha-cfg-pills">
          ${d.map(([t, n]) => {
			let i = e.includes(t);
			return A`
              <button
                type="button"
                class="ha-cfg-pill-opt ${i ? "active" : ""}"
                aria-pressed=${i ? "true" : "false"}
                @click=${() => {
				let n = i ? e.filter((e) => e !== t) : [...e, t];
				u(r.name, n);
			}}
              >
                ${n}
              </button>
            `;
		})}
        </div>
        ${c}
      </div>
    `;
	}
	if (d.length > 0 && d.length <= 4) {
		let e = String(i ?? "");
		return A`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${a}${o}</div>
        ${s}
        <div class="ha-cfg-pills">
          ${d.map(([t, n]) => A`
              <button
                type="button"
                class="ha-cfg-pill-opt ${e === t ? "active" : ""}"
                aria-pressed=${e === t ? "true" : "false"}
                @click=${() => u(r.name, t)}
              >
                ${n}
              </button>
            `)}
        </div>
        ${c}
      </div>
    `;
	}
	return A`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${a}${o}</div>
      ${s}
      <select
        class="ha-cfg-select"
        aria-invalid=${l}
        .value=${String(i ?? "")}
        @change=${(e) => u(r.name, e.target.value)}
      >
        ${d.map(([e, t]) => A`<option value=${e} ?selected=${String(i ?? "") === e}>${t}</option>`)}
      </select>
      ${c}
    </div>
  `;
}
function p1(e) {
	let { field: t, value: n, labelEl: r, infoBtn: i, infoBox: a, errEl: o, invalid: s, de: c, onValueChange: l, opts: u } = e, d = t.selector?.entity?.domain, f = Array.isArray(d) ? d.map(String) : d ? [String(d)] : null, p = Object.keys(u?.hass?.states ?? {}).filter((e) => !f || f.some((t) => e.startsWith(`${t}.`))).sort();
	return A`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${r}${i}</div>
      ${a}
      <select
        class="ha-cfg-select"
        aria-invalid=${s}
        .value=${String(n ?? "")}
        @change=${(e) => l(t.name, e.target.value)}
      >
        <option value="">${c ? "— Entität wählen —" : "— Select Entity —"}</option>
        ${p.map((e) => {
		let t = u?.hass?.states?.[e]?.attributes?.friendly_name;
		return A`<option value=${e} ?selected=${String(n ?? "") === e}>${t ? `${t} (${e})` : e}</option>`;
	})}
      </select>
      ${o}
    </div>
  `;
}
function m1(e, t, n) {
	let { field: r, value: i, infoBtn: a, infoBox: o, errEl: s, invalid: c, onValueChange: l } = e, u = r.selector?.number, d = u?.min ?? r.valueMin, f = u?.max ?? r.valueMax, p = u?.step ?? (r.type === "float" ? .1 : 1), ee = u?.unit_of_measurement, m = d !== void 0 && f !== void 0 && f > d, h = Number(i ?? d ?? 0);
	return A`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row"><span class="ha-cfg-label">${t}${ee ? ` (${ee})` : ""}${n}</span>${a}</div>
      ${o}
      <div class="ha-cfg-range-row">
        ${m ? A`
              <input
                type="range"
                min=${d}
                max=${f}
                step=${p}
                .value=${String(h)}
                @input=${(e) => l(r.name, Number(e.target.value))}
              />
            ` : j}
        <input
          class="ha-cfg-input"
          aria-invalid=${c}
          style=${m ? "max-width:110px" : ""}
          type="number"
          min=${d ?? j}
          max=${f ?? j}
          step=${p}
          .value=${String(i ?? "")}
          @input=${(e) => {
		let t = e.target.value;
		l(r.name, t === "" ? 0 : Number(t));
	}}
        />
      </div>
      ${s}
    </div>
  `;
}
function h1(e) {
	let { field: t, value: n, labelEl: r, infoBtn: i, infoBox: a, errEl: o, invalid: s, de: c, onValueChange: l } = e, u = typeof n == "string" ? n : JSON.stringify(n ?? {}, null, 2), d = !1;
	if (typeof n == "string" && n.trim()) try {
		JSON.parse(n);
	} catch {
		d = !0;
	}
	return A`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${r}${i}</div>
      ${a}
      <textarea
        class="ha-cfg-textarea"
        aria-invalid=${d || s === "true" ? "true" : "false"}
        rows="4"
        .value=${u}
        @change=${(e) => {
		let n = e.target.value;
		try {
			l(t.name, JSON.parse(n));
		} catch {
			l(t.name, n);
		}
	}}
      ></textarea>
      ${d ? A`<div class="ha-cfg-err" role="alert">${c ? "Ungültiges JSON-Format." : "Invalid JSON syntax."}</div>` : j}
      ${o}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/fields.js
function g1(e) {
	return e.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function _1(e, t, n, r, i) {
	let a = t ? n?.fieldDocs?.steps?.[t] : void 0, o = r && t ? i?.[`component.${r}.options.step.${t}.data.${e}`] || i?.[`component.${r}.config.step.${t}.data.${e}`] : void 0, s = r && t ? i?.[`component.${r}.options.step.${t}.data_description.${e}`] || i?.[`component.${r}.config.step.${t}.data_description.${e}`] : void 0;
	return {
		label: o || a?.data?.[e] || n?.fieldDocs?.flatLabels?.[e] || g1(e),
		description: s || a?.dataDescriptions?.[e] || n?.fieldDocs?.flatDescriptions?.[e] || void 0
	};
}
function e0(e, t, n, r, i) {
	if (!n) return j;
	let a = r === "de", o = i?.meta, s = [`${a ? "Typ" : "Type"}: ${e.type || "custom"}`];
	e.default !== void 0 && e.default !== "" && s.push(`${a ? "Standard" : "Default"}: ${String(e.default)}`);
	let c = e.selector?.number?.min ?? e.valueMin, l = e.selector?.number?.max ?? e.valueMax;
	return (c !== void 0 || l !== void 0) && s.push(`${a ? "Bereich" : "Range"}: ${c ?? "—"} .. ${l ?? "—"}`), A`
    <div class="ha-cfg-info-box">
      <div>${t || (a ? "Keine detaillierte Beschreibung für diese Einstellung hinterlegt." : "No detailed inline description configured for this setting.")}</div>
      <div style="font-size:0.72rem;color:var(--muted);margin-top:5px">${s.join(" • ")}</div>
      <div class="ha-cfg-info-links">
        ${i?.onOpenReadme && o?.readmeConfigSectionId ? A`
              <button
                type="button"
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                @click=${() => i.onOpenReadme?.(o.readmeConfigSectionId)}
              >
                ${a ? "README & Konfig öffnen" : "Open README & Config"}
              </button>
            ` : j}
        ${o?.documentation ? A`
              <a
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                href=${o.documentation}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Docs ↗
              </a>
            ` : j}
      </div>
    </div>
  `;
}
function t0(e, t, n, r) {
	if (!r) return j;
	let i = n === "de" ? "Details & Dokumentation anzeigen" : "Show setting details & documentation";
	return A`
    <button
      type="button"
      class="ha-cfg-info-btn ${t ? "active" : ""}"
      title=${i}
      aria-label=${i}
      aria-expanded=${t ? "true" : "false"}
      @click=${(t) => {
		t.preventDefault(), t.stopPropagation(), r(e);
	}}
    >
      i
    </button>
  `;
}
function n0(e, t, n, r, i, a, o) {
	let s = o?.meta?.domain ?? "", c = r1(o?.locale, o?.hass), l = c === "de", { label: u, description: d } = _1(e.name, r, o?.meta, s, n.liveTranslations), f = e.required === !0 && !e.optional ? A`<span class="ha-cfg-req" aria-hidden="true">*</span>` : A``, p = A`<span class="ha-cfg-label">${u}${f}</span>`, ee = !!n.openInfoKeys?.[e.name], m = t0(e.name, ee, c, o?.onToggleInfo), h = e0(e, d, ee, c, o), g = i ? a1(s, i, n.liveTranslations, c) : void 0, _ = g ? A`<div class="ha-cfg-err" role="alert">${g}</div>` : j, v = g ? "true" : "false", y = {
		field: e,
		value: t,
		state: n,
		labelEl: p,
		infoBtn: m,
		infoBox: h,
		errEl: _,
		invalid: v,
		de: l,
		onValueChange: a,
		opts: o
	};
	if (e.type === "boolean" || e.selector?.boolean !== void 0) return A`
      <div class="ha-cfg-toggle-card">
        <div class="ha-cfg-toggle-top">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">${p}${m}</div>
          <label class="ha-switch">
            <input
              type="checkbox"
              .checked=${!!t}
              aria-label=${u}
              @change=${(t) => a(e.name, t.target.checked)}
            />
            <span class="ha-switch-track"></span>
          </label>
        </div>
        ${h}
        ${_}
      </div>
    `;
	let b = e.options ?? e.selector?.select?.options;
	if (b) return f1(y, b, e.selector?.select?.multiple);
	if (e.selector?.entity !== void 0 && o?.hass?.states) return p1(y);
	if (e.type === "integer" || e.type === "float" || e.selector?.number) return m1(y, u, f);
	if (e.selector?.object !== void 0) return h1(y);
	if (e.selector?.text?.multiline) return A`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${p}${m}</div>
        ${h}
        <textarea class="ha-cfg-textarea" aria-invalid=${v} rows="3" .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}></textarea>
        ${_}
      </div>
    `;
	if (e.selector?.time !== void 0 || e.selector?.date !== void 0) return A`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${p}${m}</div>
        ${h}
        <input class="ha-cfg-input" aria-invalid=${v} type=${e.selector?.time === void 0 ? "date" : "time"} .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)} />
        ${_}
      </div>
    `;
	let te = e.selector?.text?.type, x = te === "password" || /token|password|secret|api_key|passphrase/i.test(e.name), S = !!n.revealedSecrets?.[e.name];
	return A`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${p}${m}</div>
      ${h}
      <div style="display:flex;gap:6px;align-items:center">
        <input class="ha-cfg-input" aria-invalid=${v} type=${x && !S ? "password" : te === "url" || te === "email" ? te : "text"} autocomplete=${x ? "new-password" : "off"}
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)} />
        ${x && o?.onToggleSecret ? A`
              <button type="button" class="ha-ui-btn" style="min-height:var(--faserf-tap-min,44px);padding:8px 12px;font-size:0.76rem;flex-shrink:0"
                @click=${() => o.onToggleSecret?.(e.name)}>
                ${S ? l ? "Verbergen" : "Hide" : l ? "Anzeigen" : "Show"}
              </button>
            ` : j}
      </div>
      ${_}
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/config-view/view.js
function r0(e, t, n, r, i, a, o) {
	let s = a === "de", c = t.menu_options ?? [], l = Array.isArray(c) ? c.map((e) => [e, g1(e)]) : Object.entries(c).map(([e, t]) => [e, String(t)]);
	return A`
    <div class="ha-cfg-step-head">
      <div>
        <strong style="font-size:0.96rem">${r}</strong>
        ${i ? A`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${i}</div>` : j}
      </div>
      ${ec(s ? "Aktion wählen" : "Choose Action", "accent")}
    </div>
    <div class="ha-cfg-menu-grid">
      ${l.map(([r, i]) => {
		let a = function(e, t, n, r, i) {
			return {
				label: t && i1(e, `step.${t}.menu_options.${n}`, i) || r,
				description: t ? i1(e, `step.${t}.menu_option_descriptions.${n}`, i) : void 0
			};
		}(e, t.step_id, r, i, n.liveTranslations);
		return A`
          <button
            type="button"
            class="ha-cfg-menu-card"
            @click=${() => o?.onSelectMenu?.(r)}
          >
            <strong style="font-size:0.9rem">${a.label}</strong>
            <span style="font-size:0.76rem;color:var(--muted)">
              ${a.description || (s ? `${a.label} öffnen →` : `Open ${a.label} step →`)}
            </span>
          </button>
        `;
	})}
    </div>
    ${(n.stepHistory?.length ?? 0) > 1 && o?.onBackStep ? A`
          <div class="ha-cfg-actions">
            <button type="button" class="ha-ui-btn" @click=${o.onBackStep}>
              ← ${s ? "Zurück" : "Back"}
            </button>
          </div>
        ` : j}
  `;
}
function i0(e, t, n, r, i, a, o) {
	let s = r1(o?.locale, o?.hass), c = s === "de", l = (e) => {
		o?.onNavigateHa ? o.onNavigateHa(e) : rs(e);
	}, u = et(a), d = a ? A`
        <div class="ha-cfg-appearance-bar">
          <div class="ha-cfg-appearance-meta">
            <span>${c ? "Darstellung (dieses Gerät)" : "Appearance (this device)"}</span>
          </div>
          <faserf-theme-switch
            .theme=${u.theme}
            .oled=${u.oled}
            @change=${(e) => {
		tt(e.detail.theme, e.detail.oled, {
			root: a,
			persist: !0
		}), a.requestUpdate?.();
	}}
          ></faserf-theme-switch>
        </div>
      ` : j;
	if (t.loading) return A`${d}${rc(4, 54)}`;
	let f = t.entries ?? [];
	if (!f.length) return A`${d}${ic({
		title: c ? "Keine Konfigurationseinträge gefunden" : "No Config Entries Found",
		subtitle: c ? `Richte ${e} unter Einstellungen → Geräte & Dienste ein.` : `Configure ${e} in Home Assistant Settings → Devices & Services.`,
		actionLabel: c ? "HA-Integrationen öffnen" : "Open HA Integrations",
		onAction: () => l(ls(e))
	})}`;
	let p = f.find((e) => e.entry_id === t.selectedEntryId) ?? f[0], ee = ls(e, p.entry_id), m = t.flow, h = m?.data_schema ?? [], g = m?.step_id ? o?.meta?.fieldDocs?.steps?.[m.step_id] : void 0, _ = function(e, t, n, r) {
		return t ? {
			title: i1(e, `step.${t}.title`, n) || r?.title,
			description: i1(e, `step.${t}.description`, n) || r?.description
		} : r ?? {};
	}(e, m?.step_id, t.liveTranslations, g), v = _.title || (m?.step_id ? g1(m.step_id) : c ? "Optionen" : "Options"), y = p.state === "loaded" ? c ? "Geladen" : "Loaded" : p.state === "setup_retry" ? c ? "Wiederholen" : "Retrying" : p.state, b = (t.stepHistory?.length ?? 0) > 1 && !!o?.onBackStep, te = typeof window < "u" ? `${window.location.origin}${window.location.pathname}?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}` : `?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}`;
	return A`
    <div class="ha-tab-enter">
      ${d}
      ${tc({
		eyebrow: c ? `Integrationseinstellungen • ${e}` : `Integration Settings • ${e}`,
		value: p.title || e,
		subtitle: `${c ? "Status" : "Entry state"}: ${y}${m?.step_id ? ` • ${c ? "Schritt" : "Step"}: ${v}` : ""}`,
		badge: ec(y, p.state === "loaded" ? "pos" : "warn"),
		actions: A`
          ${o?.onReloadEntry ? A`
                <button
                  type="button"
                  class="ha-ui-btn"
                  ?disabled=${t.reloadingEntry}
                  @click=${() => o.onReloadEntry?.(p.entry_id)}
                >
                  ${t.reloadingEntry ? c ? "Lädt neu…" : "Reloading…" : c ? "Neu laden" : "Reload Entry"}
                </button>
              ` : j}
          ${o?.onCopyDeepLink ? A`
                <button
                  type="button"
                  class="ha-ui-btn"
                  title=${c ? "Direktlink zu diesen Einstellungen kopieren" : "Copy direct link to these settings"}
                  @click=${() => o.onCopyDeepLink?.(te)}
                >
                  ${c ? "Link" : "Copy Link"}
                </button>
              ` : j}
          ${o?.standalone ? j : A`
                <a
                  class="ha-ui-btn"
                  href=${ee}
                  target="_top"
                  @click=${(e) => {
			o?.onNavigateHa && (e.preventDefault(), l(ee));
		}}
                >
                  ${c ? "HA-Einstellungen ↗" : "HA Settings ↗"}
                </a>
              `}
        `
	})}

      ${f.length > 1 ? A`
            <div class="ha-glass-card">
              <label class="ha-cfg-label" for="ha-cfg-entry">${c ? "Konfigurationseintrag" : "Config Entry"}</label>
              <select
                id="ha-cfg-entry"
                class="ha-cfg-select"
                style="margin-top:6px"
                .value=${p.entry_id}
                @change=${(e) => i(e.target.value)}
              >
                ${f.map((e) => A`<option value=${e.entry_id}>${e.title}</option>`)}
              </select>
            </div>
          ` : j}

      <div class="ha-glass-card">
        ${m?.type === "create_entry" ? ic({
		title: c ? "Einstellungen gespeichert" : "Settings Saved",
		subtitle: c ? "Deine Konfigurationsänderungen wurden übernommen." : "Your configuration changes have been applied.",
		actionLabel: c ? "Optionen erneut öffnen" : "Re-open Options",
		onAction: () => i(p.entry_id)
	}) : m?.type === "show_progress" ? ic({
		title: c ? "Vorgang läuft…" : "Operation In Progress",
		subtitle: m.progress_action ? `${c ? "Schritt" : "Step"}: ${g1(m.progress_action)}` : c ? "Home Assistant wendet diese Einstellung gerade an…" : "Home Assistant is applying this configuration step…",
		actionLabel: c ? "Fortschritt prüfen" : "Check Progress",
		onAction: () => i(p.entry_id)
	}) : m?.type === "abort" ? ic({
		title: c ? "Dialog abgebrochen" : "Options Flow Aborted",
		subtitle: o1(e, m.reason, t.liveTranslations, s),
		actionLabel: c ? "Neu starten" : "Restart Flow",
		onAction: () => i(p.entry_id)
	}) : m?.type === "menu" && m.menu_options ? r0(e, m, t, v, _.description, s, o) : h.length ? A`
                      <div class="ha-cfg-step-head">
                        <div>
                          <strong style="font-size:0.96rem">${v}</strong>
                          ${_.description ? A`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${_.description}</div>` : j}
                        </div>
                        <div class="ha-cfg-step-badges">
                          ${t.dirty ? ec(c ? "Ungespeichert" : "Unsaved", "warn") : j}
                          ${(t.stepHistory?.length ?? 0) > 1 ? ec(`${c ? "Schritt" : "Step"} ${t.stepHistory?.length}`, "accent") : j}
                        </div>
                      </div>
                      ${m?.errors?.base ? A`<div class="ha-cfg-err-banner" role="alert">${a1(e, m.errors.base, t.liveTranslations, s)}</div>` : j}
                      ${h.map((e) => n0(e, t.values[e.name], t, m?.step_id, m?.errors?.[e.name], n, o))}
                      ${t.error ? A`<div class="ha-cfg-err-banner" role="alert">${t.error}</div>` : j}
                      ${t.savedMsg ? A`<div class="ha-cfg-saved-banner">${t.savedMsg}</div>` : j}
                      <div class="ha-cfg-actions">
                        ${b ? A`
                              <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${o.onBackStep}>
                                ← ${c ? "Zurück" : "Back"}
                              </button>
                            ` : j}
                        <div class="ha-cfg-actions-right">
                          <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${() => i(p.entry_id)}>
                            ${c ? "Zurücksetzen" : "Reset"}
                          </button>
                          <button type="button" class="ha-ui-btn primary" ?disabled=${t.saving} @click=${r}>
                            ${t.saving ? c ? "Speichert…" : "Applying…" : c ? "Speichern & weiter" : "Save & Continue"}
                          </button>
                        </div>
                      </div>
                    ` : ic({
		title: c ? "Keine Inline-Optionen verfügbar" : "No Inline Options Available",
		subtitle: c ? "Diese Integration nutzt entitätsbasierte oder Zero-Config-Einstellungen." : "This integration uses entity-based or zero-config settings.",
		actionLabel: c ? "In HA-Einstellungen öffnen" : "Open in HA Settings",
		onAction: () => l(ee)
	})}
      </div>
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/controls-styles.js
var a0 = s`
  .ha-filter-bar {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 12px;
  }
  .ha-filter-top {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .ha-search-wrap {
    position: relative;
    flex: 1 1 220px;
    min-width: 0;
  }
  .ha-search-input {
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    padding: 9px 12px 9px 34px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    font-size: 0.86rem;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-search-input:focus-visible {
    border-color: var(--faserf-accent, var(--accent));
    outline: 2px solid var(--faserf-focus-ring, var(--accent));
    outline-offset: 2px;
  }
  .ha-search-icon {
    position: absolute;
    left: 11px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--muted);
    pointer-events: none;
  }
  .ha-chip-row {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
  }
  .ha-chip-row::-webkit-scrollbar {
    display: none;
  }
  .ha-chip {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text-muted, var(--muted));
    border-radius: 999px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 14px;
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    transition: all 160ms var(--ha-ui-spring);
  }
  .ha-chip.active {
    background: var(--faserf-accent-soft, color-mix(in oklch, var(--accent) 16%, transparent));
    color: var(--faserf-accent-text, var(--accent));
    border-color: color-mix(in oklch, var(--faserf-accent, var(--accent)) 45%, transparent);
  }
  .ha-seg {
    display: inline-flex;
    padding: 3px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    gap: 2px;
  }
  .ha-seg button {
    border: none;
    border-radius: 9px;
    padding: 6px 12px;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 150ms ease, color 150ms ease;
  }
  .ha-seg button.active {
    background: var(--ha-ui-glass-elevated);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
  }
  .ha-prog-track {
    height: 8px;
    border-radius: 999px;
    background: var(--surface-2);
    overflow: hidden;
  }
  .ha-prog-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
    transition: width 320ms var(--ha-ui-spring);
  }
  .ha-prog-fill.pos { background: var(--pos); }
  .ha-prog-fill.warn { background: var(--warn); }
  .ha-prog-fill.neg { background: var(--neg); }

  .ha-table-wrap {
    overflow-x: auto;
    border-radius: 12px;
  }
  .ha-data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.85rem;
  }
  .ha-data-table th {
    text-align: left;
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    padding: 9px 10px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
    white-space: nowrap;
  }
  .ha-data-table td {
    padding: 10px;
    border-bottom: 1px solid color-mix(in srgb, var(--ha-ui-glass-border) 65%, transparent);
    vertical-align: middle;
  }
  .ha-data-table tr:last-child td {
    border-bottom: none;
  }
  .ha-data-table tr:hover td {
    background: color-mix(in srgb, var(--surface-2) 60%, transparent);
  }
  .ha-mobile-cards {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-mobile-card {
    padding: 12px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
  }
  @media (min-width: 640px) {
    .ha-mobile-cards {
      display: none;
    }
  }
  @media (max-width: 639px) {
    .ha-table-wrap {
      display: none;
    }
  }

  .ha-drawer-backdrop {
    position: fixed;
    inset: 0;
    z-index: 65;
    background: rgba(0, 0, 0, 0.52);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    display: flex;
    justify-content: flex-end;
    align-items: flex-end;
  }
  .ha-drawer {
    width: 100%;
    max-height: 88dvh;
    overflow-y: auto;
    overscroll-behavior: contain;
    border-radius: 20px 20px 0 0;
    background: var(--ha-ui-glass-elevated);
    border-top: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-shadow-float);
    padding: 18px 18px calc(18px + env(safe-area-inset-bottom, 0px));
    animation: ha-modal-in 220ms var(--ha-ui-spring) both;
  }
  @media (min-width: 640px) {
    .ha-drawer-backdrop {
      align-items: stretch;
    }
    .ha-drawer {
      width: min(440px, 92vw);
      height: 100%;
      max-height: 100%;
      border-radius: 20px 0 0 20px;
      border-top: none;
      border-left: 1px solid var(--ha-ui-glass-border);
      padding: 20px;
    }
  }

  .ha-pulse {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    color: var(--muted);
  }
  .ha-pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--pos);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--pos) 22%, transparent);
  }
  .ha-pulse-dot.off {
    background: var(--neg);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--neg) 22%, transparent);
  }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/controls.js
function o0(e) {
	return A`
    <div class="ha-filter-bar">
      <div class="ha-filter-top">
        <div class="ha-search-wrap">
          <svg class="ha-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          </svg>
          <input
            class="ha-search-input"
            type="search"
            data-ha-search
            placeholder=${e.placeholder ?? "Search..."}
            .value=${e.query}
            @input=${(t) => e.onQueryChange(t.target.value)}
          />
        </div>
        ${e.countLabel ? ec(e.countLabel, "neutral") : j}
        ${e.rightSlot ?? j}
      </div>
      ${e.chips?.length && e.onChipChange ? A`
            <div class="ha-chip-row" role="tablist">
              ${e.chips.map((t) => A`
                  <button
                    type="button"
                    class="ha-chip ${e.activeChip === t.id ? "active" : ""}"
                    @click=${() => e.onChipChange?.(t.id)}
                  >
                    ${t.label}${t.count === void 0 ? "" : ` (${t.count})`}
                  </button>
                `)}
            </div>
          ` : j}
    </div>
  `;
}
function s0(e, t, n, r = "View options") {
	return A`
    <div class="ha-seg" role="group" aria-label=${r}>
      ${e.map((e) => A`
          <button
            class=${t === e.id ? "active" : ""}
            aria-pressed=${t === e.id ? "true" : "false"}
            @click=${() => n(e.id)}
          >
            ${e.label}
          </button>
        `)}
    </div>
  `;
}
function c0(e, t = "info", n, r, i) {
	return e ? A`
    <div class="ha-toast ${t === "info" ? "" : t}" role="status" aria-live="polite">
      <span>${e}</span>
      <div style="display:flex;align-items:center;gap:6px">
        ${n && r ? A`<button class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem" @click=${r}>${n}</button>` : j}
        ${i ? A`<button class="ha-icon-btn" style="min-width:var(--faserf-tap-min,44px);min-height:var(--faserf-tap-min,44px)" aria-label="Dismiss" @click=${i}>✕</button>` : j}
      </div>
    </div>
  ` : j;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/overview-view-sections.js
function l0(e, t) {
	let n = e.toLowerCase();
	return n === "unavailable" || n === "unknown" || n === "error" || n === "problem" ? "neg" : n === "on" || n === "connected" || n === "ok" || n === "home" || n === "active" ? "pos" : n === "off" || n === "idle" || n === "standby" || n === "not_home" ? "neutral" : t === "update" && n === "on" ? "warn" : "accent";
}
function u0(e) {
	if (e == null) return "—";
	if (typeof e == "object") try {
		return JSON.stringify(e, null, 2);
	} catch {
		return String(e);
	}
	return String(e);
}
async function d0(e, t, n, r, i) {
	if (!e.callService) return;
	let [a] = t.split(".");
	i.onStateChange({ busyEntityId: t });
	try {
		await e.callService(a, n, {
			entity_id: t,
			...r
		}), i.onNotify?.(`Updated ${t}`);
	} catch (e) {
		i.onNotify?.(e instanceof Error ? e.message : String(e), !0);
	} finally {
		i.onStateChange({ busyEntityId: void 0 });
	}
}
function f0(e, t) {
	e && e.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
async function p0(e, t) {
	try {
		await navigator.clipboard?.writeText(e), t.onNotify?.(`Copied ${e}`);
	} catch {
		t.onNotify?.(e);
	}
}
function m0(e, t, n, r, i, a) {
	if (!t || !e.callService || t.state === "unavailable") return j;
	let [o] = n.split(".");
	if (o === "switch" || o === "light" || o === "input_boolean") {
		let r = t.state === "on";
		return A`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void d0(e, n, r ? "turn_off" : "turn_on", {}, a)}
      >
        ${r ? "Turn Off" : "Turn On"}
      </button>
    `;
	}
	if (o === "button" || o === "input_button") return A`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void d0(e, n, "press", {}, a)}
      >
        Press
      </button>
    `;
	if (o === "select" && Array.isArray(t.attributes?.options)) {
		let r = t.attributes.options;
		return A`
      <select
        class="ha-ov-inline-input"
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void d0(e, n, "select_option", { option: t.target.value }, a)}
      >
        ${r.map((e) => A`<option value=${e} ?selected=${e === t.state}>${e}</option>`)}
      </select>
    `;
	}
	return o === "number" ? A`
      <input
        class="ha-ov-inline-input"
        type="number"
        min=${Number(t.attributes?.min ?? 0)}
        max=${Number(t.attributes?.max ?? 100)}
        step=${Number(t.attributes?.step ?? 1)}
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void d0(e, n, "set_value", { value: Number(t.target.value) }, a)}
      />
    ` : j;
}
function h0(e, t, n, r) {
	return A`
    <div class="ha-ov-kpi-row">
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Entities</div>
        <div class="ha-ov-kpi-val">${e.entities.length}</div>
      </div>
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Devices</div>
        <div class="ha-ov-kpi-val">${t || 1}</div>
      </div>
      <div class="ha-ov-kpi">
        <div class="ha-hero-eyebrow">Active</div>
        <div class="ha-ov-kpi-val" style="color:var(--pos)">${Math.max(0, e.entities.length - n)}</div>
      </div>
      <div class="ha-ov-kpi" style="cursor:pointer" @click=${() => r.onStateChange({ onlyIssues: !e.onlyIssues })}>
        <div class="ha-hero-eyebrow">${e.onlyIssues ? "Filter: Issues" : "Issues"}</div>
        <div class="ha-ov-kpi-val" style="color:${n ? "var(--warn)" : "var(--muted)"}">${n}</div>
      </div>
    </div>
  `;
}
function g0(e, t, n, r, i) {
	let a = t[n.entity_id], o = n.entity_id.split(".")[0] || "entity", s = String(a?.attributes?.friendly_name || n.name || n.original_name || n.entity_id), c = a ? String(a.state) : "unknown", l = a?.attributes?.unit_of_measurement ? ` ${a.attributes.unit_of_measurement}` : "", u = !!r.expandedEntityIds[n.entity_id], d = Object.entries(a?.attributes ?? {}).filter(([e]) => e !== "friendly_name" && e !== "icon");
	return A`
    <div class="ha-ov-ent-row">
      <div class="ha-ov-ent-main">
        <div class="ha-ov-ent-info" style="cursor:pointer" @click=${(e) => f0(e.currentTarget, n.entity_id)}>
          <div class="ha-ov-ent-name">${s}</div>
          <div class="ha-ov-ent-id">${n.entity_id}</div>
        </div>
        <div class="ha-ov-ent-actions">
          ${e ? m0(e, a, n.entity_id, o, r.busyEntityId === n.entity_id, i) : j}
          ${ec(`${c}${l}`, l0(c, o))}
          <button
            class="ha-ov-inline-btn"
            title="Copy Entity ID"
            @click=${() => void p0(n.entity_id, i)}
          >
            Copy ID
          </button>
          <button
            class="ha-ov-inline-btn"
            title="Open HA History & More Info"
            @click=${(e) => f0(e.currentTarget, n.entity_id)}
          >
            Details
          </button>
          <button
            class="ha-ov-inline-btn"
            title="Inspect Attributes"
            aria-expanded=${u ? "true" : "false"}
            @click=${() => i.onStateChange({ expandedEntityIds: {
		...r.expandedEntityIds,
		[n.entity_id]: !u
	} })}
          >
            ${u ? "Hide Attrs" : `Attrs (${d.length})`}
          </button>
        </div>
      </div>
      ${u ? A`
            <div class="ha-ov-attr-box">
              ${d.length ? A`
                    <div class="ha-ov-attr-grid">
                      ${d.map(([e, t]) => A`
                          <div class="ha-ov-attr-item">
                            <span class="ha-ov-attr-k">${e}</span>
                            <span class="ha-ov-attr-v">${u0(t)}</span>
                          </div>
                        `)}
                    </div>
                  ` : A`<div style="font-size:0.78rem;color:var(--muted)">No extra attributes reported.</div>`}
            </div>
          ` : j}
    </div>
  `;
}
function _0(e, t, n, r, i, a, o) {
	let s = i === "__integration__" ? void 0 : n.devices[i];
	return A`
    <div class="ha-glass-card">
      <div class="ha-ov-dev-head">
        <div>
          <strong style="font-size:0.96rem">${s ? s.name_by_user || s.name || s.model || "Device" : `${t.name} Entities`}</strong>
          <div class="ha-ov-dev-meta">${(s ? [
		s.manufacturer,
		s.model,
		s.sw_version ? `FW ${s.sw_version}` : ""
	].filter(Boolean) : [`${a.length} ungrouped entity(s)`]).join(" • ") || "Integration Device"}</div>
        </div>
        ${ec(`${a.length} entities`, "neutral")}
      </div>
      <div class="ha-ov-ent-list">
        ${a.map((t) => g0(e, r, t, n, o))}
      </div>
    </div>
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/overview-view.js
var ev = s`
  .ha-ov-kpi-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 8px;
    margin-bottom: 12px;
  }
  .ha-ov-kpi {
    padding: 12px 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-ov-kpi-val {
    font-size: 1.35rem;
    font-weight: 800;
    line-height: 1.15;
    margin-top: 4px;
    font-variant-numeric: tabular-nums;
  }
  .ha-ov-dev-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    flex-wrap: wrap;
    padding-bottom: 10px;
    margin-bottom: 8px;
    border-bottom: 1px solid var(--faserf-border, var(--border));
  }
  .ha-ov-dev-meta {
    font-size: 0.76rem;
    color: var(--faserf-text-muted, var(--muted));
    margin-top: 2px;
  }
  .ha-ov-ent-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ha-ov-ent-row {
    border-radius: var(--faserf-radius-sm, 10px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
    padding: 10px 12px;
    transition: border-color 150ms ease;
  }
  .ha-ov-ent-row:hover {
    border-color: color-mix(in oklch, var(--faserf-accent, var(--accent)) 45%, var(--faserf-border, var(--border)));
  }
  .ha-ov-ent-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }
  .ha-ov-ent-info {
    min-width: 0;
    flex: 1 1 200px;
  }
  .ha-ov-ent-name {
    font-size: 0.87rem;
    font-weight: 600;
    color: var(--primary-text-color);
    word-break: break-word;
  }
  .ha-ov-ent-id {
    font-size: 0.73rem;
    color: var(--muted);
    font-family: var(--ha-font-family-code, ui-monospace, monospace);
    word-break: break-all;
  }
  .ha-ov-ent-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .ha-ov-attr-box {
    margin-top: 10px;
    padding-top: 10px;
    border-top: 1px dashed var(--faserf-border, var(--border));
  }
  .ha-ov-attr-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
    gap: 6px 12px;
    font-size: 0.78rem;
  }
  .ha-ov-attr-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 6px 8px;
    border-radius: 8px;
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    min-width: 0;
  }
  .ha-ov-attr-k {
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--faserf-text-muted, var(--muted));
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
  .ha-ov-attr-v {
    font-size: 0.78rem;
    color: var(--faserf-text, var(--primary-text-color));
    word-break: break-word;
    white-space: pre-wrap;
  }
  .ha-ov-inline-btn {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    border-radius: 8px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 12px;
    font: inherit;
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ha-ov-inline-btn:hover {
    border-color: var(--faserf-accent, var(--accent));
    color: var(--faserf-accent-text, var(--accent));
  }
  .ha-ov-inline-input {
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface, var(--surface));
    color: var(--faserf-text, var(--primary-text-color));
    border-radius: 8px;
    min-height: var(--faserf-tap-min, 44px);
    padding: 4px 10px;
    font: inherit;
    font-size: 0.78rem;
    max-width: 150px;
  }
`;
async function tv(e, t) {
	if (!e.callWS) return {
		entities: Object.keys(e.states ?? {}).filter((e) => e.includes(t)).map((e) => ({
			entity_id: e,
			platform: t
		})),
		devices: {},
		loading: !1
	};
	let [n, r] = await Promise.all([e.callWS({ type: "config/entity_registry/list" }), e.callWS({ type: "config/device_registry/list" })]), i = {}, a = /* @__PURE__ */ new Set();
	for (let e of r ?? []) i[e.id] = e, e.identifiers?.some(([e]) => e === t) && a.add(e.id);
	return {
		entities: (n ?? []).filter((e) => !e.disabled_by && (e.platform === t || (e.device_id ? a.has(e.device_id) : !1))),
		devices: i,
		loading: !1,
		error: ""
	};
}
function nv(e, t, n, r, i) {
	if (n.loading && !n.entities.length) return A`<div class="ha-tab-enter">${i?.headerSlot ?? j}${nc(3, 92)}</div>`;
	if (n.error) return ic({
		title: "Could not load integration entities",
		subtitle: n.error,
		actionLabel: "Retry",
		onAction: r.onReload
	});
	let a = e?.states ?? {}, o = n.query.trim().toLowerCase(), s = /* @__PURE__ */ new Set(), c = 0;
	for (let e of n.entities) {
		let t = e.entity_id.split(".")[0] || "entity";
		s.add(t);
		let n = a[e.entity_id]?.state ?? "unknown";
		(n === "unavailable" || n === "unknown") && c++;
	}
	let l = n.entities.filter((e) => {
		let t = e.entity_id.split(".")[0] || "entity";
		if (n.platformFilter !== "all" && t !== n.platformFilter) return !1;
		let r = a[e.entity_id], i = r?.state ?? "unknown";
		if (n.onlyIssues && i !== "unavailable" && i !== "unknown") return !1;
		if (!o) return !0;
		let s = String(r?.attributes?.friendly_name || e.name || e.original_name || "").toLowerCase();
		return e.entity_id.toLowerCase().includes(o) || s.includes(o) || i.toLowerCase().includes(o);
	}), u = /* @__PURE__ */ new Map();
	for (let e of l) {
		let t = e.device_id || "__integration__", n = u.get(t) ?? [];
		n.push(e), u.set(t, n);
	}
	let d = [{
		id: "all",
		label: "All",
		count: n.entities.length
	}, ...Array.from(s).sort().map((e) => ({
		id: e,
		label: e.replace(/_/g, " "),
		count: n.entities.filter((t) => t.entity_id.startsWith(`${e}.`)).length
	}))], f = new Set(n.entities.map((e) => e.device_id).filter(Boolean)).size;
	return A`
    <div class="ha-tab-enter">
      ${i?.headerSlot ?? tc({
		eyebrow: t.domain,
		value: t.name,
		subtitle: `v${t.version} • ${n.entities.length} entities across ${f || 1} device(s)`,
		badge: ec(c === 0 ? "Healthy" : `${c} Attention`, c === 0 ? "pos" : "warn"),
		actions: A`
          <button class="ha-ui-btn" @click=${r.onReload}>Refresh</button>
          ${r.onOpenSettings ? A`<button class="ha-ui-btn primary" @click=${r.onOpenSettings}>Settings</button>` : j}
        `
	})}

      ${h0(n, f, c, r)}

      ${i?.connectorsSlot ?? j}

      ${i?.beforeDevicesSlot ?? j}

      ${o0({
		query: n.query,
		placeholder: "Search entities, states, or IDs...",
		onQueryChange: (e) => r.onStateChange({ query: e }),
		chips: d,
		activeChip: n.platformFilter,
		onChipChange: (e) => r.onStateChange({ platformFilter: e })
	})}

      ${l.length ? Array.from(u.entries()).map(([i, o]) => _0(e, t, n, a, i, o, r)) : ic({
		title: n.entities.length ? "No matching entities" : "No entities registered yet",
		subtitle: n.entities.length ? "Try clearing the search query or platform filter." : `Configure ${t.name} in Settings to add devices and entities.`,
		actionLabel: n.entities.length ? "Clear Filters" : r.onOpenSettings ? "Open Settings" : void 0,
		onAction: n.entities.length ? () => r.onStateChange({
			query: "",
			platformFilter: "all",
			onlyIssues: !1
		}) : r.onOpenSettings
	})}

      ${i?.afterDevicesSlot ?? j}
    </div>
  `;
}
// ../../repo-template/frontend-template/pwa-core/dist/offline-queue.js
var rv = [
	"/auth/",
	"/health",
	"logs/client",
	"telemetry"
];
function iv() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `faserf-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function av(e, t) {
	typeof globalThis.window?.dispatchEvent == "function" && typeof CustomEvent == "function" && globalThis.window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var ov = class {
	constructor(e = {}) {
		this.isFlushing = !1, this.lastDecision = null, this.lastDecisionTime = 0;
		let t = e.appId || "default";
		this.storageKey = `faserf_offline_queue:${t}`, this.maxItems = e.maxItems ?? 50, this.maxRetentionMs = e.maxRetentionMs ?? 3e5, this.baseBackoffMs = e.baseBackoffMs ?? 5e3, this.maxBackoffMs = e.maxBackoffMs ?? 3e5, this.decisionCooldownMs = e.decisionCooldownMs ?? 12e4, this.excludePatterns = e.excludePatterns ?? rv;
	}
	read() {
		try {
			let e = globalThis.localStorage?.getItem(this.storageKey);
			if (!e) return [];
			let t = JSON.parse(e);
			return Array.isArray(t) ? t : [];
		} catch {
			return [];
		}
	}
	write(e) {
		try {
			globalThis.localStorage?.setItem(this.storageKey, JSON.stringify(e));
		} catch {}
	}
	getAll() {
		return this.read();
	}
	count() {
		return this.read().length;
	}
	enqueue(e) {
		let t = e.method.toUpperCase();
		if (t !== "POST" && t !== "PUT" && t !== "PATCH" && t !== "DELETE" || e.silent || e.isRetry || this.excludePatterns.some((t) => typeof t == "string" ? e.url.includes(t) : t.test(e.url))) return null;
		let n = this.read();
		if (n.length >= this.maxItems) return null;
		let r = e.data;
		if (typeof r == "string") try {
			r = JSON.parse(r);
		} catch {}
		let i = {
			id: iv(),
			url: e.url,
			method: t,
			data: r,
			params: e.params,
			headers: e.headers,
			timestamp: Date.now(),
			retries: 0,
			extendedRetention: !1
		};
		return n.push(i), this.write(n), av("faserf:offline-queue-updated", {
			count: n.length,
			storageKey: this.storageKey
		}), i.id;
	}
	remove(e) {
		let t = this.read().filter((t) => t.id !== e);
		this.write(t), av("faserf:offline-queue-updated", {
			count: t.length,
			storageKey: this.storageKey
		});
	}
	clear() {
		this.write([]), av("faserf:offline-queue-updated", {
			count: 0,
			storageKey: this.storageKey
		});
	}
	extendRetention(e) {
		let t = this.read(), n = t.find((t) => t.id === e);
		n && (n.extendedRetention = !0, this.write(t));
	}
	incrementRetry(e, t = Date.now()) {
		let n = this.read(), r = n.find((t) => t.id === e);
		r && (r.retries = (r.retries || 0) + 1, r.lastAttempt = t, this.write(n), av("faserf:offline-queue-updated", {
			count: n.length,
			storageKey: this.storageKey
		}));
	}
	recordUserDecision(e, t = Date.now()) {
		this.lastDecision = e, this.lastDecisionTime = t;
	}
	getCachedDecision(e = Date.now()) {
		return this.lastDecision && e - this.lastDecisionTime < this.decisionCooldownMs ? this.lastDecision : null;
	}
	checkExpired(e = Date.now()) {
		let t = this.read(), n = [], r = !1, i = t.map((t) => {
			if (t.extendedRetention) return t;
			if (e - t.timestamp >= this.maxRetentionMs && !t.prompted) {
				let i = this.getCachedDecision(e);
				if (i === "keep") return r = !0, {
					...t,
					extendedRetention: !0,
					prompted: !0
				};
				if (i === "discard") return r = !0, null;
				r = !0;
				let a = {
					...t,
					prompted: !0
				};
				return n.push(a), a;
			}
			return t;
		}).filter((e) => e !== null);
		r && (this.write(i), av("faserf:offline-queue-updated", {
			count: i.length,
			storageKey: this.storageKey
		}));
		for (let e of n) av("faserf:offline-action-expired", {
			id: e.id,
			url: e.url,
			method: e.method,
			timestamp: e.timestamp
		});
		return n;
	}
	async flush(e, t = Date.now()) {
		let n = {
			total: 0,
			succeeded: 0,
			discarded: 0,
			deferred: 0,
			abortedOffline: !1
		};
		if (this.isFlushing) return n;
		this.isFlushing = !0;
		try {
			let r = this.read();
			if (n.total = r.length, r.length === 0) return n;
			for (let i of r) {
				let r = i.retries || 0, a = i.lastAttempt ?? i.timestamp, o = Math.min(this.baseBackoffMs * 2 ** r, this.maxBackoffMs);
				if (r > 0 && t - a < o) n.deferred += 1;
				else try {
					let t = await e(i), r = typeof t == "object" && t && "status" in t ? t.status : void 0;
					if (typeof r == "number" && r >= 400) throw Object.assign(/* @__PURE__ */ Error(`HTTP ${r}`), { status: r });
					this.remove(i.id), n.succeeded += 1, av("faserf:data-synchronized", {
						id: i.id,
						url: i.url,
						method: i.method
					});
				} catch (e) {
					this.incrementRetry(i.id, t);
					let r = sv(e);
					if (r === 502 || r === 503 || r === 504 || cv(e)) {
						n.abortedOffline = !0;
						break;
					}
					r !== null && r >= 400 && r < 500 && r !== 401 && r !== 408 && r !== 429 ? (this.remove(i.id), n.discarded += 1) : n.deferred += 1;
				}
			}
			return n;
		} finally {
			this.isFlushing = !1;
		}
	}
};
function sv(e) {
	if (typeof e == "object" && e) {
		let t = e;
		if (typeof t.status == "number") return t.status;
		if (typeof t.response?.status == "number") return t.response.status;
	}
	return null;
}
function cv(e) {
	return e instanceof Error ? e.code === "ERR_NETWORK" || e.name === "TypeError" || /network error|failed to fetch|load failed/i.test(e.message) : !1;
}
// ../../repo-template/frontend-template/pwa-core/dist/network-supervisor.js
var lv = class {
	constructor(e = {}) {
		this.listeners = /* @__PURE__ */ new Set(), this.status = "online", this.isRetrying = !1, this.lastError = null, this.tickTimer = null, this.started = !1, this.handleOnline = () => {
			this.checkNow();
		}, this.handleOffline = () => {
			this.markOffline("Browser reported offline");
		}, this.initialIntervalSec = e.initialIntervalSec ?? 15, this.maxIntervalSec = e.maxIntervalSec ?? 60, this.stepSec = e.stepSec ?? 15, this.healthUrl = e.healthUrl, this.reloadOnReconnect = e.reloadOnReconnect ?? !1, this.customProbe = e.probe, this.retryIntervalSec = this.initialIntervalSec, this.secondsToRetry = this.initialIntervalSec, e.onStatusChange && this.listeners.add(e.onStatusChange), e.onReconnect && (this.onReconnectCb = e.onReconnect), globalThis.navigator !== void 0 && globalThis.navigator.onLine === !1 && (this.status = "offline");
	}
	getSnapshot() {
		return {
			status: this.status,
			isRetrying: this.isRetrying,
			secondsToRetry: this.secondsToRetry,
			retryIntervalSec: this.retryIntervalSec,
			lastError: this.lastError
		};
	}
	subscribe(e) {
		return this.listeners.add(e), e(this.getSnapshot()), () => {
			this.listeners.delete(e);
		};
	}
	emit() {
		let e = this.getSnapshot();
		for (let t of this.listeners) t(e);
	}
	start() {
		this.started || (this.started = !0, globalThis.window?.addEventListener("online", this.handleOnline), globalThis.window?.addEventListener("offline", this.handleOffline), this.status === "offline" && this.ensureTimer());
	}
	stop() {
		this.started && (this.started = !1, globalThis.window?.removeEventListener("online", this.handleOnline), globalThis.window?.removeEventListener("offline", this.handleOffline), this.clearTimer());
	}
	markOffline(e = "Server unreachable") {
		this.status = "offline", this.lastError = e, this.emit(), this.ensureTimer();
	}
	markOnline() {
		let e = this.status !== "online";
		this.status = "online", this.lastError = null, this.isRetrying = !1, this.retryIntervalSec = this.initialIntervalSec, this.secondsToRetry = this.initialIntervalSec, this.clearTimer(), this.emit(), e && (this.onReconnectCb?.(), this.reloadOnReconnect && typeof globalThis.window?.location?.reload == "function" && globalThis.window.location.reload());
	}
	async checkNow() {
		if (this.isRetrying) return this.status === "online";
		this.isRetrying = !0, this.status = "connecting", this.emit();
		try {
			return await this.executeProbe() ? (this.markOnline(), !0) : (this.scheduleNextRetry("Health check returned non-OK"), !1);
		} catch (e) {
			return this.scheduleNextRetry(e instanceof Error ? e.message : "Health probe failed"), !1;
		} finally {
			this.isRetrying = !1, this.emit();
		}
	}
	async executeProbe() {
		return this.customProbe ? this.customProbe() : this.healthUrl ? (await fetch(this.healthUrl, {
			method: "GET",
			cache: "no-store"
		})).ok : globalThis.navigator === void 0 || globalThis.navigator.onLine;
	}
	scheduleNextRetry(e) {
		this.status = "offline", this.lastError = e, this.retryIntervalSec = Math.min(this.retryIntervalSec + this.stepSec, this.maxIntervalSec), this.secondsToRetry = this.retryIntervalSec, this.ensureTimer();
	}
	ensureTimer() {
		this.tickTimer === null && this.started && (this.tickTimer = setInterval(() => {
			this.status === "online" ? this.clearTimer() : this.secondsToRetry <= 1 ? (this.secondsToRetry = this.retryIntervalSec, this.checkNow()) : (--this.secondsToRetry, this.emit());
		}, 1e3));
	}
	clearTimer() {
		this.tickTimer !== null && (clearInterval(this.tickTimer), this.tickTimer = null);
	}
}, uv = class {
	constructor(e = {}) {
		this.startupTimer = null, this.recoveryTimer = null, this.memoryTimer = null, this.longTaskObserver = null, this.battery = null, this.batteryHandler = null, this.started = !1, this.storageKey = e.storageKey ?? "faserf_perf_mode", this.startupGraceMs = e.startupGraceMs ?? 2500, this.cooldownOnMs = e.cooldownOnMs ?? 15e3, this.cooldownOffMs = e.cooldownOffMs ?? 18e4, this.memoryPollMs = e.memoryPollMs ?? 1e4, this.className = e.className ?? "faserf-low-perf", this.onChange = e.onChange, this.preference = e.initialPreference ?? this.loadPreference(), this.lastSwitchAt = Date.now() - this.cooldownOffMs;
	}
	loadPreference() {
		try {
			let e = globalThis.localStorage?.getItem(this.storageKey);
			if (e === "intelligent" || e === "always-on" || e === "always-off") return e;
		} catch {}
		return "intelligent";
	}
	getPreference() {
		return this.preference;
	}
	setPreference(e) {
		this.preference = e;
		try {
			globalThis.localStorage?.setItem(this.storageKey, e);
		} catch {}
		this.started && (this.stop(), this.start());
	}
	reportFrameDelta(e) {
		this.preference === "intelligent" && e > 20 && this.applyMode(!0, `frame delta ${Math.round(e)}ms > 20ms threshold`);
	}
	getRecommendedShaderScale() {
		return this.isActive() ? .2 : .35;
	}
	isActive() {
		return !!globalThis.document?.documentElement?.classList.contains(this.className);
	}
	evaluateStaticResources() {
		let e = globalThis.navigator;
		if (e) {
			if (typeof e.hardwareConcurrency == "number" && e.hardwareConcurrency > 0 && e.hardwareConcurrency <= 4) return "limited CPU cores detected";
			if (typeof e.deviceMemory == "number" && e.deviceMemory > 0 && e.deviceMemory < 4) return "limited device memory detected";
			if (e.connection?.saveData === !0) return "OS data saver active";
		}
		return typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches ? "system reduced motion preference active" : this.battery && this.battery.level < .2 && !this.battery.charging ? "low battery detected" : null;
	}
	checkMemoryPressure() {
		let e = globalThis.performance?.memory;
		return !e || !e.jsHeapSizeLimit ? !1 : e.usedJSHeapSize / e.jsHeapSizeLimit > .85;
	}
	applyMode(e, t, n = !1, r = Date.now()) {
		let i = globalThis.document?.documentElement;
		if (!i || e === i.classList.contains(this.className)) return !1;
		if (!n) {
			let t = r - this.lastSwitchAt;
			if (e && t < this.cooldownOnMs || !e && t < this.cooldownOffMs) return !1;
		}
		return this.lastSwitchAt = r, i.classList.toggle(this.className, e), i.classList.toggle("low-perf", e), this.onChange?.(e, t), typeof globalThis.window?.dispatchEvent == "function" && typeof CustomEvent == "function" && globalThis.window.dispatchEvent(new CustomEvent("faserf:low-perf-changed", { detail: {
			active: e,
			reason: t
		} })), !0;
	}
	start() {
		if (this.started) return;
		if (this.started = !0, this.preference === "always-on") {
			this.applyMode(!0, "always-on preference active", !0);
			return;
		}
		if (this.preference === "always-off") {
			this.applyMode(!1, "always-off preference active", !0);
			return;
		}
		let e = globalThis.navigator;
		typeof e?.getBattery == "function" && e.getBattery().then((e) => {
			this.started && (this.battery = e, this.batteryHandler = () => {
				let e = this.evaluateStaticResources();
				e ? this.applyMode(!0, e) : this.checkMemoryPressure() || this.applyMode(!1, "battery state restored");
			}, e.addEventListener("levelchange", this.batteryHandler), e.addEventListener("chargingchange", this.batteryHandler), this.batteryHandler());
		}).catch(() => {}), this.startupTimer = setTimeout(() => {
			let e = this.evaluateStaticResources();
			e ? this.applyMode(!0, e) : (this.checkMemoryPressure() && this.applyMode(!0, "application memory pressure"), this.initLongTaskObserver());
		}, this.startupGraceMs), this.memoryTimer = setInterval(() => {
			globalThis.document?.visibilityState === "visible" && this.checkMemoryPressure() && this.applyMode(!0, "application memory pressure");
		}, this.memoryPollMs);
	}
	initLongTaskObserver() {
		if (typeof PerformanceObserver < "u") try {
			let e = 0, t = Date.now();
			this.longTaskObserver = new PerformanceObserver((n) => {
				if (globalThis.document?.visibilityState !== "visible") return;
				let r = Date.now();
				r - t > 1e4 && (e = 0);
				for (let i of n.getEntries()) i.duration > 100 && (e += 1, t = r, e >= 4 && (this.applyMode(!0, "sustained main-thread load"), e = 0, this.recoveryTimer && clearTimeout(this.recoveryTimer), this.recoveryTimer = setTimeout(() => {
					!this.evaluateStaticResources() && !this.checkMemoryPressure() && this.applyMode(!1, "system load stabilized");
				}, this.cooldownOffMs)));
			}), this.longTaskObserver.observe({ entryTypes: ["longtask"] });
		} catch {}
	}
	stop() {
		this.started = !1, this.startupTimer && clearTimeout(this.startupTimer), this.recoveryTimer && clearTimeout(this.recoveryTimer), this.memoryTimer && clearInterval(this.memoryTimer), this.startupTimer = null, this.recoveryTimer = null, this.memoryTimer = null, this.longTaskObserver?.disconnect(), this.longTaskObserver = null, this.battery && this.batteryHandler && (this.battery.removeEventListener("levelchange", this.batteryHandler), this.battery.removeEventListener("chargingchange", this.batteryHandler)), this.battery = null, this.batteryHandler = null;
	}
};
Object.freeze({
	ha: {
		l: .6,
		c: .15,
		h: 240
	},
	jellyfin: {
		l: .55,
		c: .2,
		h: 300
	},
	infra: {
		l: .6,
		c: .11,
		h: 190
	},
	app: {
		l: .58,
		c: .17,
		h: 265
	},
	nexscore: {
		l: .62,
		c: .17,
		h: 150
	},
	switchcraft: {
		l: .6,
		c: .18,
		h: 30
	}
}), Object.freeze({ type: "SKIP_WAITING" });
// ../../repo-template/frontend-template/pwa-core/dist/subapp-catalog.js
var Z = (e, t, n = "default", r = !1, i = !1, a = !0) => ({
	channelId: `vapp_${e}`,
	groupId: t,
	importance: n,
	supportsLiveUpdates: r,
	supportsBubbles: i,
	supportsBadge: a
}), Q = (e, t, n) => ({
	id: e,
	label: t,
	deepLinkUri: n
}), dv = [
	{
		id: "settings",
		virtualPackage: "de.faserf.virtual.settings",
		title: "Settings",
		shortTitle: "Settings",
		subtitle: "Unified Pixel & Google TV preferences",
		category: "CORE",
		iconKey: "settings",
		accentColorHex: "#334155",
		backgroundColorHex: "#0A0F1A",
		pwaSubdomainSlug: "settings",
		webRoute: "settings",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("settings", "group_vapp_core", "low"),
		shortcuts: [Q("settings_display", "Display & Theme", "faserf-app://settings?section=appearance"), Q("settings_servers", "Servers & Sync", "faserf-app://settings?section=servers")],
		shareTargetMimeTypes: []
	},
	{
		id: "tv_remote",
		virtualPackage: "de.faserf.virtual.tvremote",
		title: "Remote",
		shortTitle: "Remote",
		subtitle: "D-Pad, apps, files & debloat",
		category: "CORE",
		iconKey: "tv_remote",
		accentColorHex: "#0891B2",
		backgroundColorHex: "#06151C",
		pwaSubdomainSlug: "remote",
		webRoute: "smarthome",
		webTab: "remote",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !0,
		notificationChannel: Z("tv_remote", "group_vapp_core", "low", !1, !1, !1),
		shortcuts: [Q("remote_dpad", "D-Pad", "faserf-app://tv_remote"), Q("remote_apps", "TV Apps", "faserf-app://tv_remote?tab=apps")],
		shareTargetMimeTypes: []
	},
	{
		id: "media",
		virtualPackage: "de.faserf.virtual.media",
		title: "Media",
		shortTitle: "Media",
		subtitle: "Movies, series, YouTube, Live TV & downloads",
		category: "CORE",
		iconKey: "media",
		accentColorHex: "#4F46E5",
		backgroundColorHex: "#0C0A1F",
		pwaSubdomainSlug: "media",
		webRoute: "media",
		webTab: "discover",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("media", "group_vapp_core", "default", !0, !1, !0),
		shortcuts: [
			Q("media_cinema", "Cinema", "faserf-app://media?tab=cinema"),
			Q("media_video", "Videos", "faserf-app://media?tab=video"),
			Q("media_live", "Live TV", "faserf-app://media?tab=live_offline")
		],
		shareTargetMimeTypes: ["text/plain", "video/*"]
	},
	{
		id: "music",
		virtualPackage: "de.faserf.virtual.music",
		title: "Music",
		shortTitle: "Music",
		subtitle: "Music libraries, radio, queue & synced lyrics",
		category: "CORE",
		iconKey: "music",
		accentColorHex: "#059669",
		backgroundColorHex: "#051912",
		pwaSubdomainSlug: "music",
		webRoute: "media",
		webTab: "library",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("music", "group_vapp_core", "low", !0, !1, !0),
		shortcuts: [Q("music_radio", "Live Radio", "faserf-app://music?tab=radio"), Q("music_library", "Library", "faserf-app://music?tab=library")],
		shareTargetMimeTypes: ["text/plain", "audio/*"]
	},
	{
		id: "shorts",
		virtualPackage: "de.faserf.virtual.shorts",
		title: "Shorts",
		shortTitle: "Shorts",
		subtitle: "YouTube Shorts, Reels & TikTok with focus limits",
		category: "CORE",
		iconKey: "shorts",
		accentColorHex: "#E11D48",
		backgroundColorHex: "#1A050B",
		pwaSubdomainSlug: "shorts",
		webRoute: "media",
		webTab: "video",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Z("shorts", "group_vapp_core", "default"),
		shortcuts: [Q("shorts_feed", "Open Feed", "faserf-app://shorts")],
		shareTargetMimeTypes: ["text/plain"]
	},
	{
		id: "hermes",
		virtualPackage: "de.faserf.virtual.hermes",
		title: "Hermes",
		shortTitle: "Hermes",
		subtitle: "AI agent hub & connected domain apps",
		category: "CORE",
		iconKey: "hermes",
		accentColorHex: "#2563EB",
		backgroundColorHex: "#081226",
		pwaSubdomainSlug: "hermes",
		webRoute: "hermes",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("hermes", "group_vapp_core", "high", !1, !0, !0),
		shortcuts: [Q("hermes_chat", "New Chat", "faserf-app://chats"), Q("hermes_monitor", "Monitor", "faserf-app://monitor")],
		shareTargetMimeTypes: [
			"text/plain",
			"image/*",
			"*/*"
		]
	},
	{
		id: "agents",
		virtualPackage: "de.faserf.virtual.hermes.agy",
		title: "Agents",
		shortTitle: "Agents",
		subtitle: "Antigravity fleet, chat, quota & Android node",
		category: "CORE",
		iconKey: "agents",
		accentColorHex: "#7C3AED",
		backgroundColorHex: "#100B1F",
		pwaSubdomainSlug: "agents",
		webRoute: "antigravity",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("agents", "group_vapp_core", "default"),
		shortcuts: [Q("agents_fleet", "Fleet Status", "faserf-app://agents")],
		shareTargetMimeTypes: []
	},
	{
		id: "integrations",
		virtualPackage: "de.faserf.virtual.integrations",
		title: "Plugins",
		shortTitle: "Plugins",
		subtitle: "Connected servers, plugins & extensions",
		category: "CORE",
		iconKey: "integrations",
		accentColorHex: "#0D9488",
		backgroundColorHex: "#051917",
		pwaSubdomainSlug: "plugins",
		webRoute: "plugins",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("integrations", "group_vapp_core", "low"),
		shortcuts: [Q("plugins_sync", "Sync Plugins", "faserf-app://integrations")],
		shareTargetMimeTypes: []
	},
	{
		id: "updates",
		virtualPackage: "de.faserf.virtual.updates",
		title: "Updates",
		shortTitle: "Updates",
		subtitle: "App updates, release notes & channel manager",
		category: "CORE",
		iconKey: "updates",
		accentColorHex: "#16A34A",
		backgroundColorHex: "#06190D",
		pwaSubdomainSlug: "updates",
		webRoute: "settings",
		webTab: "updates",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("updates", "group_vapp_core", "default", !0, !1, !0),
		shortcuts: [Q("updates_check", "Check Updates", "faserf-app://updates")],
		shareTargetMimeTypes: []
	},
	{
		id: "store",
		virtualPackage: "de.faserf.virtual.store",
		title: "Store",
		shortTitle: "Store",
		subtitle: "F-Droid, GitHub Releases, Play Market & WinGet apps",
		category: "CORE",
		iconKey: "store",
		accentColorHex: "#1D4ED8",
		backgroundColorHex: "#081024",
		pwaSubdomainSlug: "store",
		webRoute: "apps",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("store", "group_vapp_core", "default"),
		shortcuts: [Q("store_apps", "Browse Apps", "faserf-app://store")],
		shareTargetMimeTypes: []
	},
	{
		id: "messaging_hub",
		virtualPackage: "de.faserf.virtual.messaginghub",
		title: "Messages",
		shortTitle: "Messages",
		subtitle: "Unified inbox across WhatsApp, Telegram & Signal",
		category: "CORE",
		iconKey: "messaging_hub",
		accentColorHex: "#0284C7",
		backgroundColorHex: "#051520",
		pwaSubdomainSlug: "messages",
		webRoute: "comms",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("messaging_hub", "group_vapp_core", "high", !1, !0, !0),
		shortcuts: [Q("msg_inbox", "Inbox", "faserf-app://messaging-hub")],
		shareTargetMimeTypes: ["text/plain", "image/*"]
	},
	{
		id: "google_home",
		virtualPackage: "de.faserf.virtual.googlehome",
		title: "Google Home",
		shortTitle: "Home",
		subtitle: "Smart home rooms, devices & Gemini assistant",
		category: "CORE",
		iconKey: "google_home",
		accentColorHex: "#0EA5E9",
		backgroundColorHex: "#061621",
		pwaSubdomainSlug: "home",
		webRoute: "smarthome",
		webTab: null,
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("google_home", "group_vapp_core", "default"),
		shortcuts: [Q("gh_rooms", "Rooms", "faserf-app://google-home")],
		shareTargetMimeTypes: []
	},
	{
		id: "virtual_android",
		virtualPackage: "de.faserf.virtual.android",
		title: "Cloud Phone",
		shortTitle: "Cloud Phone",
		subtitle: "Remote cloud Android screen, apps & notifications",
		category: "CORE",
		iconKey: "virtual_android",
		accentColorHex: "#3B82F6",
		backgroundColorHex: "#091326",
		pwaSubdomainSlug: "cloudphone",
		webRoute: "apps",
		webTab: "cloud",
		hasSystemAlias: !0,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Z("virtual_android", "group_vapp_core", "default"),
		shortcuts: [Q("va_screen", "Open Screen", "faserf-app://virtual-android")],
		shareTargetMimeTypes: []
	},
	{
		id: "chats",
		virtualPackage: "de.faserf.virtual.hermes.chats",
		title: "Chats",
		shortTitle: "Chats",
		subtitle: "Main & specialist threads synced with Telegram",
		category: "HERMES_ASSISTANT",
		iconKey: "chats",
		accentColorHex: "#2563EB",
		backgroundColorHex: "#081226",
		pwaSubdomainSlug: "chats",
		webRoute: "hermes",
		webTab: "chats",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("chats", "group_vapp_hermes", "high", !1, !0, !0),
		shortcuts: [Q("chats_new", "New Thread", "faserf-app://chats")],
		shareTargetMimeTypes: ["text/plain"]
	},
	{
		id: "monitor",
		virtualPackage: "de.faserf.virtual.hermes.monitor",
		title: "Monitor",
		shortTitle: "Monitor",
		subtitle: "Live services, stacks, schedules & health",
		category: "HERMES_FLEET",
		iconKey: "monitor",
		accentColorHex: "#0891B2",
		backgroundColorHex: "#06151C",
		pwaSubdomainSlug: "monitor",
		webRoute: "hermes",
		webTab: "monitor",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("monitor", "group_vapp_hermes", "default", !0, !1, !0),
		shortcuts: [Q("monitor_health", "Health", "faserf-app://monitor")],
		shareTargetMimeTypes: []
	},
	{
		id: "automations",
		virtualPackage: "de.faserf.virtual.hermes.automations",
		title: "Routines",
		shortTitle: "Routines",
		subtitle: "Scenes, routines & cross-device schedules",
		category: "HERMES_FLEET",
		iconKey: "automations",
		accentColorHex: "#D97706",
		backgroundColorHex: "#1C1205",
		pwaSubdomainSlug: "routines",
		webRoute: "routines",
		webTab: null,
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("automations", "group_vapp_hermes", "default"),
		shortcuts: [Q("routines_studio", "Routine Studio", "faserf-app://routines")],
		shareTargetMimeTypes: []
	},
	{
		id: "news",
		virtualPackage: "de.faserf.virtual.hermes.news",
		title: "News",
		shortTitle: "News",
		subtitle: "Personalized feed, Reader & daily briefing",
		category: "HERMES_KNOWLEDGE",
		iconKey: "news",
		accentColorHex: "#6366F1",
		backgroundColorHex: "#0E0F24",
		pwaSubdomainSlug: "news",
		webRoute: "hermes",
		webTab: "news",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("news", "group_vapp_hermes", "low"),
		shortcuts: [Q("news_brief", "Daily Briefing", "faserf-app://news")],
		shareTargetMimeTypes: []
	},
	{
		id: "coding_fleet",
		virtualPackage: "de.faserf.virtual.hermes.coding",
		title: "Coding",
		shortTitle: "Coding",
		subtitle: "Remote coding sessions, PRs & checks",
		category: "HERMES_FLEET",
		iconKey: "coding_fleet",
		accentColorHex: "#9333EA",
		backgroundColorHex: "#150924",
		pwaSubdomainSlug: "coding",
		webRoute: "hermes",
		webTab: "coding",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("coding_fleet", "group_vapp_hermes", "default", !0, !1, !0),
		shortcuts: [Q("coding_sessions", "Sessions", "faserf-app://coding_fleet")],
		shareTargetMimeTypes: []
	},
	{
		id: "team_agora",
		virtualPackage: "de.faserf.virtual.hermes.agora",
		title: "Agora",
		shortTitle: "Agora",
		subtitle: "Specialists, Council threads & Kanban tasks",
		category: "HERMES_ASSISTANT",
		iconKey: "team_agora",
		accentColorHex: "#4338CA",
		backgroundColorHex: "#0C0A24",
		pwaSubdomainSlug: "agora",
		webRoute: "hermes",
		webTab: "agora",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("team_agora", "group_vapp_hermes", "default"),
		shortcuts: [Q("agora_board", "Council Board", "faserf-app://team_agora")],
		shareTargetMimeTypes: []
	},
	{
		id: "knowledge_memory",
		virtualPackage: "de.faserf.virtual.hermes.memory",
		title: "Memory",
		shortTitle: "Memory",
		subtitle: "Hybrid RAG search, notes & action receipts",
		category: "HERMES_KNOWLEDGE",
		iconKey: "knowledge_memory",
		accentColorHex: "#0F766E",
		backgroundColorHex: "#051917",
		pwaSubdomainSlug: "memory",
		webRoute: "hermes",
		webTab: "memory",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("knowledge_memory", "group_vapp_hermes", "low"),
		shortcuts: [Q("memory_search", "Search Memory", "faserf-app://knowledge_memory")],
		shareTargetMimeTypes: []
	},
	{
		id: "finance",
		virtualPackage: "de.faserf.virtual.hermes.finance",
		title: "Finance",
		shortTitle: "Finance",
		subtitle: "Portfolio X-Ray, cashflow & savings analytics",
		category: "HERMES_LIFESTYLE",
		iconKey: "finance",
		accentColorHex: "#15803D",
		backgroundColorHex: "#061A0D",
		pwaSubdomainSlug: "finance",
		webRoute: "hermes",
		webTab: "finance",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("finance", "group_vapp_hermes", "default"),
		shortcuts: [Q("finance_overview", "Overview", "faserf-app://finance")],
		shareTargetMimeTypes: []
	},
	{
		id: "gameseerr",
		virtualPackage: "de.faserf.virtual.hermes.gameseerr",
		title: "GameSeerr",
		shortTitle: "GameSeerr",
		subtitle: "Discover PC/Switch games & 1-tap requests",
		category: "HERMES_LIFESTYLE",
		iconKey: "gameseerr",
		accentColorHex: "#DB2777",
		backgroundColorHex: "#1D0712",
		pwaSubdomainSlug: "gameseerr",
		webRoute: "hermes",
		webTab: "gameseerr",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("gameseerr", "group_vapp_hermes", "default"),
		shortcuts: [Q("gameseerr_discover", "Discover", "faserf-app://gameseerr")],
		shareTargetMimeTypes: []
	},
	{
		id: "shop_studio",
		virtualPackage: "de.faserf.virtual.hermes.shop",
		title: "Shop Studio",
		shortTitle: "Shop",
		subtitle: "Digital product drafts & publish queue",
		category: "HERMES_LIFESTYLE",
		iconKey: "shop_studio",
		accentColorHex: "#EA580C",
		backgroundColorHex: "#1D0D05",
		pwaSubdomainSlug: "shop",
		webRoute: "hermes",
		webTab: "shop",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !1,
		notificationChannel: Z("shop_studio", "group_vapp_hermes", "default"),
		shortcuts: [Q("shop_queue", "Publish Queue", "faserf-app://shop_studio")],
		shareTargetMimeTypes: []
	},
	{
		id: "omnidesk",
		virtualPackage: "de.faserf.virtual.hermes.omnidesk",
		title: "OmniDesk",
		shortTitle: "OmniDesk",
		subtitle: "8000 Hz keyboard, Desk Glow & Ambilight",
		category: "HERMES_FLEET",
		iconKey: "omnidesk",
		accentColorHex: "#06B6D4",
		backgroundColorHex: "#05191F",
		pwaSubdomainSlug: "omnidesk",
		webRoute: "hermes",
		webTab: "omnidesk",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("omnidesk", "group_vapp_hermes", "low", !1, !1, !1),
		shortcuts: [Q("omnidesk_glow", "Desk Glow", "faserf-app://omnidesk")],
		shareTargetMimeTypes: []
	},
	{
		id: "pwa_host",
		virtualPackage: "de.faserf.virtual.hermes.pwa",
		title: "Web Apps",
		shortTitle: "Web Apps",
		subtitle: "Self-hosted web panels & pinned shortcuts",
		category: "HERMES_WEB",
		iconKey: "pwa_host",
		accentColorHex: "#475569",
		backgroundColorHex: "#0B1018",
		pwaSubdomainSlug: "webapps",
		webRoute: "apps",
		webTab: "pwa",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("pwa_host", "group_vapp_hermes", "low"),
		shortcuts: [Q("pwa_manager", "Manage Web Apps", "faserf-app://pwa_host")],
		shareTargetMimeTypes: []
	}
], fv = [
	{
		id: "nexscore",
		virtualPackage: "de.faserf.virtual.nexscore",
		title: "NexScore",
		shortTitle: "NexScore",
		subtitle: "Live scoreboards, game rooms & digital decks",
		category: "PLUGIN",
		iconKey: "nexscore",
		accentColorHex: "#4F46E5",
		backgroundColorHex: "#0C0A24",
		pwaSubdomainSlug: "nexscore",
		webRoute: "nexscore",
		webTab: null,
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !0,
		supportsOffline: !0,
		notificationChannel: Z("nexscore", "group_vapp_hermes", "default"),
		shortcuts: [Q("nexscore_open", "Scoreboard", "faserf-app://nexscore")],
		shareTargetMimeTypes: []
	},
	{
		id: "switchcraft",
		virtualPackage: "de.faserf.virtual.switchcraft",
		title: "SwitchCraft",
		shortTitle: "SwitchCraft",
		subtitle: "Silent installer packaging, WinGet & Intune tools",
		category: "PLUGIN",
		iconKey: "switchcraft",
		accentColorHex: "#0EA5E9",
		backgroundColorHex: "#061621",
		pwaSubdomainSlug: "switchcraft",
		webRoute: "switchcraft",
		webTab: null,
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Z("switchcraft", "group_vapp_hermes", "default"),
		shortcuts: [Q("switchcraft_open", "Open SwitchCraft", "faserf-app://switchcraft")],
		shareTargetMimeTypes: []
	},
	{
		id: "morphe",
		virtualPackage: "de.faserf.virtual.morphe",
		title: "Morphe",
		shortTitle: "Morphe",
		subtitle: "Managed APK patching, updates & fleet sync",
		category: "PLUGIN",
		iconKey: "morphe",
		accentColorHex: "#A855F7",
		backgroundColorHex: "#140A24",
		pwaSubdomainSlug: "morphe",
		webRoute: "plugins",
		webTab: "morphe",
		hasSystemAlias: !1,
		supportsPhone: !0,
		supportsTv: !1,
		supportsOffline: !1,
		notificationChannel: Z("morphe", "group_vapp_hermes", "default"),
		shortcuts: [Q("morphe_open", "Patch Manager", "faserf-app://integrations")],
		shareTargetMimeTypes: []
	}
];
[...dv, ...fv];
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/resilience.js
var pv = class {
	constructor(e, t) {
		this.queue = new ov({ appId: `ha-${e}` }), this.perfEngine = new uv({ storageKey: `faserf_ha_perf:${e}` }), this.supervisor = new lv({ onStatusChange: (e) => t?.(this.buildState(e)) });
	}
	buildState(e) {
		return {
			status: e.status,
			queuedCount: this.queue.count(),
			secondsToRetry: e.secondsToRetry,
			isRetrying: e.isRetrying,
			lowPerf: this.perfEngine.isActive()
		};
	}
	getState() {
		return this.buildState(this.supervisor.getSnapshot());
	}
	start(e) {
		this.perfEngine.start(), e && (this.unsubscribe = this.supervisor.subscribe((t) => e(this.buildState(t)))), this.supervisor.start();
	}
	stop() {
		this.unsubscribe?.(), this.unsubscribe = void 0, this.supervisor.stop(), this.perfEngine.stop();
	}
}, mv = s`
  .ha-offline-banner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 8px 14px;
    margin-bottom: 12px;
    border-radius: 12px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #fef3c7;
    background: rgba(245, 158, 11, 0.16);
    border: 1px solid rgba(245, 158, 11, 0.35);
  }

  .ha-offline-banner.offline {
    color: #ffe4e6;
    background: rgba(244, 63, 94, 0.16);
    border-color: rgba(244, 63, 94, 0.38);
  }

  .ha-offline-badge {
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 0.72rem;
    background: rgba(255, 255, 255, 0.12);
    font-family: var(--faserf-font-mono, monospace);
  }
`, hv = s`
  :host {
    color-scheme: light dark;
    --ha-ui-spring: var(--faserf-ease-emphasized, cubic-bezier(0.22, 1, 0.36, 1));
    --ha-ui-spring-fast: var(--faserf-duration-fast, 160ms) var(--ha-ui-spring);
    --ha-ui-spring-slow: var(--faserf-duration-slow, 360ms) var(--ha-ui-spring);

    --ha-ui-glass-bg: var(--faserf-glass-bg, color-mix(in oklch, var(--ha-card-background, var(--card-background-color, Canvas)) 78%, transparent));
    --ha-ui-glass-elevated: var(--faserf-glass-elevated, color-mix(in oklch, var(--ha-card-background, var(--card-background-color, Canvas)) 90%, transparent));
    --ha-ui-glass-border: var(--faserf-glass-border, var(--ha-card-border-color, color-mix(in oklch, var(--primary-text-color, CanvasText) 12%, transparent)));
    --ha-ui-glass-highlight: inset 0 1px 0 var(--faserf-glass-highlight, color-mix(in oklch, var(--primary-text-color, CanvasText) 8%, transparent));
    --ha-ui-glass-blur: var(--faserf-glass-blur, blur(26px) saturate(170%));
    --ha-ui-shadow-soft: var(--faserf-shadow-2, 0 6px 20px oklch(0 0 0 / 0.14));
    --ha-ui-shadow-float: var(--faserf-shadow-3, 0 14px 36px oklch(0 0 0 / 0.24));
    --ha-ui-spatial-perspective: var(--faserf-spatial-perspective, 1200px);
    --ha-ui-spatial-rim-top: var(--faserf-spatial-rim-top, oklch(1 0 0 / 0.14));
    --ha-ui-shadow-spatial-card: var(--faserf-shadow-spatial-card, 0 2px 6px oklch(0 0 0 / 0.2), 0 14px 34px oklch(0 0 0 / 0.34), inset 0 1px 0 oklch(1 0 0 / 0.14));
    --ha-ui-shadow-spatial-hero: var(--faserf-shadow-spatial-hero, 0 4px 12px oklch(0 0 0 / 0.28), 0 24px 60px oklch(0 0 0 / 0.46), inset 0 1px 0 oklch(1 0 0 / 0.14));
    --ha-ui-focus-ring: 0 0 0 2px var(--faserf-focus-ring, Highlight);
    --ha-list-padding: 8px 0;
    --ha-list-gap: 4px;
    --ha-ui-hairline: var(--faserf-border, color-mix(in oklch, var(--primary-text-color, CanvasText) 10%, transparent));
    --ha-ui-hairline-strong: var(--faserf-border-strong, color-mix(in oklch, var(--primary-text-color, CanvasText) 22%, transparent));
    --ha-ui-sheet-bg: var(--faserf-glass-elevated, var(--ha-card-background, var(--card-background-color, Canvas)));
    --ha-ui-gain: var(--faserf-ok, oklch(0.72 0.16 150));
    --ha-ui-gain-bg: var(--faserf-ok-soft, oklch(0.72 0.16 150 / 0.16));
    --ha-ui-loss: var(--faserf-err, oklch(0.68 0.19 25));
    --ha-ui-loss-bg: var(--faserf-err-soft, oklch(0.68 0.19 25 / 0.16));
  }

  /* Allow HA --primary-color to override accent ONLY when data-faserf-eco is absent */
  :host(:not([data-faserf-eco])) {
    --faserf-accent: var(--primary-color, oklch(0.60 0.15 240));
  }

  .privacy-val,
  .faserf-privacy-val {
    transition: filter var(--faserf-duration-fast, 160ms) ease;
  }

  :host([data-faserf-privacy="hidden"]) .privacy-val,
  :host([data-faserf-privacy="hidden"]) .faserf-privacy-val {
    filter: blur(8px);
    user-select: none;
    pointer-events: none;
  }

  .faserf-num,
  .num {
    font-variant-numeric: tabular-nums;
    font-feature-settings: "tnum" 1, "lnum" 1;
  }

  :host([data-faserf-theme="light"]),
  :host([data-faserf-theme="light"]) {
    color-scheme: light;
    --primary-background-color: var(--faserf-bg, oklch(0.985 0 0));
    --ha-panel-background: var(--faserf-bg, oklch(0.985 0 0));
    --card-background-color: var(--faserf-surface, oklch(1 0 0));
    --ha-card-background: var(--faserf-surface, oklch(1 0 0));
    --primary-text-color: var(--faserf-text, oklch(0.141 0.005 286));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.442 0.015 286));
    --divider-color: var(--faserf-border, oklch(0.141 0.005 286 / 0.08));
  }

  :host([data-faserf-theme="dark"]),
  :host([data-faserf-theme="dark"]) {
    color-scheme: dark;
    --primary-background-color: var(--faserf-bg, oklch(0.141 0.005 286));
    --ha-panel-background: var(--faserf-bg, oklch(0.141 0.005 286));
    --card-background-color: var(--faserf-surface, oklch(0.178 0.006 286));
    --ha-card-background: var(--faserf-surface, oklch(0.178 0.006 286));
    --primary-text-color: var(--faserf-text, oklch(0.985 0 0));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.712 0.012 286));
    --divider-color: var(--faserf-border, oklch(1 0 0 / 0.08));
  }

  :host([data-faserf-theme="dark"][data-faserf-oled]),
  :host([data-faserf-theme="oled"]) {
    color-scheme: dark;
    --primary-background-color: var(--faserf-bg, oklch(0 0 0));
    --ha-panel-background: var(--faserf-bg, oklch(0 0 0));
    --card-background-color: var(--faserf-surface, oklch(0.115 0.008 265));
    --ha-card-background: var(--faserf-surface, oklch(0.115 0.008 265));
    --primary-text-color: var(--faserf-text, oklch(0.975 0.005 250));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.73 0.020 255));
    --divider-color: var(--faserf-border, oklch(1 0 0 / 0.13));
  }

  .gpu-layer {
    transform: translate3d(0, 0, 0);
    backface-visibility: hidden;
    contain: layout style;
  }

  .ha-ui-spring {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    transition:
      transform var(--ha-ui-spring-slow),
      opacity var(--faserf-duration-base, 240ms) var(--ha-ui-spring),
      border-color var(--faserf-duration-fast, 160ms) ease,
      background-color var(--faserf-duration-fast, 160ms) ease,
      box-shadow var(--faserf-duration-fast, 160ms) ease;
  }

  :where(a, button, input, select, textarea, [tabindex]):focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
  }

  @keyframes ha-tab-enter {
    from { opacity: 0; transform: translate3d(0, 8px, 0); }
    to { opacity: 1; transform: translate3d(0, 0, 0); }
  }

  .ha-tab-enter {
    animation: ha-tab-enter var(--faserf-duration-base, 240ms) var(--ha-ui-spring) both;
  }

  @keyframes ha-modal-in {
    from { opacity: 0; transform: translate3d(0, 12px, 0) scale(0.985); }
    to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
  }

  @keyframes ha-nl-spin {
    0% { transform: rotate(0deg); }
    50% { transform: rotate(270deg); }
    100% { transform: rotate(360deg); }
  }

  @keyframes ha-nl-pulse {
    0%, 100% { opacity: 0.35; transform: scale(0.95); }
    50% { opacity: 1; transform: scale(1.08); }
  }

  .ha-nl-spinner {
    display: inline-block;
    width: 24px;
    height: 24px;
    border-radius: var(--faserf-radius-full, 9999px);
    border: 2.5px solid var(--faserf-accent, currentColor);
    border-top-color: transparent;
    animation: ha-nl-spin 1.4s cubic-bezier(0.8, 0, 0.2, 1) infinite;
    will-change: transform;
  }

  .ha-nl-dots {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .ha-nl-dot {
    width: 7px;
    height: 7px;
    border-radius: var(--faserf-radius-full, 9999px);
    background: var(--faserf-accent, currentColor);
    animation: ha-nl-pulse 1.8s cubic-bezier(0.25, 0.8, 0.25, 1) infinite;
  }

  :host(.faserf-low-perf) *,
  :host(.low-perf) * {
    animation: none !important;
    transition: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-ui-spring,
    .ha-tab-enter,
    .ha-skeleton,
    .ha-ui-skeleton,
    .ha-ui-skeleton::after,
    .ha-nl-spinner,
    .ha-nl-dot {
      animation: none !important;
      transition: none !important;
    }
  }
`;
s`
  .ha-bento-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin-bottom: 14px;
  }

  @media (min-width: 720px) {
    .ha-bento-grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
    }
  }

  .ha-bento-card {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 14px;
    border-radius: 16px;
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-hairline, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight), 0 4px 16px rgba(0, 0, 0, 0.06);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
    min-width: 0;
    transition: transform var(--ha-ui-spring-fast), border-color 160ms ease;
  }

  .ha-bento-card.clickable {
    cursor: pointer;
    text-align: left;
    font: inherit;
    color: inherit;
    width: 100%;
  }

  .ha-bento-card.clickable:hover {
    border-color: color-mix(in srgb, var(--accent) 42%, var(--ha-ui-glass-border));
    transform: translate3d(0, -1px, 0);
  }

  .ha-bento-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }

  .ha-bento-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.045em;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-bento-val {
    font-size: clamp(1.12rem, 2.2vw, 1.38rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    font-variant-numeric: tabular-nums;
    line-height: 1.15;
  }

  .ha-bento-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: auto;
    padding-top: 2px;
  }

  .ha-bento-sub {
    font-size: 0.75rem;
    color: var(--muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ha-sparkline {
    width: 64px;
    height: 22px;
    flex-shrink: 0;
    overflow: visible;
  }

  .ha-sts-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 16px;
    border-radius: 16px;
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-hairline, var(--ha-ui-glass-border));
    box-shadow: var(--ha-ui-glass-highlight);
    backdrop-filter: var(--ha-ui-glass-blur);
    -webkit-backdrop-filter: var(--ha-ui-glass-blur);
  }

  .ha-sts-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }

  .ha-sts-val {
    font-size: 1.65rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    font-variant-numeric: tabular-nums;
  }

  .ha-sts-track {
    position: relative;
    height: 10px;
    border-radius: 999px;
    background: var(--surface-2);
    overflow: hidden;
  }

  .ha-sts-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--ha-ui-gain, var(--pos));
    transition: width 360ms var(--ha-ui-spring);
  }

  .ha-sts-fill.warn {
    background: var(--warn);
  }

  .ha-sts-fill.neg {
    background: var(--ha-ui-loss, var(--neg));
  }

  .ha-sts-meta {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.78rem;
    color: var(--muted);
    flex-wrap: wrap;
  }

  .ha-group-header {
    position: sticky;
    top: 56px;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 7px 10px;
    margin: 8px 0 2px;
    border-radius: 10px;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    color: var(--muted);
    background: color-mix(in srgb, var(--surface) 88%, transparent);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--ha-ui-hairline, transparent);
  }

  .ha-fab {
    position: fixed;
    right: 18px;
    bottom: calc(84px + env(safe-area-inset-bottom, 0px));
    z-index: 36;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    height: 52px;
    min-width: 52px;
    padding: 0 18px;
    border: none;
    border-radius: 999px;
    background: var(--accent);
    color: var(--accent-fg, oklch(0.99 0 0));
    font: inherit;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: var(--faserf-fab-shadow, 0 10px 28px color-mix(in oklch, var(--accent) 38%, transparent));
    touch-action: manipulation;
    transition: transform 140ms var(--ha-ui-spring), filter 140ms ease;
  }

  .ha-fab:hover {
    filter: brightness(1.06);
    transform: translate3d(0, -2px, 0);
  }

  .ha-fab:active {
    transform: scale(0.95);
  }

  @media (min-width: 960px) {
    .ha-fab {
      right: 28px;
      bottom: 28px;
    }
  }

  .ha-sync-bar {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--ha-ui-hairline, var(--border));
    background: var(--surface-2);
    font-size: 0.75rem;
    color: var(--muted);
  }

  .ha-sync-bar button {
    border: none;
    background: transparent;
    color: var(--accent);
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    padding: 0 2px;
  }

  .ha-seg-group {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 3px;
    border-radius: 11px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .ha-seg-group::-webkit-scrollbar {
    display: none;
  }

  .ha-seg-btn {
    border: none;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.76rem;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 8px;
    cursor: pointer;
    white-space: nowrap;
    transition: background 150ms ease, color 150ms ease;
  }

  .ha-seg-btn:hover:not(:disabled) {
    color: var(--primary-text-color);
  }

  .ha-seg-btn.active {
    background: var(--surface);
    color: var(--primary-text-color);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
  }

  .ha-seg-btn:disabled {
    opacity: 0.38;
    cursor: not-allowed;
  }

  ${s`
  .ha-status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface-2);
    color: var(--muted);
    font: inherit;
    font-size: 0.74rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    max-width: 100%;
    transition: border-color 140ms ease, background 140ms ease;
  }

  .ha-status-pill:hover {
    border-color: var(--accent);
  }

  .ha-status-pill .ha-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
    background: var(--muted);
  }

  .ha-status-pill.ok {
    color: var(--pos);
    border-color: color-mix(in srgb, var(--pos) 30%, transparent);
    background: color-mix(in srgb, var(--pos) 10%, transparent);
  }
  .ha-status-pill.ok .ha-status-dot { background: var(--pos); }

  .ha-status-pill.warn {
    color: var(--warn);
    border-color: color-mix(in srgb, var(--warn) 35%, transparent);
    background: color-mix(in srgb, var(--warn) 10%, transparent);
  }
  .ha-status-pill.warn .ha-status-dot { background: var(--warn); }

  .ha-status-pill.err {
    color: var(--neg);
    border-color: color-mix(in srgb, var(--neg) 35%, transparent);
    background: color-mix(in srgb, var(--neg) 10%, transparent);
  }
  .ha-status-pill.err .ha-status-dot { background: var(--neg); }

  .ha-status-pill.info {
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 32%, transparent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }
  .ha-status-pill.info .ha-status-dot { background: var(--accent); }

  .ha-greeting-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
    padding: 2px 2px 0;
  }

  .ha-greeting-title {
    margin: 0;
    font-size: 1.32rem;
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.2;
  }

  .ha-greeting-sub {
    margin: 3px 0 0;
    font-size: 0.84rem;
    color: var(--muted);
  }

  .ha-briefing-strip {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  @media (min-width: 640px) {
    .ha-briefing-strip {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
  }

  .ha-briefing-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 11px 12px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    font-size: 0.82rem;
    line-height: 1.38;
    text-align: left;
    color: inherit;
    font-family: inherit;
    width: 100%;
  }

  .ha-briefing-item.clickable {
    cursor: pointer;
    transition: border-color 140ms ease, transform 120ms ease;
  }

  .ha-briefing-item.clickable:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
  }

  .ha-briefing-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
    background: var(--accent);
  }
  .ha-briefing-dot.pos { background: var(--pos); }
  .ha-briefing-dot.warn { background: var(--warn); }
  .ha-briefing-dot.neg { background: var(--neg); }

  .ha-brand-badge {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    border: 1px solid rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .ha-disclosure {
    margin-top: 10px;
    border-top: 1px solid var(--border);
    padding-top: 8px;
  }

  .ha-disclosure > summary {
    cursor: pointer;
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 6px 4px;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--muted);
    user-select: none;
  }

  .ha-disclosure > summary::-webkit-details-marker {
    display: none;
  }

  .ha-disclosure > summary::after {
    content: "▾";
    font-size: 0.82rem;
    transition: transform 160ms ease;
  }

  .ha-disclosure[open] > summary::after {
    transform: rotate(180deg);
  }
`}
`, s`
  dialog.ha-sheet-dialog {
    position: fixed;
    inset: auto 0 0 0;
    margin: 0 auto;
    width: 100%;
    max-width: 600px;
    max-height: min(88dvh, 820px);
    display: flex;
    flex-direction: column;
    border-radius: 22px 22px 0 0;
    background: var(--ha-ui-sheet-bg, var(--surface));
    color: var(--primary-text-color, var(--faserf-text));
    border: 1px solid var(--ha-ui-glass-border);
    border-bottom: none;
    box-shadow: var(--faserf-sheet-shadow, var(--faserf-shadow-4));
    padding: 8px 18px calc(18px + env(safe-area-inset-bottom, 0px));
    overflow: hidden;
    opacity: 1;
    transform: translate3d(0, 0, 0);
    transition:
      opacity 220ms var(--ha-ui-spring),
      transform 260ms var(--ha-ui-spring),
      overlay 220ms allow-discrete,
      display 220ms allow-discrete;
  }

  dialog.ha-sheet-dialog::backdrop {
    background: var(--faserf-overlay, rgba(0, 0, 0, 0.56));
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    opacity: 1;
    transition:
      opacity 200ms ease,
      overlay 200ms allow-discrete,
      display 200ms allow-discrete;
  }

  @starting-style {
    dialog.ha-sheet-dialog[open] {
      opacity: 0;
      transform: translate3d(0, 28px, 0);
    }
    dialog.ha-sheet-dialog[open]::backdrop {
      opacity: 0;
    }
  }

  @media (min-width: 720px) {
    dialog.ha-sheet-dialog {
      inset: 0;
      margin: auto;
      width: min(620px, calc(100vw - 40px));
      max-height: min(86dvh, 780px);
      border-radius: 20px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
      padding: 18px 22px 22px;
    }

    @starting-style {
      dialog.ha-sheet-dialog[open] {
        opacity: 0;
        transform: translate3d(0, 12px, 0) scale(0.97);
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog.ha-sheet-dialog,
    dialog.ha-sheet-dialog::backdrop {
      transition: none;
      transform: none;
    }
    dialog.ha-sheet-dialog::backdrop {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }

  .ha-sheet-handle {
    width: 40px;
    height: 4px;
    border-radius: 999px;
    background: var(--ha-ui-hairline-strong, var(--border));
    margin: 2px auto 12px;
    flex-shrink: 0;
  }

  @media (min-width: 720px) {
    .ha-sheet-handle {
      display: none;
    }
  }

  .ha-sheet-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
    flex-shrink: 0;
  }

  .ha-sheet-title {
    margin: 0;
    font-size: 1.08rem;
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  .ha-sheet-subtitle {
    margin: 2px 0 0;
    font-size: 0.8rem;
    color: var(--muted);
  }

  .ha-sheet-body {
    flex: 1 1 auto;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    padding-inline-end: 2px;
  }

  .ha-sheet-footer {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding-top: 14px;
    margin-top: 12px;
    border-top: 1px solid var(--ha-ui-hairline, var(--border));
    flex-shrink: 0;
  }
`, s`
  dialog.ha-cmd-dialog {
    position: fixed;
    inset: min(12dvh, 92px) 16px auto 16px;
    margin: 0 auto;
    padding: 0;
    width: min(580px, calc(100vw - 32px));
    max-height: min(72dvh, 520px);
    display: flex;
    flex-direction: column;
    border-radius: 18px;
    background: var(--ha-ui-sheet-bg, var(--surface));
    color: var(--primary-text-color, var(--faserf-text));
    border: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-shadow-float, var(--faserf-shadow-4));
    overflow: hidden;
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
    transition:
      opacity 180ms var(--ha-ui-spring),
      transform 220ms var(--ha-ui-spring),
      overlay 180ms allow-discrete,
      display 180ms allow-discrete;
  }

  dialog.ha-cmd-dialog::backdrop {
    background: var(--faserf-overlay, rgba(0, 0, 0, 0.56));
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    opacity: 1;
    transition:
      opacity 180ms ease,
      overlay 180ms allow-discrete,
      display 180ms allow-discrete;
  }

  @starting-style {
    dialog.ha-cmd-dialog[open] {
      opacity: 0;
      transform: translate3d(0, 10px, 0) scale(0.97);
    }
    dialog.ha-cmd-dialog[open]::backdrop {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    dialog.ha-cmd-dialog,
    dialog.ha-cmd-dialog::backdrop {
      transition: none;
      transform: none;
    }
    dialog.ha-cmd-dialog::backdrop {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }

  .ha-cmd-input-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--ha-ui-hairline, var(--border));
  }

  .ha-cmd-input {
    flex: 1;
    border: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.96rem;
    padding: 4px 0;
  }

  .ha-cmd-input:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
    border-radius: 6px;
  }

  .ha-cmd-kbd {
    font-size: 0.68rem;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 6px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-hairline, var(--border));
    color: var(--muted);
  }

  .ha-cmd-list {
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .ha-cmd-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
    min-height: var(--faserf-tap-min, 44px);
    text-align: start;
    border: none;
    border-radius: 10px;
    padding: 10px 12px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }

  .ha-cmd-item:hover,
  .ha-cmd-item.active,
  .ha-cmd-item[aria-selected="true"] {
    background: color-mix(in srgb, var(--accent) 14%, var(--surface-2));
  }

  .ha-cmd-item:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: -2px;
  }

  .ha-cmd-item-title {
    font-size: 0.88rem;
    font-weight: 600;
  }

  .ha-cmd-item-sub {
    font-size: 0.76rem;
    color: var(--muted);
  }

  .ha-cmd-empty {
    padding: 22px 16px;
    text-align: center;
    font-size: 0.84rem;
    color: var(--muted);
  }
`;
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-base-helpers.js
function gv() {
	return {
		entities: [],
		devices: {},
		query: "",
		platformFilter: "all",
		expandedEntityIds: {}
	};
}
function _v() {
	return {
		subTab: "overview",
		readmeSectionId: "overview"
	};
}
function ey() {
	return {
		status: "online",
		queuedCount: 0,
		secondsToRetry: 15,
		isRetrying: !1,
		lowPerf: !1
	};
}
function ty(e) {
	let t = e;
	return (t?.locale?.language ?? t?.language ?? "").toLowerCase().startsWith("de");
}
function ny(e, t, n, r, i, a) {
	let o = t?.path || (typeof window < "u" ? window.location.pathname : ""), s = typeof window < "u" ? window.location.search : "", c = typeof window < "u" ? window.location.hash : "", l = cs(e.panelConfig, s, o, c), u = !!l.entryId || /[?&](tab|view|config_entry|step)=/i.test(s) || /(config_entry=|tab=|settings|about)/i.test(c) || /\/(settings|config|about)\/?$/i.test(o);
	if (!a && !u) return {
		shouldApply: !1,
		tab: "",
		sysTab: "config",
		shouldLoadConfig: !1
	};
	let d = /[?&]tab=([a-z0-9_-]+)/i.exec(s)?.[1]?.toLowerCase(), f = n.map((e) => e.id.toLowerCase()), p = d && f.includes(d) ? d : l.tab, ee = l.aboutSubTab || l.readmeSectionId ? {
		...l.aboutSubTab ? { subTab: l.aboutSubTab } : {},
		...l.readmeSectionId ? { readmeSectionId: l.readmeSectionId } : {}
	} : void 0, m = !(a || !r || p !== "system" || l.sysTab !== "config" || i.loading || i.entries && (!l.entryId || i.selectedEntryId === l.entryId));
	return {
		shouldApply: !0,
		tab: p,
		sysTab: l.sysTab,
		preferredEntryId: l.entryId,
		aboutPatch: ee,
		shouldLoadConfig: m
	};
}
function ry(e, t, n, r, i) {
	return {
		tab: e,
		sysTab: t,
		entryId: e === "system" && t === "config" ? n ?? r : void 0,
		aboutSubTab: i.subTab,
		readmeSectionId: i.readmeSectionId
	};
}
function iy(e, t, n) {
	if (t.type === "form" || t.type === "menu") {
		let n = [...e.stepHistory ?? [], t.step_id || t.type], r = t.type === "form" ? t1(t) : e.initialValues;
		return {
			...e,
			saving: !1,
			flow: t,
			stepHistory: n,
			values: t.type === "form" ? { ...r } : e.values,
			initialValues: r,
			dirty: !1
		};
	}
	return {
		...e,
		saving: !1,
		flow: t,
		dirty: !1,
		savedMsg: n ? "Einstellungen gespeichert." : "Settings saved."
	};
}
function ay(e, t, n, r, i) {
	let a = e.panelConfig, o = a?.overviewMode !== "disabled", s = t.length === 0 && a?.customSubpage?.enabled !== !1, c = [], l = {
		id: "overview",
		label: i ? "Übersicht" : "Overview",
		badge: r || void 0,
		icon: er`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
	}, u = {
		id: "custom",
		label: a?.customSubpage?.label || "Details",
		icon: er`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.2 2.1 6.8L12 16l-6.6 4 2.1-6.8L2 9h7z"/></svg>`
	};
	o && c.push(l);
	for (let e of t) c.push({
		id: e.id,
		label: e.label,
		icon: e.icon,
		badge: e.badge
	});
	return s && c.push(u), {
		tabs: c,
		overviewEnabled: o,
		customEnabled: s,
		defaultTab: o ? "overview" : t[0]?.id ?? "custom",
		activeDomainTab: t.find((e) => e.id === n),
		activePrimary: n === "system" ? "" : n
	};
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-base-views.js
async function oy(e, t, n) {
	try {
		return {
			...n,
			...await tv(e, t)
		};
	} catch (e) {
		return {
			...n,
			loading: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function sy(e, t, n, r) {
	try {
		return {
			...n,
			...await c1(e, t, r, {
				entries: n.entries,
				liveTranslations: n.liveTranslations
			})
		};
	} catch (e) {
		return {
			...n,
			loading: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function cy(e, t, n, r) {
	let i = t.flow?.flow_id;
	if (!i) return t;
	try {
		return iy(t, await l1(e, i, r ?? t.values, r ? void 0 : t.flow?.data_schema), n);
	} catch (e) {
		return {
			...t,
			saving: !1,
			error: e instanceof Error ? e.message : String(e)
		};
	}
}
async function ly(e, t, n) {
	try {
		return {
			...t,
			issues: await sc(e, !1, n),
			issuesLoading: !1
		};
	} catch (e) {
		return {
			...t,
			issuesLoading: !1,
			issuesError: e instanceof Error ? e.message : String(e)
		};
	}
}
function uy(e) {
	let { meta: t, cfg: n, about: r, isGerman: i, sysTab: a } = e;
	return A`
    <div class="ha-subtabs">
      <button
        class="ha-subtab ${a === "config" ? "active" : ""}"
        @click=${() => e.onOpenSystem("config")}
      >
        ${i ? "Einstellungen" : "Settings"}
      </button>
      <button
        class="ha-subtab ${a === "about" ? "active" : ""}"
        @click=${() => e.onOpenSystem("about")}
      >
        ${i ? "Über & README" : "About & README"}
      </button>
    </div>
    ${a === "config" ? i0(t.domain, n, (t, r) => {
		let i = {
			...n.values,
			[t]: r
		};
		e.onCfgChange({
			...n,
			values: i,
			dirty: e1(n.initialValues, i)
		});
	}, () => e.onSaveConfig(), (t) => e.onLoadConfig(t), e.hostEl, {
		meta: t,
		hass: e.hass,
		locale: i ? "de" : "en",
		standalone: e.standalone,
		onToggleInfo: (t) => {
			e.onCfgChange({
				...n,
				openInfoKeys: {
					...n.openInfoKeys,
					[t]: !n.openInfoKeys?.[t]
				}
			});
		},
		onToggleSecret: (t) => {
			e.onCfgChange({
				...n,
				revealedSecrets: {
					...n.revealedSecrets,
					[t]: !n.revealedSecrets?.[t]
				}
			});
		},
		onSelectMenu: (t) => e.onSaveConfig({ next_step_id: t }),
		onBackStep: () => e.onBackConfigStep(),
		onOpenReadme: (t) => {
			e.onAboutPatch({
				subTab: "readme",
				readmeSectionId: t
			}), e.onOpenSystem("about");
		},
		onReloadEntry: (t) => e.onReloadEntry(t),
		onNavigateHa: (e) => rs(e),
		onCopyDeepLink: (t) => e.onCopyText(t)
	}) : cc(t, r, (t) => {
		e.onAboutPatch(t), t.subTab === "issues" && !r.issues && !r.issuesLoading && e.onLoadIssues();
	}, () => e.onLoadIssues(), {
		locale: i ? "de" : "en",
		standalone: e.standalone,
		onNavigateHa: (e) => rs(e),
		onCopyText: (t) => e.onCopyText(t),
		onOpenSettings: () => e.onOpenSystem("config")
	})}
  `;
}
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/panel-base.js
var dy, fy = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, $ = class extends N {
	constructor() {
		super(...arguments), this.narrow = !1, this.standalone = !1, this._tab = "overview", this._sysTab = "config", this._toast = "", this._overview = gv(), this._about = _v(), this._cfg = { values: {} }, this._resilienceState = ey(), this._onLocationChanged = () => {
			this._applyRouteFromLocation(!1);
		};
	}
	renderHomeSection() {
		return j;
	}
	renderCustomSection() {
		return j;
	}
	getDomainTabs() {
		return [];
	}
	get topBarActions() {
		return j;
	}
	get isGerman() {
		return ty(this.hass);
	}
	getOverviewSlots() {}
	get panelIcon() {
		return er`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6M12 9v6"/></svg>`;
	}
	_applyRouteFromLocation(e = !1) {
		let t = ny(this.repoMeta, this.route, this.getDomainTabs(), !!this.hass, this._cfg, e);
		t.shouldApply && (this._tab = t.tab, this._sysTab = t.sysTab, this._preferredEntryId = t.preferredEntryId, t.aboutPatch && (this._about = {
			...this._about,
			...t.aboutPatch
		}), t.shouldLoadConfig && this._loadConfig(t.preferredEntryId));
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.repoMeta;
		as(this), this._about = {
			...this._about,
			readmeSectionId: e.readmeSections[0]?.id ?? "overview"
		}, this._applyRouteFromLocation(!0), typeof window < "u" && (window.addEventListener("location-changed", this._onLocationChanged), window.addEventListener("popstate", this._onLocationChanged));
		let t = (e) => {
			this._resilienceState = e, this.classList.toggle("faserf-low-perf", e.lowPerf);
		};
		this._resilience = new pv(e.domain ?? "panel", t), this._resilience.start(t);
	}
	disconnectedCallback() {
		typeof window < "u" && (window.removeEventListener("location-changed", this._onLocationChanged), window.removeEventListener("popstate", this._onLocationChanged)), this._resilience?.stop(), this._resilience = void 0, this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), super.disconnectedCallback();
	}
	willUpdate(e) {
		e.has("route") && e.get("route") !== void 0 && this._applyRouteFromLocation(!1), e.has("hass") && this.hass && (this._tab === "system" && this._sysTab === "config" && !this._cfg.entries && !this._cfg.loading && this._loadConfig(this._preferredEntryId), this._overview.entities.length || this._overview.loading || this._overview.error || this._loadOverview());
	}
	showToast(e, t = 2600) {
		this._toast = e, this._toastTimer !== void 0 && window.clearTimeout(this._toastTimer), this._toastTimer = window.setTimeout(() => {
			this._toast = "", this._toastTimer = void 0;
		}, t);
	}
	async copyText(e) {
		try {
			await navigator.clipboard.writeText(e), this.showToast(this.isGerman ? "In Zwischenablage kopiert." : "Copied to clipboard.");
		} catch {
			this.showToast(this.isGerman ? "Kopieren fehlgeschlagen." : "Copy failed.");
		}
	}
	_goBackConfigStep() {
		(this._cfg.stepHistory?.length ?? 0) <= 1 || this._loadConfig(this._cfg.selectedEntryId ?? this._preferredEntryId);
	}
	async _loadOverview() {
		this.hass && (this._overview = {
			...this._overview,
			loading: !0,
			error: ""
		}, this._overview = await oy(this.hass, this.repoMeta.domain, this._overview));
	}
	_syncUrl() {
		us(ry(this._tab, this._sysTab, this._cfg.selectedEntryId, this._preferredEntryId, this._about));
	}
	_openSystem(e = "config", t) {
		this._tab = "system", this._sysTab = e, t && (this._preferredEntryId = t), this._syncUrl(), e === "config" && this.hass && (!this._cfg.entries || t) && !this._cfg.loading && this._loadConfig(t ?? this._preferredEntryId), e === "about" && this._about.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
	}
	async _loadConfig(e) {
		this.hass && (this._cfg = {
			...this._cfg,
			loading: !0,
			error: "",
			savedMsg: ""
		}, this._cfg = await sy(this.hass, this.repoMeta.domain, this._cfg, e), this._tab === "system" && this._sysTab === "config" && this._syncUrl());
	}
	async _saveConfig(e) {
		this.hass && this._cfg.flow?.flow_id && (this._cfg = {
			...this._cfg,
			saving: !0,
			error: "",
			savedMsg: ""
		}, this._cfg = await cy(this.hass, this._cfg, this.isGerman, e));
	}
	async _reloadEntry(e) {
		if (this.hass) {
			this._cfg = {
				...this._cfg,
				reloadingEntry: !0,
				error: ""
			};
			try {
				await d1(this.hass, e), this.showToast("Integration entry reloaded."), await this._loadConfig(e), await this._loadOverview();
			} catch (e) {
				this._cfg = {
					...this._cfg,
					error: e instanceof Error ? e.message : String(e)
				};
			} finally {
				this._cfg = {
					...this._cfg,
					reloadingEntry: !1
				};
			}
		}
	}
	async _loadIssues() {
		this._about = {
			...this._about,
			issuesLoading: !0,
			issuesError: ""
		}, this._about = await ly(this.repoMeta.githubRepo, this._about, this.hass);
	}
	getOverviewCallbacks() {
		return {
			onStateChange: (e) => {
				this._overview = {
					...this._overview,
					...e
				};
			},
			onReload: () => void this._loadOverview(),
			onNotify: (e) => this.showToast(e),
			onOpenSettings: () => this._openSystem("config")
		};
	}
	render() {
		let e = this.repoMeta, { tabs: t, overviewEnabled: n, customEnabled: r, defaultTab: i, activeDomainTab: a, activePrimary: o } = ay(e, this.getDomainTabs(), this._tab, this._overview.entities.length, this.isGerman), s = this.topBarActions;
		return A`
      ${os({
			host: this,
			title: e.name || e.panelConfig?.title || e.domain,
			icon: this.panelIcon,
			standalone: this.standalone,
			actions: s === j ? void 0 : s,
			showBack: !this.standalone && this._tab !== i,
			onBack: () => {
				this._tab = i, this._syncUrl();
			}
		})}
      <div class="ha-content">
        ${this._tab === "overview" && n ? A`${this.renderHomeSection()}${nv(this.hass, e, this._overview, this.getOverviewCallbacks(), this.getOverviewSlots())}` : a ? A`${a.render()}` : this._tab === "custom" && r ? A`${this.renderCustomSection()}` : uy({
			hostEl: this,
			meta: e,
			hass: this.hass,
			isGerman: this.isGerman,
			standalone: this.standalone,
			sysTab: this._sysTab,
			cfg: this._cfg,
			about: this._about,
			onOpenSystem: (e) => this._openSystem(e),
			onCfgChange: (e) => {
				this._cfg = e;
			},
			onSaveConfig: (e) => void this._saveConfig(e),
			onLoadConfig: (e) => void this._loadConfig(e),
			onBackConfigStep: () => this._goBackConfigStep(),
			onReloadEntry: (e) => void this._reloadEntry(e),
			onAboutPatch: (e) => {
				this._about = {
					...this._about,
					...e
				}, this._syncUrl();
			},
			onLoadIssues: () => void this._loadIssues(),
			onCopyText: (e) => void this.copyText(e)
		})}
      </div>
      ${this._toast ? c0(this._toast, "info", void 0, void 0, () => {
			this._toast = "";
		}) : j}
      ${ss(t, o, (e) => {
			this._tab = e, this._syncUrl();
		}, "Navigation", {
			active: this._tab === "system",
			label: this.isGerman ? "Einstellungen & Über" : "Settings & About",
			onClick: () => this._openSystem(this._sysTab)
		})}
    `;
	}
};
dy = $, dy.baseStyles = [
	hv,
	ns,
	_s,
	a0,
	ev,
	gs,
	__,
	mv
], fy([C({ attribute: !1 })], $.prototype, "hass", void 0), fy([C({ attribute: !1 })], $.prototype, "route", void 0), fy([C({ type: Boolean })], $.prototype, "narrow", void 0), fy([C({ type: Boolean })], $.prototype, "standalone", void 0), fy([w()], $.prototype, "_tab", void 0), fy([w()], $.prototype, "_sysTab", void 0), fy([w()], $.prototype, "_preferredEntryId", void 0), fy([w()], $.prototype, "_toast", void 0), fy([w()], $.prototype, "_overview", void 0), fy([w()], $.prototype, "_about", void 0), fy([w()], $.prototype, "_cfg", void 0), fy([w()], $.prototype, "_resilienceState", void 0);
// ../../repo-template/frontend-template/ha-ui/dist/ha-ui/charts.js
var py = s`
  .ha-chart-card {
    padding: var(--faserf-space-md, 1rem);
    border-radius: var(--faserf-radius-lg, 18px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-chart-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .ha-chart-title {
    margin: 0;
    font-size: var(--faserf-text-base, 1rem);
    font-weight: 700;
    color: var(--faserf-text);
  }
`, my, hy = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, gy = class extends N {
	constructor() {
		super(...arguments), this._config = {}, this.eco = "ha";
	}
	setConfig(e) {
		this._config = e ?? {};
	}
	getCardSize() {
		return 3;
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: 3,
			min_columns: 6,
			min_rows: 2
		};
	}
	updated(e) {
		if (super.updated(e), e.has("hass")) {
			let e = et(this), t = _e(e.theme, this.hass, this);
			tt(e.theme, e.oled, {
				root: this,
				eco: this.eco,
				hass: this.hass
			}), this.setAttribute("data-faserf-resolved-theme", t);
		}
	}
	findStateBySuffix(e) {
		let t = this.hass?.states ?? {}, n = Object.keys(t).find((t) => t.startsWith("sensor.") && e.some((e) => t.endsWith(e)));
		return n ? t[n].state : null;
	}
};
my = gy, my.styles = [hv, s`
      :host {
        display: block;
      }
      ha-card {
        display: block;
        padding: var(--faserf-space-md, 1rem);
        background: var(--ha-card-background, var(--faserf-surface));
        border: 1px solid var(--ha-card-border-color, var(--faserf-border));
        border-radius: var(--ha-card-border-radius, var(--faserf-radius-lg, 18px));
        color: var(--primary-text-color, var(--faserf-text));
      }
      .dc-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 12px;
      }
      .dc-title {
        margin: 0;
        font-size: var(--faserf-text-base, 1rem);
        font-weight: 700;
      }
      .dc-link {
        color: var(--faserf-accent-text, var(--primary-color));
        text-decoration: none;
        font-size: var(--faserf-text-xs, 0.78rem);
        font-weight: 600;
        min-height: var(--faserf-tap-min, 44px);
        display: inline-flex;
        align-items: center;
      }
      .dc-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
        gap: 8px;
      }
      .dc-tile {
        background: var(--faserf-surface-2, var(--secondary-background-color));
        border: 1px solid var(--faserf-border, var(--divider-color));
        border-radius: var(--faserf-radius-sm, 10px);
        padding: 10px;
        text-align: center;
      }
      .dc-val {
        font-size: var(--faserf-text-lg, 1.125rem);
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: var(--faserf-text, var(--primary-text-color));
      }
      .dc-lbl {
        font-size: var(--faserf-text-xs, 0.75rem);
        color: var(--faserf-text-muted, var(--secondary-text-color));
      }
    `], hy([C({ attribute: !1 })], gy.prototype, "hass", void 0), hy([w()], gy.prototype, "_config", void 0), s`
  .ha-fe-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 12px 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    margin-bottom: 12px;
  }
  .ha-fe-crumbs {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-wrap: wrap;
    font-size: var(--faserf-text-sm, 0.875rem);
  }
  .ha-fe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(192px, 1fr));
    gap: 10px;
  }
  .ha-fe-tile {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    padding: 14px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    transition: border-color var(--faserf-duration-fast, 160ms) ease;
  }
  .ha-fe-tile:hover {
    border-color: var(--faserf-accent);
  }
  .ha-fe-btn {
    min-height: var(--faserf-tap-min, 44px);
    padding: 6px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    font: inherit;
    font-size: var(--faserf-text-xs, 0.78rem);
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .ha-fe-btn.primary {
    background: var(--faserf-accent);
    color: var(--faserf-on-accent);
    border-color: transparent;
  }
`, s`
  .ha-ir-card {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 18px);
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .ha-ir-field label {
    display: block;
    font-size: var(--faserf-text-sm, 0.875rem);
    font-weight: 600;
    margin-bottom: 4px;
    color: var(--faserf-text);
  }
  .ha-ir-input,
  .ha-ir-textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
    color: var(--faserf-text);
    font: inherit;
    min-height: var(--faserf-tap-min, 44px);
  }
  .ha-ir-textarea {
    min-height: 96px;
    resize: vertical;
  }
  .ha-ir-pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
    background: var(--faserf-surface-2);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-sm, 10px);
    padding: 12px;
    font-family: var(--faserf-font-mono);
    font-size: var(--faserf-text-xs, 0.78rem);
    max-height: 240px;
    overflow: auto;
  }
`, s`
  .ha-quota-buckets {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 10px;
  }
  .ha-quota-bucket {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .ha-quota-bucket-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    font-size: 0.76rem;
    color: var(--muted);
  }
  .ha-quota-bucket-head strong {
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .ha-quota-bar-track {
    height: 7px;
    border-radius: 999px;
    background: var(--surface-2, rgba(255, 255, 255, 0.08));
    overflow: hidden;
  }
  .ha-quota-bar-fill {
    height: 100%;
    border-radius: 999px;
    background: var(--accent);
    transition: width 300ms var(--ha-ui-spring, ease);
  }
  .ha-quota-bar-fill.warn {
    background: var(--warn, #f59e0b);
  }
  .ha-quota-bar-fill.neg {
    background: var(--neg, #ef4444);
  }
  .ha-breakdown-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-breakdown-row {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .ha-breakdown-head {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.78rem;
  }
  .ha-breakdown-label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .ha-breakdown-value {
    color: var(--muted);
    flex-shrink: 0;
    font-variant-numeric: tabular-nums;
  }
  .ha-spark-bars {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 54px;
    padding-top: 4px;
  }
  .ha-spark-col {
    flex: 1 1 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    height: 100%;
    min-width: 0;
  }
  .ha-spark-bar {
    width: 100%;
    min-height: 2px;
    border-radius: 4px 4px 0 0;
    background: color-mix(in srgb, var(--accent) 80%, transparent);
    transition: height 240ms ease;
  }
  .ha-spark-lbl {
    font-size: 0.62rem;
    color: var(--muted);
    margin-top: 2px;
    white-space: nowrap;
  }
`, s`
  .ha-log-shell {
    background: var(--faserf-surface);
    border: 1px solid var(--faserf-border);
    border-radius: var(--faserf-radius-lg, 18px);
    overflow: hidden;
  }
  .ha-log-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    padding: 10px 12px;
    border-bottom: 1px solid var(--faserf-border);
    background: var(--faserf-surface-2);
  }
  .ha-log-list {
    max-height: 420px;
    overflow: auto;
    font-family: var(--faserf-font-mono);
    font-size: var(--faserf-text-xs, 0.78rem);
  }
  .ha-log-row {
    display: grid;
    grid-template-columns: auto auto 1fr;
    gap: 8px;
    padding: 6px 12px;
    border-bottom: 1px solid var(--faserf-border);
    align-items: baseline;
  }
  .ha-log-row:last-child {
    border-bottom: none;
  }
  .ha-log-lvl {
    font-weight: 700;
    text-transform: uppercase;
    font-size: 0.7rem;
  }
  .ha-log-lvl.error { color: var(--faserf-err); }
  .ha-log-lvl.warning { color: var(--faserf-warn); }
  .ha-log-lvl.info { color: var(--faserf-info); }
  .ha-log-lvl.debug { color: var(--faserf-text-muted); }
`, s`
  .ha-std-shell {
    display: flex;
    flex-direction: column;
    gap: var(--faserf-space-md, 1rem);
    container-type: inline-size;
  }
  .ha-std-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 4px;
    border-radius: var(--faserf-radius-md, 14px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
  }
  .ha-std-tab {
    appearance: none;
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 14px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid transparent;
    background: transparent;
    color: var(--faserf-text-muted, var(--muted));
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ha-std-tab[aria-selected="true"] {
    background: var(--faserf-accent, var(--accent));
    color: var(--faserf-on-accent, #ffffff);
  }
  .ha-std-tab:focus-visible,
  .ha-std-refresh:focus-visible {
    outline: 2px solid var(--faserf-focus-ring, Highlight);
    outline-offset: 2px;
  }
  .ha-std-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: var(--faserf-space-sm, 0.75rem);
  }
  .ha-std-card {
    padding: var(--faserf-density-pad, 1rem);
    border-radius: var(--faserf-radius-lg, 18px);
    background: var(--faserf-surface, var(--surface));
    border: 1px solid var(--faserf-border, var(--border));
    box-shadow: var(--faserf-shadow-1);
  }
  .ha-std-kpi-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--faserf-text-muted, var(--muted));
  }
  .ha-std-kpi-value {
    margin-block-start: 4px;
    font-size: clamp(1.25rem, 1rem + 0.8cqi, 1.65rem);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  .ha-std-kpi-sub {
    margin-block-start: 2px;
    font-size: 0.78rem;
    color: var(--faserf-text-muted, var(--muted));
  }
  .ha-std-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .ha-std-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;
    border-radius: var(--faserf-radius-sm, 10px);
    background: var(--faserf-surface-2, var(--surface-2));
    border: 1px solid var(--faserf-border, var(--border));
    font-variant-numeric: tabular-nums;
  }
  .ha-std-refresh {
    appearance: none;
    min-height: var(--faserf-tap-min, 44px);
    padding: 0 14px;
    border-radius: var(--faserf-radius-sm, 10px);
    border: 1px solid var(--faserf-border, var(--border));
    background: var(--faserf-surface-2, var(--surface-2));
    color: var(--faserf-text, var(--primary-text-color));
    font: inherit;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
  }
  @container (max-width: 34rem) {
    .ha-std-row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;
// panel/src/styles.ts
var _y = s`
  .db-stack {
    display: flex;
    flex-direction: column;
    gap: var(--space-4, 16px);
  }

  .db-kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--space-3, 12px);
  }

  .db-kpi-card {
    background: var(--ha-ui-glass-bg, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-radius: var(--radius-lg, 14px);
    padding: var(--space-3, 12px) var(--space-4, 16px);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .db-kpi-label {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .db-kpi-value {
    font-size: 1.55rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--text);
    line-height: 1.15;
  }

  .db-kpi-value.ok {
    color: var(--pos);
  }

  .db-kpi-value.warn {
    color: var(--warn);
  }

  .db-kpi-value.err {
    color: var(--neg);
  }

  .db-kpi-sub {
    font-size: 0.76rem;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }

  .db-toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2, 8px);
    align-items: center;
    justify-content: space-between;
  }

  .db-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2, 8px);
    align-items: center;
  }

  .db-btn {
    appearance: none;
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    background: var(--surface-2, var(--surface));
    color: var(--text, var(--primary-text-color));
    border-radius: var(--radius-md, 10px);
    padding: 8px 14px;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 150ms ease, border-color 150ms ease;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .db-btn:hover {
    border-color: var(--accent);
    background: var(--surface-2, var(--card));
  }

  .db-btn.primary {
    background: var(--accent);
    color: var(--accent-ink, var(--bg));
    border-color: var(--accent);
  }

  .db-btn.primary:hover {
    filter: brightness(1.06);
  }

  .db-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .db-select,
  .db-input {
    border: 1px solid var(--border);
    background: var(--surface, var(--card));
    color: var(--text);
    border-radius: var(--radius-md, 10px);
    padding: 7px 11px;
    font-size: 0.82rem;
    font-family: inherit;
  }

  .db-select:focus-visible,
  .db-input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    .db-btn {
      transition: none;
    }
  }

  .db-input-offset {
    width: 78px;
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
    text-align: center;
  }

  .db-grid-two {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--space-3, 12px);
  }

  .db-section-title {
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--muted);
    margin: 0 0 var(--space-2, 8px);
  }

  .db-chart-box {
    display: flex;
    flex-direction: column;
    gap: var(--space-2, 8px);
  }

  .db-spark-wrap {
    width: 100%;
    overflow: hidden;
  }

  .db-table-wrap {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  .db-board {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.86rem;
  }

  .db-board th {
    text-align: left;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    padding: 8px 10px;
    border-bottom: 1px solid var(--border);
  }

  .db-board th.right,
  .db-board td.right {
    text-align: right;
  }

  .db-board td {
    padding: 10px;
    border-bottom: 1px solid var(--border);
    vertical-align: middle;
  }

  .db-board tr.cancelled td {
    opacity: 0.55;
    text-decoration: line-through;
  }

  .db-line-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 54px;
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 0.76rem;
    font-weight: 700;
    font-family: var(--mono, monospace);
    background: var(--surface-2, var(--border));
    color: var(--text);
  }

  .db-line-badge.ice {
    background: rgba(239, 68, 68, 0.18);
    border: 1px solid rgba(239, 68, 68, 0.45);
    color: var(--neg, var(--text));
  }

  .db-line-badge.re {
    background: rgba(59, 130, 246, 0.18);
    border: 1px solid rgba(59, 130, 246, 0.45);
    color: var(--accent, var(--text));
  }

  .db-line-badge.sbahn {
    background: rgba(16, 185, 129, 0.18);
    border: 1px solid rgba(16, 185, 129, 0.45);
    color: var(--pos, var(--text));
  }

  .db-dest {
    font-weight: 600;
    color: var(--text);
  }

  .db-via {
    display: block;
    font-size: 0.74rem;
    color: var(--muted);
    margin-top: 2px;
  }

  .db-platform {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 30px;
    height: 26px;
    padding: 0 6px;
    border: 1px solid var(--border);
    border-radius: 6px;
    font-weight: 700;
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
  }

  .db-time {
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    color: var(--text);
  }

  .db-delay {
    font-family: var(--mono, monospace);
    font-variant-numeric: tabular-nums;
    font-size: 0.76rem;
    font-weight: 700;
    margin-left: 6px;
  }

  .db-delay.ok {
    color: var(--pos);
  }

  .db-delay.warn {
    color: var(--warn);
  }

  .db-delay.err {
    color: var(--neg);
  }

  .db-diag-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: var(--space-2, 8px);
  }

  .db-diag-item {
    border: 1px solid var(--border);
    border-radius: var(--radius-md, 10px);
    padding: 10px 12px;
    background: var(--surface, var(--card));
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .db-diag-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .db-diag-name {
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .db-diag-meta {
    font-size: 0.74rem;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }
`;
// panel/src/data.ts
function e2(e) {
	let t = e.trim().toUpperCase();
	return t.startsWith("ICE") || t.startsWith("IC") || t.startsWith("EC") || t.startsWith("TGV") || t.startsWith("RJ") ? "ice" : t.startsWith("RE") || t.startsWith("RB") || t.startsWith("MEX") || t.startsWith("IRE") ? "re" : t.startsWith("S") ? "sbahn" : "other";
}
function t2(e) {
	let t = typeof e == "number" ? e : Number.parseInt(String(e ?? "0"), 10);
	return Number.isFinite(t) && t > 0 ? t : 0;
}
function n2(e) {
	return Array.isArray(e) ? e.slice(0, 3).map((e) => typeof e == "string" ? e : e && typeof e == "object" && "name" in e ? String(e.name ?? "") : "").filter(Boolean).join(" · ") : "";
}
function r2(e) {
	let t = e?.states ?? {}, n = [], r = [];
	for (let [e, i] of Object.entries(t)) {
		if (!e.startsWith("sensor.")) continue;
		let t = i, a = t.attributes ?? {}, o = a.next_departures;
		if (!Array.isArray(o) && typeof a.station != "string") continue;
		let s = String(a.station || a.friendly_name || e), c = Array.isArray(o) ? o : [], l = 0;
		for (let t of c) {
			if (!t || typeof t != "object") continue;
			let n = t, i = String(n.train ?? n.line ?? "—"), a = t2(n.delay), o = !!(n.is_cancelled ?? n.isCancelled);
			!o && a < 5 && (l += 1), r.push({
				station: s,
				entityId: e,
				line: i,
				destination: String(n.destination ?? "—"),
				via: n2(n.route),
				platform: String(n.platform ?? "—"),
				scheduledTime: String(n.departure_current ?? n.scheduledDeparture ?? n.time ?? "—"),
				delay: a,
				cancelled: o,
				category: e2(i)
			});
		}
		n.push({
			entityId: e,
			station: s,
			state: String(t.state ?? "unknown"),
			departuresCount: c.length,
			onTimePct: c.length > 0 ? Math.round(l / c.length * 100) : 100,
			offset: String(a.offset ?? "00:00"),
			paused: !!a.paused,
			lastUpdated: String(t.last_updated ?? "")
		});
	}
	return n.sort((e, t) => e.station.localeCompare(t.station)), {
		stations: n,
		departures: r
	};
}
function i2(e, t) {
	let n = t.length, r = t.filter((e) => !e.cancelled), i = n - r.length, a = r.filter((e) => e.delay < 5).length, o = r.length > 0 ? a / r.length * 100 : 100, s = r.length > 0 ? r.reduce((e, t) => e + t.delay, 0) / r.length : 0, c = r.reduce((e, t) => Math.max(e, t.delay), 0), l = 0, u = 0, d = 0;
	for (let e of r) e.delay < 5 ? l += 1 : e.delay < 15 ? u += 1 : d += 1;
	return {
		totalStations: e.length,
		totalDepartures: n,
		onTimeRate: o,
		avgDelay: s,
		cancelledCount: i,
		maxDelay: c,
		delaySeries: t.slice(0, 16).map((e) => e.cancelled ? 30 : e.delay),
		delayBuckets: {
			onTime: l,
			minor: u,
			major: d,
			cancelled: i
		}
	};
}
function a2(e, t) {
	let n = t.query.trim().toLowerCase();
	return e.filter((e) => !(t.station && t.station !== "all" && e.station !== t.station || t.filter === "delayed" && (e.cancelled || e.delay < 5) || t.filter === "cancelled" && !e.cancelled || t.filter === "ice" && e.category !== "ice" || n && !`${e.line} ${e.destination} ${e.station} ${e.platform} ${e.via}`.toLowerCase().includes(n)));
}
// panel/src/views/custom-view.ts
function o2(e) {
	let t = e.cancelled || e.delay >= 15 ? "err" : e.delay >= 5 ? "warn" : "ok", n = e.cancelled ? "CANCELLED" : e.delay > 0 ? `+${D(e.delay)}m` : "On time";
	return A`
    <tr class="${e.cancelled ? "cancelled" : ""}">
      <td><span class="db-line-badge ${e.category}">${k(e.line)}</span></td>
      <td>
        <span class="db-dest">${k(e.destination)}</span>
        ${e.via ? A`<span class="db-via">via ${e.via}</span>` : j}
      </td>
      <td><span class="db-platform">${k(e.platform)}</span></td>
      <td class="right">
        <span class="db-time">${k(e.scheduledTime)}</span>
        <span class="db-delay ${t}">${n}</span>
      </td>
    </tr>
  `;
}
function s2(e, t, n, r) {
	let { stations: i, departures: a } = r2(e), o = i2(i, a), s = a2(a, n), c = i.find((e) => e.station === n.station), l = o.onTimeRate >= 85 ? "pos" : o.onTimeRate >= 65 ? "warn" : "neg", u = o.totalStations === 0 ? "No stations" : o.onTimeRate >= 85 ? "Stable" : "Disrupted";
	return A`
    <div class="ha-tab-enter db-stack">
      ${tc({
		eyebrow: `${t.domain} · live departure board`,
		value: `${ct(o.onTimeRate / 100, { maximumFractionDigits: 0 })} On-Time`,
		subtitle: `${D(o.totalStations)} station(s) · ${D(o.totalDepartures)} tracked departure(s) · avg delay ${D(o.avgDelay, { maximumFractionDigits: 1 })} min`,
		badge: ec(u, l)
	})}

      <div class="db-kpi-grid">
        <div class="db-kpi-card">
          <span class="db-kpi-label">Stations</span>
          <span class="db-kpi-value">${D(o.totalStations)}</span>
          <span class="db-kpi-sub">${D(i.filter((e) => e.paused).length)} paused</span>
        </div>
        <div class="db-kpi-card">
          <span class="db-kpi-label">Departures</span>
          <span class="db-kpi-value">${D(o.totalDepartures)}</span>
          <span class="db-kpi-sub">${D(s.length)} visible</span>
        </div>
        <div class="db-kpi-card">
          <span class="db-kpi-label">Avg Delay</span>
          <span class="db-kpi-value ${o.avgDelay >= 10 ? "err" : o.avgDelay >= 4 ? "warn" : "ok"}">
            ${D(o.avgDelay, { maximumFractionDigits: 1 })}m
          </span>
          <span class="db-kpi-sub">max +${D(o.maxDelay)}m</span>
        </div>
        <div class="db-kpi-card">
          <span class="db-kpi-label">Cancelled</span>
          <span class="db-kpi-value ${o.cancelledCount > 0 ? "err" : "ok"}">
            ${D(o.cancelledCount)}
          </span>
          <span class="db-kpi-sub">${D(o.delayBuckets.major)} major delay</span>
        </div>
      </div>

      <div class="db-grid-two">
        <div class="ha-glass-card db-chart-box">
          <h3 class="db-section-title">Delay Distribution</h3>
          ${ts([
		{
			label: "On time (<5m)",
			value: o.delayBuckets.onTime,
			displayValue: D(o.delayBuckets.onTime),
			color: "var(--pos)"
		},
		{
			label: "Minor (5–14m)",
			value: o.delayBuckets.minor,
			displayValue: D(o.delayBuckets.minor),
			color: "var(--warn)"
		},
		{
			label: "Major (15m+)",
			value: o.delayBuckets.major,
			displayValue: D(o.delayBuckets.major),
			color: "var(--neg)"
		},
		{
			label: "Cancelled",
			value: o.delayBuckets.cancelled,
			displayValue: D(o.delayBuckets.cancelled),
			color: "var(--muted)"
		}
	])}
        </div>
        <div class="ha-glass-card db-chart-box">
          <h3 class="db-section-title">Upcoming Delay Trend (min)</h3>
          <div class="db-spark-wrap">
            ${es(o.delaySeries.length >= 2 ? o.delaySeries : [0, 0], {
		width: 320,
		height: 76,
		color: o.avgDelay >= 5 ? "var(--warn)" : "var(--accent)",
		label: "Delay trend across upcoming departures"
	})}
          </div>
          <div class="db-toolbar">
            <div class="db-actions">
              <button type="button" class="db-btn primary" ?disabled=${n.busy} @click=${r.onRefresh}>
                Refresh All
              </button>
              <input
                type="text"
                class="db-input db-input-offset"
                .value=${n.offsetValue}
                placeholder="00:00"
                aria-label="Departure time offset HH:MM"
                @input=${(e) => r.onOffsetChange(e.target.value)}
              />
              <button
                type="button"
                class="db-btn"
                ?disabled=${n.busy}
                @click=${() => r.onApplyOffset(n.station)}
              >
                Set Offset
              </button>
            </div>
            ${c ? A`
                  <button
                    type="button"
                    class="db-btn"
                    ?disabled=${n.busy}
                    @click=${() => r.onTogglePause(c)}
                  >
                    ${c.paused ? "Resume Station" : "Pause Station"}
                  </button>
                ` : j}
          </div>
        </div>
      </div>

      <div class="ha-glass-card db-stack">
        <div class="db-toolbar">
          <h3 class="db-section-title">Live Departure Board</h3>
          <div class="db-actions">
            <select
              class="db-select"
              aria-label="Filter by station"
              .value=${n.station}
              @change=${(e) => r.onStationChange(e.target.value)}
            >
              <option value="all">All stations (${D(i.length)})</option>
              ${i.map((e) => A`<option value=${e.station}>${e.station}</option>`)}
            </select>
            ${s0([
		{
			id: "all",
			label: "All"
		},
		{
			id: "delayed",
			label: "Delayed"
		},
		{
			id: "ice",
			label: "Long-dist"
		},
		{
			id: "cancelled",
			label: "Cancelled"
		}
	], n.filter, r.onFilterChange, "Filter departures")}
          </div>
        </div>

        ${o0({
		query: n.query,
		placeholder: "Search train, destination, platform or via…",
		onQueryChange: r.onQueryChange,
		countLabel: `${D(s.length)} result(s)`
	})}

        ${ci({
		loading: !e,
		data: s
	}, {
		emptyHeading: "No matching departures",
		emptyDescription: i.length === 0 ? "Add a DB Infoscreen station in Settings to populate the live board." : "Try clearing the search query or switching the station/status filter.",
		renderData: (e) => A`
              <div class="db-table-wrap">
                <table class="db-board">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th>Destination</th>
                      <th>Pl.</th>
                      <th class="right">Departure</th>
                    </tr>
                  </thead>
                  <tbody>${e.map((e) => o2(e))}</tbody>
                </table>
              </div>
            `
	})}
      </div>

      <div class="ha-glass-card db-stack">
        <h3 class="db-section-title">Station Diagnostics</h3>
        ${ci({
		loading: !e,
		data: i
	}, {
		emptyHeading: "No station sensors found",
		emptyDescription: "Configured DB Infoscreen sensors will appear here with live telemetry.",
		renderData: (e) => A`
              <div class="db-diag-list">
                ${e.map((e) => A`
                    <div class="db-diag-item">
                      <div class="db-diag-head">
                        <span class="db-diag-name" title=${e.station}>${e.station}</span>
                        ${ec(e.paused ? "Paused" : `${D(e.onTimePct)}%`, e.paused ? "warn" : e.onTimePct >= 80 ? "pos" : "neg")}
                      </div>
                      <span class="db-diag-meta">
                        ${D(e.departuresCount)} dep. · offset ${k(e.offset)} · ${dt(e.lastUpdated)}
                      </span>
                      <div class="db-actions">
                        <button
                          type="button"
                          class="db-btn"
                          ?disabled=${n.busy}
                          @click=${() => r.onTogglePause(e)}
                        >
                          ${e.paused ? "Resume" : "Pause"}
                        </button>
                      </div>
                    </div>
                  `)}
              </div>
            `
	})}
      </div>
    </div>
  `;
}
// panel/src/views/home-view.ts
function c2(e, t, n, r) {
	let { stations: i, departures: a } = r2(e), o = i2(i, a);
	return nv(e, t, n, r, { beforeDevicesSlot: i.length > 0 ? A`
          <div class="db-kpi-grid">
            <div class="db-kpi-card">
              <span class="db-kpi-label">Stations</span>
              <span class="db-kpi-value">${D(o.totalStations)}</span>
            </div>
            <div class="db-kpi-card">
              <span class="db-kpi-label">On-Time Rate</span>
              <span class="db-kpi-value ${o.onTimeRate >= 85 ? "ok" : o.onTimeRate >= 65 ? "warn" : "err"}">
                ${ct(o.onTimeRate / 100, { maximumFractionDigits: 0 })}
              </span>
            </div>
            <div class="db-kpi-card">
              <span class="db-kpi-label">Avg Delay</span>
              <span class="db-kpi-value ${o.avgDelay >= 5 ? "warn" : "ok"}">
                ${D(o.avgDelay, { maximumFractionDigits: 1 })}m
              </span>
            </div>
            <div class="db-kpi-card">
              <span class="db-kpi-label">Cancelled</span>
              <span class="db-kpi-value ${o.cancelledCount > 0 ? "err" : "ok"}">
                ${D(o.cancelledCount)}
              </span>
            </div>
          </div>
        ` : j });
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function l2(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// panel/src/index.ts
var u2 = class extends $ {
	constructor(...e) {
		super(...e), this._station = "all", this._filter = "all", this._query = "", this._offsetValue = "00:00", this._actionBusy = !1;
	}
	get repoMeta() {
		return T;
	}
	renderHomeSection() {
		return c2(this.hass, T, this._overview, this.getOverviewCallbacks());
	}
	renderCustomSection() {
		return s2(this.hass, T, {
			station: this._station,
			filter: this._filter,
			query: this._query,
			offsetValue: this._offsetValue,
			busy: this._actionBusy
		}, {
			onStationChange: (e) => {
				this._station = e;
			},
			onFilterChange: (e) => {
				this._filter = e;
			},
			onQueryChange: (e) => {
				this._query = e;
			},
			onOffsetChange: (e) => {
				this._offsetValue = e;
			},
			onRefresh: () => void this._refreshDepartures(),
			onTogglePause: (e) => void this._togglePause(e),
			onApplyOffset: (e) => void this._applyOffset(e)
		});
	}
	async _callDbService(e, t) {
		if (this.hass?.callService) {
			this._actionBusy = !0;
			try {
				await this.hass.callService("db_infoscreen", e, t ?? {});
			} catch (t) {
				console.warn(`[db-infoscreen] service ${e} failed`, t);
			} finally {
				this._actionBusy = !1;
			}
		}
	}
	async _refreshDepartures() {
		await this._callDbService("refresh_departures");
	}
	async _togglePause(e) {
		await this._callDbService("set_paused", {
			paused: !e.paused,
			station: e.station
		});
	}
	async _applyOffset(e) {
		let t = { offset: this._offsetValue.trim() || "00:00" };
		e && e !== "all" && (t.station = e), await this._callDbService("set_offset", t);
	}
}, d2 = (u2.styles = [
	...$.baseStyles,
	py,
	_y
], u2);
l2([w()], d2.prototype, "_station", void 0), l2([w()], d2.prototype, "_filter", void 0), l2([w()], d2.prototype, "_query", void 0), l2([w()], d2.prototype, "_offsetValue", void 0), l2([w()], d2.prototype, "_actionBusy", void 0), d2 = l2([e("db-infoscreen-panel")], d2);
export { d2 as HaIntegrationPanel };
