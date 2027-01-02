import { i as e, t } from "./cryptomator_vaults-rolldown-runtime-BIlKYjNY.mjs";
// node_modules/@nextcloud/files/dist/node/fileType.mjs
var h = Object.freeze({
	Folder: "folder",
	File: "file"
}), 
// node_modules/@nextcloud/files/dist/permissions.mjs
g = Object.freeze({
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
	if ("permissions" in e && e.permissions !== void 0 && !(typeof e.permissions == "number" && e.permissions >= g.NONE && e.permissions <= g.ALL)) throw Error("Invalid permissions");
	if (e.owner && e.owner !== null && typeof e.owner != "string") throw Error("Invalid owner type");
	if (e.attributes && typeof e.attributes != "object") throw Error("Invalid attributes type");
	if (e.status && !Object.values(d).includes(e.status)) throw Error("Status must be a valid NodeStatus");
}
// node_modules/@nextcloud/files/dist/node/node.mjs
var m = class e {
	_attributes;
	_data;
	_knownDavService = /(remote|public)\.php\/(web)?dav/i;
	readonlyAttributes = Object.entries(Object.getOwnPropertyDescriptors(e.prototype)).filter((e) => typeof e[1].get == "function" && e[0] !== "__proto__").map((e) => e[0]);
	handler = {
		set: (e, t, n) => !this.readonlyAttributes.includes(t) && Reflect.set(e, t, n),
		deleteProperty: (e, t) => !this.readonlyAttributes.includes(t) && Reflect.deleteProperty(e, t)
	};
	constructor(...[e, t]) {
		e.mime ||= "application/octet-stream", e.mtime && typeof e.mtime == "string" && !isNaN(Date.parse(e.mtime)) && JSON.stringify(new Date(e.mtime)) === JSON.stringify(e.mtime) && (e.mtime = new Date(e.mtime)), e.crtime && typeof e.crtime == "string" && !isNaN(Date.parse(e.crtime)) && JSON.stringify(new Date(e.crtime)) === JSON.stringify(e.crtime) && (e.crtime = new Date(e.crtime)), t = function(e) {
			if (e instanceof RegExp) return e;
			let t = e.match(/(\/?)(.+)\1([a-z]*)/i);
			if (!t) throw Error("Invalid regular expression format.");
			let n = Array.from(new Set(t[3])).filter((e) => "gimsuy".includes(e)).join("");
			return new RegExp(t[2], n);
		}(t || this._knownDavService), p(e, t), this._data = {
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
		return this.source.startsWith("blob:") ? this._data.permissions ?? g.READ : this.owner === null && !this.isDavResource ? g.READ : this._data.permissions === void 0 ? g.NONE : this._data.permissions;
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
}, 
// node_modules/@nextcloud/files/dist/node/file.mjs
n = class extends m {
	constructor(...[e, t]) {
		super(e, t);
	}
	get type() {
		return h.File;
	}
}, 
// node_modules/@nextcloud/files/dist/node/folder.mjs
r = class extends m {
	constructor(...[e, t]) {
		super({
			...e,
			mime: "httpd/unix-directory"
		}, t);
	}
	get type() {
		return h.Folder;
	}
	get extension() {
		return null;
	}
	get mime() {
		return "httpd/unix-directory";
	}
}, 
// node_modules/typescript-event-target/dist/index.mjs
_ = class extends EventTarget {
	dispatchTypedEvent(e, t) {
		return super.dispatchEvent(t);
	}
};
window._nc_files_scope ??= {}, window._nc_files_scope.v4_0 ??= {};
var v = window._nc_files_scope.v4_0, 
// node_modules/@nextcloud/files/dist/ui/registry.mjs
ee = class extends _ {};
function y() {
	return v.registry ??= new ee(), v.registry;
}
// node_modules/semver/internal/debug.js
var b = /* @__PURE__ */ t(((e, t) => {
	t.exports = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...e) => console.error("SEMVER", ...e) : () => {};
})), 
// node_modules/semver/internal/constants.js
x = /* @__PURE__ */ t(((e, t) => {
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
})), 
// node_modules/semver/internal/re.js
te = /* @__PURE__ */ t(((e, t) => {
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
})), 
// node_modules/semver/internal/parse-options.js
S = /* @__PURE__ */ t(((e, t) => {
	var n = Object.freeze({ loose: !0 }), r = Object.freeze({});
	t.exports = (e) => e ? typeof e == "object" ? e : n : r;
})), 
// node_modules/semver/internal/identifiers.js
C = /* @__PURE__ */ t(((e, t) => {
	var n = /^[0-9]+$/, r = (e, t) => {
		if (typeof e == "number" && typeof t == "number") return e === t ? 0 : e < t ? -1 : 1;
		let r = n.test(e), i = n.test(t);
		return r && i && (e = +e, t = +t), e === t ? 0 : r && !i ? -1 : i && !r ? 1 : e < t ? -1 : 1;
	};
	t.exports = {
		compareIdentifiers: r,
		rcompareIdentifiers: (e, t) => r(t, e)
	};
})), 
// node_modules/semver/classes/semver.js
w = /* @__PURE__ */ t(((e, t) => {
	var n = b(), { MAX_LENGTH: r, MAX_SAFE_INTEGER: i } = x(), { safeRe: a, t: o } = te(), s = S(), { compareIdentifiers: c } = C(), l = (e, t) => {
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
})), 
// node_modules/semver/functions/major.js
ne = /* @__PURE__ */ t(((e, t) => {
	var n = w();
	t.exports = (e, t) => new n(e, t).major;
})), 
// node_modules/semver/functions/parse.js
T = /* @__PURE__ */ t(((e, t) => {
	var n = w();
	t.exports = (e, t, r = !1) => {
		if (e instanceof n) return e;
		try {
			return new n(e, t);
		} catch (e) {
			if (!r) return null;
			throw e;
		}
	};
})), 
// node_modules/semver/functions/valid.js
E = /* @__PURE__ */ t(((e, t) => {
	var n = T();
	t.exports = (e, t) => {
		let r = n(e, t);
		return r ? r.version : null;
	};
})), 
// node_modules/@nextcloud/event-bus/dist/index.mjs
D = /* @__PURE__ */ e(ne(), 1), re = /* @__PURE__ */ e(E(), 1), ie = class {
	bus;
	constructor(e) {
		typeof e.getVersion != "function" || !(0, re.default)(e.getVersion()) ? console.warn("Proxying an event bus with an unknown or invalid version") : (0, D.default)(e.getVersion()) !== (0, D.default)(this.getVersion()) && console.warn("Proxying an event bus of version " + e.getVersion() + " with " + this.getVersion()), this.bus = e;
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
}, k = null;
function A() {
	return k === null ? typeof window > "u" ? new Proxy({}, { get: () => () => console.error("Window not available, EventBus can not be established!") }) : (window.OC?._eventBus && window._nc_event_bus === void 0 && (console.warn("found old event bus instance at OC._eventBus. Update your version!"), window._nc_event_bus = window.OC._eventBus), k = window?._nc_event_bus === void 0 ? window._nc_event_bus = new O() : new ie(window._nc_event_bus)) : k;
}
function ae(e, t) {
	A().subscribe(e, t);
}
function oe(e, t) {
	A().unsubscribe(e, t);
}
function se(e, ...t) {
	A().emit(e, ...t);
}
// node_modules/@nextcloud/router/dist/index.mjs
var ce = (e) => "/remote.php/" + e;
function le(e, t) {
	return rt(t), (t?.baseURL ?? (nt(), window.location.protocol + "//" + window.location.host + j())) + ce(e);
}
function ue(e, t, n) {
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
function de(e, t, n) {
	let r = {
		noRewrite: !1,
		...n || {}
	};
	rt(r);
	let i = n?.baseURL ?? j();
	return !r.noRewrite && typeof window < "u" && window.OC?.config?.modRewriteWorking === !0 ? i + ue(e, t, n) : i + "/index.php" + ue(e, t, n);
}
function et(e, t) {
	return t.includes(".") ? tt(e, "img", t) : tt(e, "img", `${t}.svg`);
}
function tt(e, t, n) {
	nt();
	let r = window.OC?.coreApps?.includes(e) ?? !1, i = n.slice(-3) === "php", a = j();
	return i && !r ? (a += `/index.php/apps/${e}`, t && (a += `/${encodeURI(t)}`), n !== "index.php" && (a += `/${n}`)) : !i && !r ? (a = function(e) {
		return nt(), (window._oc_appswebroots ?? {})[e] ?? "";
	}(e), t && (a += `/${t}/`), a.at(-1) !== "/" && (a += "/"), a += n) : ((e === "settings" || e === "core" || e === "search") && t === "ajax" && (a += "/index.php"), e && (a += `/${e}`), t && (a += `/${t}`), a += `/${n}`), a;
}
function j() {
	nt();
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
function nt() {
	if (typeof window > "u") throw Error("This function is only available in a DOM environment");
}
function rt(e) {
	if (typeof window > "u" && !e?.baseURL) throw Error("This function requires baseURL option to be provided in non-DOM environments");
}
// node_modules/@nextcloud/browser-storage/dist/ScopedStorage.js
var it = class e {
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
}, 
// node_modules/@nextcloud/browser-storage/dist/StorageBuilder.js
at = class {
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
		return new it(this.appId, this.persisted ? window.localStorage : window.sessionStorage, !this.clearedOnLogout);
	}
};
// node_modules/@nextcloud/browser-storage/dist/index.js
function ot(e) {
	return new at(e);
}
// node_modules/@nextcloud/auth/dist/index.mjs
ae("csrf-token-update", ({ token: e, _internal: t }) => {
	t || ct(e);
});
function st() {
	return globalThis._nc_auth_requestToken ? globalThis._nc_auth_requestToken : globalThis.document ? document.head.dataset.requesttoken ?? null : null;
}
function ct(e) {
	if (!e || typeof e != "string") throw Error("Invalid CSRF token given", { cause: { token: e } });
	globalThis._nc_auth_requestToken !== e && (globalThis._nc_auth_requestToken = e, globalThis.document && (document.head.dataset.requesttoken = e), se("csrf-token-update", {
		token: e,
		_internal: !0
	}));
}
async function lt() {
	let e = de("/csrftoken"), t = await fetch(e);
	if (!t.ok) throw Error("Could not fetch CSRF token from API", { cause: t });
	try {
		let { token: e } = await t.json();
		return ct(e), e;
	} catch (e) {
		throw Error("Could not parse CSRF token from API response", { cause: e });
	}
}
function ut(e) {
	let t = async ({ token: t }) => {
		try {
			e(t);
		} catch (e) {
			console.error("Error updating CSRF token observer", e);
		}
	};
	return ae("csrf-token-update", t), () => oe("csrf-token-update", t);
}
var M = ot("public").persist().build(), dt = class {
	_displayName;
	uid;
	isAdmin;
	constructor() {
		M.getItem("guestUid") || M.setItem("guestUid", P()), this._displayName = M.getItem("guestNickname") || "", this.uid = M.getItem("guestUid") || P(), this.isAdmin = !1, ae("user:info:changed", (e) => {
			this._displayName = e.displayName, M.setItem("guestNickname", e.displayName || "");
		});
	}
	get displayName() {
		return this._displayName;
	}
	set displayName(e) {
		this._displayName = e, M.setItem("guestNickname", e), se("user:info:changed", this);
	}
}, N;
function en(e) {
	if (!e || e.trim().length === 0) throw Error("Nickname cannot be empty");
	(N ||= new dt()).displayName = e;
}
function P() {
	return globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (e) => {
		let t = Math.random() * 16 | 0;
		return (e === "x" ? t : t & 3 | 8).toString(16);
	});
}
var tn;
function nn(e, t) {
	return e ? e.getAttribute(t) : null;
}
function F() {
	if (tn !== void 0) return tn;
	let e = document?.getElementsByTagName("head")[0];
	if (!e) return null;
	let t = nn(e, "data-user");
	return tn = t === null ? null : {
		uid: t,
		displayName: nn(e, "data-user-displayname"),
		isAdmin: !!window._oc_isadmin
	};
}
// node_modules/@nextcloud/logger/dist/index.mjs
var I = /* @__PURE__ */ ((e) => (e[e.Debug = 0] = "Debug", e[e.Info = 1] = "Info", e[e.Warn = 2] = "Warn", e[e.Error = 3] = "Error", e[e.Fatal = 4] = "Fatal", e))(I || {}), rn = class {
	context;
	constructor(e) {
		this.context = e || {};
	}
	formatMessage(e, t, n) {
		let r = "[" + I[t].toUpperCase() + "] ";
		return n && n.app && (r += n.app + ": "), typeof e == "string" ? r + e : (r += `Unexpected ${e.name}`, e.message && (r += ` "${e.message}"`), t === I.Debug && e.stack && (r += `

Stack trace:
${e.stack}`), r);
	}
	log(e, t, n) {
		if (!(typeof this.context?.level == "number" && e < this.context?.level)) switch (typeof t == "object" && n?.error === void 0 && (n.error = t), e) {
			case I.Debug:
				console.debug(this.formatMessage(t, I.Debug, n), n);
				break;
			case I.Info:
				console.info(this.formatMessage(t, I.Info, n), n);
				break;
			case I.Warn:
				console.warn(this.formatMessage(t, I.Warn, n), n);
				break;
			case I.Error:
				console.error(this.formatMessage(t, I.Error, n), n);
				break;
			case I.Fatal:
			default: console.error(this.formatMessage(t, I.Fatal, n), n);
		}
	}
	debug(e, t) {
		this.log(I.Debug, e, Object.assign({}, this.context, t));
	}
	info(e, t) {
		this.log(I.Info, e, Object.assign({}, this.context, t));
	}
	warn(e, t) {
		this.log(I.Warn, e, Object.assign({}, this.context, t));
	}
	error(e, t) {
		this.log(I.Error, e, Object.assign({}, this.context, t));
	}
	fatal(e, t) {
		this.log(I.Fatal, e, Object.assign({}, this.context, t));
	}
};
function an(e) {
	return new rn(e);
}
var on = class {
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
		let e = F();
		return e !== null && (this.context.uid = e.uid), this;
	}
	detectLogLevel() {
		let e = this, t = () => {
			document.readyState === "complete" || document.readyState === "interactive" ? (e.context.level = window._oc_config?.loglevel ?? I.Warn, window._oc_debug && (e.context.level = I.Debug), document.removeEventListener("readystatechange", t)) : document.addEventListener("readystatechange", t);
		};
		return t(), this;
	}
	build() {
		return this.context.level === void 0 && this.detectLogLevel(), this.factory(this.context);
	}
};
function L() {
	return new on(an);
}
// node_modules/@nextcloud/files/dist/utils/logger.mjs
var R = L().setApp("@nextcloud/files").detectUser().build(), 
// node_modules/@nextcloud/files/dist/ui/actions/fileAction.mjs
z = Object.freeze({
	DEFAULT: "default",
	HIDDEN: "hidden"
});
function sn(e) {
	(function(e) {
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
		if (e.default && !Object.values(z).includes(e.default)) throw Error("Invalid default");
		if ("inline" in e && typeof e.inline != "function") throw Error("Invalid inline function");
		if ("renderInline" in e && typeof e.renderInline != "function") throw Error("Invalid renderInline function");
		if ("hotkey" in e && e.hotkey !== void 0) {
			if (typeof e.hotkey != "object") throw Error("Invalid hotkey configuration");
			if (typeof e.hotkey.key != "string" || !e.hotkey.key) throw Error("Missing or invalid hotkey key");
			if (typeof e.hotkey.description != "string" || !e.hotkey.description) throw Error("Missing or invalid hotkey description");
		}
	})(e), v.fileActions ??= /* @__PURE__ */ new Map(), v.fileActions.has(e.id) ? R.error(`FileAction ${e.id} already registered`, { action: e }) : (v.fileActions.set(e.id, e), y().dispatchTypedEvent("register:action", new CustomEvent("register:action", { detail: e })));
}
function cn() {
	return v.fileActions ? [...v.fileActions.values()] : [];
}
// node_modules/@nextcloud/files/dist/ui/actions/fileListAction.mjs
function ln(e) {
	(function(e) {
		if (!e.id || typeof e.id != "string") throw Error("Invalid id");
		if (!e.displayName || typeof e.displayName != "function") throw Error("Invalid displayName function");
		if ("iconSvgInline" in e && typeof e.iconSvgInline != "function") throw Error("Invalid iconSvgInline function");
		if ("order" in e && typeof e.order != "number") throw Error("Invalid order");
		if ("enabled" in e && typeof e.enabled != "function") throw Error("Invalid enabled function");
		if (!e.exec || typeof e.exec != "function") throw Error("Invalid exec function");
	})(e), v.fileListActions ??= /* @__PURE__ */ new Map(), v.fileListActions.has(e.id) ? R.error(`FileListAction with id "${e.id}" is already registered`, { action: e }) : (v.fileListActions.set(e.id, e), y().dispatchTypedEvent("register:listAction", new CustomEvent("register:listAction", { detail: e })));
}
// node_modules/@nextcloud/files/dist/ui/headers/listHeaders.mjs
function un(e) {
	(function(e) {
		if (!e.id || !e.render || !e.updated) throw Error("Invalid header: id, render and updated are required");
		if (typeof e.id != "string") throw Error("Invalid id property");
		if (e.enabled !== void 0 && typeof e.enabled != "function") throw Error("Invalid enabled property");
		if (e.render && typeof e.render != "function") throw Error("Invalid render property");
		if (e.updated && typeof e.updated != "function") throw Error("Invalid updated property");
	})(e), v.fileListHeaders ??= /* @__PURE__ */ new Map(), v.fileListHeaders.has(e.id) ? R.error(`Header ${e.id} already registered`, { header: e }) : (v.fileListHeaders.set(e.id, e), y().dispatchTypedEvent("register:listHeader", new CustomEvent("register:listHeader", { detail: e })));
}
// node_modules/@nextcloud/files/dist/ui/navigation/column.mjs
function dn(e) {
	if (typeof e != "object" || !e) throw Error("View column must be an object");
	if (!e.id || typeof e.id != "string") throw Error("A column id is required");
	if (!e.title || typeof e.title != "string") throw Error("A column title is required");
	if (!e.render || typeof e.render != "function") throw Error("A render function is required");
	l(e, "sort", "function"), l(e, "summary", "function");
}
// __vite-browser-external
var er = /* @__PURE__ */ t(((e, t) => {
	t.exports = {};
})), 
// node_modules/@file-type/xml/lib/index.js
tr = /* @__PURE__ */ e((/* @__PURE__ */ t(((e, t, n) => {
	(function(e) {
		e.parser = function(e, t) {
			return new n(e, t);
		}, e.SAXParser = n, e.SAXStream = a, e.createStream = function(e, t) {
			return new a(e, t);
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
		function n(r, i) {
			if (!(this instanceof n)) return new n(r, i);
			var a = this;
			(function(e) {
				for (var n = 0, r = t.length; n < r; n++) e[t[n]] = "";
			})(a), a.q = a.c = "", a.bufferCheckPosition = e.MAX_BUFFER_LENGTH, a.encoding = null, a.opt = i || {}, a.opt.lowercase = a.opt.lowercase || a.opt.lowercasetags, a.looseCase = a.opt.lowercase ? "toLowerCase" : "toUpperCase", a.opt.maxEntityCount = a.opt.maxEntityCount || 512, a.opt.maxEntityDepth = a.opt.maxEntityDepth || 4, a.entityCount = a.entityDepth = 0, a.tags = [], a.closed = a.closedRoot = a.sawRoot = !1, a.tag = a.error = null, a.strict = !!r, a.noscript = !!(r || a.opt.noscript), a.state = y.BEGIN, a.strictEntities = a.opt.strictEntities, a.ENTITIES = a.strictEntities ? Object.create(e.XML_ENTITIES) : Object.create(e.ENTITIES), a.attribList = [], a.opt.xmlns && (a.ns = Object.create(u)), a.opt.unquotedAttributeValues === void 0 && (a.opt.unquotedAttributeValues = !r), a.trackPosition = a.opt.position !== !1, a.trackPosition && (a.position = a.line = a.column = 0), x(a, "onready");
		}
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
		], Object.create || (Object.create = function(e) {
			function t() {}
			return t.prototype = e, new t();
		}), Object.keys || (Object.keys = function(e) {
			var t = [];
			for (var n in e) e.hasOwnProperty(n) && t.push(n);
			return t;
		}), n.prototype = {
			end: function() {
				E(this);
			},
			write: function(n) {
				var r = this;
				if (this.error) throw this.error;
				if (r.closed) return T(r, "Cannot write after close. Assign an onready handler.");
				if (n === null) return E(r);
				typeof n == "object" && (n = n.toString());
				for (var i = 0, a = ""; a = se(n, i++), r.c = a, a;) switch (r.trackPosition && (r.position++, a === "\n" ? (r.line++, r.column = 0) : r.column++), r.state) {
					case y.BEGIN:
						if (r.state = y.BEGIN_WHITESPACE, a === "\ufeff") continue;
						oe(r, a);
						continue;
					case y.BEGIN_WHITESPACE:
						oe(r, a);
						continue;
					case y.TEXT:
						if (r.sawRoot && !r.closedRoot) {
							for (var c = i - 1; a && a !== "<" && a !== "&";) (a = se(n, i++)) && r.trackPosition && (r.position++, a === "\n" ? (r.line++, r.column = 0) : r.column++);
							r.textNode += n.substring(c, i - 1);
						}
						a === "<" && !(r.sawRoot && r.closedRoot && !r.strict) ? (r.state = y.OPEN_WAKA, r.startTagPosition = r.position) : (h(a) || r.sawRoot && !r.closedRoot || D(r, "Text data outside of root node."), a === "&" ? r.state = y.TEXT_ENTITY : r.textNode += a);
						continue;
					case y.SCRIPT:
						a === "<" ? r.state = y.SCRIPT_ENDING : r.script += a;
						continue;
					case y.SCRIPT_ENDING:
						a === "/" ? r.state = y.CLOSE_TAG : (r.script += "<" + a, r.state = y.SCRIPT);
						continue;
					case y.OPEN_WAKA:
						if (a === "!") r.state = y.SGML_DECL, r.sgmlDecl = "";
						else if (!h(a)) {
							if (v(d, a)) r.state = y.OPEN_TAG, r.tagName = a;
							else if (a === "/") r.state = y.CLOSE_TAG, r.tagName = "";
							else if (a === "?") r.state = y.PROC_INST, r.procInstName = r.procInstBody = "";
							else {
								if (D(r, "Unencoded <"), r.startTagPosition + 1 < r.position) {
									var l = r.position - r.startTagPosition;
									a = Array(l).join(" ") + a;
								}
								r.textNode += "<" + a, r.state = y.TEXT;
							}
						}
						continue;
					case y.SGML_DECL:
						if (r.sgmlDecl + a === "--") {
							r.state = y.COMMENT, r.comment = "", r.sgmlDecl = "";
							continue;
						}
						r.doctype && r.doctype !== !0 && r.sgmlDecl ? (r.state = y.DOCTYPE_DTD, r.doctype += "<!" + r.sgmlDecl + a, r.sgmlDecl = "") : o.test(r.sgmlDecl + a) ? (C(r, "onopencdata"), r.state = y.CDATA, r.sgmlDecl = "", r.cdata = "") : s.test(r.sgmlDecl + a) ? (r.state = y.DOCTYPE, (r.doctype || r.sawRoot) && D(r, "Inappropriately located doctype declaration"), r.doctype = "", r.sgmlDecl = "") : a === ">" ? (C(r, "onsgmldeclaration", r.sgmlDecl), r.sgmlDecl = "", r.state = y.TEXT) : (g(a) && (r.state = y.SGML_DECL_QUOTED), r.sgmlDecl += a);
						continue;
					case y.SGML_DECL_QUOTED:
						a === r.q && (r.state = y.SGML_DECL, r.q = ""), r.sgmlDecl += a;
						continue;
					case y.DOCTYPE:
						a === ">" ? (r.state = y.TEXT, C(r, "ondoctype", r.doctype), r.doctype = !0) : (r.doctype += a, a === "[" ? r.state = y.DOCTYPE_DTD : g(a) && (r.state = y.DOCTYPE_QUOTED, r.q = a));
						continue;
					case y.DOCTYPE_QUOTED:
						r.doctype += a, a === r.q && (r.q = "", r.state = y.DOCTYPE);
						continue;
					case y.DOCTYPE_DTD:
						a === "]" ? (r.doctype += a, r.state = y.DOCTYPE) : a === "<" ? (r.state = y.OPEN_WAKA, r.startTagPosition = r.position) : g(a) ? (r.doctype += a, r.state = y.DOCTYPE_DTD_QUOTED, r.q = a) : r.doctype += a;
						continue;
					case y.DOCTYPE_DTD_QUOTED:
						r.doctype += a, a === r.q && (r.state = y.DOCTYPE_DTD, r.q = "");
						continue;
					case y.COMMENT:
						a === "-" ? r.state = y.COMMENT_ENDING : r.comment += a;
						continue;
					case y.COMMENT_ENDING:
						a === "-" ? (r.state = y.COMMENT_ENDED, r.comment = ne(r.opt, r.comment), r.comment && C(r, "oncomment", r.comment), r.comment = "") : (r.comment += "-" + a, r.state = y.COMMENT);
						continue;
					case y.COMMENT_ENDED:
						a === ">" ? r.state = r.doctype && r.doctype !== !0 ? y.DOCTYPE_DTD : y.TEXT : (D(r, "Malformed comment"), r.comment += "--" + a, r.state = y.COMMENT);
						continue;
					case y.CDATA:
						for (var c = i - 1; a && a !== "]";) (a = se(n, i++)) && r.trackPosition && (r.position++, a === "\n" ? (r.line++, r.column = 0) : r.column++);
						r.cdata += n.substring(c, i - 1), a === "]" && (r.state = y.CDATA_ENDING);
						continue;
					case y.CDATA_ENDING:
						a === "]" ? r.state = y.CDATA_ENDING_2 : (r.cdata += "]" + a, r.state = y.CDATA);
						continue;
					case y.CDATA_ENDING_2:
						a === ">" ? (r.cdata && C(r, "oncdata", r.cdata), C(r, "onclosecdata"), r.cdata = "", r.state = y.TEXT) : a === "]" ? r.cdata += "]" : (r.cdata += "]]" + a, r.state = y.CDATA);
						continue;
					case y.PROC_INST:
						a === "?" ? r.state = y.PROC_INST_ENDING : h(a) ? r.state = y.PROC_INST_BODY : r.procInstName += a;
						continue;
					case y.PROC_INST_BODY:
						if (!r.procInstBody && h(a)) continue;
						a === "?" ? r.state = y.PROC_INST_ENDING : r.procInstBody += a;
						continue;
					case y.PROC_INST_ENDING:
						if (a === ">") {
							let e = {
								name: r.procInstName,
								body: r.procInstBody
							};
							S(r, e), C(r, "onprocessinginstruction", e), r.procInstName = r.procInstBody = "", r.state = y.TEXT;
						} else r.procInstBody += "?" + a, r.state = y.PROC_INST_BODY;
						continue;
					case y.OPEN_TAG:
						v(f, a) ? r.tagName += a : (re(r), a === ">" ? k(r) : a === "/" ? r.state = y.OPEN_TAG_SLASH : (h(a) || D(r, "Invalid character in tag name"), r.state = y.ATTRIB));
						continue;
					case y.OPEN_TAG_SLASH:
						a === ">" ? (k(r, !0), A(r)) : (D(r, "Forward-slash in opening tag not followed by >"), r.state = y.ATTRIB);
						continue;
					case y.ATTRIB:
						if (h(a)) continue;
						a === ">" ? k(r) : a === "/" ? r.state = y.OPEN_TAG_SLASH : v(d, a) ? (r.attribName = a, r.attribValue = "", r.state = y.ATTRIB_NAME) : D(r, "Invalid attribute name");
						continue;
					case y.ATTRIB_NAME:
						a === "=" ? r.state = y.ATTRIB_VALUE : a === ">" ? (D(r, "Attribute without value"), r.attribValue = r.attribName, O(r), k(r)) : h(a) ? r.state = y.ATTRIB_NAME_SAW_WHITE : v(f, a) ? r.attribName += a : D(r, "Invalid attribute name");
						continue;
					case y.ATTRIB_NAME_SAW_WHITE:
						a === "=" ? r.state = y.ATTRIB_VALUE : h(a) || (D(r, "Attribute without value"), r.tag.attributes[r.attribName] = "", r.attribValue = "", C(r, "onattribute", {
							name: r.attribName,
							value: ""
						}), r.attribName = "", a === ">" ? k(r) : v(d, a) ? (r.attribName = a, r.state = y.ATTRIB_NAME) : (D(r, "Invalid attribute name"), r.state = y.ATTRIB));
						continue;
					case y.ATTRIB_VALUE:
						if (h(a)) continue;
						g(a) ? (r.q = a, r.state = y.ATTRIB_VALUE_QUOTED) : (r.opt.unquotedAttributeValues || T(r, "Unquoted attribute value"), r.state = y.ATTRIB_VALUE_UNQUOTED, r.attribValue = a);
						continue;
					case y.ATTRIB_VALUE_QUOTED:
						if (a !== r.q) {
							a === "&" ? r.state = y.ATTRIB_VALUE_ENTITY_Q : r.attribValue += a;
							continue;
						}
						O(r), r.q = "", r.state = y.ATTRIB_VALUE_CLOSED;
						continue;
					case y.ATTRIB_VALUE_CLOSED:
						h(a) ? r.state = y.ATTRIB : a === ">" ? k(r) : a === "/" ? r.state = y.OPEN_TAG_SLASH : v(d, a) ? (D(r, "No whitespace between attributes"), r.attribName = a, r.attribValue = "", r.state = y.ATTRIB_NAME) : D(r, "Invalid attribute name");
						continue;
					case y.ATTRIB_VALUE_UNQUOTED:
						if (!_(a)) {
							a === "&" ? r.state = y.ATTRIB_VALUE_ENTITY_U : r.attribValue += a;
							continue;
						}
						O(r), a === ">" ? k(r) : r.state = y.ATTRIB;
						continue;
					case y.CLOSE_TAG:
						if (r.tagName) a === ">" ? A(r) : v(f, a) ? r.tagName += a : r.script ? (r.script += "</" + r.tagName + a, r.tagName = "", r.state = y.SCRIPT) : (h(a) || D(r, "Invalid tagname in closing tag"), r.state = y.CLOSE_TAG_SAW_WHITE);
						else {
							if (h(a)) continue;
							ee(d, a) ? r.script ? (r.script += "</" + a, r.state = y.SCRIPT) : D(r, "Invalid tagname in closing tag.") : r.tagName = a;
						}
						continue;
					case y.CLOSE_TAG_SAW_WHITE:
						if (h(a)) continue;
						a === ">" ? A(r) : D(r, "Invalid characters in closing tag");
						continue;
					case y.TEXT_ENTITY:
					case y.ATTRIB_VALUE_ENTITY_Q:
					case y.ATTRIB_VALUE_ENTITY_U:
						var u, b;
						switch (r.state) {
							case y.TEXT_ENTITY:
								u = y.TEXT, b = "textNode";
								break;
							case y.ATTRIB_VALUE_ENTITY_Q:
								u = y.ATTRIB_VALUE_QUOTED, b = "attribValue";
								break;
							case y.ATTRIB_VALUE_ENTITY_U: u = y.ATTRIB_VALUE_UNQUOTED, b = "attribValue";
						}
						if (a === ";") {
							var x = ae(r);
							r.opt.unparsedEntities && !Object.values(e.XML_ENTITIES).includes(x) ? ((r.entityCount += 1) > r.opt.maxEntityCount && T(r, "Parsed entity count exceeds max entity count"), (r.entityDepth += 1) > r.opt.maxEntityDepth && T(r, "Parsed entity depth exceeds max entity depth"), r.entity = "", r.state = u, r.write(x), --r.entityDepth) : (r[b] += x, r.entity = "", r.state = u);
						} else v(r.entity.length ? m : p, a) ? r.entity += a : (D(r, "Invalid character in entity name"), r[b] += "&" + r.entity + a, r.entity = "", r.state = u);
						continue;
					default: throw Error(r, "Unknown state: " + r.state);
				}
				return r.position >= r.bufferCheckPosition && function(n) {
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
							default: T(n, "Max buffer length exceeded: " + t[a]);
						}
						i = Math.max(i, s);
					}
					n.bufferCheckPosition = e.MAX_BUFFER_LENGTH - i + n.position;
				}(r), r;
			},
			resume: function() {
				return this.error = null, this;
			},
			close: function() {
				return this.write(null);
			},
			flush: function() {
				{
					let e = this;
					w(e), e.cdata !== "" && (C(e, "oncdata", e.cdata), e.cdata = ""), e.script !== "" && (C(e, "onscript", e.script), e.script = "");
				}
			}
		};
		var r;
		try {
			r = er().Stream;
		} catch {
			r = function() {};
		}
		r ||= function() {};
		var i = e.EVENTS.filter(function(e) {
			return e !== "error" && e !== "end";
		});
		function a(e, t) {
			if (!(this instanceof a)) return new a(e, t);
			r.apply(this), this._parser = new n(e, t), this.writable = !0, this.readable = !0;
			var o = this;
			this._parser.onend = function() {
				o.emit("end");
			}, this._parser.onerror = function(e) {
				o.emit("error", e), o._parser.error = null;
			}, this._decoder = null, this._decoderBuffer = null, i.forEach(function(e) {
				Object.defineProperty(o, "on" + e, {
					get: function() {
						return o._parser["on" + e];
					},
					set: function(t) {
						if (!t) return o.removeAllListeners(e), o._parser["on" + e] = t, t;
						o.on(e, t);
					},
					enumerable: !0,
					configurable: !1
				});
			});
		}
		a.prototype = Object.create(r.prototype, { constructor: { value: a } }), a.prototype._decodeBuffer = function(e, t) {
			if (this._decoderBuffer &&= (e = Buffer.concat([this._decoderBuffer, e]), null), !this._decoder) {
				var n = function(e, t) {
					if (e.length >= 2) {
						if (e[0] === 255 && e[1] === 254) return "utf-16le";
						if (e[0] === 254 && e[1] === 255) return "utf-16be";
					}
					return e.length >= 3 && e[0] === 239 && e[1] === 187 && e[2] === 191 ? "utf8" : e.length >= 4 ? e[0] === 60 && e[1] === 0 && e[2] === 63 && e[3] === 0 ? "utf-16le" : e[0] === 0 && e[1] === 60 && e[2] === 0 && e[3] === 63 ? "utf-16be" : "utf8" : t ? "utf8" : null;
				}(e, t);
				if (!n) return this._decoderBuffer = e, "";
				this._parser.encoding = n, this._decoder = new TextDecoder(n);
			}
			return this._decoder.decode(e, { stream: !t });
		}, a.prototype.write = function(e) {
			if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(e)) e = this._decodeBuffer(e, !1);
			else if (this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			}
			return this._parser.write(e.toString()), this.emit("data", e), !0;
		}, a.prototype.end = function(e) {
			if (e && e.length && this.write(e), this._decoderBuffer) {
				var t = this._decodeBuffer(Buffer.alloc(0), !0);
				t && (this._parser.write(t), this.emit("data", t));
			} else if (this._decoder) {
				var n = this._decoder.decode();
				n && (this._parser.write(n), this.emit("data", n));
			}
			return this._parser.end(), !0;
		}, a.prototype.on = function(e, t) {
			var n = this;
			return !n._parser["on" + e] && i.indexOf(e) !== -1 && (n._parser["on" + e] = function() {
				var t = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
				t.splice(0, 0, e), n.emit.apply(n, t);
			}), r.prototype.on.call(n, e, t);
		};
		var o = /^\[CDATA\[$/i, s = /^DOCTYPE$/i, c = "http://www.w3.org/XML/1998/namespace", l = "http://www.w3.org/2000/xmlns/", u = {
			xml: c,
			xmlns: l
		}, d = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, f = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, p = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, m = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
		function h(e) {
			return e === " " || e === "\n" || e === "\r" || e === "	";
		}
		function g(e) {
			return e === "\"" || e === "'";
		}
		function _(e) {
			return e === ">" || h(e);
		}
		function v(e, t) {
			return e.test(t);
		}
		function ee(e, t) {
			return !v(e, t);
		}
		var y = 0;
		for (var b in e.STATE = {
			BEGIN: y++,
			BEGIN_WHITESPACE: y++,
			TEXT: y++,
			TEXT_ENTITY: y++,
			OPEN_WAKA: y++,
			SGML_DECL: y++,
			SGML_DECL_QUOTED: y++,
			DOCTYPE: y++,
			DOCTYPE_QUOTED: y++,
			DOCTYPE_DTD: y++,
			DOCTYPE_DTD_QUOTED: y++,
			COMMENT_STARTING: y++,
			COMMENT: y++,
			COMMENT_ENDING: y++,
			COMMENT_ENDED: y++,
			CDATA: y++,
			CDATA_ENDING: y++,
			CDATA_ENDING_2: y++,
			PROC_INST: y++,
			PROC_INST_BODY: y++,
			PROC_INST_ENDING: y++,
			OPEN_TAG: y++,
			OPEN_TAG_SLASH: y++,
			ATTRIB: y++,
			ATTRIB_NAME: y++,
			ATTRIB_NAME_SAW_WHITE: y++,
			ATTRIB_VALUE: y++,
			ATTRIB_VALUE_QUOTED: y++,
			ATTRIB_VALUE_CLOSED: y++,
			ATTRIB_VALUE_UNQUOTED: y++,
			ATTRIB_VALUE_ENTITY_Q: y++,
			ATTRIB_VALUE_ENTITY_U: y++,
			CLOSE_TAG: y++,
			CLOSE_TAG_SAW_WHITE: y++,
			SCRIPT: y++,
			SCRIPT_ENDING: y++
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
		}), e.STATE) e.STATE[e.STATE[b]] = b;
		function x(e, t, n) {
			e[t] && e[t](n);
		}
		function te(e) {
			return e ? e.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
		}
		function S(e, t) {
			if (e.strict && e.encoding && t && t.name === "xml") {
				var n = function(e) {
					var t = e && e.match(/(?:^|\s)encoding\s*=\s*(['"])([^'"]+)\1/i);
					return t ? t[2] : null;
				}(t.body);
				n && !function(e, t) {
					let n = te(e), r = te(t);
					return !n || !r ? !0 : r === "utf16" ? n === "utf16le" || n === "utf16be" : n === r;
				}(e.encoding, n) && D(e, "XML declaration encoding " + n + " does not match detected stream encoding " + e.encoding.toUpperCase());
			}
		}
		function C(e, t, n) {
			e.textNode && w(e), x(e, t, n);
		}
		function w(e) {
			e.textNode = ne(e.opt, e.textNode), e.textNode && x(e, "ontext", e.textNode), e.textNode = "";
		}
		function ne(e, t) {
			return e.trim && (t = t.trim()), e.normalize && (t = t.replace(/\s+/g, " ")), t;
		}
		function T(e, t) {
			return w(e), e.trackPosition && (t += "\nLine: " + e.line + "\nColumn: " + e.column + "\nChar: " + e.c), t = Error(t), e.error = t, x(e, "onerror", t), e;
		}
		function E(e) {
			return e.sawRoot && !e.closedRoot && D(e, "Unclosed root tag"), e.state !== y.BEGIN && e.state !== y.BEGIN_WHITESPACE && e.state !== y.TEXT && T(e, "Unexpected end"), w(e), e.c = "", e.closed = !0, x(e, "onend"), n.call(e, e.strict, e.opt), e;
		}
		function D(e, t) {
			if (typeof e != "object" || !(e instanceof n)) throw Error("bad call to strictFail");
			e.strict && T(e, t);
		}
		function re(e) {
			e.strict || (e.tagName = e.tagName[e.looseCase]());
			var t = e.tags[e.tags.length - 1] || e, n = e.tag = {
				name: e.tagName,
				attributes: {}
			};
			e.opt.xmlns && (n.ns = t.ns), e.attribList.length = 0, C(e, "onopentagstart", n);
		}
		function ie(e, t) {
			var n = e.indexOf(":") < 0 ? ["", e] : e.split(":"), r = n[0], i = n[1];
			return t && e === "xmlns" && (r = "xmlns", i = ""), {
				prefix: r,
				local: i
			};
		}
		function O(e) {
			if (e.strict || (e.attribName = e.attribName[e.looseCase]()), e.attribList.indexOf(e.attribName) !== -1 || e.tag.attributes.hasOwnProperty(e.attribName)) e.attribName = e.attribValue = "";
			else {
				if (e.opt.xmlns) {
					var t = ie(e.attribName, !0), n = t.prefix, r = t.local;
					if (n === "xmlns") {
						if (r === "xml" && e.attribValue !== c) D(e, "xml: prefix must be bound to " + c + "\nActual: " + e.attribValue);
						else if (r === "xmlns" && e.attribValue !== l) D(e, "xmlns: prefix must be bound to " + l + "\nActual: " + e.attribValue);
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
				var n = e.tag, r = ie(e.tagName);
				n.prefix = r.prefix, n.local = r.local, n.uri = n.ns[r.prefix] || "", n.prefix && !n.uri && (D(e, "Unbound namespace prefix: " + JSON.stringify(e.tagName)), n.uri = r.prefix);
				var i = e.tags[e.tags.length - 1] || e;
				n.ns && i.ns !== n.ns && Object.keys(n.ns).forEach(function(t) {
					C(e, "onopennamespace", {
						prefix: t,
						uri: n.ns[t]
					});
				});
				for (var a = 0, o = e.attribList.length; a < o; a++) {
					var s = e.attribList[a], c = s[0], l = s[1], u = ie(c, !0), d = u.prefix, f = u.local, p = d === "" ? "" : n.ns[d] || "", m = {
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
			e.tag.isSelfClosing = !!t, e.sawRoot = !0, e.tags.push(e.tag), C(e, "onopentag", e.tag), t || (e.state = !e.noscript && e.tagName.toLowerCase() === "script" ? y.SCRIPT : y.TEXT, e.tag = null, e.tagName = ""), e.attribName = e.attribValue = "", e.attribList.length = 0;
		}
		function A(e) {
			if (!e.tagName) D(e, "Weird empty close tag."), e.textNode += "</>", e.state = y.TEXT;
			else {
				if (e.script) {
					if (e.tagName !== "script") {
						e.script += "</" + e.tagName + ">", e.tagName = "", e.state = y.SCRIPT;
						return;
					}
					C(e, "onscript", e.script), e.script = "";
				}
				var t = e.tags.length, n = e.tagName;
				e.strict || (n = n[e.looseCase]());
				for (var r = n; t-- && e.tags[t].name !== r;) D(e, "Unexpected close tag");
				if (t < 0) D(e, "Unmatched closing tag: " + e.tagName), e.textNode += "</" + e.tagName + ">", e.state = y.TEXT;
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
					t === 0 && (e.closedRoot = !0), e.tagName = e.attribValue = e.attribName = "", e.attribList.length = 0, e.state = y.TEXT;
				}
			}
		}
		function ae(e) {
			var t, n = e.entity, r = n.toLowerCase(), i, a = "";
			return e.ENTITIES[n] ? e.ENTITIES[n] : e.ENTITIES[r] ? e.ENTITIES[r] : ((n = r).charAt(0) === "#" && (n.charAt(1) === "x" ? (n = n.slice(2), i = parseInt(n, 16), a = i.toString(16)) : (n = n.slice(1), i = parseInt(n, 10), a = i.toString(10))), n = n.replace(/^0+/, ""), isNaN(i) || a.toLowerCase() !== n || i < 0 || i > 1114111 || !((t = i) === 9 || t === 10 || t === 13 || t >= 32 && t <= 55295 || t >= 57344 && t <= 65533 || t >= 65536 && t <= 1114111) ? (D(e, "Invalid character entity"), "&" + e.entity + ";") : String.fromCodePoint(i));
		}
		function oe(e, t) {
			t === "<" ? (e.state = y.OPEN_WAKA, e.startTagPosition = e.position) : h(t) || (D(e, "Non-whitespace before first tag."), e.textNode = t, e.state = y.TEXT);
		}
		function se(e, t) {
			var n = "";
			return t < e.length && (n = e.charAt(t)), n;
		}
		/* istanbul ignore next */
		y = e.STATE, String.fromCodePoint || (function() {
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
})))(), 1), nr = {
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
}, rr = {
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
}, ir = class {
	constructor(e) {
		this.options = e ?? {}, this.firstTag = !0, this.onEnd = !1, this.parser = tr.default.parser(!0, { xmlns: !0 }), this.nesting = 0, this.parser.onerror = (e) => {
			e.message.startsWith("Invalid character entity") || (this.fileType = void 0, this.onEnd = !0);
		}, this.parser.onopentag = (e) => {
			++this.nesting, this.firstTag && !this.onEnd && (this.firstTag = !1, e.uri ? this.fileType = nr[e.uri] : e.name && (this.fileType = rr[e.name.toLowerCase()]), this.fileType && !this.options.fullScan && (this.onEnd = !0));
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
function ar(e, { validate: t = !0 } = {}) {
	if (typeof e != "string") throw TypeError(`Expected a \`string\`, got \`${typeof e}\``);
	if ((e = e.trim()).length === 0) return !1;
	let n = new ir({ fullScan: t });
	if (t) {
		if (n.write(e), !n.isValid()) return !1;
	} else {
		let t = 0;
		for (; e.length > t && !n.onEnd;) n.write(e.slice(t, Math.min(t + 128, e.length))), t += 128;
	}
	return n.fileType?.ext === "svg";
}
// node_modules/@nextcloud/files/dist/ui/navigation/view.mjs
var or = class {
	_view;
	constructor(e) {
		B(e), this._view = e;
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
function B(e) {
	if (!e.icon || typeof e.icon != "string" || !ar(e.icon)) throw Error("View icon is required and must be a valid svg string");
	if (!e.id || typeof e.id != "string") throw Error("View id is required and must be a string");
	if (!e.getContents || typeof e.getContents != "function") throw Error("View getContents is required and must be a function");
	if (!e.name || typeof e.name != "string") throw Error("View name is required and must be a string");
	if (l(e, "caption", "string"), l(e, "columns", "array"), l(e, "defaultSortKey", "string"), l(e, "emptyCaption", "string"), l(e, "emptyTitle", "string"), l(e, "emptyView", "function"), l(e, "expanded", "boolean"), l(e, "hidden", "boolean"), l(e, "loadChildViews", "function"), l(e, "order", "number"), l(e, "params", "object"), l(e, "parent", "string"), l(e, "sticky", "boolean"), e.columns && (e.columns.forEach(dn), e.columns.reduce((e, t) => e.add(t.id), /* @__PURE__ */ new Set()).size !== e.columns.length)) throw Error("View columns must have unique ids");
}
// node_modules/@nextcloud/files/dist/ui/navigation/navigation.mjs
var sr = class extends _ {
	_views = [];
	_currentView = null;
	register(...e) {
		for (let t of e) {
			if (this._views.find((e) => e.id === t.id)) throw Error(`IView id ${t.id} is already registered`);
			B(t);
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
function cr() {
	return v.navigation ??= new sr(), v.navigation;
}
// node_modules/@nextcloud/initial-state/dist/index.js
function lr(e, t, n) {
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
function ur() {
	try {
		return lr("core", "capabilities");
	} catch {
		return console.debug("Could not find capabilities initial state fall back to _oc_capabilities"), "_oc_capabilities" in window ? window._oc_capabilities : {};
	}
}
// node_modules/@nextcloud/files/dist/utils/filename-validation.mjs
var dr = Object.freeze({
	ReservedName: "reserved name",
	Character: "character",
	Extension: "extension"
}), ei = class extends Error {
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
function ti(e) {
	let t = ur().files, n = t.forbidden_filename_characters ?? ["/", "\\"];
	for (let t of n) if (e.includes(t)) throw new ei({
		segment: t,
		reason: dr.Character,
		filename: e
	});
	if (e = e.toLocaleLowerCase(), (t.forbidden_filenames ?? [".htaccess"]).includes(e)) throw new ei({
		filename: e,
		segment: e,
		reason: dr.ReservedName
	});
	let r = e.indexOf(".", 1), i = e.substring(0, r === -1 ? void 0 : r);
	if ((t.forbidden_filename_basenames ?? []).includes(i)) throw new ei({
		filename: e,
		segment: i,
		reason: dr.ReservedName
	});
	let a = t.forbidden_filename_extensions ?? [];
	for (let t of a) if (e.length > t.length && e.endsWith(t)) throw new ei({
		segment: t,
		reason: dr.Extension,
		filename: e
	});
}
// node_modules/dompurify/dist/purify.es.mjs
function ni(e, t) {
	this.v = e, this.k = t;
}
function ri(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ii(e, t) {
	return function(e, t) {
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
	}(e, t) || function(e, t) {
		if (e) {
			if (typeof e == "string") return ri(e, t);
			var n = {}.toString.call(e).slice(8, -1);
			return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ri(e, t) : void 0;
		}
	}(e, t) || function() {
		throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
	}();
}
function V(e) {
	var t, n;
	function r(t, n) {
		try {
			var a = e[t](n), o = a.value, s = o instanceof ni;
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
V.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, V.prototype.next = function(e) {
	return this._invoke("next", e);
}, V.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, V.prototype.return = function(e) {
	return this._invoke("return", e);
};
var ai = Object.entries, oi = Object.keys, si = Object.setPrototypeOf, ci = Object.isFrozen, li = Object.getPrototypeOf, ui = Object.getOwnPropertyDescriptor, H = Object.freeze, U = Object.seal, di = Object.create, ea = typeof Reflect < "u" && Reflect, ta = ea.apply, na = ea.construct;
H ||= function(e) {
	return e;
}, U ||= function(e) {
	return e;
}, ta ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, na ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var W = Y(Array.prototype.forEach), ra = Y(Array.prototype.lastIndexOf), ia = Y(Array.prototype.pop), aa = Y(Array.prototype.push), oa = Y(Array.prototype.slice), sa = Y(Array.prototype.splice), ca = Array.isArray, la = is(Set), ua = Y(Set.prototype.add), da = Y(Set.prototype.has), eo = Y(Set.prototype.delete), to = is(Map), no = Y(Map.prototype.get), ro = Y(Map.prototype.set), G = Y(String.prototype.toLowerCase), io = Y(String.prototype.toString), ao = Y(String.prototype.match), oo = Y(String.prototype.replace), so = Y(String.prototype.indexOf), co = Y(String.prototype.trim), lo = Y(Number.prototype.toString), uo = Y(Boolean.prototype.toString), es = typeof BigInt > "u" ? null : Y(BigInt.prototype.toString), ts = typeof Symbol > "u" ? null : Y(Symbol.prototype.toString), K = Y(Object.prototype.hasOwnProperty), ns = Y(Object.prototype.toString), rs = RegExp.prototype.test, q = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), ta(rs, e, [t]);
}, J = is(TypeError);
function Y(e) {
	return function(t) {
		var n = [...arguments].slice(1);
		return ta(e, t, n);
	};
}
function is(e) {
	return function() {
		return na(e, [...arguments]);
	};
}
function X(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : G;
	if (si && si(e, null), !ca(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (ci(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function as(e) {
	for (let t = 0; t < e.length; t++) K(e, t) || (e[t] = null);
	return e;
}
function os(e) {
	let t = di(null);
	for (let r of ai(e)) {
		var n = ii(r, 2);
		let i = n[0], a = n[1];
		K(e, i) && (t[i] = ca(a) ? as(a) : a && typeof a == "object" && a.constructor === Object ? os(a) : a);
	}
	return t;
}
function ss(e) {
	let t = di(null), n = oi(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function Z(e, t) {
	for (; e !== null;) {
		let n = ui(e, t);
		if (n) {
			if (n.get) return Y(n.get);
			if (typeof n.value == "function") return Y(n.value);
		}
		e = li(e);
	}
	return function() {
		return null;
	};
}
var cs = H(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), ls = H(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), us = H([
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
]), ds = H([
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
]), ec = H(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), tc = H([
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
]), nc = H(["#text"]), rc = H(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), ic = H(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), ac = H(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), oc = H([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), sc = U(/{{[\w\W]*|^[\w\W]*}}/g), cc = U(/<%[\w\W]*|^[\w\W]*%>/g), lc = U(/\${[\w\W]*/g), uc = U(/{{|}}|\${|<%|%>/), dc = U(/[^\t\n\f\r ]/), el = U(/\u0000/g), tl = U(/^data-[\-\w.\u00B7-\uFFFF]+$/), nl = U(/^aria-[\-\w]+$/), rl = U(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), il = U(/^(?:\w+script|data):/i), al = U(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), ol = U(/^html$/i), sl = U(/^[a-z][.\w]*(-[.\w]+)+$/i), cl = U(/<[/\w!]/g), ll = U(/<[/\w]/g), ul = U(/<[/\w]|^-?>|--!?>|<!-$/g), dl = U(/<\/no(script|embed|frames)/i), eu = U(/\/>/i), tu = U(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), nu = U(/^[\r\n\t ]+/), ru = H(X({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), iu = H(X({}, ["textarea", "title"])), au = H(X({}, [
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
])), ou = function() {
	return typeof window > "u" ? null : window;
}, su = function(e, t) {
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
}, cu = function() {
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
}, lu = function(e, t, n, r) {
	return K(e, t) && ca(e[t]) ? X(r.base ? ss(r.base) : {}, e[t], r.transform) : n;
}, uu = function(e, t, n) {
	let r = K(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? os(r) : n;
};
function du() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ou(), t = (e) => du(e);
	if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== 9 || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript, a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter, l = e.DOMParser, u = e.MutationObserver, d = e.trustedTypes, f = s.prototype, p = Z(f, "remove"), m = Z(f, "removeChild"), h = Z(f, "removeAttributeNode"), g = Z(f, "nextSibling"), _ = Z(f, "childNodes"), v = Z(f, "parentNode"), ee = Z(f, "shadowRoot"), y = Z(f, "attributes"), b = o && o.prototype ? Z(o.prototype, "nodeType") : null, x = o && o.prototype ? Z(o.prototype, "nodeName") : null, te = o && o.prototype ? Z(o.prototype, "ownerDocument") : null, S = function(e) {
		return b ? b(e) : e.nodeType;
	}, C = function(e) {
		return x ? x(e) : e.nodeName;
	}, w = function(e, t) {
		for (; e !== null;) {
			let n = ui(e, t);
			if (n) return n.get ? Y(n.get) : null;
			e = li(e);
		}
		return null;
	}(f, "namespaceURI"), ne = function(e) {
		return w ? w(e) : e.namespaceURI;
	}, T = function(e) {
		return S(e) === 1 ? y(e) : null;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let E, D = "", re, ie = !1, O = 0, k = function() {
		if (O > 0) throw J("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, A = function(e) {
		k(), O++;
		try {
			return E.createHTML(e);
		} finally {
			O--;
		}
	}, ae = function(e) {
		return E && tr ? A(e) : e;
	}, oe = function(e) {
		k(), O++;
		try {
			return E.createScriptURL(e);
		} finally {
			O--;
		}
	}, se = function() {
		return ie ||= (re = su(d, i), !0), re;
	}, ce = n, le = ce.implementation, ue = ce.createNodeIterator, de = ce.createDocumentFragment, et = ce.getElementsByTagName, tt = r.importNode, j = cu();
	t.isSupported = typeof ai == "function" && typeof v == "function" && le && le.createHTMLDocument !== void 0;
	let nt = sc, rt = cc, it = lc, at = tl, ot = nl, st = il, ct = al, lt = sl, ut = rl, M = null, dt = X({}, [
		...cs,
		...ls,
		...us,
		...ec,
		...nc
	]), N = null, en = X({}, [
		...rc,
		...ic,
		...ac,
		...oc
	]), P = null, tn = null, nn = null, F = Object.seal(di(null, {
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
	})), I = !0, rn = !0, an = !1, on = !0, L = !1, R = !0, z = !1, sn = !1, cn = null, ln = null, un = !1, dn = !1, er = !1, tr = !1, nr = !0, rr = !1, ir = "user-content-", ar = !0, or = !1, B = null, sr = null, cr = !1, lr = null, ur = X({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), dr = null, ei = X({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), ti = null, ni = X({}, [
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
	]), ri = "http://www.w3.org/1998/Math/MathML", ii = "http://www.w3.org/2000/svg", V = "http://www.w3.org/1999/xhtml", oi = V, si = !1, ci = null, ea = X({}, [
		ri,
		ii,
		V
	], io), ta = H(X({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), na = null, rs = H(X({}, ["annotation-xml"])), is = null, as = H(di(null)), ed = X({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), td = null, nd = ["application/xhtml+xml", "text/html"], Q = null, rd = null, id = null, ad = n.createElement("form"), od = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, sd = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = os(e), td = nd.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, Q = td === "application/xhtml+xml" ? io : G, M = lu(e, "ALLOWED_TAGS", dt, { transform: Q }), N = lu(e, "ALLOWED_ATTR", en, { transform: Q }), ci = lu(e, "ALLOWED_NAMESPACES", ea, { transform: io }), ti = lu(e, "ADD_URI_SAFE_ATTR", ni, {
			transform: Q,
			base: ni
		}), dr = lu(e, "ADD_DATA_URI_TAGS", ei, {
			transform: Q,
			base: ei
		}), lr = lu(e, "FORBID_CONTENTS", ur, { transform: Q }), tn = lu(e, "FORBID_TAGS", di(null), { transform: Q }), nn = lu(e, "FORBID_ATTR", di(null), { transform: Q }), cr = K(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? os(e.USE_PROFILES) : e.USE_PROFILES : !1, I = e.ALLOW_ARIA_ATTR !== !1, rn = e.ALLOW_DATA_ATTR !== !1, an = e.ALLOW_UNKNOWN_PROTOCOLS || !1, on = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, L = e.SAFE_FOR_TEMPLATES || !1, R = e.SAFE_FOR_XML !== !1, z = e.WHOLE_DOCUMENT || !1, dn = e.RETURN_DOM || !1, er = e.RETURN_DOM_FRAGMENT || !1, tr = e.RETURN_TRUSTED_TYPE || !1, un = e.FORCE_BODY || !1, nr = e.SANITIZE_DOM !== !1, rr = e.SANITIZE_NAMED_PROPS || !1, ar = e.KEEP_CONTENT !== !1, or = e.IN_PLACE || !1, ut = function(e) {
			if (!e) return !1;
			try {
				return q(e, ""), !0;
			} catch {
				return !1;
			}
		}(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : rl, oi = typeof e.NAMESPACE == "string" ? e.NAMESPACE : V, na = uu(e, "MATHML_TEXT_INTEGRATION_POINTS", ta), is = uu(e, "HTML_INTEGRATION_POINTS", rs);
		let t = uu(e, "CUSTOM_ELEMENT_HANDLING", as);
		if (P = di(null), K(t, "tagNameCheck") && od(t.tagNameCheck) && (P.tagNameCheck = t.tagNameCheck), K(t, "attributeNameCheck") && od(t.attributeNameCheck) && (P.attributeNameCheck = t.attributeNameCheck), K(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (P.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), U(P), L && (rn = !1), er && (dn = !0), cr && ((K(e, "ALLOWED_TAGS") || K(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), M = X({}, nc), N = di(null), cr.html === !0 && (X(M, cs), X(N, rc)), cr.svg === !0 && (X(M, ls), X(N, ic), X(N, oc)), cr.svgFilters === !0 && (X(M, us), X(N, ic), X(N, oc)), cr.mathMl === !0 && (X(M, ec), X(N, ac), X(N, oc))), F.tagCheck = null, F.attributeCheck = null, K(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? F.tagCheck = e.ADD_TAGS : ca(e.ADD_TAGS) && (M === dt && (M = ss(M)), X(M, e.ADD_TAGS, Q))), K(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? F.attributeCheck = e.ADD_ATTR : ca(e.ADD_ATTR) && (N === en && (N = ss(N)), X(N, e.ADD_ATTR, Q))), K(e, "ADD_FORBID_CONTENTS") && ca(e.ADD_FORBID_CONTENTS) && (lr === ur && (lr = ss(lr)), X(lr, e.ADD_FORBID_CONTENTS, Q)), ar && (M["#text"] = !0), z && X(M, [
			"html",
			"head",
			"body"
		]), M.table && (M.tbody = !0, delete tn.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw J("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw J("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = E;
			E = e.TRUSTED_TYPES_POLICY;
			try {
				D = A("");
			} catch (e) {
				throw E = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (E = void 0, D = "") : (E === void 0 && (E = se()), E && typeof D == "string" && (D = A("")));
		rd = H(e);
	}, cd = X({}, [
		...ls,
		...us,
		...ds
	]), ld = X({}, [...ec, ...tc]), ud = function(e, t, n) {
		return t === V ? e === "svg" : t === ri ? e === "svg" && (n === "annotation-xml" || na[n]) : !!cd[e];
	}, dd = function(e, t, n) {
		return t === V ? e === "math" : t === ii ? e === "math" && is[n] : !!ld[e];
	}, ef = function(e, t, n) {
		return t === ii && !is[n] || t === ri && !na[n] ? !1 : !ld[e] && (ed[e] || !cd[e]);
	}, tf = function(e) {
		let t = ne(e), n = G(C(e)), r = v(e), i = oi, a = "template";
		return r && S(r) === 1 && (i = ne(r), a = G(C(r))), ci[t] ? t === ii ? ud(n, i, a) : t === ri ? dd(n, i, a) : t === V ? ef(n, i, a) : td === "application/xhtml+xml" : !1;
	}, nf = function(e) {
		aa(t.removed, { element: e }), sp(e);
		try {
			v(e).removeChild(e);
		} catch {
			if (p(e), !v(e)) throw J("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, rf = function(e, t, n) {
		try {
			h(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, af = function(e) {
		lf(e);
		let t = _(e);
		t && W(oa(t), (t) => {
			try {
				m(e, t);
			} catch {}
		}), S(e) === 1 && sf(e, !1);
	}, of = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (aa(t.removed, {
			attribute: r || null,
			from: n
		}), r) rf(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (dn || er) try {
				nf(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, sf = function(e, t) {
		let n = y(e);
		if (n) for (let r = n.length - 1; r >= 0; --r) {
			let i = n[r], a = i && i.name;
			typeof a == "string" && !(t && N[Q(a)]) && rf(e, i, a);
		}
	}, cf = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && S(e) === 1) {
				let t = ee(e);
				sm(t) && r.push(t);
			}
			let i = _(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, lf = function(e) {
		cf(e, (e) => {
			S(e) === 1 && sf(e, !0);
		});
	}, uf = function(e) {
		let t = [];
		return cf(e, (e) => {
			t.push(e);
		}, !0), t;
	}, df = function(e) {
		let t = null;
		return u && W(e, (e) => {
			S(e) === 1 && Q(C(e)) === "selectedcontent" && (t ||= new u(() => void 0)).observe(e, { childList: !0 });
		}), t;
	}, ep = function(e) {
		W(e.takeRecords(), (e) => {
			W(e.addedNodes, lf), W(e.removedNodes, lf);
		}), e.disconnect();
	}, tp = function(e, t) {
		let n = la();
		W(uf(e), (e) => {
			S(e) === 1 && ua(n, e);
		}), W(t, (e) => {
			S(e) === 1 && !da(n, e) && sf(e, !0);
		});
	}, np = function(e, n) {
		let r = !1;
		return W(t.removed, (t) => {
			t.element && (r ||= t.element === e, lf(t.element));
		}), tp(e, n), r;
	}, rp = function(e, t) {
		af(e), np(e, t);
	}, ip = function(e, t) {
		let n = B, r = null, i = () => (r || (r = la(), W(t, (e) => {
			ua(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = uf(e), a = [e], o = !1;
			if (W(r, (e) => {
				S(e) === 11 ? aa(a, e) : !o && !da(n, e) && (o = da(i(), e));
			}), !o) return;
			if (t >= 8) throw J("the tree kept changing during in-place sanitization; refusing to return it");
			W(a, (t, n) => {
				ap(t, n > 0, e, i());
			});
		}
	}, ap = function(e, t, n, r) {
		let i = dp(e), a;
		for (; a = i.nextNode();) da(r, a) && !da(B, a) && (t && $(j.uponSanitizeShadowNode, a, null), dh(a, n));
	}, op = function(e) {
		if (!B) return;
		ua(B, e);
		let t = no(sr, e);
		if (t !== void 0) {
			if (t >= 8) throw J("the tree kept changing during in-place sanitization; refusing to return it");
			ro(sr, e, t + 1);
		}
	}, sp = function(e) {
		B && (eo(B, e), no(sr, e) === void 0 && ro(sr, e, 0));
	}, cp = function(e, t) {
		return R ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, lp = function(e) {
		R && cf(e, (e) => {
			let t = S(e);
			if (t === 7 || t === 8 && q(ll, e.data)) {
				try {
					p(e);
				} catch {}
				return !1;
			}
			if (t === 1) {
				let t = Q(C(e));
				try {
					e.hasAttribute && e.hasAttribute("patchsrc") && e.removeAttribute("patchsrc"), e.hasAttribute && e.hasAttribute("for") && cp("for", t) && e.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, up = function(e) {
		let t = null, r = null;
		if (un) e = "<remove></remove>" + e;
		else {
			let t = ao(e, nu);
			r = t && t[0];
		}
		td === "application/xhtml+xml" && oi === V && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = E ? A(e) : e;
		if (oi === V) try {
			t = new l().parseFromString(i, td);
		} catch {}
		if (!t || !t.documentElement) {
			t = le.createDocument(oi, "template", null);
			try {
				t.documentElement.innerHTML = si ? D : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), oi === V ? et.call(t, z ? "html" : "body")[0] : z ? t.documentElement : a;
	}, dp = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = te ? te(e) : e.ownerDocument;
		return ue.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, em = function(e) {
		return e = oo(e, nt, " "), e = oo(e, rt, " "), e = oo(e, it, " ");
	}, tm = function(e) {
		im(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && W(t, (e) => {
			sm(e.content) && tm(e.content);
		});
	}, nm = X({}, [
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
	]), rm = function(e) {
		if (td === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && W(t, (t) => {
			W(oa(_(t)), (n) => {
				let r = S(n);
				if (!(r === 3 ? q(dc, n.data) : r === 1 && !nm[G(C(n))])) return;
				let i = t;
				for (; i && G(C(i)) !== "table";) i = i === e ? null : v(i);
				let a = i && i !== e ? v(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, im = function(e) {
		rm(e), e.normalize();
		let t = dp(e, !0), n = null, r = t.nextNode();
		for (; r;) {
			let e = r.data;
			if (q(el, e) && (e = oo(e, el, ""), r.data = e), q(uc, e) && (e = em(e), r.data = e), e && S(r) === 3) {
				if (n) {
					let t = n.data;
					q(uc, t[t.length - 1] + e[0]) && (n.data = em(t + e[0]));
				}
				n = r;
			}
			r = t.nextNode();
		}
	}, am = function(e) {
		let t = x ? x(e) : null;
		return typeof t != "string" || Q(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== y(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== b(e) || e.childNodes !== _(e);
	}, om = function(e) {
		if (!b || typeof e != "object" || !e) return null;
		try {
			let t = b(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, sm = function(e) {
		return om(e) === 11;
	}, cm = function(e) {
		return om(e) !== null;
	};
	function $(e, n, r) {
		e.length !== 0 && W(e, (e) => {
			e.call(t, n, r, rd);
		});
	}
	let lm = function(e, t) {
		let n = !!au[t], r = !!ru[t];
		return !n && !r && !iu[t] || ne(e) !== V ? !1 : n ? e.hasChildNodes() : cm(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && q(cl, e.textContent);
	}, um = function(e, t, n, r) {
		return !!(R && n === 1 && (t !== "body" || v(e) !== r) && e.hasChildNodes() && !cm(e.firstElementChild) && q(cl, e.textContent) && q(cl, e.innerHTML) || R && n === 1 && lm(e, t) || n === 7 || R && n === 8 && q(ul, e.data));
	}, dm = function(e, t) {
		return e instanceof RegExp ? q(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, eh = function(e, t, n) {
		if (!tn[t] && oh(t) && dm(P.tagNameCheck, t)) return !1;
		if (ar && !lr[t] && !lr[G(t)]) {
			let t = v(e), r = _(e);
			if (r && t && e !== n) {
				let n = r.length;
				for (let i = n - 1; i >= 0; --i) t.insertBefore(r[i], g(e));
			}
		}
		return nf(e), !0;
	}, th = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? ss(t) : t;
	}, nh = function(e, t) {
		return e === t || v(e) !== null ? !1 : (or && lf(e), sp(e), !0);
	}, rh = function(e, n) {
		if (op(e), $(j.beforeSanitizeElements, e, null), nh(e, n)) return !0;
		if (am(e)) return nf(e), !0;
		let r = Q(C(e)), i = S(e);
		if (M = th(j.uponSanitizeElement, M, dt, cn), $(j.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: M
		}), nh(e, n)) return !0;
		if (um(e, r, i, n)) return nf(e), !0;
		if ((tn[r] || !(F.tagCheck instanceof Function && F.tagCheck(r)) && !M[r]) && eh(e, r, n)) return !0;
		if (i === 1 && !tf(e) || (r === "noscript" || r === "noembed" || r === "noframes") && q(dl, e.innerHTML)) return nf(e), !0;
		if (L && i === 3) {
			let n = e.textContent, r = em(n);
			n !== r && (aa(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return $(j.afterSanitizeElements, e, null), nh(e, n);
	}, ih = function(e, t, r) {
		if (nn[t] || cp(t, e) || nr && (t === "id" || t === "name") && (r in n || r in ad)) return !1;
		let i = N[t] || F.attributeCheck instanceof Function && F.attributeCheck(t, e);
		if (rn && q(at, t) || I && q(ot, t)) return !0;
		if (!i) return oh(e) && dm(P.tagNameCheck, e) && dm(P.attributeNameCheck, t, e) || t === "is" && P.allowCustomizedBuiltInElements && dm(P.tagNameCheck, r);
		if (ti[t]) return !0;
		let a = oo(r, ct, "");
		return q(ut, a) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && so(r, "data:") === 0 && dr[e] || an && !q(st, a) ? !0 : !r;
	}, ah = X({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), oh = function(e) {
		return !ah[G(e)] && q(lt, e);
	}, sh = function(e, t, n, r) {
		if (E && typeof d == "object" && typeof d.getAttributeType == "function" && !n) switch (d.getAttributeType(e, t)) {
			case "TrustedHTML": return A(r);
			case "TrustedScriptURL": return oe(r);
		}
		return r;
	}, ch = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !am(e) || (nf(e), !1);
		} catch {
			return of(t, e), !1;
		}
	}, lh = function(e, t) {
		return R && q(tu, t) ? !0 : G(e) === "attributename" && so(t, "href") !== -1;
	}, uh = function(e, n) {
		if ($(j.beforeSanitizeAttributes, e, null), nh(e, n)) return;
		let r = T(e);
		if (!r || am(e)) return;
		N = th(j.uponSanitizeAttribute, N, en, ln);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: N,
			forceKeepAttr: void 0
		}, a = r.length, o = Q(C(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = Q(s), d = s === "value" ? l : co(l), f = !1;
			i.attrName = u, i.attrValue = d, i.keepAttr = !0, i.forceKeepAttr = void 0, $(j.uponSanitizeAttribute, e, i), d = i.attrValue, rr && (u === "id" || u === "name") && so(d, ir) !== 0 && (of(s, e, n), d = ir + d, f = !0), lh(s, d) ? of(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !on && q(eu, d) ? of(s, e, n) : (L && (d = em(d)), ih(o, u, d) ? (d = sh(o, u, c, d)) !== l && ch(e, s, c, d) && f && ia(t.removed) : of(s, e, n)) : of(s, e, n));
		}
		$(j.afterSanitizeAttributes, e, null), nh(e, n);
	}, dh = function(e, t) {
		rh(e, t), uh(e, t), sm(e.content) && eg(e.content);
	}, eg = function(e) {
		let t = null, n = dp(e);
		for ($(j.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if ($(j.uponSanitizeShadowNode, t, null), dh(t, e), S(t) === 1) {
			let e = ee(t);
			sm(e) && (tg(e), eg(e));
		}
		L && im(e), $(j.afterSanitizeShadowDOM, e, null);
	}, tg = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				eg(e.shadow);
				continue;
			}
			let n = e.node, r = S(n) === 1, i = _(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = x ? x(n) : null;
				if (typeof e == "string" && Q(e) === "template") {
					let e = n.content;
					sm(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = ee(n);
				sm(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, ng = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if ((si = !e) && (e = "<!-->"), typeof e != "string" && !cm(e) && typeof (e = function(e) {
			switch (typeof e) {
				case "string": return e;
				case "number": return lo(e);
				case "boolean": return uo(e);
				case "bigint": return es ? es(e) : "0";
				case "symbol": return ts ? ts(e) : "Symbol()";
				case "undefined": return ns(e);
				case "function":
				case "object": {
					if (e === null) return ns(e);
					let t = Z(e, "toString");
					if (typeof t == "function") {
						let n = t(e);
						return typeof n == "string" ? n : ns(n);
					}
					return ns(e);
				}
				default: return ns(e);
			}
		}(e)) != "string") throw J("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		sn ? (M = cn, N = ln) : sd(n), id = rd, t.removed = [];
		let c = or && typeof e != "string" && cm(e), l = [], u = B, d = sr;
		if (c) {
			lp(e), l = uf(e);
			let t = C(e);
			if (typeof t == "string") {
				let n = Q(t);
				if (!M[n] || tn[n]) throw rp(e, l), J("root node is forbidden and cannot be sanitized in-place");
			}
			if (am(e)) throw rp(e, l), J("root node is clobbered and cannot be sanitized in-place");
			B = la(), sr = to();
		} else if (cm(e)) {
			i = up("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === 1 && ne(a) === V;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), tg(i);
		} else {
			if (!dn && !L && !z && e.indexOf("<") === -1) return ae(e);
			if (!(i = up(e))) return dn ? null : tr ? D : "";
		}
		i && un && nf(i.firstChild);
		let f = c ? e : i, p = null;
		try {
			c && (p = df(l), tg(e));
			let t = dp(f);
			for (; o = t.nextNode();) dh(o, f);
			c && ip(e, l);
		} catch (t) {
			throw c && rp(e, l), t;
		} finally {
			p && ep(p), B = u, sr = d;
		}
		if (c) {
			if (np(e, l)) throw J("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return L && tm(e), e;
		}
		if (dn) {
			if (L && tm(i), er) for (s = de.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (N.shadowroot || N.shadowrootmode) && (s = tt.call(r, s, !0)), s;
		}
		L && im(i);
		let m = z ? i.outerHTML : i.innerHTML;
		return z && M["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && q(ol, i.ownerDocument.doctype.name) && (m = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + m), ae(m);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = id, i = M, a = N, o = t.removed;
		id = null;
		try {
			return ng(e, n);
		} finally {
			id = r, r && (sn || sd(r), M = i, N = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		sd(e), sn = !0, cn = M, ln = N;
	}, t.clearConfig = function() {
		rd = null, sn = !1, cn = null, ln = null, E = re, D = "";
	}, t.isValidAttribute = function(e, t, n) {
		rd || sd({});
		let r = Q(e), i = Q(t);
		return typeof n == "string" && (lh(t, n) || !on && q(eu, n)) ? !1 : ih(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && K(j, e) && aa(j[e], t);
	}, t.removeHook = function(e, t) {
		if (K(j, e)) {
			if (t !== void 0) {
				let n = ra(j[e], t);
				return n === -1 ? void 0 : sa(j[e], n, 1)[0];
			}
			return ia(j[e]);
		}
	}, t.removeHooks = function(e) {
		K(j, e) && (j[e] = []);
	}, t.removeAllHooks = function() {
		j = cu();
	}, t;
}
var ed = du(), 
// node_modules/escape-html/index.js
td = /* @__PURE__ */ t(((e, t) => {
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
})), 
// node_modules/@nextcloud/files/node_modules/@nextcloud/l10n/dist/chunks/lib-BJLTuxEv.mjs
nd = /* @__PURE__ */ e(td(), 1);
function Q() {
	return (globalThis._nc_l10n_locale ??= typeof document < "u" && document.documentElement.dataset.locale || Intl.DateTimeFormat().resolvedOptions().locale.replaceAll(/-/g, "_"), globalThis._nc_l10n_locale).replaceAll(/_/g, "-");
}
// node_modules/@nextcloud/files/dist/utils/fileSize.mjs
var rd = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB",
	"PB"
], id = [
	"B",
	"KiB",
	"MiB",
	"GiB",
	"TiB",
	"PiB"
];
function ad(e, t = !1, n = !1, r = !1) {
	n &&= !r, typeof e == "string" && (e = Number(e));
	let i = e > 0 ? Math.floor(Math.log(e) / Math.log(r ? 1e3 : 1024)) : 0;
	i = Math.min((n ? id.length : rd.length) - 1, i);
	let a = n ? id[i] : rd[i], o = (e / (r ? 1e3 : 1024) ** i).toFixed(1);
	return t === !0 && i === 0 ? (o === "0.0" ? "0 " : "< 1 ") + (n ? id[1] : rd[1]) : (o = i < 2 ? parseFloat(o).toFixed(0) : parseFloat(o).toLocaleString(Q())) + " " + a;
}
// node_modules/@nextcloud/files/dist/utils/sorting.mjs
function od(e) {
	if (u(e)) {
		let t = Date.prototype.getTime.call(e);
		return Number.isNaN(t) ? String(e) : new Date(t).toISOString();
	}
	return String(e);
}
// node_modules/@nextcloud/files/dist/utils/fileSorting.mjs
var sd = Object.freeze({
	Name: "basename",
	Modified: "mtime",
	Size: "size"
});
function cd(e, t = {}) {
	let n = {
		sortingMode: sd.Name,
		sortingOrder: "asc",
		...t
	};
	return function(e, t, n) {
		t ??= [(e) => e], n ??= [];
		let r = t.map((e, t) => (n[t] ?? "asc") === "asc" ? 1 : -1), i = Intl.Collator([(globalThis._nc_l10n_language ??= typeof document < "u" && document.documentElement.lang || (globalThis.navigator?.language ?? "en"), globalThis._nc_l10n_language), Q()], {
			numeric: !0,
			usage: "sort"
		});
		return [...e].sort((e, n) => {
			for (let [a, o] of t.entries()) {
				let t = i.compare(od(o(e)), od(o(n)));
				if (t !== 0) return t * r[a];
			}
			return 0;
		});
	}(e, [
		...n.sortFavoritesFirst ? [(e) => e.attributes?.favorite !== 1] : [],
		...n.sortFoldersFirst ? [(e) => e.type !== "folder"] : [],
		...n.sortingMode === sd.Name ? [] : [(e) => e[n.sortingMode] ?? e.attributes[n.sortingMode]],
		(e) => function(e) {
			let t = e.displayname || e.attributes?.displayname || e.basename || "";
			return e.type === h.Folder ? t : t.lastIndexOf(".") > 0 ? t.slice(0, t.lastIndexOf(".")) : t;
		}(e),
		(e) => e.basename
	], [
		...n.sortFavoritesFirst ? ["asc"] : [],
		...n.sortFoldersFirst ? ["asc"] : [],
		...n.sortingMode === sd.Modified ? [n.sortingOrder === "asc" ? "desc" : "asc"] : [],
		...n.sortingMode !== sd.Modified && n.sortingMode !== sd.Name ? [n.sortingOrder] : [],
		n.sortingOrder,
		n.sortingOrder
	]);
}
// node_modules/@nextcloud/l10n/dist/registry.js
function ld(e) {
	return {
		translations: globalThis._oc_l10n_registry_translations?.[e] ?? {},
		pluralFunction: globalThis._oc_l10n_registry_plural_functions?.[e] ?? ((e) => e)
	};
}
// node_modules/@nextcloud/l10n/dist/translation.js
function ud(e, t, n, r) {
	let i = typeof n == "object" && n ? n : void 0, a = typeof n == "number" ? n : void 0, o = dd(r?.bundle ?? ld(e), t);
	return ef((Array.isArray(o) ? o[0] : o) || t, i, a, r);
}
function dd(e, t) {
	return Object.hasOwn(e.translations, t) ? e.translations[t] : void 0;
}
function ef(e, t, n, r) {
	let { escape: i = !0, sanitize: a = !0 } = r ?? {}, o = a ? nf : tf, s = i ? nd.default : tf;
	return o(t === void 0 && n === void 0 ? e : (n === void 0 ? e : e.replace(/%n/g, "" + n)).replace(/{([^{}]*)}/g, (e, n) => {
		if (t === void 0 || !(n in t)) return s(e);
		let r = t[n];
		return rf(r) ? s(String(r)) : typeof r == "object" && rf(r.value) ? r.escape === !1 ? String(r.value) : (0, nd.default)(String(r.value)) : s(e);
	}));
}
function tf(e) {
	return e;
}
function nf(e) {
	return e.includes("<") && ed.sanitize ? ed.sanitize(e) : e;
}
function rf(e) {
	return typeof e == "string" || typeof e == "number";
}
function af(e, t, n, r, i, a) {
	let o = "_" + t + "_::_" + n + "_", s = a?.bundle ?? ld(e), c = dd(s, o);
	if (c !== void 0 && Array.isArray(c)) {
		let e = c[s.pluralFunction(r)];
		if (e) return ef(e, i, r, a);
	}
	return ud(e, (r === 1 ? t : n).replace(/%n/g, String(r)), i, a);
}
export { se as A, g as B, ut as C, le as D, tt as E, n as F, d as I, a as L, oe as M, v as N, de as O, r as P, s as R, st as S, ot as T, h as V, cn as _, td as a, lt as b, dr as c, lr as d, cr as f, z as g, ln as h, ad as i, ae as j, et as k, ti as l, un as m, af as n, ed as o, or as p, cd as r, ei as s, ud as t, ur as u, sn as v, en as w, F as x, L as y, c as z };
