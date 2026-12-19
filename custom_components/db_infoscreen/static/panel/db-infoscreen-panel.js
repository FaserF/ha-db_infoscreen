// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, ee = g ? g.emptyScript : "", te = h.reactiveElementPolyfillSupport, _ = (e, t) => e, v = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? ee : null;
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
}, y = (e, t) => !l(e, t), ne = {
	attribute: !0,
	type: String,
	converter: v,
	reflect: !1,
	useDefault: !1,
	hasChanged: y
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var b = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = ne) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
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
		return this.elementProperties.get(e) ?? ne;
	}
	static _$Ei() {
		if (this.hasOwnProperty(_("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(_("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(_("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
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
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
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
		return s(e, this.constructor.elementStyles), e;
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
			let i = (n.converter?.toAttribute === void 0 ? v : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? v : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? y)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
b.elementStyles = [], b.shadowRootOptions = { mode: "open" }, b[_("elementProperties")] = /* @__PURE__ */ new Map(), b[_("finalized")] = /* @__PURE__ */ new Map(), te?.({ ReactiveElement: b }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var x = globalThis, re = (e) => e, S = x.trustedTypes, ie = S ? S.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, ae = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, oe = "?" + C, se = `<${oe}>`, w = document, T = () => w.createComment(""), E = (e) => e === null || typeof e != "object" && typeof e != "function", D = Array.isArray, ce = (e) => D(e) || typeof e?.[Symbol.iterator] == "function", O = "[ 	\n\f\r]", k = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, le = /-->/g, ue = />/g, A = RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`, "g"), de = /'/g, et = /"/g, tt = /^(?:script|style|textarea|title)$/i, nt = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), j = nt(1), M = nt(2), N = Symbol.for("lit-noChange"), P = Symbol.for("lit-nothing"), rt = /* @__PURE__ */ new WeakMap(), F = w.createTreeWalker(w, 129);
function it(e, t) {
	if (!D(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ie === void 0 ? t : ie.createHTML(t);
}
var at = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = k;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === k ? c[1] === "!--" ? o = le : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = A) : (tt.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = A) : o = ue : o === A ? c[0] === ">" ? (o = i ?? k, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? A : c[3] === "\"" ? et : de) : o === et || o === de ? o = A : o === le || o === ue ? o = k : (o = A, i = void 0);
		let d = o === A && e[t + 1].startsWith("/>") ? " " : "";
		a += o === k ? n + se : l >= 0 ? (r.push(s), n.slice(0, l) + ae + n.slice(l) + C + d) : n + C + (l === -2 ? t : d);
	}
	return [it(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, ot = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = at(t, n);
		if (this.el = e.createElement(l, r), F.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = F.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(ae)) {
					let t = u[o++], n = i.getAttribute(e).split(C), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? ct : r[1] === "?" ? lt : r[1] === "@" ? ut : R
					}), i.removeAttribute(e);
				} else e.startsWith(C) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (tt.test(i.tagName)) {
					let e = i.textContent.split(C), t = e.length - 1;
					if (t > 0) {
						i.textContent = S ? S.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], T()), F.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], T());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === oe) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(C, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += C.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = w.createElement("template");
		return n.innerHTML = e, n;
	}
};
function I(e, t, n = e, r) {
	if (t === N) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = E(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = I(e, i._$AS(e, t.values), i, r)), t;
}
var st = class {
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
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? w).importNode(t, !0);
		F.currentNode = r;
		let i = F.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new L(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new dt(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = F.nextNode(), a++);
		}
		return F.currentNode = w, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, L = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = P, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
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
		e = I(this, e, t), E(e) ? e === P || e == null || e === "" ? (this._$AH !== P && this._$AR(), this._$AH = P) : e !== this._$AH && e !== N && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ce(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== P && E(this._$AH) ? this._$AA.nextSibling.data = e : this.T(w.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = ot.createElement(it(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new st(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = rt.get(e.strings);
		return t === void 0 && rt.set(e.strings, t = new ot(e)), t;
	}
	k(t) {
		D(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(T()), this.O(T()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = re(e).nextSibling;
			re(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, R = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = P, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = P;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = I(this, e, t, 0), (a = !E(e) || e !== this._$AH && e !== N) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = I(this, r[n + o], t, o)) === N && (s = this._$AH[o]), a ||= !E(s) || s !== this._$AH[o], s === P ? e = P : e !== P && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === P ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, ct = class extends R {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === P ? void 0 : e;
	}
}, lt = class extends R {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== P);
	}
}, ut = class extends R {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = I(this, e, t, 0) ?? P) === N) return;
		let n = this._$AH, r = e === P && n !== P || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== P && (n === P || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, dt = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		I(this, e);
	}
};
(0, x.litHtmlPolyfillSupport)?.(ot, L), (x.litHtmlVersions ??= []).push("3.3.3");
var en = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new L(t.insertBefore(T(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, z = globalThis, B = class extends b {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = en(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return N;
	}
};
B._$litElement$ = !0, B.finalized = !0, z.litElementHydrateSupport?.({ LitElement: B }), (0, z.litElementPolyfillSupport)?.({ LitElement: B }), (z.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var tn = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, nn = {
	attribute: !0,
	type: String,
	converter: v,
	reflect: !1,
	hasChanged: y
}, rn = (e = nn, t, n) => {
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
function V(e) {
	return (t, n) => typeof n == "object" ? rn(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function H(e) {
	return V({
		...e,
		state: !0,
		attribute: !1
	});
}
// \0virtual:ha-repo-meta
var U = {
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
			html: "<p>&gt; I maintain this project in my <strong>free time</strong> — bug hunting, new features, and testing on real hardware. Every donation helps keep open-source projects independent and 100% free.</p>\n<p>&lt;div align=&quot;center&quot;&gt;</p>\n<p><a href=\"https://img.shields.io/badge/Sponsor%20on-GitHub-%23EA4AAA?style=for-the-badge&amp;logo=github-sponsors&amp;logoColor=white\" target=\"_blank\" rel=\"noopener noreferrer\">![GitHub Sponsors</a>](https://github.com/sponsors/FaserF)&amp;nbsp;&amp;nbsp;</p>\n<p><a href=\"https://img.shields.io/badge/Donate%20via-PayPal-%2300457C?style=for-the-badge&amp;logo=paypal&amp;logoColor=white\" target=\"_blank\" rel=\"noopener noreferrer\">![PayPal</a>](https://paypal.me/FaserF)</p>\n<p>&lt;/div&gt;</p>\n<p>More sponsorship options: <a href=\"https://fabiseitz.de/sponsor.html\" target=\"_blank\" rel=\"noopener noreferrer\">https://fabiseitz.de/sponsor.html</a></p>"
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
}, an = [
	{
		id: "glass",
		label: "FaserF Glass"
	},
	{
		id: "oled",
		label: "OLED Dark"
	},
	{
		id: "minimal",
		label: "Minimal"
	}
], on = "faserf_ui_theme";
function sn() {
	try {
		let e = globalThis.localStorage?.getItem(on);
		if (e === "oled" || e === "minimal" || e === "glass") return e;
	} catch {}
	return "glass";
}
var cn = o`
  :host {
    --ha-ui-spring: var(--faserf-spring, cubic-bezier(0.22, 1, 0.36, 1));
    --ha-ui-spring-fast: var(--faserf-spring-fast, 180ms cubic-bezier(0.22, 1, 0.36, 1));
    --ha-ui-spring-slow: var(--faserf-spring-slow, 320ms cubic-bezier(0.19, 1, 0.22, 1));

    --ha-ui-glass-bg: var(
      --faserf-glass-bg,
      color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #1c1c1c)) 76%, transparent)
    );
    --ha-ui-glass-elevated: var(
      --faserf-glass-elevated,
      color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #1c1c1c)) 88%, transparent)
    );
    --ha-ui-glass-border: var(
      --faserf-glass-border,
      color-mix(in srgb, var(--primary-text-color, #ffffff) 11%, transparent)
    );
    --ha-ui-glass-highlight: var(
      --faserf-glass-highlight,
      inset 0 1px 0 color-mix(in srgb, var(--primary-text-color, #ffffff) 8%, transparent)
    );
    --ha-ui-glass-blur: var(--faserf-glass-blur, blur(26px) saturate(170%));
    --ha-ui-shadow-soft: var(--faserf-shadow-soft, 0 8px 28px rgba(0, 0, 0, 0.14));
    --ha-ui-shadow-float: var(--faserf-shadow-float, 0 14px 36px rgba(0, 0, 0, 0.28));
    --ha-ui-focus-ring: var(--faserf-focus-ring, 0 0 0 2px color-mix(in srgb, var(--accent, #03a9f4) 45%, transparent));
    --ha-list-padding: 8px 0;
    --ha-list-gap: 4px;
  }

  :host([data-faserf-theme="oled"]) {
    --primary-background-color: #000000;
    --ha-panel-background: #000000;
    --ha-panel-toolbar-background: rgba(10, 10, 14, 0.9);
    --card-background-color: #0a0a0e;
    --ha-card-background: #0a0a0e;
    --secondary-background-color: rgba(255, 255, 255, 0.045);
    --primary-text-color: #f8fafc;
    --secondary-text-color: #94a3b8;
    --divider-color: rgba(255, 255, 255, 0.12);
    --ha-ui-glass-bg: rgba(14, 14, 18, 0.84);
    --ha-ui-glass-elevated: rgba(20, 20, 26, 0.92);
    --ha-ui-glass-border: rgba(255, 255, 255, 0.13);
    --ha-ui-glass-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }

  :host([data-faserf-theme="minimal"]) {
    --ha-ui-glass-blur: blur(8px) saturate(110%);
    --ha-ui-glass-bg: var(--ha-card-background, var(--card-background-color, #181a1f));
    --ha-ui-glass-elevated: var(--ha-card-background, var(--card-background-color, #1e2128));
    --ha-ui-glass-highlight: none;
    --ha-ui-shadow-soft: 0 2px 10px rgba(0, 0, 0, 0.1);
    --ha-ui-shadow-float: 0 8px 24px rgba(0, 0, 0, 0.22);
    font-family: "IBM Plex Sans", var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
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
      opacity 220ms var(--ha-ui-spring),
      border-color 160ms ease,
      background-color 160ms ease,
      box-shadow 180ms ease;
  }

  @keyframes ha-tab-enter {
    from {
      opacity: 0;
      transform: translate3d(0, 8px, 0);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }

  .ha-tab-enter {
    animation: ha-tab-enter 240ms var(--ha-ui-spring) both;
  }

  @keyframes ha-modal-in {
    from {
      opacity: 0;
      transform: translate3d(0, 12px, 0) scale(0.985);
    }
    to {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ha-ui-spring,
    .ha-tab-enter,
    .ha-skeleton,
    .ha-ui-skeleton,
    .ha-ui-skeleton::after {
      animation: none !important;
      transition: none !important;
    }
  }
`, ln = o`
  :host {
    display: block;
    min-height: 100vh;
    background: var(--ha-panel-background, var(--primary-background-color, #111827));
    color: var(--primary-text-color, #f3f4f6);
    font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, -apple-system, sans-serif);
    -webkit-font-smoothing: antialiased;
    --accent: var(--primary-color, #03a9f4);
    --accent-fg: var(--text-primary-color, #ffffff);
    --surface: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    --surface-2: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    --border: var(--divider-color, rgba(127, 127, 127, 0.22));
    --muted: var(--secondary-text-color, #9ca3af);
    --pos: var(--success-color, #10b981);
    --neg: var(--error-color, #ef4444);
    --warn: var(--warning-color, #f59e0b);
    --card-radius: var(--ha-card-border-radius, 14px);
    --ha-rail-width: 224px;
  }

  * {
    box-sizing: border-box;
  }

  .ha-topbar {
    position: sticky;
    top: 0;
    z-index: 30;
    height: calc(56px + env(safe-area-inset-top, 0px));
    padding: env(safe-area-inset-top, 0px) 10px 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    background: var(--ha-panel-toolbar-background, var(--ha-ui-glass-elevated, var(--surface)));
    color: var(--app-header-text-color, var(--primary-text-color));
    border-bottom: 1px solid var(--ha-ui-glass-border, var(--border));
    backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
    -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(24px) saturate(165%));
  }

  .ha-topbar-left,
  .ha-topbar-right {
    display: flex;
    align-items: center;
    gap: 4px;
    min-width: 0;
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
    top: 46px;
    right: 0;
    z-index: 60;
    min-width: 196px;
    background: var(--ha-ui-glass-elevated, var(--surface));
    border: 1px solid var(--ha-ui-glass-border, var(--border));
    border-radius: 14px;
    box-shadow: var(--ha-ui-shadow-float, 0 10px 28px rgba(0, 0, 0, 0.28));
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
    min-width: 0;
    margin-left: 2px;
  }

  .ha-topbar-icon {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
    background: color-mix(in srgb, var(--accent) 16%, transparent);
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
    width: 40px;
    height: 40px;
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

  .ha-icon-btn:hover:not(:disabled) {
    background: var(--surface-2);
  }

  .ha-icon-btn:active:not(:disabled) {
    transform: scale(0.94);
  }

  .ha-icon-btn.active {
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 14%, transparent);
  }

  .ha-icon-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .ha-badge-dot {
    position: absolute;
    top: 7px;
    right: 7px;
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

  /* Mobile (<960px): Revera-Style Floating Thumb Dock */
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
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, 0 12px 32px rgba(0, 0, 0, 0.28));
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
    box-shadow: var(--ha-ui-glass-highlight), var(--ha-ui-shadow-float, 0 12px 32px rgba(0, 0, 0, 0.28));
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
    background: color-mix(in srgb, var(--accent) 14%, transparent);
    color: var(--accent);
  }

  .ha-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 14px max(12px, env(safe-area-inset-right, 0px)) calc(84px + env(safe-area-inset-bottom, 0px)) max(12px, env(safe-area-inset-left, 0px));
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
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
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
    left: 12px;
    right: 12px;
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
    box-shadow: var(--ha-ui-shadow-float, 0 6px 20px rgba(0, 0, 0, 0.22));
    font-size: 0.85rem;
  }

  .ha-toast.ok {
    border-left-color: var(--pos);
  }

  .ha-toast.err {
    border-left-color: var(--neg);
  }

  .ha-theme-pills {
    display: inline-flex;
    gap: 4px;
    padding: 3px;
    border-radius: 999px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border, var(--border));
  }
  .ha-theme-pill {
    border: none;
    background: transparent;
    color: var(--muted);
    font: inherit;
    font-size: 0.72rem;
    font-weight: 600;
    padding: 4px 9px;
    border-radius: 999px;
    cursor: pointer;
  }
  .ha-theme-pill.active {
    background: var(--accent);
    color: var(--accent-fg, #fff);
  }

  @media (min-width: 640px) {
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
    .ha-toast {
      left: auto;
      right: 20px;
      bottom: 20px;
      max-width: 420px;
    }
  }

  /* Desktop (>=960px): Adaptive Glass Left Navigation Rail */
  @media (min-width: 960px) {
    .ha-topbar {
      padding-left: calc(var(--ha-rail-width) + 16px);
      padding-right: 18px;
    }
    .ha-dock {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: var(--ha-rail-width);
      flex-direction: column;
      justify-content: space-between;
      align-items: stretch;
      padding: 14px 10px 16px;
      background: var(--ha-ui-glass-elevated, var(--surface));
      border-right: 1px solid var(--ha-ui-glass-border, var(--border));
      backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      -webkit-backdrop-filter: var(--ha-ui-glass-blur, blur(28px) saturate(180%));
      pointer-events: auto;
      gap: 12px;
    }
    .ha-nav-strip {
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
function un() {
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
function dn(e) {
	e.host.hasAttribute("data-faserf-theme") || function(e) {
		let t = sn();
		return e.setAttribute("data-faserf-theme", t), t;
	}(e.host);
	let t = e.showSidebarToggle ?? !0, n = e.showBack ?? !0;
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
            ` : P}
        ${n ? j`
              <button
                class="ha-icon-btn"
                title="Back to Home Assistant"
                aria-label="Back to Home Assistant"
                @click=${() => e.onBack ? e.onBack() : un()}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                </svg>
              </button>
            ` : P}
        <div class="ha-topbar-title-wrap">
          <div class="ha-topbar-icon" aria-hidden="true">${e.icon}</div>
          <h1 class="ha-topbar-title">${e.title}</h1>
        </div>
      </div>
      <div class="ha-topbar-right">${e.actions ?? P}</div>
    </header>
  `;
}
function er(e, t, n, r = "Panel sections", i) {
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
              ${e.icon ?? P}
              <span class="ha-nav-label">${e.shortLabel ?? e.label}</span>
              ${e.badge === void 0 ? P : j`<span class="ha-nav-badge">${e.badge}</span>`}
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
          ` : P}
    </div>
  `;
}
function tr(e, t = typeof window < "u" ? window.location.search : "") {
	let n = new URLSearchParams(t), r = n.get("config_entry") || void 0, i = (n.get("tab") || n.get("view") || "").toLowerCase();
	if (r || i === "settings" || i === "config") return {
		tab: "system",
		sysTab: "config",
		entryId: r
	};
	if (i === "about") return {
		tab: "system",
		sysTab: "about"
	};
	if (i === "custom" && e?.customSubpage?.enabled !== !1) return {
		tab: "custom",
		sysTab: "config"
	};
	if (i === "overview" && e?.overviewMode !== "disabled") return {
		tab: "overview",
		sysTab: "config"
	};
	let a = e?.startTab;
	return a === "settings" ? {
		tab: "system",
		sysTab: "config"
	} : a === "about" ? {
		tab: "system",
		sysTab: "about"
	} : a === "custom" && e?.customSubpage?.enabled !== !1 || e?.overviewMode === "disabled" && e?.customSubpage?.enabled !== !1 ? {
		tab: "custom",
		sysTab: "config"
	} : {
		tab: "overview",
		sysTab: "config"
	};
}
// node_modules/lit-html/directive.js
var nr = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, rr = (e) => (...t) => ({
	_$litDirective$: e,
	values: t
}), ir = class {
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
}, ar = class extends ir {
	constructor(e) {
		if (super(e), this.it = P, e.type !== nr.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === P || e == null) return this._t = void 0, this.it = e;
		if (e === N) return e;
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
ar.directiveName = "unsafeHTML", ar.resultType = 1;
var or = rr(ar), sr = o`
  .ha-glass-card {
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

  .ha-glass-card.interactive:hover {
    border-color: color-mix(in srgb, var(--accent) 42%, var(--ha-ui-glass-border));
    transform: translate3d(0, -1px, 0);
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
function W(e, t = "neutral") {
	return j`<span class="ha-ui-pill ${t === "neutral" ? "" : t}">${e}</span>`;
}
function G(e) {
	return j`
    <section class="ha-hero-card gpu-layer">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div>
          <div class="ha-hero-eyebrow">${e.eyebrow}</div>
          <div class="ha-hero-value">${e.value}</div>
          ${e.subtitle ? j`<div class="ha-hero-sub">${e.subtitle}</div>` : P}
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${e.badge ?? P}
          ${e.actions ?? P}
        </div>
      </div>
    </section>
  `;
}
function cr(e = 4, t = 88) {
	return j`
    <div class="ha-kpi-grid" aria-busy="true" aria-label="Loading">
      ${Array.from({ length: e }).map(() => j`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function lr(e = 4, t = 44) {
	return j`
    <div style="display:flex;flex-direction:column;gap:8px" aria-busy="true">
      ${Array.from({ length: e }).map(() => j`<div class="ha-ui-skeleton" style="height:${t}px"></div>`)}
    </div>
  `;
}
function K(e) {
	return j`
    <div class="ha-ui-empty">
      <div class="ha-ui-empty-title">${e.title}</div>
      ${e.subtitle ? j`<div style="font-size:0.84rem;max-width:380px">${e.subtitle}</div>` : P}
      ${e.actionLabel && e.onAction ? j`<button class="ha-ui-btn primary" @click=${e.onAction}>${e.actionLabel}</button>` : P}
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/about-view.js
var ur = o`
  .ha-subtabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 14px;
  }
  .ha-subtab {
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--muted);
    border-radius: 999px;
    padding: 6px 14px;
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 180ms var(--ha-ui-spring);
  }
  .ha-subtab.active {
    background: var(--accent);
    color: var(--accent-fg, #fff);
    border-color: transparent;
  }
  .ha-link-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 10px;
    margin-bottom: 12px;
  }
  .ha-link-tile {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
    color: var(--primary-text-color);
    text-decoration: none;
    transition: transform var(--ha-ui-spring-fast), border-color 180ms ease;
  }
  .ha-link-tile:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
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
    padding: 10px 0;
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
`;
async function dr(e) {
	if (!e) return [];
	let t = await fetch(`https://api.github.com/repos/${e}/issues?state=open&per_page=8`, { headers: { Accept: "application/vnd.github+json" } });
	if (!t.ok) throw Error(`GitHub API ${t.status}`);
	return (await t.json()).filter((e) => !e.pull_request);
}
function ei(e, t, n, r) {
	let i = e.issueTracker ? `${e.issueTracker.replace(/\/$/, "")}/new/choose` : "";
	return j`
    <div class="ha-tab-enter">
      ${G({
		eyebrow: e.domain,
		value: e.name,
		subtitle: `License: ${e.license}${e.codeowners.length ? ` • Maintainers: ${e.codeowners.join(", ")}` : ""}`,
		badge: W(`v${e.version}`, "accent"),
		actions: i ? j`
              <a class="ha-ui-btn primary" href=${i} target="_blank" rel="noopener noreferrer">
                Report Issue
              </a>
            ` : void 0
	})}

      <div class="ha-subtabs" role="tablist" aria-label="About sections">
        <button class="ha-subtab ${t.subTab === "overview" ? "active" : ""}" @click=${() => n({ subTab: "overview" })}>
          Overview & Credits
        </button>
        <button class="ha-subtab ${t.subTab === "readme" ? "active" : ""}" @click=${() => n({ subTab: "readme" })}>
          README (${e.readmeSections.length})
        </button>
        <button class="ha-subtab ${t.subTab === "issues" ? "active" : ""}" @click=${() => n({ subTab: "issues" })}>
          Open Issues ${t.issues ? `(${t.issues.length})` : ""}
        </button>
      </div>

      ${t.subTab === "overview" ? j`
            <div class="ha-link-grid">
              ${e.documentation ? j`
                    <a class="ha-link-tile" href=${e.documentation} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Repository</span>
                      <strong>GitHub & Docs ↗</strong>
                    </a>
                  ` : P}
              ${e.issueTracker ? j`
                    <a class="ha-link-tile" href=${e.issueTracker} target="_blank" rel="noopener noreferrer">
                      <span class="ha-hero-eyebrow">Support</span>
                      <strong>Issue Tracker ↗</strong>
                    </a>
                  ` : P}
              <div class="ha-link-tile">
                <span class="ha-hero-eyebrow">License</span>
                <strong>${e.license}</strong>
              </div>
            </div>

            <div class="ha-glass-card">
              <div class="ha-hero-eyebrow">Credits & Attribution</div>
              <p style="margin:8px 0 0;font-size:0.86rem;line-height:1.55">
                Powered by the
                <a href="https://github.com/FaserF/repo-template" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:600;text-decoration:none">
                  HA-UI Standard (FaserF/repo-template) ↗
                </a>
                — a unified, glassmorphic Home Assistant panel &amp; configuration framework maintained by
                <a href="https://github.com/FaserF" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:600;text-decoration:none">@FaserF</a>${e.codeowners.length ? ` (${e.codeowners.join(", ")})` : ""}.
              </p>
              ${e.credits.length ? j`
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">
                      ${e.credits.map((e) => W(e, "neutral"))}
                    </div>
                  ` : P}
            </div>
          ` : t.subTab === "readme" ? ti(e, t, n) : ni(e, t, i, r)}
    </div>
  `;
}
function ti(e, t, n) {
	if (!e.readmeSections.length) return K({
		title: "No README found",
		subtitle: "Add a README.md to the repository root."
	});
	let r = e.readmeSections.find((e) => e.id === t.readmeSectionId) ?? e.readmeSections[0];
	return j`
    <div class="ha-subtabs" aria-label="README chapters">
      ${e.readmeSections.map((e) => j`
          <button
            class="ha-subtab ${e.id === r.id ? "active" : ""}"
            @click=${() => n({ readmeSectionId: e.id })}
          >
            ${e.title}
          </button>
        `)}
    </div>
    <div class="ha-glass-card ha-md">
      <h3 style="margin:0 0 8px;font-size:1.05rem">${r.title}</h3>
      ${or(r.html)}
    </div>
  `;
}
function ni(e, t, n, r) {
	if (t.issuesLoading) return lr(4, 52);
	if (t.issuesError) return K({
		title: "Could not load GitHub issues",
		subtitle: t.issuesError,
		actionLabel: r ? "Retry" : void 0,
		onAction: r
	});
	let i = t.issues ?? [];
	return i.length ? j`
    <div class="ha-glass-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <span class="ha-hero-eyebrow">Open GitHub Issues (${e.githubRepo})</span>
        ${r ? j`<button class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem" @click=${r}>Refresh</button>` : P}
      </div>
      ${i.map((e) => j`
          <a class="ha-issue-row" href=${e.html_url} target="_blank" rel="noopener noreferrer">
            <div>
              <strong>#${e.number} ${e.title}</strong>
              <div style="font-size:0.76rem;color:var(--muted);margin-top:3px">
                Opened ${e.created_at.slice(0, 10)}
              </div>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              ${(e.labels ?? []).slice(0, 2).map((e) => W(e.name, "accent"))}
            </div>
          </a>
        `)}
    </div>
  ` : K({
		title: "No Open Issues",
		subtitle: e.githubRepo ? `Everything looks clean in ${e.githubRepo}.` : "No GitHub repository linked.",
		actionLabel: n ? "Open New Issue" : void 0,
		onAction: n ? () => window.open(n, "_blank", "noopener,noreferrer") : void 0
	});
}
o`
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
`, o`
    .ha-chat-shell {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ha-chat-feed {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 58vh;
      overflow-y: auto;
      padding: 4px 2px;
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
// node_modules/@faserf/ha-ui/dist/ha-ui/config-view.js
var ri = o`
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
    font-size: 0.81rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .ha-cfg-info-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--muted);
    font-size: 0.72rem;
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
    padding: 9px 12px;
    border-radius: 10px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    outline: none;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-cfg-input:focus,
  .ha-cfg-select:focus,
  .ha-cfg-textarea:focus {
    border-color: var(--accent);
    box-shadow: var(--ha-ui-focus-ring);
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
    width: 44px;
    height: 24px;
    flex-shrink: 0;
    cursor: pointer;
  }
  .ha-switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  .ha-switch-track {
    position: absolute;
    inset: 0;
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
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--muted);
    border-radius: 10px;
    padding: 7px 12px;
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
  }
  .ha-cfg-menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
  }
  .ha-cfg-menu-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
    padding: 14px;
    border-radius: 12px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--surface-2);
    color: var(--primary-text-color);
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 160ms ease, transform var(--ha-ui-spring-fast);
  }
  .ha-cfg-menu-card:hover {
    border-color: var(--accent);
    transform: translate3d(0, -1px, 0);
  }
  .ha-cfg-err {
    font-size: 0.77rem;
    color: var(--neg);
    margin-top: 2px;
  }
  .ha-cfg-step-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 12px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
  }
`;
function q(e) {
	let t = {};
	for (let n of e?.data_schema ?? []) {
		let e = n.description?.suggested_value;
		e === void 0 ? n.default === void 0 ? n.type === "boolean" || n.selector?.boolean !== void 0 ? t[n.name] = !1 : n.selector?.select?.multiple ? t[n.name] = [] : t[n.name] = "" : t[n.name] = n.default : t[n.name] = e;
	}
	return t;
}
async function ii(e, t, n) {
	let r = await e.callApi("GET", `config/config_entries/entry?domain=${encodeURIComponent(t)}`);
	if (!r.length) return {
		entries: [],
		flow: null,
		values: {},
		stepHistory: [],
		loading: !1
	};
	let i = r.find((e) => e.entry_id === n) ?? r[0];
	if (i.supports_options === !1) return {
		entries: r,
		selectedEntryId: i.entry_id,
		flow: null,
		values: {},
		stepHistory: [],
		loading: !1
	};
	let a = await e.callApi("POST", "config/config_entries/options/flow", { handler: i.entry_id }), o = {};
	if (e.callWS) try {
		o = (await e.callWS({
			type: "frontend/get_translations",
			category: "options",
			integration: t,
			language: e.language || "en"
		}))?.resources ?? {};
	} catch {
		o = {};
	}
	return {
		entries: r,
		selectedEntryId: i.entry_id,
		flow: a,
		stepHistory: a.step_id ? [a.step_id] : [],
		values: q(a),
		liveTranslations: o,
		loading: !1,
		error: ""
	};
}
async function ai(e, t, n) {
	return e.callApi("POST", `config/config_entries/options/flow/${t}`, n);
}
async function oi(e, t) {
	await e.callApi("POST", `config/config_entries/entry/${encodeURIComponent(t)}/reload`);
}
function J(e) {
	return e.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function si(e, t, n, r, i) {
	let a = t ? n?.fieldDocs?.steps?.[t] : void 0, o = r && t ? i?.[`component.${r}.options.step.${t}.data.${e}`] : void 0, s = r && t ? i?.[`component.${r}.options.step.${t}.data_description.${e}`] : void 0;
	return {
		label: o || a?.data?.[e] || n?.fieldDocs?.flatLabels?.[e] || J(e),
		description: s || a?.dataDescriptions?.[e] || n?.fieldDocs?.flatDescriptions?.[e] || void 0
	};
}
function ci(e, t, n, r) {
	if (!n) return P;
	let i = r?.meta, a = [`Type: ${e.type || "custom"}`];
	e.default !== void 0 && e.default !== "" && a.push(`Default: ${String(e.default)}`);
	let o = e.selector?.number?.min ?? e.valueMin, s = e.selector?.number?.max ?? e.valueMax;
	return (o !== void 0 || s !== void 0) && a.push(`Range: ${o ?? "—"} .. ${s ?? "—"}`), j`
    <div class="ha-cfg-info-box">
      <div>${t || "No detailed inline description configured for this setting."}</div>
      <div style="font-size:0.72rem;color:var(--muted);margin-top:5px">${a.join(" • ")}</div>
      <div class="ha-cfg-info-links">
        ${r?.onOpenReadme && i?.readmeConfigSectionId ? j`
              <button
                type="button"
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem"
                @click=${() => r.onOpenReadme?.(i.readmeConfigSectionId)}
              >
                Open README & Config
              </button>
            ` : P}
        ${i?.documentation ? j`
              <a
                class="ha-ui-btn"
                style="padding:4px 10px;font-size:0.74rem"
                href=${i.documentation}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Docs ↗
              </a>
            ` : P}
      </div>
    </div>
  `;
}
function li(e, t, n, r, i, a, o) {
	let s = sn(), c = a ? j`
        <div class="ha-glass-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <div class="ha-hero-eyebrow">Appearance (This Device)</div>
              <div style="font-size:0.82rem;color:var(--muted);margin-top:2px">Choose your preferred theme preset.</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${an.map((e) => j`
                  <button
                    class="ha-ui-btn ${s === e.id ? "primary" : ""}"
                    style="padding:6px 12px;font-size:0.78rem"
                    @click=${() => {
		(function(e, t) {
			try {
				globalThis.localStorage?.setItem(on, e);
			} catch {}
			return t && t.setAttribute("data-faserf-theme", e), e;
		})(e.id, a), a.requestUpdate?.();
	}}
                  >
                    ${e.label}
                  </button>
                `)}
            </div>
          </div>
        </div>
      ` : P;
	if (t.loading) return j`${c}${lr(4, 54)}`;
	let l = t.entries ?? [];
	if (!l.length) return j`${c}${K({
		title: "No Config Entries Found",
		subtitle: `Configure ${e} in Home Assistant Settings -> Devices & Services.`,
		actionLabel: "Open HA Integrations",
		onAction: () => window.parent?.location?.assign("/config/integrations")
	})}`;
	let u = l.find((e) => e.entry_id === t.selectedEntryId) ?? l[0], d = t.flow, f = d?.data_schema ?? [], p = d?.step_id ? o?.meta?.fieldDocs?.steps?.[d.step_id] : void 0, m = p?.title || (d?.step_id ? J(d.step_id) : "Options");
	return j`
    <div class="ha-tab-enter">
      ${c}
      ${G({
		eyebrow: "Integration Settings",
		value: u.title || e,
		subtitle: `Entry state: ${u.state}${d?.step_id ? ` • Step: ${m}` : ""}`,
		badge: W(u.state === "loaded" ? "Loaded" : u.state, u.state === "loaded" ? "pos" : "warn"),
		actions: j`
          ${o?.onReloadEntry ? j`
                <button
                  class="ha-ui-btn"
                  ?disabled=${t.reloadingEntry}
                  @click=${() => o.onReloadEntry?.(u.entry_id)}
                >
                  ${t.reloadingEntry ? "Reloading..." : "Reload Entry"}
                </button>
              ` : P}
          <a class="ha-ui-btn" href=${`/config/integrations/integration/${e}`} target="_top">
            HA Settings ↗
          </a>
        `
	})}

      ${l.length > 1 ? j`
            <div class="ha-glass-card">
              <label class="ha-cfg-label" for="ha-cfg-entry">Config Entry</label>
              <select
                id="ha-cfg-entry"
                class="ha-cfg-select"
                style="margin-top:6px"
                .value=${u.entry_id}
                @change=${(e) => i(e.target.value)}
              >
                ${l.map((e) => j`<option value=${e.entry_id}>${e.title}</option>`)}
              </select>
            </div>
          ` : P}

      <div class="ha-glass-card">
        ${d?.type === "create_entry" ? K({
		title: "Settings Saved",
		subtitle: "Your configuration changes have been applied.",
		actionLabel: "Re-open Options",
		onAction: () => i(u.entry_id)
	}) : d?.type === "abort" ? K({
		title: "Options Flow Aborted",
		subtitle: d.reason ? `Reason: ${d.reason}` : "The configuration flow ended.",
		actionLabel: "Restart Flow",
		onAction: () => i(u.entry_id)
	}) : d?.type === "menu" && d.menu_options ? function(e, t, n, r) {
		let i = e.menu_options ?? [], a = Array.isArray(i) ? i.map((e) => [e, J(e)]) : Object.entries(i).map(([e, t]) => [e, String(t)]);
		return j`
    <div class="ha-cfg-step-head">
      <div>
        <strong style="font-size:0.96rem">${t}</strong>
        ${n ? j`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${n}</div>` : P}
      </div>
      ${W("Choose Action", "accent")}
    </div>
    <div class="ha-cfg-menu-grid">
      ${a.map(([e, t]) => j`
          <button
            type="button"
            class="ha-cfg-menu-card"
            @click=${() => r?.onSelectMenu?.(e)}
          >
            <strong style="font-size:0.9rem">${t}</strong>
            <span style="font-size:0.75rem;color:var(--muted)">Open ${t} step →</span>
          </button>
        `)}
    </div>
  `;
	}(d, m, p?.description, o) : f.length ? j`
                    <div class="ha-cfg-step-head">
                      <div>
                        <strong style="font-size:0.96rem">${m}</strong>
                        ${p?.description ? j`<div style="font-size:0.8rem;color:var(--muted);margin-top:2px">${p.description}</div>` : P}
                      </div>
                      ${(t.stepHistory?.length ?? 0) > 1 ? W(`Step ${t.stepHistory?.length}`, "accent") : P}
                    </div>
                    ${d?.errors?.base ? j`<div class="ha-cfg-err" style="margin-bottom:10px">${d.errors.base}</div>` : P}
                    ${f.map((e) => ui(e, t.values[e.name], t, d?.step_id, d?.errors?.[e.name], n, o))}
                    ${t.error ? j`<div class="ha-cfg-err" style="margin-bottom:10px">${t.error}</div>` : P}
                    ${t.savedMsg ? j`<div style="color:var(--pos);font-size:0.84rem;margin-bottom:10px">${t.savedMsg}</div>` : P}
                    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px">
                      <button class="ha-ui-btn" ?disabled=${t.saving} @click=${() => i(u.entry_id)}>
                        Reset
                      </button>
                      <button class="ha-ui-btn primary" ?disabled=${t.saving} @click=${r}>
                        ${t.saving ? "Applying..." : "Save & Continue"}
                      </button>
                    </div>
                  ` : K({
		title: "No Inline Options Available",
		subtitle: "This integration uses entity-based or zero-config settings.",
		actionLabel: "Open in HA Settings",
		onAction: () => window.parent?.location?.assign(`/config/integrations/integration/${e}`)
	})}
      </div>
    </div>
  `;
}
function ui(e, t, n, r, i, a, o) {
	let { label: s, description: c } = si(e.name, r, o?.meta, o?.meta?.domain, n.liveTranslations), l = !!n.openInfoKeys?.[e.name], u = function(e, t, n) {
		return n ? j`
    <button
      type="button"
      class="ha-cfg-info-btn ${t ? "active" : ""}"
      title="Show setting details & documentation"
      aria-expanded=${t ? "true" : "false"}
      @click=${(t) => {
			t.preventDefault(), t.stopPropagation(), n(e);
		}}
    >
      i
    </button>
  ` : P;
	}(e.name, l, o?.onToggleInfo), d = ci(e, c, l, o), f = i ? j`<div class="ha-cfg-err">${i}</div>` : P;
	if (e.type === "boolean" || e.selector?.boolean !== void 0) return j`
      <div class="ha-cfg-toggle-card">
        <div class="ha-cfg-toggle-top">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">
            <span class="ha-cfg-label">${s}</span>
            ${u}
          </div>
          <label class="ha-switch">
            <input
              type="checkbox"
              .checked=${!!t}
              @change=${(t) => a(e.name, t.target.checked)}
            />
            <span class="ha-switch-track"></span>
          </label>
        </div>
        ${d}
        ${f}
      </div>
    `;
	let p = e.selector?.select, m = e.options ?? p?.options;
	if (m) {
		let n = Array.isArray(m) ? m.map((e) => Array.isArray(e) ? [String(e[0]), String(e[1])] : e && typeof e == "object" && "value" in e ? [String(e.value), String(e.label ?? e.value)] : [String(e), String(e)]) : Object.entries(m).map(([e, t]) => [e, String(t)]);
		if (p?.multiple) {
			let r = Array.isArray(t) ? t.map(String) : [];
			return j`
        <div class="ha-cfg-field">
          <div class="ha-cfg-label-row">
            <label class="ha-cfg-label">${s}</label>
            ${u}
          </div>
          ${d}
          <div class="ha-cfg-pills">
            ${n.map(([t, n]) => {
				let i = r.includes(t);
				return j`
                <button
                  type="button"
                  class="ha-cfg-pill-opt ${i ? "active" : ""}"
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
          ${f}
        </div>
      `;
		}
		if (n.length > 0 && n.length <= 4) {
			let r = String(t ?? "");
			return j`
        <div class="ha-cfg-field">
          <div class="ha-cfg-label-row">
            <label class="ha-cfg-label">${s}</label>
            ${u}
          </div>
          ${d}
          <div class="ha-cfg-pills">
            ${n.map(([t, n]) => j`
                <button
                  type="button"
                  class="ha-cfg-pill-opt ${r === t ? "active" : ""}"
                  @click=${() => a(e.name, t)}
                >
                  ${n}
                </button>
              `)}
          </div>
          ${f}
        </div>
      `;
		}
		return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">
          <label class="ha-cfg-label">${s}</label>
          ${u}
        </div>
        ${d}
        <select
          class="ha-cfg-select"
          .value=${String(t ?? "")}
          @change=${(t) => a(e.name, t.target.value)}
        >
          ${n.map(([e, n]) => j`<option value=${e} ?selected=${String(t ?? "") === e}>${n}</option>`)}
        </select>
        ${f}
      </div>
    `;
	}
	if (e.selector?.entity && o?.hass?.states) {
		let n = e.selector.entity.domain, r = Object.keys(o.hass.states).filter((e) => !n || e.startsWith(`${n}.`)).sort();
		return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">
          <label class="ha-cfg-label">${s}</label>
          ${u}
        </div>
        ${d}
        <select
          class="ha-cfg-select"
          .value=${String(t ?? "")}
          @change=${(t) => a(e.name, t.target.value)}
        >
          <option value="">— Select Entity —</option>
          ${r.map((e) => {
			let n = o.hass?.states?.[e]?.attributes?.friendly_name;
			return j`<option value=${e} ?selected=${String(t ?? "") === e}>${n ? `${n} (${e})` : e}</option>`;
		})}
        </select>
        ${f}
      </div>
    `;
	}
	let h = e.selector?.number;
	if (e.type === "integer" || e.type === "float" || h) {
		let n = h?.min ?? e.valueMin, r = h?.max ?? e.valueMax, i = h?.step ?? (e.type === "float" ? .1 : 1), o = h?.unit_of_measurement, c = n !== void 0 && r !== void 0 && r > n, l = Number(t ?? n ?? 0);
		return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">
          <label class="ha-cfg-label">${s}${o ? ` (${o})` : ""}</label>
          ${u}
        </div>
        ${d}
        <div class="ha-cfg-range-row">
          ${c ? j`
                <input
                  type="range"
                  min=${n}
                  max=${r}
                  step=${i}
                  .value=${String(l)}
                  @input=${(t) => a(e.name, Number(t.target.value))}
                />
              ` : P}
          <input
            class="ha-cfg-input"
            style=${c ? "max-width:110px" : ""}
            type="number"
            min=${n ?? P}
            max=${r ?? P}
            step=${i}
            .value=${String(t ?? "")}
            @input=${(t) => {
			let n = t.target.value;
			a(e.name, n === "" ? 0 : Number(n));
		}}
          />
        </div>
        ${f}
      </div>
    `;
	}
	if (e.selector?.object !== void 0) return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">
          <label class="ha-cfg-label">${s}</label>
          ${u}
        </div>
        ${d}
        <textarea
          class="ha-cfg-textarea"
          rows="4"
          .value=${typeof t == "string" ? t : JSON.stringify(t ?? {}, null, 2)}
          @change=${(t) => {
		let n = t.target.value;
		try {
			a(e.name, JSON.parse(n));
		} catch {
			a(e.name, n);
		}
	}}
        ></textarea>
        ${f}
      </div>
    `;
	if (e.selector?.text?.multiline) return j`
      <div class="ha-cfg-field">
        <div class="ha-cfg-label-row">
          <label class="ha-cfg-label">${s}</label>
          ${u}
        </div>
        ${d}
        <textarea
          class="ha-cfg-textarea"
          rows="3"
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}
        ></textarea>
        ${f}
      </div>
    `;
	let g = e.selector?.text?.type === "password" || /token|password|secret|api_key|passphrase/i.test(e.name), ee = !!n.revealedSecrets?.[e.name];
	return j`
    <div class="ha-cfg-field">
      <div class="ha-cfg-label-row">
        <label class="ha-cfg-label">${s}</label>
        ${u}
      </div>
      ${d}
      <div style="display:flex;gap:6px;align-items:center">
        <input
          class="ha-cfg-input"
          type=${g && !ee ? "password" : "text"}
          .value=${String(t ?? "")}
          @input=${(t) => a(e.name, t.target.value)}
        />
        ${g && o?.onToggleSecret ? j`
              <button
                type="button"
                class="ha-ui-btn"
                style="padding:8px 10px;font-size:0.76rem"
                @click=${() => o.onToggleSecret?.(e.name)}
              >
                ${ee ? "Hide" : "Show"}
              </button>
            ` : P}
      </div>
      ${f}
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/controls.js
var di = o`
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
    padding: 9px 12px 9px 34px;
    border-radius: 12px;
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 0.86rem;
    outline: none;
    transition: border-color 150ms ease, box-shadow 150ms ease;
  }
  .ha-search-input:focus {
    border-color: var(--accent);
    box-shadow: var(--ha-ui-focus-ring);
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
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--muted);
    border-radius: 999px;
    padding: 5px 12px;
    font: inherit;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: all 160ms var(--ha-ui-spring);
  }
  .ha-chip.active {
    background: color-mix(in srgb, var(--accent) 18%, transparent);
    color: var(--accent);
    border-color: color-mix(in srgb, var(--accent) 42%, transparent);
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
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid var(--ha-ui-glass-border);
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
    max-height: 84vh;
    overflow-y: auto;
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
function ea(e) {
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
        ${e.countLabel ? W(e.countLabel, "neutral") : P}
        ${e.rightSlot ?? P}
      </div>
      ${e.chips?.length && e.onChipChange ? j`
            <div class="ha-chip-row" role="tablist">
              ${e.chips.map((t) => j`
                  <button
                    class="ha-chip ${e.activeChip === t.id ? "active" : ""}"
                    @click=${() => e.onChipChange?.(t.id)}
                  >
                    ${t.label}${t.count === void 0 ? "" : ` (${t.count})`}
                  </button>
                `)}
            </div>
          ` : P}
    </div>
  `;
}
function ta(e, t = "info", n, r, i) {
	return e ? j`
    <div class="ha-toast ${t === "info" ? "" : t}" role="status" aria-live="polite">
      <span>${e}</span>
      <div style="display:flex;align-items:center;gap:6px">
        ${n && r ? j`<button class="ha-ui-btn" style="padding:4px 10px;font-size:0.76rem" @click=${r}>${n}</button>` : P}
        ${i ? j`<button class="ha-icon-btn" style="width:28px;height:28px" aria-label="Dismiss" @click=${i}>✕</button>` : P}
      </div>
    </div>
  ` : P;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/overview-view.js
var na = o`
  .ha-ov-kpi-row {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 8px;
    margin-bottom: 12px;
  }
  .ha-ov-kpi {
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--ha-ui-glass-bg);
    border: 1px solid var(--ha-ui-glass-border);
  }
  .ha-ov-kpi-val {
    font-size: 1.35rem;
    font-weight: 800;
    line-height: 1.15;
    margin-top: 4px;
  }
  .ha-ov-dev-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 10px;
    flex-wrap: wrap;
    padding-bottom: 10px;
    margin-bottom: 8px;
    border-bottom: 1px solid var(--ha-ui-glass-border);
  }
  .ha-ov-dev-meta {
    font-size: 0.76rem;
    color: var(--muted);
    margin-top: 2px;
  }
  .ha-ov-ent-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .ha-ov-ent-row {
    border-radius: 12px;
    background: var(--surface-2);
    border: 1px solid color-mix(in srgb, var(--ha-ui-glass-border) 75%, transparent);
    padding: 10px 12px;
    transition: border-color 150ms ease;
  }
  .ha-ov-ent-row:hover {
    border-color: color-mix(in srgb, var(--accent) 42%, var(--ha-ui-glass-border));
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
    border-top: 1px dashed var(--ha-ui-glass-border);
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
    background: var(--ha-ui-glass-bg);
    border: 1px solid color-mix(in srgb, var(--ha-ui-glass-border) 55%, transparent);
    min-width: 0;
  }
  .ha-ov-attr-k {
    font-size: 0.7rem;
    font-weight: 600;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
  .ha-ov-attr-v {
    font-size: 0.78rem;
    color: var(--primary-text-color);
    word-break: break-word;
    white-space: pre-wrap;
  }
  .ha-ov-inline-btn {
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--primary-text-color);
    border-radius: 8px;
    padding: 4px 10px;
    font: inherit;
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
  }
  .ha-ov-inline-btn:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  .ha-ov-inline-input {
    border: 1px solid var(--ha-ui-glass-border);
    background: var(--ha-ui-glass-bg);
    color: var(--primary-text-color);
    border-radius: 8px;
    padding: 4px 8px;
    font: inherit;
    font-size: 0.78rem;
    max-width: 150px;
  }
`;
async function ra(e, t) {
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
function ia(e, t) {
	let n = e.toLowerCase();
	return n === "unavailable" || n === "unknown" || n === "error" || n === "problem" ? "neg" : n === "on" || n === "connected" || n === "ok" || n === "home" || n === "active" ? "pos" : n === "off" || n === "idle" || n === "standby" || n === "not_home" ? "neutral" : t === "update" && n === "on" ? "warn" : "accent";
}
function aa(e) {
	if (e == null) return "—";
	if (typeof e == "object") try {
		return JSON.stringify(e, null, 2);
	} catch {
		return String(e);
	}
	return String(e);
}
async function Y(e, t, n, r, i) {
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
function oa(e, t) {
	e && e.dispatchEvent(new CustomEvent("hass-more-info", {
		detail: { entityId: t },
		bubbles: !0,
		composed: !0
	}));
}
async function sa(e, t) {
	try {
		await navigator.clipboard?.writeText(e), t.onNotify?.(`Copied ${e}`);
	} catch {
		t.onNotify?.(e);
	}
}
function ca(e, t, n, r, i, a) {
	if (!t || !e.callService || t.state === "unavailable") return P;
	let [o] = n.split(".");
	if (o === "switch" || o === "light" || o === "input_boolean") {
		let r = t.state === "on";
		return j`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void Y(e, n, r ? "turn_off" : "turn_on", {}, a)}
      >
        ${r ? "Turn Off" : "Turn On"}
      </button>
    `;
	}
	if (o === "button" || o === "input_button") return j`
      <button
        class="ha-ov-inline-btn"
        ?disabled=${i}
        @click=${() => void Y(e, n, "press", {}, a)}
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
        @change=${(t) => void Y(e, n, "select_option", { option: t.target.value }, a)}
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
        @change=${(t) => void Y(e, n, "set_value", { value: Number(t.target.value) }, a)}
      />
    ` : P;
}
function la(e, t, n, r, i) {
	if (n.loading && !n.entities.length) return j`<div class="ha-tab-enter">${i?.headerSlot ?? P}${cr(3, 92)}</div>`;
	if (n.error) return K({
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
      ${i?.headerSlot ?? G({
		eyebrow: t.domain,
		value: t.name,
		subtitle: `v${t.version} • ${n.entities.length} entities across ${f || 1} device(s)`,
		badge: W(c === 0 ? "Healthy" : `${c} Attention`, c === 0 ? "pos" : "warn"),
		actions: j`
          <button class="ha-ui-btn" @click=${r.onReload}>Refresh</button>
          ${r.onOpenSettings ? j`<button class="ha-ui-btn primary" @click=${r.onOpenSettings}>Settings</button>` : P}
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

      ${i?.beforeDevicesSlot ?? P}

      ${ea({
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
                  ${W(`${o.length} entities`, "neutral")}
                </div>
                <div class="ha-ov-ent-list">
                  ${o.map((t) => {
			let i = a[t.entity_id], o = t.entity_id.split(".")[0] || "entity", s = String(i?.attributes?.friendly_name || t.name || t.original_name || t.entity_id), c = i ? String(i.state) : "unknown", l = i?.attributes?.unit_of_measurement ? ` ${i.attributes.unit_of_measurement}` : "", u = !!n.expandedEntityIds[t.entity_id], d = Object.entries(i?.attributes ?? {}).filter(([e]) => e !== "friendly_name" && e !== "icon");
			return j`
                      <div class="ha-ov-ent-row">
                        <div class="ha-ov-ent-main">
                          <div class="ha-ov-ent-info" style="cursor:pointer" @click=${(e) => oa(e.currentTarget, t.entity_id)}>
                            <div class="ha-ov-ent-name">${s}</div>
                            <div class="ha-ov-ent-id">${t.entity_id}</div>
                          </div>
                          <div class="ha-ov-ent-actions">
                            ${e ? ca(e, i, t.entity_id, o, n.busyEntityId === t.entity_id, r) : P}
                            ${W(`${c}${l}`, ia(c, o))}
                            <button
                              class="ha-ov-inline-btn"
                              title="Copy Entity ID"
                              @click=${() => void sa(t.entity_id, r)}
                            >
                              Copy ID
                            </button>
                            <button
                              class="ha-ov-inline-btn"
                              title="Open HA History & More Info"
                              @click=${(e) => oa(e.currentTarget, t.entity_id)}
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
                                              <span class="ha-ov-attr-v">${aa(t)}</span>
                                            </div>
                                          `)}
                                      </div>
                                    ` : j`<div style="font-size:0.78rem;color:var(--muted)">No extra attributes reported.</div>`}
                              </div>
                            ` : P}
                      </div>
                    `;
		})}
                </div>
              </div>
            `;
	}) : K({
		title: n.entities.length ? "No matching entities" : "No entities registered yet",
		subtitle: n.entities.length ? "Try clearing the search query or platform filter." : `Configure ${t.name} in Settings to add devices and entities.`,
		actionLabel: n.entities.length ? "Clear Filters" : r.onOpenSettings ? "Open Settings" : void 0,
		onAction: n.entities.length ? () => r.onStateChange({
			query: "",
			platformFilter: "all",
			onlyIssues: !1
		}) : r.onOpenSettings
	})}

      ${i?.afterDevicesSlot ?? P}
    </div>
  `;
}
// node_modules/@faserf/ha-ui/dist/ha-ui/panel-base.js
var ua, X = function(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}, Z = class extends B {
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
		}, this._cfg = { values: {} };
	}
	renderHomeSection() {
		return P;
	}
	renderCustomSection() {
		return P;
	}
	getOverviewSlots() {}
	connectedCallback() {
		super.connectedCallback();
		let e = this.repoMeta;
		this._about = {
			...this._about,
			readmeSectionId: e.readmeSections[0]?.id ?? "overview"
		};
		let t = tr(e.panelConfig);
		this._tab = t.tab, this._sysTab = t.sysTab, this._preferredEntryId = t.entryId;
	}
	disconnectedCallback() {
		this._toastTimer !== void 0 && (window.clearTimeout(this._toastTimer), this._toastTimer = void 0), super.disconnectedCallback();
	}
	willUpdate(e) {
		e.has("hass") && this.hass && (this._tab === "system" && this._sysTab === "config" && !this._cfg.entries && !this._cfg.loading && this._loadConfig(this._preferredEntryId), this._overview.entities.length || this._overview.loading || this._overview.error || this._loadOverview());
	}
	showToast(e, t = 2600) {
		this._toast = e, this._toastTimer !== void 0 && window.clearTimeout(this._toastTimer), this._toastTimer = window.setTimeout(() => {
			this._toast = "", this._toastTimer = void 0;
		}, t);
	}
	async _loadOverview() {
		if (this.hass) {
			this._overview = {
				...this._overview,
				loading: !0,
				error: ""
			};
			try {
				let e = await ra(this.hass, this.repoMeta.domain);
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
	_openSystem(e = "config", t) {
		this._tab = "system", this._sysTab = e, e === "config" && this.hass && (!this._cfg.entries || t) && !this._cfg.loading && this._loadConfig(t ?? this._preferredEntryId), e === "about" && this._about.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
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
				let t = await ii(this.hass, this.repoMeta.domain, e);
				this._cfg = {
					...this._cfg,
					...t
				};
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
				let n = await ai(this.hass, t, e ?? this._cfg.values);
				if (n.type === "form" || n.type === "menu") {
					let e = [...this._cfg.stepHistory ?? [], n.step_id || n.type];
					this._cfg = {
						...this._cfg,
						saving: !1,
						flow: n,
						stepHistory: e,
						values: n.type === "form" ? q(n) : this._cfg.values
					};
				} else this._cfg = {
					...this._cfg,
					saving: !1,
					flow: n,
					savedMsg: "Settings saved."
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
				await oi(this.hass, e), this.showToast("Integration entry reloaded."), await this._loadConfig(e), await this._loadOverview();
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
			let e = await dr(this.repoMeta.githubRepo);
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
		let e = this.repoMeta, t = e.panelConfig, n = t?.overviewMode !== "disabled", r = t?.customSubpage?.enabled !== !1, i = [], a = {
			id: "overview",
			label: "Overview",
			badge: this._overview.entities.length || void 0,
			icon: M`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`
		}, o = {
			id: "custom",
			label: t?.customSubpage?.label || "Details",
			icon: M`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3 7h7l-5.5 4.2 2.1 6.8L12 16l-6.6 4 2.1-6.8L2 9h7z"/></svg>`
		};
		n && i.push(a), r && i.push(o);
		let s = n ? "overview" : "custom", c = this._tab === "system" ? s : this._tab, l = M`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 12h6M12 9v6"/></svg>`;
		return j`
      ${dn({
			host: this,
			title: e.name || t?.title || e.domain,
			icon: l,
			showBack: this._tab !== s,
			onBack: () => {
				this._tab = s;
			}
		})}
      <div class="ha-content">
        ${this._tab === "overview" && n ? j`
              ${this.renderHomeSection()}
              ${la(this.hass, e, this._overview, this.getOverviewCallbacks(), this.getOverviewSlots())}
            ` : this._tab === "custom" && r ? j`${this.renderCustomSection()}` : j`
                <div class="ha-subtabs">
                  <button
                    class="ha-subtab ${this._sysTab === "config" ? "active" : ""}"
                    @click=${() => this._openSystem("config")}
                  >
                    Settings
                  </button>
                  <button
                    class="ha-subtab ${this._sysTab === "about" ? "active" : ""}"
                    @click=${() => this._openSystem("about")}
                  >
                    About &amp; README
                  </button>
                </div>
                ${this._sysTab === "config" ? li(e.domain, this._cfg, (e, t) => {
			this._cfg = {
				...this._cfg,
				values: {
					...this._cfg.values,
					[e]: t
				}
			};
		}, () => void this._saveConfig(), (e) => void this._loadConfig(e), this, {
			meta: e,
			hass: this.hass,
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
			onOpenReadme: (e) => {
				this._about = {
					...this._about,
					subTab: "readme",
					readmeSectionId: e
				}, this._openSystem("about");
			},
			onReloadEntry: (e) => void this._reloadEntry(e)
		}) : ei(e, this._about, (e) => {
			this._about = {
				...this._about,
				...e
			}, e.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
		}, () => void this._loadIssues())}
              `}
      </div>
      ${this._toast ? ta(this._toast, "info", void 0, void 0, () => {
			this._toast = "";
		}) : P}
      ${er(i, c, (e) => {
			this._tab = e;
		}, "Navigation", {
			active: this._tab === "system",
			label: "Settings & About",
			onClick: () => this._openSystem(this._sysTab)
		})}
    `;
	}
};
ua = Z, ua.baseStyles = [
	cn,
	ln,
	sr,
	di,
	na,
	ur,
	ri
], X([V({ attribute: !1 })], Z.prototype, "hass", void 0), X([V({ type: Boolean })], Z.prototype, "narrow", void 0), X([H()], Z.prototype, "_tab", void 0), X([H()], Z.prototype, "_sysTab", void 0), X([H()], Z.prototype, "_preferredEntryId", void 0), X([H()], Z.prototype, "_toast", void 0), X([H()], Z.prototype, "_overview", void 0), X([H()], Z.prototype, "_about", void 0), X([H()], Z.prototype, "_cfg", void 0);
// panel/src/views/custom-view.ts
function da(e) {
	return j`
    <div class="ha-tab-enter">
      ${G({
		eyebrow: e.domain,
		value: e.panelConfig?.customSubpage?.label || "Details",
		subtitle: `${e.name} workspace`,
		badge: W(`v${e.version}`, "accent")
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
function eo(e, t, n, r) {
	return la(e, t, n, r, { beforeDevicesSlot: P });
}
// \0@oxc-project+runtime@0.163.0/helpers/esm/decorate.js
function Q(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// panel/src/index.ts
var to = class extends B {
	constructor(...e) {
		super(...e), this._tab = "overview", this._sysTab = "config", this._toast = "", this._overview = {
			entities: [],
			devices: {},
			query: "",
			platformFilter: "all",
			expandedEntityIds: {}
		}, this._about = {
			subTab: "overview",
			readmeSectionId: U.readmeSections[0]?.id ?? "overview"
		}, this._cfg = { values: {} };
	}
	connectedCallback() {
		super.connectedCallback();
		let e = tr(U.panelConfig);
		this._tab = e.tab, this._sysTab = e.sysTab, this._preferredEntryId = e.entryId;
	}
	willUpdate(e) {
		e.has("hass") && this.hass && (this._tab === "system" && this._sysTab === "config" && !this._cfg.entries && !this._cfg.loading && this._loadConfig(this._preferredEntryId), this._overview.entities.length || this._overview.loading || this._overview.error || this._loadOverview());
	}
	async _loadOverview() {
		if (this.hass) {
			this._overview = {
				...this._overview,
				loading: !0,
				error: ""
			};
			try {
				let e = await ra(this.hass, U.domain);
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
	_openSystem(e = "config", t) {
		this._tab = "system", this._sysTab = e, e === "config" && this.hass && (!this._cfg.entries || t) && !this._cfg.loading && this._loadConfig(t ?? this._preferredEntryId), e === "about" && this._about.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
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
				let t = await ii(this.hass, U.domain, e);
				this._cfg = {
					...this._cfg,
					...t
				};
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
				let n = await ai(this.hass, t, e ?? this._cfg.values);
				if (n.type === "form" || n.type === "menu") {
					let e = [...this._cfg.stepHistory ?? [], n.step_id || n.type];
					this._cfg = {
						...this._cfg,
						saving: !1,
						flow: n,
						stepHistory: e,
						values: n.type === "form" ? q(n) : this._cfg.values
					};
				} else this._cfg = {
					...this._cfg,
					saving: !1,
					flow: n,
					savedMsg: "Settings saved."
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
				await oi(this.hass, e), this._toast = "Integration entry reloaded.", await this._loadConfig(e), await this._loadOverview();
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
			let e = await dr(U.githubRepo);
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
	render() {
		let e = U.panelConfig, t = e?.overviewMode !== "disabled", n = e?.customSubpage?.enabled !== !1, r = [], i = {
			id: "overview",
			label: "Overview",
			badge: this._overview.entities.length || void 0,
			icon: M`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`
		}, a = {
			id: "custom",
			label: e?.customSubpage?.label || "Details",
			icon: M`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>`
		};
		e?.overviewMode === "subpage" ? (n && r.push(a), r.push(i)) : (t && r.push(i), n && r.push(a));
		let o = M`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>`, s = r[0]?.id ?? "overview";
		return j`
      ${dn({
			host: this,
			title: U.name,
			icon: o,
			showBack: this._tab !== s,
			onBack: () => this._tab = s
		})}
      <div class="ha-content">
        ${this._tab === "overview" && t ? eo(this.hass, U, this._overview, {
			onStateChange: (e) => this._overview = {
				...this._overview,
				...e
			},
			onReload: () => void this._loadOverview(),
			onNotify: (e) => this._toast = e,
			onOpenSettings: () => this._openSystem("config")
		}) : this._tab === "custom" && n ? da(U) : j`
                <div class="ha-subtabs">
                  <button class="ha-subtab ${this._sysTab === "config" ? "active" : ""}" @click=${() => this._openSystem("config")}>
                    Settings
                  </button>
                  <button class="ha-subtab ${this._sysTab === "about" ? "active" : ""}" @click=${() => this._openSystem("about")}>
                    About & README
                  </button>
                </div>
                ${this._sysTab === "config" ? li(U.domain, this._cfg, (e, t) => this._cfg = {
			...this._cfg,
			values: {
				...this._cfg.values,
				[e]: t
			}
		}, () => void this._saveConfig(), (e) => void this._loadConfig(e), this, {
			meta: U,
			hass: this.hass,
			onToggleInfo: (e) => this._cfg = {
				...this._cfg,
				openInfoKeys: {
					...this._cfg.openInfoKeys,
					[e]: !this._cfg.openInfoKeys?.[e]
				}
			},
			onToggleSecret: (e) => this._cfg = {
				...this._cfg,
				revealedSecrets: {
					...this._cfg.revealedSecrets,
					[e]: !this._cfg.revealedSecrets?.[e]
				}
			},
			onSelectMenu: (e) => void this._saveConfig({ next_step_id: e }),
			onOpenReadme: (e) => {
				this._about = {
					...this._about,
					subTab: "readme",
					readmeSectionId: e
				}, this._openSystem("about");
			},
			onReloadEntry: (e) => void this._reloadEntry(e)
		}) : ei(U, this._about, (e) => {
			this._about = {
				...this._about,
				...e
			}, e.subTab === "issues" && !this._about.issues && !this._about.issuesLoading && this._loadIssues();
		}, () => void this._loadIssues())}
              `}
      </div>
      ${this._toast ? ta(this._toast, "info", void 0, void 0, () => this._toast = "") : P}
      ${er(r, this._tab === "system" ? s : this._tab, (e) => this._tab = e, "Navigation", {
			active: this._tab === "system",
			label: "Settings & About",
			onClick: () => this._openSystem(this._sysTab)
		})}
    `;
	}
}, $ = (to.styles = [
	cn,
	ln,
	sr,
	di,
	na,
	ur,
	ri
], to);
Q([V({ attribute: !1 })], $.prototype, "hass", void 0), Q([H()], $.prototype, "_tab", void 0), Q([H()], $.prototype, "_sysTab", void 0), Q([H()], $.prototype, "_preferredEntryId", void 0), Q([H()], $.prototype, "_toast", void 0), Q([H()], $.prototype, "_overview", void 0), Q([H()], $.prototype, "_about", void 0), Q([H()], $.prototype, "_cfg", void 0), $ = Q([tn("db-infoscreen-panel")], $);
export { $ as HaIntegrationPanel };
