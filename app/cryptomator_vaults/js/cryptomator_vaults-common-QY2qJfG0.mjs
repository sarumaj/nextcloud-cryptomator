import { i as e, t } from "./cryptomator_vaults-rolldown-runtime-BIlKYjNY.mjs";
// node_modules/@nextcloud/files/dist/node/fileType.mjs
var n = Object.freeze({
	Folder: "folder",
	File: "file"
}), r = Object.freeze({
	NONE: 0,
	READ: 1,
	UPDATE: 2,
	CREATE: 4,
	WRITE: 4,
	DELETE: 8,
	SHARE: 16,
	ALL: 31
});
// node_modules/@nextcloud/paths/dist/index.mjs
function i(e) {
	return e && e.split("/").map(encodeURIComponent).join("/");
}
function a(e, t) {
	return e = e.replace(/\\/g, "/").replace(/\/+$/g, "").replace(/.*\//, ""), t && t !== e && e.endsWith(t) ? e.substring(0, e.length - t.length) : e;
}
function o(e) {
	e = e.replaceAll(/\\/g, "/");
	let t = e.split("/");
	return t.length <= 1 ? "." : (t.pop(), t.length === 1 && t[0] === "" ? "/" : t.join("/"));
}
function s(e) {
	let t = a(e), n = t.lastIndexOf(".");
	return n > 0 ? t.substring(n) : "";
}
function c(...e) {
	if (arguments.length < 1) return "";
	let t = e.filter((e) => e.length > 0);
	if (t.length < 1) return "";
	let n = t[t.length - 1], r = t[0].charAt(0) === "/", i = n.charAt(n.length - 1) === "/", a = t.reduce((e, t) => e.concat(t.split("/")), []), o = !r, s = a.reduce((e, t) => t === "" ? e : o ? (o = !1, e + t) : e + "/" + t, "");
	return i ? s + "/" : s;
}
// node_modules/@nextcloud/files/dist/utils/objectValidation.mjs
function l(e, t, n) {
	if (e[t] !== void 0) {
		if (n === "array") {
			if (!Array.isArray(e[t])) throw Error(`View ${t} must be an array`);
		} else if (typeof e[t] !== n) throw Error(`View ${t} must be a ${n}`);
		else if (n === "object" && (e[t] === null || Array.isArray(e[t]))) throw Error(`View ${t} must be an object`);
	}
}
function u(e) {
	return Object.prototype.toString.call(e) === "[object Date]";
}
// node_modules/@nextcloud/files/dist/node/nodeData.mjs
var d = Object.freeze({
	NEW: "new",
	FAILED: "failed",
	LOADING: "loading",
	LOCKED: "locked"
});
function f(e, t) {
	return e.match(t) !== null;
}
function p(e, t) {
	if (e.id && typeof e.id != "number" && typeof e.id != "string") throw Error("Invalid id type of value");
	if (!e.source) throw Error("Missing mandatory source");
	try {
		new URL(e.source);
	} catch {
		throw Error("Invalid source format, source must be a valid URL");
	}
	if (!e.source.startsWith("http") && !e.source.startsWith("blob:http")) throw Error("Invalid source format, only http(s) and blob URLs are supported");
	if (!e.root) throw Error("Missing mandatory root");
	if (typeof e.root != "string") throw Error("Invalid root type");
	if (!e.root.startsWith("/")) throw Error("Root must start with a leading slash");
	if (!e.source.includes(e.root)) throw Error("Root must be part of the source");
	if (f(e.source, t)) {
		let n = e.source.match(t)[0];
		if (!e.source.includes(c(n, e.root))) throw Error("The root must be relative to the service. e.g /files/emma");
	}
	if (e.displayname && typeof e.displayname != "string") throw Error("Invalid displayname type");
	if (e.mtime) {
		if (!u(e.mtime)) throw Error("Invalid mtime type");
		e.mtime = new Date(Date.prototype.getTime.call(e.mtime));
	}
	if (e.crtime) {
		if (!u(e.crtime)) throw Error("Invalid crtime type");
		e.crtime = new Date(Date.prototype.getTime.call(e.crtime));
	}
	if (!e.mime || typeof e.mime != "string" || !e.mime.match(/^[-\w.]+\/[-+\w.]+$/gi)) throw Error("Missing or invalid mandatory mime");
	if ("size" in e && typeof e.size != "number" && e.size !== void 0) throw Error("Invalid size type");
	if ("permissions" in e && e.permissions !== void 0 && !(typeof e.permissions == "number" && e.permissions >= r.NONE && e.permissions <= r.ALL)) throw Error("Invalid permissions");
	if (e.owner && e.owner !== null && typeof e.owner != "string") throw Error("Invalid owner type");
	if (e.attributes && typeof e.attributes != "object") throw Error("Invalid attributes type");
	if (e.status && !Object.values(d).includes(e.status)) throw Error("Status must be a valid NodeStatus");
}
function m(e) {
	e.mtime && typeof e.mtime == "string" && !isNaN(Date.parse(e.mtime)) && JSON.stringify(new Date(e.mtime)) === JSON.stringify(e.mtime) && (e.mtime = new Date(e.mtime)), e.crtime && typeof e.crtime == "string" && !isNaN(Date.parse(e.crtime)) && JSON.stringify(new Date(e.crtime)) === JSON.stringify(e.crtime) && (e.crtime = new Date(e.crtime));
}
function h(e) {
	if (e instanceof RegExp) return e;
	let t = e.match(/(\/?)(.+)\1([a-z]*)/i);
	if (!t) throw Error("Invalid regular expression format.");
	let n = Array.from(new Set(t[3])).filter((e) => "gimsuy".includes(e)).join("");
	return new RegExp(t[2], n);
}
// node_modules/@nextcloud/files/dist/node/node.mjs
var g = class e {
	_attributes;
	_data;
	_knownDavService = /(remote|public)\.php\/(web)?dav/i;
	readonlyAttributes = Object.entries(Object.getOwnPropertyDescriptors(e.prototype)).filter((e) => typeof e[1].get == "function" && e[0] !== "__proto__").map((e) => e[0]);
	handler = {
		set: (e, t, n) => !this.readonlyAttributes.includes(t) && Reflect.set(e, t, n),
		deleteProperty: (e, t) => !this.readonlyAttributes.includes(t) && Reflect.deleteProperty(e, t)
	};
	constructor(...[e, t]) {
		e.mime ||= "application/octet-stream", m(e), t = h(t || this._knownDavService), p(e, t), this._data = {
			...e,
			attributes: {}
		}, this._attributes = new Proxy(this._data.attributes, this.handler), this.update(e.attributes ?? {}), t && (this._knownDavService = t);
	}
	get source() {
		return this._data.source.replace(/\/$/i, "");
	}
	get encodedSource() {
		if (this.source.startsWith("blob:")) return this.source;
		let { origin: e } = new URL(this.source);
		return e + i(this.source.slice(e.length));
	}
	get basename() {
		return a(this.source);
	}
	get displayname() {
		return this._data.displayname || this.basename;
	}
	set displayname(e) {
		p({
			...this._data,
			displayname: e
		}, this._knownDavService), this._data.displayname = e;
	}
	get extension() {
		return s(this.source);
	}
	get dirname() {
		return o(this.path);
	}
	get mime() {
		return this._data.mime || "application/octet-stream";
	}
	set mime(e) {
		e ??= "application/octet-stream", p({
			...this._data,
			mime: e
		}, this._knownDavService), this._data.mime = e;
	}
	get mtime() {
		return this._data.mtime;
	}
	set mtime(e) {
		let t = {
			...this._data,
			mtime: e
		};
		p(t, this._knownDavService), this._data.mtime = t.mtime;
	}
	get crtime() {
		return this._data.crtime;
	}
	get size() {
		return this._data.size;
	}
	set size(e) {
		p({
			...this._data,
			size: e
		}, this._knownDavService), this.updateMtime(), this._data.size = e;
	}
	get attributes() {
		return this._attributes;
	}
	get permissions() {
		return this.owner === null && !this.isDavResource ? r.READ : this._data.permissions === void 0 ? r.NONE : this._data.permissions;
	}
	set permissions(e) {
		p({
			...this._data,
			permissions: e
		}, this._knownDavService), this.updateMtime(), this._data.permissions = e;
	}
	get owner() {
		return this.isDavResource ? this._data.owner : null;
	}
	get isDavResource() {
		return f(this.source, this._knownDavService);
	}
	get root() {
		return this._data.root.replace(/^(.+)\/$/, "$1");
	}
	get path() {
		let e = this.source.replace(/^blob:/, ""), t = e.indexOf("://"), n = e.slice(0, t), r = e.slice(t + 3), a = r.indexOf("/"), o = `${n}://${r.slice(0, a)}${i(r.slice(a))}`, s = new URL(o), c = decodeURIComponent(s.pathname);
		this.isDavResource && (c = c.split(this._knownDavService).pop());
		let l = c.indexOf(this.root), u = this.root.replace(/\/$/, "");
		return c.slice(l + u.length) || "/";
	}
	get fileid() {
		return typeof this._data?.id == "number" ? this._data.id : void 0;
	}
	get id() {
		if (!(this._data?.id === void 0 || typeof this._data.id == "number" && this._data.id < 0)) return String(this._data.id);
	}
	get status() {
		return this._data?.status;
	}
	set status(e) {
		p({
			...this._data,
			status: e
		}, this._knownDavService), this._data.status = e;
	}
	move(e) {
		p({
			...this._data,
			source: e
		}, this._knownDavService);
		let t = this.basename;
		this._data.source = e, this.displayname === t && this.basename !== t && (this.displayname = this.basename);
	}
	rename(e) {
		if (e.includes("/")) throw Error("Invalid basename");
		this.move(o(this.source) + "/" + e);
	}
	updateMtime() {
		this._data.mtime && (this._data.mtime = /* @__PURE__ */ new Date());
	}
	update(e) {
		for (let [t, n] of Object.entries(e)) try {
			n === void 0 ? delete this.attributes[t] : this.attributes[t] = n;
		} catch (e) {
			if (e instanceof TypeError) continue;
			throw e;
		}
	}
	clone() {
		return new this.constructor(structuredClone(this._data), this._knownDavService);
	}
	toJSON() {
		return JSON.stringify([structuredClone(this._data), this._knownDavService.toString()]);
	}
}, _ = class extends g {
	constructor(...[e, t]) {
		super(e, t);
	}
	get type() {
		return n.File;
	}
}, ee = class extends g {
	constructor(...[e, t]) {
		super({
			...e,
			mime: "httpd/unix-directory"
		}, t);
	}
	get type() {
		return n.Folder;
	}
	get extension() {
		return null;
	}
	get mime() {
		return "httpd/unix-directory";
	}
}, te = class extends EventTarget {
	dispatchTypedEvent(e, t) {
		return super.dispatchEvent(t);
	}
};
window._nc_files_scope ??= {}, window._nc_files_scope.v4_0 ??= {};
var v = window._nc_files_scope.v4_0, y = class extends te {};
function ne() {
	return v.registry ??= new y(), v.registry;
}
// node_modules/semver/internal/debug.js
var b = /* @__PURE__ */ t(((e, t) => {
	t.exports = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {};
})), re = /* @__PURE__ */ t(((e, t) => {
	t.exports = {
		MAX_LENGTH: 256,
		MAX_SAFE_COMPONENT_LENGTH: 16,
		MAX_SAFE_BUILD_LENGTH: 250,
		MAX_SAFE_INTEGER: 2 ** 53 - 1 || 
		/* istanbul ignore next */ 0x1fffffffffffff,
		RELEASE_TYPES: [
			"major",
			"premajor",
			"minor",
			"preminor",
			"patch",
			"prepatch",
			"prerelease"
		],
		SEMVER_SPEC_VERSION: "2.0.0",
		FLAG_INCLUDE_PRERELEASE: 1,
		FLAG_LOOSE: 2
	};
})), x = /* @__PURE__ */ t(((e, t) => {
	var { MAX_SAFE_COMPONENT_LENGTH: n, MAX_SAFE_BUILD_LENGTH: r, MAX_LENGTH: i } = re(), a = b();
	e = t.exports = {};
	var o = e.re = [], s = e.safeRe = [], c = e.src = [], l = e.safeSrc = [], u = e.t = {}, d = 0, f = "[a-zA-Z0-9-]", p = [
		["\\s", 1],
		["\\d", i],
		[f, r]
	], m = (e) => {
		for (let [t, n] of p) e = e.split(`${t}*`).join(`${t}{0,${n}}`).split(`${t}+`).join(`${t}{1,${n}}`);
		return e;
	}, h = (e, t, n) => {
		let r = m(t), i = d++;
		a(e, i, t), u[e] = i, c[i] = t, l[i] = r, o[i] = new RegExp(t, n ? "g" : void 0), s[i] = new RegExp(r, n ? "g" : void 0);
	};
	h("NUMERICIDENTIFIER", "0|[1-9]\\d*"), h("NUMERICIDENTIFIERLOOSE", "\\d+"), h("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${f}*`), h("MAINVERSION", `(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})\\.(${c[u.NUMERICIDENTIFIER]})`), h("MAINVERSIONLOOSE", `(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})\\.(${c[u.NUMERICIDENTIFIERLOOSE]})`), h("PRERELEASEIDENTIFIER", `(?:${c[u.NONNUMERICIDENTIFIER]}|${c[u.NUMERICIDENTIFIER]})`), h("PRERELEASEIDENTIFIERLOOSE", `(?:${c[u.NONNUMERICIDENTIFIER]}|${c[u.NUMERICIDENTIFIERLOOSE]})`), h("PRERELEASE", `(?:-(${c[u.PRERELEASEIDENTIFIER]}(?:\\.${c[u.PRERELEASEIDENTIFIER]})*))`), h("PRERELEASELOOSE", `(?:-?(${c[u.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${c[u.PRERELEASEIDENTIFIERLOOSE]})*))`), h("BUILDIDENTIFIER", `${f}+`), h("BUILD", `(?:\\+(${c[u.BUILDIDENTIFIER]}(?:\\.${c[u.BUILDIDENTIFIER]})*))`), h("FULLPLAIN", `v?${c[u.MAINVERSION]}${c[u.PRERELEASE]}?${c[u.BUILD]}?`), h("FULL", `^${c[u.FULLPLAIN]}$`), h("LOOSEPLAIN", `[v=\\s]*${c[u.MAINVERSIONLOOSE]}${c[u.PRERELEASELOOSE]}?${c[u.BUILD]}?`), h("LOOSE", `^${c[u.LOOSEPLAIN]}$`), h("GTLT", "((?:<|>)?=?)"), h("XRANGEIDENTIFIERLOOSE", `${c[u.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`), h("XRANGEIDENTIFIER", `${c[u.NUMERICIDENTIFIER]}|x|X|\\*`), h("XRANGEPLAIN", `[v=\\s]*(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:\\.(${c[u.XRANGEIDENTIFIER]})(?:${c[u.PRERELEASE]})?${c[u.BUILD]}?)?)?`), h("XRANGEPLAINLOOSE", `[v=\\s]*(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:\\.(${c[u.XRANGEIDENTIFIERLOOSE]})(?:${c[u.PRERELEASELOOSE]})?${c[u.BUILD]}?)?)?`), h("XRANGE", `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAIN]}$`), h("XRANGELOOSE", `^${c[u.GTLT]}\\s*${c[u.XRANGEPLAINLOOSE]}$`), h("COERCEPLAIN", `(^|[^\\d])(\\d{1,${n}})(?:\\.(\\d{1,${n}}))?(?:\\.(\\d{1,${n}}))?`), h("COERCE", `${c[u.COERCEPLAIN]}(?:$|[^\\d])`), h("COERCEFULL", c[u.COERCEPLAIN] + `(?:${c[u.PRERELEASE]})?(?:${c[u.BUILD]})?(?:$|[^\\d])`), h("COERCERTL", c[u.COERCE], !0), h("COERCERTLFULL", c[u.COERCEFULL], !0), h("LONETILDE", "(?:~>?)"), h("TILDETRIM", `(\\s*)${c[u.LONETILDE]}\\s+`, !0), e.tildeTrimReplace = "$1~", h("TILDE", `^${c[u.LONETILDE]}${c[u.XRANGEPLAIN]}$`), h("TILDELOOSE", `^${c[u.LONETILDE]}${c[u.XRANGEPLAINLOOSE]}$`), h("LONECARET", "(?:\\^)"), h("CARETTRIM", `(\\s*)${c[u.LONECARET]}\\s+`, !0), e.caretTrimReplace = "$1^", h("CARET", `^${c[u.LONECARET]}${c[u.XRANGEPLAIN]}$`), h("CARETLOOSE", `^${c[u.LONECARET]}${c[u.XRANGEPLAINLOOSE]}$`), h("COMPARATORLOOSE", `^${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]})$|^$`), h("COMPARATOR", `^${c[u.GTLT]}\\s*(${c[u.FULLPLAIN]})$|^$`), h("COMPARATORTRIM", `(\\s*)${c[u.GTLT]}\\s*(${c[u.LOOSEPLAIN]}|${c[u.XRANGEPLAIN]})`, !0), e.comparatorTrimReplace = "$1$2$3", h("HYPHENRANGE", `^\\s*(${c[u.XRANGEPLAIN]})\\s+-\\s+(${c[u.XRANGEPLAIN]})\\s*$`), h("HYPHENRANGELOOSE", `^\\s*(${c[u.XRANGEPLAINLOOSE]})\\s+-\\s+(${c[u.XRANGEPLAINLOOSE]})\\s*$`), h("STAR", "(<|>)?=?\\s*\\*"), h("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$"), h("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
})), ie = /* @__PURE__ */ t(((e, t) => {
	var n = Object.freeze({ loose: !0 }), r = Object.freeze({});
	t.exports = (e) => e ? typeof e == "object" ? e : n : r;
})), S = /* @__PURE__ */ t(((e, t) => {
	var n = /^[0-9]+$/, r = (e, t) => {
		if (typeof e == "number" && typeof t == "number") return e === t ? 0 : e < t ? -1 : 1;
		let r = n.test(e), i = n.test(t);
		return r && i && (e = +e, t = +t), e === t ? 0 : r && !i ? -1 : i && !r ? 1 : e < t ? -1 : 1;
	};
	t.exports = {
		compareIdentifiers: r,
		rcompareIdentifiers: (e, t) => r(t, e)
	};
})), C = /* @__PURE__ */ t(((e, t) => {
	var n = b(), { MAX_LENGTH: r, MAX_SAFE_INTEGER: i } = re(), { safeRe: a, t: o } = x(), s = ie(), { compareIdentifiers: c } = S(), l = (e, t) => {
		let n = t.split(".");
		if (n.length > e.length) return !1;
		for (let t = 0; t < n.length; t++) if (c(e[t], n[t]) !== 0) return !1;
		return !0;
	};
	t.exports = class e {
		constructor(t, c) {
			if (c = s(c), t instanceof e) {
				if (t.loose === !!c.loose && t.includePrerelease === !!c.includePrerelease) return t;
				t = t.version;
			} else if (typeof t != "string") throw TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
			if (t.length > r) throw TypeError(`version is longer than ${r} characters`);
			n("SemVer", t, c), this.options = c, this.loose = !!c.loose, this.includePrerelease = !!c.includePrerelease;
			let l = t.trim().match(c.loose ? a[o.LOOSE] : a[o.FULL]);
			if (!l) throw TypeError(`Invalid Version: ${t}`);
			if (this.raw = t, this.major = +l[1], this.minor = +l[2], this.patch = +l[3], this.major > i || this.major < 0) throw TypeError("Invalid major version");
			if (this.minor > i || this.minor < 0) throw TypeError("Invalid minor version");
			if (this.patch > i || this.patch < 0) throw TypeError("Invalid patch version");
			this.prerelease = l[4] ? l[4].split(".").map((e) => {
				if (/^[0-9]+$/.test(e)) {
					let t = +e;
					if (t >= 0 && t < i) return t;
				}
				return e;
			}) : [], this.build = l[5] ? l[5].split(".") : [], this.format();
		}
		format() {
			return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
		}
		toString() {
			return this.version;
		}
		compare(t) {
			if (n("SemVer.compare", this.version, this.options, t), !(t instanceof e)) {
				if (typeof t == "string" && t === this.version) return 0;
				t = new e(t, this.options);
			}
			return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
		}
		compareMain(t) {
			return t instanceof e || (t = new e(t, this.options)), this.major < t.major ? -1 : this.major > t.major ? 1 : this.minor < t.minor ? -1 : this.minor > t.minor ? 1 : this.patch < t.patch ? -1 : +(this.patch > t.patch);
		}
		comparePre(t) {
			if (t instanceof e || (t = new e(t, this.options)), this.prerelease.length && !t.prerelease.length) return -1;
			if (!this.prerelease.length && t.prerelease.length) return 1;
			if (!this.prerelease.length && !t.prerelease.length) return 0;
			let r = 0;
			do {
				let e = this.prerelease[r], i = t.prerelease[r];
				if (n("prerelease compare", r, e, i), e === void 0 && i === void 0) return 0;
				if (i === void 0) return 1;
				if (e === void 0) return -1;
				if (e !== i) return c(e, i);
			} while (++r);
		}
		compareBuild(t) {
			t instanceof e || (t = new e(t, this.options));
			let r = 0;
			do {
				let e = this.build[r], i = t.build[r];
				if (n("build compare", r, e, i), e === void 0 && i === void 0) return 0;
				if (i === void 0) return 1;
				if (e === void 0) return -1;
				if (e !== i) return c(e, i);
			} while (++r);
		}
		inc(e, t, n) {
			if (e.startsWith("pre")) {
				if (!t && n === !1) throw Error("invalid increment argument: identifier is empty");
				if (t) {
					let e = `-${t}`.match(this.options.loose ? a[o.PRERELEASELOOSE] : a[o.PRERELEASE]);
					if (!e || e[1] !== t) throw Error(`invalid identifier: ${t}`);
				}
			}
			switch (e) {
				case "premajor":
					this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", t, n);
					break;
				case "preminor":
					this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", t, n);
					break;
				case "prepatch":
					this.prerelease.length = 0, this.inc("patch", t, n), this.inc("pre", t, n);
					break;
				case "prerelease":
					this.prerelease.length === 0 && this.inc("patch", t, n), this.inc("pre", t, n);
					break;
				case "release":
					if (this.prerelease.length === 0) throw Error(`version ${this.raw} is not a prerelease`);
					this.prerelease.length = 0;
					break;
				case "major":
					(this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
					break;
				case "minor":
					(this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
					break;
				case "patch":
					this.prerelease.length === 0 && this.patch++, this.prerelease = [];
					break;
				case "pre": {
					let e = +!!Number(n);
					if (this.prerelease.length === 0) this.prerelease = [e];
					else {
						let r = this.prerelease.length;
						for (; --r >= 0;) typeof this.prerelease[r] == "number" && (this.prerelease[r]++, r = -2);
						if (r === -1) {
							if (t === this.prerelease.join(".") && n === !1) throw Error("invalid increment argument: identifier already exists");
							this.prerelease.push(e);
						}
					}
					if (t) {
						let r = [t, e];
						if (n === !1 && (r = [t]), l(this.prerelease, t)) {
							let e = this.prerelease[t.split(".").length];
							isNaN(e) && (this.prerelease = r);
						} else this.prerelease = r;
					}
					break;
				}
				default: throw Error(`invalid increment argument: ${e}`);
			}
			return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
		}
	};
})), ae = /* @__PURE__ */ t(((e, t) => {
	var n = C();
	t.exports = (e, t) => new n(e, t).major;
})), oe = /* @__PURE__ */ t(((e, t) => {
	var n = C();
	t.exports = (e, t, r = !1) => {
		if (e instanceof n) return e;
		try {
			return new n(e, t);
		} catch (e) {
			if (!r) return null;
			throw e;
		}
	};
})), se = /* @__PURE__ */ t(((e, t) => {
	var n = oe();
	t.exports = (e, t) => {
		let r = n(e, t);
		return r ? r.version : null;
	};
})), w = /* @__PURE__ */ e(ae(), 1), T = /* @__PURE__ */ e(se(), 1), ce = class {
	bus;
	constructor(e) {
		typeof e.getVersion != "function" || !(0, T.default)(e.getVersion()) ? console.warn("Proxying an event bus with an unknown or invalid version") : (0, w.default)(e.getVersion()) !== (0, w.default)(this.getVersion()) && console.warn("Proxying an event bus of version " + e.getVersion() + " with " + this.getVersion()), this.bus = e;
	}
	getVersion() {
		return "3.3.3";
	}
	subscribe(e, t) {
		this.bus.subscribe(e, t);
	}
	unsubscribe(e, t) {
		this.bus.unsubscribe(e, t);
	}
	emit(e, ...t) {
		this.bus.emit(e, ...t);
	}
}, E = class {
	handlers = /* @__PURE__ */ new Map();
	getVersion() {
		return "3.3.3";
	}
	subscribe(e, t) {
		this.handlers.set(e, (this.handlers.get(e) || []).concat(t));
	}
	unsubscribe(e, t) {
		this.handlers.set(e, (this.handlers.get(e) || []).filter((e) => e !== t));
	}
	emit(e, ...t) {
		(this.handlers.get(e) || []).forEach((e) => {
			try {
				e(t[0]);
			} catch (e) {
				console.error("could not invoke event listener", e);
			}
		});
	}
}, D = null;
function O() {
	return D === null ? typeof window > "u" ? new Proxy({}, { get: () => () => console.error("Window not available, EventBus can not be established!") }) : (window.OC?._eventBus && window._nc_event_bus === void 0 && (console.warn("found old event bus instance at OC._eventBus. Update your version!"), window._nc_event_bus = window.OC._eventBus), D = window?._nc_event_bus === void 0 ? window._nc_event_bus = new E() : new ce(window._nc_event_bus)) : D;
}
function le(e, t) {
	O().subscribe(e, t);
}
function ue(e, t) {
	O().unsubscribe(e, t);
}
function de(e, ...t) {
	O().emit(e, ...t);
}
// node_modules/@nextcloud/router/dist/index.mjs
var fe = (e) => "/remote.php/" + e;
function k(e, t) {
	return xe(t), (t?.baseURL ?? _e()) + fe(e);
}
function pe(e, t, n) {
	let r = {
		escape: !0,
		...n || {}
	};
	return e.charAt(0) !== "/" && (e = "/" + e), function(e, t) {
		return t ||= {}, e.replace(/{([^{}]*)}/g, function(e, n) {
			let i = t[n];
			return r.escape ? encodeURIComponent(typeof i == "string" || typeof i == "number" ? i.toString() : e) : typeof i == "string" || typeof i == "number" ? i.toString() : e;
		});
	}(e, t || {});
}
function me(e, t, n) {
	let r = {
		noRewrite: !1,
		...n || {}
	};
	xe(r);
	let i = n?.baseURL ?? ve();
	return !r.noRewrite && typeof window < "u" && window.OC?.config?.modRewriteWorking === !0 ? i + pe(e, t, n) : i + "/index.php" + pe(e, t, n);
}
function he(e, t) {
	return t.includes(".") ? ge(e, "img", t) : ge(e, "img", `${t}.svg`);
}
function ge(e, t, n) {
	be();
	let r = window.OC?.coreApps?.includes(e) ?? !1, i = n.slice(-3) === "php", a = ve();
	return i && !r ? (a += `/index.php/apps/${e}`, t && (a += `/${encodeURI(t)}`), n !== "index.php" && (a += `/${n}`)) : !i && !r ? (a = ye(e), t && (a += `/${t}/`), a.at(-1) !== "/" && (a += "/"), a += n) : ((e === "settings" || e === "core" || e === "search") && t === "ajax" && (a += "/index.php"), e && (a += `/${e}`), t && (a += `/${t}`), a += `/${n}`), a;
}
function _e() {
	return be(), window.location.protocol + "//" + window.location.host + ve();
}
function ve() {
	be();
	let e = window._oc_webroot;
	if (e === void 0) {
		e = location.pathname;
		let t = e.indexOf("/index.php/");
		if (t !== -1) e = e.slice(0, t);
		else {
			let t = e.indexOf("/", 1);
			e = e.slice(0, t > 0 ? t : void 0);
		}
	}
	return e;
}
function ye(e) {
	return be(), (window._oc_appswebroots ?? {})[e] ?? "";
}
function be() {
	if (typeof window > "u") throw Error("This function is only available in a DOM environment");
}
function xe(e) {
	if (typeof window > "u" && !e?.baseURL) throw Error("This function requires baseURL option to be provided in non-DOM environments");
}
// node_modules/@nextcloud/browser-storage/dist/ScopedStorage.js
var A = class e {
	static GLOBAL_SCOPE_VOLATILE = "nextcloud_vol";
	static GLOBAL_SCOPE_PERSISTENT = "nextcloud_per";
	scope;
	wrapped;
	constructor(t, n, r) {
		this.scope = `${r ? e.GLOBAL_SCOPE_PERSISTENT : e.GLOBAL_SCOPE_VOLATILE}_${btoa(t)}_`, this.wrapped = n;
	}
	scopeKey(e) {
		return `${this.scope}${e}`;
	}
	setItem(e, t) {
		this.wrapped.setItem(this.scopeKey(e), t);
	}
	getItem(e) {
		return this.wrapped.getItem(this.scopeKey(e));
	}
	removeItem(e) {
		this.wrapped.removeItem(this.scopeKey(e));
	}
	clear() {
		Object.keys(this.wrapped).filter((e) => e.startsWith(this.scope)).map(this.wrapped.removeItem.bind(this.wrapped));
	}
}, Se = class {
	appId;
	persisted = !1;
	clearedOnLogout = !1;
	constructor(e) {
		this.appId = e;
	}
	persist(e = !0) {
		return this.persisted = e, this;
	}
	clearOnLogout(e = !0) {
		return this.clearedOnLogout = e, this;
	}
	build() {
		return new A(this.appId, this.persisted ? window.localStorage : window.sessionStorage, !this.clearedOnLogout);
	}
};
// node_modules/@nextcloud/browser-storage/dist/index.js
function j(e) {
	return new Se(e);
}
// node_modules/@nextcloud/auth/dist/index.mjs
N();
function Ce() {
	return globalThis._nc_auth_requestToken ? globalThis._nc_auth_requestToken : globalThis.document ? document.head.dataset.requesttoken ?? null : null;
}
function M(e) {
	if (!e || typeof e != "string") throw Error("Invalid CSRF token given", { cause: { token: e } });
	globalThis._nc_auth_requestToken !== e && (globalThis._nc_auth_requestToken = e, globalThis.document && (document.head.dataset.requesttoken = e), de("csrf-token-update", {
		token: e,
		_internal: !0
	}));
}
async function we() {
	let e = me("/csrftoken"), t = await fetch(e);
	if (!t.ok) throw Error("Could not fetch CSRF token from API", { cause: t });
	try {
		let { token: e } = await t.json();
		return M(e), e;
	} catch (e) {
		throw Error("Could not parse CSRF token from API response", { cause: e });
	}
}
function Te(e) {
	let t = async ({ token: t }) => {
		try {
			e(t);
		} catch (e) {
			console.error("Error updating CSRF token observer", e);
		}
	};
	return le("csrf-token-update", t), () => ue("csrf-token-update", t);
}
function N() {
	le("csrf-token-update", ({ token: e, _internal: t }) => {
		t || M(e);
	});
}
var Ee = j("public").persist().build(), De = class {
	_displayName;
	uid;
	isAdmin;
	constructor() {
		Ee.getItem("guestUid") || Ee.setItem("guestUid", F()), this._displayName = Ee.getItem("guestNickname") || "", this.uid = Ee.getItem("guestUid") || F(), this.isAdmin = !1, le("user:info:changed", (e) => {
			this._displayName = e.displayName, Ee.setItem("guestNickname", e.displayName || "");
		});
	}
	get displayName() {
		return this._displayName;
	}
	set displayName(e) {
		this._displayName = e, Ee.setItem("guestNickname", e), de("user:info:changed", this);
	}
}, Oe;
function ke() {
	return Oe ||= new De();
}
function P(e) {
	if (!e || e.trim().length === 0) throw Error("Nickname cannot be empty");
	ke().displayName = e;
}
function F() {
	return globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
var I;
function Ae(e, t) {
	return e ? e.getAttribute(t) : null;
}
function je() {
	if (I !== void 0) return I;
	let e = document?.getElementsByTagName("head")[0];
	if (!e) return null;
	let t = Ae(e, "data-user");
	return I = t === null ? null : {
		uid: t,
		displayName: Ae(e, "data-user-displayname"),
		isAdmin: !!window._oc_isadmin
	};
}
// node_modules/@nextcloud/logger/dist/index.mjs
var L = /* @__PURE__ */ ((e) => (e[e.Debug = 0] = "Debug", e[e.Info = 1] = "Info", e[e.Warn = 2] = "Warn", e[e.Error = 3] = "Error", e[e.Fatal = 4] = "Fatal", e))(L || {}), Me = class {
	context;
	constructor(e) {
		this.context = e || {};
	}
	formatMessage(e, t, n) {
		let r = "[" + L[t].toUpperCase() + "] ";
		return n && n.app && (r += n.app + ": "), typeof e == "string" ? r + e : (r += `Unexpected ${e.name}`, e.message && (r += ` "${e.message}"`), t === L.Debug && e.stack && (r += `

Stack trace:
${e.stack}`), r);
	}
	log(e, t, n) {
		if (!(typeof this.context?.level == "number" && e < this.context?.level)) switch (typeof t == "object" && n?.error === void 0 && (n.error = t), e) {
			case L.Debug:
				console.debug(this.formatMessage(t, L.Debug, n), n);
				break;
			case L.Info:
				console.info(this.formatMessage(t, L.Info, n), n);
				break;
			case L.Warn:
				console.warn(this.formatMessage(t, L.Warn, n), n);
				break;
			case L.Error:
				console.error(this.formatMessage(t, L.Error, n), n);
				break;
			case L.Fatal:
			default: console.error(this.formatMessage(t, L.Fatal, n), n);
		}
	}
	debug(e, t) {
		this.log(L.Debug, e, Object.assign({}, this.context, t));
	}
	info(e, t) {
		this.log(L.Info, e, Object.assign({}, this.context, t));
	}
	warn(e, t) {
		this.log(L.Warn, e, Object.assign({}, this.context, t));
	}
	error(e, t) {
		this.log(L.Error, e, Object.assign({}, this.context, t));
	}
	fatal(e, t) {
		this.log(L.Fatal, e, Object.assign({}, this.context, t));
	}
};
function Ne(e) {
	return new Me(e);
}
var Pe = class {
	context;
	factory;
	constructor(e) {
		this.context = {}, this.factory = e;
	}
	setApp(e) {
		return this.context.app = e, this;
	}
	setLogLevel(e) {
		return this.context.level = e, this;
	}
	setUid(e) {
		return this.context.uid = e, this;
	}
	detectUser() {
		let e = je();
		return e !== null && (this.context.uid = e.uid), this;
	}
	detectLogLevel() {
		let e = this, t = () => {
			document.readyState === "complete" || document.readyState === "interactive" ? (e.context.level = window._oc_config?.loglevel ?? L.Warn, window._oc_debug && (e.context.level = L.Debug), document.removeEventListener("readystatechange", t)) : document.addEventListener("readystatechange", t);
		};
		return t(), this;
	}
	build() {
		return this.context.level === void 0 && this.detectLogLevel(), this.factory(this.context);
	}
};
function Fe() {
	return new Pe(Ne);
}
// node_modules/@nextcloud/files/dist/utils/logger.mjs
var Ie = Fe().setApp("@nextcloud/files").detectUser().build(), Le = Object.freeze({
	DEFAULT: "default",
	HIDDEN: "hidden"
});
function Re(e) {
	Be(e), v.fileActions ??= /* @__PURE__ */ new Map(), v.fileActions.has(e.id) ? Ie.error(`FileAction ${e.id} already registered`, { action: e }) : (v.fileActions.set(e.id, e), ne().dispatchTypedEvent("register:action", new CustomEvent("register:action", { detail: e })));
}
function ze() {
	return v.fileActions ? [...v.fileActions.values()] : [];
}
function Be(e) {
	if (!e.id || typeof e.id != "string") throw Error("Invalid id");
	if (!e.displayName || typeof e.displayName != "function") throw Error("Invalid displayName function");
	if ("title" in e && typeof e.title != "function") throw Error("Invalid title function");
	if (!e.iconSvgInline || typeof e.iconSvgInline != "function") throw Error("Invalid iconSvgInline function");
	if (!e.exec || typeof e.exec != "function") throw Error("Invalid exec function");
	if ("enabled" in e && typeof e.enabled != "function") throw Error("Invalid enabled function");
	if ("execBatch" in e && typeof e.execBatch != "function") throw Error("Invalid execBatch function");
	if ("order" in e && typeof e.order != "number") throw Error("Invalid order");
	if (e.destructive !== void 0 && typeof e.destructive != "boolean") throw Error("Invalid destructive flag");
	if ("parent" in e && typeof e.parent != "string") throw Error("Invalid parent");
	if (e.default && !Object.values(Le).includes(e.default)) throw Error("Invalid default");
	if ("inline" in e && typeof e.inline != "function") throw Error("Invalid inline function");
	if ("renderInline" in e && typeof e.renderInline != "function") throw Error("Invalid renderInline function");
	if ("hotkey" in e && e.hotkey !== void 0) {
		if (typeof e.hotkey != "object") throw Error("Invalid hotkey configuration");
		if (typeof e.hotkey.key != "string" || !e.hotkey.key) throw Error("Missing or invalid hotkey key");
		if (typeof e.hotkey.description != "string" || !e.hotkey.description) throw Error("Missing or invalid hotkey description");
	}
}
// node_modules/@nextcloud/files/dist/ui/actions/fileListAction.mjs
function Ve(e) {
	He(e), v.fileListActions ??= /* @__PURE__ */ new Map(), v.fileListActions.has(e.id) ? Ie.error(`FileListAction with id "${e.id}" is already registered`, { action: e }) : (v.fileListActions.set(e.id, e), ne().dispatchTypedEvent("register:listAction", new CustomEvent("register:listAction", { detail: e })));
}
function He(e) {
	if (!e.id || typeof e.id != "string") throw Error("Invalid id");
	if (!e.displayName || typeof e.displayName != "function") throw Error("Invalid displayName function");
	if ("iconSvgInline" in e && typeof e.iconSvgInline != "function") throw Error("Invalid iconSvgInline function");
	if ("order" in e && typeof e.order != "number") throw Error("Invalid order");
	if ("enabled" in e && typeof e.enabled != "function") throw Error("Invalid enabled function");
	if (!e.exec || typeof e.exec != "function") throw Error("Invalid exec function");
}
// node_modules/@nextcloud/files/dist/ui/headers/listHeaders.mjs
function Ue(e) {
	We(e), v.fileListHeaders ??= /* @__PURE__ */ new Map(), v.fileListHeaders.has(e.id) ? Ie.error(`Header ${e.id} already registered`, { header: e }) : (v.fileListHeaders.set(e.id, e), ne().dispatchTypedEvent("register:listHeader", new CustomEvent("register:listHeader", { detail: e })));
}
function We(e) {
	if (!e.id || !e.render || !e.updated) throw Error("Invalid header: id, render and updated are required");
	if (typeof e.id != "string") throw Error("Invalid id property");
	if (e.enabled !== void 0 && typeof e.enabled != "function") throw Error("Invalid enabled property");
	if (e.render && typeof e.render != "function") throw Error("Invalid render property");
	if (e.updated && typeof e.updated != "function") throw Error("Invalid updated property");
}
// node_modules/@nextcloud/files/dist/ui/navigation/column.mjs
function Ge(e) {
	if (typeof e != "object" || !e) throw Error("View column must be an object");
	if (!e.id || typeof e.id != "string") throw Error("A column id is required");
	if (!e.title || typeof e.title != "string") throw Error("A column title is required");
	if (!e.render || typeof e.render != "function") throw Error("A render function is required");
	l(e, "sort", "function"), l(e, "summary", "function");
}
// __vite-browser-external
var Ke = /* @__PURE__ */ t(((e, t) => {
	t.exports = {};
})), qe = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t, n) => {
	(function(e) {
		e.parser = function(e, t) {
			return new n(e, t);
		}, e.SAXParser = n, e.SAXStream = u, e.createStream = c, e.MAX_BUFFER_LENGTH = 65536;
		var t = [
			"comment",
			"sgmlDecl",
			"textNode",
			"tagName",
			"doctype",
			"procInstName",
			"procInstBody",
			"entity",
			"attribName",
			"attribValue",
			"cdata",
			"script"
		];
		e.EVENTS = [
			"text",
			"processinginstruction",
			"sgmldeclaration",
			"doctype",
			"comment",
			"opentagstart",
			"attribute",
			"opentag",
			"closetag",
			"opencdata",
			"cdata",
			"closecdata",
			"error",
			"end",
			"ready",
			"script",
			"opennamespace",
			"closenamespace"
		];
		function n(t, r) {
			if (!(this instanceof n)) return new n(t, r);
			var a = this;
			i(a), a.q = a.c = "", a.bufferCheckPosition = e.MAX_BUFFER_LENGTH, a.encoding = null, a.opt = r || {}, a.opt.lowercase = a.opt.lowercase || a.opt.lowercasetags, a.looseCase = a.opt.lowercase ? "toLowerCase" : "toUpperCase", a.opt.maxEntityCount = a.opt.maxEntityCount || 512, a.opt.maxEntityDepth = a.opt.maxEntityDepth || 4, a.entityCount = a.entityDepth = 0, a.tags = [], a.closed = a.closedRoot = a.sawRoot = !1, a.tag = a.error = null, a.strict = !!t, a.noscript = !!(t || a.opt.noscript), a.state = x.BEGIN, a.strictEntities = a.opt.strictEntities, a.ENTITIES = a.strictEntities ? Object.create(e.XML_ENTITIES) : Object.create(e.ENTITIES), a.attribList = [], a.opt.xmlns && (a.ns = Object.create(h)), a.opt.unquotedAttributeValues === void 0 && (a.opt.unquotedAttributeValues = !t), a.trackPosition = a.opt.position !== !1, a.trackPosition && (a.position = a.line = a.column = 0), S(a, "onready");
		}
		Object.create || (Object.create = function(e) {
			function t() {}
			return t.prototype = e, new t();
		}), Object.keys || (Object.keys = function(e) {
			var t = [];
			for (var n in e) e.hasOwnProperty(n) && t.push(n);
			return t;
		});
		function r(n) {
			for (var r = Math.max(e.MAX_BUFFER_LENGTH, 10), i = 0, a = 0, o = t.length; a < o; a++) {
				var s = n[t[a]].length;
				if (s > r) switch (t[a]) {
					case "textNode":
						T(n);
						break;
					case "cdata":
						w(n, "oncdata", n.cdata), n.cdata = "";
						break;
					case "script":
						w(n, "onscript", n.script), n.script = "";
						break;
					default: E(n, "Max buffer length exceeded: " + t[a]);
				}
				i = Math.max(i, s);
			}
			n.bufferCheckPosition = e.MAX_BUFFER_LENGTH - i + n.position;
		}
		function i(e) {
			for (var n = 0, r = t.length; n < r; n++) e[t[n]] = "";
		}
		function a(e) {
			T(e), e.cdata !== "" && (w(e, "oncdata", e.cdata), e.cdata = ""), e.script !== "" && (w(e, "onscript", e.script), e.script = "");
		}
		n.prototype = {
			end: function() {
				D(this);
			},
			write: _e,
			resume: function() {
				return this.error = null, this;
			},
			close: function() {
				return this.write(null);
			},
			flush: function() {
				a(this);
			}
		};
		var o;
		try {
			o = Ke().Stream;
		} catch {
			o = function() {};
		}
		o ||= function() {};
		var s = e.EVENTS.filter(function(e) {
			return e !== "error" && e !== "end";
		});
		function c(e, t) {
			return new u(e, t);
		}
		function l(e, t) {
			if (e.length >= 2) {
				if (e[0] === 255 && e[1] === 254) return "utf-16le";
				if (e[0] === 254 && e[1] === 255) return "utf-16be";
			}
			return e.length >= 3 && e[0] === 239 && e[1] === 187 && e[2] === 191 ? "utf8" : e.length >= 4 ? e[0] === 60 && e[1] === 0 && e[2] === 63 && e[3] === 0 ? "utf-16le" : e[0] === 0 && e[1] === 60 && e[2] === 0 && e[3] === 63 ? "utf-16be" : "utf8" : t ? "utf8" : null;
		}
		function u(e, t) {
			if (!(this instanceof u)) return new u(e, t);
			o.apply(this), this._parser = new n(e, t), this.writable = !0, this.readable = !0;
			var r = this;
			this._parser.onend = function() {
				r.emit("end");
			}, this._parser.onerror = function(e) {
				r.emit("error", e), r._parser.error = null;
			}, this._decoder = null, this._decoderBuffer = null, s.forEach(function(e) {
				Object.defineProperty(r, "on" + e, {
					get: function() {
						return r._parser["on" + e];
					},
					set: function(t) {
						if (!t) return r.removeAllListeners(e), r._parser["on" + e] = t, t;
						r.on(e, t);
					},
					enumerable: !0,
					configurable: !1
				});
			});
		}
		u.prototype = Object.create(o.prototype, { constructor: { value: u } }), u.prototype._decodeBuffer = function(e, t) {
			if (this._decoderBuffer &&= (e = Buffer.concat([this._decoderBuffer, e]), null), !this._decoder) {
				var n = l(e, t);
				if (!n) return this._decoderBuffer = e, "";
				this._parser.encoding = n, this._decoder = new TextDecoder(n);
			}
			return this._decoder.decode(e, { stream: !t });
		}, u.prototype.write = function(e) {
			if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(e)) e = this._decodeBuffer(e, !1);
			else if (this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			}
			return this._parser.write(e.toString()), this.emit("data", e), !0;
		}, u.prototype.end = function(e) {
			if (e && e.length && this.write(e), this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			} else if (this._decoder) {
				var n = this._decoder.decode();
				n && (this._parser.write(n), this.emit("data", n));
			}
			return this._parser.end(), !0;
		}, u.prototype.on = function(e, t) {
			var n = this;
			return !n._parser["on" + e] && s.indexOf(e) !== -1 && (n._parser["on" + e] = function() {
				var t = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
				t.splice(0, 0, e), n.emit.apply(n, t);
			}), o.prototype.on.call(n, e, t);
		};
		var d = /^\[CDATA\[$/i, f = /^DOCTYPE$/i, p = "http://www.w3.org/XML/1998/namespace", m = "http://www.w3.org/2000/xmlns/", h = {
			xml: p,
			xmlns: m
		}, g = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, _ = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, ee = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, te = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
		function v(e) {
			return e === " " || e === "\n" || e === "\r" || e === "	";
		}
		function y(e) {
			return e === "\"" || e === "'";
		}
		function ne(e) {
			return e === ">" || v(e);
		}
		function b(e, t) {
			return e.test(t);
		}
		function re(e, t) {
			return !b(e, t);
		}
		var x = 0;
		for (var ie in e.STATE = {
			BEGIN: x++,
			BEGIN_WHITESPACE: x++,
			TEXT: x++,
			TEXT_ENTITY: x++,
			OPEN_WAKA: x++,
			SGML_DECL: x++,
			SGML_DECL_QUOTED: x++,
			DOCTYPE: x++,
			DOCTYPE_QUOTED: x++,
			DOCTYPE_DTD: x++,
			DOCTYPE_DTD_QUOTED: x++,
			COMMENT_STARTING: x++,
			COMMENT: x++,
			COMMENT_ENDING: x++,
			COMMENT_ENDED: x++,
			CDATA: x++,
			CDATA_ENDING: x++,
			CDATA_ENDING_2: x++,
			PROC_INST: x++,
			PROC_INST_BODY: x++,
			PROC_INST_ENDING: x++,
			OPEN_TAG: x++,
			OPEN_TAG_SLASH: x++,
			ATTRIB: x++,
			ATTRIB_NAME: x++,
			ATTRIB_NAME_SAW_WHITE: x++,
			ATTRIB_VALUE: x++,
			ATTRIB_VALUE_QUOTED: x++,
			ATTRIB_VALUE_CLOSED: x++,
			ATTRIB_VALUE_UNQUOTED: x++,
			ATTRIB_VALUE_ENTITY_Q: x++,
			ATTRIB_VALUE_ENTITY_U: x++,
			CLOSE_TAG: x++,
			CLOSE_TAG_SAW_WHITE: x++,
			SCRIPT: x++,
			SCRIPT_ENDING: x++
		}, e.XML_ENTITIES = Object.assign(Object.create(null), {
			amp: "&",
			gt: ">",
			lt: "<",
			quot: "\"",
			apos: "'"
		}), e.ENTITIES = Object.assign(Object.create(null), {
			amp: "&",
			gt: ">",
			lt: "<",
			quot: "\"",
			apos: "'",
			AElig: 198,
			Aacute: 193,
			Acirc: 194,
			Agrave: 192,
			Aring: 197,
			Atilde: 195,
			Auml: 196,
			Ccedil: 199,
			ETH: 208,
			Eacute: 201,
			Ecirc: 202,
			Egrave: 200,
			Euml: 203,
			Iacute: 205,
			Icirc: 206,
			Igrave: 204,
			Iuml: 207,
			Ntilde: 209,
			Oacute: 211,
			Ocirc: 212,
			Ograve: 210,
			Oslash: 216,
			Otilde: 213,
			Ouml: 214,
			THORN: 222,
			Uacute: 218,
			Ucirc: 219,
			Ugrave: 217,
			Uuml: 220,
			Yacute: 221,
			aacute: 225,
			acirc: 226,
			aelig: 230,
			agrave: 224,
			aring: 229,
			atilde: 227,
			auml: 228,
			ccedil: 231,
			eacute: 233,
			ecirc: 234,
			egrave: 232,
			eth: 240,
			euml: 235,
			iacute: 237,
			icirc: 238,
			igrave: 236,
			iuml: 239,
			ntilde: 241,
			oacute: 243,
			ocirc: 244,
			ograve: 242,
			oslash: 248,
			otilde: 245,
			ouml: 246,
			szlig: 223,
			thorn: 254,
			uacute: 250,
			ucirc: 251,
			ugrave: 249,
			uuml: 252,
			yacute: 253,
			yuml: 255,
			copy: 169,
			reg: 174,
			nbsp: 160,
			iexcl: 161,
			cent: 162,
			pound: 163,
			curren: 164,
			yen: 165,
			brvbar: 166,
			sect: 167,
			uml: 168,
			ordf: 170,
			laquo: 171,
			not: 172,
			shy: 173,
			macr: 175,
			deg: 176,
			plusmn: 177,
			sup1: 185,
			sup2: 178,
			sup3: 179,
			acute: 180,
			micro: 181,
			para: 182,
			middot: 183,
			cedil: 184,
			ordm: 186,
			raquo: 187,
			frac14: 188,
			frac12: 189,
			frac34: 190,
			iquest: 191,
			times: 215,
			divide: 247,
			OElig: 338,
			oelig: 339,
			Scaron: 352,
			scaron: 353,
			Yuml: 376,
			fnof: 402,
			circ: 710,
			tilde: 732,
			Alpha: 913,
			Beta: 914,
			Gamma: 915,
			Delta: 916,
			Epsilon: 917,
			Zeta: 918,
			Eta: 919,
			Theta: 920,
			Iota: 921,
			Kappa: 922,
			Lambda: 923,
			Mu: 924,
			Nu: 925,
			Xi: 926,
			Omicron: 927,
			Pi: 928,
			Rho: 929,
			Sigma: 931,
			Tau: 932,
			Upsilon: 933,
			Phi: 934,
			Chi: 935,
			Psi: 936,
			Omega: 937,
			alpha: 945,
			beta: 946,
			gamma: 947,
			delta: 948,
			epsilon: 949,
			zeta: 950,
			eta: 951,
			theta: 952,
			iota: 953,
			kappa: 954,
			lambda: 955,
			mu: 956,
			nu: 957,
			xi: 958,
			omicron: 959,
			pi: 960,
			rho: 961,
			sigmaf: 962,
			sigma: 963,
			tau: 964,
			upsilon: 965,
			phi: 966,
			chi: 967,
			psi: 968,
			omega: 969,
			thetasym: 977,
			upsih: 978,
			piv: 982,
			ensp: 8194,
			emsp: 8195,
			thinsp: 8201,
			zwnj: 8204,
			zwj: 8205,
			lrm: 8206,
			rlm: 8207,
			ndash: 8211,
			mdash: 8212,
			lsquo: 8216,
			rsquo: 8217,
			sbquo: 8218,
			ldquo: 8220,
			rdquo: 8221,
			bdquo: 8222,
			dagger: 8224,
			Dagger: 8225,
			bull: 8226,
			hellip: 8230,
			permil: 8240,
			prime: 8242,
			Prime: 8243,
			lsaquo: 8249,
			rsaquo: 8250,
			oline: 8254,
			frasl: 8260,
			euro: 8364,
			image: 8465,
			weierp: 8472,
			real: 8476,
			trade: 8482,
			alefsym: 8501,
			larr: 8592,
			uarr: 8593,
			rarr: 8594,
			darr: 8595,
			harr: 8596,
			crarr: 8629,
			lArr: 8656,
			uArr: 8657,
			rArr: 8658,
			dArr: 8659,
			hArr: 8660,
			forall: 8704,
			part: 8706,
			exist: 8707,
			empty: 8709,
			nabla: 8711,
			isin: 8712,
			notin: 8713,
			ni: 8715,
			prod: 8719,
			sum: 8721,
			minus: 8722,
			lowast: 8727,
			radic: 8730,
			prop: 8733,
			infin: 8734,
			ang: 8736,
			and: 8743,
			or: 8744,
			cap: 8745,
			cup: 8746,
			int: 8747,
			there4: 8756,
			sim: 8764,
			cong: 8773,
			asymp: 8776,
			ne: 8800,
			equiv: 8801,
			le: 8804,
			ge: 8805,
			sub: 8834,
			sup: 8835,
			nsub: 8836,
			sube: 8838,
			supe: 8839,
			oplus: 8853,
			otimes: 8855,
			perp: 8869,
			sdot: 8901,
			lceil: 8968,
			rceil: 8969,
			lfloor: 8970,
			rfloor: 8971,
			lang: 9001,
			rang: 9002,
			loz: 9674,
			spades: 9824,
			clubs: 9827,
			hearts: 9829,
			diams: 9830
		}), Object.keys(e.ENTITIES).forEach(function(t) {
			var n = e.ENTITIES[t], r = typeof n == "number" ? String.fromCharCode(n) : n;
			e.ENTITIES[t] = r;
		}), e.STATE) e.STATE[e.STATE[ie]] = ie;
		x = e.STATE;
		function S(e, t, n) {
			e[t] && e[t](n);
		}
		function C(e) {
			var t = e && e.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
			return t ? t[2] : null;
		}
		function ae(e) {
			return e ? e.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
		}
		function oe(e, t) {
			let n = ae(e), r = ae(t);
			return !n || !r ? !0 : r === "utf16" ? n === "utf16le" || n === "utf16be" : n === r;
		}
		function se(e, t) {
			if (e.strict && e.encoding && t && t.name === "xml") {
				var n = C(t.body);
				n && !oe(e.encoding, n) && O(e, "XML declaration encoding " + n + " does not match detected stream encoding " + e.encoding.toUpperCase());
			}
		}
		function w(e, t, n) {
			e.textNode && T(e), S(e, t, n);
		}
		function T(e) {
			e.textNode = ce(e.opt, e.textNode), e.textNode && S(e, "ontext", e.textNode), e.textNode = "";
		}
		function ce(e, t) {
			return e.trim && (t = t.trim()), e.normalize && (t = t.replace(/\s+/g, " ")), t;
		}
		function E(e, t) {
			return T(e), e.trackPosition && (t += "\nLine: " + e.line + "\nColumn: " + e.column + "\nChar: " + e.c), t = Error(t), e.error = t, S(e, "onerror", t), e;
		}
		function D(e) {
			return e.sawRoot && !e.closedRoot && O(e, "Unclosed root tag"), e.state !== x.BEGIN && e.state !== x.BEGIN_WHITESPACE && e.state !== x.TEXT && E(e, "Unexpected end"), T(e), e.c = "", e.closed = !0, S(e, "onend"), n.call(e, e.strict, e.opt), e;
		}
		function O(e, t) {
			if (typeof e != "object" || !(e instanceof n)) throw Error("bad call to strictFail");
			e.strict && E(e, t);
		}
		function le(e) {
			e.strict || (e.tagName = e.tagName[e.looseCase]());
			var t = e.tags[e.tags.length - 1] || e, n = e.tag = {
				name: e.tagName,
				attributes: {}
			};
			e.opt.xmlns && (n.ns = t.ns), e.attribList.length = 0, w(e, "onopentagstart", n);
		}
		function ue(e, t) {
			var n = e.indexOf(":") < 0 ? ["", e] : e.split(":"), r = n[0], i = n[1];
			return t && e === "xmlns" && (r = "xmlns", i = ""), {
				prefix: r,
				local: i
			};
		}
		function de(e) {
			if (e.strict || (e.attribName = e.attribName[e.looseCase]()), e.attribList.indexOf(e.attribName) !== -1 || e.tag.attributes.hasOwnProperty(e.attribName)) e.attribName = e.attribValue = "";
			else {
				if (e.opt.xmlns) {
					var t = ue(e.attribName, !0), n = t.prefix, r = t.local;
					if (n === "xmlns") {
						if (r === "xml" && e.attribValue !== p) O(e, "xml: prefix must be bound to " + p + "\nActual: " + e.attribValue);
						else if (r === "xmlns" && e.attribValue !== m) O(e, "xmlns: prefix must be bound to " + m + "\nActual: " + e.attribValue);
						else {
							var i = e.tag, a = e.tags[e.tags.length - 1] || e;
							i.ns === a.ns && (i.ns = Object.create(a.ns)), i.ns[r] = e.attribValue;
						}
					}
					e.attribList.push([e.attribName, e.attribValue]);
				} else e.tag.attributes[e.attribName] = e.attribValue, w(e, "onattribute", {
					name: e.attribName,
					value: e.attribValue
				});
				e.attribName = e.attribValue = "";
			}
		}
		function fe(e, t) {
			if (e.opt.xmlns) {
				var n = e.tag, r = ue(e.tagName);
				n.prefix = r.prefix, n.local = r.local, n.uri = n.ns[r.prefix] || "", n.prefix && !n.uri && (O(e, "Unbound namespace prefix: " + JSON.stringify(e.tagName)), n.uri = r.prefix);
				var i = e.tags[e.tags.length - 1] || e;
				n.ns && i.ns !== n.ns && Object.keys(n.ns).forEach(function(t) {
					w(e, "onopennamespace", {
						prefix: t,
						uri: n.ns[t]
					});
				});
				for (var a = 0, o = e.attribList.length; a < o; a++) {
					var s = e.attribList[a], c = s[0], l = s[1], u = ue(c, !0), d = u.prefix, f = u.local, p = d === "" ? "" : n.ns[d] || "", m = {
						name: c,
						value: l,
						prefix: d,
						local: f,
						uri: p
					};
					d && d !== "xmlns" && !p && (O(e, "Unbound namespace prefix: " + JSON.stringify(d)), m.uri = d), e.tag.attributes[c] = m, w(e, "onattribute", m);
				}
				e.attribList.length = 0;
			}
			e.tag.isSelfClosing = !!t, e.sawRoot = !0, e.tags.push(e.tag), w(e, "onopentag", e.tag), t || (e.state = !e.noscript && e.tagName.toLowerCase() === "script" ? x.SCRIPT : x.TEXT, e.tag = null, e.tagName = ""), e.attribName = e.attribValue = "", e.attribList.length = 0;
		}
		function k(e) {
			if (!e.tagName) O(e, "Weird empty close tag."), e.textNode += "</>", e.state = x.TEXT;
			else {
				if (e.script) {
					if (e.tagName !== "script") {
						e.script += "</" + e.tagName + ">", e.tagName = "", e.state = x.SCRIPT;
						return;
					}
					w(e, "onscript", e.script), e.script = "";
				}
				var t = e.tags.length, n = e.tagName;
				e.strict || (n = n[e.looseCase]());
				for (var r = n; t-- && e.tags[t].name !== r;) O(e, "Unexpected close tag");
				if (t < 0) O(e, "Unmatched closing tag: " + e.tagName), e.textNode += "</" + e.tagName + ">", e.state = x.TEXT;
				else {
					e.tagName = n;
					for (var i = e.tags.length; i-- > t;) {
						var a = e.tag = e.tags.pop();
						e.tagName = e.tag.name, w(e, "onclosetag", e.tagName);
						var o = {};
						for (var s in a.ns) o[s] = a.ns[s];
						var c = e.tags[e.tags.length - 1] || e;
						e.opt.xmlns && a.ns !== c.ns && Object.keys(a.ns).forEach(function(t) {
							w(e, "onclosenamespace", {
								prefix: t,
								uri: a.ns[t]
							});
						});
					}
					t === 0 && (e.closedRoot = !0), e.tagName = e.attribValue = e.attribName = "", e.attribList.length = 0, e.state = x.TEXT;
				}
			}
		}
		function pe(e) {
			var t = e.entity, n = t.toLowerCase(), r, i = "";
			return e.ENTITIES[t] ? e.ENTITIES[t] : e.ENTITIES[n] ? e.ENTITIES[n] : (t = n, t.charAt(0) === "#" && (t.charAt(1) === "x" ? (t = t.slice(2), r = parseInt(t, 16), i = r.toString(16)) : (t = t.slice(1), r = parseInt(t, 10), i = r.toString(10))), t = t.replace(/^0+/, ""), isNaN(r) || i.toLowerCase() !== t || r < 0 || r > 1114111 || !me(r) ? (O(e, "Invalid character entity"), "&" + e.entity + ";") : String.fromCodePoint(r));
		}
		function me(e) {
			return e === 9 || e === 10 || e === 13 || e >= 32 && e <= 55295 || e >= 57344 && e <= 65533 || e >= 65536 && e <= 1114111;
		}
		function he(e, t) {
			t === "<" ? (e.state = x.OPEN_WAKA, e.startTagPosition = e.position) : v(t) || (O(e, "Non-whitespace before first tag."), e.textNode = t, e.state = x.TEXT);
		}
		function ge(e, t) {
			var n = "";
			return t < e.length && (n = e.charAt(t)), n;
		}
		function _e(t) {
			var n = this;
			if (this.error) throw this.error;
			if (n.closed) return E(n, "Cannot write after close. Assign an onready handler.");
			if (t === null) return D(n);
			typeof t == "object" && (t = t.toString());
			for (var i = 0, a = ""; a = ge(t, i++), n.c = a, a;) switch (n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++), n.state) {
				case x.BEGIN:
					if (n.state = x.BEGIN_WHITESPACE, a === "\ufeff") continue;
					he(n, a);
					continue;
				case x.BEGIN_WHITESPACE:
					he(n, a);
					continue;
				case x.TEXT:
					if (n.sawRoot && !n.closedRoot) {
						for (var o = i - 1; a && a !== "<" && a !== "&";) a = ge(t, i++), a && n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++);
						n.textNode += t.substring(o, i - 1);
					}
					a === "<" && !(n.sawRoot && n.closedRoot && !n.strict) ? (n.state = x.OPEN_WAKA, n.startTagPosition = n.position) : (v(a) || n.sawRoot && !n.closedRoot || O(n, "Text data outside of root node."), a === "&" ? n.state = x.TEXT_ENTITY : n.textNode += a);
					continue;
				case x.SCRIPT:
					a === "<" ? n.state = x.SCRIPT_ENDING : n.script += a;
					continue;
				case x.SCRIPT_ENDING:
					a === "/" ? n.state = x.CLOSE_TAG : (n.script += "<" + a, n.state = x.SCRIPT);
					continue;
				case x.OPEN_WAKA:
					if (a === "!") n.state = x.SGML_DECL, n.sgmlDecl = "";
					else if (!v(a)) {
						if (b(g, a)) n.state = x.OPEN_TAG, n.tagName = a;
						else if (a === "/") n.state = x.CLOSE_TAG, n.tagName = "";
						else if (a === "?") n.state = x.PROC_INST, n.procInstName = n.procInstBody = "";
						else {
							if (O(n, "Unencoded <"), n.startTagPosition + 1 < n.position) {
								var s = n.position - n.startTagPosition;
								a = Array(s).join(" ") + a;
							}
							n.textNode += "<" + a, n.state = x.TEXT;
						}
					}
					continue;
				case x.SGML_DECL:
					if (n.sgmlDecl + a === "--") {
						n.state = x.COMMENT, n.comment = "", n.sgmlDecl = "";
						continue;
					}
					n.doctype && n.doctype !== !0 && n.sgmlDecl ? (n.state = x.DOCTYPE_DTD, n.doctype += "<!" + n.sgmlDecl + a, n.sgmlDecl = "") : d.test(n.sgmlDecl + a) ? (w(n, "onopencdata"), n.state = x.CDATA, n.sgmlDecl = "", n.cdata = "") : f.test(n.sgmlDecl + a) ? (n.state = x.DOCTYPE, (n.doctype || n.sawRoot) && O(n, "Inappropriately located doctype declaration"), n.doctype = "", n.sgmlDecl = "") : a === ">" ? (w(n, "onsgmldeclaration", n.sgmlDecl), n.sgmlDecl = "", n.state = x.TEXT) : (y(a) && (n.state = x.SGML_DECL_QUOTED), n.sgmlDecl += a);
					continue;
				case x.SGML_DECL_QUOTED:
					a === n.q && (n.state = x.SGML_DECL, n.q = ""), n.sgmlDecl += a;
					continue;
				case x.DOCTYPE:
					a === ">" ? (n.state = x.TEXT, w(n, "ondoctype", n.doctype), n.doctype = !0) : (n.doctype += a, a === "[" ? n.state = x.DOCTYPE_DTD : y(a) && (n.state = x.DOCTYPE_QUOTED, n.q = a));
					continue;
				case x.DOCTYPE_QUOTED:
					n.doctype += a, a === n.q && (n.q = "", n.state = x.DOCTYPE);
					continue;
				case x.DOCTYPE_DTD:
					a === "]" ? (n.doctype += a, n.state = x.DOCTYPE) : a === "<" ? (n.state = x.OPEN_WAKA, n.startTagPosition = n.position) : y(a) ? (n.doctype += a, n.state = x.DOCTYPE_DTD_QUOTED, n.q = a) : n.doctype += a;
					continue;
				case x.DOCTYPE_DTD_QUOTED:
					n.doctype += a, a === n.q && (n.state = x.DOCTYPE_DTD, n.q = "");
					continue;
				case x.COMMENT:
					a === "-" ? n.state = x.COMMENT_ENDING : n.comment += a;
					continue;
				case x.COMMENT_ENDING:
					a === "-" ? (n.state = x.COMMENT_ENDED, n.comment = ce(n.opt, n.comment), n.comment && w(n, "oncomment", n.comment), n.comment = "") : (n.comment += "-" + a, n.state = x.COMMENT);
					continue;
				case x.COMMENT_ENDED:
					a === ">" ? n.state = n.doctype && n.doctype !== !0 ? x.DOCTYPE_DTD : x.TEXT : (O(n, "Malformed comment"), n.comment += "--" + a, n.state = x.COMMENT);
					continue;
				case x.CDATA:
					for (var o = i - 1; a && a !== "]";) a = ge(t, i++), a && n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++);
					n.cdata += t.substring(o, i - 1), a === "]" && (n.state = x.CDATA_ENDING);
					continue;
				case x.CDATA_ENDING:
					a === "]" ? n.state = x.CDATA_ENDING_2 : (n.cdata += "]" + a, n.state = x.CDATA);
					continue;
				case x.CDATA_ENDING_2:
					a === ">" ? (n.cdata && w(n, "oncdata", n.cdata), w(n, "onclosecdata"), n.cdata = "", n.state = x.TEXT) : a === "]" ? n.cdata += "]" : (n.cdata += "]]" + a, n.state = x.CDATA);
					continue;
				case x.PROC_INST:
					a === "?" ? n.state = x.PROC_INST_ENDING : v(a) ? n.state = x.PROC_INST_BODY : n.procInstName += a;
					continue;
				case x.PROC_INST_BODY:
					if (!n.procInstBody && v(a)) continue;
					a === "?" ? n.state = x.PROC_INST_ENDING : n.procInstBody += a;
					continue;
				case x.PROC_INST_ENDING:
					if (a === ">") {
						let e = {
							name: n.procInstName,
							body: n.procInstBody
						};
						se(n, e), w(n, "onprocessinginstruction", e), n.procInstName = n.procInstBody = "", n.state = x.TEXT;
					} else n.procInstBody += "?" + a, n.state = x.PROC_INST_BODY;
					continue;
				case x.OPEN_TAG:
					b(_, a) ? n.tagName += a : (le(n), a === ">" ? fe(n) : a === "/" ? n.state = x.OPEN_TAG_SLASH : (v(a) || O(n, "Invalid character in tag name"), n.state = x.ATTRIB));
					continue;
				case x.OPEN_TAG_SLASH:
					a === ">" ? (fe(n, !0), k(n)) : (O(n, "Forward-slash in opening tag not followed by >"), n.state = x.ATTRIB);
					continue;
				case x.ATTRIB:
					if (v(a)) continue;
					a === ">" ? fe(n) : a === "/" ? n.state = x.OPEN_TAG_SLASH : b(g, a) ? (n.attribName = a, n.attribValue = "", n.state = x.ATTRIB_NAME) : O(n, "Invalid attribute name");
					continue;
				case x.ATTRIB_NAME:
					a === "=" ? n.state = x.ATTRIB_VALUE : a === ">" ? (O(n, "Attribute without value"), n.attribValue = n.attribName, de(n), fe(n)) : v(a) ? n.state = x.ATTRIB_NAME_SAW_WHITE : b(_, a) ? n.attribName += a : O(n, "Invalid attribute name");
					continue;
				case x.ATTRIB_NAME_SAW_WHITE:
					if (a === "=") n.state = x.ATTRIB_VALUE;
					else if (v(a)) continue;
					else O(n, "Attribute without value"), n.tag.attributes[n.attribName] = "", n.attribValue = "", w(n, "onattribute", {
						name: n.attribName,
						value: ""
					}), n.attribName = "", a === ">" ? fe(n) : b(g, a) ? (n.attribName = a, n.state = x.ATTRIB_NAME) : (O(n, "Invalid attribute name"), n.state = x.ATTRIB);
					continue;
				case x.ATTRIB_VALUE:
					if (v(a)) continue;
					y(a) ? (n.q = a, n.state = x.ATTRIB_VALUE_QUOTED) : (n.opt.unquotedAttributeValues || E(n, "Unquoted attribute value"), n.state = x.ATTRIB_VALUE_UNQUOTED, n.attribValue = a);
					continue;
				case x.ATTRIB_VALUE_QUOTED:
					if (a !== n.q) {
						a === "&" ? n.state = x.ATTRIB_VALUE_ENTITY_Q : n.attribValue += a;
						continue;
					}
					de(n), n.q = "", n.state = x.ATTRIB_VALUE_CLOSED;
					continue;
				case x.ATTRIB_VALUE_CLOSED:
					v(a) ? n.state = x.ATTRIB : a === ">" ? fe(n) : a === "/" ? n.state = x.OPEN_TAG_SLASH : b(g, a) ? (O(n, "No whitespace between attributes"), n.attribName = a, n.attribValue = "", n.state = x.ATTRIB_NAME) : O(n, "Invalid attribute name");
					continue;
				case x.ATTRIB_VALUE_UNQUOTED:
					if (!ne(a)) {
						a === "&" ? n.state = x.ATTRIB_VALUE_ENTITY_U : n.attribValue += a;
						continue;
					}
					de(n), a === ">" ? fe(n) : n.state = x.ATTRIB;
					continue;
				case x.CLOSE_TAG:
					if (n.tagName) a === ">" ? k(n) : b(_, a) ? n.tagName += a : n.script ? (n.script += "</" + n.tagName + a, n.tagName = "", n.state = x.SCRIPT) : (v(a) || O(n, "Invalid tagname in closing tag"), n.state = x.CLOSE_TAG_SAW_WHITE);
					else {
						if (v(a)) continue;
						re(g, a) ? n.script ? (n.script += "</" + a, n.state = x.SCRIPT) : O(n, "Invalid tagname in closing tag.") : n.tagName = a;
					}
					continue;
				case x.CLOSE_TAG_SAW_WHITE:
					if (v(a)) continue;
					a === ">" ? k(n) : O(n, "Invalid characters in closing tag");
					continue;
				case x.TEXT_ENTITY:
				case x.ATTRIB_VALUE_ENTITY_Q:
				case x.ATTRIB_VALUE_ENTITY_U:
					var c, l;
					switch (n.state) {
						case x.TEXT_ENTITY:
							c = x.TEXT, l = "textNode";
							break;
						case x.ATTRIB_VALUE_ENTITY_Q:
							c = x.ATTRIB_VALUE_QUOTED, l = "attribValue";
							break;
						case x.ATTRIB_VALUE_ENTITY_U: c = x.ATTRIB_VALUE_UNQUOTED, l = "attribValue";
					}
					if (a === ";") {
						var u = pe(n);
						n.opt.unparsedEntities && !Object.values(e.XML_ENTITIES).includes(u) ? ((n.entityCount += 1) > n.opt.maxEntityCount && E(n, "Parsed entity count exceeds max entity count"), (n.entityDepth += 1) > n.opt.maxEntityDepth && E(n, "Parsed entity depth exceeds max entity depth"), n.entity = "", n.state = c, n.write(u), --n.entityDepth) : (n[l] += u, n.entity = "", n.state = c);
					} else b(n.entity.length ? te : ee, a) ? n.entity += a : (O(n, "Invalid character in entity name"), n[l] += "&" + n.entity + a, n.entity = "", n.state = c);
					continue;
				default: throw Error(n, "Unknown state: " + n.state);
			}
			return n.position >= n.bufferCheckPosition && r(n), n;
		}
		/* istanbul ignore next */
		String.fromCodePoint || (function() {
			var e = String.fromCharCode, t = Math.floor, n = function() {
				var n = 16384, r = [], i, a, o = -1, s = arguments.length;
				if (!s) return "";
				for (var c = ""; ++o < s;) {
					var l = Number(arguments[o]);
					if (!isFinite(l) || l < 0 || l > 1114111 || t(l) !== l) throw RangeError("Invalid code point: " + l);
					l <= 65535 ? r.push(l) : (l -= 65536, i = (l >> 10) + 55296, a = l % 1024 + 56320, r.push(i, a)), (o + 1 === s || r.length > n) && (c += e.apply(null, r), r.length = 0);
				}
				return c;
			};
			/* istanbul ignore next */
			Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
				value: n,
				configurable: !0,
				writable: !0
			}) : String.fromCodePoint = n;
		})();
	})(e === void 0 ? n.sax = {} : e);
})))(), 1), Je = {
	"http://www.w3.org/2000/svg": {
		ext: "svg",
		mime: "image/svg+xml"
	},
	"http://www.w3.org/1999/xhtml": {
		ext: "xhtml",
		mime: "application/xhtml+xml"
	},
	"http://www.opengis.net/kml/2.2": {
		ext: "kml",
		mime: "application/vnd.google-earth.kml+xml"
	},
	"http://www.opengis.net/gml": {
		ext: "gml",
		mime: "application/gml+xml"
	}
}, Ye = {
	rss: {
		ext: "rss",
		mime: "application/rss+xml"
	},
	"score-partwise": {
		ext: "musicxml",
		mime: "application/vnd.recordare.musicxml+xml"
	},
	svg: {
		ext: "svg",
		mime: "image/svg+xml"
	}
}, Xe = class {
	constructor(e) {
		this.options = e ?? {}, this.firstTag = !0, this.onEnd = !1, this.parser = qe.default.parser(!0, { xmlns: !0 }), this.nesting = 0, this.parser.onerror = (e) => {
			e.message.startsWith("Invalid character entity") || (this.fileType = void 0, this.onEnd = !0);
		}, this.parser.onopentag = (e) => {
			++this.nesting, this.firstTag && !this.onEnd && (this.firstTag = !1, e.uri ? this.fileType = Je[e.uri] : e.name && (this.fileType = Ye[e.name.toLowerCase()]), this.fileType && !this.options.fullScan && (this.onEnd = !0));
		}, this.parser.onclosetag = () => {
			--this.nesting;
		};
	}
	write(e) {
		this.parser.write(e);
	}
	close() {
		this.parser.close(), this.onEnd = !0;
	}
	isValid() {
		return this.nesting === 0;
	}
};
// node_modules/is-svg/index.js
function R(e, { validate: t = !0 } = {}) {
	if (typeof e != "string") throw TypeError(`Expected a \`string\`, got \`${typeof e}\``);
	if (e = e.trim(), e.length === 0) return !1;
	let n = new Xe({ fullScan: t });
	if (t) {
		if (n.write(e), !n.isValid()) return !1;
	} else {
		let t = 0;
		for (; e.length > t && !n.onEnd;) n.write(e.slice(t, Math.min(t + 128, e.length))), t += 128;
	}
	return n.fileType?.ext === "svg";
}
// node_modules/@nextcloud/files/dist/ui/navigation/view.mjs
var Ze = class {
	_view;
	constructor(e) {
		Qe(e), this._view = e;
	}
	get id() {
		return this._view.id;
	}
	get name() {
		return this._view.name;
	}
	get caption() {
		return this._view.caption;
	}
	get emptyTitle() {
		return this._view.emptyTitle;
	}
	get emptyCaption() {
		return this._view.emptyCaption;
	}
	get getContents() {
		return this._view.getContents;
	}
	get hidden() {
		return this._view.hidden;
	}
	get icon() {
		return this._view.icon;
	}
	set icon(e) {
		this._view.icon = e;
	}
	get order() {
		return this._view.order;
	}
	set order(e) {
		this._view.order = e;
	}
	get params() {
		return this._view.params;
	}
	set params(e) {
		this._view.params = e;
	}
	get columns() {
		return this._view.columns;
	}
	get emptyView() {
		return this._view.emptyView;
	}
	get parent() {
		return this._view.parent;
	}
	get sticky() {
		return this._view.sticky;
	}
	get expanded() {
		return this._view.expanded;
	}
	set expanded(e) {
		this._view.expanded = e;
	}
	get defaultSortKey() {
		return this._view.defaultSortKey;
	}
	get loadChildViews() {
		return this._view.loadChildViews;
	}
};
function Qe(e) {
	if (!e.icon || typeof e.icon != "string" || !R(e.icon)) throw Error("View icon is required and must be a valid svg string");
	if (!e.id || typeof e.id != "string") throw Error("View id is required and must be a string");
	if (!e.getContents || typeof e.getContents != "function") throw Error("View getContents is required and must be a function");
	if (!e.name || typeof e.name != "string") throw Error("View name is required and must be a string");
	if (l(e, "caption", "string"), l(e, "columns", "array"), l(e, "defaultSortKey", "string"), l(e, "emptyCaption", "string"), l(e, "emptyTitle", "string"), l(e, "emptyView", "function"), l(e, "expanded", "boolean"), l(e, "hidden", "boolean"), l(e, "loadChildViews", "function"), l(e, "order", "number"), l(e, "params", "object"), l(e, "parent", "string"), l(e, "sticky", "boolean"), e.columns && (e.columns.forEach(Ge), e.columns.reduce((e, t) => e.add(t.id), /* @__PURE__ */ new Set()).size !== e.columns.length)) throw Error("View columns must have unique ids");
}
// node_modules/@nextcloud/files/dist/ui/navigation/navigation.mjs
var $e = class extends te {
	_views = [];
	_currentView = null;
	register(...e) {
		for (let t of e) {
			if (this._views.find((e) => e.id === t.id)) throw Error(`IView id ${t.id} is already registered`);
			Qe(t);
		}
		this._views.push(...e), this.dispatchTypedEvent("update", new CustomEvent("update"));
	}
	remove(e) {
		let t = this._views.findIndex((t) => t.id === e);
		t !== -1 && (this._views.splice(t, 1), this.dispatchTypedEvent("update", new CustomEvent("update")));
	}
	setActive(e) {
		if (e === null) this._currentView = null;
		else {
			let t = this._views.find(({ id: t }) => t === e);
			if (!t) throw Error(`No view with ${e} registered`);
			this._currentView = t;
		}
		let t = new CustomEvent("updateActive", { detail: this._currentView });
		this.dispatchTypedEvent("updateActive", t);
	}
	get active() {
		return this._currentView;
	}
	get views() {
		return this._views;
	}
};
function et() {
	return v.navigation ??= new $e(), v.navigation;
}
// node_modules/@nextcloud/initial-state/dist/index.js
function tt(e, t, n) {
	let r = `#initial-state-${e}-${t}`;
	if (window._nc_initial_state?.has(r)) return window._nc_initial_state.get(r);
	window._nc_initial_state || (window._nc_initial_state = /* @__PURE__ */ new Map());
	let i = document.querySelector(r);
	if (i === null) {
		if (n !== void 0) return n;
		throw Error(`Could not find initial state ${t} of ${e}`);
	}
	try {
		let e = JSON.parse(atob(i.value));
		return window._nc_initial_state.set(r, e), e;
	} catch (r) {
		if (console.error("[@nextcloud/initial-state] Could not parse initial state", {
			key: t,
			app: e,
			error: r
		}), n !== void 0) return n;
		throw Error(`Could not parse initial state ${t} of ${e}`, { cause: r });
	}
}
// node_modules/@nextcloud/capabilities/dist/index.mjs
function nt() {
	try {
		return tt("core", "capabilities");
	} catch {
		return console.debug("Could not find capabilities initial state fall back to _oc_capabilities"), "_oc_capabilities" in window ? window._oc_capabilities : {};
	}
}
// node_modules/@nextcloud/files/dist/utils/filename-validation.mjs
var rt = Object.freeze({
	ReservedName: "reserved name",
	Character: "character",
	Extension: "extension"
}), it = class extends Error {
	constructor(e) {
		super(`Invalid ${e.reason} '${e.segment}' in filename '${e.filename}'`, { cause: e });
	}
	get filename() {
		return this.cause.filename;
	}
	get reason() {
		return this.cause.reason;
	}
	get segment() {
		return this.cause.segment;
	}
};
function at(e) {
	let t = nt().files, n = t.forbidden_filename_characters ?? ["/", "\\"];
	for (let t of n) if (e.includes(t)) throw new it({
		segment: t,
		reason: rt.Character,
		filename: e
	});
	if (e = e.toLocaleLowerCase(), (t.forbidden_filenames ?? [".htaccess"]).includes(e)) throw new it({
		filename: e,
		segment: e,
		reason: rt.ReservedName
	});
	let r = e.indexOf(".", 1), i = e.substring(0, r === -1 ? void 0 : r);
	if ((t.forbidden_filename_basenames ?? []).includes(i)) throw new it({
		filename: e,
		segment: i,
		reason: rt.ReservedName
	});
	let a = t.forbidden_filename_extensions ?? [];
	for (let t of a) if (e.length > t.length && e.endsWith(t)) throw new it({
		segment: t,
		reason: rt.Extension,
		filename: e
	});
}
// node_modules/dompurify/dist/purify.es.mjs
function ot(e, t) {
	this.v = e, this.k = t;
}
function st(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function z(e) {
	if (Array.isArray(e)) return e;
}
function ct(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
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
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function lt() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ut(e, t) {
	return z(e) || ct(e, t) || dt(e, t) || lt();
}
function dt(e, t) {
	if (e) {
		if (typeof e == "string") return st(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? st(e, t) : void 0;
	}
}
function ft(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof ot;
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
ft.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, ft.prototype.next = function(e) {
	return this._invoke("next", e);
}, ft.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, ft.prototype.return = function(e) {
	return this._invoke("return", e);
};
var pt = Object.entries, mt = Object.setPrototypeOf, ht = Object.isFrozen, gt = Object.getPrototypeOf, _t = Object.getOwnPropertyDescriptor, B = Object.freeze, V = Object.seal, vt = Object.create, yt = typeof Reflect < "u" && Reflect, H = yt.apply, bt = yt.construct;
B ||= function(e) {
	return e;
}, V ||= function(e) {
	return e;
}, H ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, bt ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var U = q(Array.prototype.forEach);
Array.prototype.indexOf;
var xt = q(Array.prototype.lastIndexOf), St = q(Array.prototype.pop), Ct = q(Array.prototype.push), wt = q(Array.prototype.slice), Tt = q(Array.prototype.splice), Et = Array.isArray, Dt = Vt(Set), Ot = q(Set.prototype.add), kt = q(Set.prototype.has), At = q(String.prototype.toLowerCase), jt = q(String.prototype.toString), Mt = q(String.prototype.match), Nt = q(String.prototype.replace), Pt = q(String.prototype.indexOf), Ft = q(String.prototype.trim), It = q(Number.prototype.toString), Lt = q(Boolean.prototype.toString), Rt = typeof BigInt > "u" ? null : q(BigInt.prototype.toString), zt = typeof Symbol > "u" ? null : q(Symbol.prototype.toString), W = q(Object.prototype.hasOwnProperty), Bt = q(Object.prototype.toString), G = q(RegExp.prototype.test), K = Vt(TypeError);
function q(e) {
	return function(t) {
		t instanceof RegExp && (t.lastIndex = 0);
		var n = [...arguments].slice(1);
		return H(e, t, n);
	};
}
function Vt(e) {
	return function() {
		return bt(e, [...arguments]);
	};
}
function J(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : At;
	if (mt && mt(e, null), !Et(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (ht(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function Ht(e) {
	for (let t = 0; t < e.length; t++) W(e, t) || (e[t] = null);
	return e;
}
function Y(e) {
	let t = vt(null);
	for (let r of pt(e)) {
		var n = ut(r, 2);
		let i = n[0], a = n[1];
		W(e, i) && (t[i] = Et(a) ? Ht(a) : a && typeof a == "object" && a.constructor === Object ? Y(a) : a);
	}
	return t;
}
function Ut(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return It(e);
		case "boolean": return Lt(e);
		case "bigint": return Rt ? Rt(e) : "0";
		case "symbol": return zt ? zt(e) : "Symbol()";
		case "undefined": return Bt(e);
		case "function":
		case "object": {
			if (e === null) return Bt(e);
			let t = e, n = X(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : Bt(e);
			}
			return Bt(e);
		}
		default: return Bt(e);
	}
}
function X(e, t) {
	for (; e !== null;) {
		let n = _t(e, t);
		if (n) {
			if (n.get) return q(n.get);
			if (typeof n.value == "function") return q(n.value);
		}
		e = gt(e);
	}
	function n() {
		return null;
	}
	return n;
}
function Wt(e, t) {
	for (; e !== null;) {
		let n = _t(e, t);
		if (n) return n.get ? q(n.get) : null;
		e = gt(e);
	}
	return null;
}
function Gt(e) {
	try {
		return G(e, ""), !0;
	} catch {
		return !1;
	}
}
var Kt = B(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), qt = B(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.enterkeyhint.exportparts.filter.font.g.glyph.glyphref.hkern.image.inputmode.line.lineargradient.marker.mask.metadata.mpath.part.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), Jt = B([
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
]), Yt = B([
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
]), Xt = B(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Zt = B([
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
	"mprescripts",
	"none"
]), Qt = B(["#text"]), $t = B(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), en = B(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), tn = B(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), nn = B([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), rn = V(/{{[\w\W]*|^[\w\W]*}}/g), an = V(/<%[\w\W]*|^[\w\W]*%>/g), on = V(/\${[\w\W]*/g), sn = V(/^data-[\-\w.\u00B7-\uFFFF]+$/), cn = V(/^aria-[\-\w]+$/), ln = V(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), un = V(/^(?:\w+script|data):/i), dn = V(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), fn = V(/^html$/i), pn = V(/^[a-z][.\w]*(-[.\w]+)+$/i), mn = V(/<[/\w!]/g), hn = V(/<[/\w]/g), gn = V(/<\/no(script|embed|frames)/i), _n = V(/\/>/i), Z = {
	element: 1,
	attribute: 2,
	text: 3,
	cdataSection: 4,
	entityReference: 5,
	entityNode: 6,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentType: 10,
	documentFragment: 11,
	notation: 12
}, vn = B(J({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), yn = function() {
	return typeof window > "u" ? null : window;
}, bn = function(e, t) {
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
}, xn = function() {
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
}, Sn = function(e, t, n, r) {
	return W(e, t) && Et(e[t]) ? J(r.base ? Y(r.base) : {}, e[t], r.transform) : n;
}, Cn = function(e, t, n) {
	let r = W(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? Y(r) : n();
};
function wn() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : yn(), t = (e) => wn(e);
	if (t.version = "3.4.17", t.removed = [], !e || !e.document || e.document.nodeType !== Z.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript;
	e.DocumentFragment;
	let a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter;
	e.NamedNodeMap === void 0 && (e.NamedNodeMap || e.MozNamedAttrMap), e.HTMLFormElement;
	let l = e.DOMParser, u = e.trustedTypes, d = s.prototype, f = X(d, "cloneNode"), p = X(d, "remove"), m = X(d, "removeAttributeNode"), h = X(d, "nextSibling"), g = X(d, "childNodes"), _ = X(d, "parentNode"), ee = X(d, "shadowRoot"), te = X(d, "attributes"), v = o && o.prototype ? X(o.prototype, "nodeType") : null, y = o && o.prototype ? X(o.prototype, "nodeName") : null, ne = o && o.prototype ? X(o.prototype, "ownerDocument") : null, b = function(e) {
		return v ? v(e) : e.nodeType;
	}, re = function(e) {
		return y ? y(e) : e.nodeName;
	}, x = Wt(d, "namespaceURI"), ie = function(e) {
		return x ? x(e) : e.namespaceURI;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let S, C = "", ae, oe = !1, se = 0, w = function() {
		if (se > 0) throw K("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, T = function(e) {
		w(), se++;
		try {
			return S.createHTML(e);
		} finally {
			se--;
		}
	}, ce = function(e) {
		w(), se++;
		try {
			return S.createScriptURL(e);
		} finally {
			se--;
		}
	}, E = function() {
		return oe ||= (ae = bn(u, i), !0), ae;
	}, D = n, O = D.implementation, le = D.createNodeIterator, ue = D.createDocumentFragment, de = D.getElementsByTagName, fe = r.importNode, k = xn();
	t.isSupported = typeof pt == "function" && typeof _ == "function" && O && O.createHTMLDocument !== void 0;
	let pe = rn, me = an, he = on, ge = sn, _e = cn, ve = un, ye = dn, be = pn, xe = ln, A = null, Se = J({}, [
		...Kt,
		...qt,
		...Jt,
		...Xt,
		...Qt
	]), j = null, Ce = J({}, [
		...$t,
		...en,
		...tn,
		...nn
	]), M = Object.seal(vt(null, {
		tagNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeNameCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: !1
		}
	})), we = null, Te = null, N = Object.seal(vt(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), Ee = !0, De = !0, Oe = !1, ke = !0, P = !1, F = !0, I = !1, Ae = !1, je = null, L = null, Me = !1, Ne = !1, Pe = !1, Fe = !1, Ie = !0, Le = !1, Re = "user-content-", ze = !0, Be = !1, Ve = null, He = {}, Ue = null, We = J({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), Ge = null, Ke = J({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), qe = null, Je = J({}, [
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
	]), Ye = "http://www.w3.org/1998/Math/MathML", Xe = "http://www.w3.org/2000/svg", R = "http://www.w3.org/1999/xhtml", Ze = R, Qe = !1, $e = null, et = J({}, [
		Ye,
		Xe,
		R
	], jt), tt = B([
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]), nt = J({}, tt), rt = B(["annotation-xml"]), it = J({}, rt), at = J({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), ot = null, st = ["application/xhtml+xml", "text/html"], z = null, ct = null, lt = n.createElement("form"), ut = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, dt = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (ct && ct === e) return;
		e && typeof e == "object" || (e = {}), e = Y(e), ot = st.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, z = ot === "application/xhtml+xml" ? jt : At, A = Sn(e, "ALLOWED_TAGS", Se, { transform: z }), j = Sn(e, "ALLOWED_ATTR", Ce, { transform: z }), $e = Sn(e, "ALLOWED_NAMESPACES", et, { transform: jt }), qe = Sn(e, "ADD_URI_SAFE_ATTR", Je, {
			transform: z,
			base: Je
		}), Ge = Sn(e, "ADD_DATA_URI_TAGS", Ke, {
			transform: z,
			base: Ke
		}), Ue = Sn(e, "FORBID_CONTENTS", We, { transform: z }), we = Sn(e, "FORBID_TAGS", Y({}), { transform: z }), Te = Sn(e, "FORBID_ATTR", Y({}), { transform: z }), He = W(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Y(e.USE_PROFILES) : e.USE_PROFILES : !1, Ee = e.ALLOW_ARIA_ATTR !== !1, De = e.ALLOW_DATA_ATTR !== !1, Oe = e.ALLOW_UNKNOWN_PROTOCOLS || !1, ke = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, P = e.SAFE_FOR_TEMPLATES || !1, F = e.SAFE_FOR_XML !== !1, I = e.WHOLE_DOCUMENT || !1, Ne = e.RETURN_DOM || !1, Pe = e.RETURN_DOM_FRAGMENT || !1, Fe = e.RETURN_TRUSTED_TYPE || !1, Me = e.FORCE_BODY || !1, Ie = e.SANITIZE_DOM !== !1, Le = e.SANITIZE_NAMED_PROPS || !1, ze = e.KEEP_CONTENT !== !1, Be = e.IN_PLACE || !1, xe = Gt(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : ln, Ze = typeof e.NAMESPACE == "string" ? e.NAMESPACE : R, nt = Cn(e, "MATHML_TEXT_INTEGRATION_POINTS", () => J({}, tt)), it = Cn(e, "HTML_INTEGRATION_POINTS", () => J({}, rt));
		let t = Cn(e, "CUSTOM_ELEMENT_HANDLING", () => vt(null));
		if (M = vt(null), W(t, "tagNameCheck") && ut(t.tagNameCheck) && (M.tagNameCheck = t.tagNameCheck), W(t, "attributeNameCheck") && ut(t.attributeNameCheck) && (M.attributeNameCheck = t.attributeNameCheck), W(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (M.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), V(M), P && (De = !1), Pe && (Ne = !0), He && (A = J({}, Qt), j = vt(null), He.html === !0 && (J(A, Kt), J(j, $t)), He.svg === !0 && (J(A, qt), J(j, en), J(j, nn)), He.svgFilters === !0 && (J(A, Jt), J(j, en), J(j, nn)), He.mathMl === !0 && (J(A, Xt), J(j, tn), J(j, nn))), N.tagCheck = null, N.attributeCheck = null, W(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? N.tagCheck = e.ADD_TAGS : Et(e.ADD_TAGS) && (A === Se && (A = Y(A)), J(A, e.ADD_TAGS, z))), W(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? N.attributeCheck = e.ADD_ATTR : Et(e.ADD_ATTR) && (j === Ce && (j = Y(j)), J(j, e.ADD_ATTR, z))), W(e, "ADD_FORBID_CONTENTS") && Et(e.ADD_FORBID_CONTENTS) && (Ue === We && (Ue = Y(Ue)), J(Ue, e.ADD_FORBID_CONTENTS, z)), ze && (A["#text"] = !0), I && J(A, [
			"html",
			"head",
			"body"
		]), A.table && (J(A, ["tbody"]), delete we.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw K("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw K("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = S;
			S = e.TRUSTED_TYPES_POLICY;
			try {
				C = T("");
			} catch (e) {
				throw S = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (S = void 0, C = "") : (S === void 0 && (S = E()), S && typeof C == "string" && (C = T("")));
		B && B(e), ct = e;
	}, ft = J({}, [
		...qt,
		...Jt,
		...Yt
	]), mt = J({}, [...Xt, ...Zt]), ht = function(e, t, n) {
		return t.namespaceURI === R ? e === "svg" : t.namespaceURI === Ye ? e === "svg" && (n === "annotation-xml" || nt[n]) : !!ft[e];
	}, gt = function(e, t, n) {
		return t.namespaceURI === R ? e === "math" : t.namespaceURI === Xe ? e === "math" && it[n] : !!mt[e];
	}, _t = function(e, t, n) {
		return t.namespaceURI === Xe && !it[n] || t.namespaceURI === Ye && !nt[n] ? !1 : !mt[e] && (at[e] || !ft[e]);
	}, yt = function(e) {
		let t = ie(e), n = At(re(e)), r = _(e), i, a;
		return r && b(r) === Z.element ? (i = { namespaceURI: ie(r) }, a = At(re(r))) : (i = { namespaceURI: Ze }, a = "template"), $e[t] ? t === Xe ? ht(n, i, a) : t === Ye ? gt(n, i, a) : t === R ? _t(n, i, a) : !!(ot === "application/xhtml+xml" && $e[t]) : !1;
	}, H = function(e) {
		Ct(t.removed, { element: e });
		try {
			_(e).removeChild(e);
		} catch {
			if (p(e), !_(e)) throw K("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, bt = function(e, t, n) {
		try {
			m(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, It = function(e) {
		Bt(e);
		let t = g(e);
		t && U(wt(t), (e) => {
			try {
				p(e);
			} catch {}
		});
		let n = b(e) === Z.element ? te(e) : null;
		if (n) for (let t = n.length - 1; t >= 0; --t) {
			let r = n[t], i = r && r.name;
			typeof i == "string" && bt(e, r, i);
		}
	}, Lt = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		Ct(t.removed, {
			attribute: r || null,
			from: n
		});
		try {
			r ? m(n, r) : n.removeAttribute(e);
		} catch {
			try {
				n.removeAttribute(e);
			} catch {}
		}
		if (e === "is") {
			if (Ne || Pe) try {
				H(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, Rt = function(e) {
		let t = te(e);
		if (t) for (let n = t.length - 1; n >= 0; --n) {
			let r = t[n], i = r && r.name;
			typeof i != "string" || j[z(i)] || bt(e, r, i);
		}
	}, zt = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && b(e) === Z.element) {
				let t = ee(e);
				Q(t) && r.push(t);
			}
			let i = g(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, Bt = function(e) {
		zt(e, (e) => {
			b(e) === Z.element && Rt(e);
		});
	}, q = function(e) {
		let t = [];
		return zt(e, (e) => {
			t.push(e);
		}, !0), t;
	}, Vt = function(e, t) {
		let n = Dt();
		U(q(e), (e) => {
			b(e) === Z.element && Ot(n, e);
		}), U(t, (e) => {
			b(e) === Z.element && !kt(n, e) && Rt(e);
		});
	}, Ht = function(e, n) {
		let r = !1;
		return U(t.removed, (t) => {
			t.element && (r ||= t.element === e, Bt(t.element));
		}), Vt(e, n), r;
	}, Tn = function(e, t) {
		let n = Ve, r = null, i = () => (r || (r = Dt(), U(t, (e) => {
			Ot(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = q(e), a = [e], o = !1;
			if (U(r, (e) => {
				b(e) === Z.documentFragment ? Ct(a, e) : !o && !kt(n, e) && (o = kt(i(), e));
			}), !o) return;
			if (t >= 8) throw K("the tree kept changing during in-place sanitization; refusing to return it");
			U(a, (t, n) => {
				En(t, n > 0, e, i());
			});
		}
	}, En = function(e, t, n, r) {
		let i = jn(e), a;
		for (; a = i.nextNode();) kt(r, a) && !kt(Ve, a) && (t && $(k.uponSanitizeShadowNode, a, null), Hn(a, n), Yn(a, n), Q(a.content) && Xn(a.content));
	}, Dn = function(e) {
		Ve && Ot(Ve, e);
	}, On = function(e, t) {
		return F ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, kn = function(e) {
		F && zt(e, (e) => {
			let t = b(e);
			if (t === Z.processingInstruction || t === Z.comment && G(hn, e.data)) {
				try {
					p(e);
				} catch {}
				return !1;
			}
			if (t === Z.element) {
				let t = e, n = z(re(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && On("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, An = function(e) {
		let t = null, r = null;
		if (Me) e = "<remove></remove>" + e;
		else {
			let t = Mt(e, /^[\r\n\t ]+/);
			r = t && t[0];
		}
		ot === "application/xhtml+xml" && Ze === R && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = S ? T(e) : e;
		if (Ze === R) try {
			t = new l().parseFromString(i, ot);
		} catch {}
		if (!t || !t.documentElement) {
			t = O.createDocument(Ze, "template", null);
			try {
				t.documentElement.innerHTML = Qe ? C : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), Ze === R ? de.call(t, I ? "html" : "body")[0] : I ? t.documentElement : a;
	}, jn = function(e) {
		let t = ne ? ne(e) : e.ownerDocument;
		return le.call(t || e, e, c.SHOW_ELEMENT | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, Mn = function(e) {
		return e = Nt(e, pe, " "), e = Nt(e, me, " "), e = Nt(e, he, " ");
	}, Nn = function(e) {
		Pn(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && U(t, (e) => {
			Q(e.content) && Nn(e.content);
		});
	}, Pn = function(e) {
		e.normalize();
		let t = ne ? ne(e) : e.ownerDocument, n = le.call(t || e, e, c.SHOW_TEXT | c.SHOW_COMMENT | c.SHOW_CDATA_SECTION | c.SHOW_PROCESSING_INSTRUCTION, null), r = n.nextNode();
		for (; r;) r.data = Mn(r.data), r = n.nextNode();
	}, Fn = function(e) {
		let t = y ? y(e) : null;
		return typeof t != "string" || z(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== te(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== v(e) || e.childNodes !== g(e);
	}, Q = function(e) {
		if (!v || typeof e != "object" || !e) return !1;
		try {
			return v(e) === Z.documentFragment;
		} catch {
			return !1;
		}
	}, In = function(e) {
		if (!v || typeof e != "object" || !e) return !1;
		try {
			return typeof v(e) == "number";
		} catch {
			return !1;
		}
	};
	function $(e, n, r) {
		e.length !== 0 && U(e, (e) => {
			e.call(t, n, r, ct);
		});
	}
	let Ln = function(e, t) {
		return !!(F && e.hasChildNodes() && !In(e.firstElementChild) && G(mn, e.textContent) && G(mn, e.innerHTML) || F && vn[t] && b(e) === Z.element && ie(e) === R && (In(e.firstElementChild) || typeof e.textContent == "string" && G(mn, e.textContent)) || e.nodeType === Z.processingInstruction || F && e.nodeType === Z.comment && G(hn, e.data));
	}, Rn = function(e, t) {
		return e instanceof RegExp ? G(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, zn = function(e, t, n) {
		if (!we[t] && Gn(t) && Rn(M.tagNameCheck, t)) return !1;
		if (ze && !Ue[t] && !Ue[At(t)]) {
			let t = _(e), r = g(e);
			if (r && t) {
				let i = r.length;
				for (let a = i - 1; a >= 0; --a) {
					let i = e === n ? f(r[a], !0) : r[a];
					t.insertBefore(i, h(e));
				}
			}
		}
		return H(e), !0;
	}, Bn = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? Y(t) : t;
	}, Vn = function(e, t) {
		return e === t || _(e) !== null ? !1 : (Be && Bt(e), !0);
	}, Hn = function(e, n) {
		if (Dn(e), $(k.beforeSanitizeElements, e, null), Vn(e, n)) return !0;
		if (Fn(e)) return H(e), !0;
		let r = z(re(e));
		if (A = Bn(k.uponSanitizeElement, A, Se, je), $(k.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: A
		}), Vn(e, n)) return !0;
		if (Ln(e, r)) return H(e), !0;
		if (we[r] || !(N.tagCheck instanceof Function && N.tagCheck(r)) && !A[r]) {
			let t = zn(e, r, n);
			return t === !1 && ($(k.afterSanitizeElements, e, null), Vn(e, n)) ? !0 : t;
		}
		if (b(e) === Z.element && !yt(e) || (r === "noscript" || r === "noembed" || r === "noframes") && G(gn, e.innerHTML)) return H(e), !0;
		if (P && e.nodeType === Z.text) {
			let n = Mn(e.textContent);
			e.textContent !== n && (Ct(t.removed, { element: e.cloneNode() }), e.textContent = n);
		}
		return $(k.afterSanitizeElements, e, null), Vn(e, n);
	}, Un = function(e, t, r) {
		if (Te[t] || On(t, e) || Ie && (t === "id" || t === "name") && (r in n || r in lt)) return !1;
		let i = j[t] || N.attributeCheck instanceof Function && N.attributeCheck(t, e);
		return De && G(ge, t) || Ee && G(_e, t) ? !0 : i ? qe[t] || G(xe, Nt(r, ye, "")) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && Pt(r, "data:") === 0 && Ge[e] || Oe && !G(ve, Nt(r, ye, "")) ? !0 : !r : Gn(e) && Rn(M.tagNameCheck, e) && Rn(M.attributeNameCheck, t, e) || t === "is" && M.allowCustomizedBuiltInElements && Rn(M.tagNameCheck, r);
	}, Wn = J({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), Gn = function(e) {
		return !Wn[At(e)] && G(be, e);
	}, Kn = function(e, t, n, r) {
		if (S && typeof u == "object" && typeof u.getAttributeType == "function" && !n) switch (u.getAttributeType(e, t)) {
			case "TrustedHTML": return T(r);
			case "TrustedScriptURL": return ce(r);
		}
		return r;
	}, qn = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !Fn(e) || (H(e), !1);
		} catch {
			return Lt(t, e), !1;
		}
	}, Jn = function(e, t) {
		return F && G(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, t) ? !0 : At(e) === "attributename" && Mt(t, "href") !== null;
	}, Yn = function(e, n) {
		if ($(k.beforeSanitizeAttributes, e, null), Vn(e, n)) return;
		let r = e.attributes;
		if (!r || Fn(e)) return;
		j = Bn(k.uponSanitizeAttribute, j, Ce, L);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: j,
			forceKeepAttr: void 0
		}, a = r.length, o = z(e.nodeName);
		for (; a--;) {
			let n = r[a], s = n.name, c = n.namespaceURI, l = n.value, u = z(s), d = l, f = s === "value" ? d : Ft(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, $(k.uponSanitizeAttribute, e, i), f = i.attrValue, Le && (u === "id" || u === "name") && Pt(f, Re) !== 0 && (Lt(s, e, n), f = Re + f, p = !0), Jn(s, f) ? Lt(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !ke && G(_n, f) ? Lt(s, e, n) : (P && (f = Mn(f)), Un(o, u, f) ? (f = Kn(o, u, c, f), f !== d && qn(e, s, c, f) && p && St(t.removed)) : Lt(s, e, n)) : Lt(s, e, n));
		}
		$(k.afterSanitizeAttributes, e, null), Vn(e, n);
	}, Xn = function(e) {
		let t = null, n = jn(e);
		for ($(k.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if ($(k.uponSanitizeShadowNode, t, null), Hn(t, e), Yn(t, e), Q(t.content) && Xn(t.content), b(t) === Z.element) {
			let e = ee(t);
			Q(e) && (Zn(e), Xn(e));
		}
		P && Pn(e), $(k.afterSanitizeShadowDOM, e, null);
	}, Zn = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				Xn(e.shadow);
				continue;
			}
			let n = e.node, r = b(n) === Z.element, i = g(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = y ? y(n) : null;
				if (typeof e == "string" && z(e) === "template") {
					let e = n.content;
					Q(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = ee(n);
				Q(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (Qe = !e, Qe && (e = "<!-->"), typeof e != "string" && !In(e) && (e = Ut(e), typeof e != "string")) throw K("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		Ae ? (A = je, j = L) : dt(n), (k.uponSanitizeElement.length > 0 || k.uponSanitizeAttribute.length > 0) && (A = Y(A)), k.uponSanitizeAttribute.length > 0 && (j = Y(j)), t.removed = [];
		let c = Be && typeof e != "string" && In(e), l = [], u = Ve;
		if (c) {
			kn(e);
			let t = re(e);
			if (typeof t == "string") {
				let n = z(t);
				if (!A[n] || we[n]) throw It(e), K("root node is forbidden and cannot be sanitized in-place");
			}
			if (Fn(e)) throw It(e), K("root node is clobbered and cannot be sanitized in-place");
			l = q(e), Ve = Dt();
		} else if (In(e)) i = An("<!---->"), a = i.ownerDocument.importNode(e, !0), a.nodeType === Z.element && a.nodeName === "BODY" || a.nodeName === "HTML" ? i = a : i.appendChild(a), Zn(i);
		else {
			if (!Ne && !P && !I && e.indexOf("<") === -1) return S && Fe ? T(e) : e;
			if (i = An(e), !i) return Ne ? null : Fe ? C : "";
		}
		i && Me && H(i.firstChild);
		let d = c ? e : i;
		try {
			c && Zn(e);
			let t = jn(d);
			for (; o = t.nextNode();) Hn(o, d), Yn(o, d), Q(o.content) && Xn(o.content);
			c && Tn(e, l);
		} catch (t) {
			throw c && (It(e), Ht(e, l)), t;
		} finally {
			Ve = u;
		}
		if (c) {
			if (Ht(e, l)) throw K("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return P && Nn(e), e;
		}
		if (Ne) {
			if (P && Nn(i), Pe) for (s = ue.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (j.shadowroot || j.shadowrootmode) && (s = fe.call(r, s, !0)), s;
		}
		let f = I ? i.outerHTML : i.innerHTML;
		return I && A["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && G(fn, i.ownerDocument.doctype.name) && (f = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + f), P && (f = Mn(f)), S && Fe ? T(f) : f;
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		dt(e), Ae = !0, je = A, L = j;
	}, t.clearConfig = function() {
		ct = null, Ae = !1, je = null, L = null, S = ae, C = "";
	}, t.isValidAttribute = function(e, t, n) {
		ct || dt({});
		let r = z(e), i = z(t);
		return typeof n == "string" && (Jn(t, n) || !ke && G(_n, n)) ? !1 : Un(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && W(k, e) && Ct(k[e], t);
	}, t.removeHook = function(e, t) {
		if (W(k, e)) {
			if (t !== void 0) {
				let n = xt(k[e], t);
				return n === -1 ? void 0 : Tt(k[e], n, 1)[0];
			}
			return St(k[e]);
		}
	}, t.removeHooks = function(e) {
		W(k, e) && (k[e] = []);
	}, t.removeAllHooks = function() {
		k = xn();
	}, t;
}
var Tn = wn(), En = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = /["'&<>]/;
	t.exports = r;
	function r(e) {
		var t = "" + e, r = n.exec(t);
		if (!r) return t;
		var i, a = "", o = 0, s = 0;
		for (o = r.index; o < t.length; o++) {
			switch (t.charCodeAt(o)) {
				case 34:
					i = "&quot;";
					break;
				case 38:
					i = "&amp;";
					break;
				case 39:
					i = "&#39;";
					break;
				case 60:
					i = "&lt;";
					break;
				case 62:
					i = "&gt;";
					break;
				default: continue;
			}
			s !== o && (a += t.substring(s, o)), s = o + 1, a += i;
		}
		return s === o ? a : a + t.substring(s, o);
	}
})))(), 1);
function Dn() {
	return globalThis._nc_l10n_locale;
}
function On() {
	return Dn().replaceAll(/_/g, "-");
}
function kn() {
	return globalThis._nc_l10n_language;
}
function An(e) {
	let t = e || kn();
	return [
		"ae",
		"ar",
		"arc",
		"arz",
		"bcc",
		"bqi",
		"ckb",
		"dv",
		"fa",
		"glk",
		"ha",
		"he",
		"khw",
		"ks",
		"ku",
		"mzn",
		"nqo",
		"pnb",
		"ps",
		"sd",
		"ug",
		"ur",
		"ur-PK",
		"uz-AF",
		"yi"
	].includes(t);
}
globalThis._nc_l10n_locale ??= typeof document < "u" && document.documentElement.dataset.locale || Intl.DateTimeFormat().resolvedOptions().locale.replaceAll(/-/g, "_"), globalThis._nc_l10n_language ??= typeof document < "u" && document.documentElement.lang || (globalThis.navigator?.language ?? "en");
function jn(e) {
	return {
		translations: globalThis._oc_l10n_registry_translations[e] ?? {},
		pluralFunction: globalThis._oc_l10n_registry_plural_functions[e] ?? ((e) => e)
	};
}
globalThis._oc_l10n_registry_translations ??= {}, globalThis._oc_l10n_registry_plural_functions ??= {};
function Mn(e, t, n, r, i) {
	let a = typeof n == "object" ? n : void 0, o = typeof r == "number" ? r : typeof n == "number" ? n : void 0, s = {
		escape: !0,
		sanitize: !0,
		...typeof i == "object" ? i : typeof r == "object" ? r : {}
	}, c = (e) => e, l = (s.sanitize ? Tn.sanitize : c) || c, u = s.escape ? En.default : c, d = (e) => typeof e == "string" || typeof e == "number", f = (e, t, n) => e.replace(/%n/g, "" + n).replace(/{([^{}]*)}/g, (e, n) => {
		if (t === void 0 || !(n in t)) return u(e);
		let r = t[n];
		return d(r) ? u(`${r}`) : typeof r == "object" && d(r.value) ? (r.escape === !1 ? c : En.default)(`${r.value}`) : u(e);
	}), p = (i?.bundle ?? jn(e)).translations[t] || t;
	return p = Array.isArray(p) ? p[0] : p, l(typeof a == "object" || o !== void 0 ? f(p, a, o) : p);
}
function Nn(e, t, n, r, i, a) {
	let o = "_" + t + "_::_" + n + "_", s = a?.bundle ?? jn(e), c = s.translations[o];
	if (c !== void 0) {
		let t = c;
		if (Array.isArray(t)) return Mn(e, t[s.pluralFunction(r)], i, r, a);
	}
	return r === 1 ? Mn(e, t, i, r, a) : Mn(e, n, i, r, a);
}
function Pn(e, t = kn()) {
	switch (t === "pt-BR" && (t = "xbr"), t.length > 3 && (t = t.substring(0, t.lastIndexOf("-"))), t) {
		case "az":
		case "bo":
		case "dz":
		case "id":
		case "ja":
		case "jv":
		case "ka":
		case "km":
		case "kn":
		case "ko":
		case "ms":
		case "th":
		case "tr":
		case "vi":
		case "zh": return 0;
		case "af":
		case "bn":
		case "bg":
		case "ca":
		case "da":
		case "de":
		case "el":
		case "en":
		case "eo":
		case "es":
		case "et":
		case "eu":
		case "fa":
		case "fi":
		case "fo":
		case "fur":
		case "fy":
		case "gl":
		case "gu":
		case "ha":
		case "he":
		case "hu":
		case "is":
		case "it":
		case "ku":
		case "lb":
		case "ml":
		case "mn":
		case "mr":
		case "nah":
		case "nb":
		case "ne":
		case "nl":
		case "nn":
		case "no":
		case "oc":
		case "om":
		case "or":
		case "pa":
		case "pap":
		case "ps":
		case "pt":
		case "so":
		case "sq":
		case "sv":
		case "sw":
		case "ta":
		case "te":
		case "tk":
		case "ur":
		case "zu": return e === 1 ? 0 : 1;
		case "am":
		case "bh":
		case "fil":
		case "fr":
		case "gun":
		case "hi":
		case "hy":
		case "ln":
		case "mg":
		case "nso":
		case "xbr":
		case "ti":
		case "wa": return e === 0 || e === 1 ? 0 : 1;
		case "be":
		case "bs":
		case "hr":
		case "ru":
		case "sh":
		case "sr":
		case "uk": return e % 10 == 1 && e % 100 != 11 ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2;
		case "cs":
		case "sk": return e === 1 ? 0 : e >= 2 && e <= 4 ? 1 : 2;
		case "ga": return e === 1 ? 0 : e === 2 ? 1 : 2;
		case "lt": return e % 10 == 1 && e % 100 != 11 ? 0 : e % 10 >= 2 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2;
		case "sl": return e % 100 == 1 ? 0 : e % 100 == 2 ? 1 : e % 100 == 3 || e % 100 == 4 ? 2 : 3;
		case "mk": return e % 10 == 1 ? 0 : 1;
		case "mt": return e === 1 ? 0 : e === 0 || e % 100 > 1 && e % 100 < 11 ? 1 : e % 100 > 10 && e % 100 < 20 ? 2 : 3;
		case "lv": return e === 0 ? 0 : e % 10 == 1 && e % 100 != 11 ? 1 : 2;
		case "pl": return e === 1 ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 12 || e % 100 > 14) ? 1 : 2;
		case "cy": return e === 1 ? 0 : e === 2 ? 1 : e === 8 || e === 11 ? 2 : 3;
		case "ro": return e === 1 ? 0 : e === 0 || e % 100 > 0 && e % 100 < 20 ? 1 : 2;
		case "ar": return e === 0 ? 0 : e === 1 ? 1 : e === 2 ? 2 : e % 100 >= 3 && e % 100 <= 10 ? 3 : e % 100 >= 11 && e % 100 <= 99 ? 4 : 5;
		default: return 0;
	}
}
// node_modules/@nextcloud/l10n/dist/index.mjs
function Fn(e = Date.now(), t = {}) {
	let n = {
		ignoreSeconds: !1,
		language: kn(),
		relativeTime: "long",
		...t
	}, r = new Date(e), i = new Intl.RelativeTimeFormat([n.language, kn()], {
		numeric: "auto",
		style: n.relativeTime
	}), a = (r.getTime() - Date.now()) / 1e3;
	if (Math.abs(a) < 59.5) return n.ignoreSeconds || i.format(Math.round(a), "second");
	let o = a / 60;
	if (Math.abs(o) <= 59) return i.format(Math.round(o), "minute");
	let s = o / 60;
	if (Math.abs(s) < 23.5) return i.format(Math.round(s), "hour");
	let c = s / 24;
	if (Math.abs(c) < 6.5) return i.format(Math.round(c), "day");
	if (Math.abs(c) < 27.5) {
		let e = c / 7;
		return i.format(Math.round(e), "week");
	}
	let l = c / 30, u = Math.abs(l) < 11 ? {
		month: n.relativeTime,
		day: "numeric"
	} : {
		year: n.relativeTime === "narrow" ? "2-digit" : "numeric",
		month: n.relativeTime
	};
	return new Intl.DateTimeFormat([n.language, kn()], u).format(r);
}
// node_modules/@nextcloud/files/dist/utils/fileSize.mjs
var Q = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB",
	"PB"
], In = [
	"B",
	"KiB",
	"MiB",
	"GiB",
	"TiB",
	"PiB"
];
function $(e, t = !1, n = !1, r = !1) {
	n &&= !r, typeof e == "string" && (e = Number(e));
	let i = e > 0 ? Math.floor(Math.log(e) / Math.log(r ? 1e3 : 1024)) : 0;
	i = Math.min((n ? In.length : Q.length) - 1, i);
	let a = n ? In[i] : Q[i], o = (e / (r ? 1e3 : 1024) ** i).toFixed(1);
	return t === !0 && i === 0 ? (o === "0.0" ? "0 " : "< 1 ") + (n ? In[1] : Q[1]) : (o = i < 2 ? parseFloat(o).toFixed(0) : parseFloat(o).toLocaleString(On()), o + " " + a);
}
// node_modules/@nextcloud/files/dist/utils/sorting.mjs
function Ln(e) {
	if (u(e)) {
		let t = Date.prototype.getTime.call(e);
		return Number.isNaN(t) ? String(e) : new Date(t).toISOString();
	}
	return String(e);
}
function Rn(e, t, n) {
	t ??= [(e) => e], n ??= [];
	let r = t.map((e, t) => (n[t] ?? "asc") === "asc" ? 1 : -1), i = Intl.Collator([kn(), On()], {
		numeric: !0,
		usage: "sort"
	});
	return [...e].sort((e, n) => {
		for (let [a, o] of t.entries()) {
			let t = i.compare(Ln(o(e)), Ln(o(n)));
			if (t !== 0) return t * r[a];
		}
		return 0;
	});
}
// node_modules/@nextcloud/files/dist/utils/fileSorting.mjs
var zn = Object.freeze({
	Name: "basename",
	Modified: "mtime",
	Size: "size"
});
function Bn(e, t = {}) {
	let r = {
		sortingMode: zn.Name,
		sortingOrder: "asc",
		...t
	};
	function i(e) {
		let t = e.displayname || e.attributes?.displayname || e.basename || "";
		return e.type === n.Folder ? t : t.lastIndexOf(".") > 0 ? t.slice(0, t.lastIndexOf(".")) : t;
	}
	return Rn(e, [
		...r.sortFavoritesFirst ? [(e) => e.attributes?.favorite !== 1] : [],
		...r.sortFoldersFirst ? [(e) => e.type !== "folder"] : [],
		...r.sortingMode === zn.Name ? [] : [(e) => e[r.sortingMode] ?? e.attributes[r.sortingMode]],
		(e) => i(e),
		(e) => e.basename
	], [
		...r.sortFavoritesFirst ? ["asc"] : [],
		...r.sortFoldersFirst ? ["asc"] : [],
		...r.sortingMode === zn.Modified ? [r.sortingOrder === "asc" ? "desc" : "asc"] : [],
		...r.sortingMode !== zn.Modified && r.sortingMode !== zn.Name ? [r.sortingOrder] : [],
		r.sortingOrder,
		r.sortingOrder
	]);
}
export { ge as A, d as B, Fe as C, Te as D, Ce as E, le as F, n as G, s as H, ue as I, v as L, me as M, he as N, P as O, de as P, ee as R, Re as S, je as T, c as U, a as V, r as W, Ze as _, kn as a, Le as b, Mn as c, it as d, rt as f, et as g, tt as h, On as i, k as j, j as k, Nn as l, nt as m, $ as n, Pn as o, at as p, Fn as r, An as s, Bn as t, Tn as u, Ue as v, we as w, ze as x, Ve as y, _ as z };
