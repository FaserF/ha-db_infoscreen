// node_modules/@lit/reactive-element/decorators/custom-element.js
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
})(e) : e, { is: u, defineProperty: d, getOwnPropertyDescriptor: f, getOwnPropertyNames: p, getOwnPropertySymbols: m, getPrototypeOf: h } = Object, g = globalThis, _ = g.trustedTypes, v = _ ? _.emptyScript : "", y = g.reactiveElementPolyfillSupport, b = (e, t) => e, x = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? v : null;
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
}, S = (e, t) => !u(e, t), ee = {
	attribute: !0,
	type: String,
	converter: x,
	reflect: !1,
	useDefault: !1,
	hasChanged: S
};
Symbol.metadata ??= Symbol("metadata"), g.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ee) {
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
		return this.elementProperties.get(e) ?? ee;
	}
	static _$Ei() {
		if (this.hasOwnProperty(b("elementProperties"))) return;
		let e = h(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(b("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(b("properties"))) {
			let e = this.properties, t = [...p(e), ...m(e)];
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
			let i = (n.converter?.toAttribute === void 0 ? x : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? x : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? S)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[b("elementProperties")] = /* @__PURE__ */ new Map(), C[b("finalized")] = /* @__PURE__ */ new Map(), y?.({ ReactiveElement: C }), (g.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/@lit/reactive-element/decorators/property.js
var te = {
	attribute: !0,
	type: String,
	converter: x,
	reflect: !1,
	hasChanged: S
}, ne = (e = te, t, n) => {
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
function w(e) {
	return (t, n) => typeof n == "object" ? ne(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function T(e) {
	return w({
		...e,
		state: !0,
		attribute: !1
	});
}
// node_modules/@lit/reactive-element/decorators/base.js
var re = (e, t, n) => (n.configurable = !0, n.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, n), n), ie = {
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
			html: "<p>&gt; Browse the interactive documentation UI at <strong><a href=\"https://faserf.github.io/ha-db_infoscreen/\" target=\"_blank\" rel=\"noopener noreferrer\">https://faserf.github.io/ha-db_infoscreen/</a></strong> — featuring full-text search, dark/light mode, configuration guides, and FAQ.</p>\n<p><a href=\"https://faserf.github.io/ha-db_infoscreen/installation/\" target=\"_blank\" rel=\"noopener noreferrer\">📦 Installation</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/configuration/\" target=\"_blank\" rel=\"noopener noreferrer\">⚙️ Configuration</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/troubleshooting/\" target=\"_blank\" rel=\"noopener noreferrer\">🛠️ Troubleshooting</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/development/\" target=\"_blank\" rel=\"noopener noreferrer\">🧪 Development</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/security/\" target=\"_blank\" rel=\"noopener noreferrer\">🛡️ Security</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/advanced/\" target=\"_blank\" rel=\"noopener noreferrer\">📄 Advanced</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/automations/\" target=\"_blank\" rel=\"noopener noreferrer\">📄 Automations</a> · <a href=\"https://faserf.github.io/ha-db_infoscreen/data-sources/\" target=\"_blank\" rel=\"noopener noreferrer\">📄 Data Sources</a></p>\n<p>&lt;div align=&quot;center&quot;&gt;</p>\n<p>  &lt;img src=&quot;docs/images/logo.png&quot; alt=&quot;Logo&quot; width=&quot;200px&quot;&gt;</p>\n<p>  &lt;h1&gt;DB-Infoscreen for Home Assistant 🚆&lt;/h1&gt;</p>\n<p>  &lt;p&gt;&lt;strong&gt;A comprehensive departure board integration for Home Assistant.&lt;/strong&gt;&lt;/p&gt;</p>\n<p>&lt;/div&gt;</p>\n<p>---</p>"
		},
		{
			id: "self-hosting-the-dbf-backend",
			title: "🐳 Self-Hosting the DBF Backend",
			html: "<p>For a reliable and unrestricted setup, it is highly recommended to host your own <strong>DBF (DB-Fahrplan / db-fakedisplay)</strong> backend API.</p>\n<h4>Why Self-Host?</h4>\n<ul>\n<li><strong>No Sensor Limits</strong>: Bypasses the default <strong>30-sensor limit</strong> enforced on the public API to protect public infrastructure.</li>\n<li><strong>No Rate Limits or IP Bans</strong>: Avoids the strict public API rate limits (30 requests/min total, 1 request/station/min).</li>\n<li><strong>Improved Performance</strong>: Faster updates as queries stay on your local network.</li>\n</ul>\n<h4>Hosting Options</h4>\n<ul>\n<li><strong>Home Assistant Add-on</strong>: <a href=\"https://github.com/FaserF/hassio-addons/tree/master/dbf\" target=\"_blank\" rel=\"noopener noreferrer\">DBF Add-on Repository</a> – simple one-click install for Home Assistant OS.</li>\n<li><strong>Docker Container</strong>: <a href=\"https://github.com/derf/db-fakedisplay\" target=\"_blank\" rel=\"noopener noreferrer\">derf/db-fakedisplay</a> – run via Docker on Unraid, Synology, or any container host: <code>docker run -d -p 8092:8092 derf/db-fakedisplay:latest</code>.</li>\n</ul>\n<h4>Data Sources &amp; Rate Limits</h4>\n<p>Even when self-hosted, the backend fetches real-time train data directly from official APIs (like Deutsche Bahn IRIS-TTS and local transit HAFAS endpoints). Because these endpoints are designed to scale, a private home instance querying every few minutes will not trigger upstream rate limits or bans.</p>\n<p>For detailed setup instructions, see the <strong><a href=\"https://faserf.github.io/ha-db_infoscreen/self-hosting/\" target=\"_blank\" rel=\"noopener noreferrer\">Self-Hosting Documentation</a></strong>.</p>"
		},
		{
			id: "features",
			title: "✨ Features",
			html: "<p>| Feature | Description |</p>\n<p>| :--- | :--- |</p>\n<p>| 📋 <strong>Departure Board</strong> | View next departures, delays, platforms, and train types. |</p>\n<p>| 👥 <strong>Train Occupancy</strong> | View predicted load factor (1st/2nd class) where available. |</p>\n<p>| 🌍 <strong>Wide Coverage</strong> | Supports DB and many local transport associations (via HAFAS/EFA). |</p>\n<p>| ⚙️ <strong>Highly Configurable</strong> | Filter by direction, train type, specific platforms, and more. |</p>\n<p>| 💖 <strong>Favorite Trains</strong> | Filter for specific &quot;Favorite Trains&quot; (Commuter Profile). |</p>\n<p>| ⏸️ <strong>Pause Updates</strong> | Stop periodic data fetches to save API queries. Includes <code>is_paused</code> attribute and binary sensor for UI logic. |</p>\n<p>| 🔍 <strong>Diagnostic Sensors</strong> | Monitor API connection, update status, and station accessibility (elevators). |</p>\n<p>| ℹ️ <strong>Detailed Attributes</strong> | Access route info, warnings, platform changes (<code>changed_platform</code>), wagon order (<code>wagon_order</code>), wagon order summary (<code>wagon_order_html</code>), sector info (<code>platform_sectors</code>), facilities (<code>facilities</code>), real-time route progress (<code>route_details</code>), and unique trip ID (<code>trip_id</code>). |</p>\n<p>---</p>"
		},
		{
			id: "installation",
			title: "🛠️ Installation",
			html: "<h4>1. Using Home Assistant Marketplace (fka HACS) (Recommended)</h4>\n<p>Starting with Home Assistant 2026.11, the community integration store is natively integrated into Home Assistant as the official <strong>Marketplace</strong> (replacing legacy Home Assistant Marketplace (fka HACS)).</p>\n<p>1.  Open Home Assistant and navigate to <strong>Settings &gt; Marketplace</strong>.</p>\n<p>2.  Search for <code>db-infoscreen</code>.</p>\n<p>3.  Click <strong>Download / Install</strong>.</p>\n<p>4.  Restart Home Assistant if prompted.</p>\n<p>&gt; [!TIP]</p>\n<p>&gt; The Marketplace ensures you stay up-to-date with the latest API changes and bug fixes natively under <strong>Settings &gt; Updates</strong> alongside standard Home Assistant system updates.</p>\n<h4>2. Manual Installation</h4>\n<p>1.  Download the latest <a href=\"https://github.com/FaserF/ha-db_infoscreen/releases/latest\" target=\"_blank\" rel=\"noopener noreferrer\">Release</a>.</p>\n<p>2.  Extract the ZIP file.</p>\n<p>3.  Copy the <code>db_infoscreen</code> folder into your <code>&lt;config&gt;/custom_components/</code> directory.</p>\n<p>4.  Restart Home Assistant.</p>\n<p>---</p>"
		},
		{
			id: "configuration",
			title: "⚙️ Configuration",
			html: "<h4>🔍 Auto-Discovery (Zeroconf / mDNS &amp; Supervisor)</h4>\n<ul>\n<li><strong>Automatic Detection</strong>: When running the official DBF Add-on (with <code>host_network: true</code>), Home Assistant will <strong>automatically discover</strong> the instance via Zeroconf (<code>_ha-db_infoscreen._tcp.local.</code>) and display a discovery notification in <strong>Settings ➔ Devices &amp; Services</strong>.</li>\n<li><strong>Supervisor Integration</strong>: If discovered or added manually on a Home Assistant OS / Supervised system, the integration automatically pre-fills the local Add-on URL (<code>http://&lt;host&gt;:8092</code>).</li>\n</ul>\n<h4>✍️ Manual Setup</h4>\n<p>1.  Go to <strong>Settings</strong> -&gt; <strong>Devices &amp; Services</strong>.</p>\n<p>2.  Click <strong>Add Integration</strong>.</p>\n<p>3.  Search for <strong>DB Infoscreen</strong>.</p>\n<h4>Configuration Options</h4>\n<p><strong>Initial Setup</strong>:</p>\n<p>When adding the integration, you will be asked for the most important settings:</p>\n<p>| Option | Type | Required | Description |</p>\n<p>| :--- | :--- | :--- | :--- |</p>\n<p>| <code>station</code> | string | <strong>Yes</strong> | Station name (e.g. <code>München Hbf</code>), DS100 ID (e.g. <code>MH</code>), or EVA ID. The setup flow includes an <strong>autocomplete search</strong> to help find the correct official name. |</p>\n<p>| <code>data_source</code> | string | No | Backend source (DB, AVV, etc.). Default: <code>IRIS-TTS</code>. |</p>\n<p>| <code>next_departures</code> | int | No | Number of upcoming departures to display. Default: <code>4</code>. |</p>\n<p>| <code>platforms</code> | string | No | Filter by comma-separated platforms (e.g., <code>1, 2, 5</code>). |</p>\n<p>| <code>via_stations</code> | string | No | Filter by stations the train must pass through. |</p>\n<p>| <code>via_stations_logic</code> | string | No | Logic for multiple via stations (<strong>OR</strong> / <strong>AND</strong>). Default: <code>OR</code>. |</p>\n<p>| <code>direction</code> | string | No | Filter by direction text (API dependent). |</p>\n<p><strong>Options Menu (Configure)</strong>:</p>\n<p>All other settings are available via the <strong>Configure</strong> button on the integration entry. They are grouped into:</p>\n<ul>\n<li><strong>General</strong>: Update Interval, Offset, Count.</li>\n<li><strong>Filter</strong>: Directions, Train Types (e.g. ICE), Exclusions.</li>\n<li><strong>Display</strong>: Text View, Mode (Departure/Arrival), Detailed Info.</li>\n<li><strong>Advanced</strong>: Custom API URL, Deduplication, Route Details.</li>\n</ul>\n<p>#### Full Options List</p>\n<p>| Option | Default | Description |</p>\n<p>| :--- | :--- | :--- |</p>\n<p>| <code>update_interval</code> | <code>3</code> | Fetch interval in minutes. <strong>Minimum: 1 minute</strong>. |</p>\n<p>| <code>hide_low_delay</code> | <code>False</code> | Hide departures with &lt; 5 min delay. |</p>\n<p>| <code>drop_late_trains</code> | <code>False</code> | Hide past departures even if they are delayed. |</p>\n<p>| <code>deduplicate_departures</code> | <code>False</code> | Filter out duplicate entries. |</p>\n<p>| <code>detailed</code> | <code>False</code> | Show extra attributes (messages, ids, keys, wagon order, etc.). |</p>\n<p>| <code>past_60_minutes</code> | <code>False</code> | Show departures from the past 60 minutes. |</p>\n<p>| <code>keep_route</code> | <code>False</code> | Keep full route (stopover) details in attributes. |</p>\n<p>| <code>keep_endstation</code> | <code>False</code> | Keep departure if station is also the endstation. |</p>\n<p>| <code>custom_api_url</code> | - | Use a private/custom API instance. |</p>\n<p>| <code>offset</code> | <code>00:00</code> | Time offset for search (HH:MM or HH:MM:SS). |</p>\n<p>| <code>admode</code> | <code>departure</code> | Display departure or arrival times. |</p>\n<p>| <code>paused</code> | <code>False</code> | Pause periodic updates (Stop data fetching). |</p>\n<p>| <code>excluded_directions</code> | - | Exclude departures with specific direction (substring match). |</p>\n<p>| <code>ignored_train_types</code> | <code>[]</code> | List of train types to ignore. |</p>\n<p>| <code>enable_text_view</code> | <code>False</code> | Enable simplified text view for ePaper displays. |</p>\n<p>| <code>text_view_template</code> | (Default) | Template for the simplified text view (e.g., <code>{line};{destination};{platform};{time}</code>). |</p>\n<p>| <code>deduplicate_key</code> | (Default) | Template for the unique trip identifier used for deduplication. Default: <code>{journeyID}{journeyId}{id}{key}{trainNumber}</code>. |</p>\n<p>&gt; [!TIP]</p>\n<p>&gt; <strong>Deduplication for KVV</strong></p>\n<p>&gt; If you are using Karlsruher Verkehrsverbund (KVV) and see duplicate entries for different platforms, try setting the <code>deduplicate_key</code> to <code>{line}</code> or <code>{key}</code>. The default key may be too specific because the KVV API includes the scheduled time in the trip ID.</p>\n<p>&gt; [!WARNING]</p>\n<p>&gt; <strong>Limitations &amp; Performance</strong></p>\n<p>&gt;</p>\n<p>&gt; *   <strong>Sensor Limit</strong>: You are limited to <strong>30 sensors</strong> unless using a custom_api_url.</p>\n<p>&gt; *   <strong>Update Interval</strong>: Minimum is 1 minute to prevent API bans/throttling.</p>\n<p>&gt; *   <strong>Storage</strong>: Enabling <code>detailed</code>, <code>keep_route</code>, or a high number of <code>next_departures</code> can hit Home Assistant's state storage limits. See <a href=\"https://github.com/FaserF/ha-db_infoscreen/issues/22\" target=\"_blank\" rel=\"noopener noreferrer\">Issue #22</a>.</p>\n<p>&gt; *   <strong>Data Accuracy</strong>: Depends on the selected <code>data_source</code>.</p>\n<p>---</p>"
		},
		{
			id: "services",
			title: "🛠️ Services",
			html: "<p>| Service | Description |</p>\n<p>| :--- | :--- |</p>\n<p>| <code>watch_train</code> | Monitor a specific train and notify on delay/platform changes. |</p>\n<p>| <code>track_connection</code> | Monitor a connecting train at a transfer station. |</p>\n<p>| <code>set_paused</code> | Toggle periodic updates for one or more stations (Smart Pausing). |</p>\n<p>| <code>set_offset</code> | Dynamically override the departure time offset temporarily. |</p>\n<p>| <code>refresh_departures</code> | Manually trigger a data update for all stations. |</p>\n<p>---</p>"
		},
		{
			id: "data-sources",
			title: "📡 Data Sources",
			html: "<p>This integration allows fetching data from various backend sources via <a href=\"https://dbf.finalrewind.org/\" target=\"_blank\" rel=\"noopener noreferrer\">DBF</a>.</p>\n<p>&lt;details&gt;</p>\n<p>&lt;summary&gt;&lt;strong&gt;👇 Click to expand the full list of supported Data Sources&lt;/strong&gt;&lt;/summary&gt;</p>\n<h4>Supported Data Sources</h4>\n<p>#### 🇩🇪 Germany</p>\n<ul>\n<li><strong>IRIS-TTS</strong> (Deutsche Bahn) - *Default / Recommended*</li>\n<li><strong>AVV – Aachener Verkehrsverbund</strong></li>\n<li><strong>AVV – Augsburger Verkehrs- &amp; Tarifverbund</strong></li>\n<li><strong>BEG – Bayerische Eisenbahngesellschaft</strong></li>\n<li><strong>BSVG – Braunschweiger Verkehrs-GmbH</strong></li>\n<li><strong>BVG – Berliner Verkehrsbetriebe</strong></li>\n<li><strong>DING – Donau-Iller Nahverkehrsverbund</strong></li>\n<li><strong>KVB – Kölner Verkehrs-Betriebe</strong></li>\n<li><strong>KVV – Karlsruher Verkehrsverbund</strong></li>\n<li><strong>MVV – Münchener Verkehrs- und Tarifverbund</strong></li>\n<li><strong>NAHSH – Nahverkehrsverbund Schleswig-Holstein</strong></li>\n<li><strong>NASA – Personennahverkehr in Sachsen-Anhalt</strong></li>\n<li><strong>NVBW – Nahverkehrsgesellschaft Baden-Württemberg</strong></li>\n<li><strong>NVV – Nordhessischer Verkehrsverbund</strong></li>\n<li><strong>NWL – Nahverkehr Westfalen-Lippe</strong></li>\n<li><strong>RMV – Rhein-Main-Verkehrsverbund</strong></li>\n<li><strong>RSAG – Rostocker Straßenbahn</strong></li>\n<li><strong>RVV – Regensburger Verkehrsverbund</strong></li>\n<li><strong>SaarVV – Saarländischer Verkehrsverbund</strong></li>\n<li><strong>VAG – Freiburger Verkehrs AG</strong></li>\n<li><strong>VBB – Verkehrsverbund Berlin-Brandenburg</strong></li>\n<li><strong>VBN – Verkehrsverbund Bremen/Niedersachsen</strong></li>\n<li><strong>VGN – Verkehrsverbund Großraum Nürnberg</strong></li>\n<li><strong>VMT – Verkehrsverbund Mittelthüringen</strong></li>\n<li><strong>VMV – Verkehrsgesellschaft Mecklenburg-Vorpommern</strong></li>\n<li><strong>VOS – Verkehrsgemeinschaft Osnabrück</strong></li>\n<li><strong>VRN – Verkehrsverbund Rhein-Neckar</strong></li>\n<li><strong>VRR – Verkehrsverbund Rhein-Ruhr</strong></li>\n<li><strong>VRR2 – Verkehrsverbund Rhein-Ruhr</strong></li>\n<li><strong>VRR3 – Verkehrsverbund Rhein-Ruhr</strong></li>\n<li><strong>VVO – Verkehrsverbund Oberelbe</strong></li>\n<li><strong>VVS – Verkehrs- und Tarifverbund Stuttgart</strong></li>\n<li><strong>bwegt – bwegt</strong></li>\n</ul>\n<p>#### 🌍 International</p>\n<ul>\n<li><strong>BART – Bay Area Rapid Transit</strong></li>\n<li><strong>BLS – BLS AG</strong></li>\n<li><strong>CFL – Société Nationale des Chemins de Fer Luxembourgeois</strong></li>\n<li><strong>CMTA – Capital Metro Austin Public Transport</strong></li>\n<li><strong>DSB – Rejseplanen</strong></li>\n<li><strong>IE – Iarnród Éireann</strong></li>\n<li><strong>LinzAG – Linz AG</strong></li>\n<li><strong>PKP – Polskie Koleje Państwowe</strong></li>\n<li><strong>Resrobot – Resrobot</strong></li>\n<li><strong>Rolph – Rolph</strong></li>\n<li><strong>STV – Steirischer Verkehrsverbund</strong></li>\n<li><strong>TPG – Transports publics genevois</strong></li>\n<li><strong>ZVV – Züricher Verkehrsverbund</strong></li>\n<li><strong>mobiliteit – mobilitéits zentral</strong></li>\n<li><strong>ÖBB – Österreichische Bundesbahnen</strong></li>\n</ul>\n<p>&gt; Note: To use HAFAS for stations also found in IRIS-TTS (e.g. &quot;Frankenforst Kippekausen&quot;), choose the specific backend or set <code>hafas=1</code>. See <a href=\"https://github.com/FaserF/ha-db_infoscreen/issues/8\" target=\"_blank\" rel=\"noopener noreferrer\">Issue #8</a>.</p>\n<p>&lt;/details&gt;</p>\n<p>---</p>"
		},
		{
			id: "migration-from-ha-deutschebahn",
			title: "📦 Migration from ha-deutschebahn",
			html: "<p>Direct migration is not possible due to API differences. The old integration supported &quot;Start to Destination&quot; routing, which <code>db-infoscreen</code> handles differently.</p>\n<p><strong>To replicate &quot;Start -&gt; Destination&quot; behavior:</strong></p>\n<p>1.  <strong>Via Stations</strong>: Use <code>via_stations</code> to filter trains going *through* your destination or key stops.</p>\n<p>    *   <strong>Single Station</strong>: If only one station is entered, filtering is performed <strong>server-side</strong> (at the API) for maximum efficiency.</p>\n<p>    *   <strong>Multiple Stations</strong>: If multiple stations are entered, the sensor switches to <strong>local filtering</strong> to support complex logic.</p>\n<p>    *   <strong>Logic (AND/OR)</strong>:</p>\n<p>        *   <strong>OR</strong> (Default): Includes trains passing through *at least one* of the specified stations. Ideal for stations with multiple platform names (e.g., &quot;Frankfurt Hbf&quot; vs &quot;Frankfurt Hbf (tief)&quot;).</p>\n<p>        *   <strong>AND</strong>: Includes only trains passing through *all* specified stations.</p>\n<p>2.  <strong>Platforms</strong>: Filter by platform if trains to your destination always use specific tracks.</p>\n<p>3.  <strong>Two Sensors</strong>: Create two sensors (one for Start, one for typical changeover stations) to track complex routes.</p>\n<p>---</p>"
		},
		{
			id: "usage-examples",
			title: "📊 Usage & Examples",
			html: "<p>For a detailed set of examples including platform change alerts, occupancy warnings, and advanced filtering, check out our <strong><a href=\"https://faserf.github.io/ha-db_infoscreen/automations/\" target=\"_blank\" rel=\"noopener noreferrer\">Automation Cookbook</a></strong>.</p>\n<h4>Basic Automations</h4>\n<p><strong>Notify when the next train is delayed:</strong></p>\n<pre><code>\nautomation:\n  - alias: &quot;Train Delay Notification&quot;\n    trigger:\n      - platform: template\n        value_template: &quot;{{ state_attr('sensor.station_departures', 'next_departures')[0]['delayArrival'] | int &gt; 10 }}&quot;\n    action:\n      - service: notify.mobile_app\n        data:\n          message: &gt;\n            The train to {{ state_attr('sensor.station_departures', 'next_departures')[0]['destination'] }}\n            is delayed by {{ state_attr('sensor.station_departures', 'next_departures')[0]['delayArrival'] }} min.\n</code></pre>\n<h4>Custom Template Sensors</h4>\n<p><strong>Display next connection in <code>HH:MM +Delay</code> format:</strong></p>\n<p>*(Credit: <a href=\"https://github.com/kRew94\" target=\"_blank\" rel=\"noopener noreferrer\">kRew94</a> &amp; <a href=\"https://github.com/FaserF/ha-db_infoscreen/issues/4#issuecomment-2611684018\" target=\"_blank\" rel=\"noopener noreferrer\">kaffeetrinker71</a>)*</p>\n<pre><code>\nsensor:\n  - platform: template\n    sensors:\n      next_train_formatted:\n        friendly_name: &quot;Next Train&quot;\n        value_template: &gt;\n          {% set conn = state_attr('sensor.uelzen_departures_via_hannover_hbf', 'next_departures') | selectattr('isCancelled', 'equalto', 0) | list | first %}\n          {% if conn %}\n            {{ conn.train }} at {{ conn.scheduledDeparture }}{% if conn.delayDeparture &gt; 0 %} +{{ conn.delayDeparture }}{% endif %}\n          {% else %}\n            No connection\n          {% endif %}\n</code></pre>\n<p>*Result: &quot;ICE 2935 at 07:15 +5&quot;*</p>\n<p>&lt;details&gt;</p>\n<p>&lt;summary&gt;&lt;strong&gt;👇 Advanced: Filter Connections by Destination (Start -&gt; Destination)&lt;/strong&gt;&lt;/summary&gt;</p>\n<p>*(Credit: <a href=\"https://github.com/Kanecaine\" target=\"_blank\" rel=\"noopener noreferrer\">Kanecaine</a>)*</p>\n<p>This example demonstrates how to filter connections from a station (e.g. Berlin Hbf) to a specific target (e.g. Leipzig Hbf) that must be in the train's route.</p>\n<pre><code>\n{%- set my_station = &quot;Berlin Hbf&quot; -%}\n{%- set target = &quot;Leipzig Hbf&quot; -%}\n{%- set number = 0 -%}\n{%- set connections = state_attr('sensor.berlin_hbf_departures', 'next_departures') | default([]) | selectattr('isCancelled', 'equalto', 0) -%}\n{%- set valid_connections = namespace(connections=[]) -%}\n{%- for connection in connections -%}\n  {%- set route = connection.route | default([]) | selectattr('name', 'defined') | map(attribute='name') | list -%}\n  {%- if my_station in route and target in route and route.index(target) &gt; route.index(my_station) -%}\n    {%- set valid_connections.connections = valid_connections.connections + [connection] -%}\n  {%- endif -%}\n{%- endfor -%}\n\n{%- if valid_connections.connections | length &gt; number -%}\n  {%- set connection = valid_connections.connections[number] -%}\n  {%- set product_raw = connection.train | default('Unknown') -%}\n  {%- set product = product_raw | regex_replace('^(Bus).*|^([A-Z]{2})\\\\s?\\\\d*', '\\\\1\\\\2') | replace(&quot;S &quot;, &quot;S&quot;) -%}\n  {%- set departure = connection.scheduledDeparture | default('--') -%}\n  {%- set delay = connection.delayDeparture | default(0) | int -%}\n  {{ product }} {{ departure }}{% if delay &gt; 0 %} +{{ delay }}{% endif %}\n{%- else -%}\n  --\n{%- endif -%}\n</code></pre>\n<p>&lt;/details&gt;</p>\n<h4>Markdown Card for Delayed Trains</h4>\n<p>Use the following Markdown card to display delayed departures. Replace <code>sensor.your_departure_sensor</code> with your departure sensor entity ID.</p>\n<pre><code>\ntype: markdown\ncontent: |-\n  # Delayed Trains\n  {%- set connections = state_attr('sensor.your_departure_sensor', 'next_departures') or [] -%}\n  {%- set delayed = namespace(items=[]) -%}\n  {%- for c in connections -%}\n    {%- set delay = c.delay | default(0) | int -%}\n    {%- if delay &gt; 0 -%}\n      {%- set delayed.items = delayed.items + [c] -%}\n    {%- endif -%}\n  {%- endfor -%}\n  {%- if delayed.items | length &gt; 0 -%}\n    {%- for c in delayed.items %}\n  **{{ c.train }}** - &lt;font color=#FF0000&gt;delayed Departure at {{ c.scheduledDeparture or c.sched_dep or c.scheduledTime }} &lt;/font&gt; from platform {{ c.platform }}: &lt;font color=#FF0000&gt; +{{ c.delay | default(0) | int }} &lt;/font&gt; minutes\n    {%- endfor -%}\n  {%- else %}\n  *No delayed trains.*\n  {%- endif %}\n  {%- set updated_ts = as_timestamp(state_attr('sensor.your_departure_sensor', 'last_updated'), none) %}\n  ###### last modified: {{ updated_ts | timestamp_custom('%d.%m.%Y, %H:%M') if updated_ts is not none else 'N/A' }}\n</code></pre>\n<h4>JSON Data Structure</h4>\n<p>The integration attributes provide data in JSON format. Use this to build your own templates.</p>\n<p>&lt;details&gt;</p>\n<p>&lt;summary&gt;&lt;strong&gt;👇 View JSON Example&lt;/strong&gt;&lt;/summary&gt;</p>\n<pre><code>\n{\n  &quot;departures&quot;: [\n    {\n      &quot;scheduledArrival&quot;: &quot;08:08&quot;,\n      &quot;destination&quot;: &quot;München-Pasing&quot;,\n      &quot;train&quot;: &quot;S 4&quot;,\n      &quot;platform&quot;: &quot;4&quot;,\n      &quot;delayArrival&quot;: 18,\n      &quot;messages&quot;: {\n        &quot;delay&quot;: [\n          {&quot;text&quot;: &quot;delay of a train ahead&quot;, &quot;timestamp&quot;: &quot;2025-01-21T07:53:00&quot;}\n        ]\n      }\n    }\n  ]\n}\n</code></pre>\n<p>&lt;/details&gt;</p>\n<h4>Frontend Cards</h4>\n<p>For a beautiful dashboard display, check out these custom cards:</p>\n<ul>\n<li><a href=\"https://github.com/BagelBeef/ha-departureCard/\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>ha-departureCard</strong></a> by BagelBeef.</li>\n<li><a href=\"https://github.com/silviokennecke/ha-public-transport-connection-card\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>ha-public-transport-connection-card</strong></a> (Work in Progress).</li>\n</ul>\n<p>---</p>"
		},
		{
			id: "troubleshooting-support",
			title: "🐛 Troubleshooting & Support",
			html: "<ul>\n<li><strong>Reporting Issues</strong>: Please report bugs on <a href=\"https://github.com/FaserF/ha-db_infoscreen/issues\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Issues</a>.</li>\n<li><strong>Debug Logging</strong>: To help diagnose issues, enable debug logging in <code>configuration.yaml</code>:</li>\n</ul>\n<p>    ```yaml</p>\n<p>    logger:</p>\n<p>       logs:</p>\n<p>          custom_components.db_infoscreen: debug</p>\n<p>    ```</p>"
		},
		{
			id: "credits",
			title: "❤️ Credits",
			html: "<ul>\n<li>Backend data provided by <a href=\"https://dbf.finalrewind.org/\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>dbf.finalrewind.org</strong></a>.</li>\n<li>Huge thanks to <a href=\"https://github.com/derf\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>derf</strong></a> for the underlying <a href=\"https://github.com/derf/db-fakedisplay\" target=\"_blank\" rel=\"noopener noreferrer\">db-fakedisplay</a> project!</li>\n</ul>"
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
					server_url: "Server URL/IP (e.g. http://192.168.1.50:8092 or Home Assistant Add-on URL http://127.0.0.1:8092)",
					station: "Station Name / ID",
					data_source: "Data Source",
					next_departures: "Number of Upcoming Departures",
					via_stations: "Via Stations (comma separated)",
					direction: "Direction",
					platforms: "Platforms (comma separated)"
				},
				dataDescriptions: {},
				title: "Add DB Infoscreen",
				description: "Configure your station connectivity."
			},
			station_search: {
				data: {
					station: "Station Name",
					data_source: "Data Source (Standard used for trains)"
				},
				dataDescriptions: {},
				title: "Find your Station",
				description: "Please enter the name of your station (e.g. 'Berlin Hbf') and select the matching provider.\n\n**Tip**: For train stations (Deutsche Bahn, RE, S-Bahn), the default provider is usually correct. Only select a different provider if you are looking for local public transport (bus, tram, subway)."
			},
			choose: {
				data: {
					station: "Station",
					back: "← Back (Change Search / Data Source)"
				},
				dataDescriptions: {},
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
				dataDescriptions: {},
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
				dataDescriptions: {},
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
				dataDescriptions: {},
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
				dataDescriptions: {},
				title: "Reconfigure Departure Board",
				description: "Update the core settings for **{station}**. All other options (filters, display, advanced) remain unchanged and can be adjusted via the ⚙ Configure button."
			},
			privacy: {
				data: { privacy_accepted: "I understand and accept this data processing" },
				dataDescriptions: {},
				title: "Data Processing & Privacy",
				description: "**{integration_name}** — Transparency Summary:\n\n- **Data processed:** {data_scope}\n- **Destination:** {destination}\n- **Update frequency:** {frequency}\n- **Local storage:** {storage}"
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
				dataDescriptions: {},
				title: "General Settings",
				description: "Configure basic update and query settings."
			},
			server_options: {
				data: {
					server_type: "Server Type",
					server_url: "Server URL"
				},
				dataDescriptions: {},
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
				dataDescriptions: {},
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
				dataDescriptions: {},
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
				dataDescriptions: {},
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
			cache_ttl: "Cache TTL (seconds)",
			calendar_event_duration: "Calendar Event Duration (minutes)",
			calendar_only_favorites: "Calendar: Only include favorite trains",
			calendar_only_delayed: "Calendar: Only include delayed trains",
			enable_text_view: "Enable Simplified Text View",
			text_view_template: "Template for Simplified Text View"
		},
		flatDescriptions: {}
	}
}, ae = "faserf-theme", oe = "faserf-oled", se = "data-faserf-eco", ce = "data-faserf-theme", le = "data-faserf-oled", ue = [
	"faserf_addon_theme",
	"faserf_theme",
	"faserf-theme-pref",
	"theme"
];
function de(e) {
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
function et(e) {
	try {
		return globalThis.localStorage?.getItem(e) ?? null;
	} catch {
		return null;
	}
}
function E(e, t) {
	try {
		globalThis.localStorage?.setItem(e, t);
	} catch {}
}
function tt(e) {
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
function nt(e, t) {
	if (typeof e?.themes?.darkMode == "boolean") return e.themes.darkMode;
	let n = t ?? globalThis.document?.documentElement;
	if (n && typeof globalThis.getComputedStyle == "function") {
		let e = tt(globalThis.getComputedStyle(n).getPropertyValue("--primary-background-color"));
		if (e !== null) return e < .5;
	}
	return null;
}
function rt(e, t, n) {
	if (e === "light") return "light";
	if (e === "dark") return "dark";
	let r = nt(t, n);
	return r === null ? typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark" : r ? "dark" : "light";
}
function it(e = globalThis.document?.documentElement ?? null) {
	let t = et(ae), n = et(oe), r = de(t);
	if (r) {
		let e = n === "1" || n !== "0" && !!r.oled;
		return t !== r.theme && E(ae, r.theme), n === null && r.oled !== void 0 && E(oe, e ? "1" : "0"), {
			theme: r.theme,
			oled: e
		};
	}
	for (let e of ue) {
		let t = de(et(e));
		if (t) {
			let e = !!t.oled;
			return E(ae, t.theme), E(oe, e ? "1" : "0"), {
				theme: t.theme,
				oled: e
			};
		}
	}
	let i = de(e?.getAttribute("data-faserf-theme"));
	if (i) {
		let e = !!i.oled;
		return E(ae, i.theme), E(oe, e ? "1" : "0"), {
			theme: i.theme,
			oled: e
		};
	}
	return {
		theme: "auto",
		oled: n === "1"
	};
}
function D(e, t, n) {
	let r = n?.root ?? globalThis.document?.documentElement ?? null, i = rt(e, n?.hass, r), a = i === "dark" && t;
	return n?.persist !== !1 && (E(ae, e), E(oe, t ? "1" : "0")), r && (r.setAttribute(ce, e), r.style.colorScheme = i, a ? r.setAttribute(le, "") : r.removeAttribute(le), n?.eco && r.setAttribute(se, n.eco), r.dispatchEvent(new CustomEvent("faserf:theme-change", {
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
function at(e, t) {
	if (typeof globalThis.matchMedia != "function") return () => void 0;
	let n = globalThis.matchMedia("(prefers-color-scheme: light)"), r = () => {
		let n = it(t?.root);
		n.theme === "auto" && e(D("auto", n.oled, {
			root: t?.root,
			hass: t?.hass,
			persist: !1
		}));
	};
	return n.addEventListener?.("change", r), () => n.removeEventListener?.("change", r);
}
function ot(e) {
	if (e && typeof e == "string") try {
		return Intl.getCanonicalLocales(e.replace("_", "-"))[0];
	} catch {}
}
function st(e) {
	if (typeof e == "string") return ot(e) ?? st();
	let t = e ?? {}, n = t.hass ?? (t.locale && typeof t.locale == "object" ? t : void 0), r = [
		typeof t.locale == "string" ? t.locale : void 0,
		n?.locale && typeof n.locale == "object" ? n.locale.language : void 0,
		n?.language ?? (typeof t.language == "string" ? t.language : void 0),
		typeof document < "u" ? document.documentElement?.lang : void 0,
		typeof navigator < "u" ? navigator.language : void 0
	];
	for (let e of r) {
		let t = ot(e);
		if (t) return t;
	}
	return "en";
}
function ct(e) {
	return e == null ? !0 : typeof e == "string" ? e.trim() === "" : typeof e == "number" ? !Number.isFinite(e) : e instanceof Date && Number.isNaN(e.getTime());
}
function lt(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e == "bigint") return Number(e);
	if (typeof e == "string" && e.trim() !== "") {
		let t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	return null;
}
function ut(e) {
	if (e == null || e === "") return null;
	let t = e instanceof Date ? e : new Date(e);
	return Number.isNaN(t.getTime()) ? null : t;
}
function dt(e) {
	let { locale: t, hass: n, fallback: r, ...i } = e ?? {};
	return {
		locale: st({
			locale: t,
			hass: n
		}),
		fallback: r ?? "—",
		intl: i
	};
}
function en(e, t) {
	let { locale: n, fallback: r, intl: i } = dt(t), a = lt(e);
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
function tn(e, t) {
	let { locale: n, fallback: r, intl: i } = dt(t), a = ut(e);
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
function nn(e, t) {
	let n = t?.fallback ?? "—";
	if (ct(e)) return n;
	if (typeof e == "string") {
		let t = e.trim();
		return t === "undefined" || t === "null" || t === "NaN" || t === "Invalid Date" || t === "[object Object]" ? n : e;
	}
	if (typeof e == "number" || typeof e == "bigint") return en(e, t);
	if (typeof e == "boolean") return e ? "✓" : "✗";
	if (e instanceof Date) return function(e, t) {
		return tn(e, {
			dateStyle: "medium",
			timeStyle: "short",
			...t
		});
	}(e, t);
	if (Array.isArray(e)) {
		let r = e.map((e) => nn(e, {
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
		]) if (e in r && !ct(r[e]) && typeof r[e] != "object") return nn(r[e], t);
		let i = e.toString;
		if (i && i !== Object.prototype.toString) {
			let t = String(e);
			return t && t !== "[object Object]" ? t : n;
		}
		return n;
	}
	return n;
}
function rn(e, t = "Unexpected error") {
	if (ct(e)) return t;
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
				let e = rn(n, "");
				if (e) return e;
			}
		}
		if (typeof t.status == "number") return `HTTP ${t.status}`;
	}
	return nn(e, { fallback: t });
}
// node_modules/lit-html/lit-html.js
var an = globalThis, on = (e) => e, sn = an.trustedTypes, cn = sn ? sn.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ln = "$lit$", O = `lit$${Math.random().toFixed(9).slice(2)}$`, un = "?" + O, dn = `<${un}>`, k = document, er = () => k.createComment(""), tr = (e) => e === null || typeof e != "object" && typeof e != "function", nr = Array.isArray, rr = (e) => nr(e) || typeof e?.[Symbol.iterator] == "function", ir = "[ 	\n\f\r]", ar = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, or = /-->/g, sr = />/g, A = RegExp(`>|${ir}(?:([^\\s"'>=/]+)(${ir}*=${ir}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), cr = /'/g, lr = /"/g, ur = /^(?:script|style|textarea|title)$/i, dr = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), j = dr(1), ei = dr(2), M = Symbol.for("lit-noChange"), N = Symbol.for("lit-nothing"), ti = /* @__PURE__ */ new WeakMap(), P = k.createTreeWalker(k, 129);
function ni(e, t) {
	if (!nr(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return cn === void 0 ? t : cn.createHTML(t);
}
var ri = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = ar;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === ar ? c[1] === "!--" ? o = or : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = A) : (ur.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = A) : o = sr : o === A ? c[0] === ">" ? (o = i ?? ar, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? A : c[3] === "\"" ? lr : cr) : o === lr || o === cr ? o = A : o === or || o === sr ? o = ar : (o = A, i = void 0);
		let d = o === A && e[t + 1].startsWith("/>") ? " " : "";
		a += o === ar ? n + dn : l >= 0 ? (r.push(s), n.slice(0, l) + ln + n.slice(l) + O + d) : n + O + (l === -2 ? t : d);
	}
	return [ni(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ii = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = ri(t, n);
		if (this.el = e.createElement(l, r), P.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = P.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ln)) {
					let t = u[o++], n = i.getAttribute(e).split(O), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ci : r[1] === "?" ? li : r[1] === "@" ? ui : si
					}), i.removeAttribute(e);
				} else e.startsWith(O) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ur.test(i.tagName)) {
					let e = i.textContent.split(O), t = e.length - 1;
					if (t > 0) {
						i.textContent = sn ? sn.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], er()), P.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], er());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === un) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(O, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += O.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = k.createElement("template");
		return n.innerHTML = e, n;
	}
};
function F(e, t, n = e, r) {
	if (t === M) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = tr(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = F(e, i._$AS(e, t.values), i, r)), t;
}
var ai = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? k).importNode(t, !0);
		P.currentNode = r;
		let i = P.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new oi(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new di(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = P.nextNode(), a++);
		}
		return P.currentNode = k, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, oi = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = N, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = F(this, e, t), tr(e) ? e === N || e == null || e === "" ? (this._$AH !== N && this._$AR(), this._$AH = N) : e !== this._$AH && e !== M && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? rr(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== N && tr(this._$AH) ? this._$AA.nextSibling.data = e : this.T(k.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ii.createElement(ni(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ai(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = ti.get(e.strings);
		return t === void 0 && ti.set(e.strings, t = new ii(e)), t;
	}
	k(t) {
		nr(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(er()), this.O(er()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = on(e).nextSibling;
			on(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, si = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = N, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = N;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = F(this, e, t, 0), (a = !tr(e) || e !== this._$AH && e !== M) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = F(this, r[n + o], t, o)) === M && (s = this._$AH[o]), a ||= !tr(s) || s !== this._$AH[o], s === N ? e = N : e !== N && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === N ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ci = class extends si {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === N ? void 0 : e;
	}
}, li = class extends si {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== N);
	}
}, ui = class extends si {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = F(this, e, t, 0) ?? N) === M) return;
		let n = this._$AH, r = e === N && n !== N || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== N && (n === N || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, di = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		F(this, e);
	}
};
(0, an.litHtmlPolyfillSupport)?.(ii, oi), (an.litHtmlVersions ??= []).push("3.3.3");
var ea = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new oi(t.insertBefore(er(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, ta = globalThis, I = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ea(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return M;
	}
};
I._$litElement$ = !0, I.finalized = !0, ta.litElementHydrateSupport?.({ LitElement: I }), (0, ta.litElementPolyfillSupport)?.({ LitElement: I }), (ta.litElementVersions ??= []).push("4.2.2");
// node_modules/@faserf/ui-core/dist/components/states.js
var na, ra, ia, L = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, aa = class extends I {
	constructor() {
		super(...arguments), this.heading = "No data available", this.description = "", this.actionLabel = "";
	}
	render() {
		return j`
      <div class="wrap" role="status" data-faserf-empty>
        <h3>${this.heading}</h3>
        ${this.description ? j`<p>${this.description}</p>` : null}
        <slot></slot>
        ${this.actionLabel ? j`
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
na = aa, na.styles = s`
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
  `, L([w({ type: String })], aa.prototype, "heading", void 0), L([w({ type: String })], aa.prototype, "description", void 0), L([w({
	type: String,
	attribute: "action-label"
})], aa.prototype, "actionLabel", void 0);
var R = class extends I {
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
		return j`
      <div class="wrap" role="alert" data-faserf-error>
        <h3>${this.heading}</h3>
        ${this.message ? j`<p>${this.message}</p>` : null}
        <slot></slot>
        ${this.hideRetry ? null : j`<button type="button" data-retry-btn @click=${this._onRetry}>${this.retryLabel}</button>`}
      </div>
    `;
	}
};
ra = R, ra.styles = s`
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
  `, L([w({ type: String })], R.prototype, "heading", void 0), L([w({ type: String })], R.prototype, "message", void 0), L([w({
	type: String,
	attribute: "retry-label"
})], R.prototype, "retryLabel", void 0), L([w({
	type: Boolean,
	attribute: "hide-retry"
})], R.prototype, "hideRetry", void 0);
var oa = class extends I {
	constructor() {
		super(...arguments), this.count = 3, this.height = "1.25rem", this.label = "Loading…";
	}
	render() {
		let e = Array.from({ length: Math.max(1, this.count) });
		return j`
      <div class="stack" role="status" aria-busy="true" aria-label=${this.label} data-faserf-skeleton>
        ${e.map(() => j`<div class="bar" style=${`--skeleton-height:${this.height}`}></div>`)}
      </div>
    `;
	}
};
ia = oa, ia.styles = s`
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
  `, L([w({ type: Number })], oa.prototype, "count", void 0), L([w({ type: String })], oa.prototype, "height", void 0), L([w({ type: String })], oa.prototype, "label", void 0), customElements.get("faserf-empty-state") || customElements.define("faserf-empty-state", aa), customElements.get("faserf-error-state") || customElements.define("faserf-error-state", R), customElements.get("faserf-skeleton") || customElements.define("faserf-skeleton", oa);
// node_modules/@faserf/ui-core/dist/components/app-shell.js
var sa, ca = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, la = class extends I {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.hasNav = !1;
	}
	render() {
		return j`
      <header>
        <div class="brand">
          <slot name="brand"></slot>
          ${this.heading || this.subtitle ? j`
                <div class="titles">
                  ${this.heading ? j`<h1 class="title">${this.heading}</h1>` : null}
                  ${this.subtitle ? j`<p class="subtitle">${this.subtitle}</p>` : null}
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
sa = la, sa.styles = s`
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
      border-right: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.22));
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
  `, ca([w({ type: String })], la.prototype, "heading", void 0), ca([w({ type: String })], la.prototype, "subtitle", void 0), ca([w({
	type: Boolean,
	attribute: "has-nav"
})], la.prototype, "hasNav", void 0), customElements.get("faserf-app-shell") || customElements.define("faserf-app-shell", la);
// node_modules/@faserf/ui-core/dist/components/footer.js
var ua, z = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, da = "https://github.com/FaserF", eo = "https://fabiseitz.de/sponsor.html", to = "https://github.com/FaserF/repo-template", no = "AI Transparency: Artificial intelligence assists in developing, reviewing, and maintaining FaserF open-source repositories under human oversight.", B = class extends I {
	constructor() {
		super(...arguments), this.repoUrl = to, this.profileUrl = da, this.sponsorUrl = eo, this.attributionUrl = to, this.attributionLabel = "FaserF/repo-template", this.showAiNotice = !0, this.aiNotice = no;
	}
	render() {
		return j`
      <footer data-faserf-footer>
        <div class="extra"><slot></slot></div>
        <div class="links">
          <a href=${this.repoUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-repo>
            GitHub Repository ↗
          </a>
          <a href=${this.profileUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>
            @FaserF ↗
          </a>
          <a href=${this.sponsorUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-sponsor class="sponsor">
            ♥ Support / Donate
          </a>
          <a href=${this.attributionUrl} target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>
            ${this.attributionLabel}
          </a>
        </div>
        ${this.showAiNotice ? j`<p class="ai" data-faserf-ai-notice>${this.aiNotice}</p>` : null}
      </footer>
    `;
	}
};
ua = B, ua.styles = s`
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
  `, z([w({
	type: String,
	attribute: "repo-url"
})], B.prototype, "repoUrl", void 0), z([w({
	type: String,
	attribute: "profile-url"
})], B.prototype, "profileUrl", void 0), z([w({
	type: String,
	attribute: "sponsor-url"
})], B.prototype, "sponsorUrl", void 0), z([w({
	type: String,
	attribute: "attribution-url"
})], B.prototype, "attributionUrl", void 0), z([w({
	type: String,
	attribute: "attribution-label"
})], B.prototype, "attributionLabel", void 0), z([w({
	type: Boolean,
	attribute: "show-ai-notice"
})], B.prototype, "showAiNotice", void 0), z([w({
	type: String,
	attribute: "ai-notice"
})], B.prototype, "aiNotice", void 0), customElements.get("faserf-footer") || customElements.define("faserf-footer", B);
// node_modules/@faserf/ui-core/dist/components/theme-switch.js
var ro, io = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ao = class extends I {
	constructor() {
		super(...arguments), this.theme = "auto", this.oled = !1, this.hideOled = !1, this._onExternalChange = (e) => {
			let t = e.detail;
			t && (this.theme = t.theme, this.oled = t.oled);
		};
	}
	connectedCallback() {
		super.connectedCallback();
		let e = it();
		this.theme = e.theme, this.oled = e.oled, D(this.theme, this.oled, { persist: !1 }), this._unwatch = at((e) => {
			this.theme = e.theme, this.oled = e.oled;
		}), globalThis.document?.documentElement?.addEventListener("faserf:theme-change", this._onExternalChange);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._unwatch?.(), globalThis.document?.documentElement?.removeEventListener("faserf:theme-change", this._onExternalChange);
	}
	_selectTheme(e) {
		this.theme = e;
		let t = D(e, this.oled, { persist: !0 });
		this.dispatchEvent(new CustomEvent("change", {
			bubbles: !0,
			composed: !0,
			detail: t
		}));
	}
	_toggleOled() {
		this.oled = !this.oled;
		let e = D(this.theme, this.oled, { persist: !0 });
		this.dispatchEvent(new CustomEvent("change", {
			bubbles: !0,
			composed: !0,
			detail: e
		}));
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
		return j`
      <div class="group" role="radiogroup" aria-label="Color theme">
        ${e.map((e) => j`
            <button
              type="button"
              role="radio"
              data-faserf-theme-option=${e.id}
              aria-checked=${String(this.theme === e.id)}
              @click=${() => this._selectTheme(e.id)}
            >
              ${e.label}
            </button>
          `)}
      </div>
      ${this.hideOled ? null : j`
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
ro = ao, ro.styles = s`
    :host {
      display: inline-flex;
      align-items: center;
      gap: var(--faserf-space-xs, 0.5rem);
      flex-wrap: wrap;
    }
    .group {
      display: inline-flex;
      align-items: center;
      padding: 3px;
      border-radius: var(--faserf-radius-full, 999px);
      border: 1px solid var(--faserf-border, rgba(127, 127, 127, 0.25));
      background: var(--faserf-surface-2, rgba(127, 127, 127, 0.1));
      gap: 2px;
    }
    button {
      appearance: none;
      border: 1px solid transparent;
      background: transparent;
      color: var(--faserf-text-muted, #94a3b8);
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
        background-color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease),
        border-color var(--faserf-duration-fast, 140ms) var(--faserf-ease-standard, ease);
    }
    button:hover:not(:disabled) {
      color: var(--faserf-text, #f3f6fb);
    }
    button[aria-pressed="true"],
    button[aria-checked="true"] {
      background: var(--faserf-accent, oklch(0.58 0.17 265));
      color: var(--faserf-on-accent, #ffffff);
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
      button {
        transition: none;
      }
    }
  `, io([w({ type: String })], ao.prototype, "theme", void 0), io([w({ type: Boolean })], ao.prototype, "oled", void 0), io([w({
	type: Boolean,
	attribute: "hide-oled"
})], ao.prototype, "hideOled", void 0), customElements.get("faserf-theme-switch") || customElements.define("faserf-theme-switch", ao);
// node_modules/@faserf/ui-core/dist/components/about-sheet.js
var oo, V = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, H = class extends I {
	constructor() {
		super(...arguments), this.open = !1, this.heading = "About", this.version = "", this.license = "MIT", this.githubRepo = "", this.credits = [], this._lastFocus = null;
	}
	updated(e) {
		if (!e.has("open")) return;
		let t = this._dialog;
		t && (this.open ? (this._lastFocus = globalThis.document?.activeElement ?? null, t.open || (typeof t.showModal == "function" ? t.showModal() : t.setAttribute("open", ""))) : t.open && (typeof t.close == "function" ? t.close() : t.removeAttribute("open"), this._lastFocus?.focus?.(), this._lastFocus = null));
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
		return j`
      <dialog
        aria-label=${this.heading}
        @cancel=${(e) => {
			e.preventDefault(), this._requestClose();
		}}
        @click=${this._onBackdropClick}
      >
        <div class="panel">
          <header>
            <div>
              <h2>${this.heading}</h2>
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
              ${e ? j`<a class="action" href=${e} target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>` : null}
              ${t ? j`<a class="action primary" href=${t} target="_blank" rel="noopener noreferrer">Report Issue ↗</a>` : null}
            </div>
            ${this.credits.length > 0 ? j`
                  <div class="credits">
                    ${this.credits.map((e) => j`<span class="chip">${e}</span>`)}
                  </div>
                ` : null}
            <slot></slot>
          </div>
        </div>
      </dialog>
    `;
	}
};
oo = H, oo.styles = s`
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
    }
    dialog::backdrop {
      background: var(--faserf-overlay, rgba(0, 0, 0, 0.6));
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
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
  `, V([w({
	type: Boolean,
	reflect: !0
})], H.prototype, "open", void 0), V([w({ type: String })], H.prototype, "heading", void 0), V([w({ type: String })], H.prototype, "version", void 0), V([w({ type: String })], H.prototype, "license", void 0), V([w({
	type: String,
	attribute: "github-repo"
})], H.prototype, "githubRepo", void 0), V([w({ type: Array })], H.prototype, "credits", void 0), V([function(e, t) {
	return (t, n, r) => {
		let i = (t) => t.renderRoot?.querySelector(e) ?? null;
		return re(t, n, { get() {
			return i(this);
		} });
	};
}("dialog")], H.prototype, "_dialog", void 0), customElements.get("faserf-about-sheet") || customElements.define("faserf-about-sheet", H);
// node_modules/@faserf/ui-core/dist/components/status-banner.js
var so, co = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, U = class extends I {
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
		return j`
      <div class=${`banner ${e}`} role="status" aria-live="polite" data-faserf-status-banner=${this.mode}>
        <span>${t}</span>
        <div class="actions">
          ${this.mode === "update" ? j`<button type="button" class="primary" @click=${this._onReload}>Reload</button>` : null}
          <button type="button" aria-label="Dismiss status message" @click=${this._onDismiss}>Dismiss</button>
        </div>
      </div>
    `;
	}
};
so = U, so.styles = s`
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
  `, co([w({ type: String })], U.prototype, "mode", void 0), co([w({ type: String })], U.prototype, "message", void 0), co([w({
	type: Boolean,
	attribute: "auto-listen"
})], U.prototype, "autoListen", void 0), co([T()], U.prototype, "_updateCallback", void 0), customElements.get("faserf-status-banner") || customElements.define("faserf-status-banner", U);
// node_modules/@faserf/ui-core/dist/components/toast.js
var lo, uo = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, W = class extends I {
	constructor() {
		super(...arguments), this.open = !1, this.message = "", this.tone = "info", this.actionLabel = "";
	}
	render() {
		return !this.open || !this.message ? null : j`
      <div class=${`toast ${this.tone}`} role="status" aria-live="polite" data-faserf-toast>
        <span>${this.message}</span>
        <div class="actions">
          ${this.actionLabel ? j`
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
lo = W, lo.styles = s`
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
  `, uo([w({
	type: Boolean,
	reflect: !0
})], W.prototype, "open", void 0), uo([w({ type: String })], W.prototype, "message", void 0), uo([w({ type: String })], W.prototype, "tone", void 0), uo([w({
	type: String,
	attribute: "action-label"
})], W.prototype, "actionLabel", void 0), customElements.get("faserf-toast") || customElements.define("faserf-toast", W);
// node_modules/@faserf/ui-core/dist/components/card.js
var es, ts = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ns = class extends I {
	constructor() {
		super(...arguments), this.heading = "", this.subtitle = "", this.interactive = !1;
	}
	render() {
		return j`
      <article data-faserf-card>
        ${this.heading || this.subtitle ? j`
              <header>
                <div>
                  ${this.heading ? j`<h3>${this.heading}</h3>` : null}
                  ${this.subtitle ? j`<p class="sub">${this.subtitle}</p>` : null}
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
es = ns, es.styles = s`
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
  `, ts([w({ type: String })], ns.prototype, "heading", void 0), ts([w({ type: String })], ns.prototype, "subtitle", void 0), ts([w({
	type: Boolean,
	reflect: !0
})], ns.prototype, "interactive", void 0), customElements.get("faserf-card") || customElements.define("faserf-card", ns);
// node_modules/@faserf/ui-core/dist/components/stat.js
var rs, is = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, G = class extends I {
	constructor() {
		super(...arguments), this.label = "", this.value = "", this.delta = "", this.trend = "neutral", this.subtitle = "";
	}
	render() {
		return j`
      <div class="stat" data-faserf-stat>
        <div class="label">${this.label}</div>
        <div class="value">${nn(this.value)}</div>
        ${this.delta || this.subtitle ? j`
              <div class="meta">
                ${this.delta ? j`<span class=${`delta ${this.trend}`}>${this.delta}</span>` : null}
                ${this.subtitle ? j`<span>${this.subtitle}</span>` : null}
              </div>
            ` : null}
      </div>
    `;
	}
};
rs = G, rs.styles = s`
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
  `, is([w({ type: String })], G.prototype, "label", void 0), is([w({ type: String })], G.prototype, "value", void 0), is([w({ type: String })], G.prototype, "delta", void 0), is([w({ type: String })], G.prototype, "trend", void 0), is([w({ type: String })], G.prototype, "subtitle", void 0), customElements.get("faserf-stat") || customElements.define("faserf-stat", G);
// node_modules/@faserf/ui-core/dist/components/data-table.js
var as, K = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, q = class extends I {
	constructor() {
		super(...arguments), this.columns = [], this.rows = [], this.loading = !1, this.error = "", this.emptyTitle = "No records found", this.emptyDescription = "", this.caption = "";
	}
	render() {
		return this.loading ? j`<faserf-skeleton count="4" height="2.25rem"></faserf-skeleton>` : this.error ? j`
        <faserf-error-state
          heading="Failed to load data"
          .message=${rn(this.error)}
          @retry=${(e) => {
			e.stopPropagation(), this.dispatchEvent(new CustomEvent("retry", {
				bubbles: !0,
				composed: !0
			}));
		}}
        ></faserf-error-state>
      ` : this.rows.length ? j`
      <div class="table-wrap" data-faserf-data-table>
        <table>
          ${this.caption ? j`<caption>${this.caption}</caption>` : null}
          <thead>
            <tr>
              ${this.columns.map((e) => j`<th scope="col" style=${`text-align:${e.align ?? "left"}`}>${e.label}</th>`)}
            </tr>
          </thead>
          <tbody>
            ${this.rows.map((e) => j`
                <tr>
                  ${this.columns.map((t) => j`
                      <td data-label=${t.label} style=${`text-align:${t.align ?? "left"}`}>
                        ${nn(e[t.key])}
                      </td>
                    `)}
                </tr>
              `)}
          </tbody>
        </table>
      </div>
    ` : j`
        <faserf-empty-state
          .heading=${this.emptyTitle}
          .description=${this.emptyDescription}
        ></faserf-empty-state>
      `;
	}
};
as = q, as.styles = s`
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
      text-align: left;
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
      td {
        display: flex;
        justify-content: space-between;
        gap: var(--faserf-space-sm, 0.75rem);
        border-bottom: none;
        padding: 4px 0;
        text-align: right;
      }
      td::before {
        content: attr(data-label);
        font-weight: 600;
        color: var(--faserf-text-muted, #94a3b8);
        text-align: left;
      }
    }
  `, K([w({ type: Array })], q.prototype, "columns", void 0), K([w({ type: Array })], q.prototype, "rows", void 0), K([w({ type: Boolean })], q.prototype, "loading", void 0), K([w({ type: String })], q.prototype, "error", void 0), K([w({
	type: String,
	attribute: "empty-title"
})], q.prototype, "emptyTitle", void 0), K([w({
	type: String,
	attribute: "empty-description"
})], q.prototype, "emptyDescription", void 0), K([w({ type: String })], q.prototype, "caption", void 0), customElements.get("faserf-data-table") || customElements.define("faserf-data-table", q);
// node_modules/@faserf/ha-ui/dist/ha-ui/panel-shell/styles.js
var os = s`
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
    max-width: 480px;
    display: flex;
    align-items: stretch;
    justify-content: space-around;
    gap: 4px;
    padding: 5px;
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
function ss(e, t = !1) {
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
function cs() {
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
function ls(e) {
	let t = it(e);
	return D(t.theme, t.oled, {
		root: e,
		persist: !1
	}), t.theme;
}
function us(e) {
	e.host.hasAttribute("data-faserf-theme") || ls(e.host);
	let t = e.standalone ? !1 : e.showSidebarToggle ?? !0, n = e.standalone ? !1 : e.showBack ?? !0;
	return j`
    <header class="ha-topbar">
      <div class="ha-topbar-left">
        ${t ? j`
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
            ` : N}
        ${n ? j`
              <button
                class="ha-icon-btn"
                title="Back to Home Assistant"
                aria-label="Back to Home Assistant"
                @click=${() => e.onBack ? e.onBack() : cs()}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                </svg>
              </button>
            ` : N}
        <div class="ha-topbar-title-wrap">
          <div class="ha-topbar-icon" aria-hidden="true">${e.icon}</div>
          <h1 class="ha-topbar-title">${e.title}</h1>
        </div>
      </div>
      <div class="ha-topbar-right">${e.actions ?? N}</div>
    </header>
  `;
}
function ds(e, t, n, r = "Panel sections", i) {
	let a = j`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>
    </svg>
  `;
	return j`
    <div class="ha-dock">
      <nav class="ha-nav-strip" aria-label=${r}>
        ${e.map((e) => j`
            <button
              class=${t === e.id ? "active" : ""}
              aria-current=${t === e.id ? "page" : "false"}
              @click=${() => n(e.id)}
            >
              ${e.icon ?? N}
              <span class="ha-nav-label">${e.shortLabel ?? e.label}</span>
              ${e.badge === void 0 ? N : j`<span class="ha-nav-badge">${e.badge}</span>`}
            </button>
          `)}
      </nav>
      ${i ? j`
            <button
              class="ha-dock-action ${i.active ? "active" : ""}"
              title=${i.label ?? "Settings & About"}
              aria-label=${i.label ?? "Settings & About"}
              @click=${i.onClick}
            >
              ${i.icon ?? a}
              <span class="ha-dock-action-label">${i.label ?? "System"}</span>
            </button>
          ` : N}
    </div>
  `;
}
function ec(e, t = typeof window < "u" ? window.location.search : "", n = typeof window < "u" ? window.location.pathname : "", r = typeof window < "u" ? window.location.hash : "") {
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
function tc(e, t) {
	let n = `/config/integrations/integration/${encodeURIComponent(e)}`;
	return t ? `${n}#config_entry=${encodeURIComponent(t)}` : n;
}
function nc(e) {
	if (typeof window < "u" && window.history?.replaceState) try {
		let t = new URL(window.location.href), n = t.searchParams;
		n.delete("config_entry"), n.delete("step"), n.delete("sub"), n.delete("section"), e.tab === "system" ? e.sysTab === "about" ? (n.set("tab", "about"), e.aboutSubTab && e.aboutSubTab !== "overview" && (n.set("sub", e.aboutSubTab), e.aboutSubTab === "readme" && e.readmeSectionId && n.set("section", e.readmeSectionId))) : (n.set("tab", "settings"), e.entryId && n.set("config_entry", e.entryId), e.stepId && n.set("step", e.stepId)) : e.tab && e.tab !== "overview" ? n.set("tab", e.tab) : n.delete("tab");
		let r = n.toString(), i = `${t.pathname}${r ? `?${r}` : ""}${t.hash}`;
		i !== `${window.location.pathname}${window.location.search}${window.location.hash}` && window.history.replaceState(window.history.state, "", i);
	} catch {}
}
// node_modules/lit-html/directive.js
var rc = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, ic = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), ac = class {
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
}, oc = class extends ac {
	constructor(e) {
		if (super(e), this.it = N, e.type !== rc.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === N || e == null) return this._t = void 0, this.it = e;
		if (e === M) return e;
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
oc.directiveName = "unsafeHTML", oc.resultType = 1;
var sc = ic(oc), cc = s`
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
`;
function J(e, t = "neutral") {
	return j`<span class="ha-ui-pill ${t === "neutral" ? "" : t}">${e}</span>`;
}
function lc(e) {
	return j`
    <section class="ha-hero-card gpu-layer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div>
          <div class="ha-hero-eyebrow">${e.eyebrow}</div>
          <div class="ha-hero-value">${e.value}</div>
          ${e.subtitle ? j`<div class="ha-hero-sub">${e.subtitle}</div>` : N}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${e.badge ?? N}
          ${e.actions ?? N}
        </div>
      </div>
    </section>
  `;
}
function uc(e = 4, t = 88) {
	return j`
    <div class="ha-kpi-grid" aria-busy="true" aria-label="Loading">
      ${Array.from({ length: e }).map(() => j`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function dc(e = 4, t = 44) {
	return j`
    <div style="display:flex;flex-direction:column;gap:8px" aria-busy="true">
      ${Array.from({ length: e }).map(() => j`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function Y(e) {
	return j`
    <div class="ha-ui-empty">
      <div class="ha-ui-empty-title">${e.title}</div>
      ${e.subtitle ? j`<div style="font-size:0.84rem;max-width:380px">${e.subtitle}</div>` : N}
      ${e.actionLabel && e.onAction ? j`<button class="ha-ui-btn primary" @click=${e.onAction}>${e.actionLabel}</button>` : N}
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/about-view.js
var el = s`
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
`, tl = 3e5, nl = /* @__PURE__ */ new Map();
async function rl(e, t = !1) {
	if (!e) return [];
	let n = nl.get(e);
	if (!t && n && Date.now() - n.at < tl) return n.items;
	let r = typeof AbortController < "u" ? new AbortController() : void 0, i = r ? setTimeout(() => r.abort(), 5e3) : void 0;
	try {
		let t = await fetch(`https://api.github.com/repos/${e}/issues?state=open&per_page=8`, {
			headers: { Accept: "application/vnd.github+json" },
			signal: r?.signal
		});
		if (!t.ok) throw Error(`GitHub API ${t.status}`);
		let n = (await t.json()).filter((e) => !e.pull_request);
		return nl.set(e, {
			at: Date.now(),
			items: n
		}), n;
	} catch (e) {
		if (n) return n.items;
		throw e;
	} finally {
		i !== void 0 && clearTimeout(i);
	}
}
function il(e, t, n, r, i) {
	let a = i?.locale === "de", o = e.issueTracker ? `${e.issueTracker.replace(/\/$/, "")}/new/choose` : "", s = e.githubRepo ? `https://github.com/${e.githubRepo}/releases` : "", c = tc(e.domain), l = (e) => {
		i?.onNavigateHa ? i.onNavigateHa(e) : ss(e);
	}, u = `${e.domain} v${e.version}`;
	return j`
    <div class="ha-tab-enter">
      ${lc({
		eyebrow: e.domain,
		value: e.name,
		subtitle: `${a ? "Lizenz" : "License"}: ${e.license}${e.codeowners.length ? ` • ${a ? "Betreuer" : "Maintainers"}: ${e.codeowners.join(", ")}` : ""}`,
		badge: J(`v${e.version}`, "accent"),
		actions: j`
          ${i?.onOpenSettings ? j`
                <button type="button" class="ha-ui-btn" @click=${i.onOpenSettings}>
                  ${a ? "Einstellungen" : "Settings"}
                </button>
              ` : N}
          ${o ? j`
                <a class="ha-ui-btn primary" href=${o} target="_blank" rel="noopener noreferrer">
                  ${a ? "Problem melden" : "Report Issue"}
                </a>
              ` : N}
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

      ${t.subTab === "overview" ? j`
            <div class="ha-link-grid">
              ${e.documentation ? j`
                    <a class="ha-link-tile" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Repository</span>
                      <strong>GitHub &amp; Docs ↗</strong>
                      <span class="ha-link-tile-sub">${e.githubRepo || (a ? "Dokumentation öffnen" : "Open documentation")}</span>
                    </a>
                  ` : N}
              ${s ? j`
                    <a class="ha-link-tile" href=${s} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">${a ? "Änderungen" : "Changelog"}</span>
                      <strong>${a ? "Releases & Hinweise ↗" : "Releases & Notes ↗"}</strong>
                      <span class="ha-link-tile-sub">v${e.version}</span>
                    </a>
                  ` : N}
              ${e.issueTracker ? j`
                    <a class="ha-link-tile" href=${e.issueTracker} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Support</span>
                      <strong>Issue Tracker ↗</strong>
                      <span class="ha-link-tile-sub">${a ? "Bugs & Ideen melden" : "Report bugs & features"}</span>
                    </a>
                  ` : N}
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
              ${i?.onCopyText ? j`
                    <button
                      type="button"
                      class="ha-link-tile"
                      @click=${() => i.onCopyText?.(u)}
                    >
                      <span class="ha-hero-eyebrow">${a ? "Diagnose-Info" : "Diagnostic Info"}</span>
                      <strong>${u}</strong>
                      <span class="ha-link-tile-sub">${a ? "Zum Kopieren tippen" : "Tap to copy for bug reports"}</span>
                    </button>
                  ` : j`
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
                <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" class="ha-about-owner">@FaserF</a>${e.codeowners.length ? j` (${function(e) {
		return j`${e.map((e, t) => {
			let n = e.replace(/^@/, "").trim();
			return j`${t > 0 ? ", " : ""}<a class="ha-about-owner" href=${`https://github.com/${encodeURIComponent(n)}`} target="_blank" rel="noopener noreferrer">@${n}</a>`;
		})}`;
	}(e.codeowners)})` : ""}.
              </p>
              ${e.credits.length ? j`
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
                      ${e.credits.map((e) => J(e, "neutral"))}
                    </div>
                  ` : N}
            </div>
          ` : t.subTab === "readme" ? al(e, t, n, a) : ol(e, t, o, a, r)}

      ${j`
    <footer class="ha-about-footer" data-faserf-footer>
      <div>
        <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" data-faserf-footer-profile>@FaserF ↗</a>
        <a href="https://fabiseitz.de/sponsor.html" target="_blank" rel="noopener noreferrer" data-faserf-footer-sponsor>♥ ${a ? "Unterstützen / Spenden" : "Support / Donate"}</a>
        <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" data-faserf-footer-attribution>FaserF/repo-template</a>
      </div>
      <div data-faserf-ai-notice style="margin-top:6px;opacity:0.82;">
        ${a ? "KI-Transparenz: Künstliche Intelligenz unterstützt die Entwicklung und Wartung von FaserF Open-Source-Repositories unter menschlicher Kontrolle." : "AI Transparency: Artificial intelligence assists in developing and maintaining FaserF open-source repositories under human oversight."}
      </div>
    </footer>
  `}
    </div>
  `;
}
function al(e, t, n, r) {
	if (!e.readmeSections.length) return Y({
		title: r ? "Keine README gefunden" : "No README found",
		subtitle: r ? "Lege eine README.md im Repository-Root an." : "Add a README.md to the repository root."
	});
	let i = e.readmeSections.find((e) => e.id === t.readmeSectionId) ?? e.readmeSections[0];
	return j`
    <div class="ha-subtabs" role="tablist" aria-label=${r ? "README-Kapitel" : "README chapters"}>
      ${e.readmeSections.map((e) => j`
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
        ${e.documentation ? j`
              <a class="ha-ui-btn" style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            ` : N}
      </div>
      ${sc(i.html)}
    </div>
  `;
}
function ol(e, t, n, r, i) {
	if (t.issuesLoading) return dc(4, 52);
	if (t.issuesError) return Y({
		title: r ? "GitHub-Issues konnten nicht geladen werden" : "Could not load GitHub issues",
		subtitle: t.issuesError,
		actionLabel: i ? r ? "Erneut versuchen" : "Retry" : void 0,
		onAction: i
	});
	let a = t.issues ?? [];
	return a.length ? j`
    <div class="ha-glass-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap">
        <span class="ha-hero-eyebrow">${r ? "Offene GitHub-Issues" : "Open GitHub Issues"} (${e.githubRepo})</span>
        ${i ? j`<button type="button" class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem;min-height:var(--faserf-tap-min,44px)" @click=${i}>${r ? "Aktualisieren" : "Refresh"}</button>` : N}
      </div>
      ${a.map((e) => j`
          <a class="ha-issue-row" href=${e.html_url} target="_blank" rel="noopener noreferrer">
            <div>
              <strong>#${e.number} ${e.title}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-top:3px">
                ${r ? "Erstellt am" : "Opened"} ${e.created_at.slice(0, 10)}
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              ${(e.labels ?? []).slice(0, 2).map((e) => J(e.name, "accent"))}
            </div>
          </a>
        `)}
    </div>
  ` : Y({
		title: r ? "Keine offenen Issues" : "No Open Issues",
		subtitle: e.githubRepo ? r ? `Alles sieht sauber aus in ${e.githubRepo}.` : `Everything looks clean in ${e.githubRepo}.` : r ? "Kein GitHub-Repository verknüpft." : "No GitHub repository linked.",
		actionLabel: n ? r ? "Neues Issue öffnen" : "Open New Issue" : void 0,
		onAction: n ? () => window.open(n, "_blank", "noopener,noreferrer") : void 0
	});
}
s`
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
      grid-template-columns: 300px minmax(0, 1fr);
      min-height: min(68dvh, 720px);
      height: min(72dvh, 760px);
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
      outline: none;
    }
    .ha-chat-session-list {
      flex: 1 1 auto;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      padding: 6px;
      gap: 4px;
    }
    .ha-chat-session-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
      width: 100%;
      text-align: left;
      padding: 9px 11px;
      border-radius: 12px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--primary-text-color);
      cursor: pointer;
      transition: background 140ms ease, border-color 140ms ease;
    }
    .ha-chat-session-item:hover {
      background: var(--surface-2, rgba(255, 255, 255, 0.05));
    }
    .ha-chat-session-item.active {
      background: color-mix(in srgb, var(--accent) 16%, var(--ha-ui-glass-elevated));
      border-color: color-mix(in srgb, var(--accent) 34%, var(--ha-ui-glass-border));
    }
    .ha-chat-session-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .ha-chat-session-title {
      font-size: 0.86rem;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .ha-chat-session-sub {
      font-size: 0.74rem;
      color: var(--muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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
    }
    .ha-chat-back-btn {
      display: none;
    }
    @media (max-width: 780px) {
      .ha-chat-master-detail {
        grid-template-columns: 1fr;
        height: calc(100dvh - 180px - env(safe-area-inset-bottom, 0px));
        min-height: 420px;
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
      max-width: min(88%, 680px);
      padding: 11px 14px;
      border-radius: 16px;
      border: 1px solid var(--ha-ui-glass-border);
      background: var(--ha-ui-glass-bg);
      backdrop-filter: var(--ha-ui-glass-blur);
      -webkit-backdrop-filter: var(--ha-ui-glass-blur);
      animation: ha-tab-enter 220ms var(--ha-ui-spring) both;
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
      font-size: 0.8rem;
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
      outline: none;
    }
  `;
// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/styles.js
var sl = s`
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
// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/api.js
function cl(e, t) {
	if (!e) return !1;
	let n = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)]);
	for (let r of n) {
		let n = e[r], i = t[r];
		if (n !== i && JSON.stringify(n ?? null) !== JSON.stringify(i ?? null)) return !0;
	}
	return !1;
}
function ll(e) {
	let t = {};
	for (let n of e?.data_schema ?? []) {
		let e = n.description?.suggested_value;
		e === void 0 ? n.default === void 0 ? n.type === "boolean" || n.selector?.boolean !== void 0 ? t[n.name] = !1 : n.selector?.select?.multiple ? t[n.name] = [] : t[n.name] = "" : t[n.name] = n.default : t[n.name] = e;
	}
	return t;
}
function ul(e) {
	return (e?.locale?.language || e?.language || "en").toLowerCase();
}
function dl(e, t) {
	return e === "de" || e === "en" ? e : ul(t).startsWith("de") ? "de" : "en";
}
function eu(e, t, n) {
	if (n) return n[`component.${e}.options.${t}`] || n[`component.${e}.config.${t}`];
}
function tu(e, t, n, r = "en") {
	let i = eu(e, `error.${t}`, n);
	if (i) return i;
	let a = {
		cannot_connect: ["Failed to connect.", "Verbindung fehlgeschlagen."],
		invalid_auth: ["Invalid authentication credentials.", "Ungültige Zugangsdaten."],
		unknown: ["Unexpected error occurred.", "Ein unerwarteter Fehler ist aufgetreten."]
	}[t];
	return a ? r === "de" ? a[1] : a[0] : t.replace(/_/g, " ");
}
function nu(e, t, n, r = "en") {
	return t ? eu(e, `abort.${t}`, n) || (t === "already_configured" ? r === "de" ? "Dieser Dienst ist bereits eingerichtet." : "This service is already configured." : t.replace(/_/g, " ")) : r === "de" ? "Der Konfigurationsdialog wurde beendet." : "The configuration flow ended.";
}
async function ru(e, t) {
	if (!e.callWS) return {};
	let n = ul(e) || "en", r = (r) => e.callWS({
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
async function iu(e, t, n, r) {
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
	let o = r?.liveTranslations !== void 0 && Object.keys(r.liveTranslations).length > 0 ? Promise.resolve(r.liveTranslations) : ru(e, t), [s, c] = await Promise.all([e.callApi("POST", "config/config_entries/options/flow", { handler: a.entry_id }), o]), l = ll(s);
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
async function au(e, t, n, r) {
	let i = r ? ou(r, n) : n;
	return e.callApi("POST", `config/config_entries/options/flow/${t}`, i);
}
function ou(e, t) {
	let n = {}, r = new Map(e.map((e) => [e.name, e]));
	for (let [e, i] of Object.entries(t)) (!r.get(e)?.optional || i !== "" && i != null) && (n[e] = i);
	return n;
}
async function su(e, t) {
	await e.callApi("POST", `config/config_entries/entry/${encodeURIComponent(t)}/reload`);
}
// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/fields.js
function cu(e) {
	return e.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function lu(e, t, n, r, i) {
	let a = t ? n?.fieldDocs?.steps?.[t] : void 0, o = r && t ? i?.[`component.${r}.options.step.${t}.data.${e}`] || i?.[`component.${r}.config.step.${t}.data.${e}`] : void 0, s = r && t ? i?.[`component.${r}.options.step.${t}.data_description.${e}`] || i?.[`component.${r}.config.step.${t}.data_description.${e}`] : void 0;
	return {
		label: o || a?.data?.[e] || n?.fieldDocs?.flatLabels?.[e] || cu(e),
		description: s || a?.dataDescriptions?.[e] || n?.fieldDocs?.flatDescriptions?.[e] || void 0
	};
}
function uu(e, t, n, r, i) {
	if (!n) return N;
	let a = r === "de", o = i?.meta, s = [`${a ? "Typ" : "Type"}: ${e.type || "custom"}`];
	e.default !== void 0 && e.default !== "" && s.push(`${a ? "Standard" : "Default"}: ${String(e.default)}`);
	let c = e.selector?.number?.min ?? e.valueMin, l = e.selector?.number?.max ?? e.valueMax;
	return (c !== void 0 || l !== void 0) && s.push(`${a ? "Bereich" : "Range"}: ${c ?? "—"} .. ${l ?? "—"}`), j`
    <div class="ha-cfg-info-box">
      <div>${t || (a ? "Keine detaillierte Beschreibung für diese Einstellung hinterlegt." : "No detailed inline description configured for this setting.")}</div>
      <div style="font-size:0.72rem;color:var(--muted);margin-top:5px">${s.join(" • ")}</div>
      <div class="ha-cfg-info-links">
        ${i?.onOpenReadme && o?.readmeConfigSectionId ? j`
              <button
                type="button"
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                @click=${() => i.onOpenReadme?.(o.readmeConfigSectionId)}
              >
                ${a ? "README & Konfig öffnen" : "Open README & Config"}
              </button>
            ` : N}
        ${o?.documentation ? j`
              <a
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem;min-height:var(--faserf-tap-min,44px)"
                href=${o.documentation}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Docs ↗
              </a>
            ` : N}
      </div>
    </div>
  `;
}
function du(e, t, n, r) {
	if (!r) return N;
	let i = n === "de" ? "Details & Dokumentation anzeigen" : "Show setting details & documentation";
	return j`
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
function X(e, t) {
	return j`<span class="ha-cfg-label">${e}${t.required === !0 && !t.optional ? j`<span class="ha-cfg-req" aria-hidden="true">*</span>` : N}</span>`;
}
function ed(e, t, n, r, i, a, o) {
	let s = o?.meta?.domain ?? "", c = dl(o?.locale, o?.hass), l = c === "de", { label: u, description: d } = lu(e.name, r, o?.meta, s, n.liveTranslations), f = !!n.openInfoKeys?.[e.name], p = du(e.name, f, c, o?.onToggleInfo), m = uu(e, d, f, c, o), h = i ? tu(s, i, n.liveTranslations, c) : void 0, g = h ? j`<div class="ha-cfg-err" role="alert">${h}</div>` : N, _ = h ? "true" : "false";
	if (e.type === "boolean" || e.selector?.boolean !== void 0) return j`
      <div class="ha-cfg-toggle-card">
        <div class="ha-cfg-toggle-top">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">
            ${X(u, e)}
            ${p}
          </div>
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
        ${m}
        ${g}
      </div>
    `;
	let v = e.selector?.select, y = e.options ?? v?.options;
	if (y) {
		let n = Array.isArray(y) ? y.map((e) => Array.isArray(e) ? [String(e[0]), String(e[1])] : e && typeof e == "object" && "value" in e ? [String(e.value), String(e.label ?? e.value)] : [String(e), String(e)]) : Object.entries(y).map(([e, t]) => [e, String(t)]);
		if (v?.multiple) {
			let r = Array.isArray(t) ? t.map(String) : [];
			return j`
        <div class="ha-cfg-field">
          <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
          ${m}
          <div class="ha-cfg-pills">
            ${n.map(([t, n]) => {
				let i = r.includes(t);
				return j`
                <button
                  type="button"
                  class="ha-cfg-pill-opt ${i ? "active" : ""}"
                  aria-pressed=${i ? "true" : "false"}
                  @click=${() => {
					let n = i ? r.filter((e) => e !== t) : [...r, t];
					a(e.name, n);
				}}
                >
                  ${n}
                </button>
              `;
			})}
          </div>
          ${g}
        </div>
      `;
		}
		if (n.length > 0 && n.length <= 4) {
			let r = String(t ?? "");
			return j`
        <div class="ha-cfg-field">
          <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
          ${m}
          <div class="ha-cfg-pills">
            ${n.map(([t, n]) => j`
                <button
                  type="button"
                  class="ha-cfg-pill-opt ${r === t ? "active" : ""}"
                  aria-pressed=${r === t ? "true" : "false"}
                  @click=${() => a(e.name, t)}
                >
                  ${n}
                </button>
              `)}
          </div>
          ${g}
        </div>
      `;
		}
		return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
        ${m}
        <select
          class="ha-cfg-select"
          aria-invalid=${_}
          .value=${String(t ?? "")}
          @change=${(t) => a(e.name, t.target.value)}
        >
          ${n.map(([e, n]) => j`<option value=${e} ?selected=${String(t ?? "") === e}>${n}</option>`)}
        </select>
        ${g}
      </div>
    `;
	}
	if (e.selector?.entity !== void 0 && o?.hass?.states) {
		let n = e.selector.entity?.domain, r = Array.isArray(n) ? n.map(String) : n ? [String(n)] : null, i = Object.keys(o.hass.states).filter((e) => !r || r.some((t) => e.startsWith(`${t}.`))).sort();
		return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
        ${m}
        <select
          class="ha-cfg-select"
          aria-invalid=${_}
          .value=${String(t ?? "")}
          @change=${(t) => a(e.name, t.target.value)}
        >
          <option value="">${l ? "— Entität wählen —" : "— Select Entity —"}</option>
          ${i.map((e) => {
			let n = o.hass?.states?.[e]?.attributes?.friendly_name;
			return j`<option value=${e} ?selected=${String(t ?? "") === e}>${n ? `${n} (${e})` : e}</option>`;
		})}
        </select>
        ${g}
      </div>
    `;
	}
	let b = e.selector?.number;
	if (e.type === "integer" || e.type === "float" || b) {
		let n = b?.min ?? e.valueMin, r = b?.max ?? e.valueMax, i = b?.step ?? (e.type === "float" ? .1 : 1), o = b?.unit_of_measurement, s = n !== void 0 && r !== void 0 && r > n, c = Number(t ?? n ?? 0);
		return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${X(`${u}${o ? ` (${o})` : ""}`, e)}${p}</div>
        ${m}
        <div class="ha-cfg-range-row">
          ${s ? j`
                <input
                  type="range"
                  min=${n}
                  max=${r}
                  step=${i}
                  .value=${String(c)}
                  @input=${(t) => a(e.name, Number(t.target.value))}
                />
              ` : N}
          <input
            class="ha-cfg-input"
            aria-invalid=${_}
            style=${s ? "max-width:110px" : ""}
            type="number"
            min=${n ?? N}
            max=${r ?? N}
            step=${i}
            .value=${String(t ?? "")}
            @input=${(t) => {
			let n = t.target.value;
			a(e.name, n === "" ? 0 : Number(n));
		}}
          />
        </div>
        ${g}
      </div>
    `;
	}
	if (e.selector?.object !== void 0) {
		let n = typeof t == "string" ? t : JSON.stringify(t ?? {}, null, 2), r = !1;
		if (typeof t == "string" && t.trim()) try {
			JSON.parse(t);
		} catch {
			r = !0;
		}
		return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
        ${m}
        <textarea
          class="ha-cfg-textarea"
          aria-invalid=${r || h ? "true" : "false"}
          rows="4"
          .value=${n}
          @change=${(t) => {
			let n = t.target.value;
			try {
				a(e.name, JSON.parse(n));
			} catch {
				a(e.name, n);
			}
		}}
        ></textarea>
        ${r ? j`<div class="ha-cfg-err" role="alert">${l ? "Ungültiges JSON-Format." : "Invalid JSON syntax."}</div>` : N}
        ${g}
      </div>
    `;
	}
	if (e.selector?.text?.multiline) return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
        ${m}
        <textarea
          class="ha-cfg-textarea"
          aria-invalid=${_}
          rows="3"
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}
        ></textarea>
        ${g}
      </div>
    `;
	if (e.selector?.time !== void 0) return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
        ${m}
        <input
          class="ha-cfg-input"
          aria-invalid=${_}
          type="time"
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}
        />
        ${g}
      </div>
    `;
	if (e.selector?.date !== void 0) return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
        ${m}
        <input
          class="ha-cfg-input"
          aria-invalid=${_}
          type="date"
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}
        />
        ${g}
      </div>
    `;
	let x = e.selector?.text?.type, S = x === "password" || /token|password|secret|api_key|passphrase/i.test(e.name), ee = !!n.revealedSecrets?.[e.name], C = S && !ee ? "password" : x === "url" || x === "email" ? x : "text";
	return j`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">${X(u, e)}${p}</div>
      ${m}
      <div style="display:flex;gap:6px;align-items:center">
        <input
          class="ha-cfg-input"
          aria-invalid=${_}
          type=${C}
          autocomplete=${S ? "new-password" : "off"}
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}
        />
        ${S && o?.onToggleSecret ? j`
              <button
                type="button"
                class="ha-ui-btn"
                style="min-height:var(--faserf-tap-min,44px);padding:8px 12px;font-size:0.76rem;flex-shrink:0"
                @click=${() => o.onToggleSecret?.(e.name)}
              >
                ${ee ? l ? "Verbergen" : "Hide" : l ? "Anzeigen" : "Show"}
              </button>
            ` : N}
      </div>
      ${g}
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/config-view/view.js
function td(e, t, n, r, i, a, o) {
	let s = a === "de", c = t.menu_options ?? [], l = Array.isArray(c) ? c.map((e) => [e, cu(e)]) : Object.entries(c).map(([e, t]) => [e, String(t)]);
	return j`
    <div class="ha-cfg-step-head">
      <div>
        <strong style="font-size:0.96rem">${r}</strong>
        ${i ? j`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${i}</div>` : N}
      </div>
      ${J(s ? "Aktion wählen" : "Choose Action", "accent")}
    </div>
    <div class="ha-cfg-menu-grid">
      ${l.map(([r, i]) => {
		let a = function(e, t, n, r, i) {
			return {
				label: t && eu(e, `step.${t}.menu_options.${n}`, i) || r,
				description: t ? eu(e, `step.${t}.menu_option_descriptions.${n}`, i) : void 0
			};
		}(e, t.step_id, r, i, n.liveTranslations);
		return j`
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
    ${(n.stepHistory?.length ?? 0) > 1 && o?.onBackStep ? j`
          <div class="ha-cfg-actions">
            <button type="button" class="ha-ui-btn" @click=${o.onBackStep}>
              ← ${s ? "Zurück" : "Back"}
            </button>
          </div>
        ` : N}
  `;
}
function nd(e, t, n, r, i, a, o) {
	let s = dl(o?.locale, o?.hass), c = s === "de", l = (e) => {
		o?.onNavigateHa ? o.onNavigateHa(e) : ss(e);
	}, u = it(a), d = a ? j`
        <div class="ha-cfg-appearance-bar">
          <div class="ha-cfg-appearance-meta">
            <span>${c ? "Darstellung (dieses Gerät)" : "Appearance (this device)"}</span>
          </div>
          <faserf-theme-switch
            .theme=${u.theme}
            .oled=${u.oled}
            @change=${(e) => {
		D(e.detail.theme, e.detail.oled, {
			root: a,
			persist: !0
		}), a.requestUpdate?.();
	}}
          ></faserf-theme-switch>
        </div>
      ` : N;
	if (t.loading) return j`${d}${dc(4, 54)}`;
	let f = t.entries ?? [];
	if (!f.length) return j`${d}${Y({
		title: c ? "Keine Konfigurationseinträge gefunden" : "No Config Entries Found",
		subtitle: c ? `Richte ${e} unter Einstellungen → Geräte & Dienste ein.` : `Configure ${e} in Home Assistant Settings → Devices & Services.`,
		actionLabel: c ? "HA-Integrationen öffnen" : "Open HA Integrations",
		onAction: () => l(tc(e))
	})}`;
	let p = f.find((e) => e.entry_id === t.selectedEntryId) ?? f[0], m = tc(e, p.entry_id), h = t.flow, g = h?.data_schema ?? [], _ = h?.step_id ? o?.meta?.fieldDocs?.steps?.[h.step_id] : void 0, v = function(e, t, n, r) {
		return t ? {
			title: eu(e, `step.${t}.title`, n) || r?.title,
			description: eu(e, `step.${t}.description`, n) || r?.description
		} : r ?? {};
	}(e, h?.step_id, t.liveTranslations, _), y = v.title || (h?.step_id ? cu(h.step_id) : c ? "Optionen" : "Options"), b = p.state === "loaded" ? c ? "Geladen" : "Loaded" : p.state === "setup_retry" ? c ? "Wiederholen" : "Retrying" : p.state, x = (t.stepHistory?.length ?? 0) > 1 && !!o?.onBackStep, S = typeof window < "u" ? `${window.location.origin}${window.location.pathname}?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}` : `?tab=settings&config_entry=${encodeURIComponent(p.entry_id)}`;
	return j`
    <div class="ha-tab-enter">
      ${d}
      ${lc({
		eyebrow: c ? `Integrationseinstellungen • ${e}` : `Integration Settings • ${e}`,
		value: p.title || e,
		subtitle: `${c ? "Status" : "Entry state"}: ${b}${h?.step_id ? ` • ${c ? "Schritt" : "Step"}: ${y}` : ""}`,
		badge: J(b, p.state === "loaded" ? "pos" : "warn"),
		actions: j`
          ${o?.onReloadEntry ? j`
                <button
                  type="button"
                  class="ha-ui-btn"
                  ?disabled=${t.reloadingEntry}
                  @click=${() => o.onReloadEntry?.(p.entry_id)}
                >
                  ${t.reloadingEntry ? c ? "Lädt neu…" : "Reloading…" : c ? "Neu laden" : "Reload Entry"}
                </button>
              ` : N}
          ${o?.onCopyDeepLink ? j`
                <button
                  type="button"
                  class="ha-ui-btn"
                  title=${c ? "Direktlink zu diesen Einstellungen kopieren" : "Copy direct link to these settings"}
                  @click=${() => o.onCopyDeepLink?.(S)}
                >
                  ${c ? "Link" : "Copy Link"}
                </button>
              ` : N}
          <a
            class="ha-ui-btn"
            href=${m}
            target="_top"
            @click=${(e) => {
			o?.onNavigateHa && (e.preventDefault(), l(m));
		}}
          >
            ${c ? "HA-Einstellungen ↗" : "HA Settings ↗"}
          </a>
        `
	})}

      ${f.length > 1 ? j`
            <div class="ha-glass-card">
              <label class="ha-cfg-label" for="ha-cfg-entry">${c ? "Konfigurationseintrag" : "Config Entry"}</label>
              <select
                id="ha-cfg-entry"
                class="ha-cfg-select"
                style="margin-top:6px"
                .value=${p.entry_id}
                @change=${(e) => i(e.target.value)}
              >
                ${f.map((e) => j`<option value=${e.entry_id}>${e.title}</option>`)}
              </select>
            </div>
          ` : N}

      <div class="ha-glass-card">
        ${h?.type === "create_entry" ? Y({
		title: c ? "Einstellungen gespeichert" : "Settings Saved",
		subtitle: c ? "Deine Konfigurationsänderungen wurden übernommen." : "Your configuration changes have been applied.",
		actionLabel: c ? "Optionen erneut öffnen" : "Re-open Options",
		onAction: () => i(p.entry_id)
	}) : h?.type === "show_progress" ? Y({
		title: c ? "Vorgang läuft…" : "Operation In Progress",
		subtitle: h.progress_action ? `${c ? "Schritt" : "Step"}: ${cu(h.progress_action)}` : c ? "Home Assistant wendet diese Einstellung gerade an…" : "Home Assistant is applying this configuration step…",
		actionLabel: c ? "Fortschritt prüfen" : "Check Progress",
		onAction: () => i(p.entry_id)
	}) : h?.type === "abort" ? Y({
		title: c ? "Dialog abgebrochen" : "Options Flow Aborted",
		subtitle: nu(e, h.reason, t.liveTranslations, s),
		actionLabel: c ? "Neu starten" : "Restart Flow",
		onAction: () => i(p.entry_id)
	}) : h?.type === "menu" && h.menu_options ? td(e, h, t, y, v.description, s, o) : g.length ? j`
                      <div class="ha-cfg-step-head">
                        <div>
                          <strong style="font-size:0.96rem">${y}</strong>
                          ${v.description ? j`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${v.description}</div>` : N}
                        </div>
                        <div class="ha-cfg-step-badges">
                          ${t.dirty ? J(c ? "Ungespeichert" : "Unsaved", "warn") : N}
                          ${(t.stepHistory?.length ?? 0) > 1 ? J(`${c ? "Schritt" : "Step"} ${t.stepHistory?.length}`, "accent") : N}
                        </div>
                      </div>
                      ${h?.errors?.base ? j`<div class="ha-cfg-err-banner" role="alert">${tu(e, h.errors.base, t.liveTranslations, s)}</div>` : N}
                      ${g.map((e) => ed(e, t.values[e.name], t, h?.step_id, h?.errors?.[e.name], n, o))}
                      ${t.error ? j`<div class="ha-cfg-err-banner" role="alert">${t.error}</div>` : N}
                      ${t.savedMsg ? j`<div class="ha-cfg-saved-banner">${t.savedMsg}</div>` : N}
                      <div class="ha-cfg-actions">
                        ${x ? j`
                              <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${o.onBackStep}>
                                ← ${c ? "Zurück" : "Back"}
                              </button>
                            ` : N}
                        <div class="ha-cfg-actions-right">
                          <button type="button" class="ha-ui-btn" ?disabled=${t.saving} @click=${() => i(p.entry_id)}>
                            ${c ? "Zurücksetzen" : "Reset"}
                          </button>
                          <button type="button" class="ha-ui-btn primary" ?disabled=${t.saving} @click=${r}>
                            ${t.saving ? c ? "Speichert…" : "Applying…" : c ? "Speichern & weiter" : "Save & Continue"}
                          </button>
                        </div>
                      </div>
                    ` : Y({
		title: c ? "Keine Inline-Optionen verfügbar" : "No Inline Options Available",
		subtitle: c ? "Diese Integration nutzt entitätsbasierte oder Zero-Config-Einstellungen." : "This integration uses entity-based or zero-config settings.",
		actionLabel: c ? "In HA-Einstellungen öffnen" : "Open in HA Settings",
		onAction: () => l(m)
	})}
      </div>
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/controls.js
var rd = s`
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
function id(e) {
	return j`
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
        ${e.countLabel ? J(e.countLabel, "neutral") : N}
        ${e.rightSlot ?? N}
      </div>
      ${e.chips?.length && e.onChipChange ? j`
            <div class="ha-chip-row" role="tablist">
              ${e.chips.map((t) => j`
                  <button
                    type="button"
                    class="ha-chip ${e.activeChip === t.id ? "active" : ""}"
                    @click=${() => e.onChipChange?.(t.id)}
                  >
                    ${t.label}${t.count === void 0 ? "" : ` (${t.count})`}
                  </button>
                `)}
            </div>
          ` : N}
    </div>
  `;
}
function ad(e, t = "info", n, r, i) {
	return e ? j`
    <div class="ha-toast ${t === "info" ? "" : t}" role="status" aria-live="polite">
      <span>${e}</span>
      <div style="display:flex;align-items:center;gap:6px">
        ${n && r ? j`<button class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem" @click=${r}>${n}</button>` : N}
        ${i ? j`<button class="ha-icon-btn" style="min-width:var(--faserf-tap-min,44px);min-height:var(--faserf-tap-min,44px)" aria-label="Dismiss" @click=${i}>✕</button>` : N}
      </div>
    </div>
  ` : N;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/overview-view.js
var od = s`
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
async function sd(e, t) {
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
function cd(e, t) {
	let n = e.toLowerCase();
	return n === "unavailable" || n === "unknown" || n === "error" || n === "problem" ? "neg" : n === "on" || n === "connected" || n === "ok" || n === "home" || n === "active" ? "pos" : n === "off" || n === "idle" || n === "standby" || n === "not_home" ? "neutral" : t === "update" && n === "on" ? "warn" : "accent";
}
function ld(e) {
	if (e == null) return "—";
	if (typeof e == "object") try {
		return JSON.stringify(e, null, 2);
	} catch {
		return String(e);
	}
	return String(e);
}
async function ud(e, t, n, r, i) {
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
function dd(e, t) {
	e && e.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
async function ef(e, t) {
	try {
		await navigator.clipboard?.writeText(e), t.onNotify?.(`Copied ${e}`);
	} catch {
		t.onNotify?.(e);
	}
}
function tf(e, t, n, r, i, a) {
	if (!t || !e.callService || t.state === "unavailable") return N;
	let [o] = n.split(".");
	if (o === "switch" || o === "light" || o === "input_boolean") {
		let r = t.state === "on";
		return j`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void ud(e, n, r ? "turn_off" : "turn_on", {}, a)}
      >
        ${r ? "Turn Off" : "Turn On"}
      </button>
    `;
	}
	if (o === "button" || o === "input_button") return j`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void ud(e, n, "press", {}, a)}
      >
        Press
      </button>
    `;
	if (o === "select" && Array.isArray(t.attributes?.options)) {
		let r = t.attributes.options;
		return j`
      <select
        class="ha-ov-inline-input"
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void ud(e, n, "select_option", { option: t.target.value }, a)}
      >
        ${r.map((e) => j`<option value=${e} ?selected=${e === t.state}>${e}</option>`)}
      </select>
    `;
	}
	return o === "number" ? j`
      <input
        class="ha-ov-inline-input"
        type="number"
        min=${Number(t.attributes?.min ?? 0)}
        max=${Number(t.attributes?.max ?? 100)}
        step=${Number(t.attributes?.step ?? 1)}
        .value=${t.state}
        ?disabled=${i}
        @change=${(t) => void ud(e, n, "set_value", { value: Number(t.target.value) }, a)}
      />
    ` : N;
}
function nf(e, t, n, r, i) {
	if (n.loading && !n.entities.length) return j`<div class="ha-tab-enter">${i?.headerSlot ?? N}${uc(3, 92)}</div>`;
	if (n.error) return Y({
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
	return j`
    <div class="ha-tab-enter">
      ${i?.headerSlot ?? lc({
		eyebrow: t.domain,
		value: t.name,
		subtitle: `v${t.version} • ${n.entities.length} entities across ${f || 1} device(s)`,
		badge: J(c === 0 ? "Healthy" : `${c} Attention`, c === 0 ? "pos" : "warn"),
		actions: j`
          <button class="ha-ui-btn" @click=${r.onReload}>Refresh</button>
          ${r.onOpenSettings ? j`<button class="ha-ui-btn primary" @click=${r.onOpenSettings}>Settings</button>` : N}
        `
	})}

      <div class="ha-ov-kpi-row">
        <div class="ha-ov-kpi">
          <div class="ha-hero-eyebrow">Entities</div>
          <div class="ha-ov-kpi-val">${n.entities.length}</div>
        </div>
        <div class="ha-ov-kpi">
          <div class="ha-hero-eyebrow">Devices</div>
          <div class="ha-ov-kpi-val">${f || 1}</div>
        </div>
        <div class="ha-ov-kpi">
          <div class="ha-hero-eyebrow">Active</div>
          <div class="ha-ov-kpi-val" style="color:var(--pos)">${Math.max(0, n.entities.length - c)}</div>
        </div>
        <div class="ha-ov-kpi" style="cursor:pointer" @click=${() => r.onStateChange({ onlyIssues: !n.onlyIssues })}>
          <div class="ha-hero-eyebrow">${n.onlyIssues ? "Filter: Issues" : "Issues"}</div>
          <div class="ha-ov-kpi-val" style="color:${c ? "var(--warn)" : "var(--muted)"}">${c}</div>
        </div>
      </div>

      ${i?.beforeDevicesSlot ?? N}

      ${id({
		query: n.query,
		placeholder: "Search entities, states, or IDs...",
		onQueryChange: (e) => r.onStateChange({ query: e }),
		chips: d,
		activeChip: n.platformFilter,
		onChipChange: (e) => r.onStateChange({ platformFilter: e })
	})}

      ${l.length ? Array.from(u.entries()).map(([i, o]) => {
		let s = i === "__integration__" ? void 0 : n.devices[i];
		return j`
              <div class="ha-glass-card">
                <div class="ha-ov-dev-head">
                  <div>
                    <strong style="font-size:0.96rem">${s ? s.name_by_user || s.name || s.model || "Device" : `${t.name} Entities`}</strong>
                    <div class="ha-ov-dev-meta">${(s ? [
			s.manufacturer,
			s.model,
			s.sw_version ? `FW ${s.sw_version}` : ""
		].filter(Boolean) : [`${o.length} ungrouped entity(s)`]).join(" • ") || "Integration Device"}</div>
                  </div>
                  ${J(`${o.length} entities`, "neutral")}
                </div>
                <div class="ha-ov-ent-list">
                  ${o.map((t) => {
			let i = a[t.entity_id], o = t.entity_id.split(".")[0] || "entity", s = String(i?.attributes?.friendly_name || t.name || t.original_name || t.entity_id), c = i ? String(i.state) : "unknown", l = i?.attributes?.unit_of_measurement ? ` ${i.attributes.unit_of_measurement}` : "", u = !!n.expandedEntityIds[t.entity_id], d = Object.entries(i?.attributes ?? {}).filter(([e]) => e !== "friendly_name" && e !== "icon");
			return j`
                      <div class="ha-ov-ent-row">
                        <div class="ha-ov-ent-main">
                          <div class="ha-ov-ent-info" style="cursor:pointer" @click=${(e) => dd(e.currentTarget, t.entity_id)}>
                            <div class="ha-ov-ent-name">${s}</div>
                            <div class="ha-ov-ent-id">${t.entity_id}</div>
                          </div>
                          <div class="ha-ov-ent-actions">
                            ${e ? tf(e, i, t.entity_id, o, n.busyEntityId === t.entity_id, r) : N}
                            ${J(`${c}${l}`, cd(c, o))}
                            <button
                              class="ha-ov-inline-btn"
                              title="Copy Entity ID"
                              @click=${() => void ef(t.entity_id, r)}
                            >
                              Copy ID
                            </button>
                            <button
                              class="ha-ov-inline-btn"
                              title="Open HA History & More Info"
                              @click=${(e) => dd(e.currentTarget, t.entity_id)}
                            >
                              Details
                            </button>
                            <button
                              class="ha-ov-inline-btn"
                              title="Inspect Attributes"
                              aria-expanded=${u ? "true" : "false"}
                              @click=${() => r.onStateChange({ expandedEntityIds: {
				...n.expandedEntityIds,
				[t.entity_id]: !u
			} })}
                            >
                              ${u ? "Hide Attrs" : `Attrs (${d.length})`}
                            </button>
                          </div>
                        </div>
                        ${u ? j`
                              <div class="ha-ov-attr-box">
                                ${d.length ? j`
                                      <div class="ha-ov-attr-grid">
                                        ${d.map(([e, t]) => j`
                                            <div class="ha-ov-attr-item">
                                              <span class="ha-ov-attr-k">${e}</span>
                                              <span class="ha-ov-attr-v">${ld(t)}</span>
                                            </div>
                                          `)}
                                      </div>
                                    ` : j`<div style="font-size:0.78rem;color:var(--muted)">No extra attributes reported.</div>`}
                              </div>
                            ` : N}
                      </div>
                    `;
		})}
                </div>
              </div>
            `;
	}) : Y({
		title: n.entities.length ? "No matching entities" : "No entities registered yet",
		subtitle: n.entities.length ? "Try clearing the search query or platform filter." : `Configure ${t.name} in Settings to add devices and entities.`,
		actionLabel: n.entities.length ? "Clear Filters" : r.onOpenSettings ? "Open Settings" : void 0,
		onAction: n.entities.length ? () => r.onStateChange({
			query: "",
			platformFilter: "all",
			onlyIssues: !1
		}) : r.onOpenSettings
	})}

      ${i?.afterDevicesSlot ?? N}
    </div>
  `;
}
// node_modules/@faserf/pwa-core/dist/offline-queue.js
var rf = [
	"/auth/",
	"/health",
	"logs/client",
	"telemetry"
];
function af() {
	return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `faserf-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function Z(e, t) {
	typeof globalThis.window?.dispatchEvent == "function" && typeof CustomEvent == "function" && globalThis.window.dispatchEvent(new CustomEvent(e, { detail: t }));
}
var of = class {
	constructor(e = {}) {
		this.isFlushing = !1, this.lastDecision = null, this.lastDecisionTime = 0;
		let t = e.appId || "default";
		this.storageKey = `faserf_offline_queue:${t}`, this.maxItems = e.maxItems ?? 50, this.maxRetentionMs = e.maxRetentionMs ?? 3e5, this.baseBackoffMs = e.baseBackoffMs ?? 5e3, this.maxBackoffMs = e.maxBackoffMs ?? 3e5, this.decisionCooldownMs = e.decisionCooldownMs ?? 12e4, this.excludePatterns = e.excludePatterns ?? rf;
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
			id: af(),
			url: e.url,
			method: t,
			data: r,
			params: e.params,
			headers: e.headers,
			timestamp: Date.now(),
			retries: 0,
			extendedRetention: !1
		};
		return n.push(i), this.write(n), Z("faserf:offline-queue-updated", {
			count: n.length,
			storageKey: this.storageKey
		}), i.id;
	}
	remove(e) {
		let t = this.read().filter((t) => t.id !== e);
		this.write(t), Z("faserf:offline-queue-updated", {
			count: t.length,
			storageKey: this.storageKey
		});
	}
	clear() {
		this.write([]), Z("faserf:offline-queue-updated", {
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
		r && (r.retries = (r.retries || 0) + 1, r.lastAttempt = t, this.write(n), Z("faserf:offline-queue-updated", {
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
		r && (this.write(i), Z("faserf:offline-queue-updated", {
			count: i.length,
			storageKey: this.storageKey
		}));
		for (let e of n) Z("faserf:offline-action-expired", {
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
					this.remove(i.id), n.succeeded += 1, Z("faserf:data-synchronized", {
						id: i.id,
						url: i.url,
						method: i.method
					});
				} catch (e) {
					this.incrementRetry(i.id, t);
					let r = sf(e);
					if (r === 502 || r === 503 || r === 504 || cf(e)) {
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
function sf(e) {
	if (typeof e == "object" && e) {
		let t = e;
		if (typeof t.status == "number") return t.status;
		if (typeof t.response?.status == "number") return t.response.status;
	}
	return null;
}
function cf(e) {
	return e instanceof Error ? e.code === "ERR_NETWORK" || e.name === "TypeError" || /network error|failed to fetch|load failed/i.test(e.message) : !1;
}
// node_modules/@faserf/pwa-core/dist/network-supervisor.js
var lf = class {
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
}, uf = class {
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
	}
}), Object.freeze({ type: "SKIP_WAITING" });
// node_modules/@faserf/ha-ui/dist/ha-ui/resilience.js
var df = class {
	constructor(e, t) {
		this.queue = new of({ appId: `ha-${e}` }), this.perfEngine = new uf({ storageKey: `faserf_ha_perf:${e}` }), this.supervisor = new lf({ onStatusChange: (e) => t?.(this.buildState(e)) });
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
}, ep = s`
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
`, tp = s`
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
    --primary-background-color: var(--faserf-bg, oklch(0.975 0.006 250));
    --ha-panel-background: var(--faserf-bg, oklch(0.975 0.006 250));
    --card-background-color: var(--faserf-surface, oklch(1 0 0));
    --ha-card-background: var(--faserf-surface, oklch(1 0 0));
    --primary-text-color: var(--faserf-text, oklch(0.205 0.025 258));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.42 0.024 256));
    --divider-color: var(--faserf-border, oklch(0.86 0.012 252));
  }

  :host([data-faserf-theme="dark"]),
  :host([data-faserf-theme="dark"]) {
    color-scheme: dark;
    --primary-background-color: var(--faserf-bg, oklch(0.145 0.016 255));
    --ha-panel-background: var(--faserf-bg, oklch(0.145 0.016 255));
    --card-background-color: var(--faserf-surface, oklch(0.19 0.018 255));
    --ha-card-background: var(--faserf-surface, oklch(0.19 0.018 255));
    --primary-text-color: var(--faserf-text, oklch(0.955 0.008 250));
    --secondary-text-color: var(--faserf-text-muted, oklch(0.73 0.022 255));
    --divider-color: var(--faserf-border, oklch(1 0 0 / 0.12));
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
    will-change: transform, opacity;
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
    background: var(--ha-ui-gain, #10b981);
    transition: width 360ms var(--ha-ui-spring);
  }

  .ha-sts-fill.warn {
    background: var(--warn, #f59e0b);
  }

  .ha-sts-fill.neg {
    background: var(--ha-ui-loss, #ef4444);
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
    background: var(--accent, #03a9f4);
    color: var(--accent-fg, #ffffff);
    font: inherit;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: var(--faserf-fab-shadow, 0 10px 28px rgba(3, 169, 244, 0.38));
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
`, s`
  .ha-sheet-backdrop {
    position: fixed;
    inset: 0;
    z-index: 80;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    background: rgba(0, 0, 0, 0.56);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    animation: ha-sheet-fade 160ms ease both;
  }

  .ha-sheet-panel {
    width: 100%;
    max-width: 600px;
    max-height: min(88dvh, 820px);
    display: flex;
    flex-direction: column;
    border-radius: 22px 22px 0 0;
    background: var(--ha-ui-sheet-bg, var(--surface));
    border: 1px solid var(--ha-ui-glass-border);
    border-bottom: none;
    box-shadow: var(--faserf-sheet-shadow, 0 -10px 40px rgba(0, 0, 0, 0.36));
    padding: 8px 18px calc(18px + env(safe-area-inset-bottom, 0px));
    overflow: hidden;
    animation: ha-sheet-up 240ms var(--ha-ui-spring) both;
  }

  @media (min-width: 720px) {
    .ha-sheet-backdrop {
      align-items: center;
      padding: 20px;
    }

    .ha-sheet-panel {
      width: min(620px, 100%);
      max-height: min(86vh, 780px);
      border-radius: 20px;
      border-bottom: 1px solid var(--ha-ui-glass-border);
      padding: 18px 22px 22px;
      animation: ha-modal-in 220ms var(--ha-ui-spring) both;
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
    padding-right: 2px;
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

  @keyframes ha-sheet-fade {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes ha-sheet-up {
    from { transform: translate3d(0, 32px, 0); opacity: 0.6; }
    to { transform: translate3d(0, 0, 0); opacity: 1; }
  }
`, s`
  .ha-cmd-backdrop {
    position: fixed;
    inset: 0;
    z-index: 90;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: min(12vh, 92px) 16px 20px;
    background: rgba(0, 0, 0, 0.56);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  .ha-cmd-box {
    width: min(580px, 100%);
    max-height: min(72vh, 520px);
    display: flex;
    flex-direction: column;
    border-radius: 18px;
    background: var(--ha-ui-sheet-bg, var(--surface));
    border: 1px solid var(--ha-ui-glass-border);
    box-shadow: var(--ha-ui-shadow-float, 0 22px 48px rgba(0, 0, 0, 0.42));
    overflow: hidden;
    animation: ha-modal-in 180ms var(--ha-ui-spring) both;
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
    outline: none;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.96rem;
    padding: 4px 0;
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
    text-align: left;
    border: none;
    border-radius: 10px;
    padding: 10px 12px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    cursor: pointer;
  }

  .ha-cmd-item:hover,
  .ha-cmd-item.active {
    background: color-mix(in srgb, var(--accent) 14%, var(--surface-2));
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
// node_modules/@faserf/ha-ui/dist/ha-ui/panel-base.js
var np, Q = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, $ = class extends I {
	constructor() {
		super(...arguments), this.narrow = !1, this._tab = "overview", this._sysTab = "config", this._toast = "", this._overview = {
			entities: [],
			devices: {},
			query: "",
			platformFilter: "all",
			expandedEntityIds: {}
		}, this._about = {
			subTab: "overview",
			readmeSectionId: "overview"
		}, this._cfg = { values: {} }, this._onLocationChanged = () => {
			this._applyRouteFromLocation(!1);
		}, this._resilienceState = {
			status: "online",
			queuedCount: 0,
			secondsToRetry: 15,
			isRetrying: !1,
			lowPerf: !1
		};
	}
	renderHomeSection() {
		return N;
	}
	renderCustomSection() {
		return N;
	}
	getDomainTabs() {
		return [];
	}
	get topBarActions() {
		return N;
	}
	get isGerman() {
		return (this.hass?.locale?.language ?? this.hass?.language ?? "").toLowerCase().startsWith("de");
	}
	get panelIcon() {
		return ei`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6M12 9v6"/></svg>`;
	}
	getOverviewSlots() {}
	_applyRouteFromLocation(e = !1) {
		let t = this.route?.path || (typeof window < "u" ? window.location.pathname : ""), n = typeof window < "u" ? window.location.search : "", r = typeof window < "u" ? window.location.hash : "", i = ec(this.repoMeta.panelConfig, n, t, r), a = !!i.entryId || /[?&](tab|view|config_entry|step)=/i.test(n) || /(config_entry=|tab=|settings|about)/i.test(r) || /\/(settings|config|about)\/?$/i.test(t);
		if (e || a) {
			let t = /[?&]tab=([a-z0-9_-]+)/i.exec(n)?.[1]?.toLowerCase(), r = this.getDomainTabs().map((e) => e.id.toLowerCase());
			this._tab = t && r.includes(t) ? t : i.tab, this._sysTab = i.sysTab, this._preferredEntryId = i.entryId, (i.aboutSubTab || i.readmeSectionId) && (this._about = {
				...this._about,
				...i.aboutSubTab ? { subTab: i.aboutSubTab } : {},
				...i.readmeSectionId ? { readmeSectionId: i.readmeSectionId } : {}
			}), !e && this.hass && this._tab === "system" && this._sysTab === "config" && !this._cfg.loading && (!this._cfg.entries || i.entryId && this._cfg.selectedEntryId !== i.entryId) && this._loadConfig(i.entryId);
		}
	}
	connectedCallback() {
		super.connectedCallback();
		let e = this.repoMeta;
		ls(this), this._about = {
			...this._about,
			readmeSectionId: e.readmeSections[0]?.id ?? "overview"
		}, this._applyRouteFromLocation(!0), typeof window < "u" && (window.addEventListener("location-changed", this._onLocationChanged), window.addEventListener("popstate", this._onLocationChanged)), this._resilience = new df(e.domain ?? "panel", (e) => {
			this._resilienceState = e, this.classList.toggle("faserf-low-perf", e.lowPerf);
		}), this._resilience.start((e) => {
			this._resilienceState = e, this.classList.toggle("faserf-low-perf", e.lowPerf);
		});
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
		(this._cfg.stepHistory ?? []).length <= 1 || this._loadConfig(this._cfg.selectedEntryId ?? this._preferredEntryId);
	}
	async _loadOverview() {
		if (this.hass) {
			this._overview = {
				...this._overview,
				loading: !0,
				error: ""
			};
			try {
				let e = await sd(this.hass, this.repoMeta.domain);
				this._overview = {
					...this._overview,
					...e
				};
			} catch (e) {
				this._overview = {
					...this._overview,
					loading: !1,
					error: e instanceof Error ? e.message : String(e)
				};
			}
		}
	}
	_syncUrl() {
		nc({
			tab: this._tab,
			sysTab: this._sysTab,
			entryId: this._tab === "system" && this._sysTab === "config" ? this._cfg.selectedEntryId ?? this._preferredEntryId : void 0,
			aboutSubTab: this._about.subTab,
			readmeSectionId: this._about.readmeSectionId
		});
	}
	_openSystem(e = "config", t) {
		this._tab = "system", this._sysTab = e, t && (this._preferredEntryId = t), this._syncUrl(), e === "config" && this.hass && (!this._cfg.entries || t) && !this._cfg.loading && this._loadConfig(t ?? this._preferredEntryId), e === "about" && this._about.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
	}
	async _loadConfig(e) {
		if (this.hass) {
			this._cfg = {
				...this._cfg,
				loading: !0,
				error: "",
				savedMsg: ""
			};
			try {
				let t = await iu(this.hass, this.repoMeta.domain, e, {
					entries: this._cfg.entries,
					liveTranslations: this._cfg.liveTranslations
				});
				this._cfg = {
					...this._cfg,
					...t
				}, this._tab === "system" && this._sysTab === "config" && this._syncUrl();
			} catch (e) {
				this._cfg = {
					...this._cfg,
					loading: !1,
					error: e instanceof Error ? e.message : String(e)
				};
			}
		}
	}
	async _saveConfig(e) {
		let t = this._cfg.flow?.flow_id;
		if (this.hass && t) {
			this._cfg = {
				...this._cfg,
				saving: !0,
				error: "",
				savedMsg: ""
			};
			try {
				let n = await au(this.hass, t, e ?? this._cfg.values, e ? void 0 : this._cfg.flow?.data_schema);
				if (n.type === "form" || n.type === "menu") {
					let e = [...this._cfg.stepHistory ?? [], n.step_id || n.type], t = n.type === "form" ? ll(n) : this._cfg.initialValues;
					this._cfg = {
						...this._cfg,
						saving: !1,
						flow: n,
						stepHistory: e,
						values: n.type === "form" ? { ...t } : this._cfg.values,
						initialValues: t,
						dirty: !1
					};
				} else this._cfg = {
					...this._cfg,
					saving: !1,
					flow: n,
					dirty: !1,
					savedMsg: this.isGerman ? "Einstellungen gespeichert." : "Settings saved."
				};
			} catch (e) {
				this._cfg = {
					...this._cfg,
					saving: !1,
					error: e instanceof Error ? e.message : String(e)
				};
			}
		}
	}
	async _reloadEntry(e) {
		if (this.hass) {
			this._cfg = {
				...this._cfg,
				reloadingEntry: !0,
				error: ""
			};
			try {
				await su(this.hass, e), this.showToast("Integration entry reloaded."), await this._loadConfig(e), await this._loadOverview();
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
		};
		try {
			let e = await rl(this.repoMeta.githubRepo);
			this._about = {
				...this._about,
				issues: e,
				issuesLoading: !1
			};
		} catch (e) {
			this._about = {
				...this._about,
				issuesLoading: !1,
				issuesError: e instanceof Error ? e.message : String(e)
			};
		}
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
		let e = this.repoMeta, t = e.panelConfig, n = t?.overviewMode !== "disabled", r = this.getDomainTabs(), i = r.length === 0 && t?.customSubpage?.enabled !== !1, a = [], o = {
			id: "overview",
			label: this.isGerman ? "Übersicht" : "Overview",
			badge: this._overview.entities.length || void 0,
			icon: ei`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
		}, s = {
			id: "custom",
			label: t?.customSubpage?.label || "Details",
			icon: ei`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.2 2.1 6.8L12 16l-6.6 4 2.1-6.8L2 9h7z"/></svg>`
		};
		n && a.push(o);
		for (let e of r) a.push({
			id: e.id,
			label: e.label,
			icon: e.icon,
			badge: e.badge
		});
		i && a.push(s);
		let c = n ? "overview" : r[0]?.id ?? "custom", l = r.find((e) => e.id === this._tab), u = this._tab === "system" ? "" : this._tab, d = this.panelIcon, f = this.topBarActions;
		return j`
      ${us({
			host: this,
			title: e.name || t?.title || e.domain,
			icon: d,
			actions: f === N ? void 0 : f,
			showBack: this._tab !== c,
			onBack: () => {
				this._tab = c, this._syncUrl();
			}
		})}
      <div class="ha-content">
        ${this._tab === "overview" && n ? j`
              ${this.renderHomeSection()}
              ${nf(this.hass, e, this._overview, this.getOverviewCallbacks(), this.getOverviewSlots())}
            ` : l ? j`${l.render()}` : this._tab === "custom" && i ? j`${this.renderCustomSection()}` : j`
                  <div class="ha-subtabs">
                    <button
                      class="ha-subtab ${this._sysTab === "config" ? "active" : ""}"
                      @click=${() => this._openSystem("config")}
                    >
                      ${this.isGerman ? "Einstellungen" : "Settings"}
                    </button>
                    <button
                      class="ha-subtab ${this._sysTab === "about" ? "active" : ""}"
                      @click=${() => this._openSystem("about")}
                    >
                      ${this.isGerman ? "Über & README" : "About & README"}
                    </button>
                  </div>
                  ${this._sysTab === "config" ? nd(e.domain, this._cfg, (e, t) => {
			let n = {
				...this._cfg.values,
				[e]: t
			};
			this._cfg = {
				...this._cfg,
				values: n,
				dirty: cl(this._cfg.initialValues, n)
			};
		}, () => void this._saveConfig(), (e) => void this._loadConfig(e), this, {
			meta: e,
			hass: this.hass,
			locale: this.isGerman ? "de" : "en",
			onToggleInfo: (e) => {
				this._cfg = {
					...this._cfg,
					openInfoKeys: {
						...this._cfg.openInfoKeys,
						[e]: !this._cfg.openInfoKeys?.[e]
					}
				};
			},
			onToggleSecret: (e) => {
				this._cfg = {
					...this._cfg,
					revealedSecrets: {
						...this._cfg.revealedSecrets,
						[e]: !this._cfg.revealedSecrets?.[e]
					}
				};
			},
			onSelectMenu: (e) => void this._saveConfig({ next_step_id: e }),
			onBackStep: () => this._goBackConfigStep(),
			onOpenReadme: (e) => {
				this._about = {
					...this._about,
					subTab: "readme",
					readmeSectionId: e
				}, this._openSystem("about");
			},
			onReloadEntry: (e) => void this._reloadEntry(e),
			onNavigateHa: (e) => ss(e),
			onCopyDeepLink: (e) => void this.copyText(e)
		}) : il(e, this._about, (e) => {
			this._about = {
				...this._about,
				...e
			}, this._syncUrl(), e.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
		}, () => void this._loadIssues(), {
			locale: this.isGerman ? "de" : "en",
			onNavigateHa: (e) => ss(e),
			onCopyText: (e) => void this.copyText(e),
			onOpenSettings: () => this._openSystem("config")
		})}
                `}
      </div>
      ${this._toast ? ad(this._toast, "info", void 0, void 0, () => {
			this._toast = "";
		}) : N}
      ${ds(a, u, (e) => {
			this._tab = e, this._syncUrl();
		}, "Navigation", {
			active: this._tab === "system",
			label: this.isGerman ? "Einstellungen & Über" : "Settings & About",
			onClick: () => this._openSystem(this._sysTab)
		})}
    `;
	}
};
np = $, np.baseStyles = [
	tp,
	os,
	cc,
	rd,
	od,
	el,
	sl,
	ep
], Q([w({ attribute: !1 })], $.prototype, "hass", void 0), Q([w({ attribute: !1 })], $.prototype, "route", void 0), Q([w({ type: Boolean })], $.prototype, "narrow", void 0), Q([T()], $.prototype, "_tab", void 0), Q([T()], $.prototype, "_sysTab", void 0), Q([T()], $.prototype, "_preferredEntryId", void 0), Q([T()], $.prototype, "_toast", void 0), Q([T()], $.prototype, "_overview", void 0), Q([T()], $.prototype, "_about", void 0), Q([T()], $.prototype, "_cfg", void 0), Q([T()], $.prototype, "_resilienceState", void 0), s`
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
`;
// node_modules/@faserf/ha-ui/dist/ha-ui/dashboard-card-base.js
var rp, ip = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, ap = class extends I {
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
			let e = it(this), t = rt(e.theme, this.hass, this);
			D(e.theme, e.oled, {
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
rp = ap, rp.styles = [tp, s`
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
    `], ip([w({ attribute: !1 })], ap.prototype, "hass", void 0), ip([T()], ap.prototype, "_config", void 0), s`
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
`;
// panel/src/views/custom-view.ts
function op(e) {
	return j`
    <div class="ha-tab-enter">
      ${lc({
		eyebrow: e.domain,
		value: e.panelConfig?.customSubpage?.label || "Details",
		subtitle: `${e.name} workspace`,
		badge: J(`v${e.version}`, "accent")
	})}
      <div class="ha-glass-card">
        <div class="ha-hero-eyebrow">Custom Subpage</div>
        <p style="margin:8px 0 0;font-size:0.86rem;color:var(--muted)">
          Customize <code>frontend/panel/src/views/custom-view.ts</code> with integration-specific controls and insights.
        </p>
      </div>
    </div>
  `;
}
// panel/src/views/home-view.ts
function sp(e, t, n, r) {
	return nf(e, t, n, r, { beforeDevicesSlot: N });
}
// panel/src/index.ts
var cp = class extends $ {
	get repoMeta() {
		return ie;
	}
	renderHomeSection() {
		return sp(this.hass, ie, this._overview, this.getOverviewCallbacks());
	}
	renderCustomSection() {
		return op(ie);
	}
}, lp = (cp.styles = [...$.baseStyles], cp);
lp = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}([e("db-infoscreen-panel")], lp);
export { lp as HaIntegrationPanel };
