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
var ee = class e {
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
		return this.source.startsWith("blob:") ? this._data.permissions ?? r.READ : this.owner === null && !this.isDavResource ? r.READ : this._data.permissions === void 0 ? r.NONE : this._data.permissions;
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
}, te = class extends ee {
	constructor(...[e, t]) {
		super(e, t);
	}
	get type() {
		return n.File;
	}
}, g = class extends ee {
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
}, ne = class extends EventTarget {
	dispatchTypedEvent(e, t) {
		return super.dispatchEvent(t);
	}
};
window._nc_files_scope ??= {}, window._nc_files_scope.v4_0 ??= {};
var _ = window._nc_files_scope.v4_0, v = class extends ne {};
function y() {
	return _.registry ??= new v(), _.registry;
}
// node_modules/semver/internal/debug.js
var b = /* @__PURE__ */ t(((e, t) => {
	t.exports = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {};
})), x = /* @__PURE__ */ t(((e, t) => {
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
})), S = /* @__PURE__ */ t(((e, t) => {
	var { MAX_SAFE_COMPONENT_LENGTH: n, MAX_SAFE_BUILD_LENGTH: r, MAX_LENGTH: i } = x(), a = b();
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
})), re = /* @__PURE__ */ t(((e, t) => {
	var n = Object.freeze({ loose: !0 }), r = Object.freeze({});
	t.exports = (e) => e ? typeof e == "object" ? e : n : r;
})), ie = /* @__PURE__ */ t(((e, t) => {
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
	var n = b(), { MAX_LENGTH: r, MAX_SAFE_INTEGER: i } = x(), { safeRe: a, t: o } = S(), s = re(), { compareIdentifiers: c } = ie(), l = (e, t) => {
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
})), w = /* @__PURE__ */ t(((e, t) => {
	var n = C();
	t.exports = (e, t) => new n(e, t).major;
})), T = /* @__PURE__ */ t(((e, t) => {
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
})), E = /* @__PURE__ */ t(((e, t) => {
	var n = T();
	t.exports = (e, t) => {
		let r = n(e, t);
		return r ? r.version : null;
	};
})), ae = /* @__PURE__ */ e(w(), 1), D = /* @__PURE__ */ e(E(), 1), oe = class {
	bus;
	constructor(e) {
		typeof e.getVersion != "function" || !(0, D.default)(e.getVersion()) ? console.warn("Proxying an event bus with an unknown or invalid version") : (0, ae.default)(e.getVersion()) !== (0, ae.default)(this.getVersion()) && console.warn("Proxying an event bus of version " + e.getVersion() + " with " + this.getVersion()), this.bus = e;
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
}, O = class {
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
}, se = null;
function k() {
	return se === null ? typeof window > "u" ? new Proxy({}, { get: () => () => console.error("Window not available, EventBus can not be established!") }) : (window.OC?._eventBus && window._nc_event_bus === void 0 && (console.warn("found old event bus instance at OC._eventBus. Update your version!"), window._nc_event_bus = window.OC._eventBus), se = window?._nc_event_bus === void 0 ? window._nc_event_bus = new O() : new oe(window._nc_event_bus)) : se;
}
function ce(e, t) {
	k().subscribe(e, t);
}
function le(e, t) {
	k().unsubscribe(e, t);
}
function ue(e, ...t) {
	k().emit(e, ...t);
}
// node_modules/@nextcloud/router/dist/index.mjs
var de = (e) => "/remote.php/" + e;
function et(e, t) {
	return ot(t), (t?.baseURL ?? (at(), window.location.protocol + "//" + window.location.host + it())) + de(e);
}
function tt(e, t, n) {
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
function nt(e, t, n) {
	let r = {
		noRewrite: !1,
		...n || {}
	};
	ot(r);
	let i = n?.baseURL ?? it();
	return !r.noRewrite && typeof window < "u" && window.OC?.config?.modRewriteWorking === !0 ? i + tt(e, t, n) : i + "/index.php" + tt(e, t, n);
}
function A(e, t) {
	return t.includes(".") ? rt(e, "img", t) : rt(e, "img", `${t}.svg`);
}
function rt(e, t, n) {
	at();
	let r = window.OC?.coreApps?.includes(e) ?? !1, i = n.slice(-3) === "php", a = it();
	return i && !r ? (a += `/index.php/apps/${e}`, t && (a += `/${encodeURI(t)}`), n !== "index.php" && (a += `/${n}`)) : !i && !r ? (a = function(e) {
		return at(), (window._oc_appswebroots ?? {})[e] ?? "";
	}(e), t && (a += `/${t}/`), a.at(-1) !== "/" && (a += "/"), a += n) : ((e === "settings" || e === "core" || e === "search") && t === "ajax" && (a += "/index.php"), e && (a += `/${e}`), t && (a += `/${t}`), a += `/${n}`), a;
}
function it() {
	at();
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
function at() {
	if (typeof window > "u") throw Error("This function is only available in a DOM environment");
}
function ot(e) {
	if (typeof window > "u" && !e?.baseURL) throw Error("This function requires baseURL option to be provided in non-DOM environments");
}
// node_modules/@nextcloud/browser-storage/dist/ScopedStorage.js
var st = class e {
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
}, ct = class {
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
		return new st(this.appId, this.persisted ? window.localStorage : window.sessionStorage, !this.clearedOnLogout);
	}
};
// node_modules/@nextcloud/browser-storage/dist/index.js
function lt(e) {
	return new ct(e);
}
// node_modules/@nextcloud/auth/dist/index.mjs
ce("csrf-token-update", ({ token: e, _internal: t }) => {
	t || dt(e);
});
function ut() {
	return globalThis._nc_auth_requestToken ? globalThis._nc_auth_requestToken : globalThis.document ? document.head.dataset.requesttoken ?? null : null;
}
function dt(e) {
	if (!e || typeof e != "string") throw Error("Invalid CSRF token given", { cause: { token: e } });
	globalThis._nc_auth_requestToken !== e && (globalThis._nc_auth_requestToken = e, globalThis.document && (document.head.dataset.requesttoken = e), ue("csrf-token-update", {
		token: e,
		_internal: !0
	}));
}
async function j() {
	let e = nt("/csrftoken"), t = await fetch(e);
	if (!t.ok) throw Error("Could not fetch CSRF token from API", { cause: t });
	try {
		let { token: e } = await t.json();
		return dt(e), e;
	} catch (e) {
		throw Error("Could not parse CSRF token from API response", { cause: e });
	}
}
function en(e) {
	let t = async ({ token: t }) => {
		try {
			e(t);
		} catch (e) {
			console.error("Error updating CSRF token observer", e);
		}
	};
	return ce("csrf-token-update", t), () => le("csrf-token-update", t);
}
var M = lt("public").persist().build(), tn = class {
	_displayName;
	uid;
	isAdmin;
	constructor() {
		M.getItem("guestUid") || M.setItem("guestUid", rn()), this._displayName = M.getItem("guestNickname") || "", this.uid = M.getItem("guestUid") || rn(), this.isAdmin = !1, ce("user:info:changed", (e) => {
			this._displayName = e.displayName, M.setItem("guestNickname", e.displayName || "");
		});
	}
	get displayName() {
		return this._displayName;
	}
	set displayName(e) {
		this._displayName = e, M.setItem("guestNickname", e), ue("user:info:changed", this);
	}
}, N;
function nn(e) {
	if (!e || e.trim().length === 0) throw Error("Nickname cannot be empty");
	(N ||= new tn()).displayName = e;
}
function rn() {
	return globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
var P;
function an(e, t) {
	return e ? e.getAttribute(t) : null;
}
function on() {
	if (P !== void 0) return P;
	let e = document?.getElementsByTagName("head")[0];
	if (!e) return null;
	let t = an(e, "data-user");
	return P = t === null ? null : {
		uid: t,
		displayName: an(e, "data-user-displayname"),
		isAdmin: !!window._oc_isadmin
	};
}
// node_modules/@nextcloud/logger/dist/index.mjs
var F = /* @__PURE__ */ ((e) => (e[e.Debug = 0] = "Debug", e[e.Info = 1] = "Info", e[e.Warn = 2] = "Warn", e[e.Error = 3] = "Error", e[e.Fatal = 4] = "Fatal", e))(F || {}), sn = class {
	context;
	constructor(e) {
		this.context = e || {};
	}
	formatMessage(e, t, n) {
		let r = "[" + F[t].toUpperCase() + "] ";
		return n && n.app && (r += n.app + ": "), typeof e == "string" ? r + e : (r += `Unexpected ${e.name}`, e.message && (r += ` "${e.message}"`), t === F.Debug && e.stack && (r += `

Stack trace:
${e.stack}`), r);
	}
	log(e, t, n) {
		if (!(typeof this.context?.level == "number" && e < this.context?.level)) switch (typeof t == "object" && n?.error === void 0 && (n.error = t), e) {
			case F.Debug:
				console.debug(this.formatMessage(t, F.Debug, n), n);
				break;
			case F.Info:
				console.info(this.formatMessage(t, F.Info, n), n);
				break;
			case F.Warn:
				console.warn(this.formatMessage(t, F.Warn, n), n);
				break;
			case F.Error:
				console.error(this.formatMessage(t, F.Error, n), n);
				break;
			case F.Fatal:
			default: console.error(this.formatMessage(t, F.Fatal, n), n);
		}
	}
	debug(e, t) {
		this.log(F.Debug, e, Object.assign({}, this.context, t));
	}
	info(e, t) {
		this.log(F.Info, e, Object.assign({}, this.context, t));
	}
	warn(e, t) {
		this.log(F.Warn, e, Object.assign({}, this.context, t));
	}
	error(e, t) {
		this.log(F.Error, e, Object.assign({}, this.context, t));
	}
	fatal(e, t) {
		this.log(F.Fatal, e, Object.assign({}, this.context, t));
	}
};
function I(e) {
	return new sn(e);
}
var cn = class {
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
		let e = on();
		return e !== null && (this.context.uid = e.uid), this;
	}
	detectLogLevel() {
		let e = this, t = () => {
			document.readyState === "complete" || document.readyState === "interactive" ? (e.context.level = window._oc_config?.loglevel ?? F.Warn, window._oc_debug && (e.context.level = F.Debug), document.removeEventListener("readystatechange", t)) : document.addEventListener("readystatechange", t);
		};
		return t(), this;
	}
	build() {
		return this.context.level === void 0 && this.detectLogLevel(), this.factory(this.context);
	}
};
function L() {
	return new cn(I);
}
// node_modules/@nextcloud/files/dist/utils/logger.mjs
var ln = L().setApp("@nextcloud/files").detectUser().build(), un = Object.freeze({
	DEFAULT: "default",
	HIDDEN: "hidden"
});
function dn(e) {
	tr(e), _.fileActions ??= /* @__PURE__ */ new Map(), _.fileActions.has(e.id) ? ln.error(`FileAction ${e.id} already registered`, { action: e }) : (_.fileActions.set(e.id, e), y().dispatchTypedEvent("register:action", new CustomEvent("register:action", { detail: e })));
}
function er() {
	return _.fileActions ? [..._.fileActions.values()] : [];
}
function tr(e) {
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
	if (e.default && !Object.values(un).includes(e.default)) throw Error("Invalid default");
	if ("inline" in e && typeof e.inline != "function") throw Error("Invalid inline function");
	if ("renderInline" in e && typeof e.renderInline != "function") throw Error("Invalid renderInline function");
	if ("hotkey" in e && e.hotkey !== void 0) {
		if (typeof e.hotkey != "object") throw Error("Invalid hotkey configuration");
		if (typeof e.hotkey.key != "string" || !e.hotkey.key) throw Error("Missing or invalid hotkey key");
		if (typeof e.hotkey.description != "string" || !e.hotkey.description) throw Error("Missing or invalid hotkey description");
	}
}
// node_modules/@nextcloud/files/dist/ui/actions/fileListAction.mjs
function nr(e) {
	rr(e), _.fileListActions ??= /* @__PURE__ */ new Map(), _.fileListActions.has(e.id) ? ln.error(`FileListAction with id "${e.id}" is already registered`, { action: e }) : (_.fileListActions.set(e.id, e), y().dispatchTypedEvent("register:listAction", new CustomEvent("register:listAction", { detail: e })));
}
function rr(e) {
	if (!e.id || typeof e.id != "string") throw Error("Invalid id");
	if (!e.displayName || typeof e.displayName != "function") throw Error("Invalid displayName function");
	if ("iconSvgInline" in e && typeof e.iconSvgInline != "function") throw Error("Invalid iconSvgInline function");
	if ("order" in e && typeof e.order != "number") throw Error("Invalid order");
	if ("enabled" in e && typeof e.enabled != "function") throw Error("Invalid enabled function");
	if (!e.exec || typeof e.exec != "function") throw Error("Invalid exec function");
}
// node_modules/@nextcloud/files/dist/ui/headers/listHeaders.mjs
function ir(e) {
	ar(e), _.fileListHeaders ??= /* @__PURE__ */ new Map(), _.fileListHeaders.has(e.id) ? ln.error(`Header ${e.id} already registered`, { header: e }) : (_.fileListHeaders.set(e.id, e), y().dispatchTypedEvent("register:listHeader", new CustomEvent("register:listHeader", { detail: e })));
}
function ar(e) {
	if (!e.id || !e.render || !e.updated) throw Error("Invalid header: id, render and updated are required");
	if (typeof e.id != "string") throw Error("Invalid id property");
	if (e.enabled !== void 0 && typeof e.enabled != "function") throw Error("Invalid enabled property");
	if (e.render && typeof e.render != "function") throw Error("Invalid render property");
	if (e.updated && typeof e.updated != "function") throw Error("Invalid updated property");
}
// node_modules/@nextcloud/files/dist/ui/navigation/column.mjs
function or(e) {
	if (typeof e != "object" || !e) throw Error("View column must be an object");
	if (!e.id || typeof e.id != "string") throw Error("A column id is required");
	if (!e.title || typeof e.title != "string") throw Error("A column title is required");
	if (!e.render || typeof e.render != "function") throw Error("A render function is required");
	l(e, "sort", "function"), l(e, "summary", "function");
}
// __vite-browser-external
var sr = /* @__PURE__ */ t(((e, t) => {
	t.exports = {};
})), cr = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t, n) => {
	(function(e) {
		e.parser = function(e, t) {
			return new n(e, t);
		}, e.SAXParser = n, e.SAXStream = c, e.createStream = function(e, t) {
			return new c(e, t);
		}, e.MAX_BUFFER_LENGTH = 65536;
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
		function n(r, i) {
			if (!(this instanceof n)) return new n(r, i);
			var a = this;
			(function(e) {
				for (var n = 0, r = t.length; n < r; n++) e[t[n]] = "";
			})(a), a.q = a.c = "", a.bufferCheckPosition = e.MAX_BUFFER_LENGTH, a.encoding = null, a.opt = i || {}, a.opt.lowercase = a.opt.lowercase || a.opt.lowercasetags, a.looseCase = a.opt.lowercase ? "toLowerCase" : "toUpperCase", a.opt.maxEntityCount = a.opt.maxEntityCount || 512, a.opt.maxEntityDepth = a.opt.maxEntityDepth || 4, a.entityCount = a.entityDepth = 0, a.tags = [], a.closed = a.closedRoot = a.sawRoot = !1, a.tag = a.error = null, a.strict = !!r, a.noscript = !!(r || a.opt.noscript), a.state = b.BEGIN, a.strictEntities = a.opt.strictEntities, a.ENTITIES = a.strictEntities ? Object.create(e.XML_ENTITIES) : Object.create(e.ENTITIES), a.attribList = [], a.opt.xmlns && (a.ns = Object.create(p)), a.opt.unquotedAttributeValues === void 0 && (a.opt.unquotedAttributeValues = !r), a.trackPosition = a.opt.position !== !1, a.trackPosition && (a.position = a.line = a.column = 0), S(a, "onready");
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
						w(n);
						break;
					case "cdata":
						C(n, "oncdata", n.cdata), n.cdata = "";
						break;
					case "script":
						C(n, "onscript", n.script), n.script = "";
						break;
					default: E(n, "Max buffer length exceeded: " + t[a]);
				}
				i = Math.max(i, s);
			}
			n.bufferCheckPosition = e.MAX_BUFFER_LENGTH - i + n.position;
		}
		function i(e) {
			w(e), e.cdata !== "" && (C(e, "oncdata", e.cdata), e.cdata = ""), e.script !== "" && (C(e, "onscript", e.script), e.script = "");
		}
		n.prototype = {
			end: function() {
				ae(this);
			},
			write: function(t) {
				var n = this;
				if (this.error) throw this.error;
				if (n.closed) return E(n, "Cannot write after close. Assign an onready handler.");
				if (t === null) return ae(n);
				typeof t == "object" && (t = t.toString());
				for (var i = 0, a = ""; a = et(t, i++), n.c = a, a;) switch (n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++), n.state) {
					case b.BEGIN:
						if (n.state = b.BEGIN_WHITESPACE, a === "\ufeff") continue;
						de(n, a);
						continue;
					case b.BEGIN_WHITESPACE:
						de(n, a);
						continue;
					case b.TEXT:
						if (n.sawRoot && !n.closedRoot) {
							for (var o = i - 1; a && a !== "<" && a !== "&";) (a = et(t, i++)) && n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++);
							n.textNode += t.substring(o, i - 1);
						}
						a === "<" && !(n.sawRoot && n.closedRoot && !n.strict) ? (n.state = b.OPEN_WAKA, n.startTagPosition = n.position) : (g(a) || n.sawRoot && !n.closedRoot || D(n, "Text data outside of root node."), a === "&" ? n.state = b.TEXT_ENTITY : n.textNode += a);
						continue;
					case b.SCRIPT:
						a === "<" ? n.state = b.SCRIPT_ENDING : n.script += a;
						continue;
					case b.SCRIPT_ENDING:
						a === "/" ? n.state = b.CLOSE_TAG : (n.script += "<" + a, n.state = b.SCRIPT);
						continue;
					case b.OPEN_WAKA:
						if (a === "!") n.state = b.SGML_DECL, n.sgmlDecl = "";
						else if (!g(a)) {
							if (v(m, a)) n.state = b.OPEN_TAG, n.tagName = a;
							else if (a === "/") n.state = b.CLOSE_TAG, n.tagName = "";
							else if (a === "?") n.state = b.PROC_INST, n.procInstName = n.procInstBody = "";
							else {
								if (D(n, "Unencoded <"), n.startTagPosition + 1 < n.position) {
									var s = n.position - n.startTagPosition;
									a = Array(s).join(" ") + a;
								}
								n.textNode += "<" + a, n.state = b.TEXT;
							}
						}
						continue;
					case b.SGML_DECL:
						if (n.sgmlDecl + a === "--") {
							n.state = b.COMMENT, n.comment = "", n.sgmlDecl = "";
							continue;
						}
						n.doctype && n.doctype !== !0 && n.sgmlDecl ? (n.state = b.DOCTYPE_DTD, n.doctype += "<!" + n.sgmlDecl + a, n.sgmlDecl = "") : l.test(n.sgmlDecl + a) ? (C(n, "onopencdata"), n.state = b.CDATA, n.sgmlDecl = "", n.cdata = "") : u.test(n.sgmlDecl + a) ? (n.state = b.DOCTYPE, (n.doctype || n.sawRoot) && D(n, "Inappropriately located doctype declaration"), n.doctype = "", n.sgmlDecl = "") : a === ">" ? (C(n, "onsgmldeclaration", n.sgmlDecl), n.sgmlDecl = "", n.state = b.TEXT) : (ne(a) && (n.state = b.SGML_DECL_QUOTED), n.sgmlDecl += a);
						continue;
					case b.SGML_DECL_QUOTED:
						a === n.q && (n.state = b.SGML_DECL, n.q = ""), n.sgmlDecl += a;
						continue;
					case b.DOCTYPE:
						a === ">" ? (n.state = b.TEXT, C(n, "ondoctype", n.doctype), n.doctype = !0) : (n.doctype += a, a === "[" ? n.state = b.DOCTYPE_DTD : ne(a) && (n.state = b.DOCTYPE_QUOTED, n.q = a));
						continue;
					case b.DOCTYPE_QUOTED:
						n.doctype += a, a === n.q && (n.q = "", n.state = b.DOCTYPE);
						continue;
					case b.DOCTYPE_DTD:
						a === "]" ? (n.doctype += a, n.state = b.DOCTYPE) : a === "<" ? (n.state = b.OPEN_WAKA, n.startTagPosition = n.position) : ne(a) ? (n.doctype += a, n.state = b.DOCTYPE_DTD_QUOTED, n.q = a) : n.doctype += a;
						continue;
					case b.DOCTYPE_DTD_QUOTED:
						n.doctype += a, a === n.q && (n.state = b.DOCTYPE_DTD, n.q = "");
						continue;
					case b.COMMENT:
						a === "-" ? n.state = b.COMMENT_ENDING : n.comment += a;
						continue;
					case b.COMMENT_ENDING:
						a === "-" ? (n.state = b.COMMENT_ENDED, n.comment = T(n.opt, n.comment), n.comment && C(n, "oncomment", n.comment), n.comment = "") : (n.comment += "-" + a, n.state = b.COMMENT);
						continue;
					case b.COMMENT_ENDED:
						a === ">" ? n.state = n.doctype && n.doctype !== !0 ? b.DOCTYPE_DTD : b.TEXT : (D(n, "Malformed comment"), n.comment += "--" + a, n.state = b.COMMENT);
						continue;
					case b.CDATA:
						for (var o = i - 1; a && a !== "]";) (a = et(t, i++)) && n.trackPosition && (n.position++, a === "\n" ? (n.line++, n.column = 0) : n.column++);
						n.cdata += t.substring(o, i - 1), a === "]" && (n.state = b.CDATA_ENDING);
						continue;
					case b.CDATA_ENDING:
						a === "]" ? n.state = b.CDATA_ENDING_2 : (n.cdata += "]" + a, n.state = b.CDATA);
						continue;
					case b.CDATA_ENDING_2:
						a === ">" ? (n.cdata && C(n, "oncdata", n.cdata), C(n, "onclosecdata"), n.cdata = "", n.state = b.TEXT) : a === "]" ? n.cdata += "]" : (n.cdata += "]]" + a, n.state = b.CDATA);
						continue;
					case b.PROC_INST:
						a === "?" ? n.state = b.PROC_INST_ENDING : g(a) ? n.state = b.PROC_INST_BODY : n.procInstName += a;
						continue;
					case b.PROC_INST_BODY:
						if (!n.procInstBody && g(a)) continue;
						a === "?" ? n.state = b.PROC_INST_ENDING : n.procInstBody += a;
						continue;
					case b.PROC_INST_ENDING:
						if (a === ">") {
							let e = {
								name: n.procInstName,
								body: n.procInstBody
							};
							ie(n, e), C(n, "onprocessinginstruction", e), n.procInstName = n.procInstBody = "", n.state = b.TEXT;
						} else n.procInstBody += "?" + a, n.state = b.PROC_INST_BODY;
						continue;
					case b.OPEN_TAG:
						v(h, a) ? n.tagName += a : (oe(n), a === ">" ? k(n) : a === "/" ? n.state = b.OPEN_TAG_SLASH : (g(a) || D(n, "Invalid character in tag name"), n.state = b.ATTRIB));
						continue;
					case b.OPEN_TAG_SLASH:
						a === ">" ? (k(n, !0), ce(n)) : (D(n, "Forward-slash in opening tag not followed by >"), n.state = b.ATTRIB);
						continue;
					case b.ATTRIB:
						if (g(a)) continue;
						a === ">" ? k(n) : a === "/" ? n.state = b.OPEN_TAG_SLASH : v(m, a) ? (n.attribName = a, n.attribValue = "", n.state = b.ATTRIB_NAME) : D(n, "Invalid attribute name");
						continue;
					case b.ATTRIB_NAME:
						a === "=" ? n.state = b.ATTRIB_VALUE : a === ">" ? (D(n, "Attribute without value"), n.attribValue = n.attribName, se(n), k(n)) : g(a) ? n.state = b.ATTRIB_NAME_SAW_WHITE : v(h, a) ? n.attribName += a : D(n, "Invalid attribute name");
						continue;
					case b.ATTRIB_NAME_SAW_WHITE:
						a === "=" ? n.state = b.ATTRIB_VALUE : g(a) || (D(n, "Attribute without value"), n.tag.attributes[n.attribName] = "", n.attribValue = "", C(n, "onattribute", {
							name: n.attribName,
							value: ""
						}), n.attribName = "", a === ">" ? k(n) : v(m, a) ? (n.attribName = a, n.state = b.ATTRIB_NAME) : (D(n, "Invalid attribute name"), n.state = b.ATTRIB));
						continue;
					case b.ATTRIB_VALUE:
						if (g(a)) continue;
						ne(a) ? (n.q = a, n.state = b.ATTRIB_VALUE_QUOTED) : (n.opt.unquotedAttributeValues || E(n, "Unquoted attribute value"), n.state = b.ATTRIB_VALUE_UNQUOTED, n.attribValue = a);
						continue;
					case b.ATTRIB_VALUE_QUOTED:
						if (a !== n.q) {
							a === "&" ? n.state = b.ATTRIB_VALUE_ENTITY_Q : n.attribValue += a;
							continue;
						}
						se(n), n.q = "", n.state = b.ATTRIB_VALUE_CLOSED;
						continue;
					case b.ATTRIB_VALUE_CLOSED:
						g(a) ? n.state = b.ATTRIB : a === ">" ? k(n) : a === "/" ? n.state = b.OPEN_TAG_SLASH : v(m, a) ? (D(n, "No whitespace between attributes"), n.attribName = a, n.attribValue = "", n.state = b.ATTRIB_NAME) : D(n, "Invalid attribute name");
						continue;
					case b.ATTRIB_VALUE_UNQUOTED:
						if (!_(a)) {
							a === "&" ? n.state = b.ATTRIB_VALUE_ENTITY_U : n.attribValue += a;
							continue;
						}
						se(n), a === ">" ? k(n) : n.state = b.ATTRIB;
						continue;
					case b.CLOSE_TAG:
						if (n.tagName) a === ">" ? ce(n) : v(h, a) ? n.tagName += a : n.script ? (n.script += "</" + n.tagName + a, n.tagName = "", n.state = b.SCRIPT) : (g(a) || D(n, "Invalid tagname in closing tag"), n.state = b.CLOSE_TAG_SAW_WHITE);
						else {
							if (g(a)) continue;
							y(m, a) ? n.script ? (n.script += "</" + a, n.state = b.SCRIPT) : D(n, "Invalid tagname in closing tag.") : n.tagName = a;
						}
						continue;
					case b.CLOSE_TAG_SAW_WHITE:
						if (g(a)) continue;
						a === ">" ? ce(n) : D(n, "Invalid characters in closing tag");
						continue;
					case b.TEXT_ENTITY:
					case b.ATTRIB_VALUE_ENTITY_Q:
					case b.ATTRIB_VALUE_ENTITY_U:
						var c, d;
						switch (n.state) {
							case b.TEXT_ENTITY:
								c = b.TEXT, d = "textNode";
								break;
							case b.ATTRIB_VALUE_ENTITY_Q:
								c = b.ATTRIB_VALUE_QUOTED, d = "attribValue";
								break;
							case b.ATTRIB_VALUE_ENTITY_U: c = b.ATTRIB_VALUE_UNQUOTED, d = "attribValue";
						}
						if (a === ";") {
							var f = le(n);
							n.opt.unparsedEntities && !Object.values(e.XML_ENTITIES).includes(f) ? ((n.entityCount += 1) > n.opt.maxEntityCount && E(n, "Parsed entity count exceeds max entity count"), (n.entityDepth += 1) > n.opt.maxEntityDepth && E(n, "Parsed entity depth exceeds max entity depth"), n.entity = "", n.state = c, n.write(f), --n.entityDepth) : (n[d] += f, n.entity = "", n.state = c);
						} else v(n.entity.length ? te : ee, a) ? n.entity += a : (D(n, "Invalid character in entity name"), n[d] += "&" + n.entity + a, n.entity = "", n.state = c);
						continue;
					default: throw Error(n, "Unknown state: " + n.state);
				}
				return n.position >= n.bufferCheckPosition && r(n), n;
			},
			resume: function() {
				return this.error = null, this;
			},
			close: function() {
				return this.write(null);
			},
			flush: function() {
				i(this);
			}
		};
		var a;
		try {
			a = sr().Stream;
		} catch {
			a = function() {};
		}
		a ||= function() {};
		var o = e.EVENTS.filter(function(e) {
			return e !== "error" && e !== "end";
		});
		function s(e, t) {
			if (e.length >= 2) {
				if (e[0] === 255 && e[1] === 254) return "utf-16le";
				if (e[0] === 254 && e[1] === 255) return "utf-16be";
			}
			return e.length >= 3 && e[0] === 239 && e[1] === 187 && e[2] === 191 ? "utf8" : e.length >= 4 ? e[0] === 60 && e[1] === 0 && e[2] === 63 && e[3] === 0 ? "utf-16le" : e[0] === 0 && e[1] === 60 && e[2] === 0 && e[3] === 63 ? "utf-16be" : "utf8" : t ? "utf8" : null;
		}
		function c(e, t) {
			if (!(this instanceof c)) return new c(e, t);
			a.apply(this), this._parser = new n(e, t), this.writable = !0, this.readable = !0;
			var r = this;
			this._parser.onend = function() {
				r.emit("end");
			}, this._parser.onerror = function(e) {
				r.emit("error", e), r._parser.error = null;
			}, this._decoder = null, this._decoderBuffer = null, o.forEach(function(e) {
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
		c.prototype = Object.create(a.prototype, { constructor: { value: c } }), c.prototype._decodeBuffer = function(e, t) {
			if (this._decoderBuffer &&= (e = Buffer.concat([this._decoderBuffer, e]), null), !this._decoder) {
				var n = s(e, t);
				if (!n) return this._decoderBuffer = e, "";
				this._parser.encoding = n, this._decoder = new TextDecoder(n);
			}
			return this._decoder.decode(e, { stream: !t });
		}, c.prototype.write = function(e) {
			if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(e)) e = this._decodeBuffer(e, !1);
			else if (this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			}
			return this._parser.write(e.toString()), this.emit("data", e), !0;
		}, c.prototype.end = function(e) {
			if (e && e.length && this.write(e), this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			} else if (this._decoder) {
				var n = this._decoder.decode();
				n && (this._parser.write(n), this.emit("data", n));
			}
			return this._parser.end(), !0;
		}, c.prototype.on = function(e, t) {
			var n = this;
			return !n._parser["on" + e] && o.indexOf(e) !== -1 && (n._parser["on" + e] = function() {
				var t = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
				t.splice(0, 0, e), n.emit.apply(n, t);
			}), a.prototype.on.call(n, e, t);
		};
		var l = /^\[CDATA\[$/i, u = /^DOCTYPE$/i, d = "http://www.w3.org/XML/1998/namespace", f = "http://www.w3.org/2000/xmlns/", p = {
			xml: d,
			xmlns: f
		}, m = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, h = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, ee = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, te = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
		function g(e) {
			return e === " " || e === "\n" || e === "\r" || e === "	";
		}
		function ne(e) {
			return e === "\"" || e === "'";
		}
		function _(e) {
			return e === ">" || g(e);
		}
		function v(e, t) {
			return e.test(t);
		}
		function y(e, t) {
			return !v(e, t);
		}
		var b = 0;
		for (var x in e.STATE = {
			BEGIN: b++,
			BEGIN_WHITESPACE: b++,
			TEXT: b++,
			TEXT_ENTITY: b++,
			OPEN_WAKA: b++,
			SGML_DECL: b++,
			SGML_DECL_QUOTED: b++,
			DOCTYPE: b++,
			DOCTYPE_QUOTED: b++,
			DOCTYPE_DTD: b++,
			DOCTYPE_DTD_QUOTED: b++,
			COMMENT_STARTING: b++,
			COMMENT: b++,
			COMMENT_ENDING: b++,
			COMMENT_ENDED: b++,
			CDATA: b++,
			CDATA_ENDING: b++,
			CDATA_ENDING_2: b++,
			PROC_INST: b++,
			PROC_INST_BODY: b++,
			PROC_INST_ENDING: b++,
			OPEN_TAG: b++,
			OPEN_TAG_SLASH: b++,
			ATTRIB: b++,
			ATTRIB_NAME: b++,
			ATTRIB_NAME_SAW_WHITE: b++,
			ATTRIB_VALUE: b++,
			ATTRIB_VALUE_QUOTED: b++,
			ATTRIB_VALUE_CLOSED: b++,
			ATTRIB_VALUE_UNQUOTED: b++,
			ATTRIB_VALUE_ENTITY_Q: b++,
			ATTRIB_VALUE_ENTITY_U: b++,
			CLOSE_TAG: b++,
			CLOSE_TAG_SAW_WHITE: b++,
			SCRIPT: b++,
			SCRIPT_ENDING: b++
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
		}), e.STATE) e.STATE[e.STATE[x]] = x;
		b = e.STATE;
		function S(e, t, n) {
			e[t] && e[t](n);
		}
		function re(e) {
			return e ? e.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
		}
		function ie(e, t) {
			if (e.strict && e.encoding && t && t.name === "xml") {
				var n = function(e) {
					var t = e && e.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
					return t ? t[2] : null;
				}(t.body);
				n && !function(e, t) {
					let n = re(e), r = re(t);
					return !n || !r ? !0 : r === "utf16" ? n === "utf16le" || n === "utf16be" : n === r;
				}(e.encoding, n) && D(e, "XML declaration encoding " + n + " does not match detected stream encoding " + e.encoding.toUpperCase());
			}
		}
		function C(e, t, n) {
			e.textNode && w(e), S(e, t, n);
		}
		function w(e) {
			e.textNode = T(e.opt, e.textNode), e.textNode && S(e, "ontext", e.textNode), e.textNode = "";
		}
		function T(e, t) {
			return e.trim && (t = t.trim()), e.normalize && (t = t.replace(/\s+/g, " ")), t;
		}
		function E(e, t) {
			return w(e), e.trackPosition && (t += "\nLine: " + e.line + "\nColumn: " + e.column + "\nChar: " + e.c), t = Error(t), e.error = t, S(e, "onerror", t), e;
		}
		function ae(e) {
			return e.sawRoot && !e.closedRoot && D(e, "Unclosed root tag"), e.state !== b.BEGIN && e.state !== b.BEGIN_WHITESPACE && e.state !== b.TEXT && E(e, "Unexpected end"), w(e), e.c = "", e.closed = !0, S(e, "onend"), n.call(e, e.strict, e.opt), e;
		}
		function D(e, t) {
			if (typeof e != "object" || !(e instanceof n)) throw Error("bad call to strictFail");
			e.strict && E(e, t);
		}
		function oe(e) {
			e.strict || (e.tagName = e.tagName[e.looseCase]());
			var t = e.tags[e.tags.length - 1] || e, n = e.tag = {
				name: e.tagName,
				attributes: {}
			};
			e.opt.xmlns && (n.ns = t.ns), e.attribList.length = 0, C(e, "onopentagstart", n);
		}
		function O(e, t) {
			var n = e.indexOf(":") < 0 ? ["", e] : e.split(":"), r = n[0], i = n[1];
			return t && e === "xmlns" && (r = "xmlns", i = ""), {
				prefix: r,
				local: i
			};
		}
		function se(e) {
			if (e.strict || (e.attribName = e.attribName[e.looseCase]()), e.attribList.indexOf(e.attribName) !== -1 || e.tag.attributes.hasOwnProperty(e.attribName)) e.attribName = e.attribValue = "";
			else {
				if (e.opt.xmlns) {
					var t = O(e.attribName, !0), n = t.prefix, r = t.local;
					if (n === "xmlns") {
						if (r === "xml" && e.attribValue !== d) D(e, "xml: prefix must be bound to " + d + "\nActual: " + e.attribValue);
						else if (r === "xmlns" && e.attribValue !== f) D(e, "xmlns: prefix must be bound to " + f + "\nActual: " + e.attribValue);
						else {
							var i = e.tag, a = e.tags[e.tags.length - 1] || e;
							i.ns === a.ns && (i.ns = Object.create(a.ns)), i.ns[r] = e.attribValue;
						}
					}
					e.attribList.push([e.attribName, e.attribValue]);
				} else e.tag.attributes[e.attribName] = e.attribValue, C(e, "onattribute", {
					name: e.attribName,
					value: e.attribValue
				});
				e.attribName = e.attribValue = "";
			}
		}
		function k(e, t) {
			if (e.opt.xmlns) {
				var n = e.tag, r = O(e.tagName);
				n.prefix = r.prefix, n.local = r.local, n.uri = n.ns[r.prefix] || "", n.prefix && !n.uri && (D(e, "Unbound namespace prefix: " + JSON.stringify(e.tagName)), n.uri = r.prefix);
				var i = e.tags[e.tags.length - 1] || e;
				n.ns && i.ns !== n.ns && Object.keys(n.ns).forEach(function(t) {
					C(e, "onopennamespace", {
						prefix: t,
						uri: n.ns[t]
					});
				});
				for (var a = 0, o = e.attribList.length; a < o; a++) {
					var s = e.attribList[a], c = s[0], l = s[1], u = O(c, !0), d = u.prefix, f = u.local, p = d === "" ? "" : n.ns[d] || "", m = {
						name: c,
						value: l,
						prefix: d,
						local: f,
						uri: p
					};
					d && d !== "xmlns" && !p && (D(e, "Unbound namespace prefix: " + JSON.stringify(d)), m.uri = d), e.tag.attributes[c] = m, C(e, "onattribute", m);
				}
				e.attribList.length = 0;
			}
			e.tag.isSelfClosing = !!t, e.sawRoot = !0, e.tags.push(e.tag), C(e, "onopentag", e.tag), t || (e.state = !e.noscript && e.tagName.toLowerCase() === "script" ? b.SCRIPT : b.TEXT, e.tag = null, e.tagName = ""), e.attribName = e.attribValue = "", e.attribList.length = 0;
		}
		function ce(e) {
			if (!e.tagName) D(e, "Weird empty close tag."), e.textNode += "</>", e.state = b.TEXT;
			else {
				if (e.script) {
					if (e.tagName !== "script") {
						e.script += "</" + e.tagName + ">", e.tagName = "", e.state = b.SCRIPT;
						return;
					}
					C(e, "onscript", e.script), e.script = "";
				}
				var t = e.tags.length, n = e.tagName;
				e.strict || (n = n[e.looseCase]());
				for (var r = n; t-- && e.tags[t].name !== r;) D(e, "Unexpected close tag");
				if (t < 0) D(e, "Unmatched closing tag: " + e.tagName), e.textNode += "</" + e.tagName + ">", e.state = b.TEXT;
				else {
					e.tagName = n;
					for (var i = e.tags.length; i-- > t;) {
						var a = e.tag = e.tags.pop();
						e.tagName = e.tag.name, C(e, "onclosetag", e.tagName);
						var o = {};
						for (var s in a.ns) o[s] = a.ns[s];
						var c = e.tags[e.tags.length - 1] || e;
						e.opt.xmlns && a.ns !== c.ns && Object.keys(a.ns).forEach(function(t) {
							C(e, "onclosenamespace", {
								prefix: t,
								uri: a.ns[t]
							});
						});
					}
					t === 0 && (e.closedRoot = !0), e.tagName = e.attribValue = e.attribName = "", e.attribList.length = 0, e.state = b.TEXT;
				}
			}
		}
		function le(e) {
			var t = e.entity, n = t.toLowerCase(), r, i = "";
			return e.ENTITIES[t] ? e.ENTITIES[t] : e.ENTITIES[n] ? e.ENTITIES[n] : ((t = n).charAt(0) === "#" && (t.charAt(1) === "x" ? (t = t.slice(2), r = parseInt(t, 16), i = r.toString(16)) : (t = t.slice(1), r = parseInt(t, 10), i = r.toString(10))), t = t.replace(/^0+/, ""), isNaN(r) || i.toLowerCase() !== t || r < 0 || r > 1114111 || !ue(r) ? (D(e, "Invalid character entity"), "&" + e.entity + ";") : String.fromCodePoint(r));
		}
		function ue(e) {
			return e === 9 || e === 10 || e === 13 || e >= 32 && e <= 55295 || e >= 57344 && e <= 65533 || e >= 65536 && e <= 1114111;
		}
		function de(e, t) {
			t === "<" ? (e.state = b.OPEN_WAKA, e.startTagPosition = e.position) : g(t) || (D(e, "Non-whitespace before first tag."), e.textNode = t, e.state = b.TEXT);
		}
		function et(e, t) {
			var n = "";
			return t < e.length && (n = e.charAt(t)), n;
		}
		/* istanbul ignore next */
		String.fromCodePoint || (function() {
			var e = String.fromCharCode, t = Math.floor, n = function() {
				var n = [], r, i, a = -1, o = arguments.length;
				if (!o) return "";
				for (var s = ""; ++a < o;) {
					var c = Number(arguments[a]);
					if (!isFinite(c) || c < 0 || c > 1114111 || t(c) !== c) throw RangeError("Invalid code point: " + c);
					c <= 65535 ? n.push(c) : (c -= 65536, r = (c >> 10) + 55296, i = c % 1024 + 56320, n.push(r, i)), (a + 1 === o || n.length > 16384) && (s += e.apply(null, n), n.length = 0);
				}
				return s;
			};
			/* istanbul ignore next */
			Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
				value: n,
				configurable: !0,
				writable: !0
			}) : String.fromCodePoint = n;
		})();
	})(e === void 0 ? n.sax = {} : e);
})))(), 1), R = {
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
}, lr = {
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
}, ur = class {
	constructor(e) {
		this.options = e ?? {}, this.firstTag = !0, this.onEnd = !1, this.parser = cr.default.parser(!0, { xmlns: !0 }), this.nesting = 0, this.parser.onerror = (e) => {
			e.message.startsWith("Invalid character entity") || (this.fileType = void 0, this.onEnd = !0);
		}, this.parser.onopentag = (e) => {
			++this.nesting, this.firstTag && !this.onEnd && (this.firstTag = !1, e.uri ? this.fileType = R[e.uri] : e.name && (this.fileType = lr[e.name.toLowerCase()]), this.fileType && !this.options.fullScan && (this.onEnd = !0));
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
function dr(e, { validate: t = !0 } = {}) {
	if (typeof e != "string") throw TypeError(`Expected a \`string\`, got \`${typeof e}\``);
	if ((e = e.trim()).length === 0) return !1;
	let n = new ur({ fullScan: t });
	if (t) {
		if (n.write(e), !n.isValid()) return !1;
	} else {
		let t = 0;
		for (; e.length > t && !n.onEnd;) n.write(e.slice(t, Math.min(t + 128, e.length))), t += 128;
	}
	return n.fileType?.ext === "svg";
}
// node_modules/@nextcloud/files/dist/ui/navigation/view.mjs
var ei = class {
	_view;
	constructor(e) {
		ti(e), this._view = e;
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
function ti(e) {
	if (!e.icon || typeof e.icon != "string" || !dr(e.icon)) throw Error("View icon is required and must be a valid svg string");
	if (!e.id || typeof e.id != "string") throw Error("View id is required and must be a string");
	if (!e.getContents || typeof e.getContents != "function") throw Error("View getContents is required and must be a function");
	if (!e.name || typeof e.name != "string") throw Error("View name is required and must be a string");
	if (l(e, "caption", "string"), l(e, "columns", "array"), l(e, "defaultSortKey", "string"), l(e, "emptyCaption", "string"), l(e, "emptyTitle", "string"), l(e, "emptyView", "function"), l(e, "expanded", "boolean"), l(e, "hidden", "boolean"), l(e, "loadChildViews", "function"), l(e, "order", "number"), l(e, "params", "object"), l(e, "parent", "string"), l(e, "sticky", "boolean"), e.columns && (e.columns.forEach(or), e.columns.reduce((e, t) => e.add(t.id), /* @__PURE__ */ new Set()).size !== e.columns.length)) throw Error("View columns must have unique ids");
}
// node_modules/@nextcloud/files/dist/ui/navigation/navigation.mjs
var ni = class extends ne {
	_views = [];
	_currentView = null;
	register(...e) {
		for (let t of e) {
			if (this._views.find((e) => e.id === t.id)) throw Error(`IView id ${t.id} is already registered`);
			ti(t);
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
function ri() {
	return _.navigation ??= new ni(), _.navigation;
}
// node_modules/@nextcloud/initial-state/dist/index.js
function ii(e, t, n) {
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
function ai() {
	try {
		return ii("core", "capabilities");
	} catch {
		return console.debug("Could not find capabilities initial state fall back to _oc_capabilities"), "_oc_capabilities" in window ? window._oc_capabilities : {};
	}
}
// node_modules/@nextcloud/files/dist/utils/filename-validation.mjs
var oi = Object.freeze({
	ReservedName: "reserved name",
	Character: "character",
	Extension: "extension"
}), z = class extends Error {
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
function si(e) {
	let t = ai().files, n = t.forbidden_filename_characters ?? ["/", "\\"];
	for (let t of n) if (e.includes(t)) throw new z({
		segment: t,
		reason: oi.Character,
		filename: e
	});
	if (e = e.toLocaleLowerCase(), (t.forbidden_filenames ?? [".htaccess"]).includes(e)) throw new z({
		filename: e,
		segment: e,
		reason: oi.ReservedName
	});
	let r = e.indexOf(".", 1), i = e.substring(0, r === -1 ? void 0 : r);
	if ((t.forbidden_filename_basenames ?? []).includes(i)) throw new z({
		filename: e,
		segment: i,
		reason: oi.ReservedName
	});
	let a = t.forbidden_filename_extensions ?? [];
	for (let t of a) if (e.length > t.length && e.endsWith(t)) throw new z({
		segment: t,
		reason: oi.Extension,
		filename: e
	});
}
// node_modules/dompurify/dist/purify.es.mjs
function ci(e, t) {
	this.v = e, this.k = t;
}
function li(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ui(e, t) {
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
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function di(e, t) {
	return ui(e, t) || ea(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function ea(e, t) {
	if (e) {
		if (typeof e == "string") return li(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? li(e, t) : void 0;
	}
}
function ta(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof ci;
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
ta.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, ta.prototype.next = function(e) {
	return this._invoke("next", e);
}, ta.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, ta.prototype.return = function(e) {
	return this._invoke("return", e);
};
var na = Object.entries, ra = Object.keys, ia = Object.setPrototypeOf, aa = Object.isFrozen, oa = Object.getPrototypeOf, sa = Object.getOwnPropertyDescriptor, B = Object.freeze, V = Object.seal, ca = Object.create, H = typeof Reflect < "u" && Reflect, la = H.apply, ua = H.construct;
B ||= function(e) {
	return e;
}, V ||= function(e) {
	return e;
}, la ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, ua ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var U = q(Array.prototype.forEach), da = q(Array.prototype.lastIndexOf), eo = q(Array.prototype.pop), to = q(Array.prototype.push), no = q(Array.prototype.slice), ro = q(Array.prototype.splice), io = Array.isArray, ao = tc(Set), oo = q(Set.prototype.add), so = q(Set.prototype.has), co = q(Set.prototype.delete), lo = tc(Map), uo = q(Map.prototype.get), es = q(Map.prototype.set), ts = q(String.prototype.toLowerCase), ns = q(String.prototype.toString), rs = q(String.prototype.match), is = q(String.prototype.replace), as = q(String.prototype.indexOf), os = q(String.prototype.trim), ss = q(Number.prototype.toString), cs = q(Boolean.prototype.toString), ls = typeof BigInt > "u" ? null : q(BigInt.prototype.toString), us = typeof Symbol > "u" ? null : q(Symbol.prototype.toString), W = q(Object.prototype.hasOwnProperty), ds = q(Object.prototype.toString), ec = RegExp.prototype.test, G = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), la(ec, e, [t]);
}, K = tc(TypeError);
function q(e) {
	return function(t) {
		var n = [...arguments].slice(1);
		return la(e, t, n);
	};
}
function tc(e) {
	return function() {
		return ua(e, [...arguments]);
	};
}
function J(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : ts;
	if (ia && ia(e, null), !io(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (aa(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function nc(e) {
	for (let t = 0; t < e.length; t++) W(e, t) || (e[t] = null);
	return e;
}
function rc(e) {
	let t = ca(null);
	for (let r of na(e)) {
		var n = di(r, 2);
		let i = n[0], a = n[1];
		W(e, i) && (t[i] = io(a) ? nc(a) : a && typeof a == "object" && a.constructor === Object ? rc(a) : a);
	}
	return t;
}
function ic(e) {
	let t = ca(null), n = ra(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function ac(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return ss(e);
		case "boolean": return cs(e);
		case "bigint": return ls ? ls(e) : "0";
		case "symbol": return us ? us(e) : "Symbol()";
		case "undefined": return ds(e);
		case "function":
		case "object": {
			if (e === null) return ds(e);
			let t = e, n = Y(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : ds(e);
			}
			return ds(e);
		}
		default: return ds(e);
	}
}
function Y(e, t) {
	for (; e !== null;) {
		let n = sa(e, t);
		if (n) {
			if (n.get) return q(n.get);
			if (typeof n.value == "function") return q(n.value);
		}
		e = oa(e);
	}
	return function() {
		return null;
	};
}
function oc(e, t) {
	for (; e !== null;) {
		let n = sa(e, t);
		if (n) return n.get ? q(n.get) : null;
		e = oa(e);
	}
	return null;
}
function sc(e) {
	if (!e) return !1;
	try {
		return G(e, ""), !0;
	} catch {
		return !1;
	}
}
var cc = B(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), lc = B(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), uc = B([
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
]), dc = B([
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
]), el = B(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), tl = B([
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
]), nl = B(["#text"]), rl = B(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), il = B(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), al = B(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), ol = B([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), sl = V(/{{[\w\W]*|^[\w\W]*}}/g), cl = V(/<%[\w\W]*|^[\w\W]*%>/g), ll = V(/\${[\w\W]*/g), ul = V(/{{|}}|\${|<%|%>/), dl = V(/[^\t\n\f\r ]/), eu = V(/\u0000/g), tu = V(/^data-[\-\w.\u00B7-\uFFFF]+$/), nu = V(/^aria-[\-\w]+$/), ru = V(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), iu = V(/^(?:\w+script|data):/i), au = V(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), ou = V(/^html$/i), su = V(/^[a-z][.\w]*(-[.\w]+)+$/i), cu = V(/<[/\w!]/g), lu = V(/<[/\w]/g), uu = V(/<[/\w]|^-?>|--!?>|<!-$/g), du = V(/<\/no(script|embed|frames)/i), ed = V(/\/>/i), td = V(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), nd = V(/^[\r\n\t ]+/), X = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
}, rd = B(J({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), id = B(J({}, ["textarea", "title"])), ad = B(J({}, [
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
])), od = function() {
	return typeof window > "u" ? null : window;
}, sd = function(e, t) {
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
}, cd = function() {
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
}, ld = function(e, t, n, r) {
	return W(e, t) && io(e[t]) ? J(r.base ? ic(r.base) : {}, e[t], r.transform) : n;
}, ud = function(e, t, n) {
	let r = W(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? rc(r) : n;
};
function dd() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : od(), t = (e) => dd(e);
	if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== X.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript, a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter, l = e.DOMParser, u = e.MutationObserver, d = e.trustedTypes, f = s.prototype, p = Y(f, "remove"), m = Y(f, "removeChild"), h = Y(f, "removeAttributeNode"), ee = Y(f, "nextSibling"), te = Y(f, "childNodes"), g = Y(f, "parentNode"), ne = Y(f, "shadowRoot"), _ = Y(f, "attributes"), v = o && o.prototype ? Y(o.prototype, "nodeType") : null, y = o && o.prototype ? Y(o.prototype, "nodeName") : null, b = o && o.prototype ? Y(o.prototype, "ownerDocument") : null, x = function(e) {
		return v ? v(e) : e.nodeType;
	}, S = function(e) {
		return y ? y(e) : e.nodeName;
	}, re = oc(f, "namespaceURI"), ie = function(e) {
		return re ? re(e) : e.namespaceURI;
	}, C = function(e) {
		return x(e) === X.element ? _(e) : null;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let w, T = "", E, ae = !1, D = 0, oe = function() {
		if (D > 0) throw K("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, O = function(e) {
		oe(), D++;
		try {
			return w.createHTML(e);
		} finally {
			D--;
		}
	}, se = function(e) {
		return w && rr ? O(e) : e;
	}, k = function(e) {
		oe(), D++;
		try {
			return w.createScriptURL(e);
		} finally {
			D--;
		}
	}, ce = function() {
		return ae ||= (E = sd(d, i), !0), E;
	}, le = n, ue = le.implementation, de = le.createNodeIterator, et = le.createDocumentFragment, tt = le.getElementsByTagName, nt = r.importNode, A = cd();
	t.isSupported = typeof na == "function" && typeof g == "function" && ue && ue.createHTMLDocument !== void 0;
	let rt = sl, it = cl, at = ll, ot = tu, st = nu, ct = iu, lt = au, ut = su, dt = ru, j = null, en = J({}, [
		...cc,
		...lc,
		...uc,
		...el,
		...nl
	]), M = null, tn = J({}, [
		...rl,
		...il,
		...al,
		...ol
	]), N = null, nn = null, rn = null, P = Object.seal(ca(null, {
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
	})), an = !0, on = !0, F = !1, sn = !0, I = !1, cn = !0, L = !1, ln = !1, un = null, dn = null, er = !1, tr = !1, nr = !1, rr = !1, ir = !0, ar = !1, or = "user-content-", sr = !0, cr = !1, R = null, lr = null, ur = !1, dr = null, ei = J({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), ti = null, ni = J({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), ri = null, ii = J({}, [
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
	]), ai = "http://www.w3.org/1998/Math/MathML", oi = "http://www.w3.org/2000/svg", z = "http://www.w3.org/1999/xhtml", si = z, ci = !1, li = null, ui = J({}, [
		ai,
		oi,
		z
	], ns), di = B(J({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), ea = null, ta = B(J({}, ["annotation-xml"])), ra = null, ia = B(ca(null)), aa = J({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), oa = null, sa = ["application/xhtml+xml", "text/html"], H = null, la = null, ua = null, ss = n.createElement("form"), cs = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, ls = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = rc(e), oa = sa.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, H = oa === "application/xhtml+xml" ? ns : ts, j = ld(e, "ALLOWED_TAGS", en, { transform: H }), M = ld(e, "ALLOWED_ATTR", tn, { transform: H }), li = ld(e, "ALLOWED_NAMESPACES", ui, { transform: ns }), ri = ld(e, "ADD_URI_SAFE_ATTR", ii, {
			transform: H,
			base: ii
		}), ti = ld(e, "ADD_DATA_URI_TAGS", ni, {
			transform: H,
			base: ni
		}), dr = ld(e, "FORBID_CONTENTS", ei, { transform: H }), nn = ld(e, "FORBID_TAGS", ca(null), { transform: H }), rn = ld(e, "FORBID_ATTR", ca(null), { transform: H }), ur = W(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? rc(e.USE_PROFILES) : e.USE_PROFILES : !1, an = e.ALLOW_ARIA_ATTR !== !1, on = e.ALLOW_DATA_ATTR !== !1, F = e.ALLOW_UNKNOWN_PROTOCOLS || !1, sn = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, I = e.SAFE_FOR_TEMPLATES || !1, cn = e.SAFE_FOR_XML !== !1, L = e.WHOLE_DOCUMENT || !1, tr = e.RETURN_DOM || !1, nr = e.RETURN_DOM_FRAGMENT || !1, rr = e.RETURN_TRUSTED_TYPE || !1, er = e.FORCE_BODY || !1, ir = e.SANITIZE_DOM !== !1, ar = e.SANITIZE_NAMED_PROPS || !1, sr = e.KEEP_CONTENT !== !1, cr = e.IN_PLACE || !1, dt = sc(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : ru, si = typeof e.NAMESPACE == "string" ? e.NAMESPACE : z, ea = ud(e, "MATHML_TEXT_INTEGRATION_POINTS", di), ra = ud(e, "HTML_INTEGRATION_POINTS", ta);
		let t = ud(e, "CUSTOM_ELEMENT_HANDLING", ia);
		if (N = ca(null), W(t, "tagNameCheck") && cs(t.tagNameCheck) && (N.tagNameCheck = t.tagNameCheck), W(t, "attributeNameCheck") && cs(t.attributeNameCheck) && (N.attributeNameCheck = t.attributeNameCheck), W(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (N.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), V(N), I && (on = !1), nr && (tr = !0), ur && ((W(e, "ALLOWED_TAGS") || W(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), j = J({}, nl), M = ca(null), ur.html === !0 && (J(j, cc), J(M, rl)), ur.svg === !0 && (J(j, lc), J(M, il), J(M, ol)), ur.svgFilters === !0 && (J(j, uc), J(M, il), J(M, ol)), ur.mathMl === !0 && (J(j, el), J(M, al), J(M, ol))), P.tagCheck = null, P.attributeCheck = null, W(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? P.tagCheck = e.ADD_TAGS : io(e.ADD_TAGS) && (j === en && (j = ic(j)), J(j, e.ADD_TAGS, H))), W(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? P.attributeCheck = e.ADD_ATTR : io(e.ADD_ATTR) && (M === tn && (M = ic(M)), J(M, e.ADD_ATTR, H))), W(e, "ADD_FORBID_CONTENTS") && io(e.ADD_FORBID_CONTENTS) && (dr === ei && (dr = ic(dr)), J(dr, e.ADD_FORBID_CONTENTS, H)), sr && (j["#text"] = !0), L && J(j, [
			"html",
			"head",
			"body"
		]), j.table && (j.tbody = !0, delete nn.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw K("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw K("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = w;
			w = e.TRUSTED_TYPES_POLICY;
			try {
				T = O("");
			} catch (e) {
				throw w = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (w = void 0, T = "") : (w === void 0 && (w = ce()), w && typeof T == "string" && (T = O("")));
		la = B(e);
	}, us = J({}, [
		...lc,
		...uc,
		...dc
	]), ds = J({}, [...el, ...tl]), ec = function(e, t, n) {
		return t === z ? e === "svg" : t === ai ? e === "svg" && (n === "annotation-xml" || ea[n]) : !!us[e];
	}, q = function(e, t, n) {
		return t === z ? e === "math" : t === oi ? e === "math" && ra[n] : !!ds[e];
	}, tc = function(e, t, n) {
		return t === oi && !ra[n] || t === ai && !ea[n] ? !1 : !ds[e] && (aa[e] || !us[e]);
	}, nc = function(e) {
		let t = ie(e), n = ts(S(e)), r = g(e), i = si, a = "template";
		return r && x(r) === X.element && (i = ie(r), a = ts(S(r))), li[t] ? t === oi ? ec(n, i, a) : t === ai ? q(n, i, a) : t === z ? tc(n, i, a) : oa === "application/xhtml+xml" : !1;
	}, ef = function(e) {
		to(t.removed, { element: e }), rp(e);
		try {
			g(e).removeChild(e);
		} catch {
			if (p(e), !g(e)) throw K("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, tf = function(e, t, n) {
		try {
			h(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, nf = function(e) {
		Q(e);
		let t = te(e);
		t && U(no(t), (t) => {
			try {
				m(e, t);
			} catch {}
		}), x(e) === X.element && rf(e, !1);
	}, Z = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (to(t.removed, {
			attribute: r || null,
			from: n
		}), r) tf(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (tr || nr) try {
				ef(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, rf = function(e, t) {
		let n = _(e);
		if (n) for (let r = n.length - 1; r >= 0; --r) {
			let i = n[r], a = i && i.name;
			typeof a == "string" && !(t && M[H(a)]) && tf(e, i, a);
		}
	}, af = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && x(e) === X.element) {
				let t = ne(e);
				rm(t) && r.push(t);
			}
			let i = te(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, Q = function(e) {
		af(e, (e) => {
			x(e) === X.element && rf(e, !0);
		});
	}, of = function(e) {
		let t = [];
		return af(e, (e) => {
			t.push(e);
		}, !0), t;
	}, sf = function(e) {
		let t = null;
		return u && U(e, (e) => {
			x(e) === X.element && H(S(e)) === "selectedcontent" && (t ||= new u(() => void 0)).observe(e, { childList: !0 });
		}), t;
	}, cf = function(e) {
		U(e.takeRecords(), (e) => {
			U(e.addedNodes, Q), U(e.removedNodes, Q);
		}), e.disconnect();
	}, lf = function(e, t) {
		let n = ao();
		U(of(e), (e) => {
			x(e) === X.element && oo(n, e);
		}), U(t, (e) => {
			x(e) === X.element && !so(n, e) && rf(e, !0);
		});
	}, uf = function(e, n) {
		let r = !1;
		return U(t.removed, (t) => {
			t.element && (r ||= t.element === e, Q(t.element));
		}), lf(e, n), r;
	}, df = function(e, t) {
		nf(e), uf(e, t);
	}, ep = function(e, t) {
		let n = R, r = null, i = () => (r || (r = ao(), U(t, (e) => {
			oo(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = of(e), a = [e], o = !1;
			if (U(r, (e) => {
				x(e) === X.documentFragment ? to(a, e) : !o && !so(n, e) && (o = so(i(), e));
			}), !o) return;
			if (t >= 8) throw K("the tree kept changing during in-place sanitization; refusing to return it");
			U(a, (t, n) => {
				tp(t, n > 0, e, i());
			});
		}
	}, tp = function(e, t, n, r) {
		let i = sp(e), a;
		for (; a = i.nextNode();) so(r, a) && !so(R, a) && (t && $(A.uponSanitizeShadowNode, a, null), sh(a, n));
	}, np = function(e) {
		if (!R) return;
		oo(R, e);
		let t = uo(lr, e);
		if (t !== void 0) {
			if (t >= 8) throw K("the tree kept changing during in-place sanitization; refusing to return it");
			es(lr, e, t + 1);
		}
	}, rp = function(e) {
		R && (co(R, e), uo(lr, e) === void 0 && es(lr, e, 0));
	}, ip = function(e, t) {
		return cn ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, ap = function(e) {
		cn && af(e, (e) => {
			let t = x(e);
			if (t === X.processingInstruction || t === X.comment && G(lu, e.data)) {
				try {
					p(e);
				} catch {}
				return !1;
			}
			if (t === X.element) {
				let t = e, n = H(S(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && ip("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, op = function(e) {
		let t = null, r = null;
		if (er) e = "<remove></remove>" + e;
		else {
			let t = rs(e, nd);
			r = t && t[0];
		}
		oa === "application/xhtml+xml" && si === z && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = w ? O(e) : e;
		if (si === z) try {
			t = new l().parseFromString(i, oa);
		} catch {}
		if (!t || !t.documentElement) {
			t = ue.createDocument(si, "template", null);
			try {
				t.documentElement.innerHTML = ci ? T : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), si === z ? tt.call(t, L ? "html" : "body")[0] : L ? t.documentElement : a;
	}, sp = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = b ? b(e) : e.ownerDocument;
		return de.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, cp = function(e) {
		return e = is(e, rt, " "), e = is(e, it, " "), e = is(e, at, " ");
	}, lp = function(e) {
		em(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && U(t, (e) => {
			rm(e.content) && lp(e.content);
		});
	}, up = J({}, [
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
	]), dp = function(e) {
		if (oa === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && U(t, (t) => {
			U(no(te(t)), (n) => {
				let r = x(n);
				if (!(r === X.text ? G(dl, n.data) : r === X.element && !up[ts(S(n))])) return;
				let i = t;
				for (; i && ts(S(i)) !== "table";) i = i === e ? null : g(i);
				let a = i && i !== e ? g(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, em = function(e) {
		dp(e), e.normalize();
		let t = sp(e, !0), n = null, r = t.nextNode();
		for (; r;) {
			let e = r.data;
			if (G(eu, e) && (e = is(e, eu, ""), r.data = e), G(ul, e) && (e = cp(e), r.data = e), e && x(r) === X.text) {
				if (n) {
					let t = n.data;
					G(ul, t[t.length - 1] + e[0]) && (n.data = cp(t + e[0]));
				}
				n = r;
			}
			r = t.nextNode();
		}
	}, tm = function(e) {
		let t = y ? y(e) : null;
		return typeof t != "string" || H(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== _(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== v(e) || e.childNodes !== te(e);
	}, nm = function(e) {
		if (!v || typeof e != "object" || !e) return null;
		try {
			let t = v(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, rm = function(e) {
		return nm(e) === X.documentFragment;
	}, im = function(e) {
		return nm(e) !== null;
	};
	function $(e, n, r) {
		e.length !== 0 && U(e, (e) => {
			e.call(t, n, r, la);
		});
	}
	let am = function(e, t) {
		let n = !!ad[t], r = !!rd[t];
		return !n && !r && !id[t] || ie(e) !== z ? !1 : n ? e.hasChildNodes() : im(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && G(cu, e.textContent);
	}, om = function(e, t, n, r) {
		return !!(cn && n === X.element && (t !== "body" || g(e) !== r) && e.hasChildNodes() && !im(e.firstElementChild) && G(cu, e.textContent) && G(cu, e.innerHTML) || cn && n === X.element && am(e, t) || n === X.processingInstruction || cn && n === X.comment && G(uu, e.data));
	}, sm = function(e, t) {
		return e instanceof RegExp ? G(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, cm = function(e, t, n) {
		if (!nn[t] && nh(t) && sm(N.tagNameCheck, t)) return !1;
		if (sr && !dr[t] && !dr[ts(t)]) {
			let t = g(e), r = te(e);
			if (r && t && e !== n) {
				let n = r.length;
				for (let i = n - 1; i >= 0; --i) t.insertBefore(r[i], ee(e));
			}
		}
		return ef(e), !0;
	}, lm = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? ic(t) : t;
	}, um = function(e, t) {
		return e === t || g(e) !== null ? !1 : (cr && Q(e), rp(e), !0);
	}, dm = function(e, n) {
		if (np(e), $(A.beforeSanitizeElements, e, null), um(e, n)) return !0;
		if (tm(e)) return ef(e), !0;
		let r = H(S(e)), i = x(e);
		if (j = lm(A.uponSanitizeElement, j, en, un), $(A.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: j
		}), um(e, n)) return !0;
		if (om(e, r, i, n)) return ef(e), !0;
		if ((nn[r] || !(P.tagCheck instanceof Function && P.tagCheck(r)) && !j[r]) && cm(e, r, n)) return !0;
		if (i === X.element && !nc(e) || (r === "noscript" || r === "noembed" || r === "noframes") && G(du, e.innerHTML)) return ef(e), !0;
		if (I && i === X.text) {
			let n = e.textContent, r = cp(n);
			n !== r && (to(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return $(A.afterSanitizeElements, e, null), um(e, n);
	}, eh = function(e, t, r) {
		if (rn[t] || ip(t, e) || ir && (t === "id" || t === "name") && (r in n || r in ss)) return !1;
		let i = M[t] || P.attributeCheck instanceof Function && P.attributeCheck(t, e);
		if (on && G(ot, t) || an && G(st, t)) return !0;
		if (!i) return nh(e) && sm(N.tagNameCheck, e) && sm(N.attributeNameCheck, t, e) || t === "is" && N.allowCustomizedBuiltInElements && sm(N.tagNameCheck, r);
		if (ri[t]) return !0;
		let a = is(r, lt, "");
		return G(dt, a) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && as(r, "data:") === 0 && ti[e] || F && !G(ct, a) ? !0 : !r;
	}, th = J({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), nh = function(e) {
		return !th[ts(e)] && G(ut, e);
	}, rh = function(e, t, n, r) {
		if (w && typeof d == "object" && typeof d.getAttributeType == "function" && !n) switch (d.getAttributeType(e, t)) {
			case "TrustedHTML": return O(r);
			case "TrustedScriptURL": return k(r);
		}
		return r;
	}, ih = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !tm(e) || (ef(e), !1);
		} catch {
			return Z(t, e), !1;
		}
	}, ah = function(e, t) {
		return cn && G(td, t) ? !0 : ts(e) === "attributename" && as(t, "href") !== -1;
	}, oh = function(e, n) {
		if ($(A.beforeSanitizeAttributes, e, null), um(e, n)) return;
		let r = C(e);
		if (!r || tm(e)) return;
		M = lm(A.uponSanitizeAttribute, M, tn, dn);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: M,
			forceKeepAttr: void 0
		}, a = r.length, o = H(S(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = H(s), d = l, f = s === "value" ? d : os(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, $(A.uponSanitizeAttribute, e, i), f = i.attrValue, ar && (u === "id" || u === "name") && as(f, or) !== 0 && (Z(s, e, n), f = or + f, p = !0), ah(s, f) ? Z(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !sn && G(ed, f) ? Z(s, e, n) : (I && (f = cp(f)), eh(o, u, f) ? (f = rh(o, u, c, f)) !== d && ih(e, s, c, f) && p && eo(t.removed) : Z(s, e, n)) : Z(s, e, n));
		}
		$(A.afterSanitizeAttributes, e, null), um(e, n);
	}, sh = function(e, t) {
		dm(e, t), oh(e, t), rm(e.content) && ch(e.content);
	}, ch = function(e) {
		let t = null, n = sp(e);
		for ($(A.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if ($(A.uponSanitizeShadowNode, t, null), sh(t, e), x(t) === X.element) {
			let e = ne(t);
			rm(e) && (lh(e), ch(e));
		}
		I && em(e), $(A.afterSanitizeShadowDOM, e, null);
	}, lh = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				ch(e.shadow);
				continue;
			}
			let n = e.node, r = x(n) === X.element, i = te(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = y ? y(n) : null;
				if (typeof e == "string" && H(e) === "template") {
					let e = n.content;
					rm(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = ne(n);
				rm(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, uh = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if ((ci = !e) && (e = "<!-->"), typeof e != "string" && !im(e) && typeof (e = ac(e)) != "string") throw K("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		ln ? (j = un, M = dn) : ls(n), ua = la, t.removed = [];
		let c = cr && typeof e != "string" && im(e), l = [], u = R, d = lr;
		if (c) {
			ap(e), l = of(e);
			let t = S(e);
			if (typeof t == "string") {
				let n = H(t);
				if (!j[n] || nn[n]) throw df(e, l), K("root node is forbidden and cannot be sanitized in-place");
			}
			if (tm(e)) throw df(e, l), K("root node is clobbered and cannot be sanitized in-place");
			R = ao(), lr = lo();
		} else if (im(e)) {
			i = op("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === X.element && ie(a) === z;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), lh(i);
		} else {
			if (!tr && !I && !L && e.indexOf("<") === -1) return se(e);
			if (!(i = op(e))) return tr ? null : rr ? T : "";
		}
		i && er && ef(i.firstChild);
		let f = c ? e : i, p = null;
		try {
			c && (p = sf(l), lh(e));
			let t = sp(f);
			for (; o = t.nextNode();) sh(o, f);
			c && ep(e, l);
		} catch (t) {
			throw c && df(e, l), t;
		} finally {
			p && cf(p), R = u, lr = d;
		}
		if (c) {
			if (uf(e, l)) throw K("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return I && lp(e), e;
		}
		if (tr) {
			if (I && lp(i), nr) for (s = et.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (M.shadowroot || M.shadowrootmode) && (s = nt.call(r, s, !0)), s;
		}
		I && em(i);
		let m = L ? i.outerHTML : i.innerHTML;
		return L && j["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && G(ou, i.ownerDocument.doctype.name) && (m = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + m), se(m);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = ua, i = j, a = M, o = t.removed;
		ua = null;
		try {
			return uh(e, n);
		} finally {
			ua = r, r && (ln || ls(r), j = i, M = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		ls(e), ln = !0, un = j, dn = M;
	}, t.clearConfig = function() {
		la = null, ln = !1, un = null, dn = null, w = E, T = "";
	}, t.isValidAttribute = function(e, t, n) {
		la || ls({});
		let r = H(e), i = H(t);
		return typeof n == "string" && (ah(t, n) || !sn && G(ed, n)) ? !1 : eh(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && W(A, e) && to(A[e], t);
	}, t.removeHook = function(e, t) {
		if (W(A, e)) {
			if (t !== void 0) {
				let n = da(A[e], t);
				return n === -1 ? void 0 : ro(A[e], n, 1)[0];
			}
			return eo(A[e]);
		}
	}, t.removeHooks = function(e) {
		W(A, e) && (A[e] = []);
	}, t.removeAllHooks = function() {
		A = cd();
	}, t;
}
var ef = dd(), tf = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t) => {
	var n = /["'&<>]/;
	t.exports = function(e) {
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
	};
})))(), 1);
function nf() {
	return (globalThis._nc_l10n_locale ??= typeof document < "u" && document.documentElement.dataset.locale || Intl.DateTimeFormat().resolvedOptions().locale.replaceAll(/-/g, "_"), globalThis._nc_l10n_locale).replaceAll(/_/g, "-");
}
function Z() {
	return globalThis._nc_l10n_language ??= typeof document < "u" && document.documentElement.lang || (globalThis.navigator?.language ?? "en"), globalThis._nc_l10n_language;
}
function rf(e) {
	let t = e || Z();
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
function af(e) {
	return {
		translations: globalThis._oc_l10n_registry_translations?.[e] ?? {},
		pluralFunction: globalThis._oc_l10n_registry_plural_functions?.[e] ?? ((e) => e)
	};
}
function Q(e, t, n, r, i) {
	let a = typeof n == "object" ? n : void 0, o = typeof r == "number" ? r : typeof n == "number" ? n : void 0, s = {
		escape: !0,
		sanitize: !0,
		...typeof i == "object" ? i : typeof r == "object" ? r : {}
	}, c = (e) => e, l = (s.sanitize ? ef.sanitize : c) || c, u = s.escape ? tf.default : c, d = (e) => typeof e == "string" || typeof e == "number", f = (e, t, n) => e.replace(/%n/g, "" + n).replace(/{([^{}]*)}/g, (e, n) => {
		if (t === void 0 || !(n in t)) return u(e);
		let r = t[n];
		return d(r) ? u(`${r}`) : typeof r == "object" && d(r.value) ? (r.escape === !1 ? c : tf.default)(`${r.value}`) : u(e);
	}), p = (i?.bundle ?? af(e)).translations[t] || t;
	return p = Array.isArray(p) ? p[0] : p, l(typeof a == "object" || o !== void 0 ? f(p, a, o) : p);
}
function of(e, t, n, r, i, a) {
	let o = "_" + t + "_::_" + n + "_", s = a?.bundle ?? af(e), c = s.translations[o];
	if (c !== void 0) {
		let t = c;
		if (Array.isArray(t)) {
			let n = t[s.pluralFunction(r)];
			if (n) return Q(e, n, i, r, a);
		}
	}
	return r === 1 ? Q(e, t, i, r, a) : Q(e, n, i, r, a);
}
function sf(e, t = Z()) {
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
function cf(e = Date.now(), t = {}) {
	let n = {
		ignoreSeconds: !1,
		language: Z(),
		relativeTime: "long",
		...t
	}, r = new Date(e), i = new Intl.RelativeTimeFormat([n.language, Z()], {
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
	let l = r.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? {
		month: n.relativeTime,
		day: "numeric"
	} : {
		year: n.relativeTime === "narrow" ? "2-digit" : "numeric",
		month: n.relativeTime
	};
	return new Intl.DateTimeFormat([n.language, Z()], l).format(r);
}
// node_modules/@nextcloud/files/dist/utils/fileSize.mjs
var lf = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB",
	"PB"
], uf = [
	"B",
	"KiB",
	"MiB",
	"GiB",
	"TiB",
	"PiB"
];
function df(e, t = !1, n = !1, r = !1) {
	n &&= !r, typeof e == "string" && (e = Number(e));
	let i = e > 0 ? Math.floor(Math.log(e) / Math.log(r ? 1e3 : 1024)) : 0;
	i = Math.min((n ? uf.length : lf.length) - 1, i);
	let a = n ? uf[i] : lf[i], o = (e / (r ? 1e3 : 1024) ** i).toFixed(1);
	return t === !0 && i === 0 ? (o === "0.0" ? "0 " : "< 1 ") + (n ? uf[1] : lf[1]) : (o = i < 2 ? parseFloat(o).toFixed(0) : parseFloat(o).toLocaleString(nf())) + " " + a;
}
// node_modules/@nextcloud/files/dist/utils/sorting.mjs
function ep(e) {
	if (u(e)) {
		let t = Date.prototype.getTime.call(e);
		return Number.isNaN(t) ? String(e) : new Date(t).toISOString();
	}
	return String(e);
}
function tp(e, t, n) {
	t ??= [(e) => e], n ??= [];
	let r = t.map((e, t) => (n[t] ?? "asc") === "asc" ? 1 : -1), i = Intl.Collator([Z(), nf()], {
		numeric: !0,
		usage: "sort"
	});
	return [...e].sort((e, n) => {
		for (let [a, o] of t.entries()) {
			let t = i.compare(ep(o(e)), ep(o(n)));
			if (t !== 0) return t * r[a];
		}
		return 0;
	});
}
// node_modules/@nextcloud/files/dist/utils/fileSorting.mjs
var np = Object.freeze({
	Name: "basename",
	Modified: "mtime",
	Size: "size"
});
function rp(e, t = {}) {
	let r = {
		sortingMode: np.Name,
		sortingOrder: "asc",
		...t
	};
	return tp(e, [
		...r.sortFavoritesFirst ? [(e) => e.attributes?.favorite !== 1] : [],
		...r.sortFoldersFirst ? [(e) => e.type !== "folder"] : [],
		...r.sortingMode === np.Name ? [] : [(e) => e[r.sortingMode] ?? e.attributes[r.sortingMode]],
		(e) => function(e) {
			let t = e.displayname || e.attributes?.displayname || e.basename || "";
			return e.type === n.Folder ? t : t.lastIndexOf(".") > 0 ? t.slice(0, t.lastIndexOf(".")) : t;
		}(e),
		(e) => e.basename
	], [
		...r.sortFavoritesFirst ? ["asc"] : [],
		...r.sortFoldersFirst ? ["asc"] : [],
		...r.sortingMode === np.Modified ? [r.sortingOrder === "asc" ? "desc" : "asc"] : [],
		...r.sortingMode !== np.Modified && r.sortingMode !== np.Name ? [r.sortingOrder] : [],
		r.sortingOrder,
		r.sortingOrder
	]);
}
export { rt as A, d as B, L as C, en as D, ut as E, ce as F, n as G, s as H, le as I, _ as L, nt as M, A as N, nn as O, ue as P, g as R, dn as S, on as T, c as U, a as V, r as W, ei as _, Z as a, un as b, Q as c, z as d, oi as f, ri as g, ii as h, nf as i, et as j, lt as k, of as l, ai as m, df as n, sf as o, si as p, cf as r, rf as s, rp as t, ef as u, ir as v, j as w, er as x, nr as y, te as z };
