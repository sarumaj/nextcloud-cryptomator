import { i as e } from "./cryptomator_vaults-rolldown-runtime-BIlKYjNY.mjs";
import { t } from "./cryptomator_vaults-zip-DavJCZBF.mjs";
// node_modules/docx-preview/dist/docx-preview.mjs
var lr = /* @__PURE__ */ e(t(), 1), ur;
{
	let e = ur ||= {};
	e.OfficeDocument = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", e.FontTable = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", e.Image = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", e.Numbering = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", e.Styles = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", e.StylesWithEffects = "http://schemas.microsoft.com/office/2007/relationships/stylesWithEffects", e.Theme = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", e.Settings = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", e.WebSettings = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/webSettings", e.Hyperlink = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", e.Footnotes = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", e.Endnotes = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", e.Footer = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", e.Header = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", e.ExtendedProperties = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", e.CoreProperties = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", e.CustomProperties = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/custom-properties", e.Comments = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", e.CommentsExtended = "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", e.AltChunk = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/aFChunk";
}
function i(e) {
	return /^[^"'].*\s.*[^"']$/.test(e) ? `'${e}'` : e;
}
function a(e) {
	let t = e.lastIndexOf("/") + 1;
	return [t == 0 ? "" : e.substring(0, t), t == 0 ? e : e.substring(t)];
}
function o(e, t) {
	try {
		return new URL(e, "http://docx/" + t).toString().substring(12);
	} catch {
		return `${t}${e}`;
	}
}
function s(e, t) {
	return e.reduce((e, n) => (e[t(n)] = n, e), {});
}
function c(e) {
	return e && typeof e == "object" && !Array.isArray(e);
}
function l(e) {
	return typeof e == "string" || e instanceof String;
}
function u(e, ...t) {
	if (!t.length) return e;
	let n = t.shift();
	if (c(e) && c(n)) for (let t in n) c(n[t]) ? u(e[t] ?? (e[t] = {}), n[t]) : e[t] = n[t];
	return u(e, ...t);
}
function d(e) {
	return Array.isArray(e) ? e : [e];
}
var f = { wordml: "http://schemas.openxmlformats.org/wordprocessingml/2006/main" }, p = {
	Dxa: {
		mul: .05,
		unit: "pt"
	},
	Emu: {
		mul: 1 / 12700,
		unit: "pt"
	},
	FontSize: {
		mul: .5,
		unit: "pt"
	},
	Border: {
		mul: .125,
		unit: "pt",
		min: .25,
		max: 12
	},
	Point: {
		mul: 1,
		unit: "pt"
	},
	Percent: {
		mul: .02,
		unit: "%"
	}
};
function m(e, t = p.Dxa) {
	if (e == null || /.+(p[xt]|[%])$/.test(e)) return e;
	var n = parseInt(e) * t.mul;
	return t.min && t.max && (n = function(e, t, n) {
		return t > e ? t : n < e ? n : e;
	}(n, t.min, t.max)), `${n.toFixed(2)}${t.unit}`;
}
function h(e, t = !1) {
	switch (e) {
		case "1": return !0;
		case "0": return !1;
		case "on": return !0;
		case "off": return !1;
		case "true": return !0;
		case "false": return !1;
		default: return t;
	}
}
function g(e, t, n) {
	if (e.namespaceURI != f.wordml) return !1;
	switch (e.localName) {
		case "color":
			t.color = n.attr(e, "val");
			break;
		case "sz":
			t.fontSize = n.lengthAttr(e, "val", p.FontSize);
			break;
		default: return !1;
	}
	return !0;
}
function _(e, t = !1) {
	var n;
	t && (e = e.replace(/<[?].*[?]>/, "")), e = (n = e).charCodeAt(0) === 65279 ? n.substring(1) : n;
	let r = new DOMParser().parseFromString(e, "application/xml"), i = function(e) {
		return e.getElementsByTagName("parsererror")[0]?.textContent;
	}(r);
	if (i) throw Error(i);
	return r;
}
var v = class {
	elements(e, t = null) {
		let n = [];
		for (let r = 0, i = e.childNodes.length; r < i; r++) {
			let i = e.childNodes.item(r);
			i.nodeType == Node.ELEMENT_NODE && (t == null || i.localName == t) && n.push(i);
		}
		return n;
	}
	element(e, t) {
		for (let n = 0, r = e.childNodes.length; n < r; n++) {
			let r = e.childNodes.item(n);
			if (r.nodeType == 1 && r.localName == t) return r;
		}
		return null;
	}
	elementAttr(e, t, n) {
		var r = this.element(e, t);
		return r ? this.attr(r, n) : void 0;
	}
	attrs(e) {
		return Array.from(e.attributes);
	}
	attr(e, t) {
		for (let n = 0, r = e.attributes.length; n < r; n++) {
			let r = e.attributes.item(n);
			if (r.localName == t) return r.value;
		}
		return null;
	}
	intAttr(e, t, n = null) {
		var r = this.attr(e, t);
		return r ? parseInt(r) : n;
	}
	hexAttr(e, t, n = null) {
		var r = this.attr(e, t);
		return r ? parseInt(r, 16) : n;
	}
	floatAttr(e, t, n = null) {
		var r = this.attr(e, t);
		return r ? parseFloat(r) : n;
	}
	boolAttr(e, t, n = null) {
		return h(this.attr(e, t), n);
	}
	lengthAttr(e, t, n = p.Dxa) {
		return m(this.attr(e, t), n);
	}
}, y = new v(), b = class {
	constructor(e, t) {
		this._package = e, this.path = t;
	}
	async load() {
		this.rels = await this._package.loadRelationships(this.path);
		let e = await this._package.load(this.path), t = this._package.parseXmlDocument(e);
		this._package.options.keepOrigin && (this._xmlDocument = t), this.parseXml(t.firstElementChild);
	}
	save() {
		this._package.update(this.path, function(e) {
			return new XMLSerializer().serializeToString(e);
		}(this._xmlDocument));
	}
	parseXml(e) {}
}, x = {
	embedRegular: "regular",
	embedBold: "bold",
	embedItalic: "italic",
	embedBoldItalic: "boldItalic"
};
function S(e, t) {
	return {
		id: t.attr(e, "id"),
		key: t.attr(e, "fontKey"),
		type: x[e.localName]
	};
}
var C = class extends b {
	parseXml(e) {
		this.fonts = function(e, t) {
			return t.elements(e).map((e) => function(e, t) {
				let n = {
					name: t.attr(e, "name"),
					embedFontRefs: []
				};
				for (let r of t.elements(e)) switch (r.localName) {
					case "family":
						n.family = t.attr(r, "val");
						break;
					case "altName":
						n.altName = t.attr(r, "val");
						break;
					case "embedRegular":
					case "embedBold":
					case "embedItalic":
					case "embedBoldItalic": n.embedFontRefs.push(S(r, t));
				}
				return n;
			}(e, t));
		}(e, this._package.xmlParser);
	}
}, w = class e {
	constructor(e, t) {
		this._zip = e, this.options = t, this.xmlParser = new v();
	}
	get(e) {
		let t = e.startsWith("/") ? e.substr(1) : e;
		return this._zip.files[t] ?? this._zip.files[t.replace(/\//g, "\\")];
	}
	update(e, t) {
		this._zip.file(e, t);
	}
	static async load(t, n) {
		let r = await lr.default.loadAsync(t);
		return new e(r, n);
	}
	save(e = "blob") {
		return this._zip.generateAsync({ type: e });
	}
	load(e, t = "string") {
		return this.get(e)?.async(t) ?? Promise.resolve(null);
	}
	async loadRelationships(e = null) {
		let t = "_rels/.rels";
		if (e != null) {
			let [n, r] = a(e);
			t = `${n}_rels/${r}.rels`;
		}
		let n = await this.load(t);
		return n ? function(e, t) {
			return t.elements(e).map((e) => ({
				id: t.attr(e, "Id"),
				type: t.attr(e, "Type"),
				target: t.attr(e, "Target"),
				targetMode: t.attr(e, "TargetMode")
			}));
		}(this.parseXmlDocument(n).firstElementChild, this.xmlParser) : null;
	}
	async loadContentTypes() {
		let e = await this.load("[Content_Types].xml");
		return e ? function(e, t) {
			return t.elements(e).map((e) => ({
				extension: t.attr(e, "Extension"),
				partName: t.attr(e, "PartName"),
				contentType: t.attr(e, "ContentType")
			}));
		}(this.parseXmlDocument(e).firstElementChild, this.xmlParser) : [];
	}
	parseXmlDocument(e) {
		return _(e, this.options.trimXmlDeclaration);
	}
}, T = class extends b {
	constructor(e, t, n) {
		super(e, t), this._documentParser = n;
	}
	parseXml(e) {
		this.body = this._documentParser.parseDocumentFile(e);
	}
};
function E(e, t) {
	return {
		type: t.attr(e, "val"),
		color: t.attr(e, "color"),
		size: t.lengthAttr(e, "sz", p.Border),
		offset: t.lengthAttr(e, "space", p.Point),
		frame: t.boolAttr(e, "frame"),
		shadow: t.boolAttr(e, "shadow")
	};
}
function D(e, t) {
	var n = {};
	for (let r of t.elements(e)) switch (r.localName) {
		case "left":
			n.left = E(r, t);
			break;
		case "top":
			n.top = E(r, t);
			break;
		case "right":
			n.right = E(r, t);
			break;
		case "bottom": n.bottom = E(r, t);
	}
	return n;
}
var O;
{
	let e = O ||= {};
	e.Continuous = "continuous", e.NextPage = "nextPage", e.NextColumn = "nextColumn", e.EvenPage = "evenPage", e.OddPage = "oddPage";
}
function k(e, t = y) {
	var n = {};
	for (let r of t.elements(e)) switch (r.localName) {
		case "pgSz":
			n.pageSize = {
				width: t.lengthAttr(r, "w"),
				height: t.lengthAttr(r, "h"),
				orientation: t.attr(r, "orient")
			};
			break;
		case "type":
			n.type = t.attr(r, "val");
			break;
		case "pgMar":
			n.pageMargins = {
				left: t.lengthAttr(r, "left"),
				right: t.lengthAttr(r, "right"),
				top: t.lengthAttr(r, "top"),
				bottom: t.lengthAttr(r, "bottom"),
				header: t.lengthAttr(r, "header"),
				footer: t.lengthAttr(r, "footer"),
				gutter: t.lengthAttr(r, "gutter")
			};
			break;
		case "cols":
			n.columns = A(r, t);
			break;
		case "headerReference":
			(n.headerRefs ??= []).push(M(r, t));
			break;
		case "footerReference":
			(n.footerRefs ??= []).push(M(r, t));
			break;
		case "titlePg":
			n.titlePage = t.boolAttr(r, "val", !0);
			break;
		case "pgBorders":
			n.pageBorders = D(r, t);
			break;
		case "pgNumType": n.pageNumber = j(r, t);
	}
	return n;
}
function A(e, t) {
	return {
		numberOfColumns: t.intAttr(e, "num"),
		space: t.lengthAttr(e, "space"),
		separator: t.boolAttr(e, "sep"),
		equalWidth: t.boolAttr(e, "equalWidth", !0),
		columns: t.elements(e, "col").map((e) => ({
			width: t.lengthAttr(e, "w"),
			space: t.lengthAttr(e, "space")
		}))
	};
}
function j(e, t) {
	return {
		chapSep: t.attr(e, "chapSep"),
		chapStyle: t.attr(e, "chapStyle"),
		format: t.attr(e, "fmt"),
		start: t.intAttr(e, "start")
	};
}
function M(e, t) {
	return {
		id: t.attr(e, "id"),
		type: t.attr(e, "type")
	};
}
function N(e, t) {
	return {
		before: t.lengthAttr(e, "before"),
		after: t.lengthAttr(e, "after"),
		line: t.intAttr(e, "line"),
		lineRule: t.attr(e, "lineRule")
	};
}
function P(e, t) {
	let n = {};
	for (let r of t.elements(e)) ee(r, n, t);
	return n;
}
function ee(e, t, n) {
	return !!g(e, t, n);
}
function F(e, t) {
	let n = {};
	for (let r of t.elements(e)) te(r, n, t);
	return n;
}
function te(e, t, n) {
	if (e.namespaceURI != f.wordml) return !1;
	if (g(e, t, n)) return !0;
	switch (e.localName) {
		case "tabs":
			t.tabs = ne(e, n);
			break;
		case "sectPr":
			t.sectionProps = k(e, n);
			break;
		case "numPr":
			t.numbering = I(e, n);
			break;
		case "spacing": return t.lineSpacing = N(e, n), !1;
		case "textAlignment": return t.textAlignment = n.attr(e, "val"), !1;
		case "keepLines":
			t.keepLines = n.boolAttr(e, "val", !0);
			break;
		case "keepNext":
			t.keepNext = n.boolAttr(e, "val", !0);
			break;
		case "pageBreakBefore":
			t.pageBreakBefore = n.boolAttr(e, "val", !0);
			break;
		case "outlineLvl":
			t.outlineLevel = n.intAttr(e, "val");
			break;
		case "pStyle":
			t.styleName = n.attr(e, "val");
			break;
		case "rPr":
			t.runProps = P(e, n);
			break;
		default: return !1;
	}
	return !0;
}
function ne(e, t) {
	return t.elements(e, "tab").map((e) => ({
		position: t.lengthAttr(e, "pos"),
		leader: t.attr(e, "leader"),
		style: t.attr(e, "val")
	}));
}
function I(e, t) {
	var n = {};
	for (let r of t.elements(e)) switch (r.localName) {
		case "numId":
			n.id = t.attr(r, "val");
			break;
		case "ilvl": n.level = t.intAttr(r, "val");
	}
	return n;
}
function L(e, t) {
	let n = {
		id: t.attr(e, "numId"),
		overrides: []
	};
	for (let r of t.elements(e)) switch (r.localName) {
		case "abstractNumId":
			n.abstractId = t.attr(r, "val");
			break;
		case "lvlOverride": n.overrides.push(ie(r, t));
	}
	return n;
}
function re(e, t) {
	let n = {
		id: t.attr(e, "abstractNumId"),
		levels: []
	};
	for (let r of t.elements(e)) switch (r.localName) {
		case "name":
			n.name = t.attr(r, "val");
			break;
		case "multiLevelType":
			n.multiLevelType = t.attr(r, "val");
			break;
		case "numStyleLink":
			n.numberingStyleLink = t.attr(r, "val");
			break;
		case "styleLink":
			n.styleLink = t.attr(r, "val");
			break;
		case "lvl": n.levels.push(R(r, t));
	}
	return n;
}
function R(e, t) {
	let n = { level: t.intAttr(e, "ilvl") };
	for (let r of t.elements(e)) switch (r.localName) {
		case "start":
			n.start = t.attr(r, "val");
			break;
		case "lvlRestart":
			n.restart = t.intAttr(r, "val");
			break;
		case "numFmt":
			n.format = t.attr(r, "val");
			break;
		case "lvlText":
			n.text = t.attr(r, "val");
			break;
		case "lvlJc":
			n.justification = t.attr(r, "val");
			break;
		case "lvlPicBulletId":
			n.bulletPictureId = t.attr(r, "val");
			break;
		case "pStyle":
			n.paragraphStyle = t.attr(r, "val");
			break;
		case "pPr":
			n.paragraphProps = F(r, t);
			break;
		case "rPr": n.runProps = P(r, t);
	}
	return n;
}
function ie(e, t) {
	let n = { level: t.intAttr(e, "ilvl") };
	for (let r of t.elements(e)) switch (r.localName) {
		case "startOverride":
			n.start = t.intAttr(r, "val");
			break;
		case "lvl": n.numberingLevel = R(r, t);
	}
	return n;
}
function ae(e, t) {
	var n = t.element(e, "pict"), r = n && t.element(n, "shape"), i = r && t.element(r, "imagedata");
	return i ? {
		id: t.attr(e, "numPicBulletId"),
		referenceId: t.attr(i, "id"),
		style: t.attr(r, "style")
	} : null;
}
var z = class extends b {
	constructor(e, t, n) {
		super(e, t), this._documentParser = n;
	}
	parseXml(e) {
		Object.assign(this, function(e, t) {
			let n = {
				numberings: [],
				abstractNumberings: [],
				bulletPictures: []
			};
			for (let r of t.elements(e)) switch (r.localName) {
				case "num":
					n.numberings.push(L(r, t));
					break;
				case "abstractNum":
					n.abstractNumberings.push(re(r, t));
					break;
				case "numPicBullet": n.bulletPictures.push(ae(r, t));
			}
			return n;
		}(e, this._package.xmlParser)), this.domNumberings = this._documentParser.parseNumberingFile(e);
	}
}, oe = class extends b {
	constructor(e, t, n) {
		super(e, t), this._documentParser = n;
	}
	parseXml(e) {
		this.styles = this._documentParser.parseStylesFile(e);
	}
}, B;
{
	let e = B ||= {};
	e.Document = "document", e.Paragraph = "paragraph", e.Run = "run", e.Break = "break", e.NoBreakHyphen = "noBreakHyphen", e.Table = "table", e.Row = "row", e.Cell = "cell", e.Hyperlink = "hyperlink", e.SmartTag = "smartTag", e.Drawing = "drawing", e.Image = "image", e.Text = "text", e.Tab = "tab", e.Symbol = "symbol", e.BookmarkStart = "bookmarkStart", e.BookmarkEnd = "bookmarkEnd", e.Footer = "footer", e.Header = "header", e.FootnoteReference = "footnoteReference", e.EndnoteReference = "endnoteReference", e.Footnote = "footnote", e.Endnote = "endnote", e.SimpleField = "simpleField", e.ComplexField = "complexField", e.Instruction = "instruction", e.VmlPicture = "vmlPicture", e.MmlMath = "mmlMath", e.MmlMathParagraph = "mmlMathParagraph", e.MmlFraction = "mmlFraction", e.MmlFunction = "mmlFunction", e.MmlFunctionName = "mmlFunctionName", e.MmlNumerator = "mmlNumerator", e.MmlDenominator = "mmlDenominator", e.MmlRadical = "mmlRadical", e.MmlBase = "mmlBase", e.MmlDegree = "mmlDegree", e.MmlSuperscript = "mmlSuperscript", e.MmlSubscript = "mmlSubscript", e.MmlPreSubSuper = "mmlPreSubSuper", e.MmlSubArgument = "mmlSubArgument", e.MmlSuperArgument = "mmlSuperArgument", e.MmlNary = "mmlNary", e.MmlDelimiter = "mmlDelimiter", e.MmlRun = "mmlRun", e.MmlEquationArray = "mmlEquationArray", e.MmlLimit = "mmlLimit", e.MmlLimitLower = "mmlLimitLower", e.MmlMatrix = "mmlMatrix", e.MmlMatrixRow = "mmlMatrixRow", e.MmlBox = "mmlBox", e.MmlBar = "mmlBar", e.MmlGroupChar = "mmlGroupChar", e.VmlElement = "vmlElement", e.Inserted = "inserted", e.Deleted = "deleted", e.DeletedText = "deletedText", e.Comment = "comment", e.CommentReference = "commentReference", e.CommentRangeStart = "commentRangeStart", e.CommentRangeEnd = "commentRangeEnd", e.AltChunk = "altChunk";
}
var se = class {
	constructor() {
		this.children = [], this.cssStyle = {};
	}
}, V = class extends se {
	constructor() {
		super(...arguments), this.type = B.Header;
	}
}, ce = class extends se {
	constructor() {
		super(...arguments), this.type = B.Footer;
	}
}, le = class extends b {
	constructor(e, t, n) {
		super(e, t), this._documentParser = n;
	}
	parseXml(e) {
		this.rootElement = this.createRootElement(), this.rootElement.children = this._documentParser.parseBodyElements(e);
	}
}, ue = class extends le {
	createRootElement() {
		return new V();
	}
}, de = class extends le {
	createRootElement() {
		return new ce();
	}
};
function fe(e) {
	if (e !== void 0) return parseInt(e);
}
var pe = class extends b {
	parseXml(e) {
		this.props = function(e, t) {
			let n = {};
			for (let r of t.elements(e)) switch (r.localName) {
				case "Template":
					n.template = r.textContent;
					break;
				case "Pages":
					n.pages = fe(r.textContent);
					break;
				case "Words":
					n.words = fe(r.textContent);
					break;
				case "Characters":
					n.characters = fe(r.textContent);
					break;
				case "Application":
					n.application = r.textContent;
					break;
				case "Lines":
					n.lines = fe(r.textContent);
					break;
				case "Paragraphs":
					n.paragraphs = fe(r.textContent);
					break;
				case "Company":
					n.company = r.textContent;
					break;
				case "AppVersion": n.appVersion = r.textContent;
			}
			return n;
		}(e, this._package.xmlParser);
	}
}, me = class extends b {
	parseXml(e) {
		this.props = function(e, t) {
			let n = {};
			for (let r of t.elements(e)) switch (r.localName) {
				case "title":
					n.title = r.textContent;
					break;
				case "description":
					n.description = r.textContent;
					break;
				case "subject":
					n.subject = r.textContent;
					break;
				case "creator":
					n.creator = r.textContent;
					break;
				case "keywords":
					n.keywords = r.textContent;
					break;
				case "language":
					n.language = r.textContent;
					break;
				case "lastModifiedBy":
					n.lastModifiedBy = r.textContent;
					break;
				case "revision": r.textContent && (n.revision = parseInt(r.textContent));
			}
			return n;
		}(e, this._package.xmlParser);
	}
}, he = class {};
function ge(e, t) {
	var n = {
		name: t.attr(e, "name"),
		colors: {}
	};
	for (let a of t.elements(e)) {
		var r = t.element(a, "srgbClr"), i = t.element(a, "sysClr");
		r ? n.colors[a.localName] = t.attr(r, "val") : i && (n.colors[a.localName] = t.attr(i, "lastClr"));
	}
	return n;
}
function _e(e, t) {
	var n = { name: t.attr(e, "name") };
	for (let r of t.elements(e)) switch (r.localName) {
		case "majorFont":
			n.majorFont = et(r, t);
			break;
		case "minorFont": n.minorFont = et(r, t);
	}
	return n;
}
function et(e, t) {
	return {
		latinTypeface: t.elementAttr(e, "latin", "typeface"),
		eaTypeface: t.elementAttr(e, "ea", "typeface"),
		csTypeface: t.elementAttr(e, "cs", "typeface")
	};
}
var tt = class extends b {
	constructor(e, t) {
		super(e, t);
	}
	parseXml(e) {
		this.theme = function(e, t) {
			var n = new he(), r = t.element(e, "themeElements");
			for (let e of t.elements(r)) switch (e.localName) {
				case "clrScheme":
					n.colorScheme = ge(e, t);
					break;
				case "fontScheme": n.fontScheme = _e(e, t);
			}
			return n;
		}(e, this._package.xmlParser);
	}
}, nt = class {}, rt = class extends nt {
	constructor() {
		super(...arguments), this.type = B.Footnote;
	}
}, it = class extends nt {
	constructor() {
		super(...arguments), this.type = B.Endnote;
	}
}, at = class extends b {
	constructor(e, t, n) {
		super(e, t), this._documentParser = n;
	}
}, ot = class extends at {
	constructor(e, t, n) {
		super(e, t, n);
	}
	parseXml(e) {
		this.notes = this._documentParser.parseNotes(e, "footnote", rt);
	}
}, st = class extends at {
	constructor(e, t, n) {
		super(e, t, n);
	}
	parseXml(e) {
		this.notes = this._documentParser.parseNotes(e, "endnote", it);
	}
};
function ct(e, t) {
	var n = { defaultNoteIds: [] };
	for (let r of t.elements(e)) switch (r.localName) {
		case "numFmt":
			n.nummeringFormat = t.attr(r, "val");
			break;
		case "footnote":
		case "endnote": n.defaultNoteIds.push(t.attr(r, "id"));
	}
	return n;
}
var lt = class extends b {
	constructor(e, t) {
		super(e, t);
	}
	parseXml(e) {
		this.settings = function(e, t) {
			var n = {};
			for (let r of t.elements(e)) switch (r.localName) {
				case "defaultTabStop":
					n.defaultTabStop = t.lengthAttr(r, "val");
					break;
				case "footnotePr":
					n.footnoteProps = ct(r, t);
					break;
				case "endnotePr":
					n.endnoteProps = ct(r, t);
					break;
				case "autoHyphenation":
					n.autoHyphenation = t.boolAttr(r, "val");
					break;
				case "evenAndOddHeaders": n.evenAndOddHeaders = t.boolAttr(r, "val", !0);
			}
			return n;
		}(e, this._package.xmlParser);
	}
}, ut = class extends b {
	parseXml(e) {
		this.props = function(e, t) {
			return t.elements(e, "property").map((e) => {
				let n = e.firstChild;
				return {
					formatId: t.attr(e, "fmtid"),
					name: t.attr(e, "name"),
					type: n.nodeName,
					value: n.textContent
				};
			});
		}(e, this._package.xmlParser);
	}
}, dt = class extends b {
	constructor(e, t, n) {
		super(e, t), this._documentParser = n;
	}
	parseXml(e) {
		this.comments = this._documentParser.parseComments(e), this.commentMap = s(this.comments, (e) => e.id);
	}
}, ft = class extends b {
	constructor(e, t) {
		super(e, t), this.comments = [];
	}
	parseXml(e) {
		let t = this._package.xmlParser;
		for (let n of t.elements(e, "commentEx")) this.comments.push({
			paraId: t.attr(n, "paraId"),
			paraIdParent: t.attr(n, "paraIdParent"),
			done: t.boolAttr(n, "done")
		});
		this.commentMap = s(this.comments, (e) => e.paraId);
	}
}, pt = [
	{
		type: ur.OfficeDocument,
		target: "word/document.xml"
	},
	{
		type: ur.ExtendedProperties,
		target: "docProps/app.xml"
	},
	{
		type: ur.CoreProperties,
		target: "docProps/core.xml"
	},
	{
		type: ur.CustomProperties,
		target: "docProps/custom.xml"
	}
], mt = class e {
	constructor() {
		this.parts = [], this.partsMap = {}, this.contentTypes = [];
	}
	static async load(t, n, r) {
		var i = new e();
		return i._options = r, i._parser = n, i._package = await w.load(t, r), i.rels = await i._package.loadRelationships(), i.contentTypes = await i._package.loadContentTypes(), await Promise.all(pt.map((e) => {
			let t = i.rels.find((t) => t.type === e.type) ?? e;
			return i.loadRelationshipPart(t.target, t.type);
		})), i;
	}
	save(e = "blob") {
		return this._package.save(e);
	}
	async loadRelationshipPart(e, t) {
		if (this.partsMap[e]) return this.partsMap[e];
		if (!this._package.get(e)) return null;
		let n = null;
		switch (t) {
			case ur.OfficeDocument:
				this.documentPart = n = new T(this._package, e, this._parser);
				break;
			case ur.FontTable:
				this.fontTablePart = n = new C(this._package, e);
				break;
			case ur.Numbering:
				this.numberingPart = n = new z(this._package, e, this._parser);
				break;
			case ur.Styles:
				this.stylesPart = n = new oe(this._package, e, this._parser);
				break;
			case ur.Theme:
				this.themePart = n = new tt(this._package, e);
				break;
			case ur.Footnotes:
				this.footnotesPart = n = new ot(this._package, e, this._parser);
				break;
			case ur.Endnotes:
				this.endnotesPart = n = new st(this._package, e, this._parser);
				break;
			case ur.Footer:
				n = new de(this._package, e, this._parser);
				break;
			case ur.Header:
				n = new ue(this._package, e, this._parser);
				break;
			case ur.CoreProperties:
				this.corePropsPart = n = new me(this._package, e);
				break;
			case ur.ExtendedProperties:
				this.extendedPropsPart = n = new pe(this._package, e);
				break;
			case ur.CustomProperties:
				n = new ut(this._package, e);
				break;
			case ur.Settings:
				this.settingsPart = n = new lt(this._package, e);
				break;
			case ur.Comments:
				this.commentsPart = n = new dt(this._package, e, this._parser);
				break;
			case ur.CommentsExtended: this.commentsExtendedPart = n = new ft(this._package, e);
		}
		if (n == null) return Promise.resolve(null);
		if (this.partsMap[e] = n, this.parts.push(n), await n.load(), n.rels?.length > 0) {
			let [e] = a(n.path);
			await Promise.all(n.rels.map((t) => this.loadRelationshipPart(o(t.target, e), t.type)));
		}
		return n;
	}
	async loadDocumentImage(e, t) {
		let n = this.getPathById(t ?? this.documentPart, e);
		return n ? this.blobToURL(await this._package.load(n, "blob"), n) : null;
	}
	async loadNumberingImage(e) {
		let t = this.getPathById(this.numberingPart, e);
		return t ? this.blobToURL(await this._package.load(t, "blob"), t) : null;
	}
	async loadFont(e, t) {
		let n = this.getPathById(this.fontTablePart, e);
		if (!n) return null;
		let r = await this._package.load(n, "uint8array");
		return r && this.blobToURL(new Blob([function(e, t) {
			let n = t.replace(/{|}|-/g, ""), r = Array(16);
			for (let e = 0; e < 16; e++) r[16 - e - 1] = parseInt(n.substring(e * 2, e * 2 + 2), 16);
			for (let t = 0; t < 32; t++) e[t] = e[t] ^ r[t % 16];
			return e;
		}(r, t)]), n);
	}
	async loadAltChunk(e, t) {
		let n = this.getPathById(t ?? this.documentPart, e);
		return n ? this._package.load(n, "string") : Promise.resolve(null);
	}
	blobToURL(e, t) {
		if (!e) return null;
		if (t) {
			let n = this.contentTypes.find((e) => e.partName === t || e.extension && t.endsWith(`.${e.extension}`));
			e = n ? new Blob([e], { type: n.contentType }) : e;
		}
		return this._options.useBase64URL ? function(e) {
			return new Promise((t, n) => {
				let r = new FileReader();
				r.onloadend = () => t(r.result), r.onerror = () => n(), r.readAsDataURL(e);
			});
		}(e) : URL.createObjectURL(e);
	}
	findPartByRelId(e, t = null) {
		var n = (t.rels ?? this.rels).find((t) => t.id == e);
		let r = t ? a(t.path)[0] : "";
		return n ? this.partsMap[o(n.target, r)] : null;
	}
	getPathById(e, t) {
		let n = e.rels.find((e) => e.id == t), [r] = a(e.path);
		return n ? o(n.target, r) : null;
	}
};
function ht(e, t) {
	return {
		type: B.BookmarkStart,
		id: t.attr(e, "id"),
		name: t.attr(e, "name"),
		colFirst: t.intAttr(e, "colFirst"),
		colLast: t.intAttr(e, "colLast")
	};
}
function gt(e, t) {
	return {
		type: B.BookmarkEnd,
		id: t.attr(e, "id")
	};
}
var _t = class extends se {
	constructor() {
		super(...arguments), this.type = B.VmlElement, this.attrs = {};
	}
};
function en(e, t) {
	var n = new _t();
	switch (e.localName) {
		case "rect":
			n.tagName = "rect", Object.assign(n.attrs, {
				width: "100%",
				height: "100%"
			});
			break;
		case "oval":
			n.tagName = "ellipse", Object.assign(n.attrs, {
				cx: "50%",
				cy: "50%",
				rx: "50%",
				ry: "50%"
			});
			break;
		case "line":
			n.tagName = "line";
			break;
		case "shape":
			n.tagName = "g";
			break;
		case "textbox":
			n.tagName = "foreignObject", Object.assign(n.attrs, {
				width: "100%",
				height: "100%"
			});
			break;
		default: return null;
	}
	for (let t of y.attrs(e)) switch (t.localName) {
		case "style":
			n.cssStyleText = t.value;
			break;
		case "fillcolor":
			n.attrs.fill = t.value;
			break;
		case "from":
			let [e, r] = rn(t.value);
			Object.assign(n.attrs, {
				x1: e,
				y1: r
			});
			break;
		case "to":
			let [i, a] = rn(t.value);
			Object.assign(n.attrs, {
				x2: i,
				y2: a
			});
	}
	for (let r of y.elements(e)) switch (r.localName) {
		case "stroke":
			Object.assign(n.attrs, tn(r));
			break;
		case "fill":
			Object.assign(n.attrs, nn());
			break;
		case "imagedata":
			n.tagName = "image", Object.assign(n.attrs, {
				width: "100%",
				height: "100%"
			}), n.imageHref = {
				id: y.attr(r, "id"),
				title: y.attr(r, "title")
			};
			break;
		case "txbxContent":
			n.children.push(...t.parseBodyElements(r));
			break;
		default:
			let e = en(r, t);
			e && n.children.push(e);
	}
	return n;
}
function tn(e) {
	return {
		stroke: y.attr(e, "color"),
		"stroke-width": y.lengthAttr(e, "weight", p.Emu) ?? "1px"
	};
}
function nn(e) {
	return {};
}
function rn(e) {
	return e.split(",");
}
var an = class extends se {
	constructor() {
		super(...arguments), this.type = B.Comment;
	}
}, on = class extends se {
	constructor(e) {
		super(), this.id = e, this.type = B.CommentReference;
	}
}, sn = class extends se {
	constructor(e) {
		super(), this.id = e, this.type = B.CommentRangeStart;
	}
}, cn = class extends se {
	constructor(e) {
		super(), this.id = e, this.type = B.CommentRangeEnd;
	}
}, ln = {
	shd: "inherit",
	color: "black",
	borderColor: "black",
	highlight: "transparent"
}, un = [], dn = {
	oMath: B.MmlMath,
	oMathPara: B.MmlMathParagraph,
	f: B.MmlFraction,
	func: B.MmlFunction,
	fName: B.MmlFunctionName,
	num: B.MmlNumerator,
	den: B.MmlDenominator,
	rad: B.MmlRadical,
	deg: B.MmlDegree,
	e: B.MmlBase,
	sSup: B.MmlSuperscript,
	sSub: B.MmlSubscript,
	sPre: B.MmlPreSubSuper,
	sup: B.MmlSuperArgument,
	sub: B.MmlSubArgument,
	d: B.MmlDelimiter,
	nary: B.MmlNary,
	eqArr: B.MmlEquationArray,
	lim: B.MmlLimit,
	limLow: B.MmlLimitLower,
	m: B.MmlMatrix,
	mr: B.MmlMatrixRow,
	box: B.MmlBox,
	bar: B.MmlBar,
	groupChr: B.MmlGroupChar
}, fn = class {
	constructor(e) {
		this.options = {
			ignoreWidth: !1,
			debug: !1,
			...e
		};
	}
	parseNotes(e, t, n) {
		var r = [];
		for (let i of y.elements(e, t)) {
			let e = new n();
			e.id = y.attr(i, "id"), e.noteType = y.attr(i, "type"), e.children = this.parseBodyElements(i), r.push(e);
		}
		return r;
	}
	parseComments(e) {
		var t = [];
		for (let n of y.elements(e, "comment")) {
			let e = new an();
			e.id = y.attr(n, "id"), e.author = y.attr(n, "author"), e.initials = y.attr(n, "initials"), e.date = y.attr(n, "date"), e.children = this.parseBodyElements(n), t.push(e);
		}
		return t;
	}
	parseDocumentFile(e) {
		var t = y.element(e, "body"), n = y.element(e, "background"), r = y.element(t, "sectPr");
		return {
			type: B.Document,
			children: this.parseBodyElements(t),
			props: r ? k(r, y) : {},
			cssStyle: n ? this.parseBackground(n) : {}
		};
	}
	parseBackground(e) {
		var t = {}, n = mn.colorAttr(e, "color");
		return n && (t["background-color"] = n), t;
	}
	parseBodyElements(e) {
		var t = [];
		for (let n of y.elements(e)) switch (n.localName) {
			case "p":
				t.push(this.parseParagraph(n));
				break;
			case "altChunk":
				t.push(this.parseAltChunk(n));
				break;
			case "tbl":
				t.push(this.parseTable(n));
				break;
			case "sdt": t.push(...this.parseSdt(n, (e) => this.parseBodyElements(e)));
		}
		return t;
	}
	parseStylesFile(e) {
		var t = [];
		for (let n of y.elements(e)) switch (n.localName) {
			case "style":
				t.push(this.parseStyle(n));
				break;
			case "docDefaults": t.push(this.parseDefaultStyles(n));
		}
		return t;
	}
	parseDefaultStyles(e) {
		var t = {
			id: null,
			name: null,
			target: null,
			basedOn: null,
			styles: []
		};
		for (let i of y.elements(e)) switch (i.localName) {
			case "rPrDefault":
				var n = y.element(i, "rPr");
				n && t.styles.push({
					target: "span",
					values: this.parseDefaultProperties(n, {})
				});
				break;
			case "pPrDefault":
				var r = y.element(i, "pPr");
				r && t.styles.push({
					target: "p",
					values: this.parseDefaultProperties(r, {})
				});
		}
		return t;
	}
	parseStyle(e) {
		var t = {
			id: y.attr(e, "styleId"),
			isDefault: y.boolAttr(e, "default"),
			name: null,
			target: null,
			basedOn: null,
			styles: [],
			linked: null
		};
		switch (y.attr(e, "type")) {
			case "paragraph":
				t.target = "p";
				break;
			case "table":
				t.target = "table";
				break;
			case "character": t.target = "span";
		}
		for (let n of y.elements(e)) switch (n.localName) {
			case "basedOn":
				t.basedOn = y.attr(n, "val");
				break;
			case "name":
				t.name = y.attr(n, "val");
				break;
			case "link":
				t.linked = y.attr(n, "val");
				break;
			case "next":
				t.next = y.attr(n, "val");
				break;
			case "aliases":
				t.aliases = y.attr(n, "val").split(",");
				break;
			case "pPr":
				t.styles.push({
					target: "p",
					values: this.parseDefaultProperties(n, {})
				}), t.paragraphProps = F(n, y);
				break;
			case "rPr":
				t.styles.push({
					target: "span",
					values: this.parseDefaultProperties(n, {})
				}), t.runProps = P(n, y);
				break;
			case "tblPr":
			case "tcPr":
				t.styles.push({
					target: "td",
					values: this.parseDefaultProperties(n, {})
				});
				break;
			case "tblStylePr":
				for (let e of this.parseTableStyle(n)) t.styles.push(e);
				break;
			case "rsid":
			case "qFormat":
			case "hidden":
			case "semiHidden":
			case "unhideWhenUsed":
			case "autoRedefine":
			case "uiPriority": break;
			default: this.options.debug && console.warn(`DOCX: Unknown style element: ${n.localName}`);
		}
		return t;
	}
	parseTableStyle(e) {
		var t = [], n = y.attr(e, "type"), r = "", i = "";
		switch (n) {
			case "firstRow":
				i = ".first-row", r = "tr.first-row td";
				break;
			case "lastRow":
				i = ".last-row", r = "tr.last-row td";
				break;
			case "firstCol":
				i = ".first-col", r = "td.first-col";
				break;
			case "lastCol":
				i = ".last-col", r = "td.last-col";
				break;
			case "band1Vert":
				i = ":not(.no-vband)", r = "td.odd-col";
				break;
			case "band2Vert":
				i = ":not(.no-vband)", r = "td.even-col";
				break;
			case "band1Horz":
				i = ":not(.no-hband)", r = "tr.odd-row";
				break;
			case "band2Horz":
				i = ":not(.no-hband)", r = "tr.even-row";
				break;
			default: return [];
		}
		for (let n of y.elements(e)) switch (n.localName) {
			case "pPr":
				t.push({
					target: `${r} p`,
					mod: i,
					values: this.parseDefaultProperties(n, {})
				});
				break;
			case "rPr":
				t.push({
					target: `${r} span`,
					mod: i,
					values: this.parseDefaultProperties(n, {})
				});
				break;
			case "tblPr":
			case "tcPr": t.push({
				target: r,
				mod: i,
				values: this.parseDefaultProperties(n, {})
			});
		}
		return t;
	}
	parseNumberingFile(e) {
		let t = [], n = [], r = [];
		for (let i of y.elements(e)) switch (i.localName) {
			case "abstractNum":
				t.push(...this.parseAbstractNumbering(i, r));
				break;
			case "numPicBullet":
				r.push(this.parseNumberingPicBullet(i));
				break;
			case "num": n.push({
				numId: y.attr(i, "numId"),
				abstractNumId: y.elementAttr(i, "abstractNumId", "val")
			});
		}
		return n.flatMap((e) => t.filter((t) => e.abstractNumId == t.id).map((t) => ({
			...t,
			id: e.numId
		})));
	}
	parseNumberingPicBullet(e) {
		var t = y.element(e, "pict"), n = t && y.element(t, "shape"), r = n && y.element(n, "imagedata");
		return r ? {
			id: y.intAttr(e, "numPicBulletId"),
			src: y.attr(r, "id"),
			style: y.attr(n, "style")
		} : null;
	}
	parseAbstractNumbering(e, t) {
		var n = [], r = y.attr(e, "abstractNumId");
		for (let i of y.elements(e)) switch (i.localName) {
			case "lvl": n.push(this.parseNumberingLevel(r, i, t));
		}
		return n;
	}
	parseNumberingLevel(e, t, n) {
		var r = {
			id: e,
			level: y.intAttr(t, "ilvl"),
			start: 1,
			pStyleName: void 0,
			pStyle: {},
			rStyle: {},
			suff: "tab"
		};
		for (let e of y.elements(t)) switch (e.localName) {
			case "start":
				r.start = y.intAttr(e, "val");
				break;
			case "pPr":
				this.parseDefaultProperties(e, r.pStyle);
				break;
			case "rPr":
				this.parseDefaultProperties(e, r.rStyle);
				break;
			case "lvlPicBulletId":
				var i = y.intAttr(e, "val");
				r.bullet = n.find((e) => e?.id == i);
				break;
			case "lvlText":
				r.levelText = y.attr(e, "val");
				break;
			case "pStyle":
				r.pStyleName = y.attr(e, "val");
				break;
			case "numFmt":
				r.format = y.attr(e, "val");
				break;
			case "suff": r.suff = y.attr(e, "val");
		}
		return r;
	}
	parseSdt(e, t) {
		let n = y.element(e, "sdtContent");
		return n ? t(n) : [];
	}
	parseChange(e, t, n) {
		return {
			type: e,
			children: n(t)?.children ?? [],
			id: y.attr(t, "id"),
			author: y.attr(t, "author"),
			date: y.attr(t, "date")
		};
	}
	parseAltChunk(e) {
		return {
			type: B.AltChunk,
			children: [],
			id: y.attr(e, "id")
		};
	}
	parseParagraph(e) {
		var t = {
			type: B.Paragraph,
			children: []
		};
		for (let n of y.elements(e)) switch (n.localName) {
			case "pPr":
				this.parseParagraphProperties(n, t);
				break;
			case "r":
				t.children.push(this.parseRun(n, t));
				break;
			case "hyperlink":
				t.children.push(this.parseHyperlink(n, t));
				break;
			case "smartTag":
				t.children.push(this.parseSmartTag(n, t));
				break;
			case "bookmarkStart":
				t.children.push(ht(n, y));
				break;
			case "bookmarkEnd":
				t.children.push(gt(n, y));
				break;
			case "commentRangeStart":
				t.children.push(new sn(y.attr(n, "id")));
				break;
			case "commentRangeEnd":
				t.children.push(new cn(y.attr(n, "id")));
				break;
			case "oMath":
			case "oMathPara":
				t.children.push(this.parseMathElement(n));
				break;
			case "sdt":
				t.children.push(...this.parseSdt(n, (e) => this.parseParagraph(e).children));
				break;
			case "ins":
				t.children.push(this.parseChange(B.Inserted, n, (e) => this.parseParagraph(e)));
				break;
			case "del": t.children.push(this.parseChange(B.Deleted, n, (e) => this.parseParagraph(e)));
		}
		return t;
	}
	parseParagraphProperties(e, t) {
		this.parseDefaultProperties(e, t.cssStyle = {}, null, (e) => {
			if (te(e, t, y)) return !0;
			switch (e.localName) {
				case "pStyle":
					t.styleName = y.attr(e, "val");
					break;
				case "cnfStyle":
					t.className = hn.classNameOfCnfStyle(e);
					break;
				case "framePr":
					this.parseFrame(e, t);
					break;
				case "rPr": break;
				default: return !1;
			}
			return !0;
		});
	}
	parseFrame(e, t) {
		y.attr(e, "dropCap") == "drop" && (t.cssStyle.float = "left");
	}
	parseHyperlink(e, t) {
		var n = {
			type: B.Hyperlink,
			parent: t,
			children: []
		};
		n.anchor = y.attr(e, "anchor"), n.id = y.attr(e, "id");
		for (let t of y.elements(e)) switch (t.localName) {
			case "r": n.children.push(this.parseRun(t, n));
		}
		return n;
	}
	parseSmartTag(e, t) {
		var n = {
			type: B.SmartTag,
			parent: t,
			children: []
		}, r = y.attr(e, "uri"), i = y.attr(e, "element");
		r && (n.uri = r), i && (n.element = i);
		for (let t of y.elements(e)) switch (t.localName) {
			case "r":
				n.children.push(this.parseRun(t, n));
				break;
			case "smartTag": n.children.push(this.parseSmartTag(t, n));
		}
		return n;
	}
	parseRun(e, t) {
		var n = {
			type: B.Run,
			parent: t,
			children: []
		};
		for (let t of y.elements(e)) switch (t = this.checkAlternateContent(t), t?.localName) {
			case "t":
				n.children.push({
					type: B.Text,
					text: t.textContent
				});
				break;
			case "delText":
				n.children.push({
					type: B.DeletedText,
					text: t.textContent
				});
				break;
			case "commentReference":
				n.children.push(new on(y.attr(t, "id")));
				break;
			case "fldSimple":
				n.children.push({
					type: B.SimpleField,
					instruction: y.attr(t, "instr"),
					lock: y.boolAttr(t, "lock", !1),
					dirty: y.boolAttr(t, "dirty", !1)
				});
				break;
			case "instrText":
				n.fieldRun = !0, n.children.push({
					type: B.Instruction,
					text: t.textContent
				});
				break;
			case "fldChar":
				n.fieldRun = !0, n.children.push({
					type: B.ComplexField,
					charType: y.attr(t, "fldCharType"),
					lock: y.boolAttr(t, "lock", !1),
					dirty: y.boolAttr(t, "dirty", !1)
				});
				break;
			case "noBreakHyphen":
				n.children.push({ type: B.NoBreakHyphen });
				break;
			case "br":
				n.children.push({
					type: B.Break,
					break: y.attr(t, "type") || "textWrapping"
				});
				break;
			case "lastRenderedPageBreak":
				n.children.push({
					type: B.Break,
					break: "lastRenderedPageBreak"
				});
				break;
			case "sym":
				n.children.push({
					type: B.Symbol,
					font: i(y.attr(t, "font")),
					char: y.hexAttr(t, "char")
				});
				break;
			case "tab":
				n.children.push({ type: B.Tab });
				break;
			case "footnoteReference":
				n.children.push({
					type: B.FootnoteReference,
					id: y.attr(t, "id")
				});
				break;
			case "endnoteReference":
				n.children.push({
					type: B.EndnoteReference,
					id: y.attr(t, "id")
				});
				break;
			case "drawing":
				let e = this.parseDrawing(t);
				e && n.children.push(e);
				break;
			case "pict":
				n.children.push(this.parseVmlPicture(t));
				break;
			case "rPr": this.parseRunProperties(t, n);
		}
		return n;
	}
	parseMathElement(e) {
		let t = `${e.localName}Pr`, n = {
			type: dn[e.localName],
			children: []
		};
		for (let i of y.elements(e)) if (dn[i.localName]) n.children.push(this.parseMathElement(i));
		else if (i.localName == "r") {
			var r = this.parseRun(i);
			r.type = B.MmlRun, n.children.push(r);
		} else i.localName == t && (n.props = this.parseMathProperies(i));
		return n;
	}
	parseMathProperies(e) {
		let t = {};
		for (let n of y.elements(e)) switch (n.localName) {
			case "chr":
				t.char = y.attr(n, "val");
				break;
			case "vertJc":
				t.verticalJustification = y.attr(n, "val");
				break;
			case "pos":
				t.position = y.attr(n, "val");
				break;
			case "degHide":
				t.hideDegree = y.boolAttr(n, "val");
				break;
			case "begChr":
				t.beginChar = y.attr(n, "val");
				break;
			case "endChr": t.endChar = y.attr(n, "val");
		}
		return t;
	}
	parseRunProperties(e, t) {
		this.parseDefaultProperties(e, t.cssStyle = {}, null, (e) => {
			switch (e.localName) {
				case "rStyle":
					t.styleName = y.attr(e, "val");
					break;
				case "vertAlign":
					t.verticalAlign = hn.valueOfVertAlign(e, !0);
					break;
				default: return !1;
			}
			return !0;
		});
	}
	parseVmlPicture(e) {
		let t = {
			type: B.VmlPicture,
			children: []
		};
		for (let n of y.elements(e)) {
			let e = en(n, this);
			e && t.children.push(e);
		}
		return t;
	}
	checkAlternateContent(e) {
		if (e.localName != "AlternateContent") return e;
		var t = y.element(e, "Choice");
		if (t) {
			var n = y.attr(t, "Requires"), r = e.lookupNamespaceURI(n);
			if (un.includes(r)) return t.firstElementChild;
		}
		return y.element(e, "Fallback")?.firstElementChild;
	}
	parseDrawing(e) {
		for (var t of y.elements(e)) switch (t.localName) {
			case "inline":
			case "anchor": return this.parseDrawingWrapper(t);
		}
	}
	parseDrawingWrapper(e) {
		var t = {
			type: B.Drawing,
			children: [],
			cssStyle: {}
		}, n = e.localName == "anchor";
		let r = null, i = y.boolAttr(e, "simplePos");
		y.boolAttr(e, "behindDoc");
		let a = {
			relative: "page",
			align: "left",
			offset: "0"
		}, o = {
			relative: "page",
			align: "top",
			offset: "0"
		};
		for (var s of y.elements(e)) switch (s.localName) {
			case "simplePos":
				i && (a.offset = y.lengthAttr(s, "x", p.Emu), o.offset = y.lengthAttr(s, "y", p.Emu));
				break;
			case "extent":
				t.cssStyle.width = y.lengthAttr(s, "cx", p.Emu), t.cssStyle.height = y.lengthAttr(s, "cy", p.Emu);
				break;
			case "positionH":
			case "positionV":
				if (!i) {
					let e = s.localName == "positionH" ? a : o;
					var c = y.element(s, "align"), l = y.element(s, "posOffset");
					e.relative = y.attr(s, "relativeFrom") ?? e.relative, c && (e.align = c.textContent), l && (e.offset = m(l.textContent, p.Emu));
				}
				break;
			case "wrapTopAndBottom":
				r = "wrapTopAndBottom";
				break;
			case "wrapNone":
				r = "wrapNone";
				break;
			case "graphic":
				var u = this.parseGraphic(s);
				u && t.children.push(u);
		}
		return r == "wrapTopAndBottom" ? (t.cssStyle.display = "block", a.align && (t.cssStyle["text-align"] = a.align, t.cssStyle.width = "100%")) : r == "wrapNone" ? (t.cssStyle.display = "block", t.cssStyle.position = "relative", t.cssStyle.width = "0px", t.cssStyle.height = "0px", a.offset && (t.cssStyle.left = a.offset), o.offset && (t.cssStyle.top = o.offset)) : n && (a.align == "left" || a.align == "right") && (t.cssStyle.float = a.align), t;
	}
	parseGraphic(e) {
		var t = y.element(e, "graphicData");
		for (let e of y.elements(t)) switch (e.localName) {
			case "pic": return this.parsePicture(e);
		}
		return null;
	}
	parsePicture(e) {
		var t = {
			type: B.Image,
			src: "",
			cssStyle: {}
		}, n = y.element(e, "blipFill"), r = y.element(n, "blip"), i = y.element(n, "srcRect");
		t.src = y.attr(r, "embed"), i && (t.srcRect = [
			y.intAttr(i, "l", 0) / 1e5,
			y.intAttr(i, "t", 0) / 1e5,
			y.intAttr(i, "r", 0) / 1e5,
			y.intAttr(i, "b", 0) / 1e5
		]);
		var a = y.element(e, "spPr"), o = y.element(a, "xfrm");
		if (t.cssStyle.position = "relative", o) {
			t.rotation = y.intAttr(o, "rot", 0) / 6e4;
			for (var s of y.elements(o)) switch (s.localName) {
				case "ext":
					t.cssStyle.width = y.lengthAttr(s, "cx", p.Emu), t.cssStyle.height = y.lengthAttr(s, "cy", p.Emu);
					break;
				case "off": t.cssStyle.left = y.lengthAttr(s, "x", p.Emu), t.cssStyle.top = y.lengthAttr(s, "y", p.Emu);
			}
		}
		return t;
	}
	parseTable(e) {
		var t = {
			type: B.Table,
			children: []
		};
		for (let n of y.elements(e)) switch (n.localName) {
			case "tr":
				t.children.push(this.parseTableRow(n));
				break;
			case "tblGrid":
				t.columns = this.parseTableColumns(n);
				break;
			case "tblPr": this.parseTableProperties(n, t);
		}
		return t;
	}
	parseTableColumns(e) {
		var t = [];
		for (let n of y.elements(e)) switch (n.localName) {
			case "gridCol": t.push({ width: y.lengthAttr(n, "w") });
		}
		return t;
	}
	parseTableProperties(e, t) {
		switch (t.cssStyle = {}, t.cellStyle = {}, this.parseDefaultProperties(e, t.cssStyle, t.cellStyle, (e) => {
			switch (e.localName) {
				case "tblStyle":
					t.styleName = y.attr(e, "val");
					break;
				case "tblLook":
					t.className = hn.classNameOftblLook(e);
					break;
				case "tblpPr":
					this.parseTablePosition(e, t);
					break;
				case "tblStyleColBandSize":
					t.colBandSize = y.intAttr(e, "val");
					break;
				case "tblStyleRowBandSize":
					t.rowBandSize = y.intAttr(e, "val");
					break;
				case "hidden":
					t.cssStyle.display = "none";
					break;
				default: return !1;
			}
			return !0;
		}), t.cssStyle["text-align"]) {
			case "center":
				delete t.cssStyle["text-align"], t.cssStyle["margin-left"] = "auto", t.cssStyle["margin-right"] = "auto";
				break;
			case "right": delete t.cssStyle["text-align"], t.cssStyle["margin-left"] = "auto";
		}
	}
	parseTablePosition(e, t) {
		var n = y.lengthAttr(e, "topFromText"), r = y.lengthAttr(e, "bottomFromText"), i = y.lengthAttr(e, "rightFromText"), a = y.lengthAttr(e, "leftFromText");
		t.cssStyle.float = "left", t.cssStyle["margin-bottom"] = hn.addSize(t.cssStyle["margin-bottom"], r), t.cssStyle["margin-left"] = hn.addSize(t.cssStyle["margin-left"], a), t.cssStyle["margin-right"] = hn.addSize(t.cssStyle["margin-right"], i), t.cssStyle["margin-top"] = hn.addSize(t.cssStyle["margin-top"], n);
	}
	parseTableRow(e) {
		var t = {
			type: B.Row,
			children: []
		};
		for (let n of y.elements(e)) switch (n.localName) {
			case "tc":
				t.children.push(this.parseTableCell(n));
				break;
			case "trPr":
			case "tblPrEx": this.parseTableRowProperties(n, t);
		}
		return t;
	}
	parseTableRowProperties(e, t) {
		t.cssStyle = this.parseDefaultProperties(e, {}, null, (e) => {
			switch (e.localName) {
				case "cnfStyle":
					t.className = hn.classNameOfCnfStyle(e);
					break;
				case "tblHeader":
					t.isHeader = y.boolAttr(e, "val");
					break;
				case "gridBefore":
					t.gridBefore = y.intAttr(e, "val");
					break;
				case "gridAfter":
					t.gridAfter = y.intAttr(e, "val");
					break;
				default: return !1;
			}
			return !0;
		});
	}
	parseTableCell(e) {
		var t = {
			type: B.Cell,
			children: []
		};
		for (let n of y.elements(e)) switch (n.localName) {
			case "tbl":
				t.children.push(this.parseTable(n));
				break;
			case "p":
				t.children.push(this.parseParagraph(n));
				break;
			case "tcPr": this.parseTableCellProperties(n, t);
		}
		return t;
	}
	parseTableCellProperties(e, t) {
		t.cssStyle = this.parseDefaultProperties(e, {}, null, (e) => {
			switch (e.localName) {
				case "gridSpan":
					t.span = y.intAttr(e, "val", null);
					break;
				case "vMerge":
					t.verticalMerge = y.attr(e, "val") ?? "continue";
					break;
				case "cnfStyle":
					t.className = hn.classNameOfCnfStyle(e);
					break;
				default: return !1;
			}
			return !0;
		}), this.parseTableCellVerticalText(e, t);
	}
	parseTableCellVerticalText(e, t) {
		let n = {
			btLr: {
				writingMode: "vertical-rl",
				transform: "rotate(180deg)"
			},
			lrTb: {
				writingMode: "vertical-lr",
				transform: "none"
			},
			tbRl: {
				writingMode: "vertical-rl",
				transform: "none"
			}
		};
		for (let r of y.elements(e)) if (r.localName === "textDirection") {
			let e = n[y.attr(r, "val")] || { writingMode: "horizontal-tb" };
			t.cssStyle["writing-mode"] = e.writingMode, t.cssStyle.transform = e.transform;
		}
	}
	parseDefaultProperties(e, t = null, n = null, r = null) {
		t ||= {};
		for (let i of y.elements(e)) if (!r?.(i)) switch (i.localName) {
			case "jc":
				t["text-align"] = hn.valueOfJc(i);
				break;
			case "textAlignment":
				t["vertical-align"] = hn.valueOfTextAlignment(i);
				break;
			case "color":
				t.color = mn.colorAttr(i, "val", null, ln.color);
				break;
			case "sz":
				t["font-size"] = t["min-height"] = y.lengthAttr(i, "val", p.FontSize);
				break;
			case "shd":
				t["background-color"] = mn.colorAttr(i, "fill", null, ln.shd);
				break;
			case "highlight":
				t["background-color"] = mn.colorAttr(i, "val", null, ln.highlight);
				break;
			case "vertAlign": break;
			case "position":
				t.verticalAlign = y.lengthAttr(i, "val", p.FontSize);
				break;
			case "tcW": if (this.options.ignoreWidth) break;
			case "tblW":
				t.width = hn.valueOfSize(i, "w");
				break;
			case "trHeight":
				this.parseTrHeight(i, t);
				break;
			case "strike":
				t["text-decoration"] = y.boolAttr(i, "val", !0) ? "line-through" : "none";
				break;
			case "b":
				t["font-weight"] = y.boolAttr(i, "val", !0) ? "bold" : "normal";
				break;
			case "i":
				t["font-style"] = y.boolAttr(i, "val", !0) ? "italic" : "normal";
				break;
			case "caps":
				t["text-transform"] = y.boolAttr(i, "val", !0) ? "uppercase" : "none";
				break;
			case "smallCaps":
				t["font-variant"] = y.boolAttr(i, "val", !0) ? "small-caps" : "none";
				break;
			case "u":
				this.parseUnderline(i, t);
				break;
			case "ind":
			case "tblInd":
				this.parseIndentation(i, t);
				break;
			case "rFonts":
				this.parseFont(i, t);
				break;
			case "tblBorders":
				this.parseBorderProperties(i, n || t);
				break;
			case "tblCellSpacing":
				t["border-spacing"] = hn.valueOfMargin(i), t["border-collapse"] = "separate";
				break;
			case "pBdr":
				this.parseBorderProperties(i, t);
				break;
			case "bdr":
				t.border = hn.valueOfBorder(i);
				break;
			case "tcBorders":
				this.parseBorderProperties(i, t);
				break;
			case "vanish":
				y.boolAttr(i, "val", !0) && (t.display = "none");
				break;
			case "kern":
			case "noWrap": break;
			case "tblCellMar":
			case "tcMar":
				this.parseMarginProperties(i, n || t);
				break;
			case "tblLayout":
				t["table-layout"] = hn.valueOfTblLayout(i);
				break;
			case "vAlign":
				t["vertical-align"] = hn.valueOfTextAlignment(i);
				break;
			case "spacing":
				e.localName == "pPr" && this.parseSpacing(i, t);
				break;
			case "wordWrap":
				y.boolAttr(i, "val") && (t["overflow-wrap"] = "break-word");
				break;
			case "suppressAutoHyphens":
				t.hyphens = y.boolAttr(i, "val", !0) ? "none" : "auto";
				break;
			case "lang":
				t.$lang = y.attr(i, "val");
				break;
			case "rtl":
			case "bidi":
				y.boolAttr(i, "val", !0) && (t.direction = "rtl");
				break;
			case "bCs":
			case "iCs":
			case "szCs":
			case "tabs":
			case "outlineLvl":
			case "contextualSpacing":
			case "tblStyleColBandSize":
			case "tblStyleRowBandSize":
			case "webHidden":
			case "pageBreakBefore":
			case "suppressLineNumbers":
			case "keepLines":
			case "keepNext":
			case "widowControl":
			case "noProof": break;
			default: this.options.debug && console.warn(`DOCX: Unknown document element: ${e.localName}.${i.localName}`);
		}
		return t;
	}
	parseUnderline(e, t) {
		var n = y.attr(e, "val");
		if (n != null) {
			switch (n) {
				case "dash":
				case "dashDotDotHeavy":
				case "dashDotHeavy":
				case "dashedHeavy":
				case "dashLong":
				case "dashLongHeavy":
				case "dotDash":
				case "dotDotDash":
					t["text-decoration"] = "underline dashed";
					break;
				case "dotted":
				case "dottedHeavy":
					t["text-decoration"] = "underline dotted";
					break;
				case "double":
					t["text-decoration"] = "underline double";
					break;
				case "single":
				case "thick":
					t["text-decoration"] = "underline";
					break;
				case "wave":
				case "wavyDouble":
				case "wavyHeavy":
					t["text-decoration"] = "underline wavy";
					break;
				case "words":
					t["text-decoration"] = "underline";
					break;
				case "none": t["text-decoration"] = "none";
			}
			var r = mn.colorAttr(e, "color");
			r && (t["text-decoration-color"] = r);
		}
	}
	parseFont(e, t) {
		var n = [
			y.attr(e, "ascii"),
			hn.themeValue(e, "asciiTheme"),
			y.attr(e, "eastAsia")
		].filter((e) => e).map((e) => i(e));
		n.length > 0 && (t["font-family"] = [...new Set(n)].join(", "));
	}
	parseIndentation(e, t) {
		var n = y.lengthAttr(e, "firstLine"), r = y.lengthAttr(e, "hanging"), i = y.lengthAttr(e, "left"), a = y.lengthAttr(e, "start"), o = y.lengthAttr(e, "right"), s = y.lengthAttr(e, "end");
		n && (t["text-indent"] = n), r && (t["text-indent"] = `-${r}`), (i || a) && (t["margin-inline-start"] = i || a), (o || s) && (t["margin-inline-end"] = o || s);
	}
	parseSpacing(e, t) {
		var n = y.lengthAttr(e, "before"), r = y.lengthAttr(e, "after"), i = y.intAttr(e, "line", null), a = y.attr(e, "lineRule");
		if (n && (t["margin-top"] = n), r && (t["margin-bottom"] = r), i !== null) switch (a) {
			case "auto":
				t["line-height"] = `${(i / 240).toFixed(2)}`;
				break;
			case "atLeast":
				t["line-height"] = `calc(100% + ${i / 20}pt)`;
				break;
			default: t["line-height"] = t["min-height"] = `${i / 20}pt`;
		}
	}
	parseMarginProperties(e, t) {
		for (let n of y.elements(e)) switch (n.localName) {
			case "left":
				t["padding-left"] = hn.valueOfMargin(n);
				break;
			case "right":
				t["padding-right"] = hn.valueOfMargin(n);
				break;
			case "top":
				t["padding-top"] = hn.valueOfMargin(n);
				break;
			case "bottom": t["padding-bottom"] = hn.valueOfMargin(n);
		}
	}
	parseTrHeight(e, t) {
		y.attr(e, "hRule"), t.height = y.lengthAttr(e, "val");
	}
	parseBorderProperties(e, t) {
		for (let n of y.elements(e)) switch (n.localName) {
			case "start":
			case "left":
				t["border-left"] = hn.valueOfBorder(n);
				break;
			case "end":
			case "right":
				t["border-right"] = hn.valueOfBorder(n);
				break;
			case "top":
				t["border-top"] = hn.valueOfBorder(n);
				break;
			case "bottom": t["border-bottom"] = hn.valueOfBorder(n);
		}
	}
}, pn = [
	"black",
	"blue",
	"cyan",
	"darkBlue",
	"darkCyan",
	"darkGray",
	"darkGreen",
	"darkMagenta",
	"darkRed",
	"darkYellow",
	"green",
	"lightGray",
	"magenta",
	"none",
	"red",
	"white",
	"yellow"
], mn = class {
	static colorAttr(e, t, n = null, r = "black") {
		var i = y.attr(e, t);
		if (i) return i == "auto" ? r : pn.includes(i) ? i : `#${i}`;
		var a = y.attr(e, "themeColor");
		return a ? `var(--docx-${a}-color)` : n;
	}
}, hn = class e {
	static themeValue(e, t) {
		var n = y.attr(e, t);
		return n ? `var(--docx-${n}-font)` : null;
	}
	static valueOfSize(e, t) {
		var n = p.Dxa;
		switch (y.attr(e, "type")) {
			case "pct":
				n = p.Percent;
				break;
			case "auto": return "auto";
		}
		return y.lengthAttr(e, t, n);
	}
	static valueOfMargin(e) {
		return y.lengthAttr(e, "w");
	}
	static valueOfBorder(t) {
		var n = e.parseBorderType(y.attr(t, "val"));
		if (n == "none") return "none";
		var r = mn.colorAttr(t, "color");
		return `${y.lengthAttr(t, "sz", p.Border)} ${n} ${r == "auto" ? ln.borderColor : r}`;
	}
	static parseBorderType(e) {
		switch (e) {
			case "single":
			case "dashDotStroked": return "solid";
			case "dashed":
			case "dashSmallGap": return "dashed";
			case "dotDash":
			case "dotDotDash":
			case "dotted": return "dotted";
			case "double":
			case "doubleWave": return "double";
			case "inset": return "inset";
			case "nil":
			case "none": return "none";
			case "outset": return "outset";
			case "thick":
			case "thickThinLargeGap":
			case "thickThinMediumGap":
			case "thickThinSmallGap":
			case "thinThickLargeGap":
			case "thinThickMediumGap":
			case "thinThickSmallGap":
			case "thinThickThinLargeGap":
			case "thinThickThinMediumGap":
			case "thinThickThinSmallGap":
			case "threeDEmboss":
			case "threeDEngrave": return "solid";
			case "triple": return "double";
		}
		return "solid";
	}
	static valueOfTblLayout(e) {
		return y.attr(e, "val") == "fixed" ? "fixed" : "auto";
	}
	static classNameOfCnfStyle(e) {
		let t = y.attr(e, "val"), n = [
			"first-row",
			"last-row",
			"first-col",
			"last-col",
			"odd-col",
			"even-col",
			"odd-row",
			"even-row",
			"ne-cell",
			"nw-cell",
			"se-cell",
			"sw-cell"
		];
		if (t) return n.filter((e, n) => t[n] == "1").join(" ");
		let r = [
			"firstRow",
			"lastRow",
			"firstColumn",
			"lastColumn",
			"oddVBand",
			"evenVBand",
			"oddHBand",
			"evenHBand",
			"firstRowLastColumn",
			"firstRowFirstColumn",
			"lastRowLastColumn",
			"lastRowFirstColumn"
		];
		return n.filter((t, n) => y.boolAttr(e, r[n])).join(" ");
	}
	static valueOfJc(e) {
		var t = y.attr(e, "val");
		switch (t) {
			case "start":
			case "left": return "left";
			case "center": return "center";
			case "end":
			case "right": return "right";
			case "both": return "justify";
		}
		return t;
	}
	static valueOfVertAlign(e, t = !1) {
		var n = y.attr(e, "val");
		switch (n) {
			case "subscript": return "sub";
			case "superscript": return t ? "sup" : "super";
		}
		return t ? null : n;
	}
	static valueOfTextAlignment(e) {
		var t = y.attr(e, "val");
		switch (t) {
			case "auto":
			case "baseline": return "baseline";
			case "top": return "top";
			case "center": return "middle";
			case "bottom": return "bottom";
		}
		return t;
	}
	static addSize(e, t) {
		return e == null ? t : t == null ? e : `calc(${e} + ${t})`;
	}
	static classNameOftblLook(e) {
		let t = y.hexAttr(e, "val", 0), n = "";
		return (y.boolAttr(e, "firstRow") || t & 32) && (n += " first-row"), (y.boolAttr(e, "lastRow") || t & 64) && (n += " last-row"), (y.boolAttr(e, "firstColumn") || t & 128) && (n += " first-col"), (y.boolAttr(e, "lastColumn") || t & 256) && (n += " last-col"), (y.boolAttr(e, "noHBand") || t & 512) && (n += " no-hband"), (y.boolAttr(e, "noVBand") || t & 1024) && (n += " no-vband"), n.trim();
	}
}, gn = {
	pos: 0,
	leader: "none",
	style: "left"
}, _n = 50;
function er(e = document.body) {
	let t = document.createElement("div");
	t.style.width = "100pt", e.appendChild(t);
	let n = 100 / t.offsetWidth;
	return e.removeChild(t), n;
}
function tr(e, t, n, r = .75) {
	let i = e.closest("p"), a = e.getBoundingClientRect(), o = i.getBoundingClientRect(), s = getComputedStyle(i), c = t?.length > 0 ? t.map((e) => ({
		pos: nr(e.position),
		leader: e.leader,
		style: e.style
	})).sort((e, t) => e.pos - t.pos) : [gn], l = c[c.length - 1], u = o.width * r, d = nr(n), f = l.pos + d;
	if (f < u) for (; f < u && c.length < _n; f += d) c.push({
		...gn,
		pos: f
	});
	let p = parseFloat(s.marginLeft), m = o.left + p, h = (a.left - m) * r, g = c.find((e) => e.style != "clear" && e.pos > h);
	if (g == null) return;
	let _ = 1;
	if (g.style == "right" || g.style == "center") {
		let t = Array.from(i.querySelectorAll(`.${e.className}`)), n = t.indexOf(e) + 1, a = document.createRange();
		a.setStart(e, 1), n < t.length ? a.setEndBefore(t[n]) : a.setEndAfter(i);
		let s = g.style == "center" ? .5 : 1, c = a.getBoundingClientRect(), l = c.left + s * c.width - (o.left - p);
		_ = g.pos - l * r;
	} else _ = g.pos - h;
	switch (e.innerHTML = "&nbsp;", e.style.textDecoration = "inherit", e.style.wordSpacing = `${_.toFixed(0)}pt`, g.leader) {
		case "dot":
		case "middleDot":
			e.style.textDecoration = "underline", e.style.textDecorationStyle = "dotted";
			break;
		case "hyphen":
		case "heavy":
		case "underscore": e.style.textDecoration = "underline";
	}
}
function nr(e) {
	return parseFloat(e);
}
var rr;
{
	let e = rr ||= {};
	e.html = "http://www.w3.org/1999/xhtml", e.svg = "http://www.w3.org/2000/svg", e.mathML = "http://www.w3.org/1998/Math/MathML";
}
function ir(e) {
	if (l(e)) return document.createTextNode(e);
	if (e instanceof Node) return e;
	let { ns: t, tagName: n, className: r, style: i, children: a, ...o } = e;
	if (n === "#fragment") {
		let e = document.createDocumentFragment();
		return a && a.forEach((t) => e.appendChild(ir(t))), e;
	}
	if (n === "#comment") return document.createComment(a ? a[0] : "");
	let s = t ? document.createElementNS(t, n) : document.createElement(n);
	if (r && s.setAttribute("class", r), i && (l(i) ? s.setAttribute("style", i) : Object.assign(s.style, i)), o) for (let [e, t] of Object.entries(o)) t !== void 0 && (s[e] = t);
	return a && a.forEach((e) => s.appendChild(ir(e))), s;
}
function ar(...e) {
	return e.filter(Boolean).join(" ");
}
var or = class {
	constructor() {
		this.className = "docx", this.styleMap = {}, this.currentPart = null, this.tableVerticalMerges = [], this.currentVerticalMerge = null, this.tableCellPositions = [], this.currentCellPosition = null, this.footnoteMap = {}, this.endnoteMap = {}, this.currentEndnoteIds = [], this.usedHederFooterParts = [], this.currentTabs = [], this.commentMap = {}, this.tasks = [], this.postRenderTasks = [], this.h = ir;
	}
	async render(e, t) {
		this.document = e, this.options = t, this.className = t.className, this.rootSelector = t.inWrapper ? `.${this.className}-wrapper` : ":root", this.h = t.h ?? ir, this.styleMap = null, this.tasks = [], this.options.renderComments && globalThis.Highlight && (this.commentHighlight = new Highlight());
		let n = [...this.renderDefaultStyle()];
		e.themePart && n.push(...this.renderTheme(e.themePart)), e.stylesPart != null && (this.styleMap = this.processStyles(e.stylesPart.styles), n.push(...this.renderStyles(e.stylesPart.styles))), e.numberingPart && (this.prodessNumberings(e.numberingPart.domNumberings), n.push(...await this.renderNumbering(e.numberingPart.domNumberings))), e.footnotesPart && (this.footnoteMap = s(e.footnotesPart.notes, (e) => e.id)), e.endnotesPart && (this.endnoteMap = s(e.endnotesPart.notes, (e) => e.id)), e.settingsPart && (this.defaultTabSize = e.settingsPart.settings?.defaultTabStop), !t.ignoreFonts && e.fontTablePart && n.push(...await this.renderFontTable(e.fontTablePart));
		var r = this.renderSections(e.documentPart.body);
		return this.options.inWrapper ? n.push(this.renderWrapper(r)) : n.push(...r), this.commentHighlight && t.renderComments && CSS.highlights.set(`${this.className}-comments`, this.commentHighlight), this.postRenderTasks.forEach((e) => e()), await Promise.allSettled(this.tasks), this.refreshTabStops(), n;
	}
	renderTheme(e) {
		let t = {}, n = e.theme?.fontScheme;
		n && (n.majorFont && (t["--docx-majorHAnsi-font"] = n.majorFont.latinTypeface), n.minorFont && (t["--docx-minorHAnsi-font"] = n.minorFont.latinTypeface));
		let r = e.theme?.colorScheme;
		if (r) for (let [e, n] of Object.entries(r.colors)) t[`--docx-${e}-color`] = `#${n}`;
		let i = this.styleToString(`.${this.className}`, t);
		return [this.h({
			tagName: "#comment",
			children: ["docxjs document theme values"]
		}), this.h({
			tagName: "style",
			children: [i]
		})];
	}
	async renderFontTable(e) {
		let t = [];
		for (let n of e.fonts) for (let e of n.embedFontRefs) try {
			let r = await this.document.loadFont(e.id, e.key), a = {
				"font-family": i(n.name),
				src: `url(${r})`
			};
			(e.type == "bold" || e.type == "boldItalic") && (a["font-weight"] = "bold"), (e.type == "italic" || e.type == "boldItalic") && (a["font-style"] = "italic"), t.push(this.h({
				tagName: "#comment",
				children: [`docxjs ${n.name} font`]
			})), t.push(this.h({
				tagName: "style",
				children: [this.styleToString("@font-face", a)]
			}));
		} catch {
			this.options.debug && console.warn(`Can't load font with id ${e.id} and key ${e.key}`);
		}
		return t;
	}
	processStyleName(e) {
		return e ? `${this.className}_${function(e) {
			return e?.replace(/[ .]+/g, "-").replace(/[&]+/g, "and").toLowerCase();
		}(e)}` : this.className;
	}
	processStyles(e) {
		let t = s(e.filter((e) => e.id != null), (e) => e.id);
		for (let r of e.filter((e) => e.basedOn)) {
			var n = t[r.basedOn];
			if (n) {
				r.paragraphProps = u(r.paragraphProps, n.paragraphProps), r.runProps = u(r.runProps, n.runProps);
				for (let e of n.styles) {
					let t = r.styles.find((t) => t.target == e.target);
					t ? this.copyStyleProperties(e.values, t.values) : r.styles.push({
						...e,
						values: { ...e.values }
					});
				}
			} else this.options.debug && console.warn(`Can't find base style ${r.basedOn}`);
		}
		for (let t of e) t.cssName = this.processStyleName(t.id);
		return t;
	}
	prodessNumberings(e) {
		for (let t of e.filter((e) => e.pStyleName)) {
			let e = this.findStyle(t.pStyleName);
			e?.paragraphProps?.numbering && (e.paragraphProps.numbering.level = t.level);
		}
	}
	processElement(e) {
		if (e.children) for (var t of e.children) t.parent = e, t.type == B.Table ? this.processTable(t) : this.processElement(t);
	}
	processTable(e) {
		for (var t of e.children) for (var n of t.children) n.cssStyle = this.copyStyleProperties(e.cellStyle, n.cssStyle, [
			"border-left",
			"border-right",
			"border-top",
			"border-bottom",
			"padding-left",
			"padding-right",
			"padding-top",
			"padding-bottom"
		]), this.processElement(n);
	}
	copyStyleProperties(e, t, n = null) {
		if (!e) return t;
		t ??= {}, n ??= Object.getOwnPropertyNames(e);
		for (var r of n) e.hasOwnProperty(r) && !t.hasOwnProperty(r) && (t[r] = e[r]);
		return t;
	}
	createPageElement(e, t, n) {
		let r = { ...n };
		return t && (t.pageMargins && (r.paddingLeft = t.pageMargins.left, r.paddingRight = t.pageMargins.right, r.paddingTop = t.pageMargins.top, r.paddingBottom = t.pageMargins.bottom), t.pageSize && (this.options.ignoreWidth || (r.width = t.pageSize.width), this.options.ignoreHeight || (r.minHeight = t.pageSize.height))), this.h({
			tagName: "section",
			className: e,
			style: r
		});
	}
	createSectionContent(e) {
		let t = {};
		return e.columns && e.columns.numberOfColumns && (t.columnCount = `${e.columns.numberOfColumns}`, t.columnGap = e.columns.space, e.columns.separator && (t.columnRule = "1px solid black")), this.h({
			tagName: "article",
			style: t
		});
	}
	renderSections(e) {
		let t = [];
		this.processElement(e);
		let n = this.splitBySection(e.children, e.props), r = this.groupByPageBreaks(n), i = null;
		for (let n = 0, o = r.length; n < o; n++) {
			this.currentFootnoteIds = [];
			let s = r[n][0].sectProps, c = this.createPageElement(this.className, s, e.cssStyle);
			this.options.renderHeaders && this.renderHeaderFooter(s.headerRefs, s, t.length, i != s, c);
			for (let e of r[n]) {
				var a = this.createSectionContent(e.sectProps);
				this.renderElements(e.elements, a), c.appendChild(a), s = e.sectProps;
			}
			if (this.options.renderFootnotes) {
				let e = this.renderNotes(this.currentFootnoteIds, this.footnoteMap);
				e && c.appendChild(e);
			}
			if (this.options.renderEndnotes && n == o - 1) {
				let e = this.renderNotes(this.currentEndnoteIds, this.endnoteMap);
				e && c.appendChild(e);
			}
			this.options.renderFooters && this.renderHeaderFooter(s.footerRefs, s, t.length, i != s, c), t.push(c), i = s;
		}
		return t;
	}
	renderHeaderFooter(e, t, n, r, i) {
		if (!e) return;
		let a = this.document.settingsPart?.settings?.evenAndOddHeaders ?? !1;
		var o = (t.titlePage && r ? e.find((e) => e.type == "first") : null) ?? (n % 2 == 1 && a ? e.find((e) => e.type == "even") : null) ?? e.find((e) => e.type == "default"), s = o && this.document.findPartByRelId(o.id, this.document.documentPart);
		if (s) {
			this.currentPart = s, this.usedHederFooterParts.includes(s.path) || (this.processElement(s.rootElement), this.usedHederFooterParts.push(s.path));
			let [e] = this.renderElements([s.rootElement], i);
			t?.pageMargins && (s.rootElement.type === B.Header ? (e.style.marginTop = `calc(${t.pageMargins.header} - ${t.pageMargins.top})`, e.style.minHeight = `calc(${t.pageMargins.top} - ${t.pageMargins.header})`) : s.rootElement.type === B.Footer && (e.style.marginBottom = `calc(${t.pageMargins.footer} - ${t.pageMargins.bottom})`, e.style.minHeight = `calc(${t.pageMargins.bottom} - ${t.pageMargins.footer})`)), this.currentPart = null;
		}
	}
	isPageBreakElement(e) {
		return e.type == B.Break ? e.break == "lastRenderedPageBreak" ? !this.options.ignoreLastRenderedPageBreak : e.break == "page" : !1;
	}
	isPageBreakSection(e, t) {
		return !e || !t ? !1 : e.pageSize?.orientation != t.pageSize?.orientation || e.pageSize?.width != t.pageSize?.width || e.pageSize?.height != t.pageSize?.height;
	}
	splitBySection(e, t) {
		var n = {
			sectProps: null,
			elements: [],
			pageBreak: !1
		}, r = [n];
		for (let t of e) {
			if (t.type == B.Paragraph) {
				let e = t, a = this.findStyle(e.styleName);
				(e.pageBreakBefore || a?.paragraphProps?.pageBreakBefore) && (n.sectProps = i, n.pageBreak = !0, n = {
					sectProps: null,
					elements: [],
					pageBreak: !1
				}, r.push(n));
			}
			if (n.elements.push(t), t.type == B.Paragraph) {
				let e = t;
				var i = e.sectionProps, a = -1, o = -1;
				if (this.options.breakPages && e.children && (a = e.children.findIndex((e) => (o = e.children?.findIndex(this.isPageBreakElement.bind(this)) ?? -1) != -1)), (i || a != -1) && (n.sectProps = i, n.pageBreak = a != -1, n = {
					sectProps: null,
					elements: [],
					pageBreak: !1
				}, r.push(n)), a != -1) {
					let r = e.children[a], i = o < r.children.length - 1;
					if (a < e.children.length - 1 || i) {
						var s = t.children, c = {
							...t,
							children: s.slice(a)
						};
						if (t.children = s.slice(0, a), n.elements.push(c), i) {
							let e = r.children, n = {
								...r,
								children: e.slice(0, o)
							};
							t.children.push(n), r.children = e.slice(o);
						}
					}
				}
			}
		}
		let l = null;
		for (let e = r.length - 1; e >= 0; e--) r[e].sectProps == null ? r[e].sectProps = l ?? t : l = r[e].sectProps;
		return r;
	}
	groupByPageBreaks(e) {
		let t = [], n, r = [t];
		for (let i of e) t.push(i), (this.options.ignoreLastRenderedPageBreak || i.pageBreak || this.isPageBreakSection(n, i.sectProps)) && r.push(t = []), n = i.sectProps;
		return r.filter((e) => e.length > 0);
	}
	renderWrapper(e) {
		return this.h({
			tagName: "div",
			className: `${this.className}-wrapper`,
			children: e
		});
	}
	renderDefaultStyle() {
		var e = this.className, t = `
.${e}-wrapper { background: gray; padding: 30px; padding-bottom: 0px; display: flex; flex-flow: column; align-items: center; } 
.${e}-wrapper>section.${e} { background: white; box-shadow: 0 0 10px rgba(0, 0, 0, 0.5); margin-bottom: 30px; }`;
		this.options.hideWrapperOnPrint && (t = `@media not print { ${t} }`);
		var n = `${t}
.${e} { color: black; hyphens: auto; text-underline-position: from-font; }
section.${e} { box-sizing: border-box; display: flex; flex-flow: column nowrap; position: relative; overflow: hidden; }
section.${e}>article { margin-bottom: auto; z-index: 1; }
section.${e}>footer { z-index: 1; }
.${e} table { border-collapse: collapse; }
.${e} table td, .${e} table th { vertical-align: top; }
.${e} p { margin: 0pt; min-height: 1em; }
.${e} span { white-space: pre-wrap; overflow-wrap: break-word; }
.${e} a { color: inherit; text-decoration: inherit; }
.${e} svg { fill: transparent; }
`;
		return this.options.renderComments && (n += `
.${e}-comment-ref { cursor: default; }
.${e}-comment-popover { display: none; z-index: 1000; padding: 0.5rem; background: white; position: absolute; box-shadow: 0 0 0.25rem rgba(0, 0, 0, 0.25); width: 30ch; }
.${e}-comment-ref:hover~.${e}-comment-popover { display: block; }
.${e}-comment-author,.${e}-comment-date { font-size: 0.875rem; color: #888; }
`), [this.h({
			tagName: "#comment",
			children: ["docxjs library predefined styles"]
		}), this.h({
			tagName: "style",
			children: [n]
		})];
	}
	async renderNumbering(e) {
		var t = "", n = [];
		for (var r of e) {
			var i = `p.${this.numberingClass(r.id, r.level)}`, a = "none";
			if (r.bullet) {
				let e = `--${this.className}-${r.bullet.src}`.toLowerCase();
				t += this.styleToString(`${i}:before`, {
					content: "' '",
					display: "inline-block",
					background: `var(${e})`
				}, r.bullet.style);
				try {
					let n = await this.document.loadNumberingImage(r.bullet.src);
					t += `${this.rootSelector} { ${e}: url(${n}) }`;
				} catch {
					this.options.debug && console.warn(`Can't load numbering image with src ${r.bullet.src}`);
				}
			} else if (r.levelText) {
				let e = this.numberingCounter(r.id, r.level), a = e + " " + (r.start - 1);
				r.level > 0 && (t += this.styleToString(`p.${this.numberingClass(r.id, r.level - 1)}`, { "counter-set": a })), n.push(a), t += this.styleToString(`${i}:before`, {
					content: this.levelTextToContent(r.levelText, r.suff, r.id, this.numFormatToCssValue(r.format)),
					"counter-increment": e,
					...r.rStyle
				});
			} else a = this.numFormatToCssValue(r.format);
			t += this.styleToString(i, {
				display: "list-item",
				"list-style-position": "inside",
				"list-style-type": a,
				...r.pStyle
			});
		}
		return n.length > 0 && (t += this.styleToString(this.rootSelector, { "counter-reset": n.join(" ") })), [this.h({
			tagName: "#comment",
			children: ["docxjs document numbering styles"]
		}), this.h({
			tagName: "style",
			children: [t]
		})];
	}
	renderStyles(e) {
		var t = "";
		let n = this.styleMap, r = s(e.filter((e) => e.isDefault), (e) => e.target);
		for (let s of e) {
			var i = s.styles;
			if (s.linked) {
				var a = s.linked && n[s.linked];
				a ? i = i.concat(a.styles) : this.options.debug && console.warn(`Can't find linked style ${s.linked}`);
			}
			for (let e of i) {
				var o = `${s.target ?? ""}.${s.cssName}`;
				s.target != e.target && (o += ` ${e.target}`), r[s.target] == s && (o = `.${this.className} ${s.target}, ` + o), t += this.styleToString(o, e.values);
			}
		}
		return [this.h({
			tagName: "#comment",
			children: ["docxjs document styles"]
		}), this.h({
			tagName: "style",
			children: [t]
		})];
	}
	renderNotes(e, t) {
		var n = e.map((e) => t[e]).filter((e) => e);
		if (n.length > 0) return this.h({
			tagName: "ol",
			children: this.renderElements(n)
		});
	}
	renderElement(e) {
		switch (e.type) {
			case B.Paragraph: return this.renderParagraph(e);
			case B.BookmarkStart: return this.renderBookmarkStart(e);
			case B.BookmarkEnd: return null;
			case B.Run: return this.renderRun(e);
			case B.Table: return this.renderTable(e);
			case B.Row: return this.renderTableRow(e);
			case B.Cell: return this.renderTableCell(e);
			case B.Hyperlink: return this.renderHyperlink(e);
			case B.SmartTag: return this.renderSmartTag(e);
			case B.Drawing: return this.renderDrawing(e);
			case B.Image: return this.renderImage(e);
			case B.Text:
			case B.Text: return this.renderText(e);
			case B.DeletedText: return this.renderDeletedText(e);
			case B.Tab: return this.renderTab(e);
			case B.Symbol: return this.renderSymbol(e);
			case B.Break: return this.renderBreak(e);
			case B.Footer: return this.renderContainer(e, "footer");
			case B.Header: return this.renderContainer(e, "header");
			case B.Footnote:
			case B.Endnote: return this.renderContainer(e, "li");
			case B.FootnoteReference: return this.renderFootnoteReference(e);
			case B.EndnoteReference: return this.renderEndnoteReference(e);
			case B.NoBreakHyphen: return this.h({ tagName: "wbr" });
			case B.VmlPicture: return this.renderVmlPicture(e);
			case B.VmlElement: return this.renderVmlElement(e);
			case B.MmlMath: return this.renderContainerNS(e, rr.mathML, "math", { xmlns: rr.mathML });
			case B.MmlMathParagraph: return this.renderContainer(e, "span");
			case B.MmlFraction: return this.renderContainerNS(e, rr.mathML, "mfrac");
			case B.MmlBase: return this.renderContainerNS(e, rr.mathML, e.parent.type == B.MmlMatrixRow ? "mtd" : "mrow");
			case B.MmlNumerator:
			case B.MmlDenominator:
			case B.MmlFunction:
			case B.MmlLimit:
			case B.MmlBox: return this.renderContainerNS(e, rr.mathML, "mrow");
			case B.MmlGroupChar: return this.renderMmlGroupChar(e);
			case B.MmlLimitLower: return this.renderContainerNS(e, rr.mathML, "munder");
			case B.MmlMatrix: return this.renderContainerNS(e, rr.mathML, "mtable");
			case B.MmlMatrixRow: return this.renderContainerNS(e, rr.mathML, "mtr");
			case B.MmlRadical: return this.renderMmlRadical(e);
			case B.MmlSuperscript: return this.renderContainerNS(e, rr.mathML, "msup");
			case B.MmlSubscript: return this.renderContainerNS(e, rr.mathML, "msub");
			case B.MmlDegree:
			case B.MmlSuperArgument:
			case B.MmlSubArgument: return this.renderContainerNS(e, rr.mathML, "mn");
			case B.MmlFunctionName: return this.renderContainerNS(e, rr.mathML, "ms");
			case B.MmlDelimiter: return this.renderMmlDelimiter(e);
			case B.MmlRun: return this.renderMmlRun(e);
			case B.MmlNary: return this.renderMmlNary(e);
			case B.MmlPreSubSuper: return this.renderMmlPreSubSuper(e);
			case B.MmlBar: return this.renderMmlBar(e);
			case B.MmlEquationArray: return this.renderMllList(e);
			case B.Inserted: return this.renderInserted(e);
			case B.Deleted: return this.renderDeleted(e);
			case B.CommentRangeStart: return this.renderCommentRangeStart(e);
			case B.CommentRangeEnd: return this.renderCommentRangeEnd(e);
			case B.CommentReference: return this.renderCommentReference(e);
			case B.AltChunk: return this.renderAltChunk(e);
		}
		return null;
	}
	renderElements(e, t) {
		if (e == null) return null;
		var n = e.flatMap((e) => this.renderElement(e)).filter((e) => e != null);
		return t && n.forEach((e) => t.appendChild(l(e) ? document.createTextNode(e) : e)), n;
	}
	renderContainer(e, t, n) {
		return this.h({
			tagName: t,
			children: this.renderElements(e.children),
			...n
		});
	}
	renderContainerNS(e, t, n, r) {
		return this.h({
			ns: t,
			tagName: n,
			children: this.renderElements(e.children),
			...r
		});
	}
	renderParagraph(e) {
		var t = this.toHTML(e, rr.html, "p");
		let n = this.findStyle(e.styleName);
		e.tabs ??= n?.paragraphProps?.tabs;
		let r = e.numbering ?? n?.paragraphProps?.numbering;
		return r && t.classList.add(this.numberingClass(r.id, r.level)), t;
	}
	renderHyperlink(e) {
		let t = this.toH(e, rr.html, "a");
		return t.href = "", e.id && (t.href = this.document.documentPart.rels.find((t) => t.id == e.id && t.targetMode === "External")?.target ?? t.href), e.anchor && (t.href += `#${e.anchor}`), this.h(t);
	}
	renderSmartTag(e) {
		return this.renderContainer(e, "span");
	}
	renderCommentRangeStart(e) {
		if (!this.options.renderComments) return null;
		let t = new Range();
		this.commentHighlight?.add(t);
		let n = this.h({
			tagName: "#comment",
			children: [`start of comment #${e.id}`]
		});
		return this.later(() => t.setStart(n, 0)), this.commentMap[e.id] = t, n;
	}
	renderCommentRangeEnd(e) {
		if (!this.options.renderComments) return null;
		let t = this.commentMap[e.id], n = this.h({
			tagName: "#comment",
			children: [`end of comment #${e.id}`]
		});
		return this.later(() => t?.setEnd(n, 0)), n;
	}
	renderCommentReference(e) {
		if (!this.options.renderComments) return null;
		var t = this.document.commentsPart?.commentMap[e.id];
		if (!t) return null;
		let n = this.h({
			tagName: "span",
			className: `${this.className}-comment-ref`,
			children: ["💬"]
		}), r = this.h({
			tagName: "div",
			className: `${this.className}-comment-popover`,
			children: [
				this.h({
					tagName: "div",
					className: `${this.className}-comment-author`,
					children: [t.author]
				}),
				this.h({
					tagName: "div",
					className: `${this.className}-comment-date`,
					children: [new Date(t.date).toLocaleString()]
				}),
				...this.renderElements(t.children)
			]
		});
		return this.h({
			tagName: "#fragment",
			children: [
				this.h({
					tagName: "#comment",
					children: [`comment #${t.id} by ${t.author} on ${t.date}`]
				}),
				n,
				r
			]
		});
	}
	renderAltChunk(e) {
		if (!this.options.renderAltChunks) return null;
		var t = this.h({ tagName: "iframe" });
		return this.tasks.push(this.document.loadAltChunk(e.id, this.currentPart).then((e) => {
			t.srcdoc = e;
		})), t;
	}
	renderDrawing(e) {
		var t = this.toHTML(e, rr.html, "div");
		return t.style.display = "inline-block", t.style.position = "relative", t.style.textIndent = "0px", t;
	}
	renderImage(e) {
		let t = this.toHTML(e, rr.html, "img", []), n = e.cssStyle?.transform;
		if (e.srcRect && e.srcRect.some((e) => e != 0)) {
			var [r, i, a, o] = e.srcRect;
			n = `scale(${1 / (1 - r - a)}, ${1 / (1 - i - o)})`, t.style["clip-path"] = `rect(${(100 * i).toFixed(2)}% ${(100 * (1 - a)).toFixed(2)}% ${(100 * (1 - o)).toFixed(2)}% ${(100 * r).toFixed(2)}%)`;
		}
		return e.rotation && (n = `rotate(${e.rotation}deg) ${n ?? ""}`), t.style.transform = n?.trim(), this.document && this.tasks.push(this.document.loadDocumentImage(e.src, this.currentPart).then((e) => {
			t.src = e;
		})), t;
	}
	renderText(e) {
		return this.h(e.text);
	}
	renderDeletedText(e) {
		return this.options.renderChanges ? this.renderText(e) : null;
	}
	renderBreak(e) {
		return e.break == "textWrapping" ? this.h({ tagName: "br" }) : null;
	}
	renderInserted(e) {
		return this.options.renderChanges ? this.renderChange(e, "ins") : this.renderElements(e.children);
	}
	renderDeleted(e) {
		return this.options.renderChanges ? this.renderChange(e, "del") : null;
	}
	renderChange(e, t) {
		return this.renderContainer(e, t, { dateTime: e.date });
	}
	renderSymbol(e) {
		return this.h({
			tagName: "span",
			children: [String.fromCharCode(e.char)],
			style: { fontFamily: e.font }
		});
	}
	renderFootnoteReference(e) {
		return this.currentFootnoteIds.push(e.id), this.h({
			tagName: "sup",
			children: [`${this.currentFootnoteIds.length}`]
		});
	}
	renderEndnoteReference(e) {
		return this.currentEndnoteIds.push(e.id), this.h({
			tagName: "sup",
			children: [`${this.currentEndnoteIds.length}`]
		});
	}
	renderTab(e) {
		var t = this.h({
			tagName: "span",
			children: [" "]
		});
		if (this.options.experimental) {
			t.className = this.tabStopClass();
			var n = function(e, t) {
				for (var n = e.parent; n != null && n.type != t;) n = n.parent;
				return n;
			}(e, B.Paragraph)?.tabs;
			this.currentTabs.push({
				stops: n,
				span: t
			});
		}
		return t;
	}
	renderBookmarkStart(e) {
		return this.h({
			tagName: "span",
			id: e.name
		});
	}
	renderRun(e) {
		if (e.fieldRun) return null;
		let t = this.renderElements(e.children);
		e.verticalAlign && (t = [this.h({
			tagName: e.verticalAlign,
			children: this.renderElements(e.children)
		})]);
		let n = this.toHTML(e, rr.html, "span", t);
		return e.id && (n.id = e.id), n;
	}
	renderTable(e) {
		this.tableCellPositions.push(this.currentCellPosition), this.tableVerticalMerges.push(this.currentVerticalMerge), this.currentVerticalMerge = {}, this.currentCellPosition = {
			col: 0,
			row: 0
		};
		let t = [];
		return e.columns && t.push(this.renderTableColumns(e.columns)), t.push(...this.renderElements(e.children)), this.currentVerticalMerge = this.tableVerticalMerges.pop(), this.currentCellPosition = this.tableCellPositions.pop(), this.toHTML(e, rr.html, "table", t);
	}
	renderTableColumns(e) {
		let t = e.map((e) => this.h({
			tagName: "col",
			style: { width: e.width }
		}));
		return this.h({
			tagName: "colgroup",
			children: t
		});
	}
	renderTableRow(e) {
		this.currentCellPosition.col = 0;
		let t = [];
		return e.gridBefore && t.push(this.renderTableCellPlaceholder(e.gridBefore)), t.push(...this.renderElements(e.children)), e.gridAfter && t.push(this.renderTableCellPlaceholder(e.gridAfter)), this.currentCellPosition.row++, this.toHTML(e, rr.html, "tr", t);
	}
	renderTableCellPlaceholder(e) {
		return this.h({
			tagName: "td",
			colSpan: e,
			style: { border: "none" }
		});
	}
	renderTableCell(e) {
		let t = this.toHTML(e, rr.html, "td"), n = this.currentCellPosition.col;
		return e.verticalMerge ? e.verticalMerge == "restart" ? (this.currentVerticalMerge[n] = t, t.rowSpan = 1) : this.currentVerticalMerge[n] && (this.currentVerticalMerge[n].rowSpan += 1, t.style.display = "none") : this.currentVerticalMerge[n] = null, e.span && (t.colSpan = e.span), this.currentCellPosition.col += t.colSpan, t;
	}
	renderVmlPicture(e) {
		return this.renderContainer(e, "div");
	}
	renderVmlElement(e) {
		var t = this.h({
			ns: rr.svg,
			tagName: "svg",
			style: e.cssStyleText
		});
		let n = this.renderVmlChildElement(e);
		return e.imageHref?.id && this.tasks.push(this.document?.loadDocumentImage(e.imageHref.id, this.currentPart).then((e) => n.setAttribute("href", e))), t.appendChild(n), requestAnimationFrame(() => {
			let e = t.firstElementChild.getBBox();
			t.setAttribute("width", `${Math.ceil(e.x + e.width)}`), t.setAttribute("height", `${Math.ceil(e.y + e.height)}`);
		}), t;
	}
	renderVmlChildElement(e) {
		let t = this.createSvgElement(e.tagName);
		Object.entries(e.attrs).forEach(([e, n]) => t.setAttribute(e, n));
		for (let n of e.children) n.type == B.VmlElement ? t.appendChild(this.renderVmlChildElement(n)) : t.appendChild(...d(this.renderElement(n)));
		return t;
	}
	renderMmlRadical(e) {
		let t = e.children.find((e) => e.type == B.MmlBase);
		if (e.props?.hideDegree) return this.createMathMLElement("msqrt", null, this.renderElements([t]));
		let n = e.children.find((e) => e.type == B.MmlDegree);
		return this.createMathMLElement("mroot", null, this.renderElements([t, n]));
	}
	renderMmlDelimiter(e) {
		let t = [];
		return t.push(this.createMathMLElement("mo", null, [e.props.beginChar ?? "("])), t.push(...this.renderElements(e.children)), t.push(this.createMathMLElement("mo", null, [e.props.endChar ?? ")"])), this.createMathMLElement("mrow", null, t);
	}
	renderMmlNary(e) {
		let t = [], n = s(e.children, (e) => e.type), r = n[B.MmlSuperArgument], i = n[B.MmlSubArgument], a = r ? this.createMathMLElement("mo", null, d(this.renderElement(r))) : null, o = i ? this.createMathMLElement("mo", null, d(this.renderElement(i))) : null, c = this.createMathMLElement("mo", null, [e.props?.char ?? "∫"]);
		return a || o ? t.push(this.createMathMLElement("munderover", null, [
			c,
			o,
			a
		])) : a ? t.push(this.createMathMLElement("mover", null, [c, a])) : o ? t.push(this.createMathMLElement("munder", null, [c, o])) : t.push(c), t.push(...this.renderElements(n[B.MmlBase].children)), this.createMathMLElement("mrow", null, t);
	}
	renderMmlPreSubSuper(e) {
		let t = [], n = s(e.children, (e) => e.type), r = n[B.MmlSuperArgument], i = n[B.MmlSubArgument], a = r ? this.createMathMLElement("mo", null, d(this.renderElement(r))) : null, o = i ? this.createMathMLElement("mo", null, d(this.renderElement(i))) : null, c = this.createMathMLElement("mo", null);
		return t.push(this.createMathMLElement("msubsup", null, [
			c,
			o,
			a
		])), t.push(...this.renderElements(n[B.MmlBase].children)), this.createMathMLElement("mrow", null, t);
	}
	renderMmlGroupChar(e) {
		let t = e.props.verticalJustification === "bot" ? "mover" : "munder", n = this.renderContainerNS(e, rr.mathML, t);
		return e.props.char && n.appendChild(this.createMathMLElement("mo", null, [e.props.char])), n;
	}
	renderMmlBar(e) {
		let t = {};
		switch (e.props.position) {
			case "top":
				t.textDecoration = "overline";
				break;
			case "bottom": t.textDecoration = "underline";
		}
		return this.renderContainerNS(e, rr.mathML, "mrow", { style: t });
	}
	renderMmlRun(e) {
		return this.toHTML(e, rr.mathML, "ms");
	}
	renderMllList(e) {
		let t = this.renderElements(e.children).map((e) => this.createMathMLElement("mtr", null, [this.createMathMLElement("mtd", null, [e])]));
		return this.toHTML(e, rr.mathML, "mtable", t);
	}
	toH(e, t, n, r = null) {
		let { $lang: i, ...a } = e.cssStyle ?? {};
		return {
			ns: t,
			tagName: n,
			className: ar(e.className, e.styleName && this.processStyleName(e.styleName)),
			lang: i,
			style: a,
			children: r ?? this.renderElements(e.children)
		};
	}
	toHTML(e, t, n, r = null) {
		return this.h(this.toH(e, t, n, r));
	}
	findStyle(e) {
		return e && this.styleMap?.[e];
	}
	numberingClass(e, t) {
		return `${this.className}-num-${e}-${t}`;
	}
	tabStopClass() {
		return `${this.className}-tab-stop`;
	}
	styleToString(e, t, n = null) {
		let r = `${e} {\r
`;
		for (let e in t) e.startsWith("$") || (r += `  ${e}: ${t[e]};\r
`);
		return n && (r += n), r + "}\r\n";
	}
	numberingCounter(e, t) {
		return `${this.className}-num-${e}-${t}`;
	}
	levelTextToContent(e, t, n, r) {
		return `"${e.replace(/%\d*/g, (e) => {
			let t = parseInt(e.substring(1), 10) - 1;
			return `"counter(${this.numberingCounter(n, t)}, ${r})"`;
		})}${{
			tab: "\\9",
			space: "\\a0"
		}[t] ?? ""}"`;
	}
	numFormatToCssValue(e) {
		return {
			none: "none",
			bullet: "disc",
			decimal: "decimal",
			lowerLetter: "lower-alpha",
			upperLetter: "upper-alpha",
			lowerRoman: "lower-roman",
			upperRoman: "upper-roman",
			decimalZero: "decimal-leading-zero",
			aiueo: "katakana",
			aiueoFullWidth: "katakana",
			chineseCounting: "simp-chinese-informal",
			chineseCountingThousand: "simp-chinese-informal",
			chineseLegalSimplified: "simp-chinese-formal",
			chosung: "hangul-consonant",
			ideographDigital: "cjk-ideographic",
			ideographTraditional: "cjk-heavenly-stem",
			ideographLegalTraditional: "trad-chinese-formal",
			ideographZodiac: "cjk-earthly-branch",
			iroha: "katakana-iroha",
			irohaFullWidth: "katakana-iroha",
			japaneseCounting: "japanese-informal",
			japaneseDigitalTenThousand: "cjk-decimal",
			japaneseLegal: "japanese-formal",
			thaiNumbers: "thai",
			koreanCounting: "korean-hangul-formal",
			koreanDigital: "korean-hangul-formal",
			koreanDigital2: "korean-hanja-informal",
			hebrew1: "hebrew",
			hebrew2: "hebrew",
			hindiNumbers: "devanagari",
			ganada: "hangul",
			taiwaneseCounting: "cjk-ideographic",
			taiwaneseCountingThousand: "cjk-ideographic",
			taiwaneseDigital: "cjk-decimal"
		}[e] ?? e;
	}
	refreshTabStops() {
		this.options.experimental && setTimeout(() => {
			let e = er();
			for (let t of this.currentTabs) tr(t.span, t.stops, this.defaultTabSize, e);
		}, 500);
	}
	createElementNS(e, t, n, r) {
		return this.h({
			ns: e,
			tagName: t,
			children: r,
			...n
		});
	}
	createElement(e, t, n) {
		return this.createElementNS(rr.html, e, t, n);
	}
	createMathMLElement(e, t, n) {
		return this.createElementNS(rr.mathML, e, t, n);
	}
	createSvgElement(e, t, n) {
		return this.createElementNS(rr.svg, e, t, n);
	}
	later(e) {
		this.postRenderTasks.push(e);
	}
}, sr = {
	ignoreHeight: !1,
	ignoreWidth: !1,
	ignoreFonts: !1,
	breakPages: !0,
	debug: !1,
	experimental: !1,
	className: "docx",
	inWrapper: !0,
	hideWrapperOnPrint: !1,
	trimXmlDeclaration: !0,
	ignoreLastRenderedPageBreak: !0,
	renderHeaders: !0,
	renderFooters: !0,
	renderFootnotes: !0,
	renderEndnotes: !0,
	useBase64URL: !1,
	renderChanges: !1,
	renderComments: !1,
	renderAltChunks: !0,
	h: ir
};
async function cr(e, t) {
	let n = {
		...sr,
		...t
	};
	return await new or().render(e, n);
}
async function n(e, t, n, r) {
	let i = await function(e, t) {
		let n = {
			...sr,
			...t
		};
		return mt.load(e, new fn(n), n);
	}(e, r), a = await cr(i, r);
	n ??= t, n.innerHTML = "", t.innerHTML = "";
	for (let e of a) (e.nodeName === "STYLE" ? n : t).appendChild(e);
	return i;
}
// node_modules/xlsx/xlsx.mjs
var r = {};
r.version = "0.20.3";
var dr = 1200, fr = [
	874,
	932,
	936,
	949,
	950,
	1250,
	1251,
	1252,
	1253,
	1254,
	1255,
	1256,
	1257,
	1258,
	1e4
], pr = {
	0: 1252,
	1: 65001,
	2: 65001,
	77: 1e4,
	128: 932,
	129: 949,
	130: 1361,
	134: 936,
	136: 950,
	161: 1253,
	162: 1254,
	163: 1258,
	177: 1255,
	178: 1256,
	186: 1257,
	204: 1251,
	222: 874,
	238: 1250,
	255: 1252,
	69: 6969
}, mr = function(e) {
	fr.indexOf(e) != -1 && (pr[0] = e);
}, hr = function(e) {
	dr = e, mr(e);
};
function gr() {
	hr(1200), mr(1252);
}
function _r(e) {
	for (var t = [], n = 0, r = e.length; n < r; ++n) t[n] = e.charCodeAt(n);
	return t;
}
function ei(e) {
	for (var t = [], n = 0; n < e.length >> 1; ++n) t[n] = String.fromCharCode(e.charCodeAt(2 * n) + (e.charCodeAt(2 * n + 1) << 8));
	return t.join("");
}
function ti(e) {
	for (var t = [], n = 0; n < e.length >> 1; ++n) t[n] = String.fromCharCode(e.charCodeAt(2 * n + 1) + (e.charCodeAt(2 * n) << 8));
	return t.join("");
}
var ni = function(e) {
	var t = e.charCodeAt(0), n = e.charCodeAt(1);
	return t == 255 && n == 254 ? ei(e.slice(2)) : t == 254 && n == 255 ? ti(e.slice(2)) : t == 65279 ? e.slice(1) : e;
}, ri = function(e) {
	return String.fromCharCode(e);
}, ii = function(e) {
	return String.fromCharCode(e);
}, ai = null, oi = !0, si = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function ci(e) {
	for (var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0, l = 0; l < e.length;) n = e.charCodeAt(l++), a = n >> 2, r = e.charCodeAt(l++), o = (n & 3) << 4 | r >> 4, i = e.charCodeAt(l++), s = (r & 15) << 2 | i >> 6, c = i & 63, isNaN(r) ? s = c = 64 : isNaN(i) && (c = 64), t += si.charAt(a) + si.charAt(o) + si.charAt(s) + si.charAt(c);
	return t;
}
function li(e) {
	var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0, c = 0;
	if (e.slice(0, 5) == "data:") {
		var l = e.slice(0, 1024).indexOf(";base64,");
		l > -1 && (e = e.slice(l + 8));
	}
	e = e.replace(/[^\w\+\/\=]/g, "");
	for (var l = 0; l < e.length;) a = si.indexOf(e.charAt(l++)), o = si.indexOf(e.charAt(l++)), n = a << 2 | o >> 4, t += String.fromCharCode(n), s = si.indexOf(e.charAt(l++)), r = (o & 15) << 4 | s >> 2, s !== 64 && (t += String.fromCharCode(r)), c = si.indexOf(e.charAt(l++)), i = (s & 3) << 6 | c, c !== 64 && (t += String.fromCharCode(i));
	return t;
}
var H = typeof Buffer < "u" && typeof process < "u" && process.versions !== void 0 && !!process.versions.node, ui = /*#__PURE__*/ (function() {
	if (typeof Buffer < "u") {
		var e = !Buffer.from;
		if (!e) try {
			Buffer.from("foo", "utf8");
		} catch {
			e = !0;
		}
		return e ? function(e, t) {
			return t ? new Buffer(e, t) : new Buffer(e);
		} : Buffer.from.bind(Buffer);
	}
	return function() {};
})(), di = /*#__PURE__*/ (function() {
	if (typeof Buffer > "u") return !1;
	var e = ui([65, 0]);
	return e ? e.toString("utf16le").length == 1 : !1;
})();
function fi(e) {
	return H ? Buffer.alloc ? Buffer.alloc(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : Array(e);
}
function pi(e) {
	return H ? Buffer.allocUnsafe ? Buffer.allocUnsafe(e) : new Buffer(e) : typeof Uint8Array < "u" ? new Uint8Array(e) : Array(e);
}
var mi = function(e) {
	return H ? ui(e, "binary") : e.split("").map(function(e) {
		return e.charCodeAt(0) & 255;
	});
};
function hi(e) {
	if (Array.isArray(e)) return e.map(function(e) {
		return String.fromCharCode(e);
	}).join("");
	for (var t = [], n = 0; n < e.length; ++n) t[n] = String.fromCharCode(e[n]);
	return t.join("");
}
function gi(e) {
	if (typeof ArrayBuffer > "u") throw Error("Unsupported");
	if (e instanceof ArrayBuffer) return gi(new Uint8Array(e));
	for (var t = Array(e.length), n = 0; n < e.length; ++n) t[n] = e[n];
	return t;
}
var _i = H ? function(e) {
	return Buffer.concat(e.map(function(e) {
		return Buffer.isBuffer(e) ? e : ui(e);
	}));
} : function(e) {
	if (typeof Uint8Array < "u") {
		var t = 0, n = 0;
		for (t = 0; t < e.length; ++t) n += e[t].length;
		var r = new Uint8Array(n), i = 0;
		for (n = t = 0; t < e.length; n += i, ++t) i = e[t].length, e[t] instanceof Uint8Array ? r.set(e[t], n) : typeof e[t] == "string" ? r.set(new Uint8Array(mi(e[t])), n) : r.set(new Uint8Array(e[t]), n);
		return r;
	}
	return [].concat.apply([], e.map(function(e) {
		return Array.isArray(e) ? e : [].slice.call(e);
	}));
}, ea = /\u0000/g, ta = /[\u0001-\u0006]/g;
function na(e) {
	for (var t = "", n = e.length - 1; n >= 0;) t += e.charAt(n--);
	return t;
}
function ra(e, t) {
	var n = "" + e;
	return n.length >= t ? n : G("0", t - n.length) + n;
}
function ia(e, t) {
	var n = "" + e;
	return n.length >= t ? n : G(" ", t - n.length) + n;
}
function aa(e, t) {
	var n = "" + e;
	return n.length >= t ? n : n + G(" ", t - n.length);
}
var oa = 2 ** 32;
function sa(e, t) {
	return e > oa || e < -oa ? function(e, t) {
		var n = "" + Math.round(e);
		return n.length >= t ? n : G("0", t - n.length) + n;
	}(e, t) : function(e, t) {
		var n = "" + e;
		return n.length >= t ? n : G("0", t - n.length) + n;
	}(Math.round(e), t);
}
function ca(e, t) {
	return t ||= 0, e.length >= 7 + t && (e.charCodeAt(t) | 32) == 103 && (e.charCodeAt(t + 1) | 32) == 101 && (e.charCodeAt(t + 2) | 32) == 110 && (e.charCodeAt(t + 3) | 32) == 101 && (e.charCodeAt(t + 4) | 32) == 114 && (e.charCodeAt(t + 5) | 32) == 97 && (e.charCodeAt(t + 6) | 32) == 108;
}
var la = [
	["Sun", "Sunday"],
	["Mon", "Monday"],
	["Tue", "Tuesday"],
	["Wed", "Wednesday"],
	["Thu", "Thursday"],
	["Fri", "Friday"],
	["Sat", "Saturday"]
], ua = [
	[
		"J",
		"Jan",
		"January"
	],
	[
		"F",
		"Feb",
		"February"
	],
	[
		"M",
		"Mar",
		"March"
	],
	[
		"A",
		"Apr",
		"April"
	],
	[
		"M",
		"May",
		"May"
	],
	[
		"J",
		"Jun",
		"June"
	],
	[
		"J",
		"Jul",
		"July"
	],
	[
		"A",
		"Aug",
		"August"
	],
	[
		"S",
		"Sep",
		"September"
	],
	[
		"O",
		"Oct",
		"October"
	],
	[
		"N",
		"Nov",
		"November"
	],
	[
		"D",
		"Dec",
		"December"
	]
], U = {
	0: "General",
	1: "0",
	2: "0.00",
	3: "#,##0",
	4: "#,##0.00",
	9: "0%",
	10: "0.00%",
	11: "0.00E+00",
	12: "# ?/?",
	13: "# ??/??",
	14: "m/d/yy",
	15: "d-mmm-yy",
	16: "d-mmm",
	17: "mmm-yy",
	18: "h:mm AM/PM",
	19: "h:mm:ss AM/PM",
	20: "h:mm",
	21: "h:mm:ss",
	22: "m/d/yy h:mm",
	37: "#,##0 ;(#,##0)",
	38: "#,##0 ;[Red](#,##0)",
	39: "#,##0.00;(#,##0.00)",
	40: "#,##0.00;[Red](#,##0.00)",
	45: "mm:ss",
	46: "[h]:mm:ss",
	47: "mmss.0",
	48: "##0.0E+0",
	49: "@",
	56: "\"上午/下午 \"hh\"時\"mm\"分\"ss\"秒 \""
}, da = {
	5: 37,
	6: 38,
	7: 39,
	8: 40,
	23: 0,
	24: 0,
	25: 0,
	26: 0,
	27: 14,
	28: 14,
	29: 14,
	30: 14,
	31: 14,
	50: 14,
	51: 14,
	52: 14,
	53: 14,
	54: 14,
	55: 14,
	56: 14,
	57: 14,
	58: 14,
	59: 1,
	60: 2,
	61: 3,
	62: 4,
	67: 9,
	68: 10,
	69: 12,
	70: 13,
	71: 14,
	72: 14,
	73: 15,
	74: 16,
	75: 17,
	76: 20,
	77: 21,
	78: 22,
	79: 45,
	80: 46,
	81: 47,
	82: 0
}, fa = {
	5: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	63: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	6: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	64: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	7: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	65: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	8: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	66: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	41: "_(* #,##0_);_(* \\(#,##0\\);_(* \"-\"_);_(@_)",
	42: "_(\"$\"* #,##0_);_(\"$\"* \\(#,##0\\);_(\"$\"* \"-\"_);_(@_)",
	43: "_(* #,##0.00_);_(* \\(#,##0.00\\);_(* \"-\"??_);_(@_)",
	44: "_(\"$\"* #,##0.00_);_(\"$\"* \\(#,##0.00\\);_(\"$\"* \"-\"??_);_(@_)"
};
function pa(e, t, n) {
	for (var r = e < 0 ? -1 : 1, i = e * r, a = 0, o = 1, s = 0, c = 1, l = 0, u = 0, d = Math.floor(i); l < t && (d = Math.floor(i), s = d * o + a, u = d * l + c, !(i - d < 5e-8));) i = 1 / (i - d), a = o, o = s, c = l, l = u;
	if (u > t && (l > t ? (u = c, s = a) : (u = l, s = o)), !n) return [
		0,
		r * s,
		u
	];
	var f = Math.floor(r * s / u);
	return [
		f,
		r * s - f * u,
		u
	];
}
function ma(e, t, n) {
	if (e > 2958465 || e < 0) return null;
	e = function(e) {
		var t = e.toPrecision(16);
		if (t.indexOf("e") > -1) {
			var n = t.slice(0, t.indexOf("e"));
			return (n = n.indexOf(".") > -1 ? n.slice(0, n.slice(0, 2) == "0." ? 17 : 16) : n.slice(0, 15) + G("0", n.length - 15)) + t.slice(t.indexOf("e"));
		}
		var r = t.indexOf(".") > -1 ? t.slice(0, t.slice(0, 2) == "0." ? 17 : 16) : t.slice(0, 15) + G("0", t.length - 15);
		return Number(r);
	}(e);
	var r = e | 0, i = Math.floor(86400 * (e - r)), a = 0, o = [], s = {
		D: r,
		T: i,
		u: 86400 * (e - r) - i,
		y: 0,
		m: 0,
		d: 0,
		H: 0,
		M: 0,
		S: 0,
		q: 0
	};
	if (Math.abs(s.u) < 1e-6 && (s.u = 0), t && t.date1904 && (r += 1462), s.u > .9999 && (s.u = 0, ++i == 86400 && (s.T = i = 0, ++r, ++s.D)), r === 60) o = n ? [
		1317,
		10,
		29
	] : [
		1900,
		2,
		29
	], a = 3;
	else if (r === 0) o = n ? [
		1317,
		8,
		29
	] : [
		1900,
		1,
		0
	], a = 6;
	else {
		r > 60 && --r;
		var c = /* @__PURE__ */ new Date(1900, 0, 1);
		c.setDate(c.getDate() + r - 1), o = [
			c.getFullYear(),
			c.getMonth() + 1,
			c.getDate()
		], a = c.getDay(), r < 60 && (a = (a + 6) % 7), n && (a = function(e, t) {
			t[0] -= 581;
			var n = e.getDay();
			return e < 60 && (n = (n + 6) % 7), n;
		}(c, o));
	}
	return s.y = o[0], s.m = o[1], s.d = o[2], s.S = i % 60, i = Math.floor(i / 60), s.M = i % 60, i = Math.floor(i / 60), s.H = i, s.q = a, s;
}
function ha(e) {
	return e.indexOf(".") == -1 ? e : e.replace(/(?:\.0*|(\.\d*[1-9])0+)$/, "$1");
}
function ga(e) {
	var t;
	if (!isFinite(e)) return isNaN(e) ? "#NUM!" : "#DIV/0!";
	var n = Math.floor(Math.log(Math.abs(e)) * Math.LOG10E);
	return ha((t = (n >= -4 && n <= -1 ? e.toPrecision(10 + n) : Math.abs(n) <= 9 ? function(e) {
		var t = e < 0 ? 12 : 11, n = ha(e.toFixed(12));
		return n.length <= t || (n = e.toPrecision(10)).length <= t ? n : e.toExponential(5);
	}(e) : n === 10 ? e.toFixed(10).substr(0, 12) : function(e) {
		var t = ha(e.toFixed(11));
		return t.length > (e < 0 ? 12 : 11) || t === "0" || t === "-0" ? e.toPrecision(6) : t;
	}(e)).toUpperCase()).indexOf("E") == -1 ? t : t.replace(/(?:\.0*|(\.\d*[1-9])0+)[Ee]/, "$1E").replace(/(E[+-])(\d)$/, "$10$2"));
}
function _a(e, t) {
	switch (typeof e) {
		case "string": return e;
		case "boolean": return e ? "TRUE" : "FALSE";
		case "number": return (e | 0) === e ? e.toString(10) : ga(e);
		case "undefined": return "";
		case "object":
			if (e == null) return "";
			if (e instanceof Date) return ns(14, hs(e, t && t.date1904), t);
	}
	throw Error("unsupported value in General format: " + e);
}
function eo(e, t, n, r) {
	var i = "", a = 0, o = 0, s = n.y, c, l = 0;
	switch (e) {
		case 98: s = n.y + 543;
		case 121:
			switch (t.length) {
				case 1:
				case 2:
					c = s % 100, l = 2;
					break;
				default: c = s % 1e4, l = 4;
			}
			break;
		case 109:
			switch (t.length) {
				case 1:
				case 2:
					c = n.m, l = t.length;
					break;
				case 3: return ua[n.m - 1][1];
				case 5: return ua[n.m - 1][0];
				default: return ua[n.m - 1][2];
			}
			break;
		case 100:
			switch (t.length) {
				case 1:
				case 2:
					c = n.d, l = t.length;
					break;
				case 3: return la[n.q][0];
				default: return la[n.q][1];
			}
			break;
		case 104:
			switch (t.length) {
				case 1:
				case 2:
					c = 1 + (n.H + 11) % 12, l = t.length;
					break;
				default: throw "bad hour format: " + t;
			}
			break;
		case 72:
			switch (t.length) {
				case 1:
				case 2:
					c = n.H, l = t.length;
					break;
				default: throw "bad hour format: " + t;
			}
			break;
		case 77:
			switch (t.length) {
				case 1:
				case 2:
					c = n.M, l = t.length;
					break;
				default: throw "bad minute format: " + t;
			}
			break;
		case 115:
			if (t != "s" && t != "ss" && t != ".0" && t != ".00" && t != ".000") throw "bad second format: " + t;
			return n.u === 0 && (t == "s" || t == "ss") ? ra(n.S, t.length) : (o = r >= 2 ? r === 3 ? 1e3 : 100 : r === 1 ? 10 : 1, (a = Math.round(o * (n.S + n.u))) >= 60 * o && (a = 0), t === "s" ? a === 0 ? "0" : "" + a / o : (i = ra(a, 2 + r), t === "ss" ? i.substr(0, 2) : "." + i.substr(2, t.length - 1)));
		case 90:
			switch (t) {
				case "[h]":
				case "[hh]":
					c = n.D * 24 + n.H;
					break;
				case "[m]":
				case "[mm]":
					c = (n.D * 24 + n.H) * 60 + n.M;
					break;
				case "[s]":
				case "[ss]":
					c = ((n.D * 24 + n.H) * 60 + n.M) * 60 + (r == 0 ? Math.round(n.S + n.u) : n.S);
					break;
				default: throw "bad abstime format: " + t;
			}
			l = t.length === 3 ? 1 : 2;
			break;
		case 101: c = s, l = 1;
	}
	return l > 0 ? ra(c, l) : "";
}
function to(e) {
	if (e.length <= 3) return e;
	for (var t = e.length % 3, n = e.substr(0, t); t != e.length; t += 3) n += (n.length > 0 ? "," : "") + e.substr(t, 3);
	return n;
}
var no = /%/g;
function ro(e, t) {
	var n, r = e.indexOf("E") - e.indexOf(".") - 1;
	if (e.match(/^#+0.0E\+0$/)) {
		if (t == 0) return "0.0E+0";
		if (t < 0) return "-" + ro(e, -t);
		var i = e.indexOf(".");
		i === -1 && (i = e.indexOf("E"));
		var a = Math.floor(Math.log(t) * Math.LOG10E) % i;
		if (a < 0 && (a += i), (n = (t / 10 ** a).toPrecision(r + 1 + (i + a) % i)).indexOf("e") === -1) {
			var o = Math.floor(Math.log(t) * Math.LOG10E);
			for (n.indexOf(".") === -1 ? n = n.charAt(0) + "." + n.substr(1) + "E+" + (o - n.length + a) : n += "E+" + (o - a); n.substr(0, 2) === "0.";) n = n.charAt(0) + n.substr(2, i) + "." + n.substr(2 + i), n = n.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
			n = n.replace(/\+-/, "-");
		}
		n = n.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(e, t, n, r) {
			return t + n + r.substr(0, (i + a) % i) + "." + r.substr(a) + "E";
		});
	} else n = t.toExponential(r);
	return e.match(/E\+00$/) && n.match(/e[+-]\d$/) && (n = n.substr(0, n.length - 1) + "0" + n.charAt(n.length - 1)), e.match(/E\-/) && n.match(/e\+/) && (n = n.replace(/e\+/, "e")), n.replace("e", "E");
}
var io = /# (\?+)( ?)\/( ?)(\d+)/, ao = /^#*0*\.([0#]+)/, oo = /\)[^)]*[0#]/, so = /\(###\) ###\\?-####/;
function co(e) {
	for (var t = "", n, r = 0; r != e.length; ++r) switch (n = e.charCodeAt(r)) {
		case 35: break;
		case 63:
			t += " ";
			break;
		case 48:
			t += "0";
			break;
		default: t += String.fromCharCode(n);
	}
	return t;
}
function lo(e, t) {
	var n = 10 ** t;
	return "" + Math.round(e * n) / n;
}
function uo(e, t) {
	var n = e - Math.floor(e), r = 10 ** t;
	return t < ("" + Math.round(n * r)).length ? 0 : Math.round(n * r);
}
function fo(e, t, n) {
	if (e.charCodeAt(0) === 40 && !t.match(oo)) {
		var r = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
		return n >= 0 ? fo("n", r, n) : "(" + fo("n", r, -n) + ")";
	}
	if (t.charCodeAt(t.length - 1) === 44) return function(e, t, n) {
		for (var r = t.length - 1; t.charCodeAt(r - 1) === 44;) --r;
		return ho(e, t.substr(0, r), n / 10 ** (3 * (t.length - r)));
	}(e, t, n);
	if (t.indexOf("%") !== -1) return function(e, t, n) {
		var r = t.replace(no, ""), i = t.length - r.length;
		return ho(e, r, n * 10 ** (2 * i)) + G("%", i);
	}(e, t, n);
	if (t.indexOf("E") !== -1) return ro(t, n);
	if (t.charCodeAt(0) === 36) return "$" + fo(e, t.substr(t.charAt(1) == " " ? 2 : 1), n);
	var i, a, o, s, c = Math.abs(n), l = n < 0 ? "-" : "";
	if (t.match(/^00+$/)) return l + sa(c, t.length);
	if (t.match(/^[#?]+$/)) return (i = sa(n, 0)) === "0" && (i = ""), i.length > t.length ? i : co(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(io)) return function(e, t, n) {
		var r = parseInt(e[4], 10), i = Math.round(t * r), a = Math.floor(i / r), o = i - a * r;
		return n + (a === 0 ? "" : "" + a) + " " + (o === 0 ? G(" ", e[1].length + 1 + e[4].length) : ia(o, e[1].length) + e[2] + "/" + e[3] + ra(r, e[4].length));
	}(a, c, l);
	if (t.match(/^#+0+$/)) return l + sa(c, t.length - t.indexOf("0"));
	if (a = t.match(ao)) return i = lo(n, a[1].length).replace(/^([^\.]+)$/, "$1." + co(a[1])).replace(/\.$/, "." + co(a[1])).replace(/\.(\d*)$/, function(e, t) {
		return "." + t + G("0", co(a[1]).length - t.length);
	}), t.indexOf("0.") === -1 ? i.replace(/^0\./, ".") : i;
	if (t = t.replace(/^#+([0.])/, "$1"), a = t.match(/^(0*)\.(#*)$/)) return l + lo(c, a[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, a[1].length ? "0." : ".");
	if (a = t.match(/^#{1,3},##0(\.?)$/)) return l + to(sa(c, 0));
	if (a = t.match(/^#,##0\.([#0]*0)$/)) return n < 0 ? "-" + fo(e, t, -n) : to("" + (Math.floor(n) + function(e, t) {
		return +(t < ("" + Math.round((e - Math.floor(e)) * 10 ** t)).length);
	}(n, a[1].length))) + "." + ra(uo(n, a[1].length), a[1].length);
	if (a = t.match(/^#,#*,#0/)) return fo(e, t.replace(/^#,#*,/, ""), n);
	if (a = t.match(/^([0#]+)(\\?-([0#]+))+$/)) return i = na(fo(e, t.replace(/[\\-]/g, ""), n)), o = 0, na(na(t.replace(/\\/g, "")).replace(/[0#]/g, function(e) {
		return o < i.length ? i.charAt(o++) : e === "0" ? "0" : "";
	}));
	if (t.match(so)) return i = fo(e, "##########", n), "(" + i.substr(0, 3) + ") " + i.substr(3, 3) + "-" + i.substr(6);
	var u = "";
	if (a = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(a[4].length, 7), s = pa(c, 10 ** o - 1, !1), i = "" + l, (u = ho("n", a[1], s[1])).charAt(u.length - 1) == " " && (u = u.substr(0, u.length - 1) + "0"), i += u + a[2] + "/" + a[3], (u = aa(s[2], o)).length < a[4].length && (u = co(a[4].substr(a[4].length - u.length)) + u), i += u;
	if (a = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(Math.max(a[1].length, a[4].length), 7), s = pa(c, 10 ** o - 1, !0), l + (s[0] || (s[1] ? "" : "0")) + " " + (s[1] ? ia(s[1], o) + a[2] + "/" + a[3] + aa(s[2], o) : G(" ", 2 * o + 1 + a[2].length + a[3].length));
	if (a = t.match(/^[#0?]+$/)) return i = sa(n, 0), t.length <= i.length ? i : co(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(/^([#0?]+)\.([#0]+)$/)) {
		i = "" + n.toFixed(Math.min(a[2].length, 10)).replace(/([^0])0+$/, "$1"), o = i.indexOf(".");
		var d = t.indexOf(".") - o, f = t.length - i.length - d;
		return co(t.substr(0, d) + i + t.substr(t.length - f));
	}
	if (a = t.match(/^00,000\.([#0]*0)$/)) return o = uo(n, a[1].length), n < 0 ? "-" + fo(e, t, -n) : to(n < 0x7fffffff && n > -0x80000000 ? "" + (n >= 0 ? n | 0 : n - 1 | 0) : "" + Math.floor(n)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(e) {
		return "00," + (e.length < 3 ? ra(0, 3 - e.length) : "") + e;
	}) + "." + ra(o, a[1].length);
	switch (t) {
		case "###,##0.00": return fo(e, "#,##0.00", n);
		case "###,###":
		case "##,###":
		case "#,###":
			var p = to(sa(c, 0));
			return p === "0" ? "" : l + p;
		case "###,###.00": return fo(e, "###,##0.00", n).replace(/^0\./, ".");
		case "#,###.00": return fo(e, "#,##0.00", n).replace(/^0\./, ".");
	}
	throw Error("unsupported format |" + t + "|");
}
function po(e, t) {
	var n, r = e.indexOf("E") - e.indexOf(".") - 1;
	if (e.match(/^#+0.0E\+0$/)) {
		if (t == 0) return "0.0E+0";
		if (t < 0) return "-" + po(e, -t);
		var i = e.indexOf(".");
		i === -1 && (i = e.indexOf("E"));
		var a = Math.floor(Math.log(t) * Math.LOG10E) % i;
		if (a < 0 && (a += i), !(n = (t / 10 ** a).toPrecision(r + 1 + (i + a) % i)).match(/[Ee]/)) {
			var o = Math.floor(Math.log(t) * Math.LOG10E);
			n.indexOf(".") === -1 ? n = n.charAt(0) + "." + n.substr(1) + "E+" + (o - n.length + a) : n += "E+" + (o - a), n = n.replace(/\+-/, "-");
		}
		n = n.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function(e, t, n, r) {
			return t + n + r.substr(0, (i + a) % i) + "." + r.substr(a) + "E";
		});
	} else n = t.toExponential(r);
	return e.match(/E\+00$/) && n.match(/e[+-]\d$/) && (n = n.substr(0, n.length - 1) + "0" + n.charAt(n.length - 1)), e.match(/E\-/) && n.match(/e\+/) && (n = n.replace(/e\+/, "e")), n.replace("e", "E");
}
function mo(e, t, n) {
	if (e.charCodeAt(0) === 40 && !t.match(oo)) {
		var r = t.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
		return n >= 0 ? mo("n", r, n) : "(" + mo("n", r, -n) + ")";
	}
	if (t.charCodeAt(t.length - 1) === 44) return function(e, t, n) {
		for (var r = t.length - 1; t.charCodeAt(r - 1) === 44;) --r;
		return ho(e, t.substr(0, r), n / 10 ** (3 * (t.length - r)));
	}(e, t, n);
	if (t.indexOf("%") !== -1) return function(e, t, n) {
		var r = t.replace(no, ""), i = t.length - r.length;
		return ho(e, r, n * 10 ** (2 * i)) + G("%", i);
	}(e, t, n);
	if (t.indexOf("E") !== -1) return po(t, n);
	if (t.charCodeAt(0) === 36) return "$" + mo(e, t.substr(t.charAt(1) == " " ? 2 : 1), n);
	var i, a, o, s, c = Math.abs(n), l = n < 0 ? "-" : "";
	if (t.match(/^00+$/)) return l + ra(c, t.length);
	if (t.match(/^[#?]+$/)) return i = "" + n, n === 0 && (i = ""), i.length > t.length ? i : co(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(io)) return function(e, t, n) {
		return n + (t === 0 ? "" : "" + t) + G(" ", e[1].length + 2 + e[4].length);
	}(a, c, l);
	if (t.match(/^#+0+$/)) return l + ra(c, t.length - t.indexOf("0"));
	if (a = t.match(ao)) return i = ("" + n).replace(/^([^\.]+)$/, "$1." + co(a[1])).replace(/\.$/, "." + co(a[1])), i = i.replace(/\.(\d*)$/, function(e, t) {
		return "." + t + G("0", co(a[1]).length - t.length);
	}), t.indexOf("0.") === -1 ? i.replace(/^0\./, ".") : i;
	if (t = t.replace(/^#+([0.])/, "$1"), a = t.match(/^(0*)\.(#*)$/)) return l + ("" + c).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, a[1].length ? "0." : ".");
	if (a = t.match(/^#{1,3},##0(\.?)$/)) return l + to("" + c);
	if (a = t.match(/^#,##0\.([#0]*0)$/)) return n < 0 ? "-" + mo(e, t, -n) : to("" + n) + "." + G("0", a[1].length);
	if (a = t.match(/^#,#*,#0/)) return mo(e, t.replace(/^#,#*,/, ""), n);
	if (a = t.match(/^([0#]+)(\\?-([0#]+))+$/)) return i = na(mo(e, t.replace(/[\\-]/g, ""), n)), o = 0, na(na(t.replace(/\\/g, "")).replace(/[0#]/g, function(e) {
		return o < i.length ? i.charAt(o++) : e === "0" ? "0" : "";
	}));
	if (t.match(so)) return i = mo(e, "##########", n), "(" + i.substr(0, 3) + ") " + i.substr(3, 3) + "-" + i.substr(6);
	var u = "";
	if (a = t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(a[4].length, 7), s = pa(c, 10 ** o - 1, !1), i = "" + l, (u = ho("n", a[1], s[1])).charAt(u.length - 1) == " " && (u = u.substr(0, u.length - 1) + "0"), i += u + a[2] + "/" + a[3], (u = aa(s[2], o)).length < a[4].length && (u = co(a[4].substr(a[4].length - u.length)) + u), i += u;
	if (a = t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/)) return o = Math.min(Math.max(a[1].length, a[4].length), 7), s = pa(c, 10 ** o - 1, !0), l + (s[0] || (s[1] ? "" : "0")) + " " + (s[1] ? ia(s[1], o) + a[2] + "/" + a[3] + aa(s[2], o) : G(" ", 2 * o + 1 + a[2].length + a[3].length));
	if (a = t.match(/^[#0?]+$/)) return i = "" + n, t.length <= i.length ? i : co(t.substr(0, t.length - i.length)) + i;
	if (a = t.match(/^([#0]+)\.([#0]+)$/)) {
		i = "" + n.toFixed(Math.min(a[2].length, 10)).replace(/([^0])0+$/, "$1"), o = i.indexOf(".");
		var d = t.indexOf(".") - o, f = t.length - i.length - d;
		return co(t.substr(0, d) + i + t.substr(t.length - f));
	}
	if (a = t.match(/^00,000\.([#0]*0)$/)) return n < 0 ? "-" + mo(e, t, -n) : to("" + n).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function(e) {
		return "00," + (e.length < 3 ? ra(0, 3 - e.length) : "") + e;
	}) + "." + ra(0, a[1].length);
	switch (t) {
		case "###,###":
		case "##,###":
		case "#,###":
			var p = to("" + c);
			return p === "0" ? "" : l + p;
		default: if (t.match(/\.[0#?]*$/)) return mo(e, t.slice(0, t.lastIndexOf(".")), n) + co(t.slice(t.lastIndexOf(".")));
	}
	throw Error("unsupported format |" + t + "|");
}
function ho(e, t, n) {
	return (n | 0) === n ? mo(e, t, n) : fo(e, t, n);
}
var go = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
function _o(e) {
	for (var t = 0, n = "", r = ""; t < e.length;) switch (n = e.charAt(t)) {
		case "G":
			ca(e, t) && (t += 6), t++;
			break;
		case "\"":
			for (; e.charCodeAt(++t) !== 34 && t < e.length;);
			++t;
			break;
		case "\\":
		case "_":
			t += 2;
			break;
		case "@":
			++t;
			break;
		case "B":
		case "b": if (e.charAt(t + 1) === "1" || e.charAt(t + 1) === "2") return !0;
		case "M":
		case "D":
		case "Y":
		case "H":
		case "S":
		case "E":
		case "m":
		case "d":
		case "y":
		case "h":
		case "s":
		case "e":
		case "g": return !0;
		case "A":
		case "a":
		case "上":
			if (e.substr(t, 3).toUpperCase() === "A/P" || e.substr(t, 5).toUpperCase() === "AM/PM" || e.substr(t, 5).toUpperCase() === "上午/下午") return !0;
			++t;
			break;
		case "[":
			for (r = n; e.charAt(t++) !== "]" && t < e.length;) r += e.charAt(t);
			if (r.match(go)) return !0;
			break;
		case ".":
		case "0":
		case "#":
			for (; t < e.length && ("0#?.,E+-%".indexOf(n = e.charAt(++t)) > -1 || n == "\\" && e.charAt(t + 1) == "-" && "0#".indexOf(e.charAt(t + 2)) > -1););
			break;
		case "?":
			for (; e.charAt(++t) === n;);
			break;
		case "*":
			++t, (e.charAt(t) == " " || e.charAt(t) == "*") && ++t;
			break;
		case "(":
		case ")":
			++t;
			break;
		case "1":
		case "2":
		case "3":
		case "4":
		case "5":
		case "6":
		case "7":
		case "8":
		case "9":
			for (; t < e.length && "0123456789".indexOf(e.charAt(++t)) > -1;);
			break;
		default: ++t;
	}
	return !1;
}
var es = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
function ts(e, t) {
	if (t == null) return !1;
	var n = parseFloat(t[2]);
	switch (t[1]) {
		case "=":
			if (e == n) return !0;
			break;
		case ">":
			if (e > n) return !0;
			break;
		case "<":
			if (e < n) return !0;
			break;
		case "<>":
			if (e != n) return !0;
			break;
		case ">=":
			if (e >= n) return !0;
			break;
		case "<=": if (e <= n) return !0;
	}
	return !1;
}
function ns(e, t, n) {
	n ??= {};
	var r = "";
	switch (typeof e) {
		case "string":
			r = e == "m/d/yy" && n.dateNF ? n.dateNF : e;
			break;
		case "number": r = e == 14 && n.dateNF ? n.dateNF : (n.table == null ? U : n.table)[e], r ??= n.table && n.table[da[e]] || U[da[e]], r ??= fa[e] || "General";
	}
	if (ca(r, 0)) return _a(t, n);
	t instanceof Date && (t = hs(t, n.date1904));
	var i = function(e, t) {
		var n = function(e) {
			for (var t = [], n = !1, r = 0, i = 0; r < e.length; ++r) switch (e.charCodeAt(r)) {
				case 34:
					n = !n;
					break;
				case 95:
				case 42:
				case 92:
					++r;
					break;
				case 59: t[t.length] = e.substr(i, r - i), i = r + 1;
			}
			if (t[t.length] = e.substr(i), n === !0) throw Error("Format |" + e + "| unterminated string ");
			return t;
		}(e), r = n.length, i = n[r - 1].indexOf("@");
		if (r < 4 && i > -1 && --r, n.length > 4) throw Error("cannot find right format for |" + n.join("|") + "|");
		if (typeof t != "number") return [4, n.length === 4 || i > -1 ? n[n.length - 1] : "@"];
		switch (typeof t == "number" && !isFinite(t) && (t = 0), n.length) {
			case 1:
				n = i > -1 ? [
					"General",
					"General",
					"General",
					n[0]
				] : [
					n[0],
					n[0],
					n[0],
					"@"
				];
				break;
			case 2:
				n = i > -1 ? [
					n[0],
					n[0],
					n[0],
					n[1]
				] : [
					n[0],
					n[1],
					n[0],
					"@"
				];
				break;
			case 3: n = i > -1 ? [
				n[0],
				n[1],
				n[0],
				n[2]
			] : [
				n[0],
				n[1],
				n[2],
				"@"
			];
		}
		var a = t > 0 ? n[0] : t < 0 ? n[1] : n[2];
		if (n[0].indexOf("[") === -1 && n[1].indexOf("[") === -1) return [r, a];
		if (n[0].match(/\[[=<>]/) != null || n[1].match(/\[[=<>]/) != null) {
			var o = n[0].match(es), s = n[1].match(es);
			return ts(t, o) ? [r, n[0]] : ts(t, s) ? [r, n[1]] : [r, n[o != null && s != null ? 2 : 1]];
		}
		return [r, a];
	}(r, t);
	if (ca(i[1])) return _a(t, n);
	if (t === !0) t = "TRUE";
	else if (t === !1) t = "FALSE";
	else if (t === "" || t == null) return "";
	else if (isNaN(t) && i[1].indexOf("0") > -1) return "#NUM!";
	else if (!isFinite(t) && i[1].indexOf("0") > -1) return "#DIV/0!";
	return function(e, t, n, r) {
		for (var i = [], a = "", o = 0, s = "", c = "t", l, u, d, f = "H"; o < e.length;) switch (s = e.charAt(o)) {
			case "G":
				if (!ca(e, o)) throw Error("unrecognized character " + s + " in " + e);
				i[i.length] = {
					t: "G",
					v: "General"
				}, o += 7;
				break;
			case "\"":
				for (a = ""; (d = e.charCodeAt(++o)) !== 34 && o < e.length;) a += String.fromCharCode(d);
				i[i.length] = {
					t: "t",
					v: a
				}, ++o;
				break;
			case "\\":
				var p = e.charAt(++o), m = p === "(" || p === ")" ? p : "t";
				i[i.length] = {
					t: m,
					v: p
				}, ++o;
				break;
			case "_":
				i[i.length] = {
					t: "t",
					v: " "
				}, o += 2;
				break;
			case "@":
				i[i.length] = {
					t: "T",
					v: t
				}, ++o;
				break;
			case "B":
			case "b": if (e.charAt(o + 1) === "1" || e.charAt(o + 1) === "2") {
				if (l == null && (l = ma(t, n, e.charAt(o + 1) === "2")) == null) return "";
				i[i.length] = {
					t: "X",
					v: e.substr(o, 2)
				}, c = s, o += 2;
				break;
			}
			case "M":
			case "D":
			case "Y":
			case "H":
			case "S":
			case "E": s = s.toLowerCase();
			case "m":
			case "d":
			case "y":
			case "h":
			case "s":
			case "e":
			case "g":
				if (t < 0 || l == null && (l = ma(t, n)) == null) return "";
				for (a = s; ++o < e.length && e.charAt(o).toLowerCase() === s;) a += s;
				s === "m" && c.toLowerCase() === "h" && (s = "M"), s === "h" && (s = f), i[i.length] = {
					t: s,
					v: a
				}, c = s;
				break;
			case "A":
			case "a":
			case "上":
				var h = {
					t: s,
					v: s
				};
				if (l ??= ma(t, n), e.substr(o, 3).toUpperCase() === "A/P" ? (l != null && (h.v = l.H >= 12 ? e.charAt(o + 2) : s), h.t = "T", f = "h", o += 3) : e.substr(o, 5).toUpperCase() === "AM/PM" ? (l != null && (h.v = l.H >= 12 ? "PM" : "AM"), h.t = "T", o += 5, f = "h") : e.substr(o, 5).toUpperCase() === "上午/下午" ? (l != null && (h.v = l.H >= 12 ? "下午" : "上午"), h.t = "T", o += 5, f = "h") : (h.t = "t", ++o), l == null && h.t === "T") return "";
				i[i.length] = h, c = s;
				break;
			case "[":
				for (a = s; e.charAt(o++) !== "]" && o < e.length;) a += e.charAt(o);
				if (a.slice(-1) !== "]") throw "unterminated \"[\" block: |" + a + "|";
				if (a.match(go)) {
					if (l == null && (l = ma(t, n)) == null) return "";
					i[i.length] = {
						t: "Z",
						v: a.toLowerCase()
					}, c = a.charAt(1);
				} else a.indexOf("$") > -1 && (a = (a.match(/\$([^-\[\]]*)/) || [])[1] || "$", _o(e) || (i[i.length] = {
					t: "t",
					v: a
				}));
				break;
			case ".": if (l != null) {
				for (a = s; ++o < e.length && (s = e.charAt(o)) === "0";) a += s;
				i[i.length] = {
					t: "s",
					v: a
				};
				break;
			}
			case "0":
			case "#":
				for (a = s; ++o < e.length && "0#?.,E+-%".indexOf(s = e.charAt(o)) > -1;) a += s;
				i[i.length] = {
					t: "n",
					v: a
				};
				break;
			case "?":
				for (a = s; e.charAt(++o) === s;) a += s;
				i[i.length] = {
					t: s,
					v: a
				}, c = s;
				break;
			case "*":
				++o, (e.charAt(o) == " " || e.charAt(o) == "*") && ++o;
				break;
			case "(":
			case ")":
				i[i.length] = {
					t: r === 1 ? "t" : s,
					v: s
				}, ++o;
				break;
			case "1":
			case "2":
			case "3":
			case "4":
			case "5":
			case "6":
			case "7":
			case "8":
			case "9":
				for (a = s; o < e.length && "0123456789".indexOf(e.charAt(++o)) > -1;) a += e.charAt(o);
				i[i.length] = {
					t: "D",
					v: a
				};
				break;
			case " ":
				i[i.length] = {
					t: s,
					v: s
				}, ++o;
				break;
			case "$":
				i[i.length] = {
					t: "t",
					v: "$"
				}, ++o;
				break;
			default:
				if (",$-+/():!^&'~{}<>=€acfijklopqrtuvwxzP".indexOf(s) == -1) throw Error("unrecognized character " + s + " in " + e);
				i[i.length] = {
					t: "t",
					v: s
				}, ++o;
		}
		var g = 0, _ = 0, v;
		for (o = i.length - 1, c = "t"; o >= 0; --o) switch (i[o].t) {
			case "h":
			case "H":
				i[o].t = f, c = "h", g < 1 && (g = 1);
				break;
			case "s": (v = i[o].v.match(/\.0+$/)) && (_ = Math.max(_, v[0].length - 1), g = 4), g < 3 && (g = 3);
			case "d":
			case "y":
			case "e":
				c = i[o].t;
				break;
			case "M":
				c = i[o].t, g < 2 && (g = 2);
				break;
			case "m":
				c === "s" && (i[o].t = "M", g < 2 && (g = 2));
				break;
			case "Z": g < 1 && i[o].v.match(/[Hh]/) && (g = 1), g < 2 && i[o].v.match(/[Mm]/) && (g = 2), g < 3 && i[o].v.match(/[Ss]/) && (g = 3);
		}
		var y;
		switch (g) {
			case 1:
			case 2:
			case 3:
				l.u >= .5 && (l.u = 0, ++l.S), l.S >= 60 && (l.S = 0, ++l.M), l.M >= 60 && (l.M = 0, ++l.H), l.H >= 24 && (l.H = 0, ++l.D, y = ma(l.D), y.u = l.u, y.S = l.S, y.M = l.M, y.H = l.H, l = y);
				break;
			case 4:
				switch (_) {
					case 1:
						l.u = Math.round(l.u * 10) / 10;
						break;
					case 2:
						l.u = Math.round(l.u * 100) / 100;
						break;
					case 3: l.u = Math.round(l.u * 1e3) / 1e3;
				}
				l.u >= 1 && (l.u = 0, ++l.S), l.S >= 60 && (l.S = 0, ++l.M), l.M >= 60 && (l.M = 0, ++l.H), l.H >= 24 && (l.H = 0, ++l.D, y = ma(l.D), y.u = l.u, y.S = l.S, y.M = l.M, y.H = l.H, l = y);
		}
		var b = "", x;
		for (o = 0; o < i.length; ++o) switch (i[o].t) {
			case "X":
				i[o].v = "", i[o].t = ";";
				break;
			case "d":
			case "m":
			case "y":
			case "h":
			case "H":
			case "M":
			case "s":
			case "e":
			case "b":
			case "Z":
				i[o].v = eo(i[o].t.charCodeAt(0), i[o].v, l, _), i[o].t = "t";
				break;
			case "n":
			case "?":
				for (x = o + 1; i[x] != null && ((s = i[x].t) === "?" || s === "D" || (s === " " || s === "t") && i[x + 1] != null && (i[x + 1].t === "?" || i[x + 1].t === "t" && i[x + 1].v === "/") || i[o].t === "(" && (s === " " || s === "n" || s === ")") || s === "t" && (i[x].v === "/" || i[x].v === " " && i[x + 1] != null && i[x + 1].t == "?"));) i[o].v += i[x].v, i[x] = {
					v: "",
					t: ";"
				}, ++x;
				b += i[o].v, o = x - 1;
				break;
			case "G": i[o].t = "t", i[o].v = _a(t, n);
		}
		var S = "", C, w;
		if (b.length > 0) {
			b.charCodeAt(0) == 40 ? (C = t < 0 && b.charCodeAt(0) === 45 ? -t : t, w = ho("n", b, C)) : (C = t < 0 && r > 1 ? -t : t, w = ho("n", b, C), C < 0 && i[0] && i[0].t == "t" && (w = w.substr(1), i[0].v = "-" + i[0].v)), x = w.length - 1;
			var T = i.length;
			for (o = 0; o < i.length; ++o) if (i[o] != null && i[o].t != "t" && i[o].v.indexOf(".") > -1) {
				T = o;
				break;
			}
			var E = i.length;
			if (T === i.length && w.indexOf("E") === -1) {
				for (o = i.length - 1; o >= 0; --o) i[o] != null && "n?".indexOf(i[o].t) != -1 && (x >= i[o].v.length - 1 ? (x -= i[o].v.length, i[o].v = w.substr(x + 1, i[o].v.length)) : x < 0 ? i[o].v = "" : (i[o].v = w.substr(0, x + 1), x = -1), i[o].t = "t", E = o);
				x >= 0 && E < i.length && (i[E].v = w.substr(0, x + 1) + i[E].v);
			} else if (T !== i.length && w.indexOf("E") === -1) {
				for (x = w.indexOf(".") - 1, o = T; o >= 0; --o) if (i[o] != null && "n?".indexOf(i[o].t) != -1) {
					for (u = i[o].v.indexOf(".") > -1 && o === T ? i[o].v.indexOf(".") - 1 : i[o].v.length - 1, S = i[o].v.substr(u + 1); u >= 0; --u) x >= 0 && (i[o].v.charAt(u) === "0" || i[o].v.charAt(u) === "#") && (S = w.charAt(x--) + S);
					i[o].v = S, i[o].t = "t", E = o;
				}
				for (x >= 0 && E < i.length && (i[E].v = w.substr(0, x + 1) + i[E].v), x = w.indexOf(".") + 1, o = T; o < i.length; ++o) if (!(i[o] == null || "n?(".indexOf(i[o].t) == -1 && o !== T)) {
					for (u = i[o].v.indexOf(".") > -1 && o === T ? i[o].v.indexOf(".") + 1 : 0, S = i[o].v.substr(0, u); u < i[o].v.length; ++u) x < w.length && (S += w.charAt(x++));
					i[o].v = S, i[o].t = "t", E = o;
				}
			}
		}
		for (o = 0; o < i.length; ++o) i[o] != null && "n?".indexOf(i[o].t) > -1 && (C = r > 1 && t < 0 && o > 0 && i[o - 1].v === "-" ? -t : t, i[o].v = ho(i[o].t, i[o].v, C), i[o].t = "t");
		var D = "";
		for (o = 0; o !== i.length; ++o) i[o] != null && (D += i[o].v);
		return D;
	}(i[1], t, n, i[0]);
}
function rs() {
	U = function(e) {
		return e ||= {}, e[0] = "General", e[1] = "0", e[2] = "0.00", e[3] = "#,##0", e[4] = "#,##0.00", e[9] = "0%", e[10] = "0.00%", e[11] = "0.00E+00", e[12] = "# ?/?", e[13] = "# ??/??", e[14] = "m/d/yy", e[15] = "d-mmm-yy", e[16] = "d-mmm", e[17] = "mmm-yy", e[18] = "h:mm AM/PM", e[19] = "h:mm:ss AM/PM", e[20] = "h:mm", e[21] = "h:mm:ss", e[22] = "m/d/yy h:mm", e[37] = "#,##0 ;(#,##0)", e[38] = "#,##0 ;[Red](#,##0)", e[39] = "#,##0.00;(#,##0.00)", e[40] = "#,##0.00;[Red](#,##0.00)", e[45] = "mm:ss", e[46] = "[h]:mm:ss", e[47] = "mmss.0", e[48] = "##0.0E+0", e[49] = "@", e[56] = "\"上午/下午 \"hh\"時\"mm\"分\"ss\"秒 \"", e;
	}();
}
var is = {
	5: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	6: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	7: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	8: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	23: "General",
	24: "General",
	25: "General",
	26: "General",
	27: "m/d/yy",
	28: "m/d/yy",
	29: "m/d/yy",
	30: "m/d/yy",
	31: "m/d/yy",
	32: "h:mm:ss",
	33: "h:mm:ss",
	34: "h:mm:ss",
	35: "h:mm:ss",
	36: "m/d/yy",
	41: "_(* #,##0_);_(* (#,##0);_(* \"-\"_);_(@_)",
	42: "_(\"$\"* #,##0_);_(\"$\"* (#,##0);_(\"$\"* \"-\"_);_(@_)",
	43: "_(* #,##0.00_);_(* (#,##0.00);_(* \"-\"??_);_(@_)",
	44: "_(\"$\"* #,##0.00_);_(\"$\"* (#,##0.00);_(\"$\"* \"-\"??_);_(@_)",
	50: "m/d/yy",
	51: "m/d/yy",
	52: "m/d/yy",
	53: "m/d/yy",
	54: "m/d/yy",
	55: "m/d/yy",
	56: "m/d/yy",
	57: "m/d/yy",
	58: "m/d/yy",
	59: "0",
	60: "0.00",
	61: "#,##0",
	62: "#,##0.00",
	63: "\"$\"#,##0_);\\(\"$\"#,##0\\)",
	64: "\"$\"#,##0_);[Red]\\(\"$\"#,##0\\)",
	65: "\"$\"#,##0.00_);\\(\"$\"#,##0.00\\)",
	66: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
	67: "0%",
	68: "0.00%",
	69: "# ?/?",
	70: "# ??/??",
	71: "m/d/yy",
	72: "m/d/yy",
	73: "d-mmm-yy",
	74: "d-mmm",
	75: "mmm-yy",
	76: "h:mm",
	77: "h:mm:ss",
	78: "m/d/yy h:mm",
	79: "mm:ss",
	80: "[h]:mm:ss",
	81: "mmss.0"
}, as = /[dD]+|[mM]+|[yYeE]+|[Hh]+|[Ss]+/g, os = { "d.m": "d\\.m" };
function ss(e, t) {
	return function(e, t) {
		if (typeof t != "number") {
			t = +t || -1;
			for (var n = 0; n < 392; ++n) if (U[n] == null) t < 0 && (t = n);
			else if (U[n] == e) {
				t = n;
				break;
			}
			t < 0 && (t = 391);
		}
		return U[t] = e, t;
	}(os[e] || e, t);
}
var cs = /*#__PURE__*/ (function() {
	var e = {};
	e.version = "1.2.0";
	var t = function() {
		for (var e = 0, t = Array(256), n = 0; n != 256; ++n) e = n, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, e = e & 1 ? -306674912 ^ e >>> 1 : e >>> 1, t[n] = e;
		return typeof Int32Array < "u" ? new Int32Array(t) : t;
	}(), n = function(e) {
		var t = 0, n = 0, r = 0, i = typeof Int32Array < "u" ? /* @__PURE__ */ new Int32Array(4096) : Array(4096);
		for (r = 0; r != 256; ++r) i[r] = e[r];
		for (r = 0; r != 256; ++r) for (n = e[r], t = 256 + r; t < 4096; t += 256) n = i[t] = n >>> 8 ^ e[n & 255];
		var a = [];
		for (r = 1; r != 16; ++r) a[r - 1] = typeof Int32Array < "u" && typeof i.subarray == "function" ? i.subarray(r * 256, r * 256 + 256) : i.slice(r * 256, r * 256 + 256);
		return a;
	}(t), r = n[0], i = n[1], a = n[2], o = n[3], s = n[4], c = n[5], l = n[6], u = n[7], d = n[8], f = n[9], p = n[10], m = n[11], h = n[12], g = n[13], _ = n[14];
	return e.table = t, e.bstr = function(e, n) {
		for (var r = n ^ -1, i = 0, a = e.length; i < a;) r = r >>> 8 ^ t[(r ^ e.charCodeAt(i++)) & 255];
		return ~r;
	}, e.buf = function(e, n) {
		for (var v = n ^ -1, y = e.length - 15, b = 0; b < y;) v = _[e[b++] ^ v & 255] ^ g[e[b++] ^ v >> 8 & 255] ^ h[e[b++] ^ v >> 16 & 255] ^ m[e[b++] ^ v >>> 24] ^ p[e[b++]] ^ f[e[b++]] ^ d[e[b++]] ^ u[e[b++]] ^ l[e[b++]] ^ c[e[b++]] ^ s[e[b++]] ^ o[e[b++]] ^ a[e[b++]] ^ i[e[b++]] ^ r[e[b++]] ^ t[e[b++]];
		for (y += 15; b < y;) v = v >>> 8 ^ t[(v ^ e[b++]) & 255];
		return ~v;
	}, e.str = function(e, n) {
		for (var r = n ^ -1, i = 0, a = e.length, o = 0, s = 0; i < a;) (o = e.charCodeAt(i++)) < 128 ? r = r >>> 8 ^ t[(r ^ o) & 255] : o < 2048 ? (r = r >>> 8 ^ t[(r ^ (192 | o >> 6 & 31)) & 255], r = r >>> 8 ^ t[(r ^ (128 | o & 63)) & 255]) : o >= 55296 && o < 57344 ? (o = (o & 1023) + 64, s = e.charCodeAt(i++) & 1023, r = r >>> 8 ^ t[(r ^ (240 | o >> 8 & 7)) & 255], r = r >>> 8 ^ t[(r ^ (128 | o >> 2 & 63)) & 255], r = r >>> 8 ^ t[(r ^ (128 | s >> 6 & 15 | (o & 3) << 4)) & 255], r = r >>> 8 ^ t[(r ^ (128 | s & 63)) & 255]) : (r = r >>> 8 ^ t[(r ^ (224 | o >> 12 & 15)) & 255], r = r >>> 8 ^ t[(r ^ (128 | o >> 6 & 63)) & 255], r = r >>> 8 ^ t[(r ^ (128 | o & 63)) & 255]);
		return ~r;
	}, e;
})(), W = /*#__PURE__*/ (function() {
	var e = {};
	e.version = "1.2.2";
	function t(e, t) {
		for (var n = e.split("/"), r = t.split("/"), i = 0, a = 0, o = Math.min(n.length, r.length); i < o; ++i) {
			if (a = n[i].length - r[i].length) return a;
			if (n[i] != r[i]) return n[i] < r[i] ? -1 : 1;
		}
		return n.length - r.length;
	}
	function n(e) {
		if (e.charAt(e.length - 1) == "/") return e.slice(0, -1).indexOf("/") === -1 ? e : n(e.slice(0, -1));
		var t = e.lastIndexOf("/");
		return t === -1 ? e : e.slice(0, t + 1);
	}
	function r(e) {
		if (e.charAt(e.length - 1) == "/") return r(e.slice(0, -1));
		var t = e.lastIndexOf("/");
		return t === -1 ? e : e.slice(t + 1);
	}
	function i(e, t) {
		typeof t == "string" && (t = new Date(t));
		var n = t.getHours();
		n = n << 6 | t.getMinutes(), n = n << 5 | t.getSeconds() >>> 1, e.write_shift(2, n);
		var r = t.getFullYear() - 1980;
		r = r << 4 | t.getMonth() + 1, r = r << 5 | t.getDate(), e.write_shift(2, r);
	}
	function a(e) {
		dp(e, 0);
		for (var t = {}, n = 0; e.l <= e.length - 4;) {
			var r = e.read_shift(2), i = e.read_shift(2), a = e.l + i, o = {};
			switch (r) {
				case 21589:
					(n = e.read_shift(1)) & 1 && (o.mtime = e.read_shift(4)), i > 5 && (n & 2 && (o.atime = e.read_shift(4)), n & 4 && (o.ctime = e.read_shift(4))), o.mtime && (o.mt = /* @__PURE__ */ new Date(o.mtime * 1e3));
					break;
				case 1:
					var s = e.read_shift(4), c = e.read_shift(4);
					o.usz = c * 2 ** 32 + s, s = e.read_shift(4), c = e.read_shift(4), o.csz = c * 2 ** 32 + s;
			}
			e.l = a, t[r] = o;
		}
		return t;
	}
	var o;
	function s() {
		return o ||= ls;
	}
	function c(e, t) {
		if (e[0] == 80 && e[1] == 75) return et(e, t);
		if ((e[0] | 32) == 109 && (e[1] | 32) == 105) return function(e, t) {
			if (C(e.slice(0, 13)).toLowerCase() != "mime-version:") throw Error("Unsupported MAD header");
			var n = t && t.root || "", r = (H && Buffer.isBuffer(e) ? e.toString("binary") : C(e)).split("\r\n"), i = 0, a = "";
			for (i = 0; i < r.length; ++i) if (a = r[i], /^Content-Location:/i.test(a) && (a = a.slice(a.indexOf("file")), n ||= a.slice(0, a.lastIndexOf("/") + 1), a.slice(0, n.length) != n)) for (; n.length > 0 && (n = n.slice(0, n.length - 1), n = n.slice(0, n.lastIndexOf("/") + 1), a.slice(0, n.length) != n););
			var o = (r[1] || "").match(/boundary="(.*?)"/);
			if (!o) throw Error("MAD cannot find boundary");
			var s = "--" + (o[1] || ""), c = {
				FileIndex: [],
				FullPaths: []
			};
			m(c);
			var l, u = 0;
			for (i = 0; i < r.length; ++i) {
				var d = r[i];
				(d === s || d === s + "--") && (u++ && st(c, r.slice(l, i), n), l = i);
			}
			return c;
		}(e, t);
		if (e.length < 512) throw Error("CFB file size " + e.length + " < 512");
		var n = 3, r = 512, i = 0, a = 0, o = 0, s = 0, c = 0, p = [], h = e.slice(0, 512);
		dp(h, 0);
		var g = function(e) {
			if (e[e.l] == 80 && e[e.l + 1] == 75) return [0, 0];
			e.chk(y, "Header Signature: "), e.l += 16;
			var t = e.read_shift(2, "u");
			return [e.read_shift(2, "u"), t];
		}(h);
		switch (n = g[0]) {
			case 3:
				r = 512;
				break;
			case 4:
				r = 4096;
				break;
			case 0: if (g[1] == 0) return et(e, t);
			default: throw Error("Major Version: Expected 3 or 4 saw " + n);
		}
		r !== 512 && (h = e.slice(0, r), dp(h, 28));
		var _ = e.slice(0, r);
		(function(e, t) {
			var n = 9;
			switch (e.l += 2, n = e.read_shift(2)) {
				case 9:
					if (t != 3) throw Error("Sector Shift: Expected 9 saw " + n);
					break;
				case 12:
					if (t != 4) throw Error("Sector Shift: Expected 12 saw " + n);
					break;
				default: throw Error("Sector Shift: Expected 9 or 12 saw " + n);
			}
			e.chk("0600", "Mini Sector Shift: "), e.chk("000000000000", "Reserved: ");
		})(h, n);
		var b = h.read_shift(4, "i");
		if (n === 3 && b !== 0) throw Error("# Directory Sectors: Expected 0 saw " + b);
		h.l += 4, o = h.read_shift(4, "i"), h.l += 4, h.chk("00100000", "Mini Stream Cutoff Size: "), s = h.read_shift(4, "i"), i = h.read_shift(4, "i"), c = h.read_shift(4, "i"), a = h.read_shift(4, "i");
		for (var x = -1, S = 0; S < 109 && !((x = h.read_shift(4, "i")) < 0); ++S) p[S] = x;
		var w = function(e, t) {
			for (var n = Math.ceil(e.length / t) - 1, r = [], i = 1; i < n; ++i) r[i - 1] = e.slice(i * t, (i + 1) * t);
			return r[n - 1] = e.slice(n * t), r;
		}(e, r);
		u(c, a, w, r, p);
		var T = function(e, t, n, r) {
			var i = e.length, a = [], o = [], s = [], c = [], l = r - 1, u = 0, d = 0, f = 0, p = 0;
			for (u = 0; u < i; ++u) if (s = [], (f = u + t) >= i && (f -= i), !o[f]) {
				c = [];
				var m = [];
				for (d = f; d >= 0;) {
					m[d] = !0, o[d] = !0, s[s.length] = d, c.push(e[d]);
					var h = n[Math.floor(d * 4 / r)];
					if (p = d * 4 & l, r < 4 + p) throw Error("FAT boundary crossed: " + d + " 4 " + r);
					if (!e[h] || (d = rp(e[h], p), m[d])) break;
				}
				a[f] = {
					nodes: s,
					data: md([c])
				};
			}
			return a;
		}(w, o, p, r);
		o < T.length && (T[o].name = "!Directory"), i > 0 && s !== v && (T[s].name = "!MiniFAT"), T[p[0]].name = "!FAT", T.fat_addrs = p, T.ssz = r;
		var E = {}, D = [], O = [], k = [];
		(function(e, t, n, r, i, a, o, s) {
			for (var c = 0, u = r.length ? 2 : 0, p = t[e].data, m = 0, h = 0, g; m < p.length; m += 128) {
				var _ = p.slice(m, m + 128);
				dp(_, 64), h = _.read_shift(2), g = gd(_, 0, h - u), r.push(g);
				var y = {
					name: g,
					type: _.read_shift(1),
					color: _.read_shift(1),
					L: _.read_shift(4, "i"),
					R: _.read_shift(4, "i"),
					C: _.read_shift(4, "i"),
					clsid: _.read_shift(16),
					state: _.read_shift(4, "i"),
					start: 0,
					size: 0
				};
				_.read_shift(2) + _.read_shift(2) + _.read_shift(2) + _.read_shift(2) !== 0 && (y.ct = f(_, _.l - 8)), _.read_shift(2) + _.read_shift(2) + _.read_shift(2) + _.read_shift(2) !== 0 && (y.mt = f(_, _.l - 8)), y.start = _.read_shift(4, "i"), y.size = _.read_shift(4, "i"), y.size < 0 && y.start < 0 && (y.size = y.type = 0, y.start = v, y.name = ""), y.type === 5 ? (c = y.start, i > 0 && c !== v && (t[c].name = "!StreamData")) : y.size >= 4096 ? (y.storage = "fat", t[y.start] === void 0 && (t[y.start] = d(n, y.start, t.fat_addrs, t.ssz)), t[y.start].name = y.name, y.content = t[y.start].data.slice(0, y.size)) : (y.storage = "minifat", y.size < 0 ? y.size = 0 : c !== v && y.start !== v && t[c] && (y.content = l(y, t[c].data, (t[s] || {}).data))), y.content && dp(y.content, 0), a[g] = y, o.push(y);
			}
		})(o, T, w, D, i, E, O, s), function(e, t, n) {
			for (var r = 0, i = 0, a = 0, o = 0, s = 0, c = n.length, l = [], u = []; r < c; ++r) l[r] = u[r] = r, t[r] = n[r];
			for (; s < u.length; ++s) r = u[s], i = e[r].L, a = e[r].R, o = e[r].C, l[r] === r && (i !== -1 && l[i] !== i && (l[r] = l[i]), a !== -1 && l[a] !== a && (l[r] = l[a])), o !== -1 && (l[o] = r), i !== -1 && r != l[r] && (l[i] = l[r], u.lastIndexOf(i) < s && u.push(i)), a !== -1 && r != l[r] && (l[a] = l[r], u.lastIndexOf(a) < s && u.push(a));
			for (r = 1; r < c; ++r) l[r] === r && (a !== -1 && l[a] !== a ? l[r] = l[a] : i !== -1 && l[i] !== i && (l[r] = l[i]));
			for (r = 1; r < c; ++r) if (e[r].type !== 0) {
				if ((s = r) != l[s]) do
					s = l[s], t[r] = t[s] + "/" + t[r];
				while (s !== 0 && l[s] !== -1 && s != l[s]);
				l[r] = -1;
			}
			for (t[0] += "/", r = 1; r < c; ++r) e[r].type !== 2 && (t[r] += "/");
		}(O, k, D), D.shift();
		var A = {
			FileIndex: O,
			FullPaths: k
		};
		return t && t.raw && (A.raw = {
			header: _,
			sectors: w
		}), A;
	}
	function l(e, t, n) {
		for (var r = e.start, i = e.size, a = [], o = r; n && i > 0 && o >= 0;) a.push(t.slice(o * _, o * _ + _)), i -= _, o = rp(n, o * 4);
		return a.length === 0 ? pp(0) : _i(a).slice(0, e.size);
	}
	function u(e, t, n, r, i) {
		var a = v;
		if (e === v) {
			if (t !== 0) throw Error("DIFAT chain shorter than expected");
		} else if (e !== -1) {
			var o = n[e], s = (r >>> 2) - 1;
			if (!o) return;
			for (var c = 0; c < s && (a = rp(o, c * 4)) !== v; ++c) i.push(a);
			t >= 1 && u(rp(o, r - 4), t - 1, n, r, i);
		}
	}
	function d(e, t, n, r, i) {
		var a = [], o = [];
		i ||= [];
		var s = r - 1, c = 0, l = 0;
		for (c = t; c >= 0;) {
			i[c] = !0, a[a.length] = c, o.push(e[c]);
			var u = n[Math.floor(c * 4 / r)];
			if (l = c * 4 & s, r < 4 + l) throw Error("FAT boundary crossed: " + c + " 4 " + r);
			if (!e[u]) break;
			c = rp(e[u], l);
		}
		return {
			nodes: a,
			data: md([o])
		};
	}
	function f(e, t) {
		return /* @__PURE__ */ new Date((np(e, t + 4) / 1e7 * 2 ** 32 + np(e, t) / 1e7 - 0x2b6109100) * 1e3);
	}
	function p(e, t) {
		return s(), c(o.readFileSync(e), t);
	}
	function m(e, t) {
		var n = t || {}, r = n.root || "Root Entry";
		if (e.FullPaths ||= [], e.FileIndex ||= [], e.FullPaths.length !== e.FileIndex.length) throw Error("inconsistent CFB structure");
		e.FullPaths.length === 0 && (e.FullPaths[0] = r + "/", e.FileIndex[0] = {
			name: r,
			type: 5
		}), n.CLSID && (e.FileIndex[0].clsid = n.CLSID), function(e) {
			var t = "\u0001Sh33tJ5";
			if (!W.find(e, "/" + t)) {
				var n = pp(4);
				n[0] = 55, n[1] = n[3] = 50, n[2] = 54, e.FileIndex.push({
					name: t,
					type: 2,
					content: n,
					size: 4,
					L: 69,
					R: 69,
					C: 69
				}), e.FullPaths.push(e.FullPaths[0] + t), h(e);
			}
		}(e);
	}
	function h(e, i) {
		m(e);
		for (var a = !1, o = !1, s = e.FullPaths.length - 1; s >= 0; --s) {
			var c = e.FileIndex[s];
			switch (c.type) {
				case 0:
					o ? a = !0 : (e.FileIndex.pop(), e.FullPaths.pop());
					break;
				case 1:
				case 2:
				case 5:
					o = !0, isNaN(c.R * c.L * c.C) && (a = !0), c.R > -1 && c.L > -1 && c.R == c.L && (a = !0);
					break;
				default: a = !0;
			}
		}
		if (a || i) {
			var l = /* @__PURE__ */ new Date(1987, 1, 19), u = 0, d = Object.create ? Object.create(null) : {}, f = [];
			for (s = 0; s < e.FullPaths.length; ++s) d[e.FullPaths[s]] = !0, e.FileIndex[s].type !== 0 && f.push([e.FullPaths[s], e.FileIndex[s]]);
			for (s = 0; s < f.length; ++s) {
				var p = n(f[s][0]);
				for (o = d[p]; !o;) {
					for (; n(p) && !d[n(p)];) p = n(p);
					f.push([p, {
						name: r(p).replace("/", ""),
						type: 1,
						clsid: x,
						ct: l,
						mt: l,
						content: null
					}]), d[p] = !0, p = n(f[s][0]), o = d[p];
				}
			}
			for (f.sort(function(e, n) {
				return t(e[0], n[0]);
			}), e.FullPaths = [], e.FileIndex = [], s = 0; s < f.length; ++s) e.FullPaths[s] = f[s][0], e.FileIndex[s] = f[s][1];
			for (s = 0; s < f.length; ++s) {
				var h = e.FileIndex[s], g = e.FullPaths[s];
				if (h.name = r(g).replace("/", ""), h.L = h.R = h.C = -(h.color = 1), h.size = h.content ? h.content.length : 0, h.start = 0, h.clsid = h.clsid || x, s === 0) h.C = f.length > 1 ? 1 : -1, h.size = 0, h.type = 5;
				else if (g.slice(-1) == "/") {
					for (u = s + 1; u < f.length && n(e.FullPaths[u]) != g; ++u);
					for (h.C = u >= f.length ? -1 : u, u = s + 1; u < f.length && n(e.FullPaths[u]) != n(g); ++u);
					h.R = u >= f.length ? -1 : u, h.type = 1;
				} else n(e.FullPaths[s + 1] || "") == n(g) && (h.R = s + 1), h.type = 2;
			}
		}
	}
	function g(e, t) {
		var n = t || {};
		if (n.fileType == "mad") return function(e, t) {
			var n = t || {}, r = n.boundary || "SheetJS";
			r = "------=" + r;
			for (var i = [
				"MIME-Version: 1.0",
				"Content-Type: multipart/related; boundary=\"" + r.slice(2) + "\"",
				"",
				"",
				""
			], a = e.FullPaths[0], o = a, s = e.FileIndex[0], c = 1; c < e.FullPaths.length; ++c) if (o = e.FullPaths[c].slice(a.length), (s = e.FileIndex[c]).size && s.content && o != "\u0001Sh33tJ5") {
				o = o.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF]/g, function(e) {
					return "_x" + e.charCodeAt(0).toString(16) + "_";
				}).replace(/[\u0080-\uFFFF]/g, function(e) {
					return "_u" + e.charCodeAt(0).toString(16) + "_";
				});
				for (var l = s.content, u = H && Buffer.isBuffer(l) ? l.toString("binary") : C(l), d = 0, f = Math.min(1024, u.length), p = 0, m = 0; m <= f; ++m) (p = u.charCodeAt(m)) >= 32 && p < 128 && ++d;
				var h = d >= f * 4 / 5;
				i.push(r), i.push("Content-Location: " + (n.root || "file:///C:/SheetJS/") + o), i.push("Content-Transfer-Encoding: " + (h ? "quoted-printable" : "base64")), i.push("Content-Type: " + rt(s, o)), i.push(""), i.push(h ? at(u) : it(u));
			}
			return i.push(r + "--\r\n"), i.join("\r\n");
		}(e, n);
		if (h(e), n.fileType === "zip") return function(e, t) {
			var n = t || {}, r = [], a = [], o = pp(1), s = n.compression ? 8 : 0, c = 0, l = 0, u = 0, d = 0, f = e.FullPaths[0], p = f, m = e.FileIndex[0], h = [], g = 0;
			for (c = 1; c < e.FullPaths.length; ++c) if (p = e.FullPaths[c].slice(f.length), !(!(m = e.FileIndex[c]).size || !m.content || Array.isArray(m.content) && m.content.length == 0 || p == "\u0001Sh33tJ5")) {
				var _ = u, v = pp(p.length);
				for (l = 0; l < p.length; ++l) v.write_shift(1, p.charCodeAt(l) & 127);
				v = v.slice(0, v.l), h[d] = typeof m.content == "string" ? cs.bstr(m.content, 0) : cs.buf(m.content, 0);
				var y = typeof m.content == "string" ? mi(m.content) : m.content;
				s == 8 && (y = E(y)), (o = pp(30)).write_shift(4, 67324752), o.write_shift(2, 20), o.write_shift(2, 0), o.write_shift(2, s), m.mt ? i(o, m.mt) : o.write_shift(4, 0), o.write_shift(-4, h[d]), o.write_shift(4, y.length), o.write_shift(4, m.content.length), o.write_shift(2, v.length), o.write_shift(2, 0), u += o.length, r.push(o), u += v.length, r.push(v), u += y.length, r.push(y), (o = pp(46)).write_shift(4, 33639248), o.write_shift(2, 0), o.write_shift(2, 20), o.write_shift(2, 0), o.write_shift(2, s), o.write_shift(4, 0), o.write_shift(-4, h[d]), o.write_shift(4, y.length), o.write_shift(4, m.content.length), o.write_shift(2, v.length), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(4, 0), o.write_shift(4, _), g += o.l, a.push(o), g += v.length, a.push(v), ++d;
			}
			return (o = pp(22)).write_shift(4, 0x6054b50), o.write_shift(2, 0), o.write_shift(2, 0), o.write_shift(2, d), o.write_shift(2, d), o.write_shift(4, g), o.write_shift(4, u), o.write_shift(2, 0), _i([
				_i(r),
				_i(a),
				o
			]);
		}(e, n);
		var r = (function(e) {
			for (var t = 0, n = 0, r = 0; r < e.FileIndex.length; ++r) {
				var i = e.FileIndex[r];
				if (i.content) {
					var a = i.content.length;
					a > 0 && (a < 4096 ? t += a + 63 >> 6 : n += a + 511 >> 9);
				}
			}
			for (var o = e.FullPaths.length + 3 >> 2, s = t + 7 >> 3, c = t + 127 >> 7, l = s + n + o + c, u = l + 127 >> 7, d = u <= 109 ? 0 : Math.ceil((u - 109) / 127); l + u + d + 127 >> 7 > u;) d = ++u <= 109 ? 0 : Math.ceil((u - 109) / 127);
			var f = [
				1,
				d,
				u,
				c,
				o,
				n,
				t,
				0
			];
			return e.FileIndex[0].size = t << 6, f[7] = (e.FileIndex[0].start = f[0] + f[1] + f[2] + f[3] + f[4] + f[5]) + (f[6] + 7 >> 3), f;
		})(e), a = pp(r[7] << 9), o = 0, s = 0;
		for (o = 0; o < 8; ++o) a.write_shift(1, b[o]);
		for (o = 0; o < 8; ++o) a.write_shift(2, 0);
		for (a.write_shift(2, 62), a.write_shift(2, 3), a.write_shift(2, 65534), a.write_shift(2, 9), a.write_shift(2, 6), o = 0; o < 3; ++o) a.write_shift(2, 0);
		for (a.write_shift(4, 0), a.write_shift(4, r[2]), a.write_shift(4, r[0] + r[1] + r[2] + r[3] - 1), a.write_shift(4, 0), a.write_shift(4, 4096), a.write_shift(4, r[3] ? r[0] + r[1] + r[2] - 1 : v), a.write_shift(4, r[3]), a.write_shift(-4, r[1] ? r[0] - 1 : v), a.write_shift(4, r[1]), o = 0; o < 109; ++o) a.write_shift(-4, o < r[2] ? r[1] + o : -1);
		if (r[1]) for (s = 0; s < r[1]; ++s) {
			for (; o < 236 + s * 127; ++o) a.write_shift(-4, o < r[2] ? r[1] + o : -1);
			a.write_shift(-4, s === r[1] - 1 ? v : s + 1);
		}
		var c = function(e) {
			for (s += e; o < s - 1; ++o) a.write_shift(-4, o + 1);
			e && (++o, a.write_shift(-4, v));
		};
		for (s = o = 0, s += r[1]; o < s; ++o) a.write_shift(-4, S.DIFSECT);
		for (s += r[2]; o < s; ++o) a.write_shift(-4, S.FATSECT);
		c(r[3]), c(r[4]);
		for (var l = 0, u = 0, d = e.FileIndex[0]; l < e.FileIndex.length; ++l) (d = e.FileIndex[l]).content && ((u = d.content.length) < 4096 || (d.start = s, c(u + 511 >> 9)));
		for (c(r[6] + 7 >> 3); a.l & 511;) a.write_shift(-4, S.ENDOFCHAIN);
		for (l = s = o = 0; l < e.FileIndex.length; ++l) (d = e.FileIndex[l]).content && (!(u = d.content.length) || u >= 4096 || (d.start = s, c(u + 63 >> 6)));
		for (; a.l & 511;) a.write_shift(-4, S.ENDOFCHAIN);
		for (o = 0; o < r[4] << 2; ++o) {
			var f = e.FullPaths[o];
			if (!f || f.length === 0) {
				for (l = 0; l < 17; ++l) a.write_shift(4, 0);
				for (l = 0; l < 3; ++l) a.write_shift(4, -1);
				for (l = 0; l < 12; ++l) a.write_shift(4, 0);
			} else {
				d = e.FileIndex[o], o === 0 && (d.start = d.size ? d.start - 1 : v);
				var p = o === 0 && n.root || d.name;
				if (p.length > 31 && (console.error("Name " + p + " will be truncated to " + p.slice(0, 31)), p = p.slice(0, 31)), u = 2 * (p.length + 1), a.write_shift(64, p, "utf16le"), a.write_shift(2, u), a.write_shift(1, d.type), a.write_shift(1, d.color), a.write_shift(-4, d.L), a.write_shift(-4, d.R), a.write_shift(-4, d.C), d.clsid) a.write_shift(16, d.clsid, "hex");
				else for (l = 0; l < 4; ++l) a.write_shift(4, 0);
				a.write_shift(4, d.state || 0), a.write_shift(4, 0), a.write_shift(4, 0), a.write_shift(4, 0), a.write_shift(4, 0), a.write_shift(4, d.start), a.write_shift(4, d.size), a.write_shift(4, 0);
			}
		}
		for (o = 1; o < e.FileIndex.length; ++o) if ((d = e.FileIndex[o]).size >= 4096) {
			if (a.l = d.start + 1 << 9, H && Buffer.isBuffer(d.content)) d.content.copy(a, a.l, 0, d.size), a.l += d.size + 511 & -512;
			else {
				for (l = 0; l < d.size; ++l) a.write_shift(1, d.content[l]);
				for (; l & 511; ++l) a.write_shift(1, 0);
			}
		}
		for (o = 1; o < e.FileIndex.length; ++o) if ((d = e.FileIndex[o]).size > 0 && d.size < 4096) {
			if (H && Buffer.isBuffer(d.content)) d.content.copy(a, a.l, 0, d.size), a.l += d.size + 63 & -64;
			else {
				for (l = 0; l < d.size; ++l) a.write_shift(1, d.content[l]);
				for (; l & 63; ++l) a.write_shift(1, 0);
			}
		}
		if (H) a.l = a.length;
		else for (; a.l < a.length;) a.write_shift(1, 0);
		return a;
	}
	var _ = 64, v = -2, y = "d0cf11e0a1b11ae1", b = [
		208,
		207,
		17,
		224,
		161,
		177,
		26,
		225
	], x = "00000000000000000000000000000000", S = {
		MAXREGSECT: -6,
		DIFSECT: -4,
		FATSECT: -3,
		ENDOFCHAIN: v,
		FREESECT: -1,
		HEADER_SIGNATURE: y,
		HEADER_MINOR_VERSION: "3e00",
		MAXREGSID: -6,
		NOSTREAM: -1,
		HEADER_CLSID: x,
		EntryTypes: [
			"unknown",
			"storage",
			"stream",
			"lockbytes",
			"property",
			"root"
		]
	};
	function C(e) {
		for (var t = Array(e.length), n = 0; n < e.length; ++n) t[n] = String.fromCharCode(e[n]);
		return t.join("");
	}
	var w;
	function T(e, t) {
		if (!w) return ge(e, t);
		var n = new w.InflateRaw(), r = n._processChunk(e.slice(e.l), n._finishFlushFlag);
		return e.l += n.bytesRead, r;
	}
	function E(e) {
		return w ? w.deflateRawSync(e) : le(e);
	}
	var D = [
		16,
		17,
		18,
		0,
		8,
		7,
		9,
		6,
		10,
		5,
		11,
		4,
		12,
		3,
		13,
		2,
		14,
		1,
		15
	], O = [
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		13,
		15,
		17,
		19,
		23,
		27,
		31,
		35,
		43,
		51,
		59,
		67,
		83,
		99,
		115,
		131,
		163,
		195,
		227,
		258
	], k = [
		1,
		2,
		3,
		4,
		5,
		7,
		9,
		13,
		17,
		25,
		33,
		49,
		65,
		97,
		129,
		193,
		257,
		385,
		513,
		769,
		1025,
		1537,
		2049,
		3073,
		4097,
		6145,
		8193,
		12289,
		16385,
		24577
	];
	function A(e) {
		var t = (e << 1 | e << 11) & 139536 | (e << 5 | e << 15) & 558144;
		return (t >> 16 | t >> 8 | t) & 255;
	}
	for (var j = typeof Uint8Array < "u", M = j ? /* @__PURE__ */ new Uint8Array(256) : [], N = 0; N < 256; ++N) M[N] = A(N);
	function P(e, t) {
		var n = M[e & 255];
		return t <= 8 ? n >>> 8 - t : (n = n << 8 | M[e >> 8 & 255], t <= 16 ? n >>> 16 - t : (n = n << 8 | M[e >> 16 & 255]) >>> 24 - t);
	}
	function ee(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 6 ? 0 : e[r + 1] << 8)) >>> n & 3;
	}
	function F(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 5 ? 0 : e[r + 1] << 8)) >>> n & 7;
	}
	function te(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 3 ? 0 : e[r + 1] << 8)) >>> n & 31;
	}
	function ne(e, t) {
		var n = t & 7, r = t >>> 3;
		return (e[r] | (n <= 1 ? 0 : e[r + 1] << 8)) >>> n & 127;
	}
	function I(e, t, n) {
		var r = t & 7, i = t >>> 3, a = (1 << n) - 1, o = e[i] >>> r;
		return n < 8 - r || (o |= e[i + 1] << 8 - r, n < 16 - r) || (o |= e[i + 2] << 16 - r, n < 24 - r) ? o & a : (o |= e[i + 3] << 24 - r) & a;
	}
	function L(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return r <= 5 ? e[i] |= (n & 7) << r : (e[i] |= n << r & 255, e[i + 1] = (n & 7) >> 8 - r), t + 3;
	}
	function re(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return n = (n & 1) << r, e[i] |= n, t + 1;
	}
	function R(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return n <<= r, e[i] |= n & 255, n >>>= 8, e[i + 1] = n, t + 8;
	}
	function ie(e, t, n) {
		var r = t & 7, i = t >>> 3;
		return n <<= r, e[i] |= n & 255, n >>>= 8, e[i + 1] = n & 255, e[i + 2] = n >>> 8, t + 16;
	}
	function ae(e, t) {
		var n = e.length, r = 2 * n > t ? 2 * n : t + 5, i = 0;
		if (n >= t) return e;
		if (H) {
			var a = pi(r);
			if (e.copy) e.copy(a);
			else for (; i < e.length; ++i) a[i] = e[i];
			return a;
		}
		if (j) {
			var o = new Uint8Array(r);
			if (o.set) o.set(e);
			else for (; i < n; ++i) o[i] = e[i];
			return o;
		}
		return e.length = r, e;
	}
	function z(e) {
		for (var t = Array(e), n = 0; n < e; ++n) t[n] = 0;
		return t;
	}
	function oe(e, t, n) {
		var r = 1, i = 0, a = 0, o = 0, s = 0, c = e.length, l = j ? /* @__PURE__ */ new Uint16Array(32) : z(32);
		for (a = 0; a < 32; ++a) l[a] = 0;
		for (a = c; a < n; ++a) e[a] = 0;
		c = e.length;
		var u = j ? new Uint16Array(c) : z(c);
		for (a = 0; a < c; ++a) l[i = e[a]]++, r < i && (r = i), u[a] = 0;
		for (l[0] = 0, a = 1; a <= r; ++a) l[a + 16] = s = s + l[a - 1] << 1;
		for (a = 0; a < c; ++a) (s = e[a]) != 0 && (u[a] = l[s + 16]++);
		var d = 0;
		for (a = 0; a < c; ++a) if ((d = e[a]) != 0) for (s = P(u[a], r) >> r - d, o = (1 << r + 4 - d) - 1; o >= 0; --o) t[s | o << d] = d & 15 | a << 4;
		return r;
	}
	var B = j ? /* @__PURE__ */ new Uint16Array(512) : z(512), se = j ? /* @__PURE__ */ new Uint16Array(32) : z(32);
	if (!j) {
		for (var V = 0; V < 512; ++V) B[V] = 0;
		for (V = 0; V < 32; ++V) se[V] = 0;
	}
	(function() {
		for (var e = [], t = 0; t < 32; t++) e.push(5);
		oe(e, se, 32);
		var n = [];
		for (t = 0; t <= 143; t++) n.push(8);
		for (; t <= 255; t++) n.push(9);
		for (; t <= 279; t++) n.push(7);
		for (; t <= 287; t++) n.push(8);
		oe(n, B, 288);
	})();
	var ce = /*#__PURE__*/ (function() {
		for (var e = j ? /* @__PURE__ */ new Uint8Array(32768) : [], t = 0, n = 0; t < k.length - 1; ++t) for (; n < k[t + 1]; ++n) e[n] = t;
		for (; n < 32768; ++n) e[n] = 29;
		var r = j ? /* @__PURE__ */ new Uint8Array(259) : [];
		for (n = t = 0; t < O.length - 1; ++t) for (; n < O[t + 1]; ++n) r[n] = t;
		return function(t, n) {
			return t.length < 8 ? function(e, t) {
				for (var n = 0; n < e.length;) {
					var r = Math.min(65535, e.length - n), i = n + r == e.length;
					for (t.write_shift(1, +i), t.write_shift(2, r), t.write_shift(2, ~r & 65535); r-- > 0;) t[t.l++] = e[n++];
				}
				return t.l;
			}(t, n) : function(t, n) {
				for (var i = 0, a = 0, o = j ? /* @__PURE__ */ new Uint16Array(32768) : []; a < t.length;) {
					var s = Math.min(65535, t.length - a);
					if (s < 10) {
						for ((i = L(n, i, +(a + s == t.length))) & 7 && (i += 8 - (i & 7)), n.l = i / 8 | 0, n.write_shift(2, s), n.write_shift(2, ~s & 65535); s-- > 0;) n[n.l++] = t[a++];
						i = n.l * 8;
					} else {
						i = L(n, i, +(a + s == t.length) + 2);
						for (var c = 0; s-- > 0;) {
							var l = t[a];
							c = (c << 5 ^ l) & 32767;
							var u = -1, d = 0;
							if ((u = o[c]) && ((u |= a & -32768) > a && (u -= 32768), u < a)) for (; t[u + d] == t[a + d] && d < 250;) ++d;
							if (d > 2) {
								(l = r[d]) <= 22 ? i = R(n, i, M[l + 1] >> 1) - 1 : (R(n, i, 3), i += 5, R(n, i, M[l - 23] >> 5), i += 3);
								var f = l < 8 ? 0 : l - 4 >> 2;
								f > 0 && (ie(n, i, d - O[l]), i += f), l = e[a - u], i = R(n, i, M[l] >> 3), i -= 3;
								var p = l < 4 ? 0 : l - 2 >> 1;
								p > 0 && (ie(n, i, a - u - k[l]), i += p);
								for (var m = 0; m < d; ++m) o[c] = a & 32767, c = (c << 5 ^ t[a]) & 32767, ++a;
								s -= d - 1;
							} else l <= 143 ? l += 48 : i = re(n, i, 1), i = R(n, i, M[l]), o[c] = a & 32767, ++a;
						}
						i = R(n, i, 0) - 1;
					}
				}
				return n.l = (i + 7) / 8 | 0, n.l;
			}(t, n);
		};
	})();
	function le(e) {
		var t = pp(50 + Math.floor(e.length * 1.1)), n = ce(e, t);
		return t.slice(0, n);
	}
	var ue = j ? /* @__PURE__ */ new Uint16Array(32768) : z(32768), de = j ? /* @__PURE__ */ new Uint16Array(32768) : z(32768), fe = j ? /* @__PURE__ */ new Uint16Array(128) : z(128), pe = 1, me = 1;
	function he(e, t) {
		var n = te(e, t) + 257;
		t += 5;
		var r = te(e, t) + 1;
		t += 5;
		var i = function(e, t) {
			var n = t & 7, r = t >>> 3;
			return (e[r] | (n <= 4 ? 0 : e[r + 1] << 8)) >>> n & 15;
		}(e, t) + 4;
		t += 4;
		for (var a = 0, o = j ? /* @__PURE__ */ new Uint8Array(19) : z(19), s = [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		], c = 1, l = j ? /* @__PURE__ */ new Uint8Array(8) : z(8), u = j ? /* @__PURE__ */ new Uint8Array(8) : z(8), d = o.length, f = 0; f < i; ++f) o[D[f]] = a = F(e, t), c < a && (c = a), l[a]++, t += 3;
		var p = 0;
		for (l[0] = 0, f = 1; f <= c; ++f) u[f] = p = p + l[f - 1] << 1;
		for (f = 0; f < d; ++f) (p = o[f]) != 0 && (s[f] = u[p]++);
		var m = 0;
		for (f = 0; f < d; ++f) if ((m = o[f]) != 0) {
			p = M[s[f]] >> 8 - m;
			for (var h = (1 << 7 - m) - 1; h >= 0; --h) fe[p | h << m] = m & 7 | f << 3;
		}
		var g = [];
		for (c = 1; g.length < n + r;) switch (p = fe[ne(e, t)], t += p & 7, p >>>= 3) {
			case 16:
				for (a = 3 + ee(e, t), t += 2, p = g[g.length - 1]; a-- > 0;) g.push(p);
				break;
			case 17:
				for (a = 3 + F(e, t), t += 3; a-- > 0;) g.push(0);
				break;
			case 18:
				for (a = 11 + ne(e, t), t += 7; a-- > 0;) g.push(0);
				break;
			default: g.push(p), c < p && (c = p);
		}
		var _ = g.slice(0, n), v = g.slice(n);
		for (f = n; f < 286; ++f) _[f] = 0;
		for (f = r; f < 30; ++f) v[f] = 0;
		return pe = oe(_, ue, 286), me = oe(v, de, 30), t;
	}
	function ge(e, t) {
		var n = function(e, t) {
			if (e[0] == 3 && !(e[1] & 3)) return [fi(t), 2];
			for (var n = 0, r = 0, i = pi(t || 1 << 18), a = 0, o = i.length >>> 0, s = 0, c = 0; !(r & 1);) {
				if (r = F(e, n), n += 3, r >>> 1) r >> 1 == 1 ? (s = 9, c = 5) : (n = he(e, n), s = pe, c = me);
				else {
					n & 7 && (n += 8 - (n & 7));
					var l = e[n >>> 3] | e[(n >>> 3) + 1] << 8;
					if (n += 32, l > 0) for (!t && o < a + l && (i = ae(i, a + l), o = i.length); l-- > 0;) i[a++] = e[n >>> 3], n += 8;
					continue;
				}
				for (;;) {
					!t && o < a + 32767 && (i = ae(i, a + 32767), o = i.length);
					var u = I(e, n, s), d = r >>> 1 == 1 ? B[u] : ue[u];
					if (n += d & 15, !((d >>>= 4) >>> 8 & 255)) i[a++] = d;
					else if (d == 256) break;
					else {
						d -= 257;
						var f = d < 8 ? 0 : d - 4 >> 2;
						f > 5 && (f = 0);
						var p = a + O[d];
						f > 0 && (p += I(e, n, f), n += f), u = I(e, n, c), d = r >>> 1 == 1 ? se[u] : de[u], n += d & 15, d >>>= 4;
						var m = d < 4 ? 0 : d - 2 >> 1, h = k[d];
						for (m > 0 && (h += I(e, n, m), n += m), !t && o < p && (i = ae(i, p + 100), o = i.length); a < p;) i[a] = i[a - h], ++a;
					}
				}
			}
			return t ? [i, n + 7 >>> 3] : [i.slice(0, a), n + 7 >>> 3];
		}(e.slice(e.l || 0), t);
		return e.l += n[1], n[0];
	}
	function _e(e, t) {
		if (e) typeof console < "u" && console.error(t);
		else throw Error(t);
	}
	function et(e, t) {
		dp(e, 0);
		var n = {
			FileIndex: [],
			FullPaths: []
		};
		m(n, { root: t.root });
		for (var r = e.length - 4; (e[r] != 80 || e[r + 1] != 75 || e[r + 2] != 5 || e[r + 3] != 6) && r >= 0;) --r;
		e.l = r + 4, e.l += 4;
		var i = e.read_shift(2);
		for (e.l += 6, e.l = e.read_shift(4), r = 0; r < i; ++r) {
			e.l += 20;
			var o = e.read_shift(4), s = e.read_shift(4), c = e.read_shift(2), l = e.read_shift(2), u = e.read_shift(2);
			e.l += 8;
			var d = e.read_shift(4), f = a(e.slice(e.l + c, e.l + c + l));
			e.l += c + l + u;
			var p = e.l;
			e.l = d + 4, f && f[1] && ((f[1] || {}).usz && (s = f[1].usz), (f[1] || {}).csz && (o = f[1].csz)), tt(e, o, s, n, f), e.l = p;
		}
		return n;
	}
	function tt(e, t, n, r, i) {
		e.l += 2;
		var o = e.read_shift(2), s = e.read_shift(2), c = function(e) {
			var t = e.read_shift(2) & 65535, n = e.read_shift(2) & 65535, r = /* @__PURE__ */ new Date(), i = n & 31;
			n >>>= 5;
			var a = n & 15;
			n >>>= 4, r.setMilliseconds(0), r.setFullYear(n + 1980), r.setMonth(a - 1), r.setDate(i);
			var o = t & 31;
			t >>>= 5;
			var s = t & 63;
			return t >>>= 6, r.setHours(t), r.setMinutes(s), r.setSeconds(o << 1), r;
		}(e);
		if (o & 8257) throw Error("Unsupported ZIP encryption");
		for (var l = e.read_shift(4), u = e.read_shift(4), d = e.read_shift(4), f = e.read_shift(2), p = e.read_shift(2), m = "", h = 0; h < f; ++h) m += String.fromCharCode(e[e.l++]);
		if (p) {
			var g = a(e.slice(e.l, e.l + p));
			(g[21589] || {}).mt && (c = g[21589].mt), (g[1] || {}).usz && (d = g[1].usz), (g[1] || {}).csz && (u = g[1].csz), i && ((i[21589] || {}).mt && (c = i[21589].mt), (i[1] || {}).usz && (d = i[1].usz), (i[1] || {}).csz && (u = i[1].csz));
		}
		e.l += p;
		var _ = e.slice(e.l, e.l + u);
		switch (s) {
			case 8:
				_ = T(e, d);
				break;
			case 0:
				e.l += u;
				break;
			default: throw Error("Unsupported ZIP Compression method " + s);
		}
		var v = !1;
		o & 8 && (e.read_shift(4) == 0x8074b50 && (e.read_shift(4), v = !0), u = e.read_shift(4), d = e.read_shift(4)), u != t && _e(v, "Bad compressed size: " + t + " != " + u), d != n && _e(v, "Bad uncompressed size: " + n + " != " + d), ct(r, m, _, {
			unsafe: !0,
			mt: c
		});
	}
	var nt = {
		htm: "text/html",
		xml: "text/xml",
		gif: "image/gif",
		jpg: "image/jpeg",
		png: "image/png",
		mso: "application/x-mso",
		thmx: "application/vnd.ms-officetheme",
		sh33tj5: "application/octet-stream"
	};
	function rt(e, t) {
		if (e.ctype) return e.ctype;
		var n = e.name || "", r = n.match(/\.([^\.]+)$/);
		return r && nt[r[1]] || t && (r = (n = t).match(/[\.\\]([^\.\\])+$/)) && nt[r[1]] ? nt[r[1]] : "application/octet-stream";
	}
	function it(e) {
		for (var t = ci(e), n = [], r = 0; r < t.length; r += 76) n.push(t.slice(r, r + 76));
		return n.join("\r\n") + "\r\n";
	}
	function at(e) {
		var t = e.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7E-\xFF=]/g, function(e) {
			var t = e.charCodeAt(0).toString(16).toUpperCase();
			return "=" + (t.length == 1 ? "0" + t : t);
		});
		(t = t.replace(/ $/gm, "=20").replace(/\t$/gm, "=09")).charAt(0) == "\n" && (t = "=0D" + t.slice(1)), t = t.replace(/\r(?!\n)/gm, "=0D").replace(/\n\n/gm, "\n=0A").replace(/([^\r\n])\n/gm, "$1=0A");
		for (var n = [], r = t.split("\r\n"), i = 0; i < r.length; ++i) {
			var a = r[i];
			if (a.length == 0) n.push("");
			else for (var o = 0; o < a.length;) {
				var s = 76, c = a.slice(o, o + s);
				c.charAt(s - 1) == "=" ? s-- : c.charAt(s - 2) == "=" ? s -= 2 : c.charAt(s - 3) == "=" && (s -= 3), c = a.slice(o, o + s), (o += s) < a.length && (c += "="), n.push(c);
			}
		}
		return n.join("\r\n");
	}
	function ot(e) {
		for (var t = [], n = 0; n < e.length; ++n) {
			for (var r = e[n]; n <= e.length && r.charAt(r.length - 1) == "=";) r = r.slice(0, r.length - 1) + e[++n];
			t.push(r);
		}
		for (var i = 0; i < t.length; ++i) t[i] = t[i].replace(/[=][0-9A-Fa-f]{2}/g, function(e) {
			return String.fromCharCode(parseInt(e.slice(1), 16));
		});
		return mi(t.join("\r\n"));
	}
	function st(e, t, n) {
		for (var r = "", i = "", a = "", o, s = 0; s < 10; ++s) {
			var c = t[s];
			if (!c || c.match(/^\s*$/)) break;
			var l = c.match(/^([^:]*?):\s*([^\s].*)$/);
			if (l) switch (l[1].toLowerCase()) {
				case "content-location":
					r = l[2].trim();
					break;
				case "content-type":
					a = l[2].trim();
					break;
				case "content-transfer-encoding": i = l[2].trim();
			}
		}
		switch (++s, i.toLowerCase()) {
			case "base64":
				o = mi(li(t.slice(s).join("")));
				break;
			case "quoted-printable":
				o = ot(t.slice(s));
				break;
			default: throw Error("Unsupported Content-Transfer-Encoding " + i);
		}
		var u = ct(e, r.slice(n.length), o, { unsafe: !0 });
		a && (u.ctype = a);
	}
	function ct(e, t, n, i) {
		var a = i && i.unsafe;
		a || m(e);
		var o = !a && W.find(e, t);
		if (!o) {
			var s = e.FullPaths[0];
			t.slice(0, s.length) == s ? s = t : (s.slice(-1) != "/" && (s += "/"), s = (s + t).replace("//", "/")), o = {
				name: r(t),
				type: 2
			}, e.FileIndex.push(o), e.FullPaths.push(s), a || W.utils.cfb_gc(e);
		}
		return o.content = n, o.size = n ? n.length : 0, i && (i.CLSID && (o.clsid = i.CLSID), i.mt && (o.mt = i.mt), i.ct && (o.ct = i.ct)), o;
	}
	return e.find = function(e, t) {
		var n = e.FullPaths.map(function(e) {
			return e.toUpperCase();
		}), r = n.map(function(e) {
			var t = e.split("/");
			return t[t.length - (e.slice(-1) == "/" ? 2 : 1)];
		}), i = !1;
		t.charCodeAt(0) === 47 ? (i = !0, t = n[0].slice(0, -1) + t) : i = t.indexOf("/") !== -1;
		var a = t.toUpperCase(), o = i === !0 ? n.indexOf(a) : r.indexOf(a);
		if (o !== -1) return e.FileIndex[o];
		var s = !a.match(ta);
		for (a = a.replace(ea, ""), s && (a = a.replace(ta, "!")), o = 0; o < n.length; ++o) if ((s ? n[o].replace(ta, "!") : n[o]).replace(ea, "") == a || (s ? r[o].replace(ta, "!") : r[o]).replace(ea, "") == a) return e.FileIndex[o];
		return null;
	}, e.read = function(e, t) {
		var n = t && t.type;
		switch (n || H && Buffer.isBuffer(e) && (n = "buffer"), n || "base64") {
			case "file": return p(e, t);
			case "base64": return c(mi(li(e)), t);
			case "binary": return c(mi(e), t);
		}
		return c(e, t);
	}, e.parse = c, e.write = function(e, t) {
		var n = g(e, t);
		switch (t && t.type || "buffer") {
			case "file": return s(), o.writeFileSync(t.filename, n), n;
			case "binary": return typeof n == "string" ? n : C(n);
			case "base64": return ci(typeof n == "string" ? n : C(n));
			case "buffer": if (H) return Buffer.isBuffer(n) ? n : ui(n);
			case "array": return typeof n == "string" ? mi(n) : n;
		}
		return n;
	}, e.writeFile = function(e, t, n) {
		s();
		var r = g(e, n);
		o.writeFileSync(t, r);
	}, e.utils = {
		cfb_new: function(e) {
			var t = {};
			return m(t, e), t;
		},
		cfb_add: ct,
		cfb_del: function(e, t) {
			m(e);
			var n = W.find(e, t);
			if (n) {
				for (var r = 0; r < e.FileIndex.length; ++r) if (e.FileIndex[r] == n) return e.FileIndex.splice(r, 1), e.FullPaths.splice(r, 1), !0;
			}
			return !1;
		},
		cfb_mov: function(e, t, n) {
			m(e);
			var i = W.find(e, t);
			if (i) {
				for (var a = 0; a < e.FileIndex.length; ++a) if (e.FileIndex[a] == i) return e.FileIndex[a].name = r(n), e.FullPaths[a] = n, !0;
			}
			return !1;
		},
		cfb_gc: function(e) {
			h(e, !0);
		},
		ReadShift: ap,
		CheckField: up,
		prep_blob: dp,
		bconcat: _i,
		use_zlib: function(e) {
			try {
				var t = new e.InflateRaw();
				if (t._processChunk(new Uint8Array([3, 0]), t._finishFlushFlag), t.bytesRead) w = e;
				else throw Error("zlib does not expose bytesRead");
			} catch (e) {
				console.error("cannot use native zlib: " + (e.message || e));
			}
		},
		_deflateRaw: le,
		_inflateRaw: ge,
		consts: S
	}, e;
})(), ls;
function us(e) {
	for (var t = Object.keys(e), n = [], r = 0; r < t.length; ++r) Object.prototype.hasOwnProperty.call(e, t[r]) && n.push(t[r]);
	return n;
}
function ds(e) {
	for (var t = [], n = us(e), r = 0; r !== n.length; ++r) t[e[n[r]]] = n[r];
	return t;
}
var fs = /*#__PURE__*/ Date.UTC(1899, 11, 30, 0, 0, 0), ps = /*#__PURE__*/ Date.UTC(1899, 11, 31, 0, 0, 0), ms = /*#__PURE__*/ Date.UTC(1904, 0, 1, 0, 0, 0);
function hs(e, t) {
	var n = (/*#__PURE__*/ e.getTime() - fs) / 864e5;
	return t ? (n -= 1462) < -1402 ? n - 1 : n : n < 60 ? n - 1 : n;
}
function gs(e) {
	if (e >= 60 && e < 61) return e;
	var t = /* @__PURE__ */ new Date();
	return t.setTime((e > 60 ? e : e + 1) * 24 * 60 * 60 * 1e3 + fs), t;
}
function _s(e) {
	var t = 0, n = 0, r = !1, i = e.match(/P([0-9\.]+Y)?([0-9\.]+M)?([0-9\.]+D)?T([0-9\.]+H)?([0-9\.]+M)?([0-9\.]+S)?/);
	if (!i) throw Error("|" + e + "| is not an ISO8601 Duration");
	for (var a = 1; a != i.length; ++a) if (i[a]) {
		switch (n = 1, a > 3 && (r = !0), i[a].slice(i[a].length - 1)) {
			case "Y": throw Error("Unsupported ISO Duration Field: " + i[a].slice(i[a].length - 1));
			case "D": n *= 24;
			case "H": n *= 60;
			case "M": if (r) n *= 60;
			else throw Error("Unsupported ISO Duration Field: M");
		}
		t += n * parseInt(i[a], 10);
	}
	return t;
}
var ec = /^(\d+):(\d+)(:\d+)?(\.\d+)?$/, tc = /^(\d+)-(\d+)-(\d+)$/, nc = /^(\d+)-(\d+)-(\d+)[T ](\d+):(\d+)(:\d+)?(\.\d+)?$/;
function rc(e, t) {
	if (e instanceof Date) return e;
	var n = e.match(ec);
	return n ? new Date((t ? ms : ps) + ((parseInt(n[1], 10) * 60 + parseInt(n[2], 10)) * 60 + (n[3] ? parseInt(n[3].slice(1), 10) : 0)) * 1e3 + (n[4] ? parseInt((n[4] + "000").slice(1, 4), 10) : 0)) : (n = e.match(tc)) ? new Date(Date.UTC(+n[1], n[2] - 1, +n[3], 0, 0, 0, 0)) : (n = e.match(nc)) ? new Date(Date.UTC(+n[1], n[2] - 1, +n[3], +n[4], +n[5], n[6] && parseInt(n[6].slice(1), 10) || 0, n[7] && parseInt((n[7] + "0000").slice(1, 4), 10) || 0)) : new Date(e);
}
function ic(e, t) {
	if (H && Buffer.isBuffer(e)) {
		if (t && di) {
			if (e[0] == 255 && e[1] == 254) return td(e.slice(2).toString("utf16le"));
			if (e[1] == 254 && e[2] == 255) return td(ti(e.slice(2).toString("binary")));
		}
		return e.toString("binary");
	}
	if (typeof TextDecoder < "u") try {
		if (t) {
			if (e[0] == 255 && e[1] == 254) return td(new TextDecoder("utf-16le").decode(e.slice(2)));
			if (e[0] == 254 && e[1] == 255) return td(new TextDecoder("utf-16be").decode(e.slice(2)));
		}
		var n = {
			"€": "",
			"‚": "",
			ƒ: "",
			"„": "",
			"…": "",
			"†": "",
			"‡": "",
			ˆ: "",
			"‰": "",
			Š: "",
			"‹": "",
			Œ: "",
			Ž: "",
			"‘": "",
			"’": "",
			"“": "",
			"”": "",
			"•": "",
			"–": "",
			"—": "",
			"˜": "",
			"™": "",
			š: "",
			"›": "",
			œ: "",
			ž: "",
			Ÿ: ""
		};
		return Array.isArray(e) && (e = new Uint8Array(e)), new TextDecoder("latin1").decode(e).replace(/[€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]/g, function(e) {
			return n[e] || e;
		});
	} catch {}
	var r = [], i = 0;
	try {
		for (i = 0; i < e.length - 65536; i += 65536) r.push(String.fromCharCode.apply(0, e.slice(i, i + 65536)));
		r.push(String.fromCharCode.apply(0, e.slice(i)));
	} catch {
		try {
			for (; i < e.length - 16384; i += 16384) r.push(String.fromCharCode.apply(0, e.slice(i, i + 16384)));
			r.push(String.fromCharCode.apply(0, e.slice(i)));
		} catch {
			for (; i != e.length; ++i) r.push(String.fromCharCode(e[i]));
		}
	}
	return r.join("");
}
function ac(e) {
	if (typeof JSON < "u" && !Array.isArray(e)) return JSON.parse(JSON.stringify(e));
	if (typeof e != "object" || !e) return e;
	if (e instanceof Date) return new Date(e.getTime());
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = ac(e[n]));
	return t;
}
function G(e, t) {
	for (var n = ""; n.length < t;) n += e;
	return n;
}
function oc(e) {
	var t = Number(e);
	if (!isNaN(t)) return isFinite(t) ? t : NaN;
	if (!/\d/.test(e)) return t;
	var n = 1, r = e.replace(/([\d]),([\d])/g, "$1$2").replace(/[$]/g, "").replace(/[%]/g, function() {
		return n *= 100, "";
	});
	return !isNaN(t = Number(r)) || (r = r.replace(/[(]([^()]*)[)]/, function(e, t) {
		return n = -n, t;
	}), !isNaN(t = Number(r))) ? t / n : t;
}
var sc = /^(0?\d|1[0-2])(?:|:([0-5]?\d)(?:|(\.\d+)(?:|:([0-5]?\d))|:([0-5]?\d)(|\.\d+)))\s+([ap])m?$/, cc = /^([01]?\d|2[0-3])(?:|:([0-5]?\d)(?:|(\.\d+)(?:|:([0-5]?\d))|:([0-5]?\d)(|\.\d+)))$/, lc = /^(\d+)-(\d+)-(\d+)[T ](\d+):(\d+)(:\d+)(\.\d+)?[Z]?$/, uc = (/* @__PURE__ */ new Date("6/9/69 00:00 UTC")).valueOf() == -177984e5, dc = [
	"january",
	"february",
	"march",
	"april",
	"may",
	"june",
	"july",
	"august",
	"september",
	"october",
	"november",
	"december"
];
function fc(e) {
	var t, n;
	if (lc.test(e)) return e.indexOf("Z") == -1 ? hc(new Date(e)) : new Date(e);
	var r = e.toLowerCase(), i = r.replace(/\s+/g, " ").trim(), a = i.match(sc);
	if (a) return (t = a)[2] ? t[3] ? t[4] ? new Date(Date.UTC(1899, 11, 31, t[1] % 12 + (t[7] == "p" ? 12 : 0), +t[2], +t[4], parseFloat(t[3]) * 1e3)) : new Date(Date.UTC(1899, 11, 31, t[7] == "p" ? 12 : 0, +t[1], +t[2], parseFloat(t[3]) * 1e3)) : t[5] ? new Date(Date.UTC(1899, 11, 31, t[1] % 12 + (t[7] == "p" ? 12 : 0), +t[2], +t[5], t[6] ? parseFloat(t[6]) * 1e3 : 0)) : new Date(Date.UTC(1899, 11, 31, t[1] % 12 + (t[7] == "p" ? 12 : 0), +t[2], 0, 0)) : new Date(Date.UTC(1899, 11, 31, t[1] % 12 + (t[7] == "p" ? 12 : 0), 0, 0, 0));
	if (a = i.match(cc)) return (n = a)[2] ? n[3] ? n[4] ? new Date(Date.UTC(1899, 11, 31, +n[1], +n[2], +n[4], parseFloat(n[3]) * 1e3)) : new Date(Date.UTC(1899, 11, 31, 0, +n[1], +n[2], parseFloat(n[3]) * 1e3)) : n[5] ? new Date(Date.UTC(1899, 11, 31, +n[1], +n[2], +n[5], n[6] ? parseFloat(n[6]) * 1e3 : 0)) : new Date(Date.UTC(1899, 11, 31, +n[1], +n[2], 0, 0)) : new Date(Date.UTC(1899, 11, 31, +n[1], 0, 0, 0));
	if (a = i.match(nc)) return new Date(Date.UTC(+a[1], a[2] - 1, +a[3], +a[4], +a[5], a[6] && parseInt(a[6].slice(1), 10) || 0, a[7] && parseInt((a[7] + "0000").slice(1, 4), 10) || 0));
	var o = new Date(uc && e.indexOf("UTC") == -1 ? e + " UTC" : e), s = /* @__PURE__ */ new Date(NaN), c = o.getYear();
	o.getMonth();
	var l = o.getDate();
	if (isNaN(l)) return s;
	if (r.match(/jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/)) {
		if ((r = r.replace(/[^a-z]/g, "").replace(/([^a-z]|^)[ap]m?([^a-z]|$)/, "")).length > 3 && dc.indexOf(r) == -1) return s;
	} else if (r.replace(/[ap]m?/, "").match(/[a-z]/)) return s;
	return c < 0 || c > 8099 || e.match(/[^-0-9:,\/\\\ ]/) ? s : o;
}
var pc = /*#__PURE__*/ (function() {
	var e = "abacaba".split(/(:?b)/i).length == 5;
	return function(t, n, r) {
		if (e || typeof n == "string") return t.split(n);
		for (var i = t.split(n), a = [i[0]], o = 1; o < i.length; ++o) a.push(r), a.push(i[o]);
		return a;
	};
})();
function mc(e) {
	return new Date(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate(), e.getUTCHours(), e.getUTCMinutes(), e.getUTCSeconds(), e.getUTCMilliseconds());
}
function hc(e) {
	return new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
}
function gc(e) {
	var t = e.slice(0, 1024).indexOf("<!DOCTYPE");
	if (t == -1) return e;
	var n = e.match(/<[\w]/);
	return n ? e.slice(0, t) + e.slice(n.index) : e;
}
function _c(e, t, n) {
	for (var r = [], i = e.indexOf(t); i > -1;) {
		var a = e.indexOf(n, i + t.length);
		if (a == -1) break;
		r.push(e.slice(i, a + n.length)), i = e.indexOf(t, a + n.length);
	}
	return r.length > 0 ? r : null;
}
function el(e, t, n) {
	var r = [], i = 0, a = e.indexOf(t);
	if (a == -1) return e;
	for (; a > -1;) {
		r.push(e.slice(i, a));
		var o = e.indexOf(n, a + t.length);
		if (o == -1) break;
		(a = e.indexOf(t, i = o + n.length)) == -1 && r.push(e.slice(i));
	}
	return r.join("");
}
var tl = {
	" ": 1,
	"	": 1,
	"\r": 1,
	"\n": 1,
	">": 1
};
function nl(e, t) {
	for (var n = e.indexOf("<" + t), r = t.length + 1, i = e.length; n >= 0 && n <= i - r && !tl[e.charAt(n + r)];) n = e.indexOf("<" + t, n + 1);
	if (n === -1) return null;
	var a = e.indexOf(">", n + t.length);
	if (a === -1) return null;
	var o = "</" + t + ">", s = e.indexOf(o, a);
	return s == -1 ? null : [e.slice(n, s + o.length), e.slice(a + 1, s)];
}
var rl = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = e[n];
		r || (e[n] = r = [RegExp("<(?:\\w+:)?" + n + "\\b[^<>]*>", "g"), RegExp("</(?:\\w+:)?" + n + ">", "g")]), r[0].lastIndex = r[1].lastIndex = 0;
		var i = r[0].exec(t);
		if (!i) return null;
		var a = i.index, o = r[0].lastIndex;
		if (r[1].lastIndex = r[0].lastIndex, !(i = r[1].exec(t))) return null;
		var s = i.index, c = r[1].lastIndex;
		return [t.slice(a, c), t.slice(o, s)];
	};
})(), il = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = [], i = e[n];
		i || (e[n] = i = [RegExp("<(?:\\w+:)?" + n + "\\b[^<>]*>", "g"), RegExp("</(?:\\w+:)?" + n + ">", "g")]), i[0].lastIndex = i[1].lastIndex = 0;
		for (var a; a = i[0].exec(t);) {
			var o = a.index;
			if (i[1].lastIndex = i[0].lastIndex, !(a = i[1].exec(t))) return null;
			var s = i[1].lastIndex;
			r.push(t.slice(o, s)), i[0].lastIndex = i[1].lastIndex;
		}
		return r.length == 0 ? null : r;
	};
})(), al = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = [], i = e[n];
		i || (e[n] = i = [RegExp("<(?:\\w+:)?" + n + "\\b[^<>]*>", "g"), RegExp("</(?:\\w+:)?" + n + ">", "g")]), i[0].lastIndex = i[1].lastIndex = 0;
		for (var a, o = 0, s = 0; a = i[0].exec(t);) {
			if (o = a.index, r.push(t.slice(s, o)), s = o, i[1].lastIndex = i[0].lastIndex, !(a = i[1].exec(t))) return null;
			s = i[1].lastIndex, i[0].lastIndex = i[1].lastIndex;
		}
		return r.push(t.slice(s)), r.length == 0 ? "" : r.join("");
	};
})(), ol = /*#__PURE__*/ (function() {
	var e = {};
	return function(t, n) {
		var r = [], i = e[n];
		i || (e[n] = i = [RegExp("<" + n + "\\b[^<>]*>", "ig"), RegExp("</" + n + ">", "ig")]), i[0].lastIndex = i[1].lastIndex = 0;
		for (var a; a = i[0].exec(t);) {
			var o = a.index;
			if (i[1].lastIndex = i[0].lastIndex, !(a = i[1].exec(t))) return null;
			var s = i[1].lastIndex;
			r.push(t.slice(o, s)), i[0].lastIndex = i[1].lastIndex;
		}
		return r.length == 0 ? null : r;
	};
})();
function sl(e) {
	return e ? e.content && e.type ? ic(e.content, !0) : e.data ? ni(e.data) : e.asNodeBuffer && H ? ni(e.asNodeBuffer().toString("binary")) : e.asBinary ? ni(e.asBinary()) : e._data && e._data.getContent ? ni(ic(Array.prototype.slice.call(e._data.getContent(), 0))) : null : null;
}
function cl(e) {
	if (!e) return null;
	if (e.data) return _r(e.data);
	if (e.asNodeBuffer && H) return e.asNodeBuffer();
	if (e._data && e._data.getContent) {
		var t = e._data.getContent();
		return typeof t == "string" ? _r(t) : Array.prototype.slice.call(t);
	}
	return e.content && e.type ? e.content : null;
}
function ll(e, t) {
	for (var n = e.FullPaths || us(e.files), r = t.toLowerCase().replace(/[\/]/g, "\\"), i = r.replace(/\\/g, "/"), a = 0; a < n.length; ++a) {
		var o = n[a].replace(/^Root Entry[\/]/, "").toLowerCase();
		if (r == o || i == o) return e.files ? e.files[n[a]] : e.FileIndex[a];
	}
	return null;
}
function ul(e, t) {
	var n = ll(e, t);
	if (n == null) throw Error("Cannot find file " + t + " in zip");
	return n;
}
function dl(e, t, n) {
	var r;
	if (!n) return (r = ul(e, t)) && r.name.slice(-4) === ".bin" ? cl(r) : sl(r);
	if (!t) return null;
	try {
		return dl(e, t);
	} catch {
		return null;
	}
}
function fl(e, t, n) {
	if (!n) return sl(ul(e, t));
	if (!t) return null;
	try {
		return fl(e, t);
	} catch {
		return null;
	}
}
function pl(e, t, n) {
	if (!n) return cl(ul(e, t));
	if (!t) return null;
	try {
		return pl(e, t);
	} catch {
		return null;
	}
}
function ml(e) {
	for (var t = e.FullPaths || us(e.files), n = [], r = 0; r < t.length; ++r) t[r].slice(-1) != "/" && n.push(t[r].replace(/^Root Entry[\/]/, ""));
	return n.sort();
}
function hl(e, t) {
	switch (t.type) {
		case "base64": return W.read(e, { type: "base64" });
		case "binary": return W.read(e, { type: "binary" });
		case "buffer":
		case "array": return W.read(e, { type: "buffer" });
	}
	throw Error("Unrecognized type " + t.type);
}
function gl(e, t) {
	if (e.charAt(0) == "/") return e.slice(1);
	var n = t.split("/");
	t.slice(-1) != "/" && n.pop();
	for (var r = e.split("/"); r.length !== 0;) {
		var i = r.shift();
		i === ".." ? n.pop() : i !== "." && n.push(i);
	}
	return n.join("/");
}
var _l = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>\r\n", eu = /\s([^"\s?>\/]+)\s*=\s*((?:")([^"]*)(?:")|(?:')([^']*)(?:')|([^'">\s]+))/g, tu = /<[\/\?]?[a-zA-Z0-9:_-]+(?:\s+[^"\s?<>\/]+\s*=\s*(?:"[^"]*"|'[^']*'|[^'"<>\s=]+))*\s*[\/\?]?>/gm, nu = /*#__PURE__*/ _l.match(tu) ? tu : /<[^<>]*>/g, ru = /<\w*:/, iu = /<(\/?)\w+:/;
function K(e, t, n) {
	for (var r = {}, i = 0, a = 0; i !== e.length && (a = e.charCodeAt(i)) !== 32 && a !== 10 && a !== 13; ++i);
	if (t || (r[0] = e.slice(0, i)), i === e.length) return r;
	var o = e.match(eu), s = 0, c = "", l = 0, u = "", d = "", f = 1;
	if (o) for (l = 0; l != o.length; ++l) {
		for (d = o[l].slice(1), a = 0; a != d.length && d.charCodeAt(a) !== 61; ++a);
		for (u = d.slice(0, a).trim(); d.charCodeAt(a + 1) == 32;) ++a;
		for (f = +((i = d.charCodeAt(a + 1)) == 34 || i == 39), c = d.slice(a + 1 + f, d.length - f), s = 0; s != u.length && u.charCodeAt(s) !== 58; ++s);
		if (s === u.length) u.indexOf("_") > 0 && (u = u.slice(0, u.indexOf("_"))), r[u] = c, n || (r[u.toLowerCase()] = c);
		else {
			var p = (s === 5 && u.slice(0, 5) === "xmlns" ? "xmlns" : "") + u.slice(s + 1);
			if (r[p] && u.slice(s - 3, s) == "ext") continue;
			r[p] = c, n || (r[p.toLowerCase()] = c);
		}
	}
	return r;
}
function au(e, t, n) {
	for (var r = {}, i = 0, a = 0; i !== e.length && (a = e.charCodeAt(i)) !== 32 && a !== 10 && a !== 13; ++i);
	if (t || (r[0] = e.slice(0, i)), i === e.length) return r;
	var o = e.match(eu), s = "", c = 0, l = "", u = "", d = 1;
	if (o) for (c = 0; c != o.length; ++c) {
		for (u = o[c].slice(1), a = 0; a != u.length && u.charCodeAt(a) !== 61; ++a);
		for (l = u.slice(0, a).trim(); u.charCodeAt(a + 1) == 32;) ++a;
		d = +((i = u.charCodeAt(a + 1)) == 34 || i == 39), s = u.slice(a + 1 + d, u.length - d), l.indexOf("_") > 0 && (l = l.slice(0, l.indexOf("_"))), r[l] = s, n || (r[l.toLowerCase()] = s);
	}
	return r;
}
function ou(e) {
	return e.replace(iu, "<$1");
}
var su = {
	"&quot;": "\"",
	"&apos;": "'",
	"&gt;": ">",
	"&lt;": "<",
	"&amp;": "&"
}, cu = /*#__PURE__*/ ds(su), q = /*#__PURE__*/ (function() {
	var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/gi, t = /_x([\da-fA-F]{4})_/gi;
	function n(r) {
		var i = r + "", a = i.indexOf("<![CDATA[");
		if (a == -1) return i.replace(e, function(e, t) {
			return su[e] || String.fromCharCode(parseInt(t, e.indexOf("x") > -1 ? 16 : 10)) || e;
		}).replace(t, function(e, t) {
			return String.fromCharCode(parseInt(t, 16));
		});
		var o = i.indexOf("]]>");
		return n(i.slice(0, a)) + i.slice(a + 9, o) + n(i.slice(o + 3));
	}
	return function(e, t) {
		var r = n(e);
		return t ? r.replace(/\r\n/g, "\n") : r;
	};
})(), lu = /[&<>'"]/g, uu = /[\u0000-\u001f]/g;
function du(e) {
	return (e + "").replace(lu, function(e) {
		return cu[e];
	}).replace(/\n/g, "<br/>").replace(uu, function(e) {
		return "&#x" + ("000" + e.charCodeAt(0).toString(16)).slice(-4) + ";";
	});
}
var fu = /*#__PURE__*/ (function() {
	var e = /&#(\d+);/g;
	function t(e, t) {
		return String.fromCharCode(parseInt(t, 10));
	}
	return function(n) {
		return n.replace(e, t);
	};
})();
function pu(e) {
	switch (e) {
		case 1:
		case !0:
		case "1":
		case "true": return !0;
		case 0:
		case !1:
	}
	return !1;
}
function mu(e) {
	for (var t = "", n = 0, r = 0, i = 0, a = 0, o = 0, s = 0; n < e.length;) (r = e.charCodeAt(n++)) < 128 ? t += String.fromCharCode(r) : (i = e.charCodeAt(n++), r > 191 && r < 224 ? (o = (r & 31) << 6, o |= i & 63, t += String.fromCharCode(o)) : (a = e.charCodeAt(n++), r < 240 ? t += String.fromCharCode((r & 15) << 12 | (i & 63) << 6 | a & 63) : (o = e.charCodeAt(n++), s = ((r & 7) << 18 | (i & 63) << 12 | (a & 63) << 6 | o & 63) - 65536, t += String.fromCharCode(55296 + (s >>> 10 & 1023)), t += String.fromCharCode(56320 + (s & 1023)))));
	return t;
}
function hu(e) {
	var t = fi(2 * e.length), n, r, i = 1, a = 0, o = 0, s;
	for (r = 0; r < e.length; r += i) i = 1, (s = e.charCodeAt(r)) < 128 ? n = s : s < 224 ? (n = (s & 31) * 64 + (e.charCodeAt(r + 1) & 63), i = 2) : s < 240 ? (n = (s & 15) * 4096 + (e.charCodeAt(r + 1) & 63) * 64 + (e.charCodeAt(r + 2) & 63), i = 3) : (i = 4, n = (s & 7) * 262144 + (e.charCodeAt(r + 1) & 63) * 4096 + (e.charCodeAt(r + 2) & 63) * 64 + (e.charCodeAt(r + 3) & 63), n -= 65536, o = 55296 + (n >>> 10 & 1023), n = 56320 + (n & 1023)), o !== 0 && (t[a++] = o & 255, t[a++] = o >>> 8, o = 0), t[a++] = n % 256, t[a++] = n >>> 8;
	return t.slice(0, a).toString("ucs2");
}
function gu(e) {
	return ui(e, "binary").toString("utf8");
}
var _u = "foo bar bazâð£", ed = H && (/*#__PURE__*/ gu(_u) == /*#__PURE__*/ mu(_u) && gu || /*#__PURE__*/ hu(_u) == /*#__PURE__*/ mu(_u) && hu) || mu, td = H ? function(e) {
	return ui(e, "utf8").toString("binary");
} : function(e) {
	for (var t = [], n = 0, r = 0, i = 0; n < e.length;) switch (r = e.charCodeAt(n++), !0) {
		case r < 128:
			t.push(String.fromCharCode(r));
			break;
		case r < 2048:
			t.push(String.fromCharCode(192 + (r >> 6))), t.push(String.fromCharCode(128 + (r & 63)));
			break;
		case r >= 55296 && r < 57344:
			r -= 55296, i = e.charCodeAt(n++) - 56320 + (r << 10), t.push(String.fromCharCode(240 + (i >> 18 & 7))), t.push(String.fromCharCode(144 + (i >> 12 & 63))), t.push(String.fromCharCode(128 + (i >> 6 & 63))), t.push(String.fromCharCode(128 + (i & 63)));
			break;
		default: t.push(String.fromCharCode(224 + (r >> 12))), t.push(String.fromCharCode(128 + (r >> 6 & 63))), t.push(String.fromCharCode(128 + (r & 63)));
	}
	return t.join("");
}, nd = /*#__PURE__*/ (function() {
	var e = [
		["nbsp", " "],
		["middot", "·"],
		["quot", "\""],
		["apos", "'"],
		["gt", ">"],
		["lt", "<"],
		["amp", "&"]
	].map(function(e) {
		return [RegExp("&" + e[0] + ";", "ig"), e[1]];
	});
	return function(t) {
		for (var n = t.replace(/^[\t\n\r ]+/, "").replace(/(^|[^\t\n\r ])[\t\n\r ]+$/, "$1").replace(/>\s+/g, ">").replace(/\b\s+</g, "<").replace(/[\t\n\r ]+/g, " ").replace(/<\s*[bB][rR]\s*\/?>/g, "\n").replace(/<[^<>]*>/g, ""), r = 0; r < e.length; ++r) n = n.replace(e[r][0], e[r][1]);
		return n;
	};
})(), rd = /<\/?(?:vt:)?variant>/g, id = /<(?:vt:)([^<"'>]*)>([\s\S]*)</;
function ad(e, t) {
	var n = K(e), r = il(e, n.baseType) || [], i = [];
	if (r.length != n.size) {
		if (t.WTF) throw Error("unexpected vector length " + r.length + " != " + n.size);
		return i;
	}
	return r.forEach(function(e) {
		var t = e.replace(rd, "").match(id);
		t && i.push({
			v: ed(t[2]),
			t: t[1]
		});
	}), i;
}
var od = /(^\s|\s$|\n)/;
function sd(e, t, n) {
	return "<" + e + (n == null ? "" : function(e) {
		return us(e).map(function(t) {
			return " " + t + "=\"" + e[t] + "\"";
		}).join("");
	}(n)) + (t == null ? "/" : (t.match(od) ? " xml:space=\"preserve\"" : "") + ">" + t + "</" + e) + ">";
}
function cd(e) {
	if (H && Buffer.isBuffer(e)) return e.toString("utf8");
	if (typeof e == "string") return e;
	if (typeof Uint8Array < "u" && e instanceof Uint8Array) return ed(hi(gi(e)));
	throw Error("Bad input format: expected Buffer or string");
}
var ld = /<([\/]?)([^\s?><!\/:"]*:|)([^\s?<>:\/"]+)(?:\s+[^<>=?"'\s]+="[^"]*?")*\s*[\/]?>/gm, ud = {
	CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
	CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
	EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
	CT: "http://schemas.openxmlformats.org/package/2006/content-types",
	RELS: "http://schemas.openxmlformats.org/package/2006/relationships",
	TCMNT: "http://schemas.microsoft.com/office/spreadsheetml/2018/threadedcomments",
	dc: "http://purl.org/dc/elements/1.1/",
	dcterms: "http://purl.org/dc/terms/",
	dcmitype: "http://purl.org/dc/dcmitype/",
	mx: "http://schemas.microsoft.com/office/mac/excel/2008/main",
	r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
	sjs: "http://schemas.openxmlformats.org/package/2006/sheetjs/core-properties",
	vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes",
	xsi: "http://www.w3.org/2001/XMLSchema-instance",
	xsd: "http://www.w3.org/2001/XMLSchema"
}, dd = [
	"http://schemas.openxmlformats.org/spreadsheetml/2006/main",
	"http://purl.oclc.org/ooxml/spreadsheetml/main",
	"http://schemas.microsoft.com/office/excel/2006/main",
	"http://schemas.microsoft.com/office/excel/2006/2"
];
function fd(e, t, n) {
	var r = (t < 0 || 1 / t == -1e400) << 7, i = 0, a = 0, o = r ? -t : t;
	isFinite(o) ? o == 0 ? i = a = 0 : (i = Math.floor(Math.log(o) / Math.LN2), a = o * 2 ** (52 - i), i <= -1023 && (!isFinite(a) || a < 2 ** 52) ? i = -1022 : (a -= 2 ** 52, i += 1023)) : (i = 2047, a = isNaN(t) ? 26985 : 0);
	for (var s = 0; s <= 5; ++s, a /= 256) e[n + s] = a & 255;
	e[n + 6] = (i & 15) << 4 | a & 15, e[n + 7] = i >> 4 | r;
}
var pd = function(e) {
	for (var t = [], n = 0; n < e[0].length; ++n) if (e[0][n]) for (var r = 0, i = e[0][n].length; r < i; r += 10240) t.push.apply(t, e[0][n].slice(r, r + 10240));
	return t;
}, md = H ? function(e) {
	return e[0].length > 0 && Buffer.isBuffer(e[0][0]) ? Buffer.concat(e[0].map(function(e) {
		return Buffer.isBuffer(e) ? e : ui(e);
	})) : pd(e);
} : pd, hd = function(e, t, n) {
	for (var r = [], i = t; i < n; i += 2) r.push(String.fromCharCode(ep(e, i)));
	return r.join("").replace(ea, "");
}, gd = H ? function(e, t, n) {
	return !Buffer.isBuffer(e) || !di ? hd(e, t, n) : e.toString("utf16le", t, n).replace(ea, "");
} : hd, _d = function(e, t, n) {
	for (var r = [], i = t; i < t + n; ++i) r.push(("0" + e[i].toString(16)).slice(-2));
	return r.join("");
}, ef = H ? function(e, t, n) {
	return Buffer.isBuffer(e) ? e.toString("hex", t, t + n) : _d(e, t, n);
} : _d, tf = function(e, t, n) {
	for (var r = [], i = t; i < n; i++) r.push(String.fromCharCode(_f(e, i)));
	return r.join("");
}, nf = H ? function(e, t, n) {
	return Buffer.isBuffer(e) ? e.toString("utf8", t, n) : tf(e, t, n);
} : tf, rf = function(e, t) {
	var n = np(e, t);
	return n > 0 ? nf(e, t + 4, t + 4 + n - 1) : "";
}, af = rf, of = function(e, t) {
	var n = np(e, t);
	return n > 0 ? nf(e, t + 4, t + 4 + n - 1) : "";
}, sf = of, cf = function(e, t) {
	var n = 2 * np(e, t);
	return n > 0 ? nf(e, t + 4, t + 4 + n - 1) : "";
}, lf = cf, uf = function(e, t) {
	var n = np(e, t);
	return n > 0 ? gd(e, t + 4, t + 4 + n) : "";
}, df = uf, ff = function(e, t) {
	var n = np(e, t);
	return n > 0 ? nf(e, t + 4, t + 4 + n) : "";
}, pf = ff, mf = function(e, t) {
	return function(e, t) {
		for (var n = 1 - 2 * (e[t + 7] >>> 7), r = ((e[t + 7] & 127) << 4) + (e[t + 6] >>> 4 & 15), i = e[t + 6] & 15, a = 5; a >= 0; --a) i = i * 256 + e[t + a];
		return r == 2047 ? i == 0 ? n * 1e400 : NaN : (r == 0 ? r = -1022 : (r -= 1023, i += 2 ** 52), n * 2 ** (r - 52) * i);
	}(e, t);
}, hf = mf, gf = function(e) {
	return Array.isArray(e) || typeof Uint8Array < "u" && e instanceof Uint8Array;
};
H && (af = function(e, t) {
	if (!Buffer.isBuffer(e)) return rf(e, t);
	var n = e.readUInt32LE(t);
	return n > 0 ? e.toString("utf8", t + 4, t + 4 + n - 1) : "";
}, sf = function(e, t) {
	if (!Buffer.isBuffer(e)) return of(e, t);
	var n = e.readUInt32LE(t);
	return n > 0 ? e.toString("utf8", t + 4, t + 4 + n - 1) : "";
}, lf = function(e, t) {
	if (!Buffer.isBuffer(e) || !di) return cf(e, t);
	var n = 2 * e.readUInt32LE(t);
	return e.toString("utf16le", t + 4, t + 4 + n - 1);
}, df = function(e, t) {
	if (!Buffer.isBuffer(e) || !di) return uf(e, t);
	var n = e.readUInt32LE(t);
	return e.toString("utf16le", t + 4, t + 4 + n);
}, pf = function(e, t) {
	if (!Buffer.isBuffer(e)) return ff(e, t);
	var n = e.readUInt32LE(t);
	return e.toString("utf8", t + 4, t + 4 + n);
}, hf = function(e, t) {
	return Buffer.isBuffer(e) ? e.readDoubleLE(t) : mf(e, t);
}, gf = function(e) {
	return Buffer.isBuffer(e) || Array.isArray(e) || typeof Uint8Array < "u" && e instanceof Uint8Array;
});
var _f = function(e, t) {
	return e[t];
}, ep = function(e, t) {
	return e[t + 1] * 256 + e[t];
}, tp = function(e, t) {
	var n = e[t + 1] * 256 + e[t];
	return n < 32768 ? n : (65535 - n + 1) * -1;
}, np = function(e, t) {
	return e[t + 3] * (1 << 24) + (e[t + 2] << 16) + (e[t + 1] << 8) + e[t];
}, rp = function(e, t) {
	return e[t + 3] << 24 | e[t + 2] << 16 | e[t + 1] << 8 | e[t];
}, ip = function(e, t) {
	return e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3];
};
function ap(e, t) {
	var n = "", r, i, a = [], o, s, c, l;
	switch (t) {
		case "dbcs":
			if (l = this.l, H && Buffer.isBuffer(this) && di) n = this.slice(this.l, this.l + 2 * e).toString("utf16le");
			else for (c = 0; c < e; ++c) n += String.fromCharCode(ep(this, l)), l += 2;
			e *= 2;
			break;
		case "utf8":
			n = nf(this, this.l, this.l + e);
			break;
		case "utf16le":
			e *= 2, n = gd(this, this.l, this.l + e);
			break;
		case "wstr": return ap.call(this, e, "dbcs");
		case "lpstr-ansi":
			n = af(this, this.l), e = 4 + np(this, this.l);
			break;
		case "lpstr-cp":
			n = sf(this, this.l), e = 4 + np(this, this.l);
			break;
		case "lpwstr":
			n = lf(this, this.l), e = 4 + 2 * np(this, this.l);
			break;
		case "lpp4":
			e = 4 + np(this, this.l), n = df(this, this.l), e & 2 && (e += 2);
			break;
		case "8lpp4":
			e = 4 + np(this, this.l), n = pf(this, this.l), e & 3 && (e += 4 - (e & 3));
			break;
		case "cstr":
			for (e = 0, n = ""; (o = _f(this, this.l + e++)) !== 0;) a.push(ri(o));
			n = a.join("");
			break;
		case "_wstr":
			for (e = 0, n = ""; (o = ep(this, this.l + e)) !== 0;) a.push(ri(o)), e += 2;
			e += 2, n = a.join("");
			break;
		case "dbcs-cont":
			for (n = "", l = this.l, c = 0; c < e; ++c) {
				if (this.lens && this.lens.indexOf(l) !== -1) return o = _f(this, l), this.l = l + 1, s = ap.call(this, e - c, o ? "dbcs-cont" : "sbcs-cont"), a.join("") + s;
				a.push(ri(ep(this, l))), l += 2;
			}
			n = a.join(""), e *= 2;
			break;
		case "cpstr":
		case "sbcs-cont":
			for (n = "", l = this.l, c = 0; c != e; ++c) {
				if (this.lens && this.lens.indexOf(l) !== -1) return o = _f(this, l), this.l = l + 1, s = ap.call(this, e - c, o ? "dbcs-cont" : "sbcs-cont"), a.join("") + s;
				a.push(ri(_f(this, l))), l += 1;
			}
			n = a.join("");
			break;
		default: switch (e) {
			case 1: return r = _f(this, this.l), this.l++, r;
			case 2: return r = (t === "i" ? tp : ep)(this, this.l), this.l += 2, r;
			case 4:
			case -4: return t === "i" || !(this[this.l + 3] & 128) ? (r = (e > 0 ? rp : ip)(this, this.l), this.l += 4, r) : (i = np(this, this.l), this.l += 4, i);
			case 8:
			case -8:
				if (t === "f") return i = e == 8 ? hf(this, this.l) : hf([
					this[this.l + 7],
					this[this.l + 6],
					this[this.l + 5],
					this[this.l + 4],
					this[this.l + 3],
					this[this.l + 2],
					this[this.l + 1],
					this[this.l + 0]
				], 0), this.l += 8, i;
				e = 8;
			case 16: n = ef(this, this.l, e);
		}
	}
	return this.l += e, n;
}
var op = function(e, t, n) {
	e[n] = t & 255, e[n + 1] = t >>> 8 & 255, e[n + 2] = t >>> 16 & 255, e[n + 3] = t >>> 24 & 255;
}, sp = function(e, t, n) {
	e[n] = t & 255, e[n + 1] = t >> 8 & 255, e[n + 2] = t >> 16 & 255, e[n + 3] = t >> 24 & 255;
}, cp = function(e, t, n) {
	e[n] = t & 255, e[n + 1] = t >>> 8 & 255;
};
function lp(e, t, n) {
	var r = 0, i = 0;
	if (n === "dbcs") {
		for (i = 0; i != t.length; ++i) cp(this, t.charCodeAt(i), this.l + 2 * i);
		r = 2 * t.length;
	} else if (n === "sbcs" || n == "cpstr") {
		for (t = t.replace(/[^\x00-\x7F]/g, "_"), i = 0; i != t.length; ++i) this[this.l + i] = t.charCodeAt(i) & 255;
		r = t.length;
	} else if (n === "hex") {
		for (; i < e; ++i) this[this.l++] = parseInt(t.slice(2 * i, 2 * i + 2), 16) || 0;
		return this;
	} else if (n === "utf16le") {
		var a = Math.min(this.l + e, this.length);
		for (i = 0; i < Math.min(t.length, e); ++i) {
			var o = t.charCodeAt(i);
			this[this.l++] = o & 255, this[this.l++] = o >> 8;
		}
		for (; this.l < a;) this[this.l++] = 0;
		return this;
	} else switch (e) {
		case 1:
			r = 1, this[this.l] = t & 255;
			break;
		case 2:
			r = 2, this[this.l] = t & 255, t >>>= 8, this[this.l + 1] = t & 255;
			break;
		case 3:
			r = 3, this[this.l] = t & 255, t >>>= 8, this[this.l + 1] = t & 255, t >>>= 8, this[this.l + 2] = t & 255;
			break;
		case 4:
			r = 4, op(this, t, this.l);
			break;
		case 8: if (r = 8, n === "f") {
			fd(this, t, this.l);
			break;
		}
		case 16: break;
		case -4: r = 4, sp(this, t, this.l);
	}
	return this.l += r, this;
}
function up(e, t) {
	var n = ef(this, this.l, e.length >> 1);
	if (n !== e) throw Error(t + "Expected " + e + " saw " + n);
	this.l += e.length >> 1;
}
function dp(e, t) {
	e.l = t, e.read_shift = ap, e.chk = up, e.write_shift = lp;
}
function fp(e, t) {
	e.l += t;
}
function pp(e) {
	var t = fi(e);
	return dp(t, 0), t;
}
function mp(e, t, n) {
	if (e) {
		var r, i, a;
		dp(e, e.l || 0);
		for (var o = e.length, s = 0, c = 0; e.l < o;) {
			(s = e.read_shift(1)) & 128 && (s = (s & 127) + ((e.read_shift(1) & 127) << 7));
			var l = ux[s] || ux[65535];
			for (r = e.read_shift(1), a = r & 127, i = 1; i < 4 && r & 128; ++i) a += ((r = e.read_shift(1)) & 127) << 7 * i;
			c = e.l + a;
			var u = l.f && l.f(e, a, n);
			if (e.l = c, t(u, l, s)) return;
		}
	}
}
function hp() {
	var e = [], t = H ? 16384 : 2048;
	H && pp(t).copy;
	var n = function(e) {
		var t = pp(e);
		return dp(t, 0), t;
	}, r = n(t), i = function() {
		r &&= (r.l && (r.length > r.l && (r = r.slice(0, r.l), r.l = r.length), r.length > 0 && e.push(r)), null);
	}, a = function(e) {
		return r && e < r.length - r.l ? r : (i(), r = n(Math.max(e + 1, t)));
	};
	return {
		next: a,
		push: function(e) {
			i(), (r = e).l ?? (r.l = r.length), a(t);
		},
		end: function() {
			return i(), _i(e);
		},
		_bufs: e,
		end2: function() {
			return i(), e;
		}
	};
}
function gp(e, t, n) {
	var r = ac(e);
	if (t.s ? (r.cRel && (r.c += t.s.c), r.rRel && (r.r += t.s.r)) : (r.cRel && (r.c += t.c), r.rRel && (r.r += t.r)), !n || n.biff < 12) {
		for (; r.c >= 256;) r.c -= 256;
		for (; r.r >= 65536;) r.r -= 65536;
	}
	return r;
}
function _p(e, t, n) {
	var r = ac(e);
	return r.s = gp(r.s, t.s, n), r.e = gp(r.e, t.s, n), r;
}
function em(e, t) {
	if (e.cRel && e.c < 0) for (e = ac(e); e.c < 0;) e.c += t > 8 ? 16384 : 256;
	if (e.rRel && e.r < 0) for (e = ac(e); e.r < 0;) e.r += t > 8 ? 1048576 : t > 5 ? 65536 : 16384;
	var n = Y(e);
	return !e.cRel && e.cRel != null && (n = n.replace(/^([A-Z])/, "$$$1")), !e.rRel && e.rRel != null && (n = n.replace(/([A-Z]|^)(\d+)$/, "$1$$$2")), n;
}
function tm(e, t) {
	return e.s.r == 0 && !e.s.rRel && e.e.r == (t.biff >= 12 ? 0xfffff : t.biff >= 8 ? 65536 : 16384) && !e.e.rRel ? (e.s.cRel ? "" : "$") + J(e.s.c) + ":" + (e.e.cRel ? "" : "$") + J(e.e.c) : e.s.c == 0 && !e.s.cRel && e.e.c == (t.biff >= 12 ? 16383 : 255) && !e.e.cRel ? (e.s.rRel ? "" : "$") + rm(e.s.r) + ":" + (e.e.rRel ? "" : "$") + rm(e.e.r) : em(e.s, t.biff) + ":" + em(e.e, t.biff);
}
function nm(e) {
	return parseInt(e.replace(/\$(\d+)$/, "$1"), 10) - 1;
}
function rm(e) {
	return "" + (e + 1);
}
function im(e) {
	for (var t = am(e), n = 0, r = 0; r !== t.length; ++r) n = 26 * n + t.charCodeAt(r) - 64;
	return n - 1;
}
function J(e) {
	if (e < 0) throw Error("invalid column " + e);
	var t = "";
	for (++e; e; e = Math.floor((e - 1) / 26)) t = String.fromCharCode((e - 1) % 26 + 65) + t;
	return t;
}
function am(e) {
	return e.replace(/^\$([A-Z])/, "$1");
}
function om(e) {
	for (var t = 0, n = 0, r = 0; r < e.length; ++r) {
		var i = e.charCodeAt(r);
		i >= 48 && i <= 57 ? t = 10 * t + (i - 48) : i >= 65 && i <= 90 && (n = 26 * n + (i - 64));
	}
	return {
		c: n - 1,
		r: t - 1
	};
}
function Y(e) {
	for (var t = e.c + 1, n = ""; t; t = (t - 1) / 26 | 0) n = String.fromCharCode((t - 1) % 26 + 65) + n;
	return n + (e.r + 1);
}
function sm(e) {
	var t = e.indexOf(":");
	return t == -1 ? {
		s: om(e),
		e: om(e)
	} : {
		s: om(e.slice(0, t)),
		e: om(e.slice(t + 1))
	};
}
function X(e, t) {
	return t === void 0 || typeof t == "number" ? X(e.s, e.e) : (typeof e != "string" && (e = Y(e)), typeof t != "string" && (t = Y(t)), e == t ? e : e + ":" + t);
}
function cm(e) {
	var t = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c: 0,
			r: 0
		}
	}, n = 0, r = 0, i = 0, a = e.length;
	for (n = 0; r < a && !((i = e.charCodeAt(r) - 64) < 1 || i > 26); ++r) n = 26 * n + i;
	for (t.s.c = --n, n = 0; r < a && !((i = e.charCodeAt(r) - 48) < 0 || i > 9); ++r) n = 10 * n + i;
	if (t.s.r = --n, r === a || i != 10) return t.e.c = t.s.c, t.e.r = t.s.r, t;
	for (++r, n = 0; r != a && !((i = e.charCodeAt(r) - 64) < 1 || i > 26); ++r) n = 26 * n + i;
	for (t.e.c = --n, n = 0; r != a && !((i = e.charCodeAt(r) - 48) < 0 || i > 9); ++r) n = 10 * n + i;
	return t.e.r = --n, t;
}
function lm(e, t) {
	var n = e.t == "d" && t instanceof Date;
	if (e.z != null) try {
		return e.w = ns(e.z, n ? hs(t) : t);
	} catch {}
	try {
		return e.w = ns((e.XF || {}).numFmtId || (n ? 14 : 0), n ? hs(t) : t);
	} catch {
		return "" + t;
	}
}
function um(e, t, n) {
	return e == null || e.t == null || e.t == "z" ? "" : e.w === void 0 ? (e.t == "d" && !e.z && n && n.dateNF && (e.z = n.dateNF), e.t == "e" ? ng[e.v] || e.v : t == null ? lm(e, e.v) : lm(e, t)) : e.w;
}
function dm(e, t) {
	var n = t && t.sheet ? t.sheet : "Sheet1", r = {};
	return r[n] = e, {
		SheetNames: [n],
		Sheets: r
	};
}
function fm(e, t, n) {
	var r = n || {}, i = e ? e["!data"] != null : r.dense;
	ai != null && i == null && (i = ai);
	var a = e || (i ? { "!data": [] } : {});
	i && !a["!data"] && (a["!data"] = []);
	var o = 0, s = 0;
	if (a && r.origin != null) {
		if (typeof r.origin == "number") o = r.origin;
		else {
			var c = typeof r.origin == "string" ? om(r.origin) : r.origin;
			o = c.r, s = c.c;
		}
	}
	var l = {
		s: {
			c: 1e7,
			r: 1e7
		},
		e: {
			c: 0,
			r: 0
		}
	};
	if (a["!ref"]) {
		var u = cm(a["!ref"]);
		l.s.c = u.s.c, l.s.r = u.s.r, l.e.c = Math.max(l.e.c, u.e.c), l.e.r = Math.max(l.e.r, u.e.r), o == -1 && (l.e.r = o = a["!ref"] ? u.e.r + 1 : 0);
	} else l.s.c = l.e.c = l.s.r = l.e.r = 0;
	for (var d = [], f = !1, p = 0; p != t.length; ++p) if (t[p]) {
		if (!Array.isArray(t[p])) throw Error("aoa_to_sheet expects an array of arrays");
		var m = o + p;
		i && (a["!data"][m] || (a["!data"][m] = []), d = a["!data"][m]);
		for (var h = t[p], g = 0; g != h.length; ++g) if (h[g] !== void 0) {
			var _ = {
				v: h[g],
				t: ""
			}, v = s + g;
			if (l.s.r > m && (l.s.r = m), l.s.c > v && (l.s.c = v), l.e.r < m && (l.e.r = m), l.e.c < v && (l.e.c = v), f = !0, h[g] && typeof h[g] == "object" && !Array.isArray(h[g]) && !(h[g] instanceof Date)) _ = h[g];
			else if (Array.isArray(_.v) && (_.f = h[g][1], _.v = _.v[0]), _.v === null) {
				if (_.f) _.t = "n";
				else if (r.nullError) _.t = "e", _.v = 0;
				else if (r.sheetStubs) _.t = "z";
				else continue;
			} else typeof _.v == "number" ? isFinite(_.v) ? _.t = "n" : isNaN(_.v) ? (_.t = "e", _.v = 15) : (_.t = "e", _.v = 7) : typeof _.v == "boolean" ? _.t = "b" : _.v instanceof Date ? (_.z = r.dateNF || U[14], r.UTC || (_.v = hc(_.v)), r.cellDates ? (_.t = "d", _.w = ns(_.z, hs(_.v, r.date1904))) : (_.t = "n", _.v = hs(_.v, r.date1904), _.w = ns(_.z, _.v))) : _.t = "s";
			if (i) d[v] && d[v].z && (_.z = d[v].z), d[v] = _;
			else {
				var y = J(v) + (m + 1);
				a[y] && a[y].z && (_.z = a[y].z), a[y] = _;
			}
		}
	}
	return f && l.s.c < 104e5 && (a["!ref"] = X(l)), a;
}
function pm(e, t) {
	return fm(null, e, t);
}
function mm(e) {
	var t = e.read_shift(4);
	return t === 0 ? "" : e.read_shift(t, "dbcs");
}
function hm(e) {
	return {
		ich: e.read_shift(2),
		ifnt: e.read_shift(2)
	};
}
function gm(e, t) {
	var n = e.l, r = e.read_shift(1), i = mm(e), a = [], o = {
		t: i,
		h: i
	};
	if (r & 1) {
		for (var s = e.read_shift(4), c = 0; c != s; ++c) a.push(hm(e));
		o.r = a;
	} else o.r = [{
		ich: 0,
		ifnt: 0
	}];
	return e.l = n + t, o;
}
function _m(e) {
	var t = e.read_shift(4), n = e.read_shift(2);
	return n += e.read_shift(1) << 16, e.l++, {
		c: t,
		iStyleRef: n
	};
}
function eh(e) {
	var t = e.read_shift(2);
	return t += e.read_shift(1) << 16, e.l++, {
		c: -1,
		iStyleRef: t
	};
}
var th = mm;
function nh(e) {
	var t = e.read_shift(4);
	return t === 0 || t === 0xffffffff ? "" : e.read_shift(t, "dbcs");
}
var rh = mm, ih = nh;
function ah(e) {
	var t = e.slice(e.l, e.l + 4), n = t[0] & 1, r = t[0] & 2;
	e.l += 4;
	var i = r === 0 ? hf([
		0,
		0,
		0,
		0,
		t[0] & 252,
		t[1],
		t[2],
		t[3]
	], 0) : rp(t, 0) >> 2;
	return n ? i / 100 : i;
}
function oh(e) {
	var t = {
		s: {},
		e: {}
	};
	return t.s.r = e.read_shift(4), t.e.r = e.read_shift(4), t.s.c = e.read_shift(4), t.e.c = e.read_shift(4), t;
}
var sh = oh;
function ch(e) {
	if (e.length - e.l < 8) throw "XLS Xnum Buffer underflow";
	return e.read_shift(8, "f");
}
function lh(e, t) {
	var n = {
		2: "BITMAP",
		3: "METAFILEPICT",
		8: "DIB",
		14: "ENHMETAFILE"
	}, r = e.read_shift(4);
	switch (r) {
		case 0: return "";
		case 0xffffffff:
		case 0xfffffffe: return n[e.read_shift(4)] || "";
	}
	if (r > 400) throw Error("Unsupported Clipboard: " + r.toString(16));
	return e.l -= 4, e.read_shift(0, t == 1 ? "lpstr" : "lpwstr");
}
var uh = 2, dh = 3, fh = 12, ph = 81, mh = [80, ph], hh = {
	1: {
		n: "CodePage",
		t: uh
	},
	2: {
		n: "Category",
		t: 80
	},
	3: {
		n: "PresentationFormat",
		t: 80
	},
	4: {
		n: "ByteCount",
		t: dh
	},
	5: {
		n: "LineCount",
		t: dh
	},
	6: {
		n: "ParagraphCount",
		t: dh
	},
	7: {
		n: "SlideCount",
		t: dh
	},
	8: {
		n: "NoteCount",
		t: dh
	},
	9: {
		n: "HiddenCount",
		t: dh
	},
	10: {
		n: "MultimediaClipCount",
		t: dh
	},
	11: {
		n: "ScaleCrop",
		t: 11
	},
	12: {
		n: "HeadingPairs",
		t: 4108
	},
	13: {
		n: "TitlesOfParts",
		t: 4126
	},
	14: {
		n: "Manager",
		t: 80
	},
	15: {
		n: "Company",
		t: 80
	},
	16: {
		n: "LinksUpToDate",
		t: 11
	},
	17: {
		n: "CharacterCount",
		t: dh
	},
	19: {
		n: "SharedDoc",
		t: 11
	},
	22: {
		n: "HyperlinksChanged",
		t: 11
	},
	23: {
		n: "AppVersion",
		t: dh,
		p: "version"
	},
	24: {
		n: "DigSig",
		t: 65
	},
	26: {
		n: "ContentType",
		t: 80
	},
	27: {
		n: "ContentStatus",
		t: 80
	},
	28: {
		n: "Language",
		t: 80
	},
	29: {
		n: "Version",
		t: 80
	},
	255: {},
	0x80000000: {
		n: "Locale",
		t: 19
	},
	0x80000003: {
		n: "Behavior",
		t: 19
	},
	0x72627262: {}
}, gh = {
	1: {
		n: "CodePage",
		t: uh
	},
	2: {
		n: "Title",
		t: 80
	},
	3: {
		n: "Subject",
		t: 80
	},
	4: {
		n: "Author",
		t: 80
	},
	5: {
		n: "Keywords",
		t: 80
	},
	6: {
		n: "Comments",
		t: 80
	},
	7: {
		n: "Template",
		t: 80
	},
	8: {
		n: "LastAuthor",
		t: 80
	},
	9: {
		n: "RevNumber",
		t: 80
	},
	10: {
		n: "EditTime",
		t: 64
	},
	11: {
		n: "LastPrinted",
		t: 64
	},
	12: {
		n: "CreatedDate",
		t: 64
	},
	13: {
		n: "ModifiedDate",
		t: 64
	},
	14: {
		n: "PageCount",
		t: dh
	},
	15: {
		n: "WordCount",
		t: dh
	},
	16: {
		n: "CharCount",
		t: dh
	},
	17: {
		n: "Thumbnail",
		t: 71
	},
	18: {
		n: "Application",
		t: 80
	},
	19: {
		n: "DocSecurity",
		t: dh
	},
	255: {},
	0x80000000: {
		n: "Locale",
		t: 19
	},
	0x80000003: {
		n: "Behavior",
		t: 19
	},
	0x72627262: {}
}, _h = {
	1: "US",
	2: "CA",
	3: "",
	7: "RU",
	20: "EG",
	30: "GR",
	31: "NL",
	32: "BE",
	33: "FR",
	34: "ES",
	36: "HU",
	39: "IT",
	41: "CH",
	43: "AT",
	44: "GB",
	45: "DK",
	46: "SE",
	47: "NO",
	48: "PL",
	49: "DE",
	52: "MX",
	55: "BR",
	61: "AU",
	64: "NZ",
	66: "TH",
	81: "JP",
	82: "KR",
	84: "VN",
	86: "CN",
	90: "TR",
	105: "JS",
	213: "DZ",
	216: "MA",
	218: "LY",
	351: "PT",
	354: "IS",
	358: "FI",
	420: "CZ",
	886: "TW",
	961: "LB",
	962: "JO",
	963: "SY",
	964: "IQ",
	965: "KW",
	966: "SA",
	971: "AE",
	972: "IL",
	974: "QA",
	981: "IR",
	65535: "US"
}, eg = [
	null,
	"solid",
	"mediumGray",
	"darkGray",
	"lightGray",
	"darkHorizontal",
	"darkVertical",
	"darkDown",
	"darkUp",
	"darkGrid",
	"darkTrellis",
	"lightHorizontal",
	"lightVertical",
	"lightDown",
	"lightUp",
	"lightGrid",
	"lightTrellis",
	"gray125",
	"gray0625"
], tg = /*#__PURE__*/ ac(/*#__PURE__*/ function(e) {
	return e.map(function(e) {
		return [
			e >> 16 & 255,
			e >> 8 & 255,
			e & 255
		];
	});
}([
	0,
	0xffffff,
	0xff0000,
	65280,
	255,
	0xffff00,
	0xff00ff,
	65535,
	0,
	0xffffff,
	0xff0000,
	65280,
	255,
	0xffff00,
	0xff00ff,
	65535,
	8388608,
	32768,
	128,
	8421376,
	8388736,
	32896,
	0xc0c0c0,
	8421504,
	0x9999ff,
	0x993366,
	0xffffcc,
	0xccffff,
	6684774,
	0xff8080,
	26316,
	0xccccff,
	128,
	0xff00ff,
	0xffff00,
	65535,
	8388736,
	8388608,
	32896,
	255,
	52479,
	0xccffff,
	0xccffcc,
	0xffff99,
	0x99ccff,
	0xff99cc,
	0xcc99ff,
	0xffcc99,
	3368703,
	3394764,
	0x99cc00,
	0xffcc00,
	0xff9900,
	0xff6600,
	6710937,
	9868950,
	13158,
	3381606,
	13056,
	3355392,
	0x993300,
	0x993366,
	3355545,
	3355443,
	0,
	0xffffff,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0
])), ng = {
	0: "#NULL!",
	7: "#DIV/0!",
	15: "#VALUE!",
	23: "#REF!",
	29: "#NAME?",
	36: "#NUM!",
	42: "#N/A",
	43: "#GETTING_DATA",
	255: "#WTF?"
}, rg = {
	"#NULL!": 0,
	"#DIV/0!": 7,
	"#VALUE!": 15,
	"#REF!": 23,
	"#NAME?": 29,
	"#NUM!": 36,
	"#N/A": 42,
	"#GETTING_DATA": 43,
	"#WTF?": 255
}, ig = [
	"_xlnm.Consolidate_Area",
	"_xlnm.Auto_Open",
	"_xlnm.Auto_Close",
	"_xlnm.Extract",
	"_xlnm.Database",
	"_xlnm.Criteria",
	"_xlnm.Print_Area",
	"_xlnm.Print_Titles",
	"_xlnm.Recorder",
	"_xlnm.Data_Form",
	"_xlnm.Auto_Activate",
	"_xlnm.Auto_Deactivate",
	"_xlnm.Sheet_Title",
	"_xlnm._FilterDatabase"
], ag = {
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": "workbooks",
	"application/vnd.ms-excel.sheet.macroEnabled.main+xml": "workbooks",
	"application/vnd.ms-excel.sheet.binary.macroEnabled.main": "workbooks",
	"application/vnd.ms-excel.addin.macroEnabled.main+xml": "workbooks",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": "workbooks",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": "sheets",
	"application/vnd.ms-excel.worksheet": "sheets",
	"application/vnd.ms-excel.binIndexWs": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": "charts",
	"application/vnd.ms-excel.chartsheet": "charts",
	"application/vnd.ms-excel.macrosheet+xml": "macros",
	"application/vnd.ms-excel.macrosheet": "macros",
	"application/vnd.ms-excel.intlmacrosheet": "TODO",
	"application/vnd.ms-excel.binIndexMs": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": "dialogs",
	"application/vnd.ms-excel.dialogsheet": "dialogs",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml": "strs",
	"application/vnd.ms-excel.sharedStrings": "strs",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": "styles",
	"application/vnd.ms-excel.styles": "styles",
	"application/vnd.openxmlformats-package.core-properties+xml": "coreprops",
	"application/vnd.openxmlformats-officedocument.custom-properties+xml": "custprops",
	"application/vnd.openxmlformats-officedocument.extended-properties+xml": "extprops",
	"application/vnd.openxmlformats-officedocument.customXmlProperties+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.customProperty": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": "comments",
	"application/vnd.ms-excel.comments": "comments",
	"application/vnd.ms-excel.threadedcomments+xml": "threadedcomments",
	"application/vnd.ms-excel.person+xml": "people",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml": "metadata",
	"application/vnd.ms-excel.sheetMetadata": "metadata",
	"application/vnd.ms-excel.pivotTable": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotTable+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.chart+xml": "TODO",
	"application/vnd.ms-office.chartcolorstyle+xml": "TODO",
	"application/vnd.ms-office.chartstyle+xml": "TODO",
	"application/vnd.ms-office.chartex+xml": "TODO",
	"application/vnd.ms-excel.calcChain": "calcchains",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.calcChain+xml": "calcchains",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.printerSettings": "TODO",
	"application/vnd.ms-office.activeX": "TODO",
	"application/vnd.ms-office.activeX+xml": "TODO",
	"application/vnd.ms-excel.attachedToolbars": "TODO",
	"application/vnd.ms-excel.connections": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": "TODO",
	"application/vnd.ms-excel.externalLink": "links",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.externalLink+xml": "links",
	"application/vnd.ms-excel.pivotCacheDefinition": "TODO",
	"application/vnd.ms-excel.pivotCacheRecords": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheDefinition+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.pivotCacheRecords+xml": "TODO",
	"application/vnd.ms-excel.queryTable": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.queryTable+xml": "TODO",
	"application/vnd.ms-excel.userNames": "TODO",
	"application/vnd.ms-excel.revisionHeaders": "TODO",
	"application/vnd.ms-excel.revisionLog": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.revisionHeaders+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.revisionLog+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.userNames+xml": "TODO",
	"application/vnd.ms-excel.tableSingleCells": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.tableSingleCells+xml": "TODO",
	"application/vnd.ms-excel.slicer": "TODO",
	"application/vnd.ms-excel.slicerCache": "TODO",
	"application/vnd.ms-excel.slicer+xml": "TODO",
	"application/vnd.ms-excel.slicerCache+xml": "TODO",
	"application/vnd.ms-excel.wsSortMap": "TODO",
	"application/vnd.ms-excel.table": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.theme+xml": "themes",
	"application/vnd.openxmlformats-officedocument.themeOverride+xml": "TODO",
	"application/vnd.ms-excel.Timeline+xml": "TODO",
	"application/vnd.ms-excel.TimelineCache+xml": "TODO",
	"application/vnd.ms-office.vbaProject": "vba",
	"application/vnd.ms-office.vbaProjectSignature": "TODO",
	"application/vnd.ms-office.volatileDependencies": "TODO",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.volatileDependencies+xml": "TODO",
	"application/vnd.ms-excel.controlproperties+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.model+data": "TODO",
	"application/vnd.ms-excel.Survey+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawing+xml": "drawings",
	"application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramColors+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramData+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramLayout+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.drawingml.diagramStyle+xml": "TODO",
	"application/vnd.openxmlformats-officedocument.vmlDrawing": "TODO",
	"application/vnd.openxmlformats-package.relationships+xml": "rels",
	"application/vnd.openxmlformats-officedocument.oleObject": "TODO",
	"image/png": "TODO",
	sheet: "js"
}, og = {
	WB: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
	SHEET: "http://sheetjs.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
	HLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink",
	VML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/vmlDrawing",
	XPATH: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLinkPath",
	XMISS: "http://schemas.microsoft.com/office/2006/relationships/xlExternalLinkPath/xlPathMissing",
	XLINK: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/externalLink",
	CXML: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXml",
	CXMLP: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/customXmlProps",
	CMNT: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments",
	CORE_PROPS: "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties",
	EXT_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties",
	CUST_PROPS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties",
	SST: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings",
	STY: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles",
	THEME: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme",
	CHART: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart",
	CHARTEX: "http://schemas.microsoft.com/office/2014/relationships/chartEx",
	CS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/chartsheet",
	WS: ["http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet", "http://purl.oclc.org/ooxml/officeDocument/relationships/worksheet"],
	DS: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/dialogsheet",
	MS: "http://schemas.microsoft.com/office/2006/relationships/xlMacrosheet",
	IMG: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image",
	DRAW: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing",
	XLMETA: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata",
	TCMNT: "http://schemas.microsoft.com/office/2017/10/relationships/threadedComment",
	PEOPLE: "http://schemas.microsoft.com/office/2017/10/relationships/person",
	CONN: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/connections",
	VBA: "http://schemas.microsoft.com/office/2006/relationships/vbaProject"
};
function sg(e) {
	var t = e.lastIndexOf("/");
	return e.slice(0, t + 1) + "_rels/" + e.slice(t + 1) + ".rels";
}
function cg(e, t) {
	var n = { "!id": {} };
	if (!e) return n;
	t.charAt(0) !== "/" && (t = "/" + t);
	var r = {};
	return (e.match(nu) || []).forEach(function(e) {
		var i = K(e);
		if (i[0] === "<Relationship") {
			var a = {};
			a.Type = i.Type, a.Target = q(i.Target), a.Id = i.Id, i.TargetMode && (a.TargetMode = i.TargetMode);
			var o = i.TargetMode === "External" ? i.Target : gl(i.Target, t);
			n[o] = a, r[i.Id] = a;
		}
	}), n["!id"] = r, n;
}
var lg = "application/vnd.oasis.opendocument.spreadsheet", ug = [
	["cp:category", "Category"],
	["cp:contentStatus", "ContentStatus"],
	["cp:keywords", "Keywords"],
	["cp:lastModifiedBy", "LastAuthor"],
	["cp:lastPrinted", "LastPrinted"],
	["cp:revision", "RevNumber"],
	["cp:version", "Version"],
	["dc:creator", "Author"],
	["dc:description", "Comments"],
	["dc:identifier", "Identifier"],
	["dc:language", "Language"],
	["dc:subject", "Subject"],
	["dc:title", "Title"],
	[
		"dcterms:created",
		"CreatedDate",
		"date"
	],
	[
		"dcterms:modified",
		"ModifiedDate",
		"date"
	]
];
function dg(e) {
	var t = {};
	e = ed(e);
	for (var n = 0; n < ug.length; ++n) {
		var r = ug[n], i = nl(e, r[0]);
		i != null && i.length > 0 && (t[r[1]] = q(i[1])), r[2] === "date" && t[r[1]] && (t[r[1]] = rc(t[r[1]]));
	}
	return t;
}
var fg = [
	[
		"Application",
		"Application",
		"string"
	],
	[
		"AppVersion",
		"AppVersion",
		"string"
	],
	[
		"Company",
		"Company",
		"string"
	],
	[
		"DocSecurity",
		"DocSecurity",
		"string"
	],
	[
		"Manager",
		"Manager",
		"string"
	],
	[
		"HyperlinksChanged",
		"HyperlinksChanged",
		"bool"
	],
	[
		"SharedDoc",
		"SharedDoc",
		"bool"
	],
	[
		"LinksUpToDate",
		"LinksUpToDate",
		"bool"
	],
	[
		"ScaleCrop",
		"ScaleCrop",
		"bool"
	],
	[
		"HeadingPairs",
		"HeadingPairs",
		"raw"
	],
	[
		"TitlesOfParts",
		"TitlesOfParts",
		"raw"
	]
];
function pg(e, t, n, r) {
	var i = [];
	if (typeof e == "string") i = ad(e, r);
	else for (var a = 0; a < e.length; ++a) i = i.concat(e[a].map(function(e) {
		return { v: e };
	}));
	var o = typeof t == "string" ? ad(t, r).map(function(e) {
		return e.v;
	}) : t, s = 0, c = 0;
	if (o.length > 0) for (var l = 0; l !== i.length; l += 2) {
		switch (c = +i[l + 1].v, i[l].v) {
			case "Worksheets":
			case "工作表":
			case "Листы":
			case "أوراق العمل":
			case "ワークシート":
			case "גליונות עבודה":
			case "Arbeitsblätter":
			case "Çalışma Sayfaları":
			case "Feuilles de calcul":
			case "Fogli di lavoro":
			case "Folhas de cálculo":
			case "Planilhas":
			case "Regneark":
			case "Hojas de cálculo":
			case "Werkbladen":
				n.Worksheets = c, n.SheetNames = o.slice(s, s + c);
				break;
			case "Named Ranges":
			case "Rangos con nombre":
			case "名前付き一覧":
			case "Benannte Bereiche":
			case "Navngivne områder":
				n.NamedRanges = c, n.DefinedNames = o.slice(s, s + c);
				break;
			case "Charts":
			case "Diagramme": n.Chartsheets = c, n.ChartNames = o.slice(s, s + c);
		}
		s += c;
	}
}
var mg = /<[^<>]+>[^<]*/g, hg = {
	Title: "Title",
	Subject: "Subject",
	Author: "Author",
	Keywords: "Keywords",
	Comments: "Description",
	LastAuthor: "LastAuthor",
	RevNumber: "Revision",
	Application: "AppName",
	LastPrinted: "LastPrinted",
	CreatedDate: "Created",
	ModifiedDate: "LastSaved",
	Category: "Category",
	Manager: "Manager",
	Company: "Company",
	AppVersion: "Version",
	ContentStatus: "ContentStatus",
	Identifier: "Identifier",
	Language: "Language"
}, gg;
function _g(e, t, n) {
	gg ||= ds(hg), e[t = gg[t] || t] = n;
}
function e_(e) {
	var t = e.read_shift(4), n = e.read_shift(4);
	return (/* @__PURE__ */ new Date((n / 1e7 * 2 ** 32 + t / 1e7 - 0x2b6109100) * 1e3)).toISOString().replace(/\.000/, "");
}
function t_(e, t, n) {
	return t === 31 ? e.read_shift(0, "lpwstr") : function(e, t, n) {
		var r = e.l, i = e.read_shift(0, "lpstr-cp");
		if (n) for (; e.l - r & 3;) ++e.l;
		return i;
	}(e, t, n);
}
function n_(e, t, n) {
	return t_(e, t, n === !1 ? 0 : 4);
}
function r_(e, t) {
	if (!t) throw Error("VtUnalignedString must have positive length");
	return t_(e, t, 0);
}
function i_(e) {
	for (var t = e.read_shift(4), n = [], r = 0; r != t; ++r) {
		var i = e.l;
		n[r] = e.read_shift(0, "lpwstr").replace(ea, ""), e.l - i & 2 && (e.l += 2);
	}
	return n;
}
function a_(e) {
	for (var t = e.read_shift(4), n = [], r = 0; r != t; ++r) n[r] = e.read_shift(0, "lpstr-cp").replace(ea, "");
	return n;
}
function o_(e) {
	var t = e.l, n = d_(e, ph);
	return e[e.l] == 0 && e[e.l + 1] == 0 && e.l - t & 2 && (e.l += 2), [n, d_(e, dh)];
}
function s_(e) {
	for (var t = e.read_shift(4), n = [], r = 0; r < t / 2; ++r) n.push(o_(e));
	return n;
}
function c_(e, t) {
	for (var n = e.read_shift(4), r = {}, i = 0; i != n; ++i) {
		var a = e.read_shift(4), o = e.read_shift(4);
		r[a] = e.read_shift(o, t === 1200 ? "utf16le" : "utf8").replace(ea, "").replace(ta, "!"), t === 1200 && o % 2 && (e.l += 2);
	}
	return e.l & 3 && (e.l = e.l >> 3 << 2), r;
}
function l_(e) {
	var t = e.read_shift(4), n = e.slice(e.l, e.l + t);
	return e.l += t, (t & 3) > 0 && (e.l += 4 - (t & 3) & 3), n;
}
function u_(e) {
	var t = {};
	return t.Size = e.read_shift(4), e.l += t.Size + 3 - (t.Size - 1) % 4, t;
}
function d_(e, t, n) {
	var r = e.read_shift(2), i, a = n || {};
	if (e.l += 2, t !== fh && r !== t && mh.indexOf(t) === -1 && ((t & 65534) != 4126 || (r & 65534) != 4126)) throw Error("Expected type " + t + " saw " + r);
	switch (t === fh ? r : t) {
		case 2: return i = e.read_shift(2, "i"), a.raw || (e.l += 2), i;
		case 3: return i = e.read_shift(4, "i");
		case 11: return e.read_shift(4) !== 0;
		case 19: return i = e.read_shift(4);
		case 30:
		case 31:
			e.l += 4, val = n_(e, e[e.l - 4]).replace(/(^|[^\u0000])\u0000+$/, "$1");
			break;
		case 64: return e_(e);
		case 65: return l_(e);
		case 71: return u_(e);
		case 80: return n_(e, r, !a.raw).replace(ea, "");
		case 81: return r_(e, r).replace(ea, "");
		case 4108: return s_(e);
		case 4126:
		case 4127: return r == 4127 ? i_(e) : a_(e);
		default: throw Error("TypedPropertyValue unrecognized type " + t + " " + r);
	}
}
function f_(e, t) {
	var n = e.l, r = e.read_shift(4), i = e.read_shift(4), a = [], o = 0, s = 0, c = -1, l = {};
	for (o = 0; o != i; ++o) {
		var u = e.read_shift(4), d = e.read_shift(4);
		a[o] = [u, d + n];
	}
	a.sort(function(e, t) {
		return e[1] - t[1];
	});
	var f = {};
	for (o = 0; o != i; ++o) {
		if (e.l !== a[o][1]) {
			var p = !0;
			if (o > 0 && t) switch (t[a[o - 1][0]].t) {
				case 2:
					e.l + 2 === a[o][1] && (e.l += 2, p = !1);
					break;
				case 80:
				case 4108: e.l <= a[o][1] && (e.l = a[o][1], p = !1);
			}
			if ((!t || o == 0) && e.l <= a[o][1] && (p = !1, e.l = a[o][1]), p) throw Error("Read Error: Expected address " + a[o][1] + " at " + e.l + " :" + o);
		}
		if (t) {
			if (a[o][0] == 0 && a.length > o + 1 && a[o][1] == a[o + 1][1]) continue;
			var m = t[a[o][0]];
			if (f[m.n] = d_(e, m.t, { raw: !0 }), m.p === "version" && (f[m.n] = String(f[m.n] >> 16) + "." + ("0000" + String(f[m.n] & 65535)).slice(-4)), m.n == "CodePage") switch (f[m.n]) {
				case 0: f[m.n] = 1252;
				case 874:
				case 932:
				case 936:
				case 949:
				case 950:
				case 1250:
				case 1251:
				case 1253:
				case 1254:
				case 1255:
				case 1256:
				case 1257:
				case 1258:
				case 1e4:
				case 1200:
				case 1201:
				case 1252:
				case 65e3:
				case -536:
				case 65001:
				case -535:
					hr(s = f[m.n] >>> 0 & 65535);
					break;
				default: throw Error("Unsupported CodePage: " + f[m.n]);
			}
		} else if (a[o][0] === 1) {
			if (s = f.CodePage = d_(e, uh), hr(s), c !== -1) {
				var h = e.l;
				e.l = a[c][1], l = c_(e, s), e.l = h;
			}
		} else if (a[o][0] === 0) {
			if (s === 0) {
				c = o, e.l = a[o + 1][1];
				continue;
			}
			l = c_(e, s);
		} else {
			var g = l[a[o][0]], _;
			switch (e[e.l]) {
				case 65:
					e.l += 4, _ = l_(e);
					break;
				case 30:
				case 31:
					e.l += 4, _ = n_(e, e[e.l - 4]).replace(/(^|[^\u0000])\u0000+$/, "$1");
					break;
				case 3:
					e.l += 4, _ = e.read_shift(4, "i");
					break;
				case 19:
					e.l += 4, _ = e.read_shift(4);
					break;
				case 5:
					e.l += 4, _ = e.read_shift(8, "f");
					break;
				case 11:
					e.l += 4, _ = h_(e, 4);
					break;
				case 64:
					e.l += 4, _ = rc(e_(e));
					break;
				default: throw Error("unparsed value: " + e[e.l]);
			}
			f[g] = _;
		}
	}
	return e.l = n + r, f;
}
function p_(e, t, n) {
	var r = e.content;
	if (!r) return {};
	dp(r, 0);
	var i, a, o, s, c = 0;
	r.chk("feff", "Byte Order: "), r.read_shift(2);
	var l = r.read_shift(4), u = r.read_shift(16);
	if (u !== W.utils.consts.HEADER_CLSID && u !== n) throw Error("Bad PropertySet CLSID " + u);
	if ((i = r.read_shift(4)) !== 1 && i !== 2) throw Error("Unrecognized #Sets: " + i);
	if (a = r.read_shift(16), s = r.read_shift(4), i === 1 && s !== r.l) throw Error("Length mismatch: " + s + " !== " + r.l);
	i === 2 && (o = r.read_shift(16), c = r.read_shift(4));
	var d = f_(r, t), f = { SystemIdentifier: l };
	for (var p in d) f[p] = d[p];
	if (f.FMTID = a, i === 1) return f;
	if (c - r.l == 2 && (r.l += 2), r.l !== c) throw Error("Length mismatch 2: " + r.l + " !== " + c);
	var m;
	try {
		m = f_(r, null);
	} catch {}
	for (p in m) f[p] = m[p];
	return f.FMTID = [a, o], f;
}
function m_(e, t) {
	return e.read_shift(t), null;
}
function h_(e, t) {
	return e.read_shift(t) === 1;
}
function g_(e) {
	return e.read_shift(2, "u");
}
function __(e, t) {
	return function(e, t, n) {
		for (var r = [], i = e.l + t; e.l < i;) r.push(n(e, i - e.l));
		if (i !== e.l) throw Error("Slurp error");
		return r;
	}(e, t, g_);
}
function e1(e) {
	var t = e.read_shift(1);
	return e.read_shift(1) === 1 ? t : t === 1;
}
function t1(e, t, n) {
	var r = e.read_shift(n && n.biff >= 12 ? 2 : 1), i = "sbcs-cont", a = dr;
	n && n.biff >= 8 && (dr = 1200), !n || n.biff == 8 ? e.read_shift(1) && (i = "dbcs-cont") : n.biff == 12 && (i = "wstr"), n.biff >= 2 && n.biff <= 5 && (i = "cpstr");
	var o = r ? e.read_shift(r, i) : "";
	return dr = a, o;
}
function n1(e) {
	var t = dr;
	dr = 1200;
	var n = e.read_shift(2), r = e.read_shift(1), i = r & 4, a = r & 8, o = 1 + (r & 1), s = 0, c, l = {};
	a && (s = e.read_shift(2)), i && (c = e.read_shift(4));
	var u = o == 2 ? "dbcs-cont" : "sbcs-cont", d = n === 0 ? "" : e.read_shift(n, u);
	return a && (e.l += 4 * s), i && (e.l += c), l.t = d, a || (l.raw = "<t>" + l.t + "</t>", l.r = l.t), dr = t, l;
}
function r1(e, t, n) {
	if (n) {
		if (n.biff >= 2 && n.biff <= 5) return e.read_shift(t, "cpstr");
		if (n.biff >= 12) return e.read_shift(t, "dbcs-cont");
	}
	return e.read_shift(1) === 0 ? e.read_shift(t, "sbcs-cont") : e.read_shift(t, "dbcs-cont");
}
function i1(e, t, n) {
	var r = e.read_shift(n && n.biff == 2 ? 1 : 2);
	return r === 0 ? (e.l++, "") : r1(e, r, n);
}
function a1(e, t, n) {
	if (n.biff > 5) return i1(e, t, n);
	var r = e.read_shift(1);
	return r === 0 ? (e.l++, "") : e.read_shift(r, n.biff <= 4 || !e.lens ? "cpstr" : "sbcs-cont");
}
function o1(e) {
	var t = e.read_shift(1);
	e.l++;
	var n = e.read_shift(2);
	return e.l += 2, [t, n];
}
function s1(e) {
	var t = e.read_shift(4), n = e.l, r = !1;
	t > 24 && (e.l += t - 24, e.read_shift(16) === "795881f43b1d7f48af2c825dc4852763" && (r = !0), e.l = n);
	var i = e.read_shift((r ? t - 24 : t) >> 1, "utf16le").replace(ea, "");
	return r && (e.l += 24), i;
}
function c1(e) {
	for (var t = e.read_shift(2), n = ""; t-- > 0;) n += "../";
	var r = e.read_shift(0, "lpstr-ansi");
	if (e.l += 2, e.read_shift(2) != 57005) throw Error("Bad FileMoniker");
	if (e.read_shift(4) === 0) return n + r.replace(/\\/g, "/");
	var i = e.read_shift(4);
	if (e.read_shift(2) != 3) throw Error("Bad FileMoniker");
	var a = e.read_shift(i >> 1, "utf16le").replace(ea, "");
	return n + a;
}
function l1(e) {
	var t = e.read_shift(4);
	return t > 0 ? e.read_shift(t, "utf16le").replace(ea, "") : "";
}
function u1(e) {
	return [
		e.read_shift(1),
		e.read_shift(1),
		e.read_shift(1),
		e.read_shift(1)
	];
}
function d1(e, t) {
	var n = u1(e, t);
	return n[3] = 0, n;
}
function f1(e, t, n) {
	var r = {
		r: e.read_shift(2),
		c: e.read_shift(2),
		ixfe: 0
	};
	return n && n.biff == 2 || t == 7 ? (r.ixfe = e.read_shift(1) & 63, e.l += 2) : r.ixfe = e.read_shift(2), r;
}
function p1(e, t, n) {
	return t === 0 ? "" : a1(e, t, n);
}
function m1(e, t, n) {
	var r = n.biff > 8 ? 4 : 2;
	return [
		e.read_shift(r),
		e.read_shift(r, "i"),
		e.read_shift(r, "i")
	];
}
function h1(e) {
	return [e.read_shift(2), ah(e)];
}
function g1(e) {
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(2), i = e.read_shift(2);
	return {
		s: {
			c: r,
			r: t
		},
		e: {
			c: i,
			r: n
		}
	};
}
function _1(e) {
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(1), i = e.read_shift(1);
	return {
		s: {
			c: r,
			r: t
		},
		e: {
			c: i,
			r: n
		}
	};
}
var e0 = _1;
function t0(e) {
	e.l += 4;
	var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(2);
	return e.l += 12, [
		n,
		t,
		r
	];
}
function n0(e) {
	e.l += 2, e.l += e.read_shift(2);
}
var r0 = {
	0: n0,
	4: n0,
	5: n0,
	6: n0,
	7: function(e) {
		return e.l += 4, e.cf = e.read_shift(2), {};
	},
	8: n0,
	9: n0,
	10: n0,
	11: n0,
	12: n0,
	13: function(e) {
		var t = {};
		return e.l += 4, e.l += 16, t.fSharedNote = e.read_shift(2), e.l += 4, t;
	},
	14: n0,
	15: n0,
	16: n0,
	17: n0,
	18: n0,
	19: n0,
	20: n0,
	21: t0
};
function i0(e, t) {
	var n = {
		BIFFVer: 0,
		dt: 0
	};
	switch (n.BIFFVer = e.read_shift(2), (t -= 2) >= 2 && (n.dt = e.read_shift(2), e.l -= 2), n.BIFFVer) {
		case 1536:
		case 1280:
		case 1024:
		case 768:
		case 512:
		case 2:
		case 7: break;
		default: if (t > 6) throw Error("Unexpected BIFF Ver " + n.BIFFVer);
	}
	return e.read_shift(t), n;
}
function a0(e, t, n) {
	var r = 0;
	n && n.biff == 2 || (r = e.read_shift(2));
	var i = e.read_shift(2);
	return n && n.biff == 2 && (r = 1 - (i >> 15), i &= 32767), [{
		Unsynced: r & 1,
		DyZero: (r & 2) >> 1,
		ExAsc: (r & 4) >> 2,
		ExDsc: (r & 8) >> 3
	}, i];
}
function o0(e, t, n) {
	var r = e.l + t, i = n.biff == 8 || !n.biff ? 4 : 2, a = e.read_shift(i), o = e.read_shift(i), s = e.read_shift(2), c = e.read_shift(2);
	return e.l = r, {
		s: {
			r: a,
			c: s
		},
		e: {
			r: o,
			c
		}
	};
}
function s0(e, t, n) {
	var r = e.read_shift(2), i, a = {
		fBuiltIn: r & 1,
		fWantAdvise: r >>> 1 & 1,
		fWantPict: r >>> 2 & 1,
		fOle: r >>> 3 & 1,
		fOleLink: r >>> 4 & 1,
		cf: r >>> 5 & 1023,
		fIcon: r >>> 15 & 1
	};
	return n.sbcch === 14849 && (i = function(e, t, n) {
		e.l += 4, t -= 4;
		var r = e.l + t, i = t1(e, t, n), a = e.read_shift(2);
		if (r -= e.l, a !== r) throw Error("Malformed AddinUdf: padding = " + r + " != " + a);
		return e.l += a, i;
	}(e, t - 2, n)), a.body = i || e.read_shift(t - 2), typeof i == "string" && (a.Name = i), a;
}
function c0(e, t, n) {
	var r = e.l + t, i = e.read_shift(2), a = e.read_shift(1), o = e.read_shift(1), s = e.read_shift(n && n.biff == 2 ? 1 : 2), c = 0;
	(!n || n.biff >= 5) && (n.biff != 5 && (e.l += 2), c = e.read_shift(2), n.biff == 5 && (e.l += 2), e.l += 4);
	var l = r1(e, o, n);
	i & 32 && (l = ig[l.charCodeAt(0)]);
	var u = r - e.l;
	n && n.biff == 2 && --u;
	var d = r == e.l || s === 0 || !(u > 0) ? [] : function(e, t, n, r) {
		var i = e.l + t, a = d3(e, r, n), o;
		return i !== e.l && (o = u3(e, i - e.l, a, n)), [a, o];
	}(e, u, n, s);
	return {
		chKey: a,
		Name: l,
		itab: c,
		rgce: d
	};
}
function l0(e, t, n) {
	if (n.biff < 8 || !(n.biff > 8) && t == e[e.l] + +(e[e.l + 1] == 3) + 1) return function(e, t, n) {
		e[e.l + 1] == 3 && e[e.l]++;
		var r = t1(e, t, n);
		return r.charCodeAt(0) == 3 ? r.slice(1) : r;
	}(e, t, n);
	for (var r = [], i = e.l + t, a = e.read_shift(n.biff > 8 ? 4 : 2); a-- !== 0;) r.push(m1(e, n.biff > 8 ? 12 : 6, n));
	if (e.l != i) throw Error("Bad ExternSheet: " + e.l + " != " + i);
	return r;
}
function u0(e, t, n) {
	var r = e0(e, 6);
	switch (n.biff) {
		case 2:
			e.l++, t -= 7;
			break;
		case 3:
		case 4:
			e.l += 2, t -= 8;
			break;
		default: e.l += 6, t -= 12;
	}
	return [r, function(e, t, n) {
		var r = e.l + t, i = n.biff == 2 ? 1 : 2, a, o = e.read_shift(i);
		if (o == 65535) return [[], fp(e, t - 2)];
		var s = d3(e, o, n);
		return t !== o + i && (a = u3(e, t - o - i, s, n)), e.l = r, [s, a];
	}(e, t, n, r)];
}
var d0 = { 8: function(e, t) {
	var n = e.l + t;
	e.l += 10;
	var r = e.read_shift(2);
	e.l += 4, e.l += 2, e.l += 2, e.l += 2, e.l += 4;
	var i = e.read_shift(1);
	return e.l += i, e.l = n, { fmt: r };
} };
function f0(e, t, n) {
	if (!n.cellStyles) return fp(e, t);
	var r = n && n.biff >= 12 ? 4 : 2, i = e.read_shift(r), a = e.read_shift(r), o = e.read_shift(r), s = e.read_shift(r), c = e.read_shift(2);
	r == 2 && (e.l += 2);
	var l = {
		s: i,
		e: a,
		w: o,
		ixfe: s,
		flags: c
	};
	return (n.biff >= 5 || !n.biff) && (l.level = c >> 8 & 7), l;
}
var p0 = [
	2,
	3,
	48,
	49,
	131,
	139,
	140,
	245
], m0 = /*#__PURE__*/ (function() {
	var e = {
		1: 437,
		2: 850,
		3: 1252,
		4: 1e4,
		100: 852,
		101: 866,
		102: 865,
		103: 861,
		104: 895,
		105: 620,
		106: 737,
		107: 857,
		120: 950,
		121: 949,
		122: 936,
		123: 932,
		124: 874,
		125: 1255,
		126: 1256,
		150: 10007,
		151: 10029,
		152: 10006,
		200: 1250,
		201: 1251,
		202: 1254,
		203: 1253,
		0: 20127,
		8: 865,
		9: 437,
		10: 850,
		11: 437,
		13: 437,
		14: 850,
		15: 437,
		16: 850,
		17: 437,
		18: 850,
		19: 932,
		20: 850,
		21: 437,
		22: 850,
		23: 865,
		24: 437,
		25: 437,
		26: 850,
		27: 437,
		28: 863,
		29: 850,
		31: 852,
		34: 852,
		35: 852,
		36: 860,
		37: 850,
		38: 866,
		55: 850,
		64: 852,
		77: 936,
		78: 949,
		79: 950,
		80: 874,
		87: 1252,
		88: 1252,
		89: 1252,
		108: 863,
		134: 737,
		135: 852,
		136: 857,
		204: 1257,
		255: 16969
	}, t = ds({
		1: 437,
		2: 850,
		3: 1252,
		4: 1e4,
		100: 852,
		101: 866,
		102: 865,
		103: 861,
		104: 895,
		105: 620,
		106: 737,
		107: 857,
		120: 950,
		121: 949,
		122: 936,
		123: 932,
		124: 874,
		125: 1255,
		126: 1256,
		150: 10007,
		151: 10029,
		152: 10006,
		200: 1250,
		201: 1251,
		202: 1254,
		203: 1253,
		0: 20127
	});
	function n(t, n) {
		var r = n || {};
		r.dateNF ||= "yyyymmdd";
		var i = pm(function(t, n) {
			var r = [], i = fi(1);
			switch (n.type) {
				case "base64":
					i = mi(li(t));
					break;
				case "binary":
					i = mi(t);
					break;
				case "buffer":
				case "array": i = t;
			}
			dp(i, 0);
			var a = i.read_shift(1), o = !!(a & 136), s = !1, c = !1;
			switch (a) {
				case 2:
				case 3: break;
				case 48:
				case 49:
					o = s = !0;
					break;
				case 131:
				case 139: break;
				case 140:
					c = !0;
					break;
				case 245: break;
				default: throw Error("DBF Unsupported Version: " + a.toString(16));
			}
			var l = 0, u = 521;
			a == 2 && (l = i.read_shift(2)), i.l += 3, a != 2 && (l = i.read_shift(4)), l > 1048576 && (l = 1e6), a != 2 && (u = i.read_shift(2));
			var d = i.read_shift(2);
			n.codepage, a != 2 && (i.l += 16, i.read_shift(1), i[i.l] !== 0 && e[i[i.l]], i.l += 1, i.l += 2), c && (i.l += 36);
			for (var f = [], p = {}, m = Math.min(i.length, a == 2 ? 521 : u - 10 - (s ? 264 : 0)), h = c ? 32 : 11; i.l < m && i[i.l] != 13;) switch (p = {}, p.name = hi(i.slice(i.l, i.l + h)).replace(/[\u0000\r\n][\S\s]*$/g, ""), i.l += h, p.type = String.fromCharCode(i.read_shift(1)), a != 2 && !c && (p.offset = i.read_shift(4)), p.len = i.read_shift(1), a == 2 && (p.offset = i.read_shift(2)), p.dec = i.read_shift(1), p.name.length && f.push(p), a != 2 && (i.l += c ? 13 : 14), p.type) {
				case "B":
					(!s || p.len != 8) && n.WTF && console.log("Skipping " + p.name + ":" + p.type);
					break;
				case "G":
				case "P":
					n.WTF && console.log("Skipping " + p.name + ":" + p.type);
					break;
				case "+":
				case "0":
				case "@":
				case "C":
				case "D":
				case "F":
				case "I":
				case "L":
				case "M":
				case "N":
				case "O":
				case "T":
				case "Y": break;
				default: throw Error("Unknown Field Type: " + p.type);
			}
			if (i[i.l] !== 13 && (i.l = u - 1), i.read_shift(1) !== 13) throw Error("DBF Terminator not found " + i.l + " " + i[i.l]);
			i.l = u;
			var g = 0, _ = 0;
			for (r[0] = [], _ = 0; _ != f.length; ++_) r[0][_] = f[_].name;
			for (; l-- > 0;) if (i[i.l] === 42) i.l += d;
			else for (++i.l, r[++g] = [], _ = 0, _ = 0; _ != f.length; ++_) {
				var v = i.slice(i.l, i.l + f[_].len);
				i.l += f[_].len, dp(v, 0);
				var y = hi(v);
				switch (f[_].type) {
					case "C":
						y.trim().length && (r[g][_] = y.replace(/([^\s])\s+$/, "$1"));
						break;
					case "D":
						y.length === 8 ? (r[g][_] = new Date(Date.UTC(+y.slice(0, 4), y.slice(4, 6) - 1, +y.slice(6, 8), 0, 0, 0, 0)), n && n.UTC || (r[g][_] = mc(r[g][_]))) : r[g][_] = y;
						break;
					case "F":
						r[g][_] = parseFloat(y.trim());
						break;
					case "+":
					case "I":
						r[g][_] = c ? v.read_shift(-4, "i") ^ 0x80000000 : v.read_shift(4, "i");
						break;
					case "L":
						switch (y.trim().toUpperCase()) {
							case "Y":
							case "T":
								r[g][_] = !0;
								break;
							case "N":
							case "F":
								r[g][_] = !1;
								break;
							case "":
							case "\0":
							case "?": break;
							default: throw Error("DBF Unrecognized L:|" + y + "|");
						}
						break;
					case "M":
						if (!o) throw Error("DBF Unexpected MEMO for type " + a.toString(16));
						r[g][_] = "##MEMO##" + (c ? parseInt(y.trim(), 10) : v.read_shift(4));
						break;
					case "N":
						(y = y.replace(/\u0000/g, "").trim()) && y != "." && (r[g][_] = +y || 0);
						break;
					case "@":
						r[g][_] = /* @__PURE__ */ new Date(v.read_shift(-8, "f") - 621356832e5);
						break;
					case "T":
						var b = v.read_shift(4), x = v.read_shift(4);
						if (b == 0 && x == 0) break;
						r[g][_] = new Date((b - 2440588) * 864e5 + x), n && n.UTC || (r[g][_] = mc(r[g][_]));
						break;
					case "Y":
						r[g][_] = v.read_shift(4, "i") / 1e4 + v.read_shift(4, "i") / 1e4 * 2 ** 32;
						break;
					case "O":
						r[g][_] = -v.read_shift(-8, "f");
						break;
					case "B": if (s && f[_].len == 8) {
						r[g][_] = v.read_shift(8, "f");
						break;
					}
					case "G":
					case "P":
						v.l += f[_].len;
						break;
					case "0": if (f[_].name === "_NullFlags") break;
					default: throw Error("DBF Unsupported data type " + f[_].type);
				}
			}
			if (a != 2 && i.l < i.length && i[i.l++] != 26) throw Error("DBF EOF Marker missing " + (i.l - 1) + " of " + i.length + " " + i[i.l - 1].toString(16));
			return n && n.sheetRows && (r = r.slice(0, n.sheetRows)), n.DBF = f, r;
		}(t, r), r);
		return i["!cols"] = r.DBF.map(function(e) {
			return {
				wch: e.len,
				DBF: e
			};
		}), delete r.DBF, i;
	}
	var r = {
		B: 8,
		C: 250,
		L: 1,
		D: 8,
		"?": 0,
		"": 0
	};
	return {
		to_workbook: function(e, t) {
			try {
				var r = dm(n(e, t), t);
				return r.bookType = "dbf", r;
			} catch (e) {
				if (t && t.WTF) throw e;
			}
			return {
				SheetNames: [],
				Sheets: {}
			};
		},
		to_sheet: n,
		from_sheet: function(n, i) {
			if (!n["!ref"]) throw Error("Cannot export empty sheet to DBF");
			var a = i || {}, o = dr;
			if (+a.codepage >= 0 && hr(+a.codepage), a.type == "string") throw Error("Cannot write DBF to JS string");
			var s = hp(), c = e9(n, {
				header: 1,
				raw: !0,
				cellDates: !0
			}), l = c[0], u = c.slice(1), d = n["!cols"] || [], f = 0, p = 0, m = 0, h = 1;
			for (f = 0; f < l.length; ++f) if (((d[f] || {}).DBF || {}).name) l[f] = d[f].DBF.name, ++m;
			else if (l[f] != null) {
				if (++m, typeof l[f] == "number" && (l[f] = l[f].toString(10)), typeof l[f] != "string") throw Error("DBF Invalid column name " + l[f] + " |" + typeof l[f] + "|");
				if (l.indexOf(l[f]) !== f) {
					for (p = 0; p < 1024; ++p) if (l.indexOf(l[f] + "_" + p) == -1) {
						l[f] += "_" + p;
						break;
					}
				}
			}
			var g = cm(n["!ref"]), _ = [], v = [], y = [];
			for (f = 0; f <= g.e.c - g.s.c; ++f) {
				var b = "", x = "", S = 0, C = [];
				for (p = 0; p < u.length; ++p) u[p][f] != null && C.push(u[p][f]);
				if (C.length == 0 || l[f] == null) _[f] = "?";
				else {
					for (p = 0; p < C.length; ++p) {
						switch (typeof C[p]) {
							case "number":
								x = "B";
								break;
							case "string":
								x = "C";
								break;
							case "boolean":
								x = "L";
								break;
							case "object":
								x = C[p] instanceof Date ? "D" : "C";
								break;
							default: x = "C";
						}
						S = Math.max(S, String(C[p]).length), b = b && b != x ? "C" : x;
					}
					S > 250 && (S = 250), (x = ((d[f] || {}).DBF || {}).type) == "C" && d[f].DBF.len > S && (S = d[f].DBF.len), b == "B" && x == "N" && (b = "N", y[f] = d[f].DBF.dec, S = d[f].DBF.len), v[f] = b == "C" || x == "N" ? S : r[b] || 0, h += v[f], _[f] = b;
				}
			}
			var w = s.next(32);
			for (w.write_shift(4, 318902576), w.write_shift(4, u.length), w.write_shift(2, 296 + 32 * m), w.write_shift(2, h), f = 0; f < 4; ++f) w.write_shift(4, 0);
			var T = +t[dr] || 3;
			for (w.write_shift(4, T << 8), e[T] != +a.codepage && (a.codepage && console.error("DBF Unsupported codepage " + dr + ", using 1252"), dr = 1252), p = f = 0; f < l.length; ++f) if (l[f] != null) {
				var E = s.next(32), D = (l[f].slice(-10) + "\0\0\0\0\0\0\0\0\0\0\0").slice(0, 11);
				E.write_shift(1, D, "sbcs"), E.write_shift(1, _[f] == "?" ? "C" : _[f], "sbcs"), E.write_shift(4, p), E.write_shift(1, v[f] || r[_[f]] || 0), E.write_shift(1, y[f] || 0), E.write_shift(1, 2), E.write_shift(4, 0), E.write_shift(1, 0), E.write_shift(4, 0), E.write_shift(4, 0), p += v[f] || r[_[f]] || 0;
			}
			var O = s.next(264);
			for (O.write_shift(4, 13), f = 0; f < 65; ++f) O.write_shift(4, 0);
			for (f = 0; f < u.length; ++f) {
				var k = s.next(h);
				for (k.write_shift(1, 0), p = 0; p < l.length; ++p) if (l[p] != null) switch (_[p]) {
					case "L":
						k.write_shift(1, u[f][p] == null ? 63 : u[f][p] ? 84 : 70);
						break;
					case "B":
						k.write_shift(8, u[f][p] || 0, "f");
						break;
					case "N":
						var A = "0";
						for (typeof u[f][p] == "number" && (A = u[f][p].toFixed(y[p] || 0)), A.length > v[p] && (A = A.slice(0, v[p])), m = 0; m < v[p] - A.length; ++m) k.write_shift(1, 32);
						k.write_shift(1, A, "sbcs");
						break;
					case "D":
						u[f][p] ? (k.write_shift(4, ("0000" + u[f][p].getFullYear()).slice(-4), "sbcs"), k.write_shift(2, ("00" + (u[f][p].getMonth() + 1)).slice(-2), "sbcs"), k.write_shift(2, ("00" + u[f][p].getDate()).slice(-2), "sbcs")) : k.write_shift(8, "00000000", "sbcs");
						break;
					case "C":
						var j = k.l, M = String(u[f][p] == null ? "" : u[f][p]).slice(0, v[p]);
						for (k.write_shift(1, M, "cpstr"), j += v[p] - k.l, m = 0; m < j; ++m) k.write_shift(1, 32);
				}
			}
			return dr = o, s.next(1).write_shift(1, 26), s.end();
		}
	};
})(), h0 = /*#__PURE__*/ (function() {
	var e = {
		AA: "À",
		BA: "Á",
		CA: "Â",
		DA: 195,
		HA: "Ä",
		JA: 197,
		AE: "È",
		BE: "É",
		CE: "Ê",
		HE: "Ë",
		AI: "Ì",
		BI: "Í",
		CI: "Î",
		HI: "Ï",
		AO: "Ò",
		BO: "Ó",
		CO: "Ô",
		DO: 213,
		HO: "Ö",
		AU: "Ù",
		BU: "Ú",
		CU: "Û",
		HU: "Ü",
		Aa: "à",
		Ba: "á",
		Ca: "â",
		Da: 227,
		Ha: "ä",
		Ja: 229,
		Ae: "è",
		Be: "é",
		Ce: "ê",
		He: "ë",
		Ai: "ì",
		Bi: "í",
		Ci: "î",
		Hi: "ï",
		Ao: "ò",
		Bo: "ó",
		Co: "ô",
		Do: 245,
		Ho: "ö",
		Au: "ù",
		Bu: "ú",
		Cu: "û",
		Hu: "ü",
		KC: "Ç",
		Kc: "ç",
		q: "æ",
		z: "œ",
		a: "Æ",
		j: "Œ",
		DN: 209,
		Dn: 241,
		Hy: 255,
		S: 169,
		c: 170,
		R: 174,
		"B ": 180,
		0: 176,
		1: 177,
		2: 178,
		3: 179,
		5: 181,
		6: 182,
		7: 183,
		Q: 185,
		k: 186,
		b: 208,
		i: 216,
		l: 222,
		s: 240,
		y: 248,
		"!": 161,
		"\"": 162,
		"#": 163,
		"(": 164,
		"%": 165,
		"'": 167,
		"H ": 168,
		"+": 171,
		";": 187,
		"<": 188,
		"=": 189,
		">": 190,
		"?": 191,
		"{": 223
	}, t = RegExp("\x1BN(" + us(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1").replace("{", "\\{") + "|\\|)", "gm");
	try {
		t = RegExp("\x1BN(" + us(e).join("|").replace(/\|\|\|/, "|\\||").replace(/([?()+])/g, "\\$1") + "|\\|)", "gm");
	} catch {}
	var n = function(t, n) {
		var r = e[n];
		return typeof r == "number" ? ii(r) : r;
	}, r = function(e, t, n) {
		var r = t.charCodeAt(0) - 32 << 4 | n.charCodeAt(0) - 48;
		return r == 59 ? e : ii(r);
	};
	e["|"] = 254;
	var i = function(e) {
		return e.replace(/\n/g, "\x1B :").replace(/\r/g, "\x1B =");
	};
	function a(e, i) {
		var a = e.split(/[\n\r]+/), o = -1, s = -1, c = 0, l = 0, u = [], d = [], f = null, p = {}, m = [], h = [], g = [], _ = 0, v, y = { Workbook: {
			WBProps: {},
			Names: []
		} };
		for (+i.codepage >= 0 && hr(+i.codepage); c !== a.length; ++c) {
			_ = 0;
			var b = a[c].trim().replace(/\x1B([\x20-\x2F])([\x30-\x3F])/g, r).replace(t, n), x = b.replace(/;;/g, "\0").split(";").map(function(e) {
				return e.replace(/\u0000/g, ";");
			}), S = x[0], C;
			if (b.length > 0) switch (S) {
				case "ID":
				case "E":
				case "B": break;
				case "O":
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "V":
							var w = parseInt(x[l].slice(1), 10);
							w >= 1 && w <= 4 && (y.Workbook.WBProps.date1904 = !0);
					}
					break;
				case "W": break;
				case "P":
					x[1].charAt(0) === "P" && d.push(b.slice(3).replace(/;;/g, ";"));
					break;
				case "NN":
					var T = { Sheet: 0 };
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "N":
							T.Name = x[l].slice(1);
							break;
						case "E": T.Ref = (i && i.sheet || "Sheet1") + "!" + i4(x[l].slice(1));
					}
					y.Workbook.Names.push(T);
					break;
				case "C":
					var E = !1, D = !1, O = !1, k = !1, A = -1, j = -1, M = "", N = "z", P = "";
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "A":
							P = x[l].slice(1);
							break;
						case "X":
							s = parseInt(x[l].slice(1), 10) - 1, D = !0;
							break;
						case "Y":
							for (o = parseInt(x[l].slice(1), 10) - 1, D || (s = 0), v = u.length; v <= o; ++v) u[v] = [];
							break;
						case "K":
							(C = x[l].slice(1)).charAt(0) === "\"" ? (C = C.slice(1, C.length - 1), N = "s") : C === "TRUE" || C === "FALSE" ? (C = C === "TRUE", N = "b") : C.charAt(0) == "#" && rg[C] != null ? (N = "e", C = rg[C]) : isNaN(oc(C)) || (C = oc(C), N = "n", f !== null && _o(f) && i.cellDates && (C = gs(y.Workbook.WBProps.date1904 ? C + 1462 : C), N = typeof C == "number" ? "n" : "d")), E = !0;
							break;
						case "E":
							k = !0, M = i4(x[l].slice(1), {
								r: o,
								c: s
							});
							break;
						case "S":
							O = !0;
							break;
						case "G": break;
						case "R":
							A = parseInt(x[l].slice(1), 10) - 1;
							break;
						case "C":
							j = parseInt(x[l].slice(1), 10) - 1;
							break;
						default: if (i && i.WTF) throw Error("SYLK bad record " + b);
					}
					if (E && (u[o][s] ? (u[o][s].t = N, u[o][s].v = C) : u[o][s] = {
						t: N,
						v: C
					}, f && (u[o][s].z = f), i.cellText !== !1 && f && (u[o][s].w = ns(u[o][s].z, u[o][s].v, { date1904: y.Workbook.WBProps.date1904 })), f = null), O) {
						if (k) throw Error("SYLK shared formula cannot have own formula");
						var ee = A > -1 && u[A][j];
						if (!ee || !ee[1]) throw Error("SYLK shared formula cannot find base");
						M = s4(ee[1], {
							r: o - A,
							c: s - j
						});
					}
					M && (u[o][s] ? u[o][s].f = M : u[o][s] = {
						t: "n",
						f: M
					}), P && (u[o][s] || (u[o][s] = { t: "z" }), u[o][s].c = [{
						a: "SheetJSYLK",
						t: P
					}]);
					break;
				case "F":
					var F = 0;
					for (l = 1; l < x.length; ++l) switch (x[l].charAt(0)) {
						case "X":
							s = parseInt(x[l].slice(1), 10) - 1, ++F;
							break;
						case "Y":
							for (o = parseInt(x[l].slice(1), 10) - 1, v = u.length; v <= o; ++v) u[v] = [];
							break;
						case "M":
							_ = parseInt(x[l].slice(1), 10) / 20;
							break;
						case "F":
						case "G": break;
						case "P":
							f = d[parseInt(x[l].slice(1), 10)];
							break;
						case "S":
						case "D":
						case "N": break;
						case "W":
							for (g = x[l].slice(1).split(" "), v = parseInt(g[0], 10); v <= parseInt(g[1], 10); ++v) _ = parseInt(g[2], 10), h[v - 1] = _ === 0 ? { hidden: !0 } : { wch: _ };
							break;
						case "C":
							s = parseInt(x[l].slice(1), 10) - 1, h[s] || (h[s] = {});
							break;
						case "R":
							o = parseInt(x[l].slice(1), 10) - 1, m[o] || (m[o] = {}), _ > 0 ? (m[o].hpt = _, m[o].hpx = a2(_)) : _ === 0 && (m[o].hidden = !0);
							break;
						default: if (i && i.WTF) throw Error("SYLK bad record " + b);
					}
					F < 1 && (f = null);
					break;
				default: if (i && i.WTF) throw Error("SYLK bad record " + b);
			}
		}
		return m.length > 0 && (p["!rows"] = m), h.length > 0 && (p["!cols"] = h), h.forEach(function(e) {
			n2(e);
		}), i && i.sheetRows && (u = u.slice(0, i.sheetRows)), [
			u,
			p,
			y
		];
	}
	function o(e, t, n, r, i, a) {
		var o = "C;Y" + (n + 1) + ";X" + (r + 1) + ";K";
		switch (e.t) {
			case "n":
				o += isFinite(e.v) ? e.v || 0 : ng[isNaN(e.v) ? 36 : 7], e.f && !e.F && (o += ";E" + o4(e.f, {
					r: n,
					c: r
				}));
				break;
			case "b":
				o += e.v ? "TRUE" : "FALSE";
				break;
			case "e":
				o += e.w || ng[e.v] || e.v;
				break;
			case "d":
				o += hs(rc(e.v, a), a);
				break;
			case "s": o += "\"" + (e.v == null ? "" : String(e.v)).replace(/"/g, "").replace(/;/g, ";;") + "\"";
		}
		return o;
	}
	function s(e, t, n) {
		return "C;Y" + (t + 1) + ";X" + (n + 1) + ";A" + i(e.map(function(e) {
			return e.t;
		}).join(""));
	}
	return {
		to_workbook: function(e, t) {
			var n = function(e, t) {
				switch (t.type) {
					case "base64": return a(li(e), t);
					case "binary": return a(e, t);
					case "buffer": return a(H && Buffer.isBuffer(e) ? e.toString("binary") : hi(e), t);
					case "array": return a(ic(e), t);
				}
				throw Error("Unrecognized type " + t.type);
			}(e, t), r = n[0], i = n[1], o = n[2], s = ac(t);
			s.date1904 = (((o || {}).Workbook || {}).WBProps || {}).date1904;
			var c = pm(r, s);
			us(i).forEach(function(e) {
				c[e] = i[e];
			});
			var l = dm(c, t);
			return us(o).forEach(function(e) {
				l[e] = o[e];
			}), l.bookType = "sylk", l;
		},
		from_sheet: function(e, t, n) {
			t ||= {}, t._formats = ["General"];
			var r = ["ID;PSheetJS;N;E"], i = [], a = cm(e["!ref"] || "A1"), c, l = e["!data"] != null, u = (((n || {}).Workbook || {}).WBProps || {}).date1904;
			r.push("P;PGeneral");
			var d = a.s.r, f = a.s.c, p = [];
			if (e["!ref"]) {
				for (d = a.s.r; d <= a.e.r; ++d) if (!l || e["!data"][d]) {
					for (p = [], f = a.s.c; f <= a.e.c; ++f) (c = l ? e["!data"][d][f] : e[J(f) + rm(d)]) && c.c && p.push(s(c.c, d, f));
					p.length && i.push(p.join("\r\n"));
				}
			}
			if (e["!ref"]) {
				for (d = a.s.r; d <= a.e.r; ++d) if (!l || e["!data"][d]) {
					for (p = [], f = a.s.c; f <= a.e.c; ++f) if ((c = l ? e["!data"][d][f] : e[J(f) + rm(d)]) && (c.v != null || c.f && !c.F)) {
						if ((c.z || (c.t == "d" ? U[14] : "General")) != "General") {
							var m = t._formats.indexOf(c.z);
							m == -1 && (t._formats.push(c.z), m = t._formats.length - 1, r.push("P;P" + c.z.replace(/;/g, ";;"))), p.push("F;P" + m + ";Y" + (d + 1) + ";X" + (f + 1));
						}
						p.push(o(c, e, d, f, t, u));
					}
					i.push(p.join("\r\n"));
				}
			}
			return r.push("F;P0;DG0G8;M255"), e["!cols"] && function(e, t) {
				t.forEach(function(t, n) {
					var r = "F;W" + (n + 1) + " " + (n + 1) + " ";
					t.hidden ? r += "0" : (typeof t.width == "number" && !t.wpx && (t.wpx = hy(t.width)), typeof t.wpx == "number" && !t.wch && (t.wch = gy(t.wpx)), typeof t.wch == "number" && (r += Math.round(t.wch))), r.charAt(r.length - 1) != " " && e.push(r);
				});
			}(r, e["!cols"]), e["!rows"] && function(e, t) {
				t.forEach(function(t, n) {
					var r = "F;";
					t.hidden ? r += "M0;" : t.hpt ? r += "M" + 20 * t.hpt + ";" : t.hpx && (r += "M" + 20 * i2(t.hpx) + ";"), r.length > 2 && e.push(r + "R" + (n + 1));
				});
			}(r, e["!rows"]), e["!ref"] && r.push("B;Y" + (a.e.r - a.s.r + 1) + ";X" + (a.e.c - a.s.c + 1) + ";D" + [
				a.s.c,
				a.s.r,
				a.e.c,
				a.e.r
			].join(" ")), r.push("O;L;D;B" + (u ? ";V4" : "") + ";K47;G100 0.001"), delete t._formats, r.join("\r\n") + "\r\n" + i.join("\r\n") + "\r\nE\r\n";
		}
	};
})(), g0 = /*#__PURE__*/ (function() {
	function e(e, t) {
		for (var n = e.split("\n"), r = -1, i = -1, a = 0, o = []; a !== n.length; ++a) if (n[a].trim() === "BOT") o[++r] = [], i = 0;
		else if (!(r < 0)) {
			var s = n[a].trim().split(","), c = s[0], l = s[1];
			++a;
			for (var u = n[a] || ""; (u.match(/["]/g) || []).length & 1 && a < n.length - 1;) u += "\n" + n[++a];
			switch (u = u.trim(), +c) {
				case -1:
					if (u === "BOT") {
						o[++r] = [], i = 0;
						continue;
					}
					if (u !== "EOD") throw Error("Unrecognized DIF special command " + u);
					break;
				case 0:
					u === "TRUE" ? o[r][i] = !0 : u === "FALSE" ? o[r][i] = !1 : isNaN(oc(l)) ? isNaN(fc(l).getDate()) ? o[r][i] = l : (o[r][i] = rc(l), t && t.UTC || (o[r][i] = mc(o[r][i]))) : o[r][i] = oc(l), ++i;
					break;
				case 1: u = u.slice(1, u.length - 1), u = u.replace(/""/g, "\""), oi && u && u.match(/^=".*"$/) && (u = u.slice(2, -1)), o[r][i++] = u === "" ? null : u;
			}
			if (u === "EOD") break;
		}
		return t && t.sheetRows && (o = o.slice(0, t.sheetRows)), o;
	}
	function t(t, n) {
		return pm(function(t, n) {
			switch (n.type) {
				case "base64": return e(li(t), n);
				case "binary": return e(t, n);
				case "buffer": return e(H && Buffer.isBuffer(t) ? t.toString("binary") : hi(t), n);
				case "array": return e(ic(t), n);
			}
			throw Error("Unrecognized type " + n.type);
		}(t, n), n);
	}
	function n(e, t) {
		return "0," + String(e) + "\r\n" + t;
	}
	function r(e) {
		return "1,0\r\n\"" + e.replace(/"/g, "\"\"") + "\"";
	}
	return {
		to_workbook: function(e, n) {
			var r = dm(t(e, n), n);
			return r.bookType = "dif", r;
		},
		to_sheet: t,
		from_sheet: function(e) {
			var t = oi;
			if (!e["!ref"]) throw Error("Cannot export empty sheet to DIF");
			for (var i = cm(e["!ref"]), a = e["!data"] != null, o = [
				"TABLE\r\n0,1\r\n\"sheetjs\"\r\n",
				"VECTORS\r\n0," + (i.e.r - i.s.r + 1) + "\r\n\"\"\r\n",
				"TUPLES\r\n0," + (i.e.c - i.s.c + 1) + "\r\n\"\"\r\n",
				"DATA\r\n0,0\r\n\"\"\r\n"
			], s = i.s.r; s <= i.e.r; ++s) {
				for (var c = a ? e["!data"][s] : [], l = "-1,0\r\nBOT\r\n", u = i.s.c; u <= i.e.c; ++u) {
					var d = a ? c && c[u] : e[Y({
						r: s,
						c: u
					})];
					if (d == null) l += "1,0\r\n\"\"\r\n";
					else {
						switch (d.t) {
							case "n":
								t ? d.w == null ? d.v == null ? d.f != null && !d.F ? l += r("=" + d.f) : l += "1,0\r\n\"\"" : l += n(d.v, "V") : l += "0," + d.w + "\r\nV" : d.v == null ? l += "1,0\r\n\"\"" : l += n(d.v, "V");
								break;
							case "b":
								l += d.v ? n(1, "TRUE") : n(0, "FALSE");
								break;
							case "s":
								l += r(!t || isNaN(+d.v) ? d.v : "=\"" + d.v + "\"");
								break;
							case "d":
								d.w ||= ns(d.z || U[14], hs(rc(d.v))), l += t ? n(d.w, "V") : r(d.w);
								break;
							default: l += "1,0\r\n\"\"";
						}
						l += "\r\n";
					}
				}
				o.push(l);
			}
			return o.join("") + "-1,0\r\nEOD";
		}
	};
})(), _0 = /*#__PURE__*/ (function() {
	function e(e) {
		return e.replace(/\\b/g, "\\").replace(/\\c/g, ":").replace(/\\n/g, "\n");
	}
	function t(e) {
		return e.replace(/\\/g, "\\b").replace(/:/g, "\\c").replace(/\n/g, "\\n");
	}
	function n(t, n) {
		return pm(function(t, n) {
			for (var r = t.split("\n"), i = -1, a = -1, o = 0, s = []; o !== r.length; ++o) {
				var c = r[o].trim().split(":");
				if (c[0] === "cell") {
					var l = om(c[1]);
					if (s.length <= l.r) for (i = s.length; i <= l.r; ++i) s[i] || (s[i] = []);
					switch (i = l.r, a = l.c, c[2]) {
						case "t":
							s[i][a] = e(c[3]);
							break;
						case "v":
							s[i][a] = +c[3];
							break;
						case "vtf": var u = c[c.length - 1];
						case "vtc": c[3] === "nl" ? s[i][a] = !!+c[4] : s[i][a] = c[c.length - 1].charAt(0) == "#" ? {
							t: "e",
							v: rg[c[c.length - 1]]
						} : +c[4], c[2] == "vtf" && (s[i][a] = [s[i][a], u]);
					}
				}
			}
			return n && n.sheetRows && (s = s.slice(0, n.sheetRows)), s;
		}(t, n), n);
	}
	var r = "--SocialCalcSpreadsheetControlSave\nContent-type: text/plain; charset=UTF-8\n";
	return {
		to_workbook: function(e, t) {
			return dm(n(e, t), t);
		},
		to_sheet: n,
		from_sheet: function(e) {
			return [
				"socialcalc:version:1.5\nMIME-Version: 1.0\nContent-Type: multipart/mixed; boundary=SocialCalcSpreadsheetControlSave",
				r,
				"# SocialCalc Spreadsheet Control Save\npart:sheet",
				r,
				function(e) {
					if (!e || !e["!ref"]) return "";
					for (var n = [], r = [], i, a = "", o = sm(e["!ref"]), s = e["!data"] != null, c = o.s.r; c <= o.e.r; ++c) for (var l = o.s.c; l <= o.e.c; ++l) if (a = Y({
						r: c,
						c: l
					}), (i = s ? (e["!data"][c] || [])[l] : e[a]) && i.v != null && i.t !== "z") {
						switch (r = [
							"cell",
							a,
							"t"
						], i.t) {
							case "s":
								r.push(t(i.v));
								break;
							case "b":
								r[2] = "vt" + (i.f ? "f" : "c"), r[3] = "nl", r[4] = i.v ? "1" : "0", r[5] = t(i.f || (i.v ? "TRUE" : "FALSE"));
								break;
							case "d":
								var u = hs(rc(i.v));
								r[2] = "vtc", r[3] = "nd", r[4] = "" + u, r[5] = i.w || ns(i.z || U[14], u);
								break;
							case "n":
								isFinite(i.v) ? i.f ? (r[2] = "vtf", r[3] = "n", r[4] = i.v, r[5] = t(i.f)) : (r[2] = "v", r[3] = i.v) : (r[2] = "vt" + (i.f ? "f" : "c"), r[3] = "e" + ng[isNaN(i.v) ? 36 : 7], r[4] = "0", r[5] = i.f || r[3].slice(1), r[6] = "e", r[7] = r[3].slice(1));
								break;
							case "e": continue;
						}
						n.push(r.join(":"));
					}
					return n.push("sheet:c:" + (o.e.c - o.s.c + 1) + ":r:" + (o.e.r - o.s.r + 1) + ":tvf:1"), n.push("valueformat:1:text-wiki"), n.join("\n");
				}(e),
				"--SocialCalcSpreadsheetControlSave--"
			].join("\n");
		}
	};
})(), ev = /*#__PURE__*/ (function() {
	function e(e, t, n, r, i) {
		i.raw ? t[n][r] = e : e === "" || (e === "TRUE" ? t[n][r] = !0 : e === "FALSE" ? t[n][r] = !1 : isNaN(oc(e)) ? isNaN(fc(e).getDate()) ? e.charCodeAt(0) == 35 && rg[e] != null ? t[n][r] = {
			t: "e",
			v: rg[e],
			w: e
		} : t[n][r] = e : t[n][r] = rc(e) : t[n][r] = oc(e));
	}
	var t = {
		44: ",",
		9: "	",
		59: ";",
		124: "|"
	}, n = {
		44: 3,
		9: 2,
		59: 1,
		124: 0
	};
	function r(e) {
		for (var r = {}, i = !1, a = 0, o = 0; a < e.length; ++a) (o = e.charCodeAt(a)) == 34 ? i = !i : !i && o in t && (r[o] = (r[o] || 0) + 1);
		for (a in o = [], r) Object.prototype.hasOwnProperty.call(r, a) && o.push([r[a], a]);
		if (!o.length) for (a in r = n) Object.prototype.hasOwnProperty.call(r, a) && o.push([r[a], a]);
		return o.sort(function(e, t) {
			return e[0] - t[0] || n[e[1]] - n[t[1]];
		}), t[o.pop()[1]] || 44;
	}
	function i(t, n) {
		var i = "", a = n.type == "string" ? [
			0,
			0,
			0,
			0
		] : l7(t, n);
		switch (n.type) {
			case "base64":
				i = li(t);
				break;
			case "binary":
				i = t;
				break;
			case "buffer":
				n.codepage == 65001 ? i = t.toString("utf8") : (n.codepage, i = H && Buffer.isBuffer(t) ? t.toString("binary") : hi(t));
				break;
			case "array":
				i = ic(t);
				break;
			case "string":
				i = t;
				break;
			default: throw Error("Unrecognized type " + n.type);
		}
		return a[0] == 239 && a[1] == 187 && a[2] == 191 ? i = ed(i.slice(3)) : n.type != "string" && n.type != "buffer" && n.codepage == 65001 ? i = ed(i) : n.type, i.slice(0, 19) == "socialcalc:version:" ? _0.to_sheet(n.type == "string" ? i : ed(i), n) : function(t, n) {
			return !(n && n.PRN) || n.FS || t.slice(0, 4) == "sep=" || t.indexOf("	") >= 0 || t.indexOf(",") >= 0 || t.indexOf(";") >= 0 ? function(e, t) {
				var n = t || {}, i = "";
				ai != null && n.dense == null && (n.dense = ai);
				var a = {};
				n.dense && (a["!data"] = []);
				var o = {
					s: {
						c: 0,
						r: 0
					},
					e: {
						c: 0,
						r: 0
					}
				};
				e.slice(0, 4) == "sep=" ? e.charCodeAt(5) == 13 && e.charCodeAt(6) == 10 ? (i = e.charAt(4), e = e.slice(7)) : e.charCodeAt(5) == 13 || e.charCodeAt(5) == 10 ? (i = e.charAt(4), e = e.slice(6)) : i = r(e.slice(0, 1024)) : i = n && n.FS ? n.FS : r(e.slice(0, 1024));
				var s = 0, c = 0, l = 0, u = 0, d = 0, f = i.charCodeAt(0), p = !1, m = 0, h = e.charCodeAt(0), g = n.dateNF == null ? null : function(e) {
					var t = typeof e == "number" ? U[e] : e;
					return t = t.replace(as, "(\\d+)"), as.lastIndex = 0, RegExp("^" + t + "$");
				}(n.dateNF);
				function _() {
					var t = e.slice(u, d);
					t.slice(-1) == "\r" && (t = t.slice(0, -1));
					var r = {};
					if (t.charAt(0) == "\"" && t.charAt(t.length - 1) == "\"" && (t = t.slice(1, -1).replace(/""/g, "\"")), n.cellText !== !1 && (r.w = t), t.length === 0 ? r.t = "z" : n.raw || t.trim().length === 0 ? (r.t = "s", r.v = t) : t.charCodeAt(0) == 61 ? t.charCodeAt(1) == 34 && t.charCodeAt(t.length - 1) == 34 ? (r.t = "s", r.v = t.slice(2, -1).replace(/""/g, "\"")) : (t.length == 1 ? r.t = "s" : (r.t = "s", r.f = t.slice(1)), r.v = t) : t == "TRUE" ? (r.t = "b", r.v = !0) : t == "FALSE" ? (r.t = "b", r.v = !1) : isNaN(l = oc(t)) ? !isNaN((l = fc(t)).getDate()) || g && t.match(g) ? (r.z = n.dateNF || U[14], g && t.match(g) ? (l = rc(function(e, t, n) {
						var r = -1, i = -1, a = -1, o = -1, s = -1, c = -1;
						(t.match(as) || []).forEach(function(e, t) {
							var l = parseInt(n[t + 1], 10);
							switch (e.toLowerCase().charAt(0)) {
								case "y":
									r = l;
									break;
								case "d":
									a = l;
									break;
								case "h":
									o = l;
									break;
								case "s":
									c = l;
									break;
								case "m": o >= 0 ? s = l : i = l;
							}
						}), as.lastIndex = 0, c >= 0 && s == -1 && i >= 0 && (s = i, i = -1);
						var l = ("" + (r >= 0 ? r : (/* @__PURE__ */ new Date()).getFullYear())).slice(-4) + "-" + ("00" + (i >= 1 ? i : 1)).slice(-2) + "-" + ("00" + (a >= 1 ? a : 1)).slice(-2);
						l.length == 7 && (l = "0" + l), l.length == 8 && (l = "20" + l);
						var u = ("00" + (o >= 0 ? o : 0)).slice(-2) + ":" + ("00" + (s >= 0 ? s : 0)).slice(-2) + ":" + ("00" + (c >= 0 ? c : 0)).slice(-2);
						return o == -1 && s == -1 && c == -1 ? l : r == -1 && i == -1 && a == -1 ? u : l + "T" + u;
					}(t, n.dateNF, t.match(g) || [])), n && n.UTC === !1 && (l = mc(l))) : n && n.UTC === !1 ? l = mc(l) : n.cellText !== !1 && n.dateNF && (r.w = ns(r.z, l)), n.cellDates ? (r.t = "d", r.v = l) : (r.t = "n", r.v = hs(l)), n.cellNF || delete r.z) : t.charCodeAt(0) == 35 && rg[t] != null ? (r.t = "e", r.w = t, r.v = rg[t]) : (r.t = "s", r.v = t) : (r.t = "n", r.v = l), r.t == "z" || (n.dense ? (a["!data"][s] || (a["!data"][s] = []), a["!data"][s][c] = r) : a[Y({
						c,
						r: s
					})] = r), u = d + 1, h = e.charCodeAt(u), o.e.c < c && (o.e.c = c), o.e.r < s && (o.e.r = s), m == f) ++c;
					else if (c = 0, ++s, n.sheetRows && n.sheetRows <= s) return !0;
				}
				e: for (; d < e.length; ++d) switch (m = e.charCodeAt(d)) {
					case 34:
						h === 34 && (p = !p);
						break;
					case 13:
						if (p) break;
						e.charCodeAt(d + 1) == 10 && ++d;
					case f:
					case 10: if (!p && _()) break e;
				}
				return d - u > 0 && _(), a["!ref"] = X(o), a;
			}(t, n) : pm(function(t, n) {
				var r = n || {}, i = [];
				if (!t || t.length === 0) return i;
				for (var a = t.split(/[\r\n]/), o = a.length - 1; o >= 0 && a[o].length === 0;) --o;
				for (var s = 10, c = 0, l = 0; l <= o; ++l) (c = a[l].indexOf(" ")) == -1 ? c = a[l].length : c++, s = Math.max(s, c);
				for (l = 0; l <= o; ++l) {
					i[l] = [];
					var u = 0;
					for (e(a[l].slice(0, s).trim(), i, l, u, r), u = 1; u <= (a[l].length - s) / 10 + 1; ++u) e(a[l].slice(s + (u - 1) * 10, s + u * 10).trim(), i, l, u, r);
				}
				return r.sheetRows && (i = i.slice(0, r.sheetRows)), i;
			}(t, n), n);
		}(i, n);
	}
	return {
		to_workbook: function(e, t) {
			return dm(i(e, t), t);
		},
		to_sheet: i,
		from_sheet: function(e) {
			var t = [];
			if (!e["!ref"]) return "";
			for (var n = cm(e["!ref"]), r, i = e["!data"] != null, a = n.s.r; a <= n.e.r; ++a) {
				for (var o = [], s = n.s.c; s <= n.e.c; ++s) {
					var c = Y({
						r: a,
						c: s
					});
					if (!(r = i ? (e["!data"][a] || [])[s] : e[c]) || r.v == null) o.push("          ");
					else {
						for (var l = (r.w || (um(r), r.w) || "").slice(0, 10); l.length < 10;) l += " ";
						o.push(l + (s === 0 ? " " : ""));
					}
				}
				t.push(o.join(""));
			}
			return t.join("\n");
		}
	};
})();
function tv(e, t) {
	var n = t || {}, r = !!n.WTF;
	n.WTF = !0;
	try {
		var i = h0.to_workbook(e, n);
		return n.WTF = r, i;
	} catch (i) {
		if (n.WTF = r, i.message.indexOf("SYLK bad record ID") == -1 && r) throw i;
		return ev.to_workbook(e, t);
	}
}
var nv = /*#__PURE__*/ (function() {
	function e(e, t, n) {
		if (e) {
			dp(e, e.l || 0);
			for (var r = n.Enum || v; e.l < e.length;) {
				var i = e.read_shift(2), a = r[i] || r[65535], o = e.read_shift(2), s = e.l + o, c = a.f && a.f(e, o, n);
				if (e.l = s, t(c, a, i)) return;
			}
		}
	}
	var t = [
		"mmmm",
		"dd-mmm-yyyy",
		"dd-mmm",
		"mmm-yyyy",
		"@",
		"mm/dd",
		"hh:mm:ss AM/PM",
		"hh:mm AM/PM",
		"mm/dd/yyyy",
		"mm/dd",
		"hh:mm:ss",
		"hh:mm"
	];
	function n(n, r) {
		if (!n) return n;
		var i = r || {};
		ai != null && i.dense == null && (i.dense = ai);
		var a = {}, o = "Sheet1", s = "", c = 0, l = {}, u = [], d = [], f = [];
		i.dense && (f = a["!data"] = []);
		var p = {
			s: {
				r: 0,
				c: 0
			},
			e: {
				r: 0,
				c: 0
			}
		}, m = i.sheetRows || 0, h = {};
		if (n[4] == 81 && n[5] == 80 && n[6] == 87) return function(e, t) {
			dp(e, 0);
			var n = t || {};
			ai != null && n.dense == null && (n.dense = ai);
			var r = {};
			n.dense && (r["!data"] = []);
			var i = [], a = "", o = {
				s: {
					r: -1,
					c: -1
				},
				e: {
					r: -1,
					c: -1
				}
			}, s = 0, c = 0, l = 0, u = 0, d = {
				SheetNames: [],
				Sheets: {}
			}, f = [];
			e: for (; e.l < e.length;) {
				var p = e.read_shift(2), m = e.read_shift(2), h = e.slice(e.l, e.l + m);
				switch (dp(h, 0), p) {
					case 1:
						if (h.read_shift(4) != 962023505) throw "Bad QPW9 BOF!";
						break;
					case 2: break e;
					case 10:
						for (var g = h.read_shift(4), _ = (h.length - h.l) / g | 0, v = 0; v < g; ++v) {
							var y = h.l + _, S = {};
							h.l += 2, S.numFmtId = h.read_shift(2), b[S.numFmtId] && (S.z = b[S.numFmtId]), h.l = y, f.push(S);
						}
						break;
					case 1031:
						for (h.l += 12; h.l < h.length;) s = h.read_shift(2), c = h.read_shift(1), i.push(h.read_shift(s, "cstr"));
						break;
					case 1537:
						var C = h.read_shift(2);
						r = {}, n.dense && (r["!data"] = []), o.s.c = h.read_shift(2), o.e.c = h.read_shift(2), o.s.r = h.read_shift(4), o.e.r = h.read_shift(4), h.l += 4, h.l + 2 < h.length && (s = h.read_shift(2), c = h.read_shift(1), a = s == 0 ? "" : h.read_shift(s, "cstr")), a ||= J(C);
						break;
					case 1538:
						if (o.s.c > 255 || o.s.r > 999999) break;
						o.e.c < o.s.c && (o.e.c = o.s.c), o.e.r < o.s.r && (o.e.r = o.s.r), r["!ref"] = X(o), s9(d, r, a);
						break;
					case 2561:
						l = h.read_shift(2), o.e.c < l && (o.e.c = l), o.s.c > l && (o.s.c = l), u = h.read_shift(4), o.s.r > u && (o.s.r = u), u = h.read_shift(4), o.e.r < u && (o.e.r = u);
						break;
					case 3073:
						u = h.read_shift(4), s = h.read_shift(4), o.s.r > u && (o.s.r = u), o.e.r < u + s - 1 && (o.e.r = u + s - 1);
						for (var w = J(l); h.l < h.length;) {
							var T = { t: "z" }, E = h.read_shift(1), D = -1;
							E & 128 && (D = h.read_shift(2));
							var O = E & 64 ? h.read_shift(2) - 1 : 0;
							switch (E & 31) {
								case 0:
								case 1: break;
								case 2:
									T = {
										t: "n",
										v: h.read_shift(2)
									};
									break;
								case 3:
									T = {
										t: "n",
										v: h.read_shift(2, "i")
									};
									break;
								case 4:
									T = {
										t: "n",
										v: ah(h)
									};
									break;
								case 5:
									T = {
										t: "n",
										v: h.read_shift(8, "f")
									};
									break;
								case 7:
									T = {
										t: "s",
										v: i[c = h.read_shift(4) - 1]
									};
									break;
								case 8:
									T = {
										t: "n",
										v: h.read_shift(8, "f")
									}, h.l += 2, h.l += 4, isNaN(T.v) && (T = {
										t: "e",
										v: 15
									});
									break;
								default: throw "Unrecognized QPW cell type " + (E & 31);
							}
							D != -1 && (f[D - 1] || {}).z && (T.z = f[D - 1].z);
							var k = 0;
							if (E & 32) switch (E & 31) {
								case 2:
									k = h.read_shift(2);
									break;
								case 3:
									k = h.read_shift(2, "i");
									break;
								case 7:
									k = h.read_shift(2);
									break;
								default: throw "Unsupported delta for QPW cell type " + (E & 31);
							}
							if (n.sheetStubs || T.t != "z") {
								var A = ac(T);
								T.t == "n" && T.z && _o(T.z) && n.cellDates && (A.v = gs(T.v), A.t = typeof A.v == "number" ? "n" : "d"), r["!data"] == null ? r[w + rm(u)] = A : (r["!data"][u] || (r["!data"][u] = []), r["!data"][u][l] = A);
							}
							for (++u, --s; O-- > 0 && s >= 0;) {
								if (E & 32) switch (E & 31) {
									case 2:
										T = {
											t: "n",
											v: T.v + k & 65535
										};
										break;
									case 3:
										(T = {
											t: "n",
											v: T.v + k & 65535
										}).v > 32767 && (T.v -= 65536);
										break;
									case 7:
										T = {
											t: "s",
											v: i[c = c + k >>> 0]
										};
										break;
									default: throw "Cannot apply delta for QPW cell type " + (E & 31);
								}
								else switch (E & 31) {
									case 1:
										T = { t: "z" };
										break;
									case 2:
										T = {
											t: "n",
											v: h.read_shift(2)
										};
										break;
									case 7:
										T = {
											t: "s",
											v: i[c = h.read_shift(4) - 1]
										};
										break;
									default: throw "Cannot apply repeat for QPW cell type " + (E & 31);
								}
								(n.sheetStubs || T.t != "z") && (r["!data"] == null ? r[w + rm(u)] = T : (r["!data"][u] || (r["!data"][u] = []), r["!data"][u][l] = T)), ++u, --s;
							}
						}
						break;
					case 3074:
						l = h.read_shift(2), u = h.read_shift(4);
						var j = x(h);
						r["!data"] == null ? r[J(l) + rm(u)] = {
							t: "s",
							v: j
						} : (r["!data"][u] || (r["!data"][u] = []), r["!data"][u][l] = {
							t: "s",
							v: j
						});
				}
				e.l += m;
			}
			return d;
		}(n, r);
		if (n[2] == 0 && (n[3] == 8 || n[3] == 9) && n.length >= 16 && n[14] == 5 && n[15] === 108) throw Error("Unsupported Works 3 for Mac file");
		if (n[2] == 2) i.Enum = v, e(n, function(e, n, r) {
			switch (r) {
				case 0:
					i.vers = e, e >= 4096 && (i.qpro = !0);
					break;
				case 255:
					i.vers = e, i.works = !0;
					break;
				case 6:
					p = e;
					break;
				case 204:
					e && (s = e);
					break;
				case 222:
					s = e;
					break;
				case 15:
				case 51: (!i.qpro && !i.works || r == 51) && e[1].v.charCodeAt(0) < 48 && (e[1].v = e[1].v.slice(1)), (i.works || i.works2) && (e[1].v = e[1].v.replace(/\r\n/g, "\n"));
				case 13:
				case 14:
				case 16:
					(e[2] & 112) == 112 && (e[2] & 15) > 1 && (e[2] & 15) < 15 && (e[1].z = i.dateNF || t[(e[2] & 15) - 1] || U[14], i.cellDates && (e[1].v = gs(e[1].v), e[1].t = typeof e[1].v == "number" ? "n" : "d")), i.qpro && e[3] > c && (a["!ref"] = X(p), l[o] = a, u.push(o), a = {}, i.dense && (f = a["!data"] = []), p = {
						s: {
							r: 0,
							c: 0
						},
						e: {
							r: 0,
							c: 0
						}
					}, c = e[3], o = s || "Sheet" + (c + 1), s = "");
					var d = i.dense ? (f[e[0].r] || [])[e[0].c] : a[Y(e[0])];
					if (d) {
						d.t = e[1].t, d.v = e[1].v, e[1].z != null && (d.z = e[1].z), e[1].f != null && (d.f = e[1].f), h = d;
						break;
					}
					i.dense ? (f[e[0].r] || (f[e[0].r] = []), f[e[0].r][e[0].c] = e[1]) : a[Y(e[0])] = e[1], h = e[1];
					break;
				case 21509:
					i.works2 = !0;
					break;
				case 21506: e == 5281 && (h.z = "hh:mm:ss", i.cellDates && h.t == "n" && (h.v = gs(h.v), h.t = typeof h.v == "number" ? "n" : "d"));
			}
		}, i);
		else if (n[2] == 26 || n[2] == 14) i.Enum = y, n[2] == 14 && (i.qpro = !0, n.l = 0), e(n, function(e, t, n) {
			switch (n) {
				case 204:
					o = e;
					break;
				case 22: e[1].v.charCodeAt(0) < 48 && (e[1].v = e[1].v.slice(1)), e[1].v = e[1].v.replace(/\x0F./g, function(e) {
					return String.fromCharCode(e.charCodeAt(1) - 32);
				}).replace(/\r\n/g, "\n");
				case 23:
				case 24:
				case 25:
				case 37:
				case 39:
				case 40:
					if (e[3] > c && (a["!ref"] = X(p), l[o] = a, u.push(o), a = {}, i.dense && (f = a["!data"] = []), p = {
						s: {
							r: 0,
							c: 0
						},
						e: {
							r: 0,
							c: 0
						}
					}, c = e[3], o = "Sheet" + (c + 1)), m > 0 && e[0].r >= m) break;
					i.dense ? (f[e[0].r] || (f[e[0].r] = []), f[e[0].r][e[0].c] = e[1]) : a[Y(e[0])] = e[1], p.e.c < e[0].c && (p.e.c = e[0].c), p.e.r < e[0].r && (p.e.r = e[0].r);
					break;
				case 27:
					e[14e3] && (d[e[14e3][0]] = e[14e3][1]);
					break;
				case 1537: d[e[0]] = e[1], e[0] == c && (o = e[1]);
			}
		}, i);
		else throw Error("Unrecognized LOTUS BOF " + n[2]);
		if (a["!ref"] = X(p), l[s || o] = a, u.push(s || o), !d.length) return {
			SheetNames: u,
			Sheets: l
		};
		for (var g = {}, _ = [], S = 0; S < d.length; ++S) l[u[S]] ? (_.push(d[S] || u[S]), g[d[S]] = l[d[S]] || l[u[S]]) : (_.push(d[S]), g[d[S]] = { "!ref": "A1" });
		return {
			SheetNames: _,
			Sheets: g
		};
	}
	function r(e, t, n) {
		var r = [
			{
				c: 0,
				r: 0
			},
			{
				t: "n",
				v: 0
			},
			0,
			0
		];
		return n.qpro && n.vers != 20768 ? (r[0].c = e.read_shift(1), r[3] = e.read_shift(1), r[0].r = e.read_shift(2), e.l += 2) : n.works ? (r[0].c = e.read_shift(2), r[0].r = e.read_shift(2), r[2] = e.read_shift(2)) : (r[2] = e.read_shift(1), r[0].c = e.read_shift(2), r[0].r = e.read_shift(2)), r;
	}
	function i(e) {
		return e.z && _o(e.z) ? 240 | (t.indexOf(e.z) + 1 || 2) : 255;
	}
	function a(e, t, n) {
		var r = pp(7 + n.length);
		r.write_shift(1, 255), r.write_shift(2, t), r.write_shift(2, e), r.write_shift(1, 39);
		for (var i = 0; i < r.length; ++i) {
			var a = n.charCodeAt(i);
			r.write_shift(1, a >= 128 ? 95 : a);
		}
		return r.write_shift(1, 0), r;
	}
	function o(e, t, n) {
		var r = pp(7);
		return r.write_shift(1, i(n)), r.write_shift(2, t), r.write_shift(2, e), r.write_shift(2, n.v, "i"), r;
	}
	function s(e, t, n) {
		var r = pp(13);
		return r.write_shift(1, i(n)), r.write_shift(2, t), r.write_shift(2, e), r.write_shift(8, n.v, "f"), r;
	}
	function c(e, t, n) {
		var r = t & 32768;
		return t &= -32769, t = (r ? e : 0) + (t >= 8192 ? t - 16384 : t), (r ? "" : "$") + (n ? J(t) : rm(t));
	}
	var l = {
		31: ["NA", 0],
		33: ["ABS", 1],
		34: ["TRUNC", 1],
		35: ["SQRT", 1],
		36: ["LOG", 1],
		37: ["LN", 1],
		38: ["PI", 0],
		39: ["SIN", 1],
		40: ["COS", 1],
		41: ["TAN", 1],
		42: ["ATAN2", 2],
		43: ["ATAN", 1],
		44: ["ASIN", 1],
		45: ["ACOS", 1],
		46: ["EXP", 1],
		47: ["MOD", 2],
		49: ["ISNA", 1],
		50: ["ISERR", 1],
		51: ["FALSE", 0],
		52: ["TRUE", 0],
		53: ["RAND", 0],
		54: ["DATE", 3],
		63: ["ROUND", 2],
		64: ["TIME", 3],
		68: ["ISNUMBER", 1],
		69: ["ISTEXT", 1],
		70: ["LEN", 1],
		71: ["VALUE", 1],
		73: ["MID", 3],
		74: ["CHAR", 1],
		80: ["SUM", 69],
		81: ["AVERAGEA", 69],
		82: ["COUNTA", 69],
		83: ["MINA", 69],
		84: ["MAXA", 69],
		102: ["UPPER", 1],
		103: ["LOWER", 1],
		107: ["PROPER", 1],
		109: ["TRIM", 1],
		111: ["T", 1]
	}, u = /* @__PURE__ */ ".........+.-.*./.^.=.<>.<=.>=.<.>.....&.......".split(".");
	function d(e) {
		var t = [
			{
				c: 0,
				r: 0
			},
			{
				t: "n",
				v: 0
			},
			0
		];
		return t[0].r = e.read_shift(2), t[3] = e[e.l++], t[0].c = e[e.l++], t;
	}
	function f(e, t, n, r) {
		var i = pp(6 + r.length);
		i.write_shift(2, e), i.write_shift(1, n), i.write_shift(1, t), i.write_shift(1, 39);
		for (var a = 0; a < r.length; ++a) {
			var o = r.charCodeAt(a);
			i.write_shift(1, o >= 128 ? 95 : o);
		}
		return i.write_shift(1, 0), i;
	}
	function p(e, t) {
		var n = d(e, t), r = e.read_shift(4), i = e.read_shift(4), a = e.read_shift(2);
		if (a == 65535) return r === 0 && i === 0xc0000000 ? (n[1].t = "e", n[1].v = 15) : r === 0 && i === 0xd0000000 ? (n[1].t = "e", n[1].v = 42) : n[1].v = 0, n;
		var o = a & 32768;
		return a = (a & 32767) - 16446, n[1].v = (1 - o * 2) * (i * 2 ** (a + 32) + r * 2 ** a), n;
	}
	function m(e, t, n, r) {
		var i = pp(14);
		if (i.write_shift(2, e), i.write_shift(1, n), i.write_shift(1, t), r == 0) return i.write_shift(4, 0), i.write_shift(4, 0), i.write_shift(2, 65535), i;
		var a = 0, o = 0, s = 0, c = 0;
		return r < 0 && (a = 1, r = -r), o = Math.log2(r) | 0, r /= 2 ** (o - 31), (c = r >>> 0) & 0x80000000 || (r /= 2, ++o, c = r >>> 0), r -= c, c |= 0x80000000, c >>>= 0, r *= 2 ** 32, s = r >>> 0, i.write_shift(4, s), i.write_shift(4, c), o += 16383 + (a ? 32768 : 0), i.write_shift(2, o), i;
	}
	function h(e, t) {
		var n = d(e, t), r = e.read_shift(8, "f");
		return n[1].v = r, n;
	}
	function g(e, t) {
		return e[e.l + t - 1] == 0 ? e.read_shift(t, "cstr") : "";
	}
	function _(e, t) {
		var n = pp(5 + e.length);
		n.write_shift(2, 14e3), n.write_shift(2, t);
		for (var r = 0; r < e.length; ++r) {
			var i = e.charCodeAt(r);
			n[n.l++] = i > 127 ? 95 : i;
		}
		return n[n.l++] = 0, n;
	}
	var v = {
		0: {
			n: "BOF",
			f: g_
		},
		1: { n: "EOF" },
		2: { n: "CALCMODE" },
		3: { n: "CALCORDER" },
		4: { n: "SPLIT" },
		5: { n: "SYNC" },
		6: {
			n: "RANGE",
			f: function(e, t, n) {
				var r = {
					s: {
						c: 0,
						r: 0
					},
					e: {
						c: 0,
						r: 0
					}
				};
				return t == 8 && n.qpro ? (r.s.c = e.read_shift(1), e.l++, r.s.r = e.read_shift(2), r.e.c = e.read_shift(1), e.l++, r.e.r = e.read_shift(2)) : (r.s.c = e.read_shift(2), r.s.r = e.read_shift(2), t == 12 && n.qpro && (e.l += 2), r.e.c = e.read_shift(2), r.e.r = e.read_shift(2), t == 12 && n.qpro && (e.l += 2), r.s.c == 65535 && (r.s.c = r.e.c = r.s.r = r.e.r = 0)), r;
			}
		},
		7: { n: "WINDOW1" },
		8: { n: "COLW1" },
		9: { n: "WINTWO" },
		10: { n: "COLW2" },
		11: { n: "NAME" },
		12: { n: "BLANK" },
		13: {
			n: "INTEGER",
			f: function(e, t, n) {
				var i = r(e, t, n);
				return i[1].v = e.read_shift(2, "i"), i;
			}
		},
		14: {
			n: "NUMBER",
			f: function(e, t, n) {
				var i = r(e, t, n);
				return i[1].v = e.read_shift(8, "f"), i;
			}
		},
		15: {
			n: "LABEL",
			f: function(e, t, n) {
				var i = e.l + t, a = r(e, t, n);
				if (a[1].t = "s", (n.vers & 65534) == 20768) {
					e.l++;
					var o = e.read_shift(1);
					return a[1].v = e.read_shift(o, "utf8"), a;
				}
				return n.qpro && e.l++, a[1].v = e.read_shift(i - e.l, "cstr"), a;
			}
		},
		16: {
			n: "FORMULA",
			f: function(e, t, n) {
				var i = e.l + t, a = r(e, t, n);
				if (a[1].v = e.read_shift(8, "f"), n.qpro) e.l = i;
				else {
					var o = e.read_shift(2);
					(function(e, t) {
						dp(e, 0);
						for (var n = [], r = 0, i = "", a = "", o = "", s = ""; e.l < e.length;) {
							var d = e[e.l++];
							switch (d) {
								case 0:
									n.push(e.read_shift(8, "f"));
									break;
								case 1:
									a = c(t[0].c, e.read_shift(2), !0), i = c(t[0].r, e.read_shift(2), !1), n.push(a + i);
									break;
								case 2:
									var f = c(t[0].c, e.read_shift(2), !0), p = c(t[0].r, e.read_shift(2), !1);
									a = c(t[0].c, e.read_shift(2), !0), i = c(t[0].r, e.read_shift(2), !1), n.push(f + p + ":" + a + i);
									break;
								case 3:
									if (e.l < e.length) {
										console.error("WK1 premature formula end");
										return;
									}
									break;
								case 4:
									n.push("(" + n.pop() + ")");
									break;
								case 5:
									n.push(e.read_shift(2));
									break;
								case 6:
									for (var m = ""; d = e[e.l++];) m += String.fromCharCode(d);
									n.push("\"" + m.replace(/"/g, "\"\"") + "\"");
									break;
								case 8:
									n.push("-" + n.pop());
									break;
								case 23:
									n.push("+" + n.pop());
									break;
								case 22:
									n.push("NOT(" + n.pop() + ")");
									break;
								case 20:
								case 21:
									s = n.pop(), o = n.pop(), n.push(["AND", "OR"][d - 20] + "(" + o + "," + s + ")");
									break;
								default: if (d < 32 && u[d]) s = n.pop(), o = n.pop(), n.push(o + u[d] + s);
								else if (l[d]) {
									if ((r = l[d][1]) == 69 && (r = e[e.l++]), r > n.length) {
										console.error("WK1 bad formula parse 0x" + d.toString(16) + ":|" + n.join("|") + "|");
										return;
									}
									var h = n.slice(-r);
									n.length -= r, n.push(l[d][0] + "(" + h.join(",") + ")");
								} else if (d <= 7) return console.error("WK1 invalid opcode " + d.toString(16));
								else if (d <= 24) return console.error("WK1 unsupported op " + d.toString(16));
								else if (d <= 30) return console.error("WK1 invalid opcode " + d.toString(16));
								else if (d <= 115) return console.error("WK1 unsupported function opcode " + d.toString(16));
								else return console.error("WK1 unrecognized opcode " + d.toString(16));
							}
						}
						n.length == 1 ? t[1].f = "" + n[0] : console.error("WK1 bad formula parse |" + n.join("|") + "|");
					})(e.slice(e.l, e.l + o), a), e.l += o;
				}
				return a;
			}
		},
		24: { n: "TABLE" },
		25: { n: "ORANGE" },
		26: { n: "PRANGE" },
		27: { n: "SRANGE" },
		28: { n: "FRANGE" },
		29: { n: "KRANGE1" },
		32: { n: "HRANGE" },
		35: { n: "KRANGE2" },
		36: { n: "PROTEC" },
		37: { n: "FOOTER" },
		38: { n: "HEADER" },
		39: { n: "SETUP" },
		40: { n: "MARGINS" },
		41: { n: "LABELFMT" },
		42: { n: "TITLES" },
		43: { n: "SHEETJS" },
		45: { n: "GRAPH" },
		46: { n: "NGRAPH" },
		47: { n: "CALCCOUNT" },
		48: { n: "UNFORMATTED" },
		49: { n: "CURSORW12" },
		50: { n: "WINDOW" },
		51: {
			n: "STRING",
			f: function(e, t, n) {
				var i = e.l + t, a = r(e, t, n);
				if (a[1].t = "s", n.vers == 20768) {
					var o = e.read_shift(1);
					return a[1].v = e.read_shift(o, "utf8"), a;
				}
				return a[1].v = e.read_shift(i - e.l, "cstr"), a;
			}
		},
		55: { n: "PASSWORD" },
		56: { n: "LOCKED" },
		60: { n: "QUERY" },
		61: { n: "QUERYNAME" },
		62: { n: "PRINT" },
		63: { n: "PRINTNAME" },
		64: { n: "GRAPH2" },
		65: { n: "GRAPHNAME" },
		66: { n: "ZOOM" },
		67: { n: "SYMSPLIT" },
		68: { n: "NSROWS" },
		69: { n: "NSCOLS" },
		70: { n: "RULER" },
		71: { n: "NNAME" },
		72: { n: "ACOMM" },
		73: { n: "AMACRO" },
		74: { n: "PARSE" },
		102: { n: "PRANGES??" },
		103: { n: "RRANGES??" },
		104: { n: "FNAME??" },
		105: { n: "MRANGES??" },
		204: {
			n: "SHEETNAMECS",
			f: g
		},
		222: {
			n: "SHEETNAMELP",
			f: function(e, t) {
				var n = e[e.l++];
				n > t - 1 && (n = t - 1);
				for (var r = ""; r.length < n;) r += String.fromCharCode(e[e.l++]);
				return r;
			}
		},
		255: {
			n: "BOF",
			f: g_
		},
		21506: {
			n: "WKSNF",
			f: g_
		},
		65535: { n: "" }
	}, y = {
		0: { n: "BOF" },
		1: { n: "EOF" },
		2: { n: "PASSWORD" },
		3: { n: "CALCSET" },
		4: { n: "WINDOWSET" },
		5: { n: "SHEETCELLPTR" },
		6: { n: "SHEETLAYOUT" },
		7: { n: "COLUMNWIDTH" },
		8: { n: "HIDDENCOLUMN" },
		9: { n: "USERRANGE" },
		10: { n: "SYSTEMRANGE" },
		11: { n: "ZEROFORCE" },
		12: { n: "SORTKEYDIR" },
		13: { n: "FILESEAL" },
		14: { n: "DATAFILLNUMS" },
		15: { n: "PRINTMAIN" },
		16: { n: "PRINTSTRING" },
		17: { n: "GRAPHMAIN" },
		18: { n: "GRAPHSTRING" },
		19: { n: "??" },
		20: { n: "ERRCELL" },
		21: { n: "NACELL" },
		22: {
			n: "LABEL16",
			f: function(e, t) {
				var n = d(e, t);
				return n[1].t = "s", n[1].v = e.read_shift(t - 4, "cstr"), n;
			}
		},
		23: {
			n: "NUMBER17",
			f: p
		},
		24: {
			n: "NUMBER18",
			f: function(e, t) {
				var n = d(e, t);
				n[1].v = e.read_shift(2);
				var r = n[1].v >> 1;
				if (n[1].v & 1) switch (r & 7) {
					case 0:
						r = (r >> 3) * 5e3;
						break;
					case 1:
						r = (r >> 3) * 500;
						break;
					case 2:
						r = (r >> 3) / 20;
						break;
					case 3:
						r = (r >> 3) / 200;
						break;
					case 4:
						r = (r >> 3) / 2e3;
						break;
					case 5:
						r = (r >> 3) / 2e4;
						break;
					case 6:
						r = (r >> 3) / 16;
						break;
					case 7: r = (r >> 3) / 64;
				}
				return n[1].v = r, n;
			}
		},
		25: {
			n: "FORMULA19",
			f: function(e, t) {
				var n = p(e, 14);
				return e.l += t - 14, n;
			}
		},
		26: { n: "FORMULA1A" },
		27: {
			n: "XFORMAT",
			f: function(e, t) {
				for (var n = {}, r = e.l + t; e.l < r;) {
					var i = e.read_shift(2);
					if (i == 14e3) {
						for (n[i] = [0, ""], n[i][0] = e.read_shift(2); e[e.l];) n[i][1] += String.fromCharCode(e[e.l]), e.l++;
						e.l++;
					}
				}
				return n;
			}
		},
		28: { n: "DTLABELMISC" },
		29: { n: "DTLABELCELL" },
		30: { n: "GRAPHWINDOW" },
		31: { n: "CPA" },
		32: { n: "LPLAUTO" },
		33: { n: "QUERY" },
		34: { n: "HIDDENSHEET" },
		35: { n: "??" },
		37: {
			n: "NUMBER25",
			f: function(e, t) {
				var n = d(e, t), r = e.read_shift(4);
				return n[1].v = r >> 6, n;
			}
		},
		38: { n: "??" },
		39: {
			n: "NUMBER27",
			f: h
		},
		40: {
			n: "FORMULA28",
			f: function(e, t) {
				var n = h(e, 12);
				return e.l += t - 12, n;
			}
		},
		142: { n: "??" },
		147: { n: "??" },
		150: { n: "??" },
		151: { n: "??" },
		152: { n: "??" },
		153: { n: "??" },
		154: { n: "??" },
		155: { n: "??" },
		156: { n: "??" },
		163: { n: "??" },
		174: { n: "??" },
		175: { n: "??" },
		176: { n: "??" },
		177: { n: "??" },
		184: { n: "??" },
		185: { n: "??" },
		186: { n: "??" },
		187: { n: "??" },
		188: { n: "??" },
		195: { n: "??" },
		201: { n: "??" },
		204: {
			n: "SHEETNAMECS",
			f: g
		},
		205: { n: "??" },
		206: { n: "??" },
		207: { n: "??" },
		208: { n: "??" },
		256: { n: "??" },
		259: { n: "??" },
		260: { n: "??" },
		261: { n: "??" },
		262: { n: "??" },
		263: { n: "??" },
		265: { n: "??" },
		266: { n: "??" },
		267: { n: "??" },
		268: { n: "??" },
		270: { n: "??" },
		271: { n: "??" },
		384: { n: "??" },
		389: { n: "??" },
		390: { n: "??" },
		393: { n: "??" },
		396: { n: "??" },
		512: { n: "??" },
		514: { n: "??" },
		513: { n: "??" },
		516: { n: "??" },
		517: { n: "??" },
		640: { n: "??" },
		641: { n: "??" },
		642: { n: "??" },
		643: { n: "??" },
		644: { n: "??" },
		645: { n: "??" },
		646: { n: "??" },
		647: { n: "??" },
		648: { n: "??" },
		658: { n: "??" },
		659: { n: "??" },
		660: { n: "??" },
		661: { n: "??" },
		662: { n: "??" },
		665: { n: "??" },
		666: { n: "??" },
		768: { n: "??" },
		772: { n: "??" },
		1537: {
			n: "SHEETINFOQP",
			f: function(e, t, n) {
				if (!(!n.qpro || t < 21)) {
					var r = e.read_shift(1);
					return e.l += 17, e.l += 1, e.l += 2, [r, e.read_shift(t - 21, "cstr")];
				}
			}
		},
		1600: { n: "??" },
		1602: { n: "??" },
		1793: { n: "??" },
		1794: { n: "??" },
		1795: { n: "??" },
		1796: { n: "??" },
		1920: { n: "??" },
		2048: { n: "??" },
		2049: { n: "??" },
		2052: { n: "??" },
		2688: { n: "??" },
		10998: { n: "??" },
		12849: { n: "??" },
		28233: { n: "??" },
		28484: { n: "??" },
		65535: { n: "" }
	}, b = {
		5: "dd-mmm-yy",
		6: "dd-mmm",
		7: "mmm-yy",
		8: "mm/dd/yy",
		10: "hh:mm:ss AM/PM",
		11: "hh:mm AM/PM",
		14: "dd-mmm-yyyy",
		15: "mmm-yyyy",
		34: "0.00",
		50: "0.00;[Red]0.00",
		66: "0.00;(0.00)",
		82: "0.00;[Red](0.00)",
		162: "\"$\"#,##0.00;\\(\"$\"#,##0.00\\)",
		288: "0%",
		304: "0E+00",
		320: "# ?/?"
	};
	function x(e) {
		var t = e.read_shift(2), n = e.read_shift(1);
		if (n != 0) throw "unsupported QPW string type " + n.toString(16);
		return e.read_shift(t, "sbcs-cont");
	}
	return {
		sheet_to_wk1: function(e, t) {
			var n = t || {};
			if (+n.codepage >= 0 && hr(+n.codepage), n.type == "string") throw Error("Cannot write WK1 to JS string");
			var r = hp();
			if (!e["!ref"]) throw Error("Cannot export empty sheet to WK1");
			var i = cm(e["!ref"]), c = e["!data"] != null, l = [];
			fx(r, 0, function(e) {
				var t = pp(2);
				return t.write_shift(2, e), t;
			}(1030)), fx(r, 6, function(e) {
				var t = pp(8);
				return t.write_shift(2, e.s.c), t.write_shift(2, e.s.r), t.write_shift(2, e.e.c), t.write_shift(2, e.e.r), t;
			}(i));
			for (var u = Math.min(i.e.r, 8191), d = i.s.c; d <= i.e.c; ++d) l[d] = J(d);
			for (var f = i.s.r; f <= u; ++f) {
				var p = rm(f);
				for (d = i.s.c; d <= i.e.c; ++d) {
					var m = c ? (e["!data"][f] || [])[d] : e[l[d] + p];
					if (m && m.t != "z") switch (m.t) {
						case "n":
							(m.v | 0) == m.v && m.v >= -32768 && m.v <= 32767 ? fx(r, 13, o(f, d, m)) : fx(r, 14, s(f, d, m));
							break;
						case "d":
							var h = hs(m.v);
							(h | 0) == h && h >= -32768 && h <= 32767 ? fx(r, 13, o(f, d, {
								t: "n",
								v: h,
								z: m.z || U[14]
							})) : fx(r, 14, s(f, d, {
								t: "n",
								v: h,
								z: m.z || U[14]
							}));
							break;
						default:
							var g = um(m);
							fx(r, 15, a(f, d, g.slice(0, 239)));
					}
				}
			}
			return fx(r, 1), r.end();
		},
		book_to_wk3: function(e, t) {
			var n = t || {};
			if (+n.codepage >= 0 && hr(+n.codepage), n.type == "string") throw Error("Cannot write WK3 to JS string");
			var r = hp();
			fx(r, 0, function(e) {
				var t = pp(26);
				t.write_shift(2, 4096), t.write_shift(2, 4), t.write_shift(4, 0);
				for (var n = 0, r = 0, i = 0, a = 0; a < e.SheetNames.length; ++a) {
					var o = e.SheetNames[a], s = e.Sheets[o];
					if (s && s["!ref"]) {
						++i;
						var c = sm(s["!ref"]);
						n < c.e.r && (n = c.e.r), r < c.e.c && (r = c.e.c);
					}
				}
				return n > 8191 && (n = 8191), t.write_shift(2, n), t.write_shift(1, i), t.write_shift(1, r), t.write_shift(2, 0), t.write_shift(2, 0), t.write_shift(1, 1), t.write_shift(1, 2), t.write_shift(4, 0), t.write_shift(4, 0), t;
			}(e));
			for (var i = 0, a = 0; i < e.SheetNames.length; ++i) (e.Sheets[e.SheetNames[i]] || {})["!ref"] && fx(r, 27, _(e.SheetNames[i], a++));
			var o = 0;
			for (i = 0; i < e.SheetNames.length; ++i) {
				var s = e.Sheets[e.SheetNames[i]];
				if (s && s["!ref"]) {
					for (var c = cm(s["!ref"]), l = s["!data"] != null, u = [], d = Math.min(c.e.r, 8191), p = c.s.r; p <= d; ++p) for (var h = rm(p), g = c.s.c; g <= c.e.c; ++g) {
						p === c.s.r && (u[g] = J(g));
						var v = u[g] + h, y = l ? (s["!data"][p] || [])[g] : s[v];
						if (y && y.t != "z") {
							if (y.t == "n") fx(r, 23, m(p, g, o, y.v));
							else {
								var b = um(y);
								fx(r, 22, f(p, g, o, b.slice(0, 239)));
							}
						}
					}
					++o;
				}
			}
			return fx(r, 1), r.end();
		},
		to_workbook: function(e, t) {
			switch (t.type) {
				case "base64": return n(mi(li(e)), t);
				case "binary": return n(mi(e), t);
				case "buffer":
				case "array": return n(e, t);
			}
			throw "Unsupported type " + t.type;
		}
	};
})(), rv = /*#__PURE__*/ (function() {
	function e(e) {
		var t = rl(e, "t");
		if (!t) return {
			t: "s",
			v: ""
		};
		var n = {
			t: "s",
			v: q(t[1])
		}, r = rl(e, "rPr");
		return r && (n.s = function(e) {
			var t = {}, n = e.match(nu), r = 0, i = !1;
			if (n) for (; r != n.length; ++r) {
				var a = K(n[r]);
				switch (a[0].replace(/<\w*:/g, "<")) {
					case "<condense":
					case "<extend": break;
					case "<shadow": if (!a.val) break;
					case "<shadow>":
					case "<shadow/>":
						t.shadow = 1;
						break;
					case "</shadow>": break;
					case "<charset":
						if (a.val == "1") break;
						t.cp = pr[parseInt(a.val, 10)];
						break;
					case "<outline": if (!a.val) break;
					case "<outline>":
					case "<outline/>":
						t.outline = 1;
						break;
					case "</outline>": break;
					case "<rFont":
						t.name = a.val;
						break;
					case "<sz":
						t.sz = a.val;
						break;
					case "<strike": if (!a.val) break;
					case "<strike>":
					case "<strike/>":
						t.strike = 1;
						break;
					case "</strike>": break;
					case "<u":
						if (!a.val) break;
						switch (a.val) {
							case "double":
								t.uval = "double";
								break;
							case "singleAccounting":
								t.uval = "single-accounting";
								break;
							case "doubleAccounting": t.uval = "double-accounting";
						}
					case "<u>":
					case "<u/>":
						t.u = 1;
						break;
					case "</u>": break;
					case "<b": if (a.val == "0") break;
					case "<b>":
					case "<b/>":
						t.b = 1;
						break;
					case "</b>": break;
					case "<i": if (a.val == "0") break;
					case "<i>":
					case "<i/>":
						t.i = 1;
						break;
					case "</i>": break;
					case "<color":
						a.rgb && (t.color = a.rgb.slice(2, 8));
						break;
					case "<color>":
					case "<color/>":
					case "</color>": break;
					case "<family":
						t.family = a.val;
						break;
					case "<family>":
					case "<family/>":
					case "</family>": break;
					case "<vertAlign":
						t.valign = a.val;
						break;
					case "<vertAlign>":
					case "<vertAlign/>":
					case "</vertAlign>":
					case "<scheme":
					case "<scheme>":
					case "<scheme/>":
					case "</scheme>":
					case "<extLst":
					case "<extLst>":
					case "</extLst>": break;
					case "<ext":
						i = !0;
						break;
					case "</ext>":
						i = !1;
						break;
					default: if (a[0].charCodeAt(1) !== 47 && !i) throw Error("Unrecognized rich format " + a[0]);
				}
			}
			return t;
		}(r[1])), n;
	}
	var t = /<(?:\w+:)?r>/g, n = /<\/(?:\w+:)?r>/;
	return function(r) {
		return r.replace(t, "").split(n).map(e).filter(function(e) {
			return e.v;
		});
	};
})(), iv = /*#__PURE__*/ (function() {
	var e = /(\r\n|\n)/g;
	function t(t) {
		var n = [
			[],
			t.v,
			[]
		];
		return t.v ? (t.s && function(e, t, n) {
			var r = [];
			e.u && r.push("text-decoration: underline;"), e.uval && r.push("text-underline-style:" + e.uval + ";"), e.sz && r.push("font-size:" + e.sz + "pt;"), e.outline && r.push("text-effect: outline;"), e.shadow && r.push("text-shadow: auto;"), t.push("<span style=\"" + r.join("") + "\">"), e.b && (t.push("<b>"), n.push("</b>")), e.i && (t.push("<i>"), n.push("</i>")), e.strike && (t.push("<s>"), n.push("</s>"));
			var i = e.valign || "";
			return i == "superscript" || i == "super" ? i = "sup" : i == "subscript" && (i = "sub"), i != "" && (t.push("<" + i + ">"), n.push("</" + i + ">")), n.push("</span>"), e;
		}(t.s, n[0], n[2]), n[0].join("") + n[1].replace(e, "<br/>") + n[2].join("")) : "";
	}
	return function(e) {
		return e.map(t).join("");
	};
})(), av = /<(?:\w+:)?t\b[^<>]*>([^<]*)<\/(?:\w+:)?t>/g, ov = /<(?:\w+:)?r\b[^<>]*>/;
function sv(e, t) {
	var n = !t || t.cellHTML, r = {};
	return e ? (e.match(/^\s*<(?:\w+:)?t[^>]*>/) ? (r.t = q(ed(e.slice(e.indexOf(">") + 1).split(/<\/(?:\w+:)?t>/)[0] || ""), !0), r.r = ed(e), n && (r.h = du(r.t))) : e.match(ov) && (r.r = ed(e), r.t = q(ed((al(e, "rPh").match(av) || []).join("").replace(nu, "")), !0), n && (r.h = iv(rv(r.r)))), r) : { t: "" };
}
var cv = /<(?:\w+:)?(?:si|sstItem)>/g, lv = /<\/(?:\w+:)?(?:si|sstItem)>/;
function uv(e) {
	for (var t = [], n = e.split(""), r = 0; r < n.length; ++r) t[r] = n[r].charCodeAt(0);
	return t;
}
function dv(e, t) {
	var n = {};
	return n.Major = e.read_shift(2), n.Minor = e.read_shift(2), t >= 4 && (e.l += t - 4), n;
}
function fv(e) {
	var t = {};
	return t.id = e.read_shift(0, "lpp4"), t.R = dv(e, 4), t.U = dv(e, 4), t.W = dv(e, 4), t;
}
function pv(e) {
	for (var t = e.read_shift(4), n = e.l + t - 4, r = {}, i = e.read_shift(4), a = []; i-- > 0;) a.push({
		t: e.read_shift(4),
		v: e.read_shift(0, "lpp4")
	});
	if (r.name = e.read_shift(0, "lpp4"), r.comps = a, e.l != n) throw Error("Bad DataSpaceMapEntry: " + e.l + " != " + n);
	return r;
}
function mv(e) {
	var t = [];
	e.l += 4;
	for (var n = e.read_shift(4); n-- > 0;) t.push(pv(e));
	return t;
}
function hv(e) {
	var t = [];
	e.l += 4;
	for (var n = e.read_shift(4); n-- > 0;) t.push(e.read_shift(0, "lpp4"));
	return t;
}
function gv(e) {
	var t = function(e) {
		var t = {};
		return e.read_shift(4), e.l += 4, t.id = e.read_shift(0, "lpp4"), t.name = e.read_shift(0, "lpp4"), t.R = dv(e, 4), t.U = dv(e, 4), t.W = dv(e, 4), t;
	}(e);
	if (t.ename = e.read_shift(0, "8lpp4"), t.blksz = e.read_shift(4), t.cmode = e.read_shift(4), e.read_shift(4) != 4) throw Error("Bad !Primary record");
	return t;
}
function _v(e, t) {
	var n = e.l + t, r = {};
	r.Flags = e.read_shift(4) & 63, e.l += 4, r.AlgID = e.read_shift(4);
	var i = !1;
	switch (r.AlgID) {
		case 26126:
		case 26127:
		case 26128:
			i = r.Flags == 36;
			break;
		case 26625:
			i = r.Flags == 4;
			break;
		case 0:
			i = r.Flags == 16 || r.Flags == 4 || r.Flags == 36;
			break;
		default: throw "Unrecognized encryption algorithm: " + r.AlgID;
	}
	if (!i) throw Error("Encryption Flags/AlgID mismatch");
	return r.AlgIDHash = e.read_shift(4), r.KeySize = e.read_shift(4), r.ProviderType = e.read_shift(4), e.l += 8, r.CSPName = e.read_shift(n - e.l >> 1, "utf16le"), e.l = n, r;
}
function ey(e, t) {
	var n = {}, r = e.l + t;
	return e.l += 4, n.Salt = e.slice(e.l, e.l + 16), e.l += 16, n.Verifier = e.slice(e.l, e.l + 16), e.l += 16, e.read_shift(4), n.VerifierHash = e.slice(e.l, r), e.l = r, n;
}
function ty(e) {
	if ((e.read_shift(4) & 63) != 36) throw Error("EncryptionInfo mismatch");
	return {
		t: "Std",
		h: _v(e, e.read_shift(4)),
		v: ey(e, e.length - e.l)
	};
}
function ny() {
	throw Error("File is password-protected: ECMA-376 Extensible");
}
function ry(e) {
	var t = [
		"saltSize",
		"blockSize",
		"keyBits",
		"hashSize",
		"cipherAlgorithm",
		"cipherChaining",
		"hashAlgorithm",
		"saltValue"
	];
	e.l += 4;
	var n = e.read_shift(e.length - e.l, "utf8"), r = {};
	return n.replace(nu, function(e) {
		var n = K(e);
		switch (ou(n[0])) {
			case "<?xml":
			case "<encryption":
			case "</encryption>": break;
			case "<keyData":
				t.forEach(function(e) {
					r[e] = n[e];
				});
				break;
			case "<dataIntegrity":
				r.encryptedHmacKey = n.encryptedHmacKey, r.encryptedHmacValue = n.encryptedHmacValue;
				break;
			case "<keyEncryptors>":
			case "<keyEncryptors":
				r.encs = [];
				break;
			case "</keyEncryptors>": break;
			case "<keyEncryptor":
				r.uri = n.uri;
				break;
			case "</keyEncryptor>": break;
			case "<encryptedKey":
				r.encs.push(n);
				break;
			default: throw n[0];
		}
	}), r;
}
var iy = /*#__PURE__*/ (function() {
	var e = [
		187,
		255,
		255,
		186,
		255,
		255,
		185,
		128,
		0,
		190,
		15,
		0,
		191,
		15,
		0
	], t = [
		57840,
		7439,
		52380,
		33984,
		4364,
		3600,
		61902,
		12606,
		6258,
		57657,
		54287,
		34041,
		10252,
		43370,
		20163
	], n = [
		44796,
		19929,
		39858,
		10053,
		20106,
		40212,
		10761,
		31585,
		63170,
		64933,
		60267,
		50935,
		40399,
		11199,
		17763,
		35526,
		1453,
		2906,
		5812,
		11624,
		23248,
		885,
		1770,
		3540,
		7080,
		14160,
		28320,
		56640,
		55369,
		41139,
		20807,
		41614,
		21821,
		43642,
		17621,
		28485,
		56970,
		44341,
		19019,
		38038,
		14605,
		29210,
		60195,
		50791,
		40175,
		10751,
		21502,
		43004,
		24537,
		18387,
		36774,
		3949,
		7898,
		15796,
		31592,
		63184,
		47201,
		24803,
		49606,
		37805,
		14203,
		28406,
		56812,
		17824,
		35648,
		1697,
		3394,
		6788,
		13576,
		27152,
		43601,
		17539,
		35078,
		557,
		1114,
		2228,
		4456,
		30388,
		60776,
		51953,
		34243,
		7079,
		14158,
		28316,
		14128,
		28256,
		56512,
		43425,
		17251,
		34502,
		7597,
		13105,
		26210,
		52420,
		35241,
		883,
		1766,
		3532,
		4129,
		8258,
		16516,
		33032,
		4657,
		9314,
		18628
	], r = function(e, t) {
		var n = e ^ t;
		return (n / 2 | n * 128) & 255;
	}, i = function(e) {
		for (var r = t[e.length - 1], i = 104, a = e.length - 1; a >= 0; --a) for (var o = e[a], s = 0; s != 7; ++s) o & 64 && (r ^= n[i]), o *= 2, --i;
		return r;
	};
	return function(t) {
		for (var n = uv(t), a = i(n), o = n.length, s = fi(16), c = 0; c != 16; ++c) s[c] = 0;
		var l, u, d;
		for ((o & 1) == 1 && (l = a >> 8, s[o] = r(e[0], l), --o, l = a & 255, u = n[n.length - 1], s[o] = r(u, l)); o > 0;) --o, l = a >> 8, s[o] = r(n[o], l), --o, l = a & 255, s[o] = r(n[o], l);
		for (o = 15, d = 15 - n.length; d > 0;) l = a >> 8, s[o] = r(e[d], l), --o, --d, l = a & 255, s[o] = r(n[o], l), --o, --d;
		return s;
	};
})(), ay = function(e, t, n, r, i) {
	i ||= t, r ||= iy(e);
	for (var a = 0, o; a != t.length; ++a) o = t[a], o ^= r[n], o = (o >> 5 | o << 3) & 255, i[a] = o, ++n;
	return [
		i,
		n,
		r
	];
}, oy = function(e) {
	var t = 0, n = iy(e);
	return function(e) {
		var r = ay("", e, t, n);
		return t = r[1], r[0];
	};
};
function sy(e, t) {
	var n = t || {}, r = {}, i = n.dense;
	i && (r["!data"] = []);
	var a = _c(e, "\\trowd", "\\row");
	if (!a) throw Error("RTF missing table");
	var o = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c: 0,
			r: a.length - 1
		}
	}, s = [];
	return a.forEach(function(e, t) {
		i && (s = r["!data"][t] = []);
		for (var a = /\\[\w\-]+\b/g, c = 0, l, u = -1, d = []; (l = a.exec(e)) != null;) {
			var f = e.slice(c, a.lastIndex - l[0].length);
			switch (f.charCodeAt(0) == 32 && (f = f.slice(1)), f.length && d.push(f), l[0]) {
				case "\\cell":
					if (++u, d.length) {
						var p = {
							v: d.join(""),
							t: "s"
						};
						p.v == "TRUE" || p.v == "FALSE" ? (p.v = p.v == "TRUE", p.t = "b") : isNaN(oc(p.v)) ? rg[p.v] != null && (p.t = "e", p.w = p.v, p.v = rg[p.v]) : (p.t = "n", n.cellText !== !1 && (p.w = p.v), p.v = oc(p.v)), i ? s[u] = p : r[Y({
							r: t,
							c: u
						})] = p;
					}
					d = [];
					break;
				case "\\par": d.push("\n");
			}
			c = a.lastIndex;
		}
		u > o.e.c && (o.e.c = u);
	}), r["!ref"] = X(o), r;
}
function cy(e, t) {
	var n = dm(function(e, t) {
		switch (t.type) {
			case "base64": return sy(li(e), t);
			case "binary": return sy(e, t);
			case "buffer": return sy(H && Buffer.isBuffer(e) ? e.toString("binary") : hi(e), t);
			case "array": return sy(ic(e), t);
		}
		throw Error("Unrecognized type " + t.type);
	}(e, t), t);
	return n.bookType = "rtf", n;
}
function ly(e) {
	for (var t = 0, n = 1; t != 3; ++t) n = n * 256 + (e[t] > 255 ? 255 : e[t] < 0 ? 0 : e[t]);
	return n.toString(16).toUpperCase().slice(1);
}
function uy(e, t) {
	if (t === 0) return e;
	var n = function(e) {
		var t = e[0] / 255, n = e[1] / 255, r = e[2] / 255, i = Math.max(t, n, r), a = Math.min(t, n, r), o = i - a;
		if (o === 0) return [
			0,
			0,
			t
		];
		var s = 0, c = 0, l = i + a;
		switch (c = o / (l > 1 ? 2 - l : l), i) {
			case t:
				s = ((n - r) / o + 6) % 6;
				break;
			case n:
				s = (r - t) / o + 2;
				break;
			case r: s = (t - n) / o + 4;
		}
		return [
			s / 6,
			c,
			l / 2
		];
	}(function(e) {
		var t = e.slice(+(e[0] === "#")).slice(0, 6);
		return [
			parseInt(t.slice(0, 2), 16),
			parseInt(t.slice(2, 4), 16),
			parseInt(t.slice(4, 6), 16)
		];
	}(e));
	return t < 0 ? n[2] *= 1 + t : n[2] = 1 - (1 - n[2]) * (1 - t), ly(function(e) {
		var t = e[0], n = e[1], r = e[2], i = n * 2 * (r < .5 ? r : 1 - r), a = r - i / 2, o = [
			a,
			a,
			a
		], s = 6 * t, c;
		if (n !== 0) switch (s | 0) {
			case 0:
			case 6:
				c = i * s, o[0] += i, o[1] += c;
				break;
			case 1:
				c = i * (2 - s), o[0] += c, o[1] += i;
				break;
			case 2:
				c = i * (s - 2), o[1] += i, o[2] += c;
				break;
			case 3:
				c = i * (4 - s), o[1] += c, o[2] += i;
				break;
			case 4:
				c = i * (s - 4), o[2] += i, o[0] += c;
				break;
			case 5: c = i * (6 - s), o[2] += c, o[0] += i;
		}
		for (var l = 0; l != 3; ++l) o[l] = Math.round(o[l] * 255);
		return o;
	}(n));
}
var dy = 6, fy = 15, py = 1, my = dy;
function hy(e) {
	return Math.floor((e + Math.round(128 / my) / 256) * my);
}
function gy(e) {
	return Math.floor((e - 5) / my * 100 + .5) / 100;
}
function _y(e) {
	return Math.round((e * my + 5) / my * 256) / 256;
}
function e2(e) {
	return _y(gy(hy(e)));
}
function t2(e) {
	var t = Math.abs(e - e2(e)), n = my;
	if (t > .005) for (my = py; my < fy; ++my) Math.abs(e - e2(e)) <= t && (t = Math.abs(e - e2(e)), n = my);
	my = n;
}
function n2(e) {
	e.width ? (e.wpx = hy(e.width), e.wch = gy(e.wpx), e.MDW = my) : e.wpx ? (e.wch = gy(e.wpx), e.width = _y(e.wch), e.MDW = my) : typeof e.wch == "number" && (e.width = _y(e.wch), e.wpx = hy(e.width), e.MDW = my), e.customWidth && delete e.customWidth;
}
var r2 = 96;
function i2(e) {
	return e * 96 / r2;
}
function a2(e) {
	return e * r2 / 96;
}
var o2 = {
	None: "none",
	Solid: "solid",
	Gray50: "mediumGray",
	Gray75: "darkGray",
	Gray25: "lightGray",
	HorzStripe: "darkHorizontal",
	VertStripe: "darkVertical",
	ReverseDiagStripe: "darkDown",
	DiagStripe: "darkUp",
	DiagCross: "darkGrid",
	ThickDiagCross: "darkTrellis",
	ThinHorzStripe: "lightHorizontal",
	ThinVertStripe: "lightVertical",
	ThinReverseDiagStripe: "lightDown",
	ThinHorzCross: "lightGrid"
}, s2 = [
	"numFmtId",
	"fillId",
	"fontId",
	"borderId",
	"xfId"
], c2 = [
	"applyAlignment",
	"applyBorder",
	"applyFill",
	"applyFont",
	"applyNumberFormat",
	"applyProtection",
	"pivotButton",
	"quotePrefix"
], l2 = function(e, t, n) {
	var r = {};
	if (!e) return r;
	e = gc(el(e, "<!--", "-->"));
	var i;
	return (i = rl(e, "numFmts")) && function(e, t, n) {
		t.NumberFmt = [];
		for (var r = us(U), i = 0; i < r.length; ++i) t.NumberFmt[r[i]] = U[r[i]];
		var a = e.match(nu);
		if (a) for (i = 0; i < a.length; ++i) {
			var o = K(a[i]);
			switch (ou(o[0])) {
				case "<numFmts":
				case "</numFmts>":
				case "<numFmts/>":
				case "<numFmts>": break;
				case "<numFmt":
					var s = q(ed(o.formatCode)), c = parseInt(o.numFmtId, 10);
					if (t.NumberFmt[c] = s, c > 0) {
						if (c > 392) {
							for (c = 392; c > 60 && t.NumberFmt[c] != null; --c);
							t.NumberFmt[c] = s;
						}
						ss(s, c);
					}
					break;
				case "</numFmt>": break;
				default: if (n.WTF) throw Error("unrecognized " + o[0] + " in numFmts");
			}
		}
	}(i[0], r, n), (i = rl(e, "fonts")) && function(e, t, n, r) {
		t.Fonts = [];
		var i = {}, a = !1;
		(e.match(nu) || []).forEach(function(e) {
			var o = K(e);
			switch (ou(o[0])) {
				case "<fonts":
				case "<fonts>":
				case "</fonts>":
				case "<font":
				case "<font>": break;
				case "</font>":
				case "<font/>":
					t.Fonts.push(i), i = {};
					break;
				case "<name":
					o.val && (i.name = ed(o.val));
					break;
				case "<name/>":
				case "</name>": break;
				case "<b":
					i.bold = o.val ? pu(o.val) : 1;
					break;
				case "<b/>":
					i.bold = 1;
					break;
				case "</b>":
				case "</b": break;
				case "<i":
					i.italic = o.val ? pu(o.val) : 1;
					break;
				case "<i/>":
					i.italic = 1;
					break;
				case "</i>":
				case "</i": break;
				case "<u":
					switch (o.val) {
						case "none":
							i.underline = 0;
							break;
						case "single":
							i.underline = 1;
							break;
						case "double":
							i.underline = 2;
							break;
						case "singleAccounting":
							i.underline = 33;
							break;
						case "doubleAccounting": i.underline = 34;
					}
					break;
				case "<u/>":
					i.underline = 1;
					break;
				case "</u>":
				case "</u": break;
				case "<strike":
					i.strike = o.val ? pu(o.val) : 1;
					break;
				case "<strike/>":
					i.strike = 1;
					break;
				case "</strike>":
				case "</strike": break;
				case "<outline":
					i.outline = o.val ? pu(o.val) : 1;
					break;
				case "<outline/>":
					i.outline = 1;
					break;
				case "</outline>":
				case "</outline": break;
				case "<shadow":
					i.shadow = o.val ? pu(o.val) : 1;
					break;
				case "<shadow/>":
					i.shadow = 1;
					break;
				case "</shadow>":
				case "</shadow": break;
				case "<condense":
					i.condense = o.val ? pu(o.val) : 1;
					break;
				case "<condense/>":
					i.condense = 1;
					break;
				case "</condense>":
				case "</condense": break;
				case "<extend":
					i.extend = o.val ? pu(o.val) : 1;
					break;
				case "<extend/>":
					i.extend = 1;
					break;
				case "</extend>":
				case "</extend": break;
				case "<sz":
					o.val && (i.sz = +o.val);
					break;
				case "<sz/>":
				case "</sz>":
				case "</sz": break;
				case "<vertAlign":
					o.val && (i.vertAlign = o.val);
					break;
				case "<vertAlign/>":
				case "</vertAlign>":
				case "</vertAlign": break;
				case "<family":
					o.val && (i.family = parseInt(o.val, 10));
					break;
				case "<family/>":
				case "</family>":
				case "</family": break;
				case "<scheme":
					o.val && (i.scheme = o.val);
					break;
				case "<scheme/>":
				case "</scheme>":
				case "</scheme": break;
				case "<charset":
					if (o.val == "1") break;
					o.codepage = pr[parseInt(o.val, 10)];
					break;
				case "<charset/>":
				case "</charset>":
				case "</charset": break;
				case "<color":
					if (i.color || (i.color = {}), o.auto && (i.color.auto = pu(o.auto)), o.rgb) i.color.rgb = o.rgb.slice(-6);
					else if (o.indexed) {
						i.color.index = parseInt(o.indexed, 10);
						var s = tg[i.color.index];
						i.color.index == 81 && (s = tg[1]), s ||= tg[1], i.color.rgb = s[0].toString(16) + s[1].toString(16) + s[2].toString(16);
					} else o.theme && (i.color.theme = parseInt(o.theme, 10), o.tint && (i.color.tint = parseFloat(o.tint)), o.theme && n.themeElements && n.themeElements.clrScheme && (i.color.rgb = uy(n.themeElements.clrScheme[i.color.theme].rgb, i.color.tint || 0)));
					break;
				case "<color/>":
				case "</color>":
				case "</color": break;
				case "<AlternateContent":
					a = !0;
					break;
				case "</AlternateContent>":
				case "</AlternateContent":
					a = !1;
					break;
				case "<extLst":
				case "<extLst>":
				case "</extLst>": break;
				case "<ext":
					a = !0;
					break;
				case "</ext>":
					a = !1;
					break;
				default: if (r && r.WTF && !a) throw Error("unrecognized " + o[0] + " in fonts");
			}
		});
	}(i[0], r, t, n), (i = rl(e, "fills")) && function(e, t, n, r) {
		t.Fills = [];
		var i = {}, a = !1;
		(e.match(nu) || []).forEach(function(e) {
			var n = K(e);
			switch (ou(n[0])) {
				case "<fills":
				case "<fills>":
				case "</fills>": break;
				case "<fill>":
				case "<fill":
				case "<fill/>":
					i = {}, t.Fills.push(i);
					break;
				case "</fill>":
				case "<gradientFill>": break;
				case "<gradientFill":
				case "</gradientFill>":
					t.Fills.push(i), i = {};
					break;
				case "<patternFill":
				case "<patternFill>":
					n.patternType && (i.patternType = n.patternType);
					break;
				case "<patternFill/>":
				case "</patternFill>": break;
				case "<bgColor":
					i.bgColor || (i.bgColor = {}), n.indexed && (i.bgColor.indexed = parseInt(n.indexed, 10)), n.theme && (i.bgColor.theme = parseInt(n.theme, 10)), n.tint && (i.bgColor.tint = parseFloat(n.tint)), n.rgb && (i.bgColor.rgb = n.rgb.slice(-6));
					break;
				case "<bgColor/>":
				case "</bgColor>": break;
				case "<fgColor":
					i.fgColor || (i.fgColor = {}), n.theme && (i.fgColor.theme = parseInt(n.theme, 10)), n.tint && (i.fgColor.tint = parseFloat(n.tint)), n.rgb != null && (i.fgColor.rgb = n.rgb.slice(-6));
					break;
				case "<fgColor/>":
				case "</fgColor>":
				case "<stop":
				case "<stop/>":
				case "</stop>":
				case "<color":
				case "<color/>":
				case "</color>":
				case "<extLst":
				case "<extLst>":
				case "</extLst>": break;
				case "<ext":
					a = !0;
					break;
				case "</ext>":
					a = !1;
					break;
				default: if (r && r.WTF && !a) throw Error("unrecognized " + n[0] + " in fills");
			}
		});
	}(i[0], r, t, n), (i = rl(e, "borders")) && function(e, t, n, r) {
		t.Borders = [];
		var i = {}, a = !1;
		(e.match(nu) || []).forEach(function(e) {
			var n = K(e);
			switch (ou(n[0])) {
				case "<borders":
				case "<borders>":
				case "</borders>": break;
				case "<border":
				case "<border>":
				case "<border/>":
					i = {}, n.diagonalUp && (i.diagonalUp = pu(n.diagonalUp)), n.diagonalDown && (i.diagonalDown = pu(n.diagonalDown)), t.Borders.push(i);
					break;
				case "</border>":
				case "<left/>":
				case "<left":
				case "<left>":
				case "</left>":
				case "<right/>":
				case "<right":
				case "<right>":
				case "</right>":
				case "<top/>":
				case "<top":
				case "<top>":
				case "</top>":
				case "<bottom/>":
				case "<bottom":
				case "<bottom>":
				case "</bottom>":
				case "<diagonal":
				case "<diagonal>":
				case "<diagonal/>":
				case "</diagonal>":
				case "<horizontal":
				case "<horizontal>":
				case "<horizontal/>":
				case "</horizontal>":
				case "<vertical":
				case "<vertical>":
				case "<vertical/>":
				case "</vertical>":
				case "<start":
				case "<start>":
				case "<start/>":
				case "</start>":
				case "<end":
				case "<end>":
				case "<end/>":
				case "</end>":
				case "<color":
				case "<color>":
				case "<color/>":
				case "</color>":
				case "<extLst":
				case "<extLst>":
				case "</extLst>": break;
				case "<ext":
					a = !0;
					break;
				case "</ext>":
					a = !1;
					break;
				default: if (r && r.WTF && !a) throw Error("unrecognized " + n[0] + " in borders");
			}
		});
	}(i[0], r, t, n), (i = rl(e, "cellXfs")) && function(e, t, n) {
		t.CellXf = [];
		var r, i = !1;
		(e.match(nu) || []).forEach(function(e) {
			var a = K(e), o = 0;
			switch (ou(a[0])) {
				case "<cellXfs":
				case "<cellXfs>":
				case "<cellXfs/>":
				case "</cellXfs>": break;
				case "<xf":
				case "<xf/>":
				case "<xf>":
					for (r = a, delete r[0], o = 0; o < s2.length; ++o) r[s2[o]] && (r[s2[o]] = parseInt(r[s2[o]], 10));
					for (o = 0; o < c2.length; ++o) r[c2[o]] && (r[c2[o]] = pu(r[c2[o]]));
					if (t.NumberFmt && r.numFmtId > 392) {
						for (o = 392; o > 60; --o) if (t.NumberFmt[r.numFmtId] == t.NumberFmt[o]) {
							r.numFmtId = o;
							break;
						}
					}
					t.CellXf.push(r);
					break;
				case "</xf>": break;
				case "<alignment":
				case "<alignment/>":
				case "<alignment>":
					var s = {};
					a.vertical && (s.vertical = a.vertical), a.horizontal && (s.horizontal = a.horizontal), a.textRotation != null && (s.textRotation = a.textRotation), a.indent && (s.indent = a.indent), a.wrapText && (s.wrapText = pu(a.wrapText)), r.alignment = s;
					break;
				case "</alignment>":
				case "<protection":
				case "<protection>":
				case "</protection>":
				case "<protection/>": break;
				case "<AlternateContent":
				case "<AlternateContent>":
					i = !0;
					break;
				case "</AlternateContent>":
					i = !1;
					break;
				case "<extLst":
				case "<extLst>":
				case "</extLst>": break;
				case "<ext":
					i = !0;
					break;
				case "</ext>":
					i = !1;
					break;
				default: if (n && n.WTF && !i) throw Error("unrecognized " + a[0] + " in cellXfs");
			}
		});
	}(i[0], r, n), r;
}, u2 = [
	"</a:lt1>",
	"</a:dk1>",
	"</a:lt2>",
	"</a:dk2>",
	"</a:accent1>",
	"</a:accent2>",
	"</a:accent3>",
	"</a:accent4>",
	"</a:accent5>",
	"</a:accent6>",
	"</a:hlink>",
	"</a:folHlink>"
];
function d2(e, t) {
	e && e.length !== 0 || (e = function(e, t) {
		var n = [_l];
		return n[n.length] = "<a:theme xmlns:a=\"http://schemas.openxmlformats.org/drawingml/2006/main\" name=\"Office Theme\">", n[n.length] = "<a:themeElements>", n[n.length] = "<a:clrScheme name=\"Office\">", n[n.length] = "<a:dk1><a:sysClr val=\"windowText\" lastClr=\"000000\"/></a:dk1>", n[n.length] = "<a:lt1><a:sysClr val=\"window\" lastClr=\"FFFFFF\"/></a:lt1>", n[n.length] = "<a:dk2><a:srgbClr val=\"1F497D\"/></a:dk2>", n[n.length] = "<a:lt2><a:srgbClr val=\"EEECE1\"/></a:lt2>", n[n.length] = "<a:accent1><a:srgbClr val=\"4F81BD\"/></a:accent1>", n[n.length] = "<a:accent2><a:srgbClr val=\"C0504D\"/></a:accent2>", n[n.length] = "<a:accent3><a:srgbClr val=\"9BBB59\"/></a:accent3>", n[n.length] = "<a:accent4><a:srgbClr val=\"8064A2\"/></a:accent4>", n[n.length] = "<a:accent5><a:srgbClr val=\"4BACC6\"/></a:accent5>", n[n.length] = "<a:accent6><a:srgbClr val=\"F79646\"/></a:accent6>", n[n.length] = "<a:hlink><a:srgbClr val=\"0000FF\"/></a:hlink>", n[n.length] = "<a:folHlink><a:srgbClr val=\"800080\"/></a:folHlink>", n[n.length] = "</a:clrScheme>", n[n.length] = "<a:fontScheme name=\"Office\">", n[n.length] = "<a:majorFont>", n[n.length] = "<a:latin typeface=\"Cambria\"/>", n[n.length] = "<a:ea typeface=\"\"/>", n[n.length] = "<a:cs typeface=\"\"/>", n[n.length] = "<a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/>", n[n.length] = "<a:font script=\"Hang\" typeface=\"맑은 고딕\"/>", n[n.length] = "<a:font script=\"Hans\" typeface=\"宋体\"/>", n[n.length] = "<a:font script=\"Hant\" typeface=\"新細明體\"/>", n[n.length] = "<a:font script=\"Arab\" typeface=\"Times New Roman\"/>", n[n.length] = "<a:font script=\"Hebr\" typeface=\"Times New Roman\"/>", n[n.length] = "<a:font script=\"Thai\" typeface=\"Tahoma\"/>", n[n.length] = "<a:font script=\"Ethi\" typeface=\"Nyala\"/>", n[n.length] = "<a:font script=\"Beng\" typeface=\"Vrinda\"/>", n[n.length] = "<a:font script=\"Gujr\" typeface=\"Shruti\"/>", n[n.length] = "<a:font script=\"Khmr\" typeface=\"MoolBoran\"/>", n[n.length] = "<a:font script=\"Knda\" typeface=\"Tunga\"/>", n[n.length] = "<a:font script=\"Guru\" typeface=\"Raavi\"/>", n[n.length] = "<a:font script=\"Cans\" typeface=\"Euphemia\"/>", n[n.length] = "<a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/>", n[n.length] = "<a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/>", n[n.length] = "<a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/>", n[n.length] = "<a:font script=\"Thaa\" typeface=\"MV Boli\"/>", n[n.length] = "<a:font script=\"Deva\" typeface=\"Mangal\"/>", n[n.length] = "<a:font script=\"Telu\" typeface=\"Gautami\"/>", n[n.length] = "<a:font script=\"Taml\" typeface=\"Latha\"/>", n[n.length] = "<a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/>", n[n.length] = "<a:font script=\"Orya\" typeface=\"Kalinga\"/>", n[n.length] = "<a:font script=\"Mlym\" typeface=\"Kartika\"/>", n[n.length] = "<a:font script=\"Laoo\" typeface=\"DokChampa\"/>", n[n.length] = "<a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/>", n[n.length] = "<a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/>", n[n.length] = "<a:font script=\"Viet\" typeface=\"Times New Roman\"/>", n[n.length] = "<a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/>", n[n.length] = "<a:font script=\"Geor\" typeface=\"Sylfaen\"/>", n[n.length] = "</a:majorFont>", n[n.length] = "<a:minorFont>", n[n.length] = "<a:latin typeface=\"Calibri\"/>", n[n.length] = "<a:ea typeface=\"\"/>", n[n.length] = "<a:cs typeface=\"\"/>", n[n.length] = "<a:font script=\"Jpan\" typeface=\"ＭＳ Ｐゴシック\"/>", n[n.length] = "<a:font script=\"Hang\" typeface=\"맑은 고딕\"/>", n[n.length] = "<a:font script=\"Hans\" typeface=\"宋体\"/>", n[n.length] = "<a:font script=\"Hant\" typeface=\"新細明體\"/>", n[n.length] = "<a:font script=\"Arab\" typeface=\"Arial\"/>", n[n.length] = "<a:font script=\"Hebr\" typeface=\"Arial\"/>", n[n.length] = "<a:font script=\"Thai\" typeface=\"Tahoma\"/>", n[n.length] = "<a:font script=\"Ethi\" typeface=\"Nyala\"/>", n[n.length] = "<a:font script=\"Beng\" typeface=\"Vrinda\"/>", n[n.length] = "<a:font script=\"Gujr\" typeface=\"Shruti\"/>", n[n.length] = "<a:font script=\"Khmr\" typeface=\"DaunPenh\"/>", n[n.length] = "<a:font script=\"Knda\" typeface=\"Tunga\"/>", n[n.length] = "<a:font script=\"Guru\" typeface=\"Raavi\"/>", n[n.length] = "<a:font script=\"Cans\" typeface=\"Euphemia\"/>", n[n.length] = "<a:font script=\"Cher\" typeface=\"Plantagenet Cherokee\"/>", n[n.length] = "<a:font script=\"Yiii\" typeface=\"Microsoft Yi Baiti\"/>", n[n.length] = "<a:font script=\"Tibt\" typeface=\"Microsoft Himalaya\"/>", n[n.length] = "<a:font script=\"Thaa\" typeface=\"MV Boli\"/>", n[n.length] = "<a:font script=\"Deva\" typeface=\"Mangal\"/>", n[n.length] = "<a:font script=\"Telu\" typeface=\"Gautami\"/>", n[n.length] = "<a:font script=\"Taml\" typeface=\"Latha\"/>", n[n.length] = "<a:font script=\"Syrc\" typeface=\"Estrangelo Edessa\"/>", n[n.length] = "<a:font script=\"Orya\" typeface=\"Kalinga\"/>", n[n.length] = "<a:font script=\"Mlym\" typeface=\"Kartika\"/>", n[n.length] = "<a:font script=\"Laoo\" typeface=\"DokChampa\"/>", n[n.length] = "<a:font script=\"Sinh\" typeface=\"Iskoola Pota\"/>", n[n.length] = "<a:font script=\"Mong\" typeface=\"Mongolian Baiti\"/>", n[n.length] = "<a:font script=\"Viet\" typeface=\"Arial\"/>", n[n.length] = "<a:font script=\"Uigh\" typeface=\"Microsoft Uighur\"/>", n[n.length] = "<a:font script=\"Geor\" typeface=\"Sylfaen\"/>", n[n.length] = "</a:minorFont>", n[n.length] = "</a:fontScheme>", n[n.length] = "<a:fmtScheme name=\"Office\">", n[n.length] = "<a:fillStyleLst>", n[n.length] = "<a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"50000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"35000\"><a:schemeClr val=\"phClr\"><a:tint val=\"37000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:tint val=\"15000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:lin ang=\"16200000\" scaled=\"1\"/>", n[n.length] = "</a:gradFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"100000\"/><a:shade val=\"100000\"/><a:satMod val=\"130000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:tint val=\"50000\"/><a:shade val=\"100000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:lin ang=\"16200000\" scaled=\"0\"/>", n[n.length] = "</a:gradFill>", n[n.length] = "</a:fillStyleLst>", n[n.length] = "<a:lnStyleLst>", n[n.length] = "<a:ln w=\"9525\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"><a:shade val=\"95000\"/><a:satMod val=\"105000\"/></a:schemeClr></a:solidFill><a:prstDash val=\"solid\"/></a:ln>", n[n.length] = "<a:ln w=\"25400\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln>", n[n.length] = "<a:ln w=\"38100\" cap=\"flat\" cmpd=\"sng\" algn=\"ctr\"><a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill><a:prstDash val=\"solid\"/></a:ln>", n[n.length] = "</a:lnStyleLst>", n[n.length] = "<a:effectStyleLst>", n[n.length] = "<a:effectStyle>", n[n.length] = "<a:effectLst>", n[n.length] = "<a:outerShdw blurRad=\"40000\" dist=\"20000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"38000\"/></a:srgbClr></a:outerShdw>", n[n.length] = "</a:effectLst>", n[n.length] = "</a:effectStyle>", n[n.length] = "<a:effectStyle>", n[n.length] = "<a:effectLst>", n[n.length] = "<a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw>", n[n.length] = "</a:effectLst>", n[n.length] = "</a:effectStyle>", n[n.length] = "<a:effectStyle>", n[n.length] = "<a:effectLst>", n[n.length] = "<a:outerShdw blurRad=\"40000\" dist=\"23000\" dir=\"5400000\" rotWithShape=\"0\"><a:srgbClr val=\"000000\"><a:alpha val=\"35000\"/></a:srgbClr></a:outerShdw>", n[n.length] = "</a:effectLst>", n[n.length] = "<a:scene3d><a:camera prst=\"orthographicFront\"><a:rot lat=\"0\" lon=\"0\" rev=\"0\"/></a:camera><a:lightRig rig=\"threePt\" dir=\"t\"><a:rot lat=\"0\" lon=\"0\" rev=\"1200000\"/></a:lightRig></a:scene3d>", n[n.length] = "<a:sp3d><a:bevelT w=\"63500\" h=\"25400\"/></a:sp3d>", n[n.length] = "</a:effectStyle>", n[n.length] = "</a:effectStyleLst>", n[n.length] = "<a:bgFillStyleLst>", n[n.length] = "<a:solidFill><a:schemeClr val=\"phClr\"/></a:solidFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"40000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"40000\"><a:schemeClr val=\"phClr\"><a:tint val=\"45000\"/><a:shade val=\"99000\"/><a:satMod val=\"350000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"20000\"/><a:satMod val=\"255000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"-80000\" r=\"50000\" b=\"180000\"/></a:path>", n[n.length] = "</a:gradFill>", n[n.length] = "<a:gradFill rotWithShape=\"1\">", n[n.length] = "<a:gsLst>", n[n.length] = "<a:gs pos=\"0\"><a:schemeClr val=\"phClr\"><a:tint val=\"80000\"/><a:satMod val=\"300000\"/></a:schemeClr></a:gs>", n[n.length] = "<a:gs pos=\"100000\"><a:schemeClr val=\"phClr\"><a:shade val=\"30000\"/><a:satMod val=\"200000\"/></a:schemeClr></a:gs>", n[n.length] = "</a:gsLst>", n[n.length] = "<a:path path=\"circle\"><a:fillToRect l=\"50000\" t=\"50000\" r=\"50000\" b=\"50000\"/></a:path>", n[n.length] = "</a:gradFill>", n[n.length] = "</a:bgFillStyleLst>", n[n.length] = "</a:fmtScheme>", n[n.length] = "</a:themeElements>", n[n.length] = "<a:objectDefaults>", n[n.length] = "<a:spDef>", n[n.length] = "<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx=\"1\"><a:schemeClr val=\"accent1\"/></a:lnRef><a:fillRef idx=\"3\"><a:schemeClr val=\"accent1\"/></a:fillRef><a:effectRef idx=\"2\"><a:schemeClr val=\"accent1\"/></a:effectRef><a:fontRef idx=\"minor\"><a:schemeClr val=\"lt1\"/></a:fontRef></a:style>", n[n.length] = "</a:spDef>", n[n.length] = "<a:lnDef>", n[n.length] = "<a:spPr/><a:bodyPr/><a:lstStyle/><a:style><a:lnRef idx=\"2\"><a:schemeClr val=\"accent1\"/></a:lnRef><a:fillRef idx=\"0\"><a:schemeClr val=\"accent1\"/></a:fillRef><a:effectRef idx=\"1\"><a:schemeClr val=\"accent1\"/></a:effectRef><a:fontRef idx=\"minor\"><a:schemeClr val=\"tx1\"/></a:fontRef></a:style>", n[n.length] = "</a:lnDef>", n[n.length] = "</a:objectDefaults>", n[n.length] = "<a:extraClrSchemeLst/>", n[n.length] = "</a:theme>", n.join("");
	}());
	var n, r = {};
	if (!(n = nl(e, "a:themeElements"))) throw Error("themeElements not found in theme");
	return function(e, t, n) {
		t.themeElements = {};
		var r;
		if (!(r = nl(e, "a:clrScheme"))) throw Error("clrScheme not found in themeElements");
		if (function(e, t, n) {
			t.themeElements.clrScheme = [];
			var r = {};
			(e[0].match(nu) || []).forEach(function(e) {
				var i = K(e);
				switch (i[0]) {
					case "<a:clrScheme":
					case "</a:clrScheme>": break;
					case "<a:srgbClr":
						r.rgb = i.val;
						break;
					case "</a:srgbClr>": break;
					case "<a:sysClr":
						r.rgb = i.lastClr;
						break;
					case "</a:sysClr>": break;
					case "</a:dk1>":
					case "</a:lt1>":
					case "<a:dk1>":
					case "<a:lt1>":
					case "<a:dk2>":
					case "</a:dk2>":
					case "<a:lt2>":
					case "</a:lt2>":
					case "<a:accent1>":
					case "</a:accent1>":
					case "<a:accent2>":
					case "</a:accent2>":
					case "<a:accent3>":
					case "</a:accent3>":
					case "<a:accent4>":
					case "</a:accent4>":
					case "<a:accent5>":
					case "</a:accent5>":
					case "<a:accent6>":
					case "</a:accent6>":
					case "<a:hlink>":
					case "</a:hlink>":
					case "<a:folHlink>":
					case "</a:folHlink>":
						i[0].charAt(1) === "/" ? (t.themeElements.clrScheme[u2.indexOf(i[0])] = r, r = {}) : r.name = i[0].slice(3, i[0].length - 1);
						break;
					default: if (n && n.WTF) throw Error("Unrecognized " + i[0] + " in clrScheme");
				}
			});
		}(r, t, n), !(r = nl(e, "a:fontScheme"))) throw Error("fontScheme not found in themeElements");
		if (!(r = nl(e, "a:fmtScheme"))) throw Error("fmtScheme not found in themeElements");
	}(n[0], r, t), r.raw = e, r;
}
function f2(e) {
	return e.read_shift(4);
}
function p2(e) {
	var t = {};
	switch (t.xclrType = e.read_shift(2), t.nTintShade = e.read_shift(2), t.xclrType) {
		case 0:
			e.l += 4;
			break;
		case 1:
			t.xclrValue = m2(e, 4);
			break;
		case 2:
			t.xclrValue = u1(e, 4);
			break;
		case 3:
			t.xclrValue = f2(e, 4);
			break;
		case 4: e.l += 4;
	}
	return e.l += 8, t;
}
function m2(e, t) {
	return fp(e, t);
}
function h2(e, t) {
	return fp(e, t);
}
function g2(e) {
	var t = e.read_shift(2), n = e.read_shift(2) - 4, r = [t];
	switch (t) {
		case 4:
		case 5:
		case 7:
		case 8:
		case 9:
		case 10:
		case 11:
		case 13:
			r[1] = p2(e, n);
			break;
		case 6:
			r[1] = h2(e, n);
			break;
		case 14:
		case 15:
			r[1] = e.read_shift(n === 1 ? 1 : 2);
			break;
		default: throw Error("Unrecognized ExtProp type: " + t + " " + n);
	}
	return r;
}
function _2(e, t) {
	t.forEach(function(e) {
		e[0];
	});
}
function e4(e, t) {
	if (!e) return "??";
	var n = (e.match(/<c:chart [^<>]*r:id="([^<>"]*)"/) || ["", ""])[1];
	return t["!id"][n].Target;
}
function t4(e, t, n, r) {
	var i = e["!data"] != null, a;
	t.forEach(function(t) {
		var o = om(t.ref);
		if (!(o.r < 0 || o.c < 0)) {
			if (i ? (e["!data"][o.r] || (e["!data"][o.r] = []), a = e["!data"][o.r][o.c]) : a = e[t.ref], !a) {
				a = { t: "z" }, i ? e["!data"][o.r][o.c] = a : e[t.ref] = a;
				var s = cm(e["!ref"] || "BDWGO1000001:A1");
				s.s.r > o.r && (s.s.r = o.r), s.e.r < o.r && (s.e.r = o.r), s.s.c > o.c && (s.s.c = o.c), s.e.c < o.c && (s.e.c = o.c), e["!ref"] = X(s);
			}
			a.c || (a.c = []);
			var c = {
				a: t.author,
				t: t.t,
				r: t.r,
				T: n
			};
			t.h && (c.h = t.h);
			for (var l = a.c.length - 1; l >= 0; --l) {
				if (!n && a.c[l].T) return;
				n && !a.c[l].T && a.c.splice(l, 1);
			}
			if (n && r) {
				for (l = 0; l < r.length; ++l) if (c.a == r[l].id) {
					c.a = r[l].name || c.a;
					break;
				}
			}
			a.c.push(c);
		}
	});
}
function n4(e, t) {
	var n = [], r = !1, i = {}, a = 0;
	return e.replace(nu, function(o, s) {
		var c = K(o);
		switch (ou(c[0])) {
			case "<?xml":
			case "<ThreadedComments":
			case "</ThreadedComments>": break;
			case "<threadedComment":
				i = {
					author: c.personId,
					guid: c.id,
					ref: c.ref,
					T: 1
				};
				break;
			case "</threadedComment>":
				i.t != null && n.push(i);
				break;
			case "<text>":
			case "<text":
				a = s + o.length;
				break;
			case "</text>":
				i.t = e.slice(a, s).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
				break;
			case "<mentions":
			case "<mentions>":
				r = !0;
				break;
			case "</mentions>":
				r = !1;
				break;
			case "<extLst":
			case "<extLst>":
			case "</extLst>":
			case "<extLst/>": break;
			case "<ext":
				r = !0;
				break;
			case "</ext>":
				r = !1;
				break;
			default: if (!r && t.WTF) throw Error("unrecognized " + c[0] + " in threaded comments");
		}
		return o;
	}), n;
}
var r4 = "application/vnd.ms-office.vbaProject", i4 = /*#__PURE__*/ (function() {
	var e = /(^|[^A-Za-z_])R(\[?-?\d+\]|[1-9]\d*|)C(\[?-?\d+\]|[1-9]\d*|)(?![A-Za-z0-9_])/g, t = {
		r: 0,
		c: 0
	};
	function n(e, n, r, i) {
		var a = !1, o = !1;
		r.length == 0 ? o = !0 : r.charAt(0) == "[" && (o = !0, r = r.slice(1, -1)), i.length == 0 ? a = !0 : i.charAt(0) == "[" && (a = !0, i = i.slice(1, -1));
		var s = r.length > 0 ? parseInt(r, 10) | 0 : 0, c = i.length > 0 ? parseInt(i, 10) | 0 : 0;
		return a ? c += t.c : --c, o ? s += t.r : --s, n + (a ? "" : "$") + J(c) + (o ? "" : "$") + rm(s);
	}
	return function(r, i) {
		return t = i, r.replace(e, n);
	};
})(), a4 = /(^|[^._A-Z0-9])(\$?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])(\$?)(\d{1,7})(?![_.\(A-Za-z0-9])/g;
try {
	a4 = /(^|[^._A-Z0-9])([$]?)([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])([$]?)(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})(?![_.\(A-Za-z0-9])/g;
} catch {}
var o4 = function(e, t) {
	return e.replace(a4, function(e, n, r, i, a, o) {
		var s = im(i) - (r ? 0 : t.c), c = nm(o) - (a ? 0 : t.r), l = a == "$" ? c + 1 : c == 0 ? "" : "[" + c + "]", u = r == "$" ? s + 1 : s == 0 ? "" : "[" + s + "]";
		return n + "R" + l + "C" + u;
	});
};
function s4(e, t) {
	return e.replace(a4, function(e, n, r, i, a, o) {
		return n + (r == "$" ? r + i : J(im(i) + t.c)) + (a == "$" ? a + o : rm(nm(o) + t.r));
	});
}
function c4(e, t, n) {
	var r = sm(t).s, i = om(n);
	return s4(e, {
		r: i.r - r.r,
		c: i.c - r.c
	});
}
function l4(e) {
	return e.replace(/_xlfn\./g, "");
}
function u4(e) {
	e.l += 1;
}
function d4(e, t) {
	var n = e.read_shift(t == 1 ? 1 : 2);
	return [
		n & 16383,
		n >> 14 & 1,
		n >> 15 & 1
	];
}
function f4(e, t, n) {
	var r = 2;
	if (n) {
		if (n.biff >= 2 && n.biff <= 5) return p4(e, t, n);
		n.biff == 12 && (r = 4);
	}
	var i = e.read_shift(r), a = e.read_shift(r), o = d4(e, 2), s = d4(e, 2);
	return {
		s: {
			r: i,
			c: o[0],
			cRel: o[1],
			rRel: o[2]
		},
		e: {
			r: a,
			c: s[0],
			cRel: s[1],
			rRel: s[2]
		}
	};
}
function p4(e) {
	var t = d4(e, 2), n = d4(e, 2), r = e.read_shift(1), i = e.read_shift(1);
	return {
		s: {
			r: t[0],
			c: r,
			cRel: t[1],
			rRel: t[2]
		},
		e: {
			r: n[0],
			c: i,
			cRel: n[1],
			rRel: n[2]
		}
	};
}
function m4(e, t, n) {
	if (n && n.biff >= 2 && n.biff <= 5) return function(e) {
		var t = d4(e, 2), n = e.read_shift(1);
		return {
			r: t[0],
			c: n,
			cRel: t[1],
			rRel: t[2]
		};
	}(e, t, n);
	var r = e.read_shift(n && n.biff == 12 ? 4 : 2), i = d4(e, 2);
	return {
		r,
		c: i[0],
		cRel: i[1],
		rRel: i[2]
	};
}
function h4(e) {
	var t = e[e.l + 1] & 1;
	return e.l += 4, [t, 1];
}
function g4(e) {
	return [e.read_shift(1), e.read_shift(1)];
}
function _4(e, t) {
	var n = [e.read_shift(1)];
	if (t == 12) switch (n[0]) {
		case 2:
			n[0] = 4;
			break;
		case 4:
			n[0] = 16;
			break;
		case 0:
			n[0] = 1;
			break;
		case 1: n[0] = 2;
	}
	switch (n[0]) {
		case 4:
			n[1] = h_(e, 1) ? "TRUE" : "FALSE", t != 12 && (e.l += 7);
			break;
		case 37:
		case 16:
			n[1] = ng[e[e.l]], e.l += t == 12 ? 4 : 8;
			break;
		case 0:
			e.l += 8;
			break;
		case 1:
			n[1] = ch(e, 8);
			break;
		case 2:
			n[1] = a1(e, 0, { biff: t > 0 && t < 8 ? 2 : t });
			break;
		default: throw Error("Bad SerAr: " + n[0]);
	}
	return n;
}
function e3(e, t, n) {
	for (var r = e.read_shift(n.biff == 12 ? 4 : 2), i = [], a = 0; a != r; ++a) i.push((n.biff == 12 ? sh : g1)(e, 8));
	return i;
}
function t3(e, t, n) {
	var r = 0, i = 0;
	n.biff == 12 ? (r = e.read_shift(4), i = e.read_shift(4)) : (i = 1 + e.read_shift(1), r = 1 + e.read_shift(2)), n.biff >= 2 && n.biff < 8 && (--r, --i == 0 && (i = 256));
	for (var a = 0, o = []; a != r && (o[a] = []); ++a) for (var s = 0; s != i; ++s) o[a][s] = _4(e, n.biff);
	return o;
}
function n3(e, t, n) {
	return e.l += 2, [function(e) {
		var t = e.read_shift(2), n = e.read_shift(2);
		return {
			r: t,
			c: n & 255,
			fQuoted: !!(n & 16384),
			cRel: n >> 15,
			rRel: n >> 15
		};
	}(e, 4, n)];
}
function r3(e) {
	return e.l += 6, [];
}
function i3(e) {
	return e.l += 2, [g_(e), e.read_shift(2) & 1];
}
var a3 = [
	"Data",
	"All",
	"Headers",
	"??",
	"?Data2",
	"??",
	"?DataHeaders",
	"??",
	"Totals",
	"??",
	"??",
	"??",
	"?DataTotals",
	"??",
	"??",
	"??",
	"?Current"
], o3 = {
	1: {
		n: "PtgExp",
		f: function(e, t, n) {
			return e.l++, n && n.biff == 12 ? [e.read_shift(4, "i"), 0] : [e.read_shift(2), e.read_shift(n && n.biff == 2 ? 1 : 2)];
		}
	},
	2: {
		n: "PtgTbl",
		f: fp
	},
	3: {
		n: "PtgAdd",
		f: u4
	},
	4: {
		n: "PtgSub",
		f: u4
	},
	5: {
		n: "PtgMul",
		f: u4
	},
	6: {
		n: "PtgDiv",
		f: u4
	},
	7: {
		n: "PtgPower",
		f: u4
	},
	8: {
		n: "PtgConcat",
		f: u4
	},
	9: {
		n: "PtgLt",
		f: u4
	},
	10: {
		n: "PtgLe",
		f: u4
	},
	11: {
		n: "PtgEq",
		f: u4
	},
	12: {
		n: "PtgGe",
		f: u4
	},
	13: {
		n: "PtgGt",
		f: u4
	},
	14: {
		n: "PtgNe",
		f: u4
	},
	15: {
		n: "PtgIsect",
		f: u4
	},
	16: {
		n: "PtgUnion",
		f: u4
	},
	17: {
		n: "PtgRange",
		f: u4
	},
	18: {
		n: "PtgUplus",
		f: u4
	},
	19: {
		n: "PtgUminus",
		f: u4
	},
	20: {
		n: "PtgPercent",
		f: u4
	},
	21: {
		n: "PtgParen",
		f: u4
	},
	22: {
		n: "PtgMissArg",
		f: u4
	},
	23: {
		n: "PtgStr",
		f: function(e, t, n) {
			return e.l++, t1(e, t - 1, n);
		}
	},
	26: {
		n: "PtgSheet",
		f: function(e, t, n) {
			return e.l += 5, e.l += 2, e.l += n.biff == 2 ? 1 : 4, ["PTGSHEET"];
		}
	},
	27: {
		n: "PtgEndSheet",
		f: function(e, t, n) {
			return e.l += n.biff == 2 ? 4 : 5, ["PTGENDSHEET"];
		}
	},
	28: {
		n: "PtgErr",
		f: function(e) {
			return e.l++, ng[e.read_shift(1)];
		}
	},
	29: {
		n: "PtgBool",
		f: function(e) {
			return e.l++, e.read_shift(1) !== 0;
		}
	},
	30: {
		n: "PtgInt",
		f: function(e) {
			return e.l++, e.read_shift(2);
		}
	},
	31: {
		n: "PtgNum",
		f: function(e) {
			return e.l++, ch(e, 8);
		}
	},
	32: {
		n: "PtgArray",
		f: function(e, t, n) {
			var r = (e[e.l++] & 96) >> 5;
			return e.l += n.biff == 2 ? 6 : n.biff == 12 ? 14 : 7, [r];
		}
	},
	33: {
		n: "PtgFunc",
		f: function(e, t, n) {
			var r = (e[e.l] & 96) >> 5;
			e.l += 1;
			var i = e.read_shift(n && n.biff <= 3 ? 1 : 2);
			return [
				c6[i],
				s6[i],
				r
			];
		}
	},
	34: {
		n: "PtgFuncVar",
		f: function(e, t, n) {
			var r = e[e.l++], i = e.read_shift(1), a = n && n.biff <= 3 ? [r == 88 ? -1 : 0, e.read_shift(1)] : [e[e.l + 1] >> 7, e.read_shift(2) & 32767];
			return [i, (a[0] === 0 ? s6 : o6)[a[1]]];
		}
	},
	35: {
		n: "PtgName",
		f: function(e, t, n) {
			var r = e.read_shift(1) >>> 5 & 3, i = !n || n.biff >= 8 ? 4 : 2, a = e.read_shift(i);
			switch (n.biff) {
				case 2:
					e.l += 5;
					break;
				case 3:
				case 4:
					e.l += 8;
					break;
				case 5: e.l += 12;
			}
			return [
				r,
				0,
				a
			];
		}
	},
	36: {
		n: "PtgRef",
		f: function(e, t, n) {
			var r = (e[e.l] & 96) >> 5;
			return e.l += 1, [r, m4(e, 0, n)];
		}
	},
	37: {
		n: "PtgArea",
		f: function(e, t, n) {
			return [(e[e.l++] & 96) >> 5, f4(e, n.biff >= 2 && n.biff <= 5 ? 6 : 8, n)];
		}
	},
	38: {
		n: "PtgMemArea",
		f: function(e, t, n) {
			var r = e.read_shift(1) >>> 5 & 3;
			return e.l += n && n.biff == 2 ? 3 : 4, [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
		}
	},
	39: {
		n: "PtgMemErr",
		f: fp
	},
	40: {
		n: "PtgMemNoMem",
		f: fp
	},
	41: {
		n: "PtgMemFunc",
		f: function(e, t, n) {
			return [e.read_shift(1) >>> 5 & 3, e.read_shift(n && n.biff == 2 ? 1 : 2)];
		}
	},
	42: {
		n: "PtgRefErr",
		f: function(e, t, n) {
			var r = e.read_shift(1) >>> 5 & 3;
			return e.l += 4, n.biff < 8 && e.l--, n.biff == 12 && (e.l += 2), [r];
		}
	},
	43: {
		n: "PtgAreaErr",
		f: function(e, t, n) {
			var r = (e[e.l++] & 96) >> 5;
			return e.l += n && n.biff > 8 ? 12 : n.biff < 8 ? 6 : 8, [r];
		}
	},
	44: {
		n: "PtgRefN",
		f: function(e, t, n) {
			var r = (e[e.l] & 96) >> 5;
			return e.l += 1, [r, function(e, t, n) {
				var r = n && n.biff ? n.biff : 8;
				if (r >= 2 && r <= 5) return function(e) {
					var t = e.read_shift(2), n = e.read_shift(1), r = (t & 32768) >> 15, i = (t & 16384) >> 14;
					return t &= 16383, r == 1 && t >= 8192 && (t -= 16384), i == 1 && n >= 128 && (n -= 256), {
						r: t,
						c: n,
						cRel: i,
						rRel: r
					};
				}(e, t, n);
				var i = e.read_shift(r >= 12 ? 4 : 2), a = e.read_shift(2), o = (a & 16384) >> 14, s = (a & 32768) >> 15;
				if (a &= 16383, s == 1) for (; i > 524287;) i -= 1048576;
				if (o == 1) for (; a > 8191;) a -= 16384;
				return {
					r: i,
					c: a,
					cRel: o,
					rRel: s
				};
			}(e, 0, n)];
		}
	},
	45: {
		n: "PtgAreaN",
		f: function(e, t, n) {
			return [(e[e.l++] & 96) >> 5, function(e, t, n) {
				if (n.biff < 8) return p4(e, t, n);
				var r = e.read_shift(n.biff == 12 ? 4 : 2), i = e.read_shift(n.biff == 12 ? 4 : 2), a = d4(e, 2), o = d4(e, 2);
				return {
					s: {
						r,
						c: a[0],
						cRel: a[1],
						rRel: a[2]
					},
					e: {
						r: i,
						c: o[0],
						cRel: o[1],
						rRel: o[2]
					}
				};
			}(e, t - 1, n)];
		}
	},
	46: {
		n: "PtgMemAreaN",
		f: function(e) {
			return [e.read_shift(1) >>> 5 & 3, e.read_shift(2)];
		}
	},
	47: {
		n: "PtgMemNoMemN",
		f: function(e) {
			return [e.read_shift(1) >>> 5 & 3, e.read_shift(2)];
		}
	},
	57: {
		n: "PtgNameX",
		f: function(e, t, n) {
			return n.biff == 5 ? function(e) {
				var t = e.read_shift(1) >>> 5 & 3, n = e.read_shift(2, "i");
				e.l += 8;
				var r = e.read_shift(2);
				return e.l += 12, [
					t,
					n,
					r
				];
			}(e, t, n) : [
				e.read_shift(1) >>> 5 & 3,
				e.read_shift(2),
				e.read_shift(4)
			];
		}
	},
	58: {
		n: "PtgRef3d",
		f: function(e, t, n) {
			var r = (e[e.l] & 96) >> 5;
			e.l += 1;
			var i = e.read_shift(2);
			return n && n.biff == 5 && (e.l += 12), [
				r,
				i,
				m4(e, 0, n)
			];
		}
	},
	59: {
		n: "PtgArea3d",
		f: function(e, t, n) {
			var r = (e[e.l++] & 96) >> 5, i = e.read_shift(2, "i"), a = 8;
			if (n) switch (n.biff) {
				case 5:
					e.l += 12, a = 6;
					break;
				case 12: a = 12;
			}
			return [
				r,
				i,
				f4(e, a, n)
			];
		}
	},
	60: {
		n: "PtgRefErr3d",
		f: function(e, t, n) {
			var r = (e[e.l++] & 96) >> 5, i = e.read_shift(2), a = 4;
			if (n) switch (n.biff) {
				case 5:
					a = 15;
					break;
				case 12: a = 6;
			}
			return e.l += a, [r, i];
		}
	},
	61: {
		n: "PtgAreaErr3d",
		f: function(e, t, n) {
			var r = (e[e.l++] & 96) >> 5, i = e.read_shift(2), a = 8;
			if (n) switch (n.biff) {
				case 5:
					e.l += 12, a = 6;
					break;
				case 12: a = 12;
			}
			return e.l += a, [r, i];
		}
	},
	255: {}
}, s3 = {
	64: 32,
	96: 32,
	65: 33,
	97: 33,
	66: 34,
	98: 34,
	67: 35,
	99: 35,
	68: 36,
	100: 36,
	69: 37,
	101: 37,
	70: 38,
	102: 38,
	71: 39,
	103: 39,
	72: 40,
	104: 40,
	73: 41,
	105: 41,
	74: 42,
	106: 42,
	75: 43,
	107: 43,
	76: 44,
	108: 44,
	77: 45,
	109: 45,
	78: 46,
	110: 46,
	79: 47,
	111: 47,
	88: 34,
	120: 34,
	89: 57,
	121: 57,
	90: 58,
	122: 58,
	91: 59,
	123: 59,
	92: 60,
	124: 60,
	93: 61,
	125: 61
}, c3 = {
	1: {
		n: "PtgElfLel",
		f: i3
	},
	2: {
		n: "PtgElfRw",
		f: n3
	},
	3: {
		n: "PtgElfCol",
		f: n3
	},
	6: {
		n: "PtgElfRwV",
		f: n3
	},
	7: {
		n: "PtgElfColV",
		f: n3
	},
	10: {
		n: "PtgElfRadical",
		f: n3
	},
	11: {
		n: "PtgElfRadicalS",
		f: r3
	},
	13: {
		n: "PtgElfColS",
		f: r3
	},
	15: {
		n: "PtgElfColSV",
		f: r3
	},
	16: {
		n: "PtgElfRadicalLel",
		f: i3
	},
	25: {
		n: "PtgList",
		f: function(e) {
			e.l += 2;
			var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(4), i = e.read_shift(2), a = e.read_shift(2), o = a3[n >> 2 & 31];
			return {
				ixti: t,
				coltype: n & 3,
				rt: o,
				idx: r,
				c: i,
				C: a
			};
		}
	},
	29: {
		n: "PtgSxName",
		f: function(e) {
			return e.l += 2, [e.read_shift(4)];
		}
	},
	255: {}
}, l3 = {
	0: {
		n: "PtgAttrNoop",
		f: function(e) {
			return e.l += 4, [0, 0];
		}
	},
	1: {
		n: "PtgAttrSemi",
		f: function(e, t, n) {
			var r = e[e.l + 1] & 255 ? 1 : 0;
			return e.l += n && n.biff == 2 ? 3 : 4, [r];
		}
	},
	2: {
		n: "PtgAttrIf",
		f: function(e, t, n) {
			var r = e[e.l + 1] & 255 ? 1 : 0;
			return e.l += 2, [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
		}
	},
	4: {
		n: "PtgAttrChoose",
		f: function(e, t, n) {
			e.l += 2;
			for (var r = e.read_shift(n && n.biff == 2 ? 1 : 2), i = [], a = 0; a <= r; ++a) i.push(e.read_shift(n && n.biff == 2 ? 1 : 2));
			return i;
		}
	},
	8: {
		n: "PtgAttrGoto",
		f: function(e, t, n) {
			var r = e[e.l + 1] & 255 ? 1 : 0;
			return e.l += 2, [r, e.read_shift(n && n.biff == 2 ? 1 : 2)];
		}
	},
	16: {
		n: "PtgAttrSum",
		f: function(e, t, n) {
			e.l += n && n.biff == 2 ? 3 : 4;
		}
	},
	32: {
		n: "PtgAttrBaxcel",
		f: h4
	},
	33: {
		n: "PtgAttrBaxcel",
		f: h4
	},
	64: {
		n: "PtgAttrSpace",
		f: function(e) {
			return e.read_shift(2), g4(e, 2);
		}
	},
	65: {
		n: "PtgAttrSpaceSemi",
		f: function(e) {
			return e.read_shift(2), g4(e, 2);
		}
	},
	128: {
		n: "PtgAttrIfError",
		f: function(e) {
			var t = e[e.l + 1] & 255 ? 1 : 0;
			return e.l += 2, [t, e.read_shift(2)];
		}
	},
	255: {}
};
function u3(e, t, n, r) {
	if (r.biff < 8) return fp(e, t);
	for (var i = e.l + t, a = [], o = 0; o !== n.length; ++o) switch (n[o][0]) {
		case "PtgArray":
			n[o][1] = t3(e, 0, r), a.push(n[o][1]);
			break;
		case "PtgMemArea":
			n[o][2] = e3(e, n[o][1], r), a.push(n[o][2]);
			break;
		case "PtgExp":
			r && r.biff == 12 && (n[o][1][1] = e.read_shift(4), a.push(n[o][1]));
			break;
		case "PtgList":
		case "PtgElfRadicalS":
		case "PtgElfColS":
		case "PtgElfColSV": throw "Unsupported " + n[o][0];
	}
	return (t = i - e.l) !== 0 && a.push(fp(e, t)), a;
}
function d3(e, t, n) {
	for (var r = e.l + t, i, a, o = []; r != e.l;) t = r - e.l, a = e[e.l], i = o3[a] || o3[s3[a]], (a === 24 || a === 25) && (i = (a === 24 ? c3 : l3)[e[e.l + 1]]), !i || !i.f ? fp(e, t) : o.push([i.n, i.f(e, t, n)]);
	return o;
}
function f3(e) {
	for (var t = [], n = 0; n < e.length; ++n) {
		for (var r = e[n], i = [], a = 0; a < r.length; ++a) {
			var o = r[a];
			o ? o[0] === 2 ? i.push("\"" + o[1].replace(/"/g, "\"\"") + "\"") : i.push(o[1]) : i.push("");
		}
		t.push(i.join(","));
	}
	return t.join(";");
}
var p3 = {
	PtgAdd: "+",
	PtgConcat: "&",
	PtgDiv: "/",
	PtgEq: "=",
	PtgGe: ">=",
	PtgGt: ">",
	PtgLe: "<=",
	PtgLt: "<",
	PtgMul: "*",
	PtgNe: "<>",
	PtgPower: "^",
	PtgSub: "-"
};
function m3(e, t) {
	var n = e.lastIndexOf("!"), r = t.lastIndexOf("!");
	return n == -1 && r == -1 ? e + ":" + t : n > 0 && r > 0 && e.slice(0, n).toLowerCase() == t.slice(0, r).toLowerCase() ? e + ":" + t.slice(r + 1) : (console.error("Cannot hydrate range", e, t), e + ":" + t);
}
function h3(e, t, n) {
	if (!e) return "SH33TJSERR0";
	if (n.biff > 8 && (!e.XTI || !e.XTI[t])) return e.SheetNames[t];
	if (!e.XTI) return "SH33TJSERR6";
	var r = e.XTI[t];
	if (n.biff < 8) return t > 1e4 && (t -= 65536), t < 0 && (t = -t), t == 0 ? "" : e.XTI[t - 1];
	if (!r) return "SH33TJSERR1";
	var i = "";
	if (n.biff > 8) switch (e[r[0]][0]) {
		case 357: return i = r[1] == -1 ? "#REF" : e.SheetNames[r[1]], r[1] == r[2] ? i : i + ":" + e.SheetNames[r[2]];
		case 358: return n.SID == null ? "SH33TJSSAME" + e[r[0]][0] : e.SheetNames[n.SID];
		default: return "SH33TJSSRC" + e[r[0]][0];
	}
	switch (e[r[0]][0][0]) {
		case 1025: return i = r[1] == -1 ? "#REF" : e.SheetNames[r[1]] || "SH33TJSERR3", r[1] == r[2] ? i : i + ":" + e.SheetNames[r[2]];
		case 14849: return e[r[0]].slice(1).map(function(e) {
			return e.Name;
		}).join(";;");
		default: return e[r[0]][0][3] ? (i = r[1] == -1 ? "#REF" : e[r[0]][0][3][r[1]] || "SH33TJSERR4", r[1] == r[2] ? i : i + ":" + e[r[0]][0][3][r[2]]) : "SH33TJSERR2";
	}
}
function g3(e, t, n) {
	var r = h3(e, t, n);
	return r == "#REF" ? r : function(e, t) {
		if (!e && !(t && t.biff <= 5 && t.biff >= 2)) throw Error("empty sheet name");
		return /[^\w\u4E00-\u9FFF\u3040-\u30FF]/.test(e) ? "'" + e.replace(/'/g, "''") + "'" : e;
	}(r, n);
}
function _3(e, t, n, r, i) {
	var a = i && i.biff || 8, o = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c: 0,
			r: 0
		}
	}, s = [], c, l, u, d = 0, f = 0, p, m = "";
	if (!e[0] || !e[0][0]) return "";
	for (var h = -1, g = "", _ = 0, v = e[0].length; _ < v; ++_) {
		var y = e[0][_];
		switch (y[0]) {
			case "PtgUminus":
				s.push("-" + s.pop());
				break;
			case "PtgUplus":
				s.push("+" + s.pop());
				break;
			case "PtgPercent":
				s.push(s.pop() + "%");
				break;
			case "PtgAdd":
			case "PtgConcat":
			case "PtgDiv":
			case "PtgEq":
			case "PtgGe":
			case "PtgGt":
			case "PtgLe":
			case "PtgLt":
			case "PtgMul":
			case "PtgNe":
			case "PtgPower":
			case "PtgSub":
				if (c = s.pop(), l = s.pop(), h >= 0) {
					switch (e[0][h][1][0]) {
						case 0:
							g = G(" ", e[0][h][1][1]);
							break;
						case 1:
							g = G("\r", e[0][h][1][1]);
							break;
						default: if (g = "", i.WTF) throw Error("Unexpected PtgAttrSpaceType " + e[0][h][1][0]);
					}
					l += g, h = -1;
				}
				s.push(l + p3[y[0]] + c);
				break;
			case "PtgIsect":
				c = s.pop(), l = s.pop(), s.push(l + " " + c);
				break;
			case "PtgUnion":
				c = s.pop(), l = s.pop(), s.push(l + "," + c);
				break;
			case "PtgRange":
				c = s.pop(), l = s.pop(), s.push(m3(l, c));
				break;
			case "PtgAttrChoose":
			case "PtgAttrGoto":
			case "PtgAttrIf":
			case "PtgAttrIfError": break;
			case "PtgRef":
				u = gp(y[1][1], o, i), s.push(em(u, a));
				break;
			case "PtgRefN":
				u = n ? gp(y[1][1], n, i) : y[1][1], s.push(em(u, a));
				break;
			case "PtgRef3d":
				d = y[1][1], u = gp(y[1][2], o, i), m = g3(r, d, i), s.push(m + "!" + em(u, a));
				break;
			case "PtgFunc":
			case "PtgFuncVar":
				var b = y[1][0], x = y[1][1];
				b ||= 0, b &= 127;
				var S = b == 0 ? [] : s.slice(-b);
				s.length -= b, x === "User" && (x = S.shift()), s.push(x + "(" + S.join(",") + ")");
				break;
			case "PtgBool":
				s.push(y[1] ? "TRUE" : "FALSE");
				break;
			case "PtgInt":
				s.push(y[1]);
				break;
			case "PtgNum":
				s.push(String(y[1]));
				break;
			case "PtgStr":
				s.push("\"" + y[1].replace(/"/g, "\"\"") + "\"");
				break;
			case "PtgErr":
				s.push(y[1]);
				break;
			case "PtgAreaN":
				p = _p(y[1][1], n ? { s: n } : o, i), s.push(tm(p, i));
				break;
			case "PtgArea":
				p = _p(y[1][1], o, i), s.push(tm(p, i));
				break;
			case "PtgArea3d":
				d = y[1][1], p = y[1][2], m = g3(r, d, i), s.push(m + "!" + tm(p, i));
				break;
			case "PtgAttrSum":
				s.push("SUM(" + s.pop() + ")");
				break;
			case "PtgAttrBaxcel":
			case "PtgAttrSemi": break;
			case "PtgName":
				f = y[1][2];
				var C = (r.names || [])[f - 1] || (r[0] || [])[f], w = C ? C.Name : "SH33TJSNAME" + String(f);
				w && w.slice(0, 6) == "_xlfn." && !i.xlfn && (w = w.slice(6)), s.push(w);
				break;
			case "PtgNameX":
				var T = y[1][1];
				f = y[1][2];
				var E;
				if (i.biff <= 5) T < 0 && (T = -T), r[T] && (E = r[T][f]);
				else {
					var D = "";
					if (((r[T] || [])[0] || [])[0] == 14849 || (((r[T] || [])[0] || [])[0] == 1025 ? r[T][f] && r[T][f].itab > 0 && (D = r.SheetNames[r[T][f].itab - 1] + "!") : D = r.SheetNames[f - 1] + "!"), r[T] && r[T][f]) D += r[T][f].Name;
					else if (r[0] && r[0][f]) D += r[0][f].Name;
					else {
						var O = (h3(r, T, i) || "").split(";;");
						O[f - 1] ? D = O[f - 1] : D += "SH33TJSERRX";
					}
					s.push(D);
					break;
				}
				E ||= { Name: "SH33TJSERRY" }, s.push(E.Name);
				break;
			case "PtgParen":
				var k = "(", A = ")";
				if (h >= 0) {
					switch (g = "", e[0][h][1][0]) {
						case 2:
							k = G(" ", e[0][h][1][1]) + k;
							break;
						case 3:
							k = G("\r", e[0][h][1][1]) + k;
							break;
						case 4:
							A = G(" ", e[0][h][1][1]) + A;
							break;
						case 5:
							A = G("\r", e[0][h][1][1]) + A;
							break;
						default: if (i.WTF) throw Error("Unexpected PtgAttrSpaceType " + e[0][h][1][0]);
					}
					h = -1;
				}
				s.push(k + s.pop() + A);
				break;
			case "PtgRefErr":
			case "PtgRefErr3d":
				s.push("#REF!");
				break;
			case "PtgExp":
				u = {
					c: y[1][1],
					r: y[1][0]
				};
				var j = {
					c: n.c,
					r: n.r
				};
				if (r.sharedf[Y(u)]) {
					var M = r.sharedf[Y(u)];
					s.push(_3(M, o, j, r, i));
				} else {
					var N = !1;
					for (c = 0; c != r.arrayf.length; ++c) if (l = r.arrayf[c], !(u.c < l[0].s.c || u.c > l[0].e.c) && !(u.r < l[0].s.r || u.r > l[0].e.r)) {
						s.push(_3(l[1], o, j, r, i)), N = !0;
						break;
					}
					N || s.push(y[1]);
				}
				break;
			case "PtgArray":
				s.push("{" + f3(y[1]) + "}");
				break;
			case "PtgMemArea": break;
			case "PtgAttrSpace":
			case "PtgAttrSpaceSemi":
				h = _;
				break;
			case "PtgTbl":
			case "PtgMemErr": break;
			case "PtgMissArg":
				s.push("");
				break;
			case "PtgAreaErr":
			case "PtgAreaErr3d":
				s.push("#REF!");
				break;
			case "PtgList":
				s.push("Table" + y[1].idx + "[#" + y[1].rt + "]");
				break;
			case "PtgMemAreaN":
			case "PtgMemNoMemN":
			case "PtgAttrNoop":
			case "PtgSheet":
			case "PtgEndSheet":
			case "PtgMemFunc":
			case "PtgMemNoMem": break;
			case "PtgElfCol":
			case "PtgElfColS":
			case "PtgElfColSV":
			case "PtgElfColV":
			case "PtgElfLel":
			case "PtgElfRadical":
			case "PtgElfRadicalLel":
			case "PtgElfRadicalS":
			case "PtgElfRw":
			case "PtgElfRwV": throw Error("Unsupported ELFs");
			default: throw Error("Unrecognized Formula Token: " + String(y));
		}
		if (i.biff != 3 && h >= 0 && [
			"PtgAttrSpace",
			"PtgAttrSpaceSemi",
			"PtgAttrGoto"
		].indexOf(e[0][_][0]) == -1) {
			y = e[0][h];
			var P = !0;
			switch (y[1][0]) {
				case 4: P = !1;
				case 0:
					g = G(" ", y[1][1]);
					break;
				case 5: P = !1;
				case 1:
					g = G("\r", y[1][1]);
					break;
				default: if (g = "", i.WTF) throw Error("Unexpected PtgAttrSpaceType " + y[1][0]);
			}
			s.push((P ? g : "") + s.pop() + (P ? "" : g)), h = -1;
		}
	}
	if (s.length > 1 && i.WTF) throw Error("bad formula stack");
	return s[0] == "TRUE" || s[0] != "FALSE" && s[0];
}
function e6(e, t, n) {
	var r = e.l + t, i = f1(e, 6, n), a = function(e) {
		var t;
		if (ep(e, e.l + 6) !== 65535) return [ch(e), "n"];
		switch (e[e.l]) {
			case 0: return e.l += 8, ["String", "s"];
			case 1: return t = e[e.l + 2] === 1, e.l += 8, [t, "b"];
			case 2: return t = e[e.l + 2], e.l += 8, [t, "e"];
			case 3: return e.l += 8, ["", "s"];
		}
		return [];
	}(e, 8), o = e.read_shift(1);
	n.biff != 2 && (e.read_shift(1), n.biff >= 5 && e.read_shift(4));
	var s = function(e, t, n) {
		var r = e.l + t, i = n.biff == 2 ? 1 : 2, a, o = e.read_shift(i);
		if (o == 65535) return [[], fp(e, t - 2)];
		var s = d3(e, o, n);
		return t !== o + i && (a = u3(e, t - o - i, s, n)), e.l = r, [s, a];
	}(e, r - e.l, n);
	return {
		cell: i,
		val: a[0],
		formula: s,
		shared: o >> 3 & 1,
		tt: a[1]
	};
}
function t6(e, t, n) {
	var r = d3(e, e.read_shift(4), n), i = e.read_shift(4);
	return [r, i > 0 ? u3(e, i, r, n) : null];
}
var n6 = t6, r6 = t6, i6 = t6, a6 = t6, o6 = {
	0: "BEEP",
	1: "OPEN",
	2: "OPEN.LINKS",
	3: "CLOSE.ALL",
	4: "SAVE",
	5: "SAVE.AS",
	6: "FILE.DELETE",
	7: "PAGE.SETUP",
	8: "PRINT",
	9: "PRINTER.SETUP",
	10: "QUIT",
	11: "NEW.WINDOW",
	12: "ARRANGE.ALL",
	13: "WINDOW.SIZE",
	14: "WINDOW.MOVE",
	15: "FULL",
	16: "CLOSE",
	17: "RUN",
	22: "SET.PRINT.AREA",
	23: "SET.PRINT.TITLES",
	24: "SET.PAGE.BREAK",
	25: "REMOVE.PAGE.BREAK",
	26: "FONT",
	27: "DISPLAY",
	28: "PROTECT.DOCUMENT",
	29: "PRECISION",
	30: "A1.R1C1",
	31: "CALCULATE.NOW",
	32: "CALCULATION",
	34: "DATA.FIND",
	35: "EXTRACT",
	36: "DATA.DELETE",
	37: "SET.DATABASE",
	38: "SET.CRITERIA",
	39: "SORT",
	40: "DATA.SERIES",
	41: "TABLE",
	42: "FORMAT.NUMBER",
	43: "ALIGNMENT",
	44: "STYLE",
	45: "BORDER",
	46: "CELL.PROTECTION",
	47: "COLUMN.WIDTH",
	48: "UNDO",
	49: "CUT",
	50: "COPY",
	51: "PASTE",
	52: "CLEAR",
	53: "PASTE.SPECIAL",
	54: "EDIT.DELETE",
	55: "INSERT",
	56: "FILL.RIGHT",
	57: "FILL.DOWN",
	61: "DEFINE.NAME",
	62: "CREATE.NAMES",
	63: "FORMULA.GOTO",
	64: "FORMULA.FIND",
	65: "SELECT.LAST.CELL",
	66: "SHOW.ACTIVE.CELL",
	67: "GALLERY.AREA",
	68: "GALLERY.BAR",
	69: "GALLERY.COLUMN",
	70: "GALLERY.LINE",
	71: "GALLERY.PIE",
	72: "GALLERY.SCATTER",
	73: "COMBINATION",
	74: "PREFERRED",
	75: "ADD.OVERLAY",
	76: "GRIDLINES",
	77: "SET.PREFERRED",
	78: "AXES",
	79: "LEGEND",
	80: "ATTACH.TEXT",
	81: "ADD.ARROW",
	82: "SELECT.CHART",
	83: "SELECT.PLOT.AREA",
	84: "PATTERNS",
	85: "MAIN.CHART",
	86: "OVERLAY",
	87: "SCALE",
	88: "FORMAT.LEGEND",
	89: "FORMAT.TEXT",
	90: "EDIT.REPEAT",
	91: "PARSE",
	92: "JUSTIFY",
	93: "HIDE",
	94: "UNHIDE",
	95: "WORKSPACE",
	96: "FORMULA",
	97: "FORMULA.FILL",
	98: "FORMULA.ARRAY",
	99: "DATA.FIND.NEXT",
	100: "DATA.FIND.PREV",
	101: "FORMULA.FIND.NEXT",
	102: "FORMULA.FIND.PREV",
	103: "ACTIVATE",
	104: "ACTIVATE.NEXT",
	105: "ACTIVATE.PREV",
	106: "UNLOCKED.NEXT",
	107: "UNLOCKED.PREV",
	108: "COPY.PICTURE",
	109: "SELECT",
	110: "DELETE.NAME",
	111: "DELETE.FORMAT",
	112: "VLINE",
	113: "HLINE",
	114: "VPAGE",
	115: "HPAGE",
	116: "VSCROLL",
	117: "HSCROLL",
	118: "ALERT",
	119: "NEW",
	120: "CANCEL.COPY",
	121: "SHOW.CLIPBOARD",
	122: "MESSAGE",
	124: "PASTE.LINK",
	125: "APP.ACTIVATE",
	126: "DELETE.ARROW",
	127: "ROW.HEIGHT",
	128: "FORMAT.MOVE",
	129: "FORMAT.SIZE",
	130: "FORMULA.REPLACE",
	131: "SEND.KEYS",
	132: "SELECT.SPECIAL",
	133: "APPLY.NAMES",
	134: "REPLACE.FONT",
	135: "FREEZE.PANES",
	136: "SHOW.INFO",
	137: "SPLIT",
	138: "ON.WINDOW",
	139: "ON.DATA",
	140: "DISABLE.INPUT",
	142: "OUTLINE",
	143: "LIST.NAMES",
	144: "FILE.CLOSE",
	145: "SAVE.WORKBOOK",
	146: "DATA.FORM",
	147: "COPY.CHART",
	148: "ON.TIME",
	149: "WAIT",
	150: "FORMAT.FONT",
	151: "FILL.UP",
	152: "FILL.LEFT",
	153: "DELETE.OVERLAY",
	155: "SHORT.MENUS",
	159: "SET.UPDATE.STATUS",
	161: "COLOR.PALETTE",
	162: "DELETE.STYLE",
	163: "WINDOW.RESTORE",
	164: "WINDOW.MAXIMIZE",
	166: "CHANGE.LINK",
	167: "CALCULATE.DOCUMENT",
	168: "ON.KEY",
	169: "APP.RESTORE",
	170: "APP.MOVE",
	171: "APP.SIZE",
	172: "APP.MINIMIZE",
	173: "APP.MAXIMIZE",
	174: "BRING.TO.FRONT",
	175: "SEND.TO.BACK",
	185: "MAIN.CHART.TYPE",
	186: "OVERLAY.CHART.TYPE",
	187: "SELECT.END",
	188: "OPEN.MAIL",
	189: "SEND.MAIL",
	190: "STANDARD.FONT",
	191: "CONSOLIDATE",
	192: "SORT.SPECIAL",
	193: "GALLERY.3D.AREA",
	194: "GALLERY.3D.COLUMN",
	195: "GALLERY.3D.LINE",
	196: "GALLERY.3D.PIE",
	197: "VIEW.3D",
	198: "GOAL.SEEK",
	199: "WORKGROUP",
	200: "FILL.GROUP",
	201: "UPDATE.LINK",
	202: "PROMOTE",
	203: "DEMOTE",
	204: "SHOW.DETAIL",
	206: "UNGROUP",
	207: "OBJECT.PROPERTIES",
	208: "SAVE.NEW.OBJECT",
	209: "SHARE",
	210: "SHARE.NAME",
	211: "DUPLICATE",
	212: "APPLY.STYLE",
	213: "ASSIGN.TO.OBJECT",
	214: "OBJECT.PROTECTION",
	215: "HIDE.OBJECT",
	216: "SET.EXTRACT",
	217: "CREATE.PUBLISHER",
	218: "SUBSCRIBE.TO",
	219: "ATTRIBUTES",
	220: "SHOW.TOOLBAR",
	222: "PRINT.PREVIEW",
	223: "EDIT.COLOR",
	224: "SHOW.LEVELS",
	225: "FORMAT.MAIN",
	226: "FORMAT.OVERLAY",
	227: "ON.RECALC",
	228: "EDIT.SERIES",
	229: "DEFINE.STYLE",
	240: "LINE.PRINT",
	243: "ENTER.DATA",
	249: "GALLERY.RADAR",
	250: "MERGE.STYLES",
	251: "EDITION.OPTIONS",
	252: "PASTE.PICTURE",
	253: "PASTE.PICTURE.LINK",
	254: "SPELLING",
	256: "ZOOM",
	259: "INSERT.OBJECT",
	260: "WINDOW.MINIMIZE",
	265: "SOUND.NOTE",
	266: "SOUND.PLAY",
	267: "FORMAT.SHAPE",
	268: "EXTEND.POLYGON",
	269: "FORMAT.AUTO",
	272: "GALLERY.3D.BAR",
	273: "GALLERY.3D.SURFACE",
	274: "FILL.AUTO",
	276: "CUSTOMIZE.TOOLBAR",
	277: "ADD.TOOL",
	278: "EDIT.OBJECT",
	279: "ON.DOUBLECLICK",
	280: "ON.ENTRY",
	281: "WORKBOOK.ADD",
	282: "WORKBOOK.MOVE",
	283: "WORKBOOK.COPY",
	284: "WORKBOOK.OPTIONS",
	285: "SAVE.WORKSPACE",
	288: "CHART.WIZARD",
	289: "DELETE.TOOL",
	290: "MOVE.TOOL",
	291: "WORKBOOK.SELECT",
	292: "WORKBOOK.ACTIVATE",
	293: "ASSIGN.TO.TOOL",
	295: "COPY.TOOL",
	296: "RESET.TOOL",
	297: "CONSTRAIN.NUMERIC",
	298: "PASTE.TOOL",
	302: "WORKBOOK.NEW",
	305: "SCENARIO.CELLS",
	306: "SCENARIO.DELETE",
	307: "SCENARIO.ADD",
	308: "SCENARIO.EDIT",
	309: "SCENARIO.SHOW",
	310: "SCENARIO.SHOW.NEXT",
	311: "SCENARIO.SUMMARY",
	312: "PIVOT.TABLE.WIZARD",
	313: "PIVOT.FIELD.PROPERTIES",
	314: "PIVOT.FIELD",
	315: "PIVOT.ITEM",
	316: "PIVOT.ADD.FIELDS",
	318: "OPTIONS.CALCULATION",
	319: "OPTIONS.EDIT",
	320: "OPTIONS.VIEW",
	321: "ADDIN.MANAGER",
	322: "MENU.EDITOR",
	323: "ATTACH.TOOLBARS",
	324: "VBAActivate",
	325: "OPTIONS.CHART",
	328: "VBA.INSERT.FILE",
	330: "VBA.PROCEDURE.DEFINITION",
	336: "ROUTING.SLIP",
	338: "ROUTE.DOCUMENT",
	339: "MAIL.LOGON",
	342: "INSERT.PICTURE",
	343: "EDIT.TOOL",
	344: "GALLERY.DOUGHNUT",
	350: "CHART.TREND",
	352: "PIVOT.ITEM.PROPERTIES",
	354: "WORKBOOK.INSERT",
	355: "OPTIONS.TRANSITION",
	356: "OPTIONS.GENERAL",
	370: "FILTER.ADVANCED",
	373: "MAIL.ADD.MAILER",
	374: "MAIL.DELETE.MAILER",
	375: "MAIL.REPLY",
	376: "MAIL.REPLY.ALL",
	377: "MAIL.FORWARD",
	378: "MAIL.NEXT.LETTER",
	379: "DATA.LABEL",
	380: "INSERT.TITLE",
	381: "FONT.PROPERTIES",
	382: "MACRO.OPTIONS",
	383: "WORKBOOK.HIDE",
	384: "WORKBOOK.UNHIDE",
	385: "WORKBOOK.DELETE",
	386: "WORKBOOK.NAME",
	388: "GALLERY.CUSTOM",
	390: "ADD.CHART.AUTOFORMAT",
	391: "DELETE.CHART.AUTOFORMAT",
	392: "CHART.ADD.DATA",
	393: "AUTO.OUTLINE",
	394: "TAB.ORDER",
	395: "SHOW.DIALOG",
	396: "SELECT.ALL",
	397: "UNGROUP.SHEETS",
	398: "SUBTOTAL.CREATE",
	399: "SUBTOTAL.REMOVE",
	400: "RENAME.OBJECT",
	412: "WORKBOOK.SCROLL",
	413: "WORKBOOK.NEXT",
	414: "WORKBOOK.PREV",
	415: "WORKBOOK.TAB.SPLIT",
	416: "FULL.SCREEN",
	417: "WORKBOOK.PROTECT",
	420: "SCROLLBAR.PROPERTIES",
	421: "PIVOT.SHOW.PAGES",
	422: "TEXT.TO.COLUMNS",
	423: "FORMAT.CHARTTYPE",
	424: "LINK.FORMAT",
	425: "TRACER.DISPLAY",
	430: "TRACER.NAVIGATE",
	431: "TRACER.CLEAR",
	432: "TRACER.ERROR",
	433: "PIVOT.FIELD.GROUP",
	434: "PIVOT.FIELD.UNGROUP",
	435: "CHECKBOX.PROPERTIES",
	436: "LABEL.PROPERTIES",
	437: "LISTBOX.PROPERTIES",
	438: "EDITBOX.PROPERTIES",
	439: "PIVOT.REFRESH",
	440: "LINK.COMBO",
	441: "OPEN.TEXT",
	442: "HIDE.DIALOG",
	443: "SET.DIALOG.FOCUS",
	444: "ENABLE.OBJECT",
	445: "PUSHBUTTON.PROPERTIES",
	446: "SET.DIALOG.DEFAULT",
	447: "FILTER",
	448: "FILTER.SHOW.ALL",
	449: "CLEAR.OUTLINE",
	450: "FUNCTION.WIZARD",
	451: "ADD.LIST.ITEM",
	452: "SET.LIST.ITEM",
	453: "REMOVE.LIST.ITEM",
	454: "SELECT.LIST.ITEM",
	455: "SET.CONTROL.VALUE",
	456: "SAVE.COPY.AS",
	458: "OPTIONS.LISTS.ADD",
	459: "OPTIONS.LISTS.DELETE",
	460: "SERIES.AXES",
	461: "SERIES.X",
	462: "SERIES.Y",
	463: "ERRORBAR.X",
	464: "ERRORBAR.Y",
	465: "FORMAT.CHART",
	466: "SERIES.ORDER",
	467: "MAIL.LOGOFF",
	468: "CLEAR.ROUTING.SLIP",
	469: "APP.ACTIVATE.MICROSOFT",
	470: "MAIL.EDIT.MAILER",
	471: "ON.SHEET",
	472: "STANDARD.WIDTH",
	473: "SCENARIO.MERGE",
	474: "SUMMARY.INFO",
	475: "FIND.FILE",
	476: "ACTIVE.CELL.FONT",
	477: "ENABLE.TIPWIZARD",
	478: "VBA.MAKE.ADDIN",
	480: "INSERTDATATABLE",
	481: "WORKGROUP.OPTIONS",
	482: "MAIL.SEND.MAILER",
	485: "AUTOCORRECT",
	489: "POST.DOCUMENT",
	491: "PICKLIST",
	493: "VIEW.SHOW",
	494: "VIEW.DEFINE",
	495: "VIEW.DELETE",
	509: "SHEET.BACKGROUND",
	510: "INSERT.MAP.OBJECT",
	511: "OPTIONS.MENONO",
	517: "MSOCHECKS",
	518: "NORMAL",
	519: "LAYOUT",
	520: "RM.PRINT.AREA",
	521: "CLEAR.PRINT.AREA",
	522: "ADD.PRINT.AREA",
	523: "MOVE.BRK",
	545: "HIDECURR.NOTE",
	546: "HIDEALL.NOTES",
	547: "DELETE.NOTE",
	548: "TRAVERSE.NOTES",
	549: "ACTIVATE.NOTES",
	620: "PROTECT.REVISIONS",
	621: "UNPROTECT.REVISIONS",
	647: "OPTIONS.ME",
	653: "WEB.PUBLISH",
	667: "NEWWEBQUERY",
	673: "PIVOT.TABLE.CHART",
	753: "OPTIONS.SAVE",
	755: "OPTIONS.SPELL",
	808: "HIDEALL.INKANNOTS"
}, s6 = {
	0: "COUNT",
	1: "IF",
	2: "ISNA",
	3: "ISERROR",
	4: "SUM",
	5: "AVERAGE",
	6: "MIN",
	7: "MAX",
	8: "ROW",
	9: "COLUMN",
	10: "NA",
	11: "NPV",
	12: "STDEV",
	13: "DOLLAR",
	14: "FIXED",
	15: "SIN",
	16: "COS",
	17: "TAN",
	18: "ATAN",
	19: "PI",
	20: "SQRT",
	21: "EXP",
	22: "LN",
	23: "LOG10",
	24: "ABS",
	25: "INT",
	26: "SIGN",
	27: "ROUND",
	28: "LOOKUP",
	29: "INDEX",
	30: "REPT",
	31: "MID",
	32: "LEN",
	33: "VALUE",
	34: "TRUE",
	35: "FALSE",
	36: "AND",
	37: "OR",
	38: "NOT",
	39: "MOD",
	40: "DCOUNT",
	41: "DSUM",
	42: "DAVERAGE",
	43: "DMIN",
	44: "DMAX",
	45: "DSTDEV",
	46: "VAR",
	47: "DVAR",
	48: "TEXT",
	49: "LINEST",
	50: "TREND",
	51: "LOGEST",
	52: "GROWTH",
	53: "GOTO",
	54: "HALT",
	55: "RETURN",
	56: "PV",
	57: "FV",
	58: "NPER",
	59: "PMT",
	60: "RATE",
	61: "MIRR",
	62: "IRR",
	63: "RAND",
	64: "MATCH",
	65: "DATE",
	66: "TIME",
	67: "DAY",
	68: "MONTH",
	69: "YEAR",
	70: "WEEKDAY",
	71: "HOUR",
	72: "MINUTE",
	73: "SECOND",
	74: "NOW",
	75: "AREAS",
	76: "ROWS",
	77: "COLUMNS",
	78: "OFFSET",
	79: "ABSREF",
	80: "RELREF",
	81: "ARGUMENT",
	82: "SEARCH",
	83: "TRANSPOSE",
	84: "ERROR",
	85: "STEP",
	86: "TYPE",
	87: "ECHO",
	88: "SET.NAME",
	89: "CALLER",
	90: "DEREF",
	91: "WINDOWS",
	92: "SERIES",
	93: "DOCUMENTS",
	94: "ACTIVE.CELL",
	95: "SELECTION",
	96: "RESULT",
	97: "ATAN2",
	98: "ASIN",
	99: "ACOS",
	100: "CHOOSE",
	101: "HLOOKUP",
	102: "VLOOKUP",
	103: "LINKS",
	104: "INPUT",
	105: "ISREF",
	106: "GET.FORMULA",
	107: "GET.NAME",
	108: "SET.VALUE",
	109: "LOG",
	110: "EXEC",
	111: "CHAR",
	112: "LOWER",
	113: "UPPER",
	114: "PROPER",
	115: "LEFT",
	116: "RIGHT",
	117: "EXACT",
	118: "TRIM",
	119: "REPLACE",
	120: "SUBSTITUTE",
	121: "CODE",
	122: "NAMES",
	123: "DIRECTORY",
	124: "FIND",
	125: "CELL",
	126: "ISERR",
	127: "ISTEXT",
	128: "ISNUMBER",
	129: "ISBLANK",
	130: "T",
	131: "N",
	132: "FOPEN",
	133: "FCLOSE",
	134: "FSIZE",
	135: "FREADLN",
	136: "FREAD",
	137: "FWRITELN",
	138: "FWRITE",
	139: "FPOS",
	140: "DATEVALUE",
	141: "TIMEVALUE",
	142: "SLN",
	143: "SYD",
	144: "DDB",
	145: "GET.DEF",
	146: "REFTEXT",
	147: "TEXTREF",
	148: "INDIRECT",
	149: "REGISTER",
	150: "CALL",
	151: "ADD.BAR",
	152: "ADD.MENU",
	153: "ADD.COMMAND",
	154: "ENABLE.COMMAND",
	155: "CHECK.COMMAND",
	156: "RENAME.COMMAND",
	157: "SHOW.BAR",
	158: "DELETE.MENU",
	159: "DELETE.COMMAND",
	160: "GET.CHART.ITEM",
	161: "DIALOG.BOX",
	162: "CLEAN",
	163: "MDETERM",
	164: "MINVERSE",
	165: "MMULT",
	166: "FILES",
	167: "IPMT",
	168: "PPMT",
	169: "COUNTA",
	170: "CANCEL.KEY",
	171: "FOR",
	172: "WHILE",
	173: "BREAK",
	174: "NEXT",
	175: "INITIATE",
	176: "REQUEST",
	177: "POKE",
	178: "EXECUTE",
	179: "TERMINATE",
	180: "RESTART",
	181: "HELP",
	182: "GET.BAR",
	183: "PRODUCT",
	184: "FACT",
	185: "GET.CELL",
	186: "GET.WORKSPACE",
	187: "GET.WINDOW",
	188: "GET.DOCUMENT",
	189: "DPRODUCT",
	190: "ISNONTEXT",
	191: "GET.NOTE",
	192: "NOTE",
	193: "STDEVP",
	194: "VARP",
	195: "DSTDEVP",
	196: "DVARP",
	197: "TRUNC",
	198: "ISLOGICAL",
	199: "DCOUNTA",
	200: "DELETE.BAR",
	201: "UNREGISTER",
	204: "USDOLLAR",
	205: "FINDB",
	206: "SEARCHB",
	207: "REPLACEB",
	208: "LEFTB",
	209: "RIGHTB",
	210: "MIDB",
	211: "LENB",
	212: "ROUNDUP",
	213: "ROUNDDOWN",
	214: "ASC",
	215: "DBCS",
	216: "RANK",
	219: "ADDRESS",
	220: "DAYS360",
	221: "TODAY",
	222: "VDB",
	223: "ELSE",
	224: "ELSE.IF",
	225: "END.IF",
	226: "FOR.CELL",
	227: "MEDIAN",
	228: "SUMPRODUCT",
	229: "SINH",
	230: "COSH",
	231: "TANH",
	232: "ASINH",
	233: "ACOSH",
	234: "ATANH",
	235: "DGET",
	236: "CREATE.OBJECT",
	237: "VOLATILE",
	238: "LAST.ERROR",
	239: "CUSTOM.UNDO",
	240: "CUSTOM.REPEAT",
	241: "FORMULA.CONVERT",
	242: "GET.LINK.INFO",
	243: "TEXT.BOX",
	244: "INFO",
	245: "GROUP",
	246: "GET.OBJECT",
	247: "DB",
	248: "PAUSE",
	251: "RESUME",
	252: "FREQUENCY",
	253: "ADD.TOOLBAR",
	254: "DELETE.TOOLBAR",
	255: "User",
	256: "RESET.TOOLBAR",
	257: "EVALUATE",
	258: "GET.TOOLBAR",
	259: "GET.TOOL",
	260: "SPELLING.CHECK",
	261: "ERROR.TYPE",
	262: "APP.TITLE",
	263: "WINDOW.TITLE",
	264: "SAVE.TOOLBAR",
	265: "ENABLE.TOOL",
	266: "PRESS.TOOL",
	267: "REGISTER.ID",
	268: "GET.WORKBOOK",
	269: "AVEDEV",
	270: "BETADIST",
	271: "GAMMALN",
	272: "BETAINV",
	273: "BINOMDIST",
	274: "CHIDIST",
	275: "CHIINV",
	276: "COMBIN",
	277: "CONFIDENCE",
	278: "CRITBINOM",
	279: "EVEN",
	280: "EXPONDIST",
	281: "FDIST",
	282: "FINV",
	283: "FISHER",
	284: "FISHERINV",
	285: "FLOOR",
	286: "GAMMADIST",
	287: "GAMMAINV",
	288: "CEILING",
	289: "HYPGEOMDIST",
	290: "LOGNORMDIST",
	291: "LOGINV",
	292: "NEGBINOMDIST",
	293: "NORMDIST",
	294: "NORMSDIST",
	295: "NORMINV",
	296: "NORMSINV",
	297: "STANDARDIZE",
	298: "ODD",
	299: "PERMUT",
	300: "POISSON",
	301: "TDIST",
	302: "WEIBULL",
	303: "SUMXMY2",
	304: "SUMX2MY2",
	305: "SUMX2PY2",
	306: "CHITEST",
	307: "CORREL",
	308: "COVAR",
	309: "FORECAST",
	310: "FTEST",
	311: "INTERCEPT",
	312: "PEARSON",
	313: "RSQ",
	314: "STEYX",
	315: "SLOPE",
	316: "TTEST",
	317: "PROB",
	318: "DEVSQ",
	319: "GEOMEAN",
	320: "HARMEAN",
	321: "SUMSQ",
	322: "KURT",
	323: "SKEW",
	324: "ZTEST",
	325: "LARGE",
	326: "SMALL",
	327: "QUARTILE",
	328: "PERCENTILE",
	329: "PERCENTRANK",
	330: "MODE",
	331: "TRIMMEAN",
	332: "TINV",
	334: "MOVIE.COMMAND",
	335: "GET.MOVIE",
	336: "CONCATENATE",
	337: "POWER",
	338: "PIVOT.ADD.DATA",
	339: "GET.PIVOT.TABLE",
	340: "GET.PIVOT.FIELD",
	341: "GET.PIVOT.ITEM",
	342: "RADIANS",
	343: "DEGREES",
	344: "SUBTOTAL",
	345: "SUMIF",
	346: "COUNTIF",
	347: "COUNTBLANK",
	348: "SCENARIO.GET",
	349: "OPTIONS.LISTS.GET",
	350: "ISPMT",
	351: "DATEDIF",
	352: "DATESTRING",
	353: "NUMBERSTRING",
	354: "ROMAN",
	355: "OPEN.DIALOG",
	356: "SAVE.DIALOG",
	357: "VIEW.GET",
	358: "GETPIVOTDATA",
	359: "HYPERLINK",
	360: "PHONETIC",
	361: "AVERAGEA",
	362: "MAXA",
	363: "MINA",
	364: "STDEVPA",
	365: "VARPA",
	366: "STDEVA",
	367: "VARA",
	368: "BAHTTEXT",
	369: "THAIDAYOFWEEK",
	370: "THAIDIGIT",
	371: "THAIMONTHOFYEAR",
	372: "THAINUMSOUND",
	373: "THAINUMSTRING",
	374: "THAISTRINGLENGTH",
	375: "ISTHAIDIGIT",
	376: "ROUNDBAHTDOWN",
	377: "ROUNDBAHTUP",
	378: "THAIYEAR",
	379: "RTD",
	380: "CUBEVALUE",
	381: "CUBEMEMBER",
	382: "CUBEMEMBERPROPERTY",
	383: "CUBERANKEDMEMBER",
	384: "HEX2BIN",
	385: "HEX2DEC",
	386: "HEX2OCT",
	387: "DEC2BIN",
	388: "DEC2HEX",
	389: "DEC2OCT",
	390: "OCT2BIN",
	391: "OCT2HEX",
	392: "OCT2DEC",
	393: "BIN2DEC",
	394: "BIN2OCT",
	395: "BIN2HEX",
	396: "IMSUB",
	397: "IMDIV",
	398: "IMPOWER",
	399: "IMABS",
	400: "IMSQRT",
	401: "IMLN",
	402: "IMLOG2",
	403: "IMLOG10",
	404: "IMSIN",
	405: "IMCOS",
	406: "IMEXP",
	407: "IMARGUMENT",
	408: "IMCONJUGATE",
	409: "IMAGINARY",
	410: "IMREAL",
	411: "COMPLEX",
	412: "IMSUM",
	413: "IMPRODUCT",
	414: "SERIESSUM",
	415: "FACTDOUBLE",
	416: "SQRTPI",
	417: "QUOTIENT",
	418: "DELTA",
	419: "GESTEP",
	420: "ISEVEN",
	421: "ISODD",
	422: "MROUND",
	423: "ERF",
	424: "ERFC",
	425: "BESSELJ",
	426: "BESSELK",
	427: "BESSELY",
	428: "BESSELI",
	429: "XIRR",
	430: "XNPV",
	431: "PRICEMAT",
	432: "YIELDMAT",
	433: "INTRATE",
	434: "RECEIVED",
	435: "DISC",
	436: "PRICEDISC",
	437: "YIELDDISC",
	438: "TBILLEQ",
	439: "TBILLPRICE",
	440: "TBILLYIELD",
	441: "PRICE",
	442: "YIELD",
	443: "DOLLARDE",
	444: "DOLLARFR",
	445: "NOMINAL",
	446: "EFFECT",
	447: "CUMPRINC",
	448: "CUMIPMT",
	449: "EDATE",
	450: "EOMONTH",
	451: "YEARFRAC",
	452: "COUPDAYBS",
	453: "COUPDAYS",
	454: "COUPDAYSNC",
	455: "COUPNCD",
	456: "COUPNUM",
	457: "COUPPCD",
	458: "DURATION",
	459: "MDURATION",
	460: "ODDLPRICE",
	461: "ODDLYIELD",
	462: "ODDFPRICE",
	463: "ODDFYIELD",
	464: "RANDBETWEEN",
	465: "WEEKNUM",
	466: "AMORDEGRC",
	467: "AMORLINC",
	468: "CONVERT",
	724: "SHEETJS",
	469: "ACCRINT",
	470: "ACCRINTM",
	471: "WORKDAY",
	472: "NETWORKDAYS",
	473: "GCD",
	474: "MULTINOMIAL",
	475: "LCM",
	476: "FVSCHEDULE",
	477: "CUBEKPIMEMBER",
	478: "CUBESET",
	479: "CUBESETCOUNT",
	480: "IFERROR",
	481: "COUNTIFS",
	482: "SUMIFS",
	483: "AVERAGEIF",
	484: "AVERAGEIFS"
}, c6 = {
	2: 1,
	3: 1,
	10: 0,
	15: 1,
	16: 1,
	17: 1,
	18: 1,
	19: 0,
	20: 1,
	21: 1,
	22: 1,
	23: 1,
	24: 1,
	25: 1,
	26: 1,
	27: 2,
	30: 2,
	31: 3,
	32: 1,
	33: 1,
	34: 0,
	35: 0,
	38: 1,
	39: 2,
	40: 3,
	41: 3,
	42: 3,
	43: 3,
	44: 3,
	45: 3,
	47: 3,
	48: 2,
	53: 1,
	61: 3,
	63: 0,
	65: 3,
	66: 3,
	67: 1,
	68: 1,
	69: 1,
	70: 1,
	71: 1,
	72: 1,
	73: 1,
	74: 0,
	75: 1,
	76: 1,
	77: 1,
	79: 2,
	80: 2,
	83: 1,
	85: 0,
	86: 1,
	89: 0,
	90: 1,
	94: 0,
	95: 0,
	97: 2,
	98: 1,
	99: 1,
	101: 3,
	102: 3,
	105: 1,
	106: 1,
	108: 2,
	111: 1,
	112: 1,
	113: 1,
	114: 1,
	117: 2,
	118: 1,
	119: 4,
	121: 1,
	126: 1,
	127: 1,
	128: 1,
	129: 1,
	130: 1,
	131: 1,
	133: 1,
	134: 1,
	135: 1,
	136: 2,
	137: 2,
	138: 2,
	140: 1,
	141: 1,
	142: 3,
	143: 4,
	144: 4,
	161: 1,
	162: 1,
	163: 1,
	164: 1,
	165: 2,
	172: 1,
	175: 2,
	176: 2,
	177: 3,
	178: 2,
	179: 1,
	184: 1,
	186: 1,
	189: 3,
	190: 1,
	195: 3,
	196: 3,
	197: 1,
	198: 1,
	199: 3,
	201: 1,
	207: 4,
	210: 3,
	211: 1,
	212: 2,
	213: 2,
	214: 1,
	215: 1,
	225: 0,
	229: 1,
	230: 1,
	231: 1,
	232: 1,
	233: 1,
	234: 1,
	235: 3,
	244: 1,
	247: 4,
	252: 2,
	257: 1,
	261: 1,
	271: 1,
	273: 4,
	274: 2,
	275: 2,
	276: 2,
	277: 3,
	278: 3,
	279: 1,
	280: 3,
	281: 3,
	282: 3,
	283: 1,
	284: 1,
	285: 2,
	286: 4,
	287: 3,
	288: 2,
	289: 4,
	290: 3,
	291: 3,
	292: 3,
	293: 4,
	294: 1,
	295: 3,
	296: 1,
	297: 3,
	298: 1,
	299: 2,
	300: 3,
	301: 3,
	302: 4,
	303: 2,
	304: 2,
	305: 2,
	306: 2,
	307: 2,
	308: 2,
	309: 3,
	310: 2,
	311: 2,
	312: 2,
	313: 2,
	314: 2,
	315: 2,
	316: 4,
	325: 2,
	326: 2,
	327: 2,
	328: 2,
	331: 2,
	332: 2,
	337: 2,
	342: 1,
	343: 1,
	346: 2,
	347: 1,
	350: 4,
	351: 3,
	352: 1,
	353: 2,
	360: 1,
	368: 1,
	369: 1,
	370: 1,
	371: 1,
	372: 1,
	373: 1,
	374: 1,
	375: 1,
	376: 1,
	377: 1,
	378: 1,
	382: 3,
	385: 1,
	392: 1,
	393: 1,
	396: 2,
	397: 2,
	398: 2,
	399: 1,
	400: 1,
	401: 1,
	402: 1,
	403: 1,
	404: 1,
	405: 1,
	406: 1,
	407: 1,
	408: 1,
	409: 1,
	410: 1,
	414: 4,
	415: 1,
	416: 1,
	417: 2,
	420: 1,
	421: 1,
	422: 2,
	424: 1,
	425: 2,
	426: 2,
	427: 2,
	428: 2,
	430: 3,
	438: 3,
	439: 3,
	440: 3,
	443: 2,
	444: 2,
	445: 2,
	446: 2,
	447: 6,
	448: 6,
	449: 2,
	450: 2,
	464: 2,
	468: 3,
	476: 2,
	479: 1,
	480: 2,
	65535: 0
};
function l6(e) {
	return e.slice(0, 3) == "of:" && (e = e.slice(3)), e.charCodeAt(0) == 61 && (e = e.slice(1)).charCodeAt(0) == 61 && (e = e.slice(1)), e = e.replace(/COM\.MICROSOFT\./g, ""), e = e.replace(/\[((?:\.[A-Z]+[0-9]+)(?::\.[A-Z]+[0-9]+)?)\]/g, function(e, t) {
		return t.replace(/\./g, "");
	}), e = e.replace(/\$'([^']|'')+'/g, function(e) {
		return e.slice(1);
	}), e = e.replace(/\$([^\]\. #$]+)/g, function(e, t) {
		return t.match(/^([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])?(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})?$/) ? e : t;
	}), (e = e.replace(/\[.(#[A-Z]*[?!])\]/g, "$1")).replace(/[;~]/g, ",").replace(/\|/g, ";");
}
function u6(e) {
	e = e.replace(/\$'([^']|'')+'/g, function(e) {
		return e.slice(1);
	}), e = e.replace(/\$([^\]\. #$]+)/g, function(e, t) {
		return t.match(/^([A-Z]{1,2}|[A-W][A-Z]{2}|X[A-E][A-Z]|XF[A-D])?(10[0-3]\d{4}|104[0-7]\d{3}|1048[0-4]\d{2}|10485[0-6]\d|104857[0-6]|[1-9]\d{0,5})?$/) ? e : t;
	});
	var t = e.split(":");
	return [t[0].split(".")[0], t[0].split(".")[1] + (t.length > 1 ? ":" + (t[1].split(".")[1] || t[1].split(".")[0]) : "")];
}
var d6 = {}, f6 = {};
function p6(e, t) {
	if (e) {
		var n = [
			.7,
			.7,
			.75,
			.75,
			.3,
			.3
		];
		t == "xlml" && (n = [
			1,
			1,
			1,
			1,
			.5,
			.5
		]), e.left ??= n[0], e.right ??= n[1], e.top ??= n[2], e.bottom ??= n[3], e.header ??= n[4], e.footer ??= n[5];
	}
}
function m6(e, t, n, r, i, a, o) {
	try {
		r.cellNF && (e.z = U[t]);
	} catch (e) {
		if (r.WTF) throw e;
	}
	if (e.t !== "z" || r.cellStyles) {
		if (e.t === "d" && typeof e.v == "string" && (e.v = rc(e.v)), (!r || r.cellText !== !1) && e.t !== "z") try {
			if (U[t] ?? ss(is[t] || "General", t), e.t === "e") e.w = e.w || ng[e.v];
			else if (t === 0) {
				if (e.t === "n") e.w = (e.v | 0) === e.v ? e.v.toString(10) : ga(e.v);
				else if (e.t === "d") {
					var s = hs(e.v, !!o);
					e.w = (s | 0) === s ? s.toString(10) : ga(s);
				} else if (e.v === void 0) return "";
				else e.w = _a(e.v, f6);
			} else e.w = e.t === "d" ? ns(t, hs(e.v, !!o), f6) : ns(t, e.v, f6);
		} catch (e) {
			if (r.WTF) throw e;
		}
		if (r.cellStyles && n != null) try {
			e.s = a.Fills[n], e.s.fgColor && e.s.fgColor.theme && !e.s.fgColor.rgb && (e.s.fgColor.rgb = uy(i.themeElements.clrScheme[e.s.fgColor.theme].rgb, e.s.fgColor.tint || 0), r.WTF && (e.s.fgColor.raw_rgb = i.themeElements.clrScheme[e.s.fgColor.theme].rgb)), e.s.bgColor && e.s.bgColor.theme && (e.s.bgColor.rgb = uy(i.themeElements.clrScheme[e.s.bgColor.theme].rgb, e.s.bgColor.tint || 0), r.WTF && (e.s.bgColor.raw_rgb = i.themeElements.clrScheme[e.s.bgColor.theme].rgb));
		} catch (e) {
			if (r.WTF && a.Fills) throw e;
		}
	}
}
var h6 = /<(?:\w+:)?mergeCell ref=["'][A-Z0-9:]+['"]\s*[\/]?>/g, g6 = /<(?:\w+:)?hyperlink [^<>]*>/gm, _6 = /"(\w*:\w*)"/, eb = /<(?:\w+:)?col\b[^<>]*[\/]?>/g, tb = /<(?:\w+:)?autoFilter[^>]*/g, nb = /<(?:\w+:)?pageMargins[^<>]*\/>/g, rb = /<(?:\w+:)?sheetPr\b[^<>]*?\/>/;
function ib(e, t, n, r) {
	var i = K(e);
	n.Sheets[r] || (n.Sheets[r] = {}), i.codeName && (n.Sheets[r].CodeName = q(ed(i.codeName)));
}
var ab = /<(?:\w:)?sheetView(?:[^<>a-z][^<>]*)?\/?>/g, ob = /*#__PURE__*/ (function() {
	var e = /<(?:\w+:)?c[ \/>]/, t = /<\/(?:\w+:)?row>/, n = /r=["']([^"']*)["']/, r = /ref=["']([^"']*)["']/;
	return function(i, a, o, s, c, l, u) {
		for (var d = 0, f = "", p = [], m = [], h = 0, g = 0, _ = 0, v = "", y, b, x = 0, S = 0, C, w, T = 0, E = 0, D = Array.isArray(l.CellXf), O, k = [], A = [], j = a["!data"] != null, M = [], N = {}, P = !1, ee = !!o.sheetStubs, F = !!((u || {}).WBProps || {}).date1904, te = i.split(t), ne = 0, I = te.length; ne != I; ++ne) {
			f = te[ne].trim();
			var L = f.length;
			if (L !== 0) {
				var re = 0;
				e: for (d = 0; d < L; ++d) switch (f[d]) {
					case ">":
						if (f[d - 1] != "/") {
							++d;
							break e;
						}
						if (o && o.cellStyles) {
							if (b = K(f.slice(re, d), !0), x = b.r == null ? x + 1 : parseInt(b.r, 10), S = -1, o.sheetRows && o.sheetRows < x) continue;
							N = {}, P = !1, b.ht && (P = !0, N.hpt = parseFloat(b.ht), N.hpx = a2(N.hpt)), b.hidden && pu(b.hidden) && (P = !0, N.hidden = !0), b.outlineLevel != null && (P = !0, N.level = +b.outlineLevel), P && (M[x - 1] = N);
						}
						break;
					case "<": re = d;
				}
				if (re >= d) break;
				if (b = K(f.slice(re, d), !0), x = b.r == null ? x + 1 : parseInt(b.r, 10), S = -1, !(o.sheetRows && o.sheetRows < x)) {
					o.nodim || (s.s.r > x - 1 && (s.s.r = x - 1), s.e.r < x - 1 && (s.e.r = x - 1)), o && o.cellStyles && (N = {}, P = !1, b.ht && (P = !0, N.hpt = parseFloat(b.ht), N.hpx = a2(N.hpt)), b.hidden && pu(b.hidden) && (P = !0, N.hidden = !0), b.outlineLevel != null && (P = !0, N.level = +b.outlineLevel), P && (M[x - 1] = N)), p = f.slice(d).split(e);
					for (var R = 0; R != p.length && p[R].trim().charAt(0) == "<"; ++R);
					for (p = p.slice(R), d = 0; d != p.length; ++d) if ((f = p[d].trim()).length !== 0) {
						if (m = f.match(n), h = d, _ = g = 0, f = "<c " + (f.slice(0, 1) == "<" ? ">" : "") + f, m != null && m.length === 2) {
							for (h = 0, v = m[1], g = 0; g != v.length && !((_ = v.charCodeAt(g) - 64) < 1 || _ > 26); ++g) h = 26 * h + _;
							--h, S = h;
						} else ++S;
						for (g = 0; g != f.length && f.charCodeAt(g) !== 62; ++g);
						if (++g, (b = K(f.slice(0, g), !0)).r || (b.r = Y({
							r: x - 1,
							c: S
						})), v = f.slice(g), y = { t: "" }, (m = rl(v, "v")) != null && m[1] !== "" && (y.v = q(m[1])), o.cellFormula) {
							if ((m = rl(v, "f")) != null) {
								if (m[1] == "") m[0].indexOf("t=\"shared\"") > -1 && (w = K(m[0]), A[w.si] && (y.f = c4(A[w.si][1], A[w.si][2], b.r)));
								else if (y.f = q(ed(m[1]), !0), o.xlfn || (y.f = l4(y.f)), m[0].indexOf("t=\"array\"") > -1) y.F = (v.match(r) || [])[1], y.F.indexOf(":") > -1 && k.push([cm(y.F), y.F]);
								else if (m[0].indexOf("t=\"shared\"") > -1) {
									w = K(m[0]);
									var ie = q(ed(m[1]));
									o.xlfn || (ie = l4(ie)), A[parseInt(w.si, 10)] = [
										w,
										ie,
										b.r
									];
								}
							} else (m = v.match(/<f[^<>]*\/>/)) && (w = K(m[0]), A[w.si] && (y.f = c4(A[w.si][1], A[w.si][2], b.r)));
							var ae = om(b.r);
							for (g = 0; g < k.length; ++g) ae.r >= k[g][0].s.r && ae.r <= k[g][0].e.r && ae.c >= k[g][0].s.c && ae.c <= k[g][0].e.c && (y.F = k[g][1]);
						}
						if (b.t == null && y.v === void 0) {
							if (y.f || y.F) y.v = 0, y.t = "n";
							else if (ee) y.t = "z";
							else continue;
						} else y.t = b.t || "n";
						switch (s.s.c > S && (s.s.c = S), s.e.c < S && (s.e.c = S), y.t) {
							case "n":
								if (y.v == "" || y.v == null) {
									if (!ee) continue;
									y.t = "z";
								} else y.v = parseFloat(y.v);
								break;
							case "s":
								if (y.v === void 0) {
									if (!ee) continue;
									y.t = "z";
								} else C = d6[parseInt(y.v, 10)], y.v = C.t, y.r = C.r, o.cellHTML && (y.h = C.h);
								break;
							case "str":
								y.t = "s", y.v = y.v == null ? "" : q(ed(y.v), !0), o.cellHTML && (y.h = du(y.v));
								break;
							case "inlineStr":
								m = rl(v, "is"), y.t = "s", m != null && (C = sv(m[1])) ? (y.v = C.t, o.cellHTML && (y.h = C.h)) : y.v = "";
								break;
							case "b":
								y.v = pu(y.v);
								break;
							case "d":
								o.cellDates ? y.v = rc(y.v, F) : (y.v = hs(rc(y.v, F), F), y.t = "n");
								break;
							case "e": o && o.cellText === !1 || (y.w = y.v), y.v = rg[y.v];
						}
						if (T = E = 0, O = null, D && b.s !== void 0 && (O = l.CellXf[b.s]) != null && (O.numFmtId != null && (T = O.numFmtId), o.cellStyles && O.fillId != null && (E = O.fillId)), m6(y, T, E, o, c, l, F), o.cellDates && D && y.t == "n" && _o(U[T]) && (y.v = gs(y.v + (F ? 1462 : 0)), y.t = typeof y.v == "number" ? "n" : "d"), b.cm && o.xlmeta) {
							var z = (o.xlmeta.Cell || [])[b.cm - 1];
							z && z.type == "XLDAPR" && (y.D = !0);
						}
						var oe;
						o.nodim && (oe = om(b.r), s.s.r > oe.r && (s.s.r = oe.r), s.e.r < oe.r && (s.e.r = oe.r)), j ? (oe = om(b.r), a["!data"][oe.r] || (a["!data"][oe.r] = []), a["!data"][oe.r][oe.c] = y) : a[b.r] = y;
					}
				}
			}
		}
		M.length > 0 && (a["!rows"] = M);
	};
})();
function sb(e) {
	return [
		eh(e),
		ch(e),
		"n"
	];
}
var cb = [
	"left",
	"right",
	"top",
	"bottom",
	"header",
	"footer"
];
function lb(e, t, n, r, i, a) {
	var o = a || { "!type": "chart" };
	if (!e) return a;
	var s = 0, c = 0, l = "A", u = {
		s: {
			r: 2e6,
			c: 2e6
		},
		e: {
			r: 0,
			c: 0
		}
	};
	return (_c(e, "<c:numCache>", "</c:numCache>") || []).forEach(function(e) {
		var t = function(e) {
			var t = [], n = e.match(/^<c:numCache>/), r;
			(e.match(/<c:pt idx="(\d*)"[^<>\/]*><c:v>([^<])<\/c:v><\/c:pt>/gm) || []).forEach(function(e) {
				var r = e.match(/<c:pt idx="(\d*)"[^<>\/]*><c:v>([^<]*)<\/c:v><\/c:pt>/);
				r && (t[+r[1]] = n ? +r[2] : r[2]);
			});
			var i = q((nl(e, "c:formatCode") || ["", "General"])[1]);
			return (_c(e, "<c:f>", "</c:f>") || []).forEach(function(e) {
				r = e.replace(/<[^<>]*>/g, "");
			}), [
				t,
				i,
				r
			];
		}(e);
		u.s.r = u.s.c = 0, u.e.c = s, l = J(s), t[0].forEach(function(e, n) {
			o["!data"] ? (o["!data"][n] || (o["!data"][n] = []), o["!data"][n][s] = {
				t: "n",
				v: e,
				z: t[1]
			}) : o[l + rm(n)] = {
				t: "n",
				v: e,
				z: t[1]
			}, c = n;
		}), u.e.r < c && (u.e.r = c), ++s;
	}), s > 0 && (o["!ref"] = X(u)), o;
}
var ub = [
	[
		"allowRefreshQuery",
		!1,
		"bool"
	],
	[
		"autoCompressPictures",
		!0,
		"bool"
	],
	[
		"backupFile",
		!1,
		"bool"
	],
	[
		"checkCompatibility",
		!1,
		"bool"
	],
	["CodeName", ""],
	[
		"date1904",
		!1,
		"bool"
	],
	[
		"defaultThemeVersion",
		0,
		"int"
	],
	[
		"filterPrivacy",
		!1,
		"bool"
	],
	[
		"hidePivotFieldList",
		!1,
		"bool"
	],
	[
		"promptedSolutions",
		!1,
		"bool"
	],
	[
		"publishItems",
		!1,
		"bool"
	],
	[
		"refreshAllConnections",
		!1,
		"bool"
	],
	[
		"saveExternalLinkValues",
		!0,
		"bool"
	],
	[
		"showBorderUnselectedTables",
		!0,
		"bool"
	],
	[
		"showInkAnnotation",
		!0,
		"bool"
	],
	["showObjects", "all"],
	[
		"showPivotChartFilter",
		!1,
		"bool"
	],
	["updateLinks", "userSet"]
], db = [
	[
		"activeTab",
		0,
		"int"
	],
	[
		"autoFilterDateGrouping",
		!0,
		"bool"
	],
	[
		"firstSheet",
		0,
		"int"
	],
	[
		"minimized",
		!1,
		"bool"
	],
	[
		"showHorizontalScroll",
		!0,
		"bool"
	],
	[
		"showSheetTabs",
		!0,
		"bool"
	],
	[
		"showVerticalScroll",
		!0,
		"bool"
	],
	[
		"tabRatio",
		600,
		"int"
	],
	["visibility", "visible"]
], fb = [], pb = [
	["calcCompleted", "true"],
	["calcMode", "auto"],
	["calcOnSave", "true"],
	["concurrentCalc", "true"],
	["fullCalcOnLoad", "false"],
	["fullPrecision", "true"],
	["iterate", "false"],
	["iterateCount", "100"],
	["iterateDelta", "0.001"],
	["refMode", "A1"]
];
function mb(e, t) {
	for (var n = 0; n != e.length; ++n) for (var r = e[n], i = 0; i != t.length; ++i) {
		var a = t[i];
		if (r[a[0]] == null) r[a[0]] = a[1];
		else switch (a[2]) {
			case "bool":
				typeof r[a[0]] == "string" && (r[a[0]] = pu(r[a[0]]));
				break;
			case "int": typeof r[a[0]] == "string" && (r[a[0]] = parseInt(r[a[0]], 10));
		}
	}
}
function hb(e, t) {
	for (var n = 0; n != t.length; ++n) {
		var r = t[n];
		if (e[r[0]] == null) e[r[0]] = r[1];
		else switch (r[2]) {
			case "bool":
				typeof e[r[0]] == "string" && (e[r[0]] = pu(e[r[0]]));
				break;
			case "int": typeof e[r[0]] == "string" && (e[r[0]] = parseInt(e[r[0]], 10));
		}
	}
}
function gb(e) {
	hb(e.WBProps, ub), hb(e.CalcPr, pb), mb(e.WBView, db), mb(e.Sheets, fb), f6.date1904 = pu(e.WBProps.date1904);
}
var _b = /*#__PURE__*/ ":][*?/\\".split(""), e8 = /<\w+:workbook/;
function t8(e, t) {
	var n = {};
	return e.read_shift(4), n.ArchID = e.read_shift(4), e.l += t - 8, n;
}
function n8(e, t, n, r, i, a, o, s) {
	return t.slice(-4) === ".bin" ? function(e, t, n, r, i, a, o) {
		if (!e) return e;
		var s = t || {};
		r ||= { "!id": {} }, ai != null && s.dense == null && (s.dense = ai);
		var c = {};
		s.dense && (c["!data"] = []);
		var l, u = {
			s: {
				r: 2e6,
				c: 2e6
			},
			e: {
				r: 0,
				c: 0
			}
		}, d = [], f = !1, p = !1, m, h, g, _, v, y, b, x, S, C = [];
		s.biff = 12, s["!row"] = 0;
		var w = 0, T = !1, E = [], D = {}, O = s.supbooks || i.supbooks || [[]];
		if (O.sharedf = D, O.arrayf = E, O.SheetNames = i.SheetNames || i.Sheets.map(function(e) {
			return e.name;
		}), !s.supbooks && (s.supbooks = O, i.Names)) for (var k = 0; k < i.Names.length; ++k) O[0][k + 1] = i.Names[k];
		var A = [], j = [], M = !1;
		ux[16] = {
			n: "BrtShortReal",
			f: sb
		};
		var N, P, ee = 1462 * !!((i || {}).WBProps || {}).date1904;
		if (mp(e, function(e, t, k) {
			if (!p) switch (k) {
				case 148:
					l = e;
					break;
				case 0:
					m = e, s.sheetRows && s.sheetRows <= m.r && (p = !0), x = rm(_ = m.r), s["!row"] = m.r, (e.hidden || e.hpt || e.level != null) && (e.hpt && (e.hpx = a2(e.hpt)), j[e.r] = e);
					break;
				case 2:
				case 3:
				case 4:
				case 5:
				case 6:
				case 7:
				case 8:
				case 9:
				case 10:
				case 11:
				case 13:
				case 14:
				case 15:
				case 16:
				case 17:
				case 18:
				case 62:
					switch (h = { t: e[2] }, e[2]) {
						case "n":
							h.v = e[1];
							break;
						case "s":
							b = d6[e[1]], h.v = b.t, h.r = b.r;
							break;
						case "b":
							h.v = !!e[1];
							break;
						case "e":
							h.v = e[1], s.cellText !== !1 && (h.w = ng[h.v]);
							break;
						case "str":
							h.t = "s", h.v = e[1];
							break;
						case "is": h.t = "s", h.v = e[1].t;
					}
					if ((g = o.CellXf[e[0].iStyleRef]) && m6(h, g.numFmtId, null, s, a, o, ee > 0), v = e[0].c == -1 ? v + 1 : e[0].c, s.dense ? (c["!data"][_] || (c["!data"][_] = []), c["!data"][_][v] = h) : c[J(v) + x] = h, s.cellFormula) {
						for (T = !1, w = 0; w < E.length; ++w) {
							var F = E[w];
							m.r >= F[0].s.r && m.r <= F[0].e.r && v >= F[0].s.c && v <= F[0].e.c && (h.F = X(F[0]), T = !0);
						}
						!T && e.length > 3 && (h.f = e[3]);
					}
					if (u.s.r > m.r && (u.s.r = m.r), u.s.c > v && (u.s.c = v), u.e.r < m.r && (u.e.r = m.r), u.e.c < v && (u.e.c = v), s.cellDates && g && h.t == "n" && _o(U[g.numFmtId])) {
						var te = ma(h.v + ee);
						te && (h.t = "d", h.v = new Date(Date.UTC(te.y, te.m - 1, te.d, te.H, te.M, te.S, te.u)));
					}
					N &&= (N.type == "XLDAPR" && (h.D = !0), void 0), P &&= void 0;
					break;
				case 1:
				case 12:
					if (!s.sheetStubs || f) break;
					h = {
						t: "z",
						v: void 0
					}, v = e[0].c == -1 ? v + 1 : e[0].c, s.dense ? (c["!data"][_] || (c["!data"][_] = []), c["!data"][_][v] = h) : c[J(v) + x] = h, u.s.r > m.r && (u.s.r = m.r), u.s.c > v && (u.s.c = v), u.e.r < m.r && (u.e.r = m.r), u.e.c < v && (u.e.c = v), N &&= (N.type == "XLDAPR" && (h.D = !0), void 0), P &&= void 0;
					break;
				case 176:
					C.push(e);
					break;
				case 49:
					N = ((s.xlmeta || {}).Cell || [])[e - 1];
					break;
				case 494:
					var ne = r["!id"][e.relId];
					for (ne ? (e.Target = ne.Target, e.loc && (e.Target += "#" + e.loc), e.Rel = ne) : e.relId == "" && (e.Target = "#" + e.loc), _ = e.rfx.s.r; _ <= e.rfx.e.r; ++_) for (v = e.rfx.s.c; v <= e.rfx.e.c; ++v) s.dense ? (c["!data"][_] || (c["!data"][_] = []), c["!data"][_][v] || (c["!data"][_][v] = {
						t: "z",
						v: void 0
					}), c["!data"][_][v].l = e) : (y = J(v) + rm(_), c[y] || (c[y] = {
						t: "z",
						v: void 0
					}), c[y].l = e);
					break;
				case 426:
					if (!s.cellFormula) break;
					E.push(e), S = s.dense ? c["!data"][_][v] : c[J(v) + x], S.f = _3(e[1], u, {
						r: m.r,
						c: v
					}, O, s), S.F = X(e[0]);
					break;
				case 427:
					if (!s.cellFormula) break;
					D[Y(e[0].s)] = e[1], S = s.dense ? c["!data"][_][v] : c[J(v) + x], S.f = _3(e[1], u, {
						r: m.r,
						c: v
					}, O, s);
					break;
				case 60:
					if (!s.cellStyles) break;
					for (; e.e >= e.s;) A[e.e--] = {
						width: e.w / 256,
						hidden: !!(e.flags & 1),
						level: e.level
					}, M || (M = !0, t2(e.w / 256)), n2(A[e.e + 1]);
					break;
				case 551:
					e && (c["!legrel"] = e);
					break;
				case 161:
					c["!autofilter"] = { ref: X(e) };
					break;
				case 476:
					c["!margins"] = e;
					break;
				case 147:
					i.Sheets[n] || (i.Sheets[n] = {}), e.name && (i.Sheets[n].CodeName = e.name), (e.above || e.left) && (c["!outline"] = {
						above: e.above,
						left: e.left
					});
					break;
				case 137:
					i.Views ||= [{}], i.Views[0] || (i.Views[0] = {}), e.RTL && (i.Views[0].RTL = !0);
					break;
				case 485:
				case 64:
				case 1053:
				case 151:
				case 152:
				case 175:
				case 644:
				case 625:
				case 562:
				case 396:
				case 1112:
				case 1146:
				case 471:
				case 1050:
				case 649:
				case 1105:
				case 589:
				case 607:
				case 564:
				case 1055:
				case 168:
				case 174:
				case 1180:
				case 499:
				case 507:
				case 550:
				case 171:
				case 167:
				case 1177:
				case 169:
				case 1181:
				case 552:
				case 661:
				case 639:
				case 478:
				case 537:
				case 477:
				case 536:
				case 1103:
				case 680:
				case 1104:
				case 1024:
				case 663:
				case 535:
				case 678:
				case 504:
				case 1043:
				case 428:
				case 170:
				case 3072:
				case 50:
				case 2070:
				case 1045: break;
				case 35:
					f = !0;
					break;
				case 36:
					f = !1;
					break;
				case 37:
					d.push(k), f = !0;
					break;
				case 38:
					d.pop(), f = !1;
					break;
				default: if (!t.T && (!f || s.WTF)) throw Error("Unexpected record 0x" + k.toString(16));
			}
		}, s), delete s.supbooks, delete s["!row"], !c["!ref"] && (u.s.r < 2e6 || l && (l.e.r > 0 || l.e.c > 0 || l.s.r > 0 || l.s.c > 0)) && (c["!ref"] = X(l || u)), s.sheetRows && c["!ref"]) {
			var F = cm(c["!ref"]);
			s.sheetRows <= +F.e.r && (F.e.r = s.sheetRows - 1, F.e.r > u.e.r && (F.e.r = u.e.r), F.e.r < F.s.r && (F.s.r = F.e.r), F.e.c > u.e.c && (F.e.c = u.e.c), F.e.c < F.s.c && (F.s.c = F.e.c), c["!fullref"] = c["!ref"], c["!ref"] = X(F));
		}
		return C.length > 0 && (c["!merges"] = C), A.length > 0 && (c["!cols"] = A), j.length > 0 && (c["!rows"] = j), r["!id"][c["!legrel"]] && (c["!legdrawel"] = r["!id"][c["!legrel"]]), c;
	}(e, r, n, i, a, o, s) : function(e, t, n, r, i, a, o) {
		if (!e) return e;
		r ||= { "!id": {} }, ai != null && t.dense == null && (t.dense = ai);
		var s = {};
		t.dense && (s["!data"] = []);
		var c = {
			s: {
				r: 2e6,
				c: 2e6
			},
			e: {
				r: 0,
				c: 0
			}
		}, l = "", u = "", d = rl(e, "sheetData");
		d ? (l = e.slice(0, d.index), u = e.slice(d.index + d[0].length)) : l = u = e;
		var f = l.match(rb);
		f ? ib(f[0], s, i, n) : (f = rl(l, "sheetPr")) && function(e, t, n, r, i) {
			ib(e.slice(0, e.indexOf(">")), n, r, i);
		}(f[0], f[1] || "", s, i, n, o, a);
		var p = (l.match(/<(?:\w*:)?dimension/) || { index: -1 }).index;
		if (p > 0) {
			var m = l.slice(p, p + 50).match(_6);
			m && !(t && t.nodim) && function(e, t) {
				var n = cm(t);
				n.s.r <= n.e.r && n.s.c <= n.e.c && n.s.r >= 0 && n.s.c >= 0 && (e["!ref"] = X(n));
			}(s, m[1]);
		}
		var h = rl(l, "sheetViews");
		h && h[1] && function(e, t) {
			t.Views ||= [{}], (e.match(ab) || []).forEach(function(e, n) {
				var r = K(e);
				t.Views[n] || (t.Views[n] = {}), +r.zoomScale && (t.Views[n].zoom = +r.zoomScale), r.rightToLeft && pu(r.rightToLeft) && (t.Views[n].RTL = !0);
			});
		}(h[1], i);
		var g = [];
		if (t.cellStyles) {
			var _ = l.match(eb);
			_ && function(e, t) {
				for (var n = !1, r = 0; r != t.length; ++r) {
					var i = K(t[r], !0);
					i.hidden &&= pu(i.hidden);
					var a = parseInt(i.min, 10) - 1, o = parseInt(i.max, 10) - 1;
					for (i.outlineLevel && (i.level = +i.outlineLevel || 0), delete i.min, delete i.max, i.width = +i.width, !n && i.width && (n = !0, t2(i.width)), n2(i); a <= o;) e[a++] = ac(i);
				}
			}(g, _);
		}
		d && ob(d[1], s, t, c, a, o, i);
		var v = u.match(tb);
		v && (s["!autofilter"] = function(e) {
			return { ref: (e.match(/ref="([^"]*)"/) || [])[1] };
		}(v[0]));
		var y = [], b = u.match(h6);
		if (b) for (p = 0; p != b.length; ++p) y[p] = cm(b[p].slice(b[p].indexOf("=") + 2));
		var x = u.match(g6);
		x && function(e, t, n) {
			for (var r = e["!data"] != null, i = 0; i != t.length; ++i) {
				var a = K(ed(t[i]), !0);
				if (!a.ref) return;
				var o = ((n || {})["!id"] || [])[a.id];
				o ? (a.Target = o.Target, a.location && (a.Target += "#" + q(a.location))) : (a.Target = "#" + q(a.location), o = {
					Target: a.Target,
					TargetMode: "Internal"
				}), a.Rel = o, a.tooltip && (a.Tooltip = a.tooltip, delete a.tooltip);
				for (var s = cm(a.ref), c = s.s.r; c <= s.e.r; ++c) for (var l = s.s.c; l <= s.e.c; ++l) {
					var u = J(l) + rm(c);
					r ? (e["!data"][c] || (e["!data"][c] = []), e["!data"][c][l] || (e["!data"][c][l] = {
						t: "z",
						v: void 0
					}), e["!data"][c][l].l = a) : (e[u] || (e[u] = {
						t: "z",
						v: void 0
					}), e[u].l = a);
				}
			}
		}(s, x, r);
		var S = u.match(nb);
		S && (s["!margins"] = function(e) {
			var t = {};
			return [
				"left",
				"right",
				"top",
				"bottom",
				"header",
				"footer"
			].forEach(function(n) {
				e[n] && (t[n] = parseFloat(e[n]));
			}), t;
		}(K(S[0])));
		var C;
		if ((C = u.match(/legacyDrawing r:id="(.*?)"/)) && (s["!legrel"] = C[1]), t && t.nodim && (c.s.c = c.s.r = 0), !s["!ref"] && c.e.c >= c.s.c && c.e.r >= c.s.r && (s["!ref"] = X(c)), t.sheetRows > 0 && s["!ref"]) {
			var w = cm(s["!ref"]);
			t.sheetRows <= +w.e.r && (w.e.r = t.sheetRows - 1, w.e.r > c.e.r && (w.e.r = c.e.r), w.e.r < w.s.r && (w.s.r = w.e.r), w.e.c > c.e.c && (w.e.c = c.e.c), w.e.c < w.s.c && (w.s.c = w.e.c), s["!fullref"] = s["!ref"], s["!ref"] = X(w));
		}
		return g.length > 0 && (s["!cols"] = g), y.length > 0 && (s["!merges"] = y), r["!id"][s["!legrel"]] && (s["!legdrawel"] = r["!id"][s["!legrel"]]), s;
	}(e, r, n, i, a, o, s);
}
function r8(e, t, n, r, i, a, o, s) {
	return t.slice(-4) === ".bin" ? function(e, t, n, r, i) {
		if (!e) return e;
		r ||= { "!id": {} };
		var a = {
			"!type": "chart",
			"!drawel": null,
			"!rel": ""
		}, o = [], s = !1;
		return mp(e, function(e, r, c) {
			switch (c) {
				case 550:
					a["!rel"] = e;
					break;
				case 651:
					i.Sheets[n] || (i.Sheets[n] = {}), e.name && (i.Sheets[n].CodeName = e.name);
					break;
				case 562:
				case 652:
				case 669:
				case 679:
				case 551:
				case 552:
				case 476:
				case 3072: break;
				case 35:
					s = !0;
					break;
				case 36:
					s = !1;
					break;
				case 37:
					o.push(c);
					break;
				case 38:
					o.pop();
					break;
				default: if (r.T > 0) o.push(c);
				else if (r.T < 0) o.pop();
				else if (!s || t.WTF) throw Error("Unexpected record 0x" + c.toString(16));
			}
		}, t), r["!id"][a["!rel"]] && (a["!drawel"] = r["!id"][a["!rel"]]), a;
	}(e, r, n, i, a, o, s) : function(e, t, n, r, i) {
		if (!e) return e;
		r ||= { "!id": {} };
		var a = {
			"!type": "chart",
			"!drawel": null,
			"!rel": ""
		}, o, s = e.match(rb);
		return s && ib(s[0], a, i, n), (o = e.match(/drawing r:id="(.*?)"/)) && (a["!rel"] = o[1]), r["!id"][a["!rel"]] && (a["!drawel"] = r["!id"][a["!rel"]]), a;
	}(e, r, n, i, a, o, s);
}
function i8(e, t, n, r, i, a, o, s) {
	return t.slice(-4), { "!type": "macro" };
}
function a8(e, t, n, r, i, a, o, s) {
	return t.slice(-4), { "!type": "dialog" };
}
function o8(e, t, n) {
	return t.slice(-4) === ".bin" ? function(e, t) {
		var n = [], r = !1;
		return mp(e, function(e, i, a) {
			switch (a) {
				case 159:
					n.Count = e[0], n.Unique = e[1];
					break;
				case 19:
					n.push(e);
					break;
				case 160: return !0;
				case 35:
					r = !0;
					break;
				case 36:
					r = !1;
					break;
				default: if (i.T, !r || t.WTF) throw Error("Unexpected record 0x" + a.toString(16));
			}
		}), n;
	}(e, n) : function(e, t) {
		var n = [], r = "";
		if (!e) return n;
		var i = rl(e, "sst");
		if (i) {
			r = i[1].replace(cv, "").split(lv);
			for (var a = 0; a != r.length; ++a) {
				var o = sv(r[a].trim(), t);
				o != null && (n[n.length] = o);
			}
			i = K(i[0].slice(0, i[0].indexOf(">"))), n.Count = i.count, n.Unique = i.uniqueCount;
		}
		return n;
	}(e, n);
}
function s8(e, t, n) {
	return t.slice(-4) === ".bin" ? function(e, t) {
		var n = [], r = [], i = {}, a = !1;
		return mp(e, function(e, o, s) {
			switch (s) {
				case 632:
					r.push(e);
					break;
				case 635:
					i = e;
					break;
				case 637:
					i.t = e.t, i.h = e.h, i.r = e.r;
					break;
				case 636:
					if (i.author = r[i.iauthor], delete i.iauthor, t.sheetRows && i.rfx && t.sheetRows <= i.rfx.r) break;
					i.t || (i.t = ""), delete i.rfx, n.push(i);
					break;
				case 3072: break;
				case 35:
					a = !0;
					break;
				case 36:
					a = !1;
					break;
				case 37:
				case 38: break;
				default: if (!o.T && (!a || t.WTF)) throw Error("Unexpected record 0x" + s.toString(16));
			}
		}), n;
	}(e, n) : function(e, t) {
		if (e.match(/<(?:\w+:)?comments *\/>/)) return [];
		var n = [], r = [], i = rl(e, "authors");
		i && i[1] && i[1].split(/<\/\w*:?author>/).forEach(function(e) {
			if (e !== "" && e.trim() !== "") {
				var t = e.match(/<(?:\w+:)?author[^<>]*>(.*)/);
				t && n.push(t[1]);
			}
		});
		var a = rl(e, "commentList");
		return a && a[1] && a[1].split(/<\/\w*:?comment>/).forEach(function(e) {
			if (e !== "" && e.trim() !== "") {
				var i = e.match(/<(?:\w+:)?comment[^<>]*>/);
				if (i) {
					var a = K(i[0]), o = {
						author: a.authorId && n[a.authorId] || "sheetjsghost",
						ref: a.ref,
						guid: a.guid
					}, s = om(a.ref);
					if (!(t.sheetRows && t.sheetRows <= s.r)) {
						var c = rl(e, "text"), l = !!c && !!c[1] && sv(c[1]) || {
							r: "",
							t: "",
							h: ""
						};
						o.r = l.r, l.r == "<t></t>" && (l.t = l.h = ""), o.t = (l.t || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n"), t.cellHTML && (o.h = l.h), r.push(o);
					}
				}
			}
		}), r;
	}(e, n);
}
function c8(e, t, n, r) {
	if (n.slice(-4) === ".bin") return function(e, t, n, r) {
		if (!e) return e;
		var i = r || {}, a = !1;
		mp(e, function(e, t, n) {
			switch (n) {
				case 359:
				case 363:
				case 364:
				case 366:
				case 367:
				case 368:
				case 369:
				case 370:
				case 371:
				case 472:
				case 577:
				case 578:
				case 579:
				case 580:
				case 581:
				case 582:
				case 583:
				case 584:
				case 585:
				case 586:
				case 587: break;
				case 35:
					a = !0;
					break;
				case 36:
					a = !1;
					break;
				default: if (!t.T && (!a || i.WTF)) throw Error("Unexpected record 0x" + n.toString(16));
			}
		}, i);
	}(e, t, n, r);
}
var l8 = /\b((?:\w+:)?[\w]+)=((?:")([^"]*)(?:")|(?:')([^']*)(?:'))/g, u8 = /\b((?:\w+:)?[\w]+)=((?:")(?:[^"]*)(?:")|(?:')(?:[^']*)(?:'))/;
function d8(e, t) {
	var n = e.split(/\s+/), r = [];
	if (t || (r[0] = n[0]), n.length === 1) return r;
	var i = e.match(l8), a, o, s;
	if (i) for (s = 0; s != i.length; ++s) a = i[s].match(u8), (o = a[1].indexOf(":")) === -1 ? r[a[1]] = a[2].slice(1, a[2].length - 1) : r[a[1].slice(0, 6) === "xmlns:" ? "xmlns" + a[1].slice(6) : a[1].slice(o + 1)] = a[2].slice(1, a[2].length - 1);
	return r;
}
function f8(e) {
	var t = e.split(/\s+/), n = {};
	if (t.length === 1) return n;
	var r = e.match(l8), i, a, o;
	if (r) for (o = 0; o != r.length; ++o) i = r[o].match(u8), (a = i[1].indexOf(":")) === -1 ? n[i[1]] = i[2].slice(1, i[2].length - 1) : n[i[1].slice(0, 6) === "xmlns:" ? "xmlns" + i[1].slice(6) : i[1].slice(a + 1)] = i[2].slice(1, i[2].length - 1);
	return n;
}
var p8;
function m8(e, t, n) {
	var r = p8[e] || q(e);
	return r === "General" ? _a(t) : ns(r, t, { date1904: !!n });
}
function h8(e, t, n, r) {
	var i = r;
	switch ((n[0].match(/dt:dt="([\w.]+)"/) || ["", ""])[1]) {
		case "boolean":
			i = pu(r);
			break;
		case "i2":
		case "int":
			i = parseInt(r, 10);
			break;
		case "r4":
		case "float":
			i = parseFloat(r);
			break;
		case "date":
		case "dateTime.tz":
			i = rc(r);
			break;
		case "i8":
		case "string":
		case "fixed":
		case "uuid":
		case "bin.base64": break;
		default: throw Error("bad custprop:" + n[0]);
	}
	e[q(t)] = i;
}
function g8(e, t, n) {
	if (n.cellStyles && t.Interior) {
		var r = t.Interior;
		r.Pattern && (r.patternType = o2[r.Pattern] || r.Pattern);
	}
	e[t.ID] = t;
}
function _8(e, t, n, r, i, a, o, s, c, l, u) {
	var d = "General", f = r.StyleID, p = {};
	l ||= {};
	var m = [], h = 0;
	for (f === void 0 && s && (f = s.StyleID), f === void 0 && o && (f = o.StyleID); a[f] !== void 0;) {
		var g = a[f];
		if (g.nf && (d = g.nf), g.Interior && m.push(g.Interior), !g.Parent) break;
		f = g.Parent;
	}
	switch (n.Type) {
		case "Boolean":
			r.t = "b", r.v = pu(e);
			break;
		case "String":
			r.t = "s", r.r = fu(q(e)), r.v = e.indexOf("<") > -1 ? q(t || e).replace(/<[^<>]*>/g, "") : r.r;
			break;
		case "DateTime": e.slice(-1) != "Z" && (e += "Z"), r.v = hs(rc(e, u), u), r.v !== r.v && (r.v = q(e)), d && d != "General" || (d = "yyyy-mm-dd");
		case "Number":
			r.v === void 0 && (r.v = +e), r.t ||= "n";
			break;
		case "Error":
			r.t = "e", r.v = rg[e], l.cellText !== !1 && (r.w = e);
			break;
		default: e == "" && t == "" ? r.t = "z" : (r.t = "s", r.v = fu(t || e));
	}
	if (function(e, t, n, r) {
		if (e.t !== "z") {
			if (!n || n.cellText !== !1) try {
				e.w = e.t === "e" ? e.w || ng[e.v] : t === "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.v.toString(10) : ga(e.v) : _a(e.v) : m8(t || "General", e.v, r);
			} catch (e) {
				if (n.WTF) throw e;
			}
			try {
				var i = p8[t] || t || "General";
				if (n.cellNF && (e.z = i), n.cellDates && e.t == "n" && _o(i)) {
					var a = ma(e.v + (r ? 1462 : 0));
					a && (e.t = "d", e.v = new Date(Date.UTC(a.y, a.m - 1, a.d, a.H, a.M, a.S, a.u)));
				}
			} catch (e) {
				if (n.WTF) throw e;
			}
		}
	}(r, d, l, u), l.cellFormula !== !1) {
		if (r.Formula) {
			var _ = q(r.Formula);
			_.charCodeAt(0) == 61 && (_ = _.slice(1)), r.f = i4(_, i), delete r.Formula, r.ArrayRange == "RC" ? r.F = i4("RC:RC", i) : r.ArrayRange && (r.F = i4(r.ArrayRange, i), c.push([cm(r.F), r.F]));
		} else for (h = 0; h < c.length; ++h) i.r >= c[h][0].s.r && i.r <= c[h][0].e.r && i.c >= c[h][0].s.c && i.c <= c[h][0].e.c && (r.F = c[h][1]);
	}
	l.cellStyles && (m.forEach(function(e) {
		!p.patternType && e.patternType && (p.patternType = e.patternType);
	}), r.s = p), r.StyleID !== void 0 && (r.ixfe = r.StyleID);
}
function ex(e) {
	return ig.indexOf("_xlnm." + e) > -1 ? "_xlnm." + e : e;
}
function tx(e) {
	e.t = e.v || "", e.t = e.t.replace(/\r\n/g, "\n").replace(/\r/g, "\n"), e.v = e.w = e.ixfe = void 0;
}
function nx(e, t) {
	var n = t || {};
	rs();
	var r = ni(cd(e));
	(n.type == "binary" || n.type == "array" || n.type == "base64") && (r = ed(r));
	var i = r.slice(0, 1024).toLowerCase(), a = !1;
	if (((i = i.replace(/".*?"/g, "")).indexOf(">") & 1023) > Math.min(i.indexOf(",") & 1023, i.indexOf(";") & 1023)) {
		var o = ac(n);
		return o.type = "string", ev.to_workbook(r, o);
	}
	if (i.indexOf("<?xml") == -1 && [
		"html",
		"table",
		"head",
		"meta",
		"script",
		"style",
		"div"
	].forEach(function(e) {
		i.indexOf("<" + e) >= 0 && (a = !0);
	}), a) return function(e, t) {
		var n = ol(e, "table");
		if (!n || n.length == 0) throw Error("Invalid HTML: could not find <table>");
		if (n.length == 1) {
			var r = dm(px(n[0], t), t);
			return r.bookType = "html", r;
		}
		var i = o9();
		return n.forEach(function(e, n) {
			s9(i, px(e, t), "Sheet" + (n + 1));
		}), i.bookType = "html", i;
	}(r, n);
	p8 = {
		"General Number": "General",
		"General Date": U[22],
		"Long Date": "dddd, mmmm dd, yyyy",
		"Medium Date": U[15],
		"Short Date": U[14],
		"Long Time": U[19],
		"Medium Time": U[18],
		"Short Time": U[20],
		Currency: "\"$\"#,##0.00_);[Red]\\(\"$\"#,##0.00\\)",
		Fixed: U[2],
		Standard: U[4],
		Percent: U[10],
		Scientific: U[11],
		"Yes/No": "\"Yes\";\"Yes\";\"No\";@",
		"True/False": "\"True\";\"True\";\"False\";@",
		"On/Off": "\"Yes\";\"Yes\";\"No\";@"
	};
	var s, c = [], l;
	ai != null && n.dense == null && (n.dense = ai);
	var u = {}, d = [], f = {}, p = "";
	n.dense && (f["!data"] = []);
	var m = {}, h = {}, g = d8("<Data ss:Type=\"String\">"), _ = 0, v = 0, y = 0, b = {
		s: {
			r: 2e6,
			c: 2e6
		},
		e: {
			r: 0,
			c: 0
		}
	}, x = {}, S = {}, C = "", w = 0, T = [], E = {}, D = {}, O = 0, k = [], A = [], j = {}, M = [], N, P = !1, ee = [], F = [], te = {}, ne = 0, I = 0, L = {
		Sheets: [],
		WBProps: { date1904: !1 }
	}, re = {};
	ld.lastIndex = 0, r = el(r, "<!--", "-->");
	for (var R = ""; s = ld.exec(r);) switch (s[3] = (R = s[3]).toLowerCase()) {
		case "data":
			if (R == "data") {
				if (s[1] === "/") {
					if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
				} else s[0].charAt(s[0].length - 2) !== "/" && c.push([s[3], !0]);
				break;
			}
			if (c[c.length - 1][1]) break;
			s[1] === "/" ? _8(r.slice(_, s.index), C, g, c[c.length - 1][0] == "comment" ? j : m, {
				c: v,
				r: y
			}, x, M[v], h, ee, n, L.WBProps.date1904) : (C = "", g = d8(s[0]), _ = s.index + s[0].length);
			break;
		case "cell":
			if (s[1] === "/") {
				if (A.length > 0 && (m.c = A), (!n.sheetRows || n.sheetRows > y) && m.v !== void 0 && (n.dense ? (f["!data"][y] || (f["!data"][y] = []), f["!data"][y][v] = m) : f[J(v) + rm(y)] = m), m.HRef && (m.l = { Target: q(m.HRef) }, m.HRefScreenTip && (m.l.Tooltip = m.HRefScreenTip), delete m.HRef, delete m.HRefScreenTip), (m.MergeAcross || m.MergeDown) && (ne = v + (parseInt(m.MergeAcross, 10) | 0), I = y + (parseInt(m.MergeDown, 10) | 0), ne > v || I > y) && T.push({
					s: {
						c: v,
						r: y
					},
					e: {
						c: ne,
						r: I
					}
				}), !n.sheetStubs) m.MergeAcross ? v = ne + 1 : ++v;
				else if (m.MergeAcross || m.MergeDown) {
					for (var ie = v; ie <= ne; ++ie) for (var ae = y; ae <= I; ++ae) (ie > v || ae > y) && (n.dense ? (f["!data"][ae] || (f["!data"][ae] = []), f["!data"][ae][ie] = { t: "z" }) : f[J(ie) + rm(ae)] = { t: "z" });
					v = ne + 1;
				} else ++v;
			} else (m = f8(s[0])).Index && (v = m.Index - 1), v < b.s.c && (b.s.c = v), v > b.e.c && (b.e.c = v), s[0].slice(-2) === "/>" && ++v, A = [];
			break;
		case "row":
			s[1] === "/" || s[0].slice(-2) === "/>" ? (y < b.s.r && (b.s.r = y), y > b.e.r && (b.e.r = y), s[0].slice(-2) === "/>" && (h = d8(s[0])).Index && (y = h.Index - 1), v = 0, ++y) : ((h = d8(s[0])).Index && (y = h.Index - 1), te = {}, (h.AutoFitHeight == "0" || h.Height) && (te.hpx = parseInt(h.Height, 10), te.hpt = i2(te.hpx), F[y] = te), h.Hidden == "1" && (te.hidden = !0, F[y] = te));
			break;
		case "worksheet":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
				d.push(p), b.s.r <= b.e.r && b.s.c <= b.e.c && (f["!ref"] = X(b), n.sheetRows && n.sheetRows <= b.e.r && (f["!fullref"] = f["!ref"], b.e.r = n.sheetRows - 1, f["!ref"] = X(b))), T.length && (f["!merges"] = T), M.length > 0 && (f["!cols"] = M), F.length > 0 && (f["!rows"] = F), u[p] = f;
			} else b = {
				s: {
					r: 2e6,
					c: 2e6
				},
				e: {
					r: 0,
					c: 0
				}
			}, y = v = 0, c.push([s[3], !1]), l = d8(s[0]), p = q(l.Name), f = {}, n.dense && (f["!data"] = []), T = [], ee = [], F = [], re = {
				name: p,
				Hidden: 0
			}, L.Sheets.push(re);
			break;
		case "table":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else s[0].slice(-2) == "/>" || (c.push([s[3], !1]), M = [], P = !1);
			break;
		case "style":
			s[1] === "/" ? g8(x, S, n) : S = d8(s[0]);
			break;
		case "numberformat":
			S.nf = q(d8(s[0]).Format || "General"), p8[S.nf] && (S.nf = p8[S.nf]);
			for (var z = 0; z != 392 && U[z] != S.nf; ++z);
			if (z == 392) {
				for (z = 57; z != 392; ++z) if (U[z] == null) {
					ss(S.nf, z);
					break;
				}
			}
			break;
		case "column":
			if (c[c.length - 1][0] !== "table" || s[1] === "/") break;
			if ((N = d8(s[0])).Hidden && (N.hidden = !0, delete N.Hidden), N.Width && (N.wpx = parseInt(N.Width, 10)), !P && N.wpx > 10) {
				P = !0, my = dy;
				for (var oe = 0; oe < M.length; ++oe) M[oe] && n2(M[oe]);
			}
			P && n2(N), M[N.Index - 1 || M.length] = N;
			for (var B = 0; B < +N.Span; ++B) M[M.length] = ac(N);
			break;
		case "namedrange":
			if (s[1] === "/") break;
			L.Names ||= [];
			var se = K(s[0]), V = {
				Name: ex(se.Name),
				Ref: i4(se.RefersTo.slice(1), {
					r: 0,
					c: 0
				})
			};
			L.Sheets.length > 0 && (V.Sheet = L.Sheets.length - 1), L.Names.push(V);
			break;
		case "namedcell":
		case "b":
		case "i":
		case "u":
		case "s":
		case "em":
		case "h2":
		case "h3":
		case "sub":
		case "sup":
		case "span":
		case "alignment":
		case "borders":
		case "border": break;
		case "font":
			if (s[0].slice(-2) === "/>") break;
			s[1] === "/" ? C += r.slice(w, s.index) : w = s.index + s[0].length;
			break;
		case "interior":
			if (!n.cellStyles) break;
			S.Interior = d8(s[0]);
			break;
		case "protection": break;
		case "author":
		case "title":
		case "description":
		case "created":
		case "keywords":
		case "subject":
		case "category":
		case "company":
		case "lastauthor":
		case "lastsaved":
		case "lastprinted":
		case "version":
		case "revision":
		case "totaltime":
		case "hyperlinkbase":
		case "manager":
		case "contentstatus":
		case "identifier":
		case "language":
		case "appname":
			if (s[0].slice(-2) === "/>") break;
			s[1] === "/" ? _g(E, R, r.slice(O, s.index)) : O = s.index + s[0].length;
			break;
		case "paragraphs": break;
		case "styles":
		case "workbook":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else c.push([s[3], !1]);
			break;
		case "comment":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
				tx(j), A.push(j);
			} else c.push([s[3], !1]), l = d8(s[0]), pu(l.ShowAlways || "0") || (A.hidden = !0), j = { a: l.Author };
			break;
		case "autofilter":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else if (s[0].charAt(s[0].length - 2) !== "/") {
				var ce = d8(s[0]);
				f["!autofilter"] = { ref: i4(ce.Range).replace(/\$/g, "") }, c.push([s[3], !0]);
			}
			break;
		case "name": break;
		case "datavalidation":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else s[0].charAt(s[0].length - 2) !== "/" && c.push([s[3], !0]);
			break;
		case "pixelsperinch": break;
		case "componentoptions":
		case "documentproperties":
		case "customdocumentproperties":
		case "officedocumentsettings":
		case "pivottable":
		case "pivotcache":
		case "names":
		case "mapinfo":
		case "pagebreaks":
		case "querytable":
		case "sorting":
		case "schema":
		case "conditionalformatting":
		case "smarttagtype":
		case "smarttags":
		case "excelworkbook":
		case "workbookoptions":
		case "worksheetoptions":
			if (s[1] === "/") {
				if ((l = c.pop())[0] !== s[3]) throw Error("Bad state: " + l.join("|"));
			} else s[0].charAt(s[0].length - 2) !== "/" && c.push([s[3], !0]);
			break;
		case "null": break;
		default:
			if (c.length == 0 && s[3] == "document" || c.length == 0 && s[3] == "uof") return r5(r, n);
			var le = !0;
			switch (c[c.length - 1][0]) {
				case "officedocumentsettings":
					switch (s[3]) {
						case "allowpng":
						case "removepersonalinformation":
						case "downloadcomponents":
						case "locationofcomponents":
						case "colors":
						case "color":
						case "index":
						case "rgb":
						case "targetscreensize":
						case "readonlyrecommended": break;
						default: le = !1;
					}
					break;
				case "componentoptions":
					switch (s[3]) {
						case "toolbar":
						case "hideofficelogo":
						case "spreadsheetautofit":
						case "label":
						case "caption":
						case "maxheight":
						case "maxwidth":
						case "nextsheetnumber": break;
						default: le = !1;
					}
					break;
				case "excelworkbook":
					switch (s[3]) {
						case "date1904":
							L.WBProps.date1904 = !0;
							break;
						case "hidehorizontalscrollbar":
						case "hideverticalscrollbar":
						case "hideworkbooktabs":
						case "windowheight":
						case "windowwidth":
						case "windowtopx":
						case "windowtopy":
						case "tabratio":
						case "protectstructure":
						case "protectwindow":
						case "protectwindows":
						case "activesheet":
						case "displayinknotes":
						case "firstvisiblesheet":
						case "supbook":
						case "sheetname":
						case "sheetindex":
						case "sheetindexfirst":
						case "sheetindexlast":
						case "dll":
						case "acceptlabelsinformulas":
						case "donotsavelinkvalues":
						case "iteration":
						case "maxiterations":
						case "maxchange":
						case "path":
						case "xct":
						case "count":
						case "selectedsheets":
						case "calculation":
						case "uncalced":
						case "startupprompt":
						case "crn":
						case "externname":
						case "formula":
						case "colfirst":
						case "collast":
						case "wantadvise":
						case "boolean":
						case "error":
						case "text":
						case "ole":
						case "noautorecover":
						case "publishobjects":
						case "donotcalculatebeforesave":
						case "number":
						case "refmoder1c1":
						case "embedsavesmarttags": break;
						default: le = !1;
					}
					break;
				case "workbookoptions":
					switch (s[3]) {
						case "owcversion":
						case "height":
						case "width": break;
						default: le = !1;
					}
					break;
				case "worksheetoptions":
					switch (s[3]) {
						case "visible":
							if (s[0].slice(-2) !== "/>") {
								if (s[1] === "/") switch (r.slice(O, s.index)) {
									case "SheetHidden":
										re.Hidden = 1;
										break;
									case "SheetVeryHidden": re.Hidden = 2;
								}
								else O = s.index + s[0].length;
							}
							break;
						case "header":
							f["!margins"] || p6(f["!margins"] = {}, "xlml"), isNaN(+K(s[0]).Margin) || (f["!margins"].header = +K(s[0]).Margin);
							break;
						case "footer":
							f["!margins"] || p6(f["!margins"] = {}, "xlml"), isNaN(+K(s[0]).Margin) || (f["!margins"].footer = +K(s[0]).Margin);
							break;
						case "pagemargins":
							var ue = K(s[0]);
							f["!margins"] || p6(f["!margins"] = {}, "xlml"), isNaN(+ue.Top) || (f["!margins"].top = +ue.Top), isNaN(+ue.Left) || (f["!margins"].left = +ue.Left), isNaN(+ue.Right) || (f["!margins"].right = +ue.Right), isNaN(+ue.Bottom) || (f["!margins"].bottom = +ue.Bottom);
							break;
						case "displayrighttoleft":
							L.Views ||= [], L.Views[0] || (L.Views[0] = {}), L.Views[0].RTL = !0;
							break;
						case "freezepanes":
						case "frozennosplit":
						case "splithorizontal":
						case "splitvertical":
						case "donotdisplaygridlines":
						case "activerow":
						case "activecol":
						case "toprowbottompane":
						case "leftcolumnrightpane":
						case "unsynced":
						case "print":
						case "printerrors":
						case "panes":
						case "scale":
						case "pane":
						case "number":
						case "layout":
						case "pagesetup":
						case "selected":
						case "protectobjects":
						case "enableselection":
						case "protectscenarios":
						case "validprinterinfo":
						case "horizontalresolution":
						case "verticalresolution":
						case "numberofcopies":
						case "activepane":
						case "toprowvisible":
						case "leftcolumnvisible":
						case "fittopage":
						case "rangeselection":
						case "papersizeindex":
						case "pagelayoutzoom":
						case "pagebreakzoom":
						case "filteron":
						case "fitwidth":
						case "fitheight":
						case "commentslayout":
						case "zoom":
						case "lefttoright":
						case "gridlines":
						case "allowsort":
						case "allowfilter":
						case "allowinsertrows":
						case "allowdeleterows":
						case "allowinsertcols":
						case "allowdeletecols":
						case "allowinserthyperlinks":
						case "allowformatcells":
						case "allowsizecols":
						case "allowsizerows": break;
						case "nosummaryrowsbelowdetail":
							f["!outline"] || (f["!outline"] = {}), f["!outline"].above = !0;
							break;
						case "tabcolorindex":
						case "donotdisplayheadings":
						case "showpagelayoutzoom": break;
						case "nosummarycolumnsrightdetail":
							f["!outline"] || (f["!outline"] = {}), f["!outline"].left = !0;
							break;
						case "blackandwhite":
						case "donotdisplayzeros":
						case "displaypagebreak":
						case "rowcolheadings":
						case "donotdisplayoutline":
						case "noorientation":
						case "allowusepivottables":
						case "zeroheight":
						case "viewablerange":
						case "selection":
						case "protectcontents": break;
						default: le = !1;
					}
					break;
				case "pivottable":
				case "pivotcache":
					switch (s[3]) {
						case "immediateitemsondrop":
						case "showpagemultipleitemlabel":
						case "compactrowindent":
						case "location":
						case "pivotfield":
						case "orientation":
						case "layoutform":
						case "layoutsubtotallocation":
						case "layoutcompactrow":
						case "position":
						case "pivotitem":
						case "datatype":
						case "datafield":
						case "sourcename":
						case "parentfield":
						case "ptlineitems":
						case "ptlineitem":
						case "countofsameitems":
						case "item":
						case "itemtype":
						case "ptsource":
						case "cacheindex":
						case "consolidationreference":
						case "filename":
						case "reference":
						case "nocolumngrand":
						case "norowgrand":
						case "blanklineafteritems":
						case "hidden":
						case "subtotal":
						case "basefield":
						case "mapchilditems":
						case "function":
						case "refreshonfileopen":
						case "printsettitles":
						case "mergelabels":
						case "defaultversion":
						case "refreshname":
						case "refreshdate":
						case "refreshdatecopy":
						case "versionlastrefresh":
						case "versionlastupdate":
						case "versionupdateablemin":
						case "versionrefreshablemin":
						case "calculation": break;
						default: le = !1;
					}
					break;
				case "pagebreaks":
					switch (s[3]) {
						case "colbreaks":
						case "colbreak":
						case "rowbreaks":
						case "rowbreak":
						case "colstart":
						case "colend":
						case "rowend": break;
						default: le = !1;
					}
					break;
				case "autofilter":
					switch (s[3]) {
						case "autofiltercolumn":
						case "autofiltercondition":
						case "autofilterand":
						case "autofilteror": break;
						default: le = !1;
					}
					break;
				case "querytable":
					switch (s[3]) {
						case "id":
						case "autoformatfont":
						case "autoformatpattern":
						case "querysource":
						case "querytype":
						case "enableredirections":
						case "refreshedinxl9":
						case "urlstring":
						case "htmltables":
						case "connection":
						case "commandtext":
						case "refreshinfo":
						case "notitles":
						case "nextid":
						case "columninfo":
						case "overwritecells":
						case "donotpromptforfile":
						case "textwizardsettings":
						case "source":
						case "number":
						case "decimal":
						case "thousandseparator":
						case "trailingminusnumbers":
						case "formatsettings":
						case "fieldtype":
						case "delimiters":
						case "tab":
						case "comma":
						case "autoformatname":
						case "versionlastedit":
						case "versionlastrefresh": break;
						default: le = !1;
					}
					break;
				case "datavalidation":
					switch (s[3]) {
						case "range":
						case "type":
						case "min":
						case "max":
						case "sort":
						case "descending":
						case "order":
						case "casesensitive":
						case "value":
						case "errorstyle":
						case "errormessage":
						case "errortitle":
						case "inputmessage":
						case "inputtitle":
						case "combohide":
						case "inputhide":
						case "condition":
						case "qualifier":
						case "useblank":
						case "value1":
						case "value2":
						case "format":
						case "cellrangelist": break;
						default: le = !1;
					}
					break;
				case "sorting":
				case "conditionalformatting":
					switch (s[3]) {
						case "range":
						case "type":
						case "min":
						case "max":
						case "sort":
						case "descending":
						case "order":
						case "casesensitive":
						case "value":
						case "errorstyle":
						case "errormessage":
						case "errortitle":
						case "cellrangelist":
						case "inputmessage":
						case "inputtitle":
						case "combohide":
						case "inputhide":
						case "condition":
						case "qualifier":
						case "useblank":
						case "value1":
						case "value2":
						case "format": break;
						default: le = !1;
					}
					break;
				case "mapinfo":
				case "schema":
				case "data":
					switch (s[3]) {
						case "map":
						case "entry":
						case "range":
						case "xpath":
						case "field":
						case "xsdtype":
						case "filteron":
						case "aggregate":
						case "elementtype":
						case "attributetype":
						case "schema":
						case "element":
						case "complextype":
						case "datatype":
						case "all":
						case "attribute":
						case "extends":
						case "row": break;
						default: le = !1;
					}
					break;
				case "smarttags": break;
				default: le = !1;
			}
			if (le || s[3].match(/!\[CDATA/)) break;
			if (!c[c.length - 1][1]) throw "Unrecognized tag: " + s[3] + "|" + c.join("|");
			if (c[c.length - 1][0] === "customdocumentproperties") {
				if (s[0].slice(-2) === "/>") break;
				s[1] === "/" ? h8(D, R, k, r.slice(O, s.index)) : (k = s, O = s.index + s[0].length);
				break;
			}
			if (n.WTF) throw "Unrecognized tag: " + s[3] + "|" + c.join("|");
	}
	var de = {};
	return !n.bookSheets && !n.bookProps && (de.Sheets = u), de.SheetNames = d, de.Workbook = L, de.SSF = ac(U), de.Props = E, de.Custprops = D, de.bookType = "xlml", de;
}
function rx(e, t) {
	switch (i7(t ||= {}), t.type || "base64") {
		case "base64": return nx(li(e), t);
		case "binary":
		case "buffer":
		case "file": return nx(e, t);
		case "array": return nx(hi(e), t);
	}
}
var ix = [
	60,
	1084,
	2066,
	2165,
	2175
];
function ax(e, t, n, r, i) {
	var a = r, o = [], s = n.slice(n.l, n.l + a);
	if (i && i.enc && i.enc.insitu && s.length > 0) switch (e) {
		case 9:
		case 521:
		case 1033:
		case 2057:
		case 47:
		case 405:
		case 225:
		case 406:
		case 312:
		case 404:
		case 10:
		case 133: break;
		default: i.enc.insitu(s);
	}
	o.push(s), n.l += a;
	for (var c = ep(n, n.l), l = dx[c], u = 0; l != null && ix.indexOf(c) > -1;) a = ep(n, n.l + 2), u = n.l + 4, c == 2066 ? u += 4 : (c == 2165 || c == 2175) && (u += 12), s = n.slice(u, n.l + 4 + a), o.push(s), n.l += 4 + a, l = dx[c = ep(n, n.l)];
	var d = _i(o);
	dp(d, 0);
	var f = 0;
	d.lens = [];
	for (var p = 0; p < o.length; ++p) d.lens.push(f), f += o[p].length;
	if (d.length < r) throw "XLS Record 0x" + e.toString(16) + " Truncated: " + d.length + " < " + r;
	return t.f(d, d.length, i);
}
function ox(e, t, n) {
	if (e.t !== "z" && e.XF) {
		var r = 0;
		try {
			r = e.z || e.XF.numFmtId || 0, t.cellNF && e.z == null && (e.z = U[r]);
		} catch (e) {
			if (t.WTF) throw e;
		}
		if (!t || t.cellText !== !1) try {
			e.w = e.t === "e" ? e.w || ng[e.v] : r === 0 || r == "General" ? e.t === "n" ? (e.v | 0) === e.v ? e.v.toString(10) : ga(e.v) : _a(e.v) : ns(r, e.v, {
				date1904: !!n,
				dateNF: t && t.dateNF
			});
		} catch (e) {
			if (t.WTF) throw e;
		}
		if (t.cellDates && r && e.t == "n" && _o(U[r] || String(r))) {
			var i = ma(e.v + (n ? 1462 : 0));
			i && (e.t = "d", e.v = new Date(Date.UTC(i.y, i.m - 1, i.d, i.H, i.M, i.S, i.u)));
		}
	}
}
function sx(e, t, n) {
	return {
		v: e,
		ixfe: t,
		t: n
	};
}
var cx = {
	SI: "e0859ff2f94f6810ab9108002b27b3d9",
	DSI: "02d5cdd59c2e1b10939708002b2cf9ae",
	UDI: "05d5cdd59c2e1b10939708002b2cf9ae"
};
function lx(e, t) {
	t ||= {}, i7(t), gr(), t.codepage && mr(t.codepage);
	var n, r;
	if (e.FullPaths) {
		if (W.find(e, "/encryption")) throw Error("File is password-protected");
		n = W.find(e, "!CompObj"), r = W.find(e, "/Workbook") || W.find(e, "/Book");
	} else {
		switch (t.type) {
			case "base64":
				e = mi(li(e));
				break;
			case "binary":
				e = mi(e);
				break;
			case "array": Array.isArray(e) || (e = Array.prototype.slice.call(e));
		}
		dp(e, 0), r = { content: e };
	}
	var i, a;
	if (n && function(e) {
		var t = {}, n = e.content;
		if (n.l = 28, t.AnsiUserType = n.read_shift(0, "lpstr-ansi"), t.AnsiClipboardFormat = function(e) {
			return lh(e, 1);
		}(n), n.length - n.l <= 4) return t;
		var r = n.read_shift(4);
		if (r == 0 || r > 40 || (n.l -= 4, t.Reserved1 = n.read_shift(0, "lpstr-ansi"), n.length - n.l <= 4) || (r = n.read_shift(4)) !== 0x71b239f4 || (t.UnicodeClipboardFormat = function(e) {
			return lh(e, 2);
		}(n), (r = n.read_shift(4)) == 0 || r > 40)) return t;
		n.l -= 4, t.Reserved2 = n.read_shift(0, "lpwstr");
	}(n), t.bookProps && !t.bookSheets) i = {};
	else {
		var o = H ? "buffer" : "array";
		if (r && r.content) i = function(e, t) {
			var n = { opts: {} }, r = {};
			ai != null && t.dense == null && (t.dense = ai);
			var i = {};
			t.dense && (i["!data"] = []);
			var a = {}, o = {}, s = null, c = [], l = "", u = {}, d, f = "", p, m, h, g, _ = {}, v = [], y, b, x = [], S = [], C = {
				Sheets: [],
				WBProps: { date1904: !1 },
				Views: [{}]
			}, w = {}, T = !1, E = function(e) {
				return e < 8 ? tg[e] : e < 64 && S[e - 8] || tg[e];
			}, D = function(e, t) {
				var n = e.XF.data;
				if (n && n.patternType && t && t.cellStyles) {
					e.s = {}, e.s.patternType = n.patternType;
					var r;
					(r = ly(E(n.icvFore))) && (e.s.fgColor = { rgb: r }), (r = ly(E(n.icvBack))) && (e.s.bgColor = { rgb: r });
				}
			}, O = function(e, t, n) {
				if (!(!T && ne > 1) && !(n.sheetRows && e.r >= n.sheetRows)) {
					if (n.cellStyles && t.XF && t.XF.data && D(t, n), delete t.ixfe, delete t.XF, d = e, f = Y(e), o && o.s && o.e || (o = {
						s: {
							r: 0,
							c: 0
						},
						e: {
							r: 0,
							c: 0
						}
					}), e.r < o.s.r && (o.s.r = e.r), e.c < o.s.c && (o.s.c = e.c), e.r + 1 > o.e.r && (o.e.r = e.r + 1), e.c + 1 > o.e.c && (o.e.c = e.c + 1), n.cellFormula && t.f) {
						for (var r = 0; r < v.length; ++r) if (!(v[r][0].s.c > e.c || v[r][0].s.r > e.r) && !(v[r][0].e.c < e.c || v[r][0].e.r < e.r)) {
							t.F = X(v[r][0]), (v[r][0].s.c != e.c || v[r][0].s.r != e.r) && delete t.f, t.f &&= "" + _3(v[r][1], o, e, F, k);
							break;
						}
					}
					n.dense ? (i["!data"][e.r] || (i["!data"][e.r] = []), i["!data"][e.r][e.c] = t) : i[f] = t;
				}
			}, k = {
				enc: !1,
				sbcch: 0,
				snames: [],
				sharedf: _,
				arrayf: v,
				rrtabid: [],
				lastuser: "",
				biff: 8,
				codepage: 0,
				winlocked: 0,
				cellStyles: !!t && !!t.cellStyles,
				WTF: !!t && !!t.wtf
			};
			t.password && (k.password = t.password);
			var A, j = [], M = [], N = [], P = [], ee = !1, F = [];
			F.SheetNames = k.snames, F.sharedf = k.sharedf, F.arrayf = k.arrayf, F.names = [], F.XTI = [];
			var te = 0, ne = 0, I = 0, L = [], re = [], R;
			k.codepage = 1200, hr(1200);
			for (var ie = !1; e.l < e.length - 1;) {
				var ae = e.l, z = e.read_shift(2);
				if (z === 0 && te === 10) break;
				var oe = e.l === e.length ? 0 : e.read_shift(2), B = dx[z];
				if (ne == 0 && [
					9,
					521,
					1033,
					2057
				].indexOf(z) == -1) break;
				if (B && B.f) {
					if (t.bookSheets && te === 133 && z !== 133) break;
					if (te = z, B.r === 2 || B.r == 12) {
						var se = e.read_shift(2);
						if (oe -= 2, !k.enc && se !== z && ((se & 255) << 8 | se >> 8) !== z) throw Error("rt mismatch: " + se + "!=" + z);
						B.r == 12 && (e.l += 10, oe -= 10);
					}
					var V = {};
					if (V = z === 10 ? B.f(e, oe, k) : ax(z, B, e, oe, k), ne == 0 && [
						9,
						521,
						1033,
						2057
					].indexOf(te) === -1) continue;
					switch (z) {
						case 34:
							n.opts.Date1904 = C.WBProps.date1904 = V;
							break;
						case 134:
							n.opts.WriteProtect = !0;
							break;
						case 47:
							if (k.enc || (e.l = 0), k.enc = V, !t.password) throw Error("File is password-protected");
							if (V.valid == null) throw Error("Encryption scheme unsupported");
							if (!V.valid) throw Error("Password is incorrect");
							break;
						case 92:
							k.lastuser = V;
							break;
						case 66:
							var ce = Number(V);
							switch (ce) {
								case 21010:
									ce = 1200;
									break;
								case 32768:
									ce = 1e4;
									break;
								case 32769: ce = 1252;
							}
							hr(k.codepage = ce), ie = !0;
							break;
						case 317:
							k.rrtabid = V;
							break;
						case 25:
							k.winlocked = V;
							break;
						case 439:
							n.opts.RefreshAll = V;
							break;
						case 12:
							n.opts.CalcCount = V;
							break;
						case 16:
							n.opts.CalcDelta = V;
							break;
						case 17:
							n.opts.CalcIter = V;
							break;
						case 13:
							n.opts.CalcMode = V;
							break;
						case 14:
							n.opts.CalcPrecision = V;
							break;
						case 95:
							n.opts.CalcSaveRecalc = V;
							break;
						case 15:
							k.CalcRefMode = V;
							break;
						case 2211:
							n.opts.FullCalc = V;
							break;
						case 129:
							V.fDialog && (i["!type"] = "dialog"), V.fBelow || ((i["!outline"] || (i["!outline"] = {})).above = !0), V.fRight || ((i["!outline"] || (i["!outline"] = {})).left = !0);
							break;
						case 67:
						case 579:
						case 1091:
						case 224:
							x.push(V);
							break;
						case 430:
							F.push([V]), F[F.length - 1].XTI = [];
							break;
						case 35:
						case 547:
							F[F.length - 1].push(V);
							break;
						case 24:
						case 536:
							R = {
								Name: V.Name,
								Ref: _3(V.rgce, o, null, F, k)
							}, V.itab > 0 && (R.Sheet = V.itab - 1), F.names.push(R), F[0] || (F[0] = [], F[0].XTI = []), F[F.length - 1].push(V), V.Name == "_xlnm._FilterDatabase" && V.itab > 0 && V.rgce && V.rgce[0] && V.rgce[0][0] && V.rgce[0][0][0] == "PtgArea3d" && (re[V.itab - 1] = { ref: X(V.rgce[0][0][1][2]) });
							break;
						case 22:
							k.ExternCount = V;
							break;
						case 23:
							F.length == 0 && (F[0] = [], F[0].XTI = []), F[F.length - 1].XTI = F[F.length - 1].XTI.concat(V), F.XTI = F.XTI.concat(V);
							break;
						case 2196:
							if (k.biff < 8) break;
							R != null && (R.Comment = V[1]);
							break;
						case 18:
							i["!protect"] = V;
							break;
						case 19:
							V !== 0 && k.WTF && console.error("Password verifier: " + V);
							break;
						case 133:
							a[k.biff == 4 ? k.snames.length : V.pos] = V, k.snames.push(V.name);
							break;
						case 10:
							if (--ne ? !T : T) break;
							if (o.e) {
								if (o.e.r > 0 && o.e.c > 0) {
									if (o.e.r--, o.e.c--, i["!ref"] = X(o), t.sheetRows && t.sheetRows <= o.e.r) {
										var le = o.e.r;
										o.e.r = t.sheetRows - 1, i["!fullref"] = i["!ref"], i["!ref"] = X(o), o.e.r = le;
									}
									o.e.r++, o.e.c++;
								}
								j.length > 0 && (i["!merges"] = j), M.length > 0 && (i["!objects"] = M), N.length > 0 && (i["!cols"] = N), P.length > 0 && (i["!rows"] = P), C.Sheets.push(w);
							}
							l === "" ? u = i : r[l] = i, i = {}, t.dense && (i["!data"] = []);
							break;
						case 9:
						case 521:
						case 1033:
						case 2057:
							if (k.biff === 8 && (k.biff = {
								9: 2,
								521: 3,
								1033: 4
							}[z] || {
								512: 2,
								768: 3,
								1024: 4,
								1280: 5,
								1536: 8,
								2: 2,
								7: 2
							}[V.BIFFVer] || 8), k.biffguess = V.BIFFVer == 0, V.BIFFVer == 0 && V.dt == 4096 && (k.biff = 5, ie = !0, hr(k.codepage = 28591)), k.biff == 4 && V.dt & 256 && (T = !0), k.biff == 8 && V.BIFFVer == 0 && V.dt == 16 && (k.biff = 2), ne++ && !T) break;
							if (i = {}, t.dense && (i["!data"] = []), k.biff < 8 && !ie && (ie = !0, hr(k.codepage = t.codepage || 1252)), k.biff == 4 && T) l = (a[k.snames.indexOf(l) + 1] || { name: "" }).name;
							else if (k.biff < 5 || V.BIFFVer == 0 && V.dt == 4096) {
								l === "" && (l = "Sheet1"), o = {
									s: {
										r: 0,
										c: 0
									},
									e: {
										r: 0,
										c: 0
									}
								};
								var ue = {
									pos: e.l - oe,
									name: l
								};
								a[ue.pos] = ue, k.snames.push(l);
							} else l = (a[ae] || { name: "" }).name;
							V.dt == 32 && (i["!type"] = "chart"), V.dt == 64 && (i["!type"] = "macro"), j = [], M = [], k.arrayf = v = [], N = [], P = [], ee = !1, w = {
								Hidden: (a[ae] || { hs: 0 }).hs,
								name: l
							};
							break;
						case 515:
						case 3:
						case 2:
							i["!type"] == "chart" && (t.dense ? (i["!data"][V.r] || [])[V.c] : i[J(V.c) + rm(V.r)]) && ++V.c, y = {
								ixfe: V.ixfe,
								XF: x[V.ixfe] || {},
								v: V.val,
								t: "n"
							}, I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
								c: V.c,
								r: V.r
							}, y, t);
							break;
						case 5:
						case 517:
							y = {
								ixfe: V.ixfe,
								XF: x[V.ixfe],
								v: V.val,
								t: V.t
							}, I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
								c: V.c,
								r: V.r
							}, y, t);
							break;
						case 638:
							y = {
								ixfe: V.ixfe,
								XF: x[V.ixfe],
								v: V.rknum,
								t: "n"
							}, I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
								c: V.c,
								r: V.r
							}, y, t);
							break;
						case 189:
							for (var de = V.c; de <= V.C; ++de) {
								var fe = V.rkrec[de - V.c][0];
								y = {
									ixfe: fe,
									XF: x[fe],
									v: V.rkrec[de - V.c][1],
									t: "n"
								}, I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
									c: de,
									r: V.r
								}, y, t);
							}
							break;
						case 6:
						case 518:
						case 1030:
							if (V.val == "String") {
								s = V;
								break;
							}
							if (y = sx(V.val, V.cell.ixfe, V.tt), y.XF = x[y.ixfe], t.cellFormula) {
								var pe = V.formula;
								if (pe && pe[0] && pe[0][0] && pe[0][0][0] == "PtgExp") {
									var me = pe[0][0][1][0], he = pe[0][0][1][1], ge = Y({
										r: me,
										c: he
									});
									_[ge] ? y.f = "" + _3(V.formula, o, V.cell, F, k) : y.F = ((t.dense ? (i["!data"][me] || [])[he] : i[ge]) || {}).F;
								} else y.f = "" + _3(V.formula, o, V.cell, F, k);
							}
							I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O(V.cell, y, t), s = V;
							break;
						case 7:
						case 519:
							if (s) s.val = V, y = sx(V, s.cell.ixfe, "s"), y.XF = x[y.ixfe], t.cellFormula && (y.f = "" + _3(s.formula, o, s.cell, F, k)), I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O(s.cell, y, t), s = null;
							else throw Error("String record expects Formula");
							break;
						case 33:
						case 545:
							v.push(V);
							var _e = Y(V[0].s);
							if (p = t.dense ? (i["!data"][V[0].s.r] || [])[V[0].s.c] : i[_e], t.cellFormula && p) {
								if (!s || !_e || !p) break;
								p.f = "" + _3(V[1], o, V[0], F, k), p.F = X(V[0]);
							}
							break;
						case 1212:
							if (!t.cellFormula) break;
							if (f) {
								if (!s) break;
								_[Y(s.cell)] = V[0], p = t.dense ? (i["!data"][s.cell.r] || [])[s.cell.c] : i[Y(s.cell)], (p || {}).f = "" + _3(V[0], o, d, F, k);
							}
							break;
						case 253:
							y = sx(c[V.isst].t, V.ixfe, "s"), c[V.isst].h && (y.h = c[V.isst].h), y.XF = x[y.ixfe], I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
								c: V.c,
								r: V.r
							}, y, t);
							break;
						case 513:
							t.sheetStubs && (y = {
								ixfe: V.ixfe,
								XF: x[V.ixfe],
								t: "z"
							}, I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
								c: V.c,
								r: V.r
							}, y, t));
							break;
						case 190:
							if (t.sheetStubs) for (var et = V.c; et <= V.C; ++et) {
								var tt = V.ixfe[et - V.c];
								y = {
									ixfe: tt,
									XF: x[tt],
									t: "z"
								}, I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
									c: et,
									r: V.r
								}, y, t);
							}
							break;
						case 214:
						case 516:
						case 4:
							y = sx(V.val, V.ixfe, "s"), y.XF = x[y.ixfe], I > 0 && (y.z = y.XF && y.XF.numFmtId && L[y.XF.numFmtId] || L[y.ixfe >> 8 & 63]), ox(y, t, n.opts.Date1904), O({
								c: V.c,
								r: V.r
							}, y, t);
							break;
						case 0:
						case 512:
							ne === 1 && (o = V);
							break;
						case 252:
							c = V;
							break;
						case 1054:
							if (k.biff >= 3 && k.biff <= 4) {
								L[I++] = V[1];
								for (var nt = 0; nt < I + 163 && U[nt] != V[1]; ++nt);
								nt >= 163 && ss(V[1], I + 163);
							} else ss(V[1], V[0]);
							break;
						case 30:
							L[I++] = V;
							for (var rt = 0; rt < I + 163 && U[rt] != V; ++rt);
							rt >= 163 && ss(V, I + 163);
							break;
						case 229:
							j = j.concat(V);
							break;
						case 93:
							M[V.cmo[0]] = k.lastobj = V;
							break;
						case 438:
							k.lastobj.TxO = V;
							break;
						case 127:
							k.lastobj.ImData = V;
							break;
						case 440:
							for (g = V[0].s.r; g <= V[0].e.r; ++g) for (h = V[0].s.c; h <= V[0].e.c; ++h) (p = t.dense ? (i["!data"][g] || [])[h] : i[Y({
								c: h,
								r: g
							})]) && (p.l = V[1]);
							break;
						case 2048:
							for (g = V[0].s.r; g <= V[0].e.r; ++g) for (h = V[0].s.c; h <= V[0].e.c; ++h) (p = t.dense ? (i["!data"][g] || [])[h] : i[Y({
								c: h,
								r: g
							})]) && p.l && (p.l.Tooltip = V[1]);
							break;
						case 28:
							if ((p = t.dense ? (i["!data"][V[0].r] || [])[V[0].c] : i[Y(V[0])]) || (t.dense ? (i["!data"][V[0].r] || (i["!data"][V[0].r] = []), p = i["!data"][V[0].r][V[0].c] = { t: "z" }) : p = i[Y(V[0])] = { t: "z" }, o.e.r = Math.max(o.e.r, V[0].r), o.s.r = Math.min(o.s.r, V[0].r), o.e.c = Math.max(o.e.c, V[0].c), o.s.c = Math.min(o.s.c, V[0].c)), p.c || (p.c = []), k.biff <= 5 && k.biff >= 2) m = {
								a: "SheetJ5",
								t: V[1]
							};
							else {
								var it = M[V[2]];
								m = {
									a: V[1],
									t: it.TxO.t
								}, V[3] != null && !(V[3] & 2) && (p.c.hidden = !0);
							}
							p.c.push(m);
							break;
						case 2173:
							_2(x[V.ixfe], V.ext);
							break;
						case 125:
							if (!k.cellStyles) break;
							for (; V.e >= V.s;) N[V.e--] = {
								width: V.w / 256,
								level: V.level || 0,
								hidden: !!(V.flags & 1)
							}, ee || (ee = !0, t2(V.w / 256)), n2(N[V.e + 1]);
							break;
						case 520:
							var at = {};
							V.level != null && (P[V.r] = at, at.level = V.level), V.hidden && (P[V.r] = at, at.hidden = !0), V.hpt && (P[V.r] = at, at.hpt = V.hpt, at.hpx = a2(V.hpt));
							break;
						case 38:
						case 39:
						case 40:
						case 41:
							i["!margins"] || p6(i["!margins"] = {}), i["!margins"][{
								38: "left",
								39: "right",
								40: "top",
								41: "bottom"
							}[z]] = V;
							break;
						case 161:
							i["!margins"] || p6(i["!margins"] = {}), i["!margins"].header = V.header, i["!margins"].footer = V.footer;
							break;
						case 574:
							V.RTL && (C.Views[0].RTL = !0);
							break;
						case 146:
							S = V;
							break;
						case 2198:
							A = V;
							break;
						case 140:
							b = V;
							break;
						case 442: l ? w.CodeName = V || w.name : C.WBProps.CodeName = V || "ThisWorkbook";
					}
				} else B || console.error("Missing Info for XLS Record 0x" + z.toString(16)), e.l += oe;
			}
			return n.SheetNames = us(a).sort(function(e, t) {
				return Number(e) - Number(t);
			}).map(function(e) {
				return a[e].name;
			}), t.bookSheets || (n.Sheets = r), !n.SheetNames.length && u["!ref"] ? (n.SheetNames.push("Sheet1"), n.Sheets && (n.Sheets.Sheet1 = u)) : n.Preamble = u, n.Sheets && re.forEach(function(e, t) {
				n.Sheets[n.SheetNames[t]]["!autofilter"] = e;
			}), n.Strings = c, n.SSF = ac(U), k.enc && (n.Encryption = k.enc), A && (n.Themes = A), n.Metadata = {}, b !== void 0 && (n.Metadata.Country = b), F.names.length > 0 && (C.Names = F.names), n.Workbook = C, n;
		}(r.content, t);
		else if ((a = W.find(e, "PerfectOffice_MAIN")) && a.content) i = nv.to_workbook(a.content, (t.type = o, t));
		else if ((a = W.find(e, "NativeContent_MAIN")) && a.content) i = nv.to_workbook(a.content, (t.type = o, t));
		else if ((a = W.find(e, "MN0")) && a.content) throw Error("Unsupported Works 4 for Mac file");
		else throw Error("Cannot find Workbook stream");
		t.bookVBA && e.FullPaths && W.find(e, "/_VBA_PROJECT_CUR/VBA/dir") && (i.vbaraw = function(e) {
			var t = W.utils.cfb_new({ root: "R" });
			return e.FullPaths.forEach(function(n, r) {
				if (n.slice(-1) !== "/" && n.match(/_VBA_PROJECT_CUR/)) {
					var i = n.replace(/^[^\/]*/, "R").replace(/\/_VBA_PROJECT_CUR\u0000*/, "");
					W.utils.cfb_add(t, i, e.FileIndex[r].content);
				}
			}), W.write(t);
		}(e));
	}
	var s = {};
	return e.FullPaths && function(e, t, n) {
		var r = W.find(e, "/!DocumentSummaryInformation");
		if (r && r.size > 0) try {
			var i = p_(r, hh, cx.DSI);
			for (var a in i) t[a] = i[a];
		} catch (e) {
			if (n.WTF) throw e;
		}
		var o = W.find(e, "/!SummaryInformation");
		if (o && o.size > 0) try {
			var s = p_(o, gh, cx.SI);
			for (var c in s) t[c] ?? (t[c] = s[c]);
		} catch (e) {
			if (n.WTF) throw e;
		}
		t.HeadingPairs && t.TitlesOfParts && (pg(t.HeadingPairs, t.TitlesOfParts, t, n), delete t.HeadingPairs, delete t.TitlesOfParts);
	}(e, s, t), i.Props = i.Custprops = s, t.bookFiles && (i.cfb = e), i;
}
var ux = {
	0: { f: function(e, t) {
		var n = {}, r = e.l + t;
		n.r = e.read_shift(4), e.l += 4;
		var i = e.read_shift(2);
		e.l += 1;
		var a = e.read_shift(1);
		return e.l = r, a & 7 && (n.level = a & 7), a & 16 && (n.hidden = !0), a & 32 && (n.hpt = i / 20), n;
	} },
	1: { f: function(e) {
		return [_m(e)];
	} },
	2: { f: function(e) {
		return [
			_m(e),
			ah(e),
			"n"
		];
	} },
	3: { f: function(e) {
		return [
			_m(e),
			e.read_shift(1),
			"e"
		];
	} },
	4: { f: function(e) {
		return [
			_m(e),
			e.read_shift(1),
			"b"
		];
	} },
	5: { f: function(e) {
		return [
			_m(e),
			ch(e),
			"n"
		];
	} },
	6: { f: function(e) {
		return [
			_m(e),
			mm(e),
			"str"
		];
	} },
	7: { f: function(e) {
		return [
			_m(e),
			e.read_shift(4),
			"s"
		];
	} },
	8: { f: function(e, t, n) {
		var r = e.l + t, i = _m(e);
		i.r = n["!row"];
		var a = [
			i,
			mm(e),
			"str"
		];
		return n.cellFormula ? (e.l += 2, a[3] = _3(r6(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
	} },
	9: { f: function(e, t, n) {
		var r = e.l + t, i = _m(e);
		i.r = n["!row"];
		var a = [
			i,
			ch(e),
			"n"
		];
		return n.cellFormula ? (e.l += 2, a[3] = _3(r6(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
	} },
	10: { f: function(e, t, n) {
		var r = e.l + t, i = _m(e);
		i.r = n["!row"];
		var a = [
			i,
			e.read_shift(1),
			"b"
		];
		return n.cellFormula ? (e.l += 2, a[3] = _3(r6(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
	} },
	11: { f: function(e, t, n) {
		var r = e.l + t, i = _m(e);
		i.r = n["!row"];
		var a = [
			i,
			e.read_shift(1),
			"e"
		];
		return n.cellFormula ? (e.l += 2, a[3] = _3(r6(e, r - e.l, n), null, i, n.supbooks, n)) : e.l = r, a;
	} },
	12: { f: function(e) {
		return [eh(e)];
	} },
	13: { f: function(e) {
		return [
			eh(e),
			ah(e),
			"n"
		];
	} },
	14: { f: function(e) {
		return [
			eh(e),
			e.read_shift(1),
			"e"
		];
	} },
	15: { f: function(e) {
		return [
			eh(e),
			e.read_shift(1),
			"b"
		];
	} },
	16: { f: sb },
	17: { f: function(e) {
		return [
			eh(e),
			mm(e),
			"str"
		];
	} },
	18: { f: function(e) {
		return [
			eh(e),
			e.read_shift(4),
			"s"
		];
	} },
	19: { f: gm },
	20: {},
	21: {},
	22: {},
	23: {},
	24: {},
	25: {},
	26: {},
	27: {},
	28: {},
	29: {},
	30: {},
	31: {},
	32: {},
	33: {},
	34: {},
	35: { T: 1 },
	36: { T: -1 },
	37: { T: 1 },
	38: { T: -1 },
	39: { f: function(e, t, n) {
		var r = e.l + t, i = e.read_shift(4);
		e.l += 1;
		var a = e.read_shift(4), o = rh(e), s, c = "";
		try {
			s = i6(e, 0, n);
			try {
				c = nh(e);
			} catch {}
		} catch {
			console.error("Could not parse defined name " + o);
		}
		i & 32 && (o = "_xlnm." + o), e.l = r;
		var l = {
			Name: o,
			Ptg: s,
			Flags: i
		};
		return a < 0xfffffff && (l.Sheet = a), c && (l.Comment = c), l;
	} },
	40: {},
	42: {},
	43: { f: function(e, t, n) {
		var r = {};
		r.sz = e.read_shift(2) / 20;
		var i = function(e) {
			var t = e.read_shift(1);
			return e.l++, {
				fBold: t & 1,
				fItalic: t & 2,
				fUnderline: t & 4,
				fStrikeout: t & 8,
				fOutline: t & 16,
				fShadow: t & 32,
				fCondense: t & 64,
				fExtend: t & 128
			};
		}(e, 2, n);
		switch (i.fItalic && (r.italic = 1), i.fCondense && (r.condense = 1), i.fExtend && (r.extend = 1), i.fShadow && (r.shadow = 1), i.fOutline && (r.outline = 1), i.fStrikeout && (r.strike = 1), e.read_shift(2) === 700 && (r.bold = 1), e.read_shift(2)) {
			case 1:
				r.vertAlign = "superscript";
				break;
			case 2: r.vertAlign = "subscript";
		}
		var a = e.read_shift(1);
		a != 0 && (r.underline = a);
		var o = e.read_shift(1);
		o > 0 && (r.family = o);
		var s = e.read_shift(1);
		switch (s > 0 && (r.charset = s), e.l++, r.color = function(e) {
			var t = {}, n = e.read_shift(1) >>> 1, r = e.read_shift(1), i = e.read_shift(2, "i"), a = e.read_shift(1), o = e.read_shift(1), s = e.read_shift(1);
			switch (e.l++, n) {
				case 0:
					t.auto = 1;
					break;
				case 1:
					t.index = r;
					var c = tg[r];
					c && (t.rgb = ly(c));
					break;
				case 2:
					t.rgb = ly([
						a,
						o,
						s
					]);
					break;
				case 3: t.theme = r;
			}
			return i != 0 && (t.tint = i > 0 ? i / 32767 : i / 32768), t;
		}(e, 8), e.read_shift(1)) {
			case 1:
				r.scheme = "major";
				break;
			case 2: r.scheme = "minor";
		}
		return r.name = mm(e, t - 21), r;
	} },
	44: { f: function(e, t) {
		return [e.read_shift(2), mm(e, t - 2)];
	} },
	45: { f: fp },
	46: { f: fp },
	47: { f: function(e, t) {
		var n = e.l + t, r = e.read_shift(2), i = e.read_shift(2);
		return e.l = n, {
			ixfe: r,
			numFmtId: i
		};
	} },
	48: {},
	49: { f: function(e) {
		return e.read_shift(4, "i");
	} },
	50: {},
	51: { f: function(e) {
		for (var t = [], n = e.read_shift(4); n-- > 0;) t.push([e.read_shift(4), e.read_shift(4)]);
		return t;
	} },
	52: { T: 1 },
	53: { T: -1 },
	54: { T: 1 },
	55: { T: -1 },
	56: { T: 1 },
	57: { T: -1 },
	58: {},
	59: {},
	60: { f: f0 },
	62: { f: function(e) {
		return [
			_m(e),
			gm(e),
			"is"
		];
	} },
	63: { f: function(e) {
		var t = {};
		t.i = e.read_shift(4);
		var n = {};
		n.r = e.read_shift(4), n.c = e.read_shift(4), t.r = Y(n);
		var r = e.read_shift(1);
		return r & 2 && (t.l = "1"), r & 8 && (t.a = "1"), t;
	} },
	64: { f: function() {} },
	65: {},
	66: {},
	67: {},
	68: {},
	69: {},
	70: {},
	128: {},
	129: { T: 1 },
	130: { T: -1 },
	131: {
		T: 1,
		f: fp,
		p: 0
	},
	132: { T: -1 },
	133: { T: 1 },
	134: { T: -1 },
	135: { T: 1 },
	136: { T: -1 },
	137: {
		T: 1,
		f: function(e) {
			var t = e.read_shift(2);
			return e.l += 28, { RTL: t & 32 };
		}
	},
	138: { T: -1 },
	139: { T: 1 },
	140: { T: -1 },
	141: { T: 1 },
	142: { T: -1 },
	143: { T: 1 },
	144: { T: -1 },
	145: { T: 1 },
	146: { T: -1 },
	147: { f: function(e, t) {
		var n = {}, r = e[e.l];
		return ++e.l, n.above = !(r & 64), n.left = !(r & 128), e.l += 18, n.name = th(e, t - 19), n;
	} },
	148: {
		f: sh,
		p: 16
	},
	151: { f: function() {} },
	152: {},
	153: { f: function(e, t) {
		var n = {}, r = e.read_shift(4);
		n.defaultThemeVersion = e.read_shift(4);
		var i = t > 8 ? mm(e) : "";
		return i.length > 0 && (n.CodeName = i), n.autoCompressPictures = !!(r & 65536), n.backupFile = !!(r & 64), n.checkCompatibility = !!(r & 4096), n.date1904 = !!(r & 1), n.filterPrivacy = !!(r & 8), n.hidePivotFieldList = !!(r & 1024), n.promptedSolutions = !!(r & 16), n.publishItems = !!(r & 2048), n.refreshAllConnections = !!(r & 262144), n.saveExternalLinkValues = !!(r & 128), n.showBorderUnselectedTables = !!(r & 4), n.showInkAnnotation = !!(r & 32), n.showObjects = [
			"all",
			"placeholders",
			"none"
		][r >> 13 & 3], n.showPivotChartFilter = !!(r & 32768), n.updateLinks = [
			"userSet",
			"never",
			"always"
		][r >> 8 & 3], n;
	} },
	154: {},
	155: {},
	156: { f: function(e, t) {
		var n = {};
		return n.Hidden = e.read_shift(4), n.iTabID = e.read_shift(4), n.strRelID = ih(e, t - 8), n.name = mm(e), n;
	} },
	157: {},
	158: {},
	159: {
		T: 1,
		f: function(e) {
			return [e.read_shift(4), e.read_shift(4)];
		}
	},
	160: { T: -1 },
	161: {
		T: 1,
		f: sh
	},
	162: { T: -1 },
	163: { T: 1 },
	164: { T: -1 },
	165: { T: 1 },
	166: { T: -1 },
	167: {},
	168: {},
	169: {},
	170: {},
	171: {},
	172: { T: 1 },
	173: { T: -1 },
	174: {},
	175: {},
	176: { f: sh },
	177: { T: 1 },
	178: { T: -1 },
	179: { T: 1 },
	180: { T: -1 },
	181: { T: 1 },
	182: { T: -1 },
	183: { T: 1 },
	184: { T: -1 },
	185: { T: 1 },
	186: { T: -1 },
	187: { T: 1 },
	188: { T: -1 },
	189: { T: 1 },
	190: { T: -1 },
	191: { T: 1 },
	192: { T: -1 },
	193: { T: 1 },
	194: { T: -1 },
	195: { T: 1 },
	196: { T: -1 },
	197: { T: 1 },
	198: { T: -1 },
	199: { T: 1 },
	200: { T: -1 },
	201: { T: 1 },
	202: { T: -1 },
	203: { T: 1 },
	204: { T: -1 },
	205: { T: 1 },
	206: { T: -1 },
	207: { T: 1 },
	208: { T: -1 },
	209: { T: 1 },
	210: { T: -1 },
	211: { T: 1 },
	212: { T: -1 },
	213: { T: 1 },
	214: { T: -1 },
	215: { T: 1 },
	216: { T: -1 },
	217: { T: 1 },
	218: { T: -1 },
	219: { T: 1 },
	220: { T: -1 },
	221: { T: 1 },
	222: { T: -1 },
	223: { T: 1 },
	224: { T: -1 },
	225: { T: 1 },
	226: { T: -1 },
	227: { T: 1 },
	228: { T: -1 },
	229: { T: 1 },
	230: { T: -1 },
	231: { T: 1 },
	232: { T: -1 },
	233: { T: 1 },
	234: { T: -1 },
	235: { T: 1 },
	236: { T: -1 },
	237: { T: 1 },
	238: { T: -1 },
	239: { T: 1 },
	240: { T: -1 },
	241: { T: 1 },
	242: { T: -1 },
	243: { T: 1 },
	244: { T: -1 },
	245: { T: 1 },
	246: { T: -1 },
	247: { T: 1 },
	248: { T: -1 },
	249: { T: 1 },
	250: { T: -1 },
	251: { T: 1 },
	252: { T: -1 },
	253: { T: 1 },
	254: { T: -1 },
	255: { T: 1 },
	256: { T: -1 },
	257: { T: 1 },
	258: { T: -1 },
	259: { T: 1 },
	260: { T: -1 },
	261: { T: 1 },
	262: { T: -1 },
	263: { T: 1 },
	264: { T: -1 },
	265: { T: 1 },
	266: { T: -1 },
	267: { T: 1 },
	268: { T: -1 },
	269: { T: 1 },
	270: { T: -1 },
	271: { T: 1 },
	272: { T: -1 },
	273: { T: 1 },
	274: { T: -1 },
	275: { T: 1 },
	276: { T: -1 },
	277: {},
	278: { T: 1 },
	279: { T: -1 },
	280: { T: 1 },
	281: { T: -1 },
	282: { T: 1 },
	283: { T: 1 },
	284: { T: -1 },
	285: { T: 1 },
	286: { T: -1 },
	287: { T: 1 },
	288: { T: -1 },
	289: { T: 1 },
	290: { T: -1 },
	291: { T: 1 },
	292: { T: -1 },
	293: { T: 1 },
	294: { T: -1 },
	295: { T: 1 },
	296: { T: -1 },
	297: { T: 1 },
	298: { T: -1 },
	299: { T: 1 },
	300: { T: -1 },
	301: { T: 1 },
	302: { T: -1 },
	303: { T: 1 },
	304: { T: -1 },
	305: { T: 1 },
	306: { T: -1 },
	307: { T: 1 },
	308: { T: -1 },
	309: { T: 1 },
	310: { T: -1 },
	311: { T: 1 },
	312: { T: -1 },
	313: { T: -1 },
	314: { T: 1 },
	315: { T: -1 },
	316: { T: 1 },
	317: { T: -1 },
	318: { T: 1 },
	319: { T: -1 },
	320: { T: 1 },
	321: { T: -1 },
	322: { T: 1 },
	323: { T: -1 },
	324: { T: 1 },
	325: { T: -1 },
	326: { T: 1 },
	327: { T: -1 },
	328: { T: 1 },
	329: { T: -1 },
	330: { T: 1 },
	331: { T: -1 },
	332: { T: 1 },
	333: { T: -1 },
	334: { T: 1 },
	335: { f: function(e, t) {
		return {
			flags: e.read_shift(4),
			version: e.read_shift(4),
			name: mm(e, t - 8)
		};
	} },
	336: { T: -1 },
	337: {
		f: function(e) {
			return e.l += 4, e.read_shift(4) != 0;
		},
		T: 1
	},
	338: { T: -1 },
	339: { T: 1 },
	340: { T: -1 },
	341: { T: 1 },
	342: { T: -1 },
	343: { T: 1 },
	344: { T: -1 },
	345: { T: 1 },
	346: { T: -1 },
	347: { T: 1 },
	348: { T: -1 },
	349: { T: 1 },
	350: { T: -1 },
	351: {},
	352: {},
	353: { T: 1 },
	354: { T: -1 },
	355: { f: ih },
	357: {},
	358: {},
	359: {},
	360: { T: 1 },
	361: {},
	362: { f: l0 },
	363: {},
	364: {},
	366: {},
	367: {},
	368: {},
	369: {},
	370: {},
	371: {},
	372: { T: 1 },
	373: { T: -1 },
	374: { T: 1 },
	375: { T: -1 },
	376: { T: 1 },
	377: { T: -1 },
	378: { T: 1 },
	379: { T: -1 },
	380: { T: 1 },
	381: { T: -1 },
	382: { T: 1 },
	383: { T: -1 },
	384: { T: 1 },
	385: { T: -1 },
	386: { T: 1 },
	387: { T: -1 },
	388: { T: 1 },
	389: { T: -1 },
	390: { T: 1 },
	391: { T: -1 },
	392: { T: 1 },
	393: { T: -1 },
	394: { T: 1 },
	395: { T: -1 },
	396: {},
	397: {},
	398: {},
	399: {},
	400: {},
	401: { T: 1 },
	403: {},
	404: {},
	405: {},
	406: {},
	407: {},
	408: {},
	409: {},
	410: {},
	411: {},
	412: {},
	413: {},
	414: {},
	415: {},
	416: {},
	417: {},
	418: {},
	419: {},
	420: {},
	421: {},
	422: { T: 1 },
	423: { T: 1 },
	424: { T: -1 },
	425: { T: -1 },
	426: { f: function(e, t, n) {
		var r = e.l + t, i = oh(e, 16), a = e.read_shift(1), o = [i];
		return o[2] = a, n.cellFormula ? o[1] = n6(e, r - e.l, n) : e.l = r, o;
	} },
	427: { f: function(e, t, n) {
		var r = e.l + t, i = [sh(e, 16)];
		return n.cellFormula && (i[1] = a6(e, r - e.l, n)), e.l = r, i;
	} },
	428: {},
	429: { T: 1 },
	430: { T: -1 },
	431: { T: 1 },
	432: { T: -1 },
	433: { T: 1 },
	434: { T: -1 },
	435: { T: 1 },
	436: { T: -1 },
	437: { T: 1 },
	438: { T: -1 },
	439: { T: 1 },
	440: { T: -1 },
	441: { T: 1 },
	442: { T: -1 },
	443: { T: 1 },
	444: { T: -1 },
	445: { T: 1 },
	446: { T: -1 },
	447: { T: 1 },
	448: { T: -1 },
	449: { T: 1 },
	450: { T: -1 },
	451: { T: 1 },
	452: { T: -1 },
	453: { T: 1 },
	454: { T: -1 },
	455: { T: 1 },
	456: { T: -1 },
	457: { T: 1 },
	458: { T: -1 },
	459: { T: 1 },
	460: { T: -1 },
	461: { T: 1 },
	462: { T: -1 },
	463: { T: 1 },
	464: { T: -1 },
	465: { T: 1 },
	466: { T: -1 },
	467: { T: 1 },
	468: { T: -1 },
	469: { T: 1 },
	470: { T: -1 },
	471: {},
	472: {},
	473: { T: 1 },
	474: { T: -1 },
	475: {},
	476: { f: function(e) {
		var t = {};
		return cb.forEach(function(n) {
			t[n] = ch(e, 8);
		}), t;
	} },
	477: {},
	478: {},
	479: { T: 1 },
	480: { T: -1 },
	481: { T: 1 },
	482: { T: -1 },
	483: { T: 1 },
	484: { T: -1 },
	485: { f: function() {} },
	486: { T: 1 },
	487: { T: -1 },
	488: { T: 1 },
	489: { T: -1 },
	490: { T: 1 },
	491: { T: -1 },
	492: { T: 1 },
	493: { T: -1 },
	494: { f: function(e, t) {
		var n = e.l + t, r = sh(e, 16), i = nh(e), a = mm(e), o = mm(e), s = mm(e);
		e.l = n;
		var c = {
			rfx: r,
			relId: i,
			loc: a,
			display: s
		};
		return o && (c.Tooltip = o), c;
	} },
	495: { T: 1 },
	496: { T: -1 },
	497: { T: 1 },
	498: { T: -1 },
	499: {},
	500: { T: 1 },
	501: { T: -1 },
	502: { T: 1 },
	503: { T: -1 },
	504: {},
	505: { T: 1 },
	506: { T: -1 },
	507: {},
	508: { T: 1 },
	509: { T: -1 },
	510: { T: 1 },
	511: { T: -1 },
	512: {},
	513: {},
	514: { T: 1 },
	515: { T: -1 },
	516: { T: 1 },
	517: { T: -1 },
	518: { T: 1 },
	519: { T: -1 },
	520: { T: 1 },
	521: { T: -1 },
	522: {},
	523: {},
	524: {},
	525: {},
	526: {},
	527: {},
	528: { T: 1 },
	529: { T: -1 },
	530: { T: 1 },
	531: { T: -1 },
	532: { T: 1 },
	533: { T: -1 },
	534: {},
	535: {},
	536: {},
	537: {},
	538: { T: 1 },
	539: { T: -1 },
	540: { T: 1 },
	541: { T: -1 },
	542: { T: 1 },
	548: {},
	549: {},
	550: { f: ih },
	551: { f: nh },
	552: {},
	553: {},
	554: { T: 1 },
	555: { T: -1 },
	556: { T: 1 },
	557: { T: -1 },
	558: { T: 1 },
	559: { T: -1 },
	560: { T: 1 },
	561: { T: -1 },
	562: {},
	564: {},
	565: { T: 1 },
	566: { T: -1 },
	569: { T: 1 },
	570: { T: -1 },
	572: {},
	573: { T: 1 },
	574: { T: -1 },
	577: {},
	578: {},
	579: {},
	580: {},
	581: {},
	582: {},
	583: {},
	584: {},
	585: {},
	586: {},
	587: {},
	588: { T: -1 },
	589: {},
	590: { T: 1 },
	591: { T: -1 },
	592: { T: 1 },
	593: { T: -1 },
	594: { T: 1 },
	595: { T: -1 },
	596: {},
	597: { T: 1 },
	598: { T: -1 },
	599: { T: 1 },
	600: { T: -1 },
	601: { T: 1 },
	602: { T: -1 },
	603: { T: 1 },
	604: { T: -1 },
	605: { T: 1 },
	606: { T: -1 },
	607: {},
	608: { T: 1 },
	609: { T: -1 },
	610: {},
	611: { T: 1 },
	612: { T: -1 },
	613: { T: 1 },
	614: { T: -1 },
	615: { T: 1 },
	616: { T: -1 },
	617: { T: 1 },
	618: { T: -1 },
	619: { T: 1 },
	620: { T: -1 },
	625: {},
	626: { T: 1 },
	627: { T: -1 },
	628: { T: 1 },
	629: { T: -1 },
	630: { T: 1 },
	631: { T: -1 },
	632: { f: mm },
	633: { T: 1 },
	634: { T: -1 },
	635: {
		T: 1,
		f: function(e) {
			var t = {};
			t.iauthor = e.read_shift(4);
			var n = sh(e, 16);
			return t.rfx = n.s, t.ref = Y(n.s), e.l += 16, t;
		}
	},
	636: { T: -1 },
	637: { f: gm },
	638: { T: 1 },
	639: {},
	640: { T: -1 },
	641: { T: 1 },
	642: { T: -1 },
	643: { T: 1 },
	644: {},
	645: { T: -1 },
	646: { T: 1 },
	648: { T: 1 },
	649: {},
	650: { T: -1 },
	651: { f: function(e, t) {
		return e.l += 10, { name: mm(e, t - 10) };
	} },
	652: {},
	653: { T: 1 },
	654: { T: -1 },
	655: { T: 1 },
	656: { T: -1 },
	657: { T: 1 },
	658: { T: -1 },
	659: {},
	660: { T: 1 },
	661: {},
	662: { T: -1 },
	663: {},
	664: { T: 1 },
	665: {},
	666: { T: -1 },
	667: {},
	668: {},
	669: {},
	671: { T: 1 },
	672: { T: -1 },
	673: { T: 1 },
	674: { T: -1 },
	675: {},
	676: {},
	677: {},
	678: {},
	679: {},
	680: {},
	681: {},
	1024: {},
	1025: {},
	1026: { T: 1 },
	1027: { T: -1 },
	1028: { T: 1 },
	1029: { T: -1 },
	1030: {},
	1031: { T: 1 },
	1032: { T: -1 },
	1033: { T: 1 },
	1034: { T: -1 },
	1035: {},
	1036: {},
	1037: {},
	1038: { T: 1 },
	1039: { T: -1 },
	1040: {},
	1041: { T: 1 },
	1042: { T: -1 },
	1043: {},
	1044: {},
	1045: {},
	1046: { T: 1 },
	1047: { T: -1 },
	1048: { T: 1 },
	1049: { T: -1 },
	1050: {},
	1051: { T: 1 },
	1052: { T: 1 },
	1053: { f: function() {} },
	1054: { T: 1 },
	1055: {},
	1056: { T: 1 },
	1057: { T: -1 },
	1058: { T: 1 },
	1059: { T: -1 },
	1061: {},
	1062: { T: 1 },
	1063: { T: -1 },
	1064: { T: 1 },
	1065: { T: -1 },
	1066: { T: 1 },
	1067: { T: -1 },
	1068: { T: 1 },
	1069: { T: -1 },
	1070: { T: 1 },
	1071: { T: -1 },
	1072: { T: 1 },
	1073: { T: -1 },
	1075: { T: 1 },
	1076: { T: -1 },
	1077: { T: 1 },
	1078: { T: -1 },
	1079: { T: 1 },
	1080: { T: -1 },
	1081: { T: 1 },
	1082: { T: -1 },
	1083: { T: 1 },
	1084: { T: -1 },
	1085: {},
	1086: { T: 1 },
	1087: { T: -1 },
	1088: { T: 1 },
	1089: { T: -1 },
	1090: { T: 1 },
	1091: { T: -1 },
	1092: { T: 1 },
	1093: { T: -1 },
	1094: { T: 1 },
	1095: { T: -1 },
	1096: {},
	1097: { T: 1 },
	1098: {},
	1099: { T: -1 },
	1100: { T: 1 },
	1101: { T: -1 },
	1102: {},
	1103: {},
	1104: {},
	1105: {},
	1111: {},
	1112: {},
	1113: { T: 1 },
	1114: { T: -1 },
	1115: { T: 1 },
	1116: { T: -1 },
	1117: {},
	1118: { T: 1 },
	1119: { T: -1 },
	1120: { T: 1 },
	1121: { T: -1 },
	1122: { T: 1 },
	1123: { T: -1 },
	1124: { T: 1 },
	1125: { T: -1 },
	1126: {},
	1128: { T: 1 },
	1129: { T: -1 },
	1130: {},
	1131: { T: 1 },
	1132: { T: -1 },
	1133: { T: 1 },
	1134: { T: -1 },
	1135: { T: 1 },
	1136: { T: -1 },
	1137: { T: 1 },
	1138: { T: -1 },
	1139: { T: 1 },
	1140: { T: -1 },
	1141: {},
	1142: { T: 1 },
	1143: { T: -1 },
	1144: { T: 1 },
	1145: { T: -1 },
	1146: {},
	1147: { T: 1 },
	1148: { T: -1 },
	1149: { T: 1 },
	1150: { T: -1 },
	1152: { T: 1 },
	1153: { T: -1 },
	1154: { T: -1 },
	1155: { T: -1 },
	1156: { T: -1 },
	1157: { T: 1 },
	1158: { T: -1 },
	1159: { T: 1 },
	1160: { T: -1 },
	1161: { T: 1 },
	1162: { T: -1 },
	1163: { T: 1 },
	1164: { T: -1 },
	1165: { T: 1 },
	1166: { T: -1 },
	1167: { T: 1 },
	1168: { T: -1 },
	1169: { T: 1 },
	1170: { T: -1 },
	1171: {},
	1172: { T: 1 },
	1173: { T: -1 },
	1177: {},
	1178: { T: 1 },
	1180: {},
	1181: {},
	1182: {},
	2048: { T: 1 },
	2049: { T: -1 },
	2050: {},
	2051: { T: 1 },
	2052: { T: -1 },
	2053: {},
	2054: {},
	2055: { T: 1 },
	2056: { T: -1 },
	2057: { T: 1 },
	2058: { T: -1 },
	2060: {},
	2067: {},
	2068: { T: 1 },
	2069: { T: -1 },
	2070: {},
	2071: {},
	2072: { T: 1 },
	2073: { T: -1 },
	2075: {},
	2076: {},
	2077: { T: 1 },
	2078: { T: -1 },
	2079: {},
	2080: { T: 1 },
	2081: { T: -1 },
	2082: {},
	2083: { T: 1 },
	2084: { T: -1 },
	2085: { T: 1 },
	2086: { T: -1 },
	2087: { T: 1 },
	2088: { T: -1 },
	2089: { T: 1 },
	2090: { T: -1 },
	2091: {},
	2092: {},
	2093: { T: 1 },
	2094: { T: -1 },
	2095: {},
	2096: { T: 1 },
	2097: { T: -1 },
	2098: { T: 1 },
	2099: { T: -1 },
	2100: { T: 1 },
	2101: { T: -1 },
	2102: {},
	2103: { T: 1 },
	2104: { T: -1 },
	2105: {},
	2106: { T: 1 },
	2107: { T: -1 },
	2108: {},
	2109: { T: 1 },
	2110: { T: -1 },
	2111: { T: 1 },
	2112: { T: -1 },
	2113: { T: 1 },
	2114: { T: -1 },
	2115: {},
	2116: {},
	2117: {},
	2118: { T: 1 },
	2119: { T: -1 },
	2120: {},
	2121: { T: 1 },
	2122: { T: -1 },
	2123: { T: 1 },
	2124: { T: -1 },
	2125: {},
	2126: { T: 1 },
	2127: { T: -1 },
	2128: {},
	2129: { T: 1 },
	2130: { T: -1 },
	2131: { T: 1 },
	2132: { T: -1 },
	2133: { T: 1 },
	2134: {},
	2135: {},
	2136: {},
	2137: { T: 1 },
	2138: { T: -1 },
	2139: { T: 1 },
	2140: { T: -1 },
	2141: {},
	3072: {},
	3073: {},
	4096: { T: 1 },
	4097: { T: -1 },
	5002: { T: 1 },
	5003: { T: -1 },
	5081: { T: 1 },
	5082: { T: -1 },
	5083: {},
	5084: { T: 1 },
	5085: { T: -1 },
	5086: { T: 1 },
	5087: { T: -1 },
	5088: {},
	5089: {},
	5090: {},
	5092: { T: 1 },
	5093: { T: -1 },
	5094: {},
	5095: { T: 1 },
	5096: { T: -1 },
	5097: {},
	5099: {},
	65535: { n: "" }
}, dx = {
	6: { f: e6 },
	10: { f: m_ },
	12: { f: g_ },
	13: { f: g_ },
	14: { f: h_ },
	15: { f: h_ },
	16: { f: ch },
	17: { f: h_ },
	18: { f: h_ },
	19: { f: g_ },
	20: { f: p1 },
	21: { f: p1 },
	23: { f: l0 },
	24: { f: c0 },
	25: { f: h_ },
	26: {},
	27: {},
	28: { f: function(e, t, n) {
		if (n && n.biff < 8) {
			var r = e.read_shift(2), i = e.read_shift(2);
			if (r == 65535 || r == -1) return;
			var a = e.read_shift(2), o = e.read_shift(Math.min(a, 2048), "cpstr");
			return [{
				r,
				c: i
			}, o];
		}
		return function(e, t, n) {
			var r = e.read_shift(2), i = e.read_shift(2), a = e.read_shift(2), o = e.read_shift(2), s = a1(e, 0, n);
			return [
				{
					r,
					c: i
				},
				s,
				o,
				a
			];
		}(e, t, n);
	} },
	29: {},
	34: { f: h_ },
	35: { f: s0 },
	38: { f: ch },
	39: { f: ch },
	40: { f: ch },
	41: { f: ch },
	42: { f: h_ },
	43: { f: h_ },
	47: { f: function(e, t, n) {
		var r = { Type: n.biff >= 8 ? e.read_shift(2) : 0 };
		return r.Type ? function(e, t, n) {
			var r = n || {};
			return r.Info = e.read_shift(2), e.l -= 2, r.Data = r.Info === 1 ? function(e) {
				var t = {}, n = t.EncryptionVersionInfo = dv(e, 4);
				if (n.Major != 1 || n.Minor != 1) throw "unrecognized version code " + n.Major + " : " + n.Minor;
				return t.Salt = e.read_shift(16), t.EncryptedVerifier = e.read_shift(16), t.EncryptedVerifierHash = e.read_shift(16), t;
			}(e, t) : function(e, t) {
				var n = {}, r = n.EncryptionVersionInfo = dv(e, 4);
				if (t -= 4, r.Minor != 2) throw Error("unrecognized minor version code: " + r.Minor);
				if (r.Major > 4 || r.Major < 2) throw Error("unrecognized major version code: " + r.Major);
				n.Flags = e.read_shift(4), t -= 4;
				var i = e.read_shift(4);
				return t -= 4, n.EncryptionHeader = _v(e, i), t -= i, n.EncryptionVerifier = ey(e, t), n;
			}(e, t), r;
		}(e, t - 2, r) : function(e, t, n, r) {
			var i = {
				key: g_(e),
				verificationBytes: g_(e)
			};
			return n.password && (i.verifier = function(e) {
				var t = 0, n, r = uv(e), i = r.length + 1, a, o, s, c, l;
				for (n = fi(i), n[0] = r.length, a = 1; a != i; ++a) n[a] = r[a - 1];
				for (a = i - 1; a >= 0; --a) o = n[a], s = t & 16384 ? 1 : 0, c = t << 1 & 32767, l = s | c, t = l ^ o;
				return t ^ 52811;
			}(n.password)), r.valid = i.verificationBytes === i.verifier, r.valid && (r.insitu = oy(n.password)), i;
		}(e, n.biff >= 8 ? t : t - 2, n, r), r;
	} },
	49: { f: function(e, t, n) {
		var r = {
			dyHeight: e.read_shift(2),
			fl: e.read_shift(2)
		};
		switch (n && n.biff || 8) {
			case 2: break;
			case 3:
			case 4:
				e.l += 2;
				break;
			default: e.l += 10;
		}
		return r.name = t1(e, 0, n), r;
	} },
	51: { f: g_ },
	60: {},
	61: { f: function(e) {
		var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(2), i = e.read_shift(2), a = e.read_shift(2), o = e.read_shift(2), s = e.read_shift(2), c = e.read_shift(2), l = e.read_shift(2);
		return {
			Pos: [t, n],
			Dim: [r, i],
			Flags: a,
			CurTab: o,
			FirstTab: s,
			Selected: c,
			TabRatio: l
		};
	} },
	64: { f: h_ },
	65: { f: function() {} },
	66: { f: g_ },
	77: {},
	80: {},
	81: {},
	82: {},
	85: { f: g_ },
	89: {},
	90: {},
	91: {},
	92: { f: function(e, t, n) {
		if (n.enc) return e.l += t, "";
		var r = e.l, i = a1(e, 0, n);
		return e.read_shift(t + r - e.l), i;
	} },
	93: { f: function(e, t, n) {
		if (n && n.biff < 8) return function(e, t, n) {
			e.l += 4;
			var r = e.read_shift(2), i = e.read_shift(2), a = e.read_shift(2);
			e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 2, e.l += 6, t -= 36;
			var o = [];
			return o.push((d0[r] || fp)(e, t, n)), {
				cmo: [
					i,
					r,
					a
				],
				ft: o
			};
		}(e, t, n);
		var r = t0(e, 22);
		return {
			cmo: r,
			ft: function(e, t) {
				for (var n = e.l + t, r = []; e.l < n;) {
					var i = e.read_shift(2);
					e.l -= 2;
					try {
						r[i] = r0[i](e, n - e.l);
					} catch {
						return e.l = n, r;
					}
				}
				return e.l != n && (e.l = n), r;
			}(e, t - 22, r[1])
		};
	} },
	94: {},
	95: { f: h_ },
	96: {},
	97: {},
	99: { f: h_ },
	125: { f: f0 },
	128: { f: function(e) {
		e.l += 4;
		var t = [e.read_shift(2), e.read_shift(2)];
		if (t[0] !== 0 && t[0]--, t[1] !== 0 && t[1]--, t[0] > 7 || t[1] > 7) throw Error("Bad Gutters: " + t.join("|"));
		return t;
	} },
	129: { f: function(e, t, n) {
		var r = n && n.biff == 8 || t == 2 ? e.read_shift(2) : (e.l += t, 0);
		return {
			fDialog: r & 16,
			fBelow: r & 64,
			fRight: r & 128
		};
	} },
	130: { f: g_ },
	131: { f: h_ },
	132: { f: h_ },
	133: { f: function(e, t, n) {
		var r = "";
		if (n.biff == 4) return (r = t1(e, 0, n)).length === 0 && (r = "Sheet1"), { name: r };
		var i = e.read_shift(4), a = e.read_shift(1) & 3, o = e.read_shift(1);
		switch (o) {
			case 0:
				o = "Worksheet";
				break;
			case 1:
				o = "Macrosheet";
				break;
			case 2:
				o = "Chartsheet";
				break;
			case 6: o = "VBAModule";
		}
		return (r = t1(e, 0, n)).length === 0 && (r = "Sheet1"), {
			pos: i,
			hs: a,
			dt: o,
			name: r
		};
	} },
	134: {},
	140: { f: function(e) {
		var t = [0, 0], n = e.read_shift(2);
		return t[0] = _h[n] || n, n = e.read_shift(2), t[1] = _h[n] || n, t;
	} },
	141: { f: g_ },
	144: {},
	146: { f: function(e) {
		for (var t = e.read_shift(2), n = []; t-- > 0;) n.push(d1(e, 8));
		return n;
	} },
	151: {},
	152: {},
	153: {},
	154: {},
	155: {},
	156: { f: g_ },
	157: {},
	158: {},
	160: { f: __ },
	161: { f: function(e, t) {
		var n = {};
		return t < 32 || (e.l += 16, n.header = ch(e, 8), n.footer = ch(e, 8), e.l += 2), n;
	} },
	174: {},
	175: {},
	176: {},
	177: {},
	178: {},
	180: {},
	181: {},
	182: {},
	184: {},
	185: {},
	189: { f: function(e, t) {
		for (var n = e.l + t - 2, r = e.read_shift(2), i = e.read_shift(2), a = []; e.l < n;) a.push(h1(e));
		if (e.l !== n) throw Error("MulRK read error");
		var o = e.read_shift(2);
		if (a.length != o - i + 1) throw Error("MulRK length mismatch");
		return {
			r,
			c: i,
			C: o,
			rkrec: a
		};
	} },
	190: { f: function(e, t) {
		for (var n = e.l + t - 2, r = e.read_shift(2), i = e.read_shift(2), a = []; e.l < n;) a.push(e.read_shift(2));
		if (e.l !== n) throw Error("MulBlank read error");
		var o = e.read_shift(2);
		if (a.length != o - i + 1) throw Error("MulBlank length mismatch");
		return {
			r,
			c: i,
			C: o,
			ixfe: a
		};
	} },
	193: { f: m_ },
	197: {},
	198: {},
	199: {},
	200: {},
	201: {},
	202: { f: h_ },
	203: {},
	204: {},
	205: {},
	206: {},
	207: {},
	208: {},
	209: {},
	210: {},
	211: {},
	213: {},
	215: {},
	216: {},
	217: {},
	218: { f: g_ },
	220: {},
	221: { f: h_ },
	222: {},
	224: { f: function(e, t, n) {
		var r = {};
		return r.ifnt = e.read_shift(2), r.numFmtId = e.read_shift(2), r.flags = e.read_shift(2), r.fStyle = r.flags >> 2 & 1, t -= 6, r.data = function(e, t, n, r) {
			var i = {}, a = e.read_shift(4), o = e.read_shift(4), s = e.read_shift(4), c = e.read_shift(2);
			return i.patternType = eg[s >> 26], r.cellStyles && (i.alc = a & 7, i.fWrap = a >> 3 & 1, i.alcV = a >> 4 & 7, i.fJustLast = a >> 7 & 1, i.trot = a >> 8 & 255, i.cIndent = a >> 16 & 15, i.fShrinkToFit = a >> 20 & 1, i.iReadOrder = a >> 22 & 2, i.fAtrNum = a >> 26 & 1, i.fAtrFnt = a >> 27 & 1, i.fAtrAlc = a >> 28 & 1, i.fAtrBdr = a >> 29 & 1, i.fAtrPat = a >> 30 & 1, i.fAtrProt = a >> 31 & 1, i.dgLeft = o & 15, i.dgRight = o >> 4 & 15, i.dgTop = o >> 8 & 15, i.dgBottom = o >> 12 & 15, i.icvLeft = o >> 16 & 127, i.icvRight = o >> 23 & 127, i.grbitDiag = o >> 30 & 3, i.icvTop = s & 127, i.icvBottom = s >> 7 & 127, i.icvDiag = s >> 14 & 127, i.dgDiag = s >> 21 & 15, i.icvFore = c & 127, i.icvBack = c >> 7 & 127, i.fsxButton = c >> 14 & 1), i;
		}(e, t, r.fStyle, n), r;
	} },
	225: { f: function(e, t) {
		return t === 0 || e.read_shift(2), 1200;
	} },
	226: { f: m_ },
	227: {},
	229: { f: function(e, t) {
		for (var n = [], r = e.read_shift(2); r--;) n.push(g1(e, t));
		return n;
	} },
	233: {},
	235: {},
	236: {},
	237: {},
	239: {},
	240: {},
	241: {},
	242: {},
	244: {},
	245: {},
	246: {},
	247: {},
	248: {},
	249: {},
	251: {},
	252: { f: function(e, t) {
		for (var n = e.l + t, r = e.read_shift(4), i = e.read_shift(4), a = [], o = 0; o != i && e.l < n; ++o) a.push(n1(e));
		return a.Count = r, a.Unique = i, a;
	} },
	253: { f: function(e, t, n) {
		var r = f1(e, t, n);
		return r.isst = e.read_shift(4), r;
	} },
	255: { f: function(e, t) {
		var n = {};
		return n.dsst = e.read_shift(2), e.l += t - 2, n;
	} },
	256: {},
	259: {},
	290: {},
	311: {},
	312: {},
	315: {},
	317: { f: __ },
	318: {},
	319: {},
	320: {},
	330: {},
	331: {},
	333: {},
	334: {},
	335: {},
	336: {},
	337: {},
	338: {},
	339: {},
	340: {},
	351: {},
	352: { f: h_ },
	353: { f: m_ },
	401: {},
	402: {},
	403: {},
	404: {},
	405: {},
	406: {},
	407: {},
	408: {},
	425: {},
	426: {},
	427: {},
	428: {},
	429: {},
	430: { f: function(e, t, n) {
		var r = e.l + t, i = e.read_shift(2), a = e.read_shift(2);
		if (n.sbcch = a, a == 1025 || a == 14849) return [a, i];
		if (a < 1 || a > 255) throw Error("Unexpected SupBook type: " + a);
		for (var o = r1(e, a), s = []; r > e.l;) s.push(i1(e));
		return [
			a,
			i,
			o,
			s
		];
	} },
	431: { f: h_ },
	432: {},
	433: {},
	434: {},
	437: {},
	438: { f: function(e, t, n) {
		var r = e.l, i = "";
		try {
			e.l += 4;
			var a = (n.lastobj || { cmo: [0, 0] }).cmo[1];
			[
				0,
				5,
				7,
				11,
				12,
				14
			].indexOf(a) == -1 ? e.l += 6 : o1(e, 6, n);
			var o = e.read_shift(2);
			e.read_shift(2), g_(e, 2);
			var s = e.read_shift(2);
			e.l += s;
			for (var c = 1; c < e.lens.length - 1; ++c) {
				if (e.l - r != e.lens[c]) throw Error("TxO: bad continue record");
				var l = e[e.l], u = r1(e, e.lens[c + 1] - e.lens[c] - 1);
				if ((i += u).length >= (l ? o : 2 * o)) break;
			}
			if (i.length !== o && i.length !== o * 2) throw Error("cchText: " + o + " != " + i.length);
			return e.l = r + t, { t: i };
		} catch {
			return e.l = r + t, { t: i };
		}
	} },
	439: { f: h_ },
	440: { f: function(e, t) {
		var n = g1(e, 8);
		return e.l += 16, [n, function(e, t) {
			var n = e.l + t, r = e.read_shift(4);
			if (r !== 2) throw Error("Unrecognized streamVersion: " + r);
			var i = e.read_shift(2);
			e.l += 2;
			var a, o, s, c, l = "", u, d;
			i & 16 && (a = l1(e, n - e.l)), i & 128 && (o = l1(e, n - e.l)), (i & 257) == 257 && (s = l1(e, n - e.l)), (i & 257) == 1 && (c = function(e, t) {
				var n = e.read_shift(16);
				switch (t -= 16, n) {
					case "e0c9ea79f9bace118c8200aa004ba90b": return s1(e, t);
					case "0303000000000000c000000000000046": return c1(e, t);
					default: throw Error("Unsupported Moniker " + n);
				}
			}(e, n - e.l)), i & 8 && (l = l1(e, n - e.l)), i & 32 && (u = e.read_shift(16)), i & 64 && (d = e_(e)), e.l = n;
			var f = o || s || c || "";
			f && l && (f += "#" + l), f ||= "#" + l, i & 2 && f.charAt(0) == "/" && f.charAt(1) != "/" && (f = "file://" + f);
			var p = { Target: f };
			return u && (p.guid = u), d && (p.time = d), a && (p.Tooltip = a), p;
		}(e, t - 24)];
	} },
	441: {},
	442: { f: i1 },
	443: {},
	444: { f: g_ },
	445: {},
	446: {},
	448: { f: m_ },
	449: {
		f: function(e) {
			return e.read_shift(2), e.read_shift(4);
		},
		r: 2
	},
	450: { f: m_ },
	512: { f: o0 },
	513: { f: f1 },
	515: { f: function(e, t, n) {
		n.biffguess && n.biff == 2 && (n.biff = 5);
		var r = f1(e, 6, n);
		return r.val = ch(e, 8), r;
	} },
	516: { f: function(e, t, n) {
		n.biffguess && n.biff == 2 && (n.biff = 5);
		var r = e.l + t, i = f1(e, t, n);
		return i.val = i1(e, r - e.l, n), i;
	} },
	517: { f: function(e, t, n) {
		var r = f1(e, 6, n), i = e1(e, 2);
		return r.val = i, r.t = i === !0 || i === !1 ? "b" : "e", r;
	} },
	519: { f: i1 },
	520: { f: function(e) {
		var t = {};
		t.r = e.read_shift(2), t.c = e.read_shift(2), t.cnt = e.read_shift(2) - t.c;
		var n = e.read_shift(2);
		e.l += 4;
		var r = e.read_shift(1);
		return e.l += 3, r & 7 && (t.level = r & 7), r & 32 && (t.hidden = !0), r & 64 && (t.hpt = n / 20), t;
	} },
	523: {},
	545: { f: u0 },
	549: { f: a0 },
	566: {},
	574: { f: function(e, t, n) {
		return n && n.biff >= 2 && n.biff < 5 ? {} : { RTL: e.read_shift(2) & 64 };
	} },
	638: { f: function(e) {
		var t = e.read_shift(2), n = e.read_shift(2), r = h1(e);
		return {
			r: t,
			c: n,
			ixfe: r[0],
			rknum: r[1]
		};
	} },
	659: {},
	1048: {},
	1054: { f: function(e, t, n) {
		return [e.read_shift(2), a1(e, 0, n)];
	} },
	1084: {},
	1212: { f: function(e, t, n) {
		var r = _1(e, 6);
		e.l++;
		var i = e.read_shift(1);
		return t -= 8, [
			function(e, t, n) {
				var r = e.l + t, i, a = e.read_shift(2), o = d3(e, a, n);
				return a == 65535 ? [[], fp(e, t - 2)] : (t !== a + 2 && (i = u3(e, r - a - 2, o, n)), [o, i]);
			}(e, t, n),
			i,
			r
		];
	} },
	2048: { f: function(e, t) {
		e.read_shift(2);
		var n = g1(e, 8), r = e.read_shift((t - 10) / 2, "dbcs-cont");
		return r = r.replace(ea, ""), [n, r];
	} },
	2049: {},
	2050: {},
	2051: {},
	2052: {},
	2053: {},
	2054: {},
	2055: {},
	2056: {},
	2057: { f: i0 },
	2058: {},
	2059: {},
	2060: {},
	2061: {},
	2062: {},
	2063: {},
	2064: {},
	2066: {},
	2067: {},
	2128: {},
	2129: {},
	2130: {},
	2131: {},
	2132: {},
	2133: {},
	2134: {},
	2135: {},
	2136: {},
	2137: {},
	2138: {},
	2146: {},
	2147: { r: 12 },
	2148: {},
	2149: {},
	2150: {},
	2151: { f: m_ },
	2152: {},
	2154: {},
	2155: {},
	2156: {},
	2161: {},
	2162: {},
	2164: {},
	2165: {},
	2166: {},
	2167: {},
	2168: {},
	2169: {},
	2170: {},
	2171: {},
	2172: {
		f: function(e) {
			e.l += 2;
			var t = {
				cxfs: 0,
				crc: 0
			};
			return t.cxfs = e.read_shift(2), t.crc = e.read_shift(4), t;
		},
		r: 12
	},
	2173: {
		f: function(e, t) {
			var n = e.l + t;
			e.l += 2;
			var r = e.read_shift(2);
			e.l += 2;
			for (var i = e.read_shift(2), a = []; i-- > 0;) a.push(g2(e, n - e.l));
			return {
				ixfe: r,
				ext: a
			};
		},
		r: 12
	},
	2174: {},
	2175: {},
	2180: {},
	2181: {},
	2182: {},
	2183: {},
	2184: {},
	2185: {},
	2186: {},
	2187: {},
	2188: {
		f: h_,
		r: 12
	},
	2189: {},
	2190: { r: 12 },
	2191: {},
	2192: {},
	2194: {},
	2195: {},
	2196: {
		f: function(e, t, n) {
			if (n.biff < 8) e.l += t;
			else {
				var r = e.read_shift(2), i = e.read_shift(2);
				return [r1(e, r, n), r1(e, i, n)];
			}
		},
		r: 12
	},
	2197: {},
	2198: {
		f: function(e, t, n) {
			var r = e.l + t;
			if (e.read_shift(4) !== 124226) {
				if (!n.cellStyles) e.l = r;
				else {
					var i = e.slice(e.l);
					e.l = r;
					var a;
					try {
						a = hl(i, { type: "array" });
					} catch {
						return;
					}
					var o = fl(a, "theme/theme/theme1.xml", !0);
					if (o) return d2(o, n);
				}
			}
		},
		r: 12
	},
	2199: {},
	2200: {},
	2201: {},
	2202: {
		f: function(e) {
			return [
				e.read_shift(4) !== 0,
				e.read_shift(4) !== 0,
				e.read_shift(4)
			];
		},
		r: 12
	},
	2203: { f: m_ },
	2204: {},
	2205: {},
	2206: {},
	2207: {},
	2211: { f: function(e) {
		var t = function(e) {
			var t = e.read_shift(2), n = e.read_shift(2);
			return e.l += 8, {
				type: t,
				flags: n
			};
		}(e);
		if (t.type != 2211) throw Error("Invalid Future Record " + t.type);
		return e.read_shift(4) !== 0;
	} },
	2212: {},
	2213: {},
	2214: {},
	2215: {},
	4097: {},
	4098: {},
	4099: {},
	4102: {},
	4103: {},
	4105: {},
	4106: {},
	4107: {},
	4108: {},
	4109: {},
	4116: {},
	4117: {},
	4118: {},
	4119: {},
	4120: {},
	4121: {},
	4122: {},
	4123: {},
	4124: {},
	4125: {},
	4126: {},
	4127: {},
	4128: {},
	4129: {},
	4130: {},
	4132: {},
	4133: {},
	4134: { f: g_ },
	4135: {},
	4146: {},
	4147: {},
	4148: {},
	4149: {},
	4154: {},
	4156: {},
	4157: {},
	4158: {},
	4159: {},
	4160: {},
	4161: {},
	4163: {},
	4164: { f: function(e, t, n) {
		var r = { area: !1 };
		if (n.biff != 5) return e.l += t, r;
		var i = e.read_shift(1);
		return e.l += 3, i & 16 && (r.area = !0), r;
	} },
	4165: {},
	4166: {},
	4168: {},
	4170: {},
	4171: {},
	4174: {},
	4175: {},
	4176: {},
	4177: {},
	4187: {},
	4188: { f: function(e) {
		for (var t = e.read_shift(2), n = []; t-- > 0;) n.push(d1(e, 8));
		return n;
	} },
	4189: {},
	4191: {},
	4192: {},
	4193: {},
	4194: {},
	4195: {},
	4196: {},
	4197: {},
	4198: {},
	4199: {},
	4200: {},
	0: { f: o0 },
	1: {},
	2: { f: function(e, t, n) {
		var r = f1(e, 7, n), i = e.read_shift(2);
		return r.t = "n", r.val = i, r;
	} },
	3: { f: function(e, t, n) {
		var r = f1(e, 7, n), i = ch(e, 8);
		return r.t = "n", r.val = i, r;
	} },
	4: { f: function(e, t, n) {
		n.biffguess && n.biff == 5 && (n.biff = 2);
		var r = f1(e, 7, n), i = a1(e, t - 7, n);
		return r.t = "str", r.val = i, r;
	} },
	5: { f: function(e, t, n) {
		var r = e.l + 7, i = f1(e, 6, n);
		e.l = r;
		var a = e1(e, 2);
		return i.val = a, i.t = a === !0 || a === !1 ? "b" : "e", i;
	} },
	7: { f: function(e) {
		var t = e.read_shift(1);
		return t === 0 ? (e.l++, "") : e.read_shift(t, "sbcs-cont");
	} },
	8: {},
	9: { f: i0 },
	11: {},
	22: { f: g_ },
	30: { f: a1 },
	31: {},
	32: {},
	33: { f: u0 },
	36: {},
	37: { f: a0 },
	50: { f: function(e, t) {
		e.l += 6, e.l += 2, e.l += 1, e.l += 3, e.l += 1, e.l += t - 13;
	} },
	62: {},
	52: {},
	67: { f: function(e) {
		var t = {};
		return t.ifnt = e.read_shift(1), e.l++, t.flags = e.read_shift(1), t.numFmtId = t.flags & 63, t.flags >>= 6, t.fStyle = 0, t.data = {}, t;
	} },
	68: { f: g_ },
	69: {},
	86: {},
	126: {},
	127: { f: function(e) {
		var t = e.read_shift(2), n = e.read_shift(2), r = e.read_shift(4), i = {
			fmt: t,
			env: n,
			len: r,
			data: e.slice(e.l, e.l + r)
		};
		return e.l += r, i;
	} },
	135: {},
	136: {},
	137: {},
	143: { f: function(e) {
		var t = e.read_shift(4), n = e.read_shift(1), r = e.read_shift(n, "sbcs");
		return r.length === 0 && (r = "Sheet1"), {
			flags: t,
			name: r
		};
	} },
	145: {},
	148: {},
	149: {},
	150: {},
	169: {},
	171: {},
	188: {},
	191: {},
	192: {},
	194: {},
	195: {},
	214: { f: function(e, t, n) {
		var r = e.l + t, i = f1(e, 6, n), a = r1(e, e.read_shift(2), n);
		return e.l = r, i.t = "str", i.val = a, i;
	} },
	223: {},
	234: {},
	354: {},
	421: {},
	518: { f: e6 },
	521: { f: i0 },
	536: { f: c0 },
	547: { f: s0 },
	561: {},
	579: { f: function(e) {
		var t = {};
		return t.ifnt = e.read_shift(1), t.numFmtId = e.read_shift(1), t.flags = e.read_shift(2), t.fStyle = t.flags >> 2 & 1, t.data = {}, t;
	} },
	1030: { f: e6 },
	1033: { f: i0 },
	1091: { f: function(e) {
		var t = {};
		return t.ifnt = e.read_shift(1), t.numFmtId = e.read_shift(1), t.flags = e.read_shift(2), t.fStyle = t.flags >> 2 & 1, t.data = {}, t;
	} },
	2157: {},
	2163: {},
	2177: {},
	2240: {},
	2241: {},
	2242: {},
	2243: {},
	2244: {},
	2245: {},
	2246: {},
	2247: {},
	2248: {},
	2249: {},
	2250: {},
	2251: {},
	2262: { r: 12 },
	101: {},
	102: {},
	105: {},
	106: {},
	107: {},
	109: {},
	112: {},
	114: {},
	29282: {}
};
function fx(e, t, n, r) {
	if (!isNaN(t)) {
		var i = r || (n || []).length || 0, a = e.next(4);
		a.write_shift(2, t), a.write_shift(2, i), i > 0 && gf(n) && e.push(n);
	}
}
function px(e, t) {
	var n = t || {}, r = n.dense == null ? ai : n.dense, i = {};
	r && (i["!data"] = []), e = el(e, "<!--", "-->");
	var a = e.match(/<table/i);
	if (!a) throw Error("Invalid HTML: could not find <table>");
	var o = e.match(/<\/table/i), s = a.index, c = o && o.index || e.length, l = pc(e.slice(s, c), /(:?<tr[^<>]*>)/i, "<tr>"), u = -1, d = 0, f = 0, p = 0, m = {
		s: {
			r: 1e7,
			c: 1e7
		},
		e: {
			r: 0,
			c: 0
		}
	}, h = [];
	for (s = 0; s < l.length; ++s) {
		var g = l[s].trim(), _ = g.slice(0, 3).toLowerCase();
		if (_ == "<tr") {
			if (++u, n.sheetRows && n.sheetRows <= u) {
				--u;
				break;
			}
			d = 0;
		} else if (_ == "<td" || _ == "<th") {
			var v = g.split(/<\/t[dh]>/i);
			for (c = 0; c < v.length; ++c) {
				var y = v[c].trim();
				if (y.match(/<t[dh]/i)) {
					for (var b = y, x = 0; b.charAt(0) == "<" && (x = b.indexOf(">")) > -1;) b = b.slice(x + 1);
					for (var S = 0; S < h.length; ++S) {
						var C = h[S];
						C.s.c == d && C.s.r < u && u <= C.e.r && (d = C.e.c + 1, S = -1);
					}
					var w = K(y.slice(0, y.indexOf(">")));
					p = w.colspan ? +w.colspan : 1, ((f = +w.rowspan) > 1 || p > 1) && h.push({
						s: {
							r: u,
							c: d
						},
						e: {
							r: u + (f || 1) - 1,
							c: d + p - 1
						}
					});
					var T = w.t || w["data-t"] || "";
					if (!b.length) d += p;
					else if (b = nd(b), m.s.r > u && (m.s.r = u), m.e.r < u && (m.e.r = u), m.s.c > d && (m.s.c = d), m.e.c < d && (m.e.c = d), !b.length) d += p;
					else {
						var E = {
							t: "s",
							v: b
						};
						n.raw || !b.trim().length || T == "s" || (b === "TRUE" ? E = {
							t: "b",
							v: !0
						} : b === "FALSE" ? E = {
							t: "b",
							v: !1
						} : isNaN(oc(b)) ? isNaN(fc(b).getDate()) ? b.charCodeAt(0) == 35 && rg[b] != null && (E.t = "e", E.w = b, E.v = rg[b]) : (E = {
							t: "d",
							v: rc(b)
						}, n.UTC === !1 && (E.v = mc(E.v)), n.cellDates || (E = {
							t: "n",
							v: hs(E.v)
						}), E.z = n.dateNF || U[14]) : E = {
							t: "n",
							v: oc(b)
						}), E.cellText !== !1 && (E.w = b), r ? (i["!data"][u] || (i["!data"][u] = []), i["!data"][u][d] = E) : i[Y({
							r: u,
							c: d
						})] = E, d += p;
					}
				}
			}
		}
	}
	return i["!ref"] = X(m), h.length && (i["!merges"] = h), i;
}
function mx(e, t, n, r) {
	for (var i = e["!merges"] || [], a = [], o = {}, s = e["!data"] != null, c = t.s.c; c <= t.e.c; ++c) {
		for (var l = 0, u = 0, d = 0; d < i.length; ++d) if (!(i[d].s.r > n || i[d].s.c > c) && !(i[d].e.r < n || i[d].e.c < c)) {
			if (i[d].s.r < n || i[d].s.c < c) {
				l = -1;
				break;
			}
			l = i[d].e.r - i[d].s.r + 1, u = i[d].e.c - i[d].s.c + 1;
			break;
		}
		if (!(l < 0)) {
			var f = J(c) + rm(n), p = s ? (e["!data"][n] || [])[c] : e[f];
			p && p.t == "n" && p.v != null && !isFinite(p.v) && (p = isNaN(p.v) ? {
				t: "e",
				v: 36,
				w: ng[36]
			} : {
				t: "e",
				v: 7,
				w: ng[7]
			});
			var m = p && p.v != null && (p.h || du(p.w || (um(p), p.w) || "")) || "";
			o = {}, l > 1 && (o.rowspan = l), u > 1 && (o.colspan = u), r.editable ? m = "<span contenteditable=\"true\">" + m + "</span>" : p && (o["data-t"] = p && p.t || "z", p.v != null && (o["data-v"] = du(p.v instanceof Date ? p.v.toISOString() : p.v)), p.z != null && (o["data-z"] = p.z), p.l && (p.l.Target || "#").charAt(0) != "#" && (m = "<a href=\"" + du(p.l.Target) + "\">" + m + "</a>")), o.id = (r.id || "sjs") + "-" + f, a.push(sd("td", m, o));
		}
	}
	return "<tr>" + a.join("") + "</tr>";
}
function hx(e, t, n) {
	var r = t.rows;
	if (!r) throw "Unsupported origin when " + t.tagName + " is not a TABLE";
	var i = n || {}, a = e["!data"] != null, o = 0, s = 0;
	if (i.origin != null) {
		if (typeof i.origin == "number") o = i.origin;
		else {
			var c = typeof i.origin == "string" ? om(i.origin) : i.origin;
			o = c.r, s = c.c;
		}
	}
	var l = Math.min(i.sheetRows || 1e7, r.length), u = {
		s: {
			r: 0,
			c: 0
		},
		e: {
			r: o,
			c: s
		}
	};
	if (e["!ref"]) {
		var d = sm(e["!ref"]);
		u.s.r = Math.min(u.s.r, d.s.r), u.s.c = Math.min(u.s.c, d.s.c), u.e.r = Math.max(u.e.r, d.e.r), u.e.c = Math.max(u.e.c, d.e.c), o == -1 && (u.e.r = o = d.e.r + 1);
	}
	var f = [], p = 0, m = e["!rows"] ||= [], h = 0, g = 0, _ = 0, v = 0, y = 0, b = 0;
	for (e["!cols"] ||= []; h < r.length && g < l; ++h) {
		var x = r[h];
		if (_x(x)) {
			if (i.display) continue;
			m[g] = { hidden: !0 };
		}
		var S = x.cells;
		for (_ = v = 0; _ < S.length; ++_) {
			var C = S[_];
			if (!(i.display && _x(C))) {
				var w = C.hasAttribute("data-v") ? C.getAttribute("data-v") : C.hasAttribute("v") ? C.getAttribute("v") : nd(C.innerHTML), T = C.getAttribute("data-z") || C.getAttribute("z");
				for (p = 0; p < f.length; ++p) {
					var E = f[p];
					E.s.c == v + s && E.s.r < g + o && g + o <= E.e.r && (v = E.e.c + 1 - s, p = -1);
				}
				b = +C.getAttribute("colspan") || 1, ((y = +C.getAttribute("rowspan") || 1) > 1 || b > 1) && f.push({
					s: {
						r: g + o,
						c: v + s
					},
					e: {
						r: g + o + (y || 1) - 1,
						c: v + s + (b || 1) - 1
					}
				});
				var D = {
					t: "s",
					v: w
				}, O = C.getAttribute("data-t") || C.getAttribute("t") || "";
				w != null && (w.length == 0 ? D.t = O || "z" : i.raw || w.trim().length == 0 || O == "s" || (O == "e" && ng[+w] ? D = {
					t: "e",
					v: +w,
					w: ng[+w]
				} : w === "TRUE" ? D = {
					t: "b",
					v: !0
				} : w === "FALSE" ? D = {
					t: "b",
					v: !1
				} : isNaN(oc(w)) ? isNaN(fc(w).getDate()) ? w.charCodeAt(0) == 35 && rg[w] != null && (D = {
					t: "e",
					v: rg[w],
					w
				}) : (D = {
					t: "d",
					v: rc(w)
				}, i.UTC && (D.v = hc(D.v)), i.cellDates || (D = {
					t: "n",
					v: hs(D.v)
				}), D.z = i.dateNF || U[14]) : D = {
					t: "n",
					v: oc(w)
				})), D.z === void 0 && T != null && (D.z = T);
				var k = "", A = C.getElementsByTagName("A");
				if (A && A.length) for (var j = 0; j < A.length && !(A[j].hasAttribute("href") && (k = A[j].getAttribute("href")).charAt(0) != "#"); ++j);
				k && k.charAt(0) != "#" && k.slice(0, 11).toLowerCase() != "javascript:" && (D.l = { Target: k }), a ? (e["!data"][g + o] || (e["!data"][g + o] = []), e["!data"][g + o][v + s] = D) : e[Y({
					c: v + s,
					r: g + o
				})] = D, u.e.c < v + s && (u.e.c = v + s), v += b;
			}
		}
		++g;
	}
	return f.length && (e["!merges"] = (e["!merges"] || []).concat(f)), u.e.r = Math.max(u.e.r, g - 1 + o), e["!ref"] = X(u), g >= l && (e["!fullref"] = X((u.e.r = r.length - h + g - 1 + o, u))), e;
}
function gx(e, t) {
	var n = t || {}, r = {};
	return n.dense && (r["!data"] = []), hx(r, e, t);
}
function _x(e) {
	var t = "", n = e.ownerDocument.defaultView && typeof e.ownerDocument.defaultView.getComputedStyle == "function" ? e.ownerDocument.defaultView.getComputedStyle : typeof getComputedStyle == "function" ? getComputedStyle : null;
	return n && (t = n(e).getPropertyValue("display")), (t ||= e.style && e.style.display) === "none";
}
function e5(e) {
	return [q(e.replace(/[\t\r\n]/g, " ").trim().replace(/ +/g, " ").replace(/<text:s\/>/g, " ").replace(/<text:s text:c="(\d+)"\/>/g, function(e, t) {
		return Array(parseInt(t, 10) + 1).join(" ");
	}).replace(/<text:tab[^<>]*\/>/g, "	").replace(/<text:line-break\/>/g, "\n").replace(/<[^<>]*>/g, ""))];
}
function t5(e, t, n) {
	var r = n || {}, i = cd(e);
	ld.lastIndex = 0, i = gc(el(i, "<!--", "-->"));
	for (var a, o, s = "", c = "", l, u = 0, d = -1, f = ""; a = ld.exec(i);) switch (a[3] = a[3].replace(/_[\s\S]*$/, "")) {
		case "number-style":
		case "currency-style":
		case "percentage-style":
		case "date-style":
		case "time-style":
		case "text-style":
			a[1] === "/" ? (o["truncate-on-overflow"] == "false" && (s.match(/h/) ? s = s.replace(/h+/, "[$&]") : s.match(/m/) ? s = s.replace(/m+/, "[$&]") : s.match(/s/) && (s = s.replace(/s+/, "[$&]"))), r[o.name] = s, s = "") : a[0].charAt(a[0].length - 2) !== "/" && (s = "", o = K(a[0], !1));
			break;
		case "boolean-style":
			a[1] === "/" ? (r[o.name] = "General", s = "") : a[0].charAt(a[0].length - 2) !== "/" && (s = "", o = K(a[0], !1));
			break;
		case "boolean":
			s += "General";
			break;
		case "text":
			a[1] === "/" ? (f = i.slice(d, ld.lastIndex - a[0].length)) == "%" && o[0] == "<number:percentage-style" ? s += "%" : s += "\"" + f.replace(/"/g, "\"\"") + "\"" : a[0].charAt(a[0].length - 2) !== "/" && (d = ld.lastIndex);
			break;
		case "day":
			(l = K(a[0], !1)).style === "short" ? s += "d" : s += "dd";
			break;
		case "day-of-week":
			switch ((l = K(a[0], !1)).style) {
				case "short":
					s += "ddd";
					break;
				case "long":
					s += "dddd";
					break;
				default: s += "ddd";
			}
			break;
		case "era":
			(l = K(a[0], !1)).style === "short" ? s += "ee" : s += "eeee";
			break;
		case "hours":
			(l = K(a[0], !1)).style === "short" ? s += "h" : s += "hh";
			break;
		case "minutes":
			(l = K(a[0], !1)).style === "short" ? s += "m" : s += "mm";
			break;
		case "month":
			switch ((l = K(a[0], !1)).textual && (s += "mm"), l.style) {
				case "short":
					s += "m";
					break;
				case "long":
					s += "mm";
					break;
				default: s += "m";
			}
			break;
		case "seconds":
			(l = K(a[0], !1)).style === "short" ? s += "s" : s += "ss", l["decimal-places"] && (s += "." + G("0", +l["decimal-places"]));
			break;
		case "year":
			switch ((l = K(a[0], !1)).style) {
				case "short":
					s += "yy";
					break;
				case "long":
					s += "yyyy";
					break;
				default: s += "yy";
			}
			break;
		case "am-pm":
			s += "AM/PM";
			break;
		case "week-of-year":
		case "quarter":
			console.error("Excel does not support ODS format token " + a[3]);
			break;
		case "fill-character":
			a[1] === "/" ? (f = i.slice(d, ld.lastIndex - a[0].length), s += "\"" + f.replace(/"/g, "\"\"") + "\"*") : a[0].charAt(a[0].length - 2) !== "/" && (d = ld.lastIndex);
			break;
		case "scientific-number":
			l = K(a[0], !1), s += "0." + G("0", +l["min-decimal-places"] || +l["decimal-places"] || 2) + G("?", +l["decimal-places"] - l["min-decimal-places"] || 0) + "E" + (pu(l["forced-exponent-sign"]) ? "+" : "") + G("0", +l["min-exponent-digits"] || 2);
			break;
		case "fraction":
			+(l = K(a[0], !1))["min-integer-digits"] ? s += G("0", +l["min-integer-digits"]) : s += "#", s += " ", s += G("?", +l["min-numerator-digits"] || 1), s += "/", +l["denominator-value"] ? s += l["denominator-value"] : s += G("?", +l["min-denominator-digits"] || 1);
			break;
		case "currency-symbol":
			a[1] === "/" ? s += "\"" + i.slice(d, ld.lastIndex - a[0].length).replace(/"/g, "\"\"") + "\"" : a[0].charAt(a[0].length - 2) === "/" ? s += "$" : d = ld.lastIndex;
			break;
		case "text-properties":
			switch (((l = K(a[0], !1)).color || "").toLowerCase().replace("#", "")) {
				case "ff0000":
				case "red": s = "[Red]" + s;
			}
			break;
		case "text-content":
			s += "@";
			break;
		case "map":
			l = K(a[0], !1), q(l.condition) == "value()>=0" ? s = r[l["apply-style-name"]] + ";" + s : console.error("ODS number format may be incorrect: " + l.condition);
			break;
		case "number":
			if (a[1] === "/") break;
			l = K(a[0], !1), c = "", c += G("0", +l["min-integer-digits"] || 1), pu(l.grouping) && (c = to(G("#", Math.max(0, 4 - c.length)) + c)), (+l["min-decimal-places"] || +l["decimal-places"]) && (c += "."), +l["min-decimal-places"] && (c += G("0", +l["min-decimal-places"] || 1)), +l["decimal-places"] - (+l["min-decimal-places"] || 0) && (c += G("0", +l["decimal-places"] - (+l["min-decimal-places"] || 0))), s += c;
			break;
		case "embedded-text": a[1] === "/" ? u == 0 ? s += "\"" + i.slice(d, ld.lastIndex - a[0].length).replace(/"/g, "\"\"") + "\"" : s = s.slice(0, u) + "\"" + i.slice(d, ld.lastIndex - a[0].length).replace(/"/g, "\"\"") + "\"" + s.slice(u) : a[0].charAt(a[0].length - 2) !== "/" && (d = ld.lastIndex, u = -+K(a[0], !1).position || 0);
	}
	return r;
}
function n5(e, t, n) {
	var r = t || {};
	ai != null && r.dense == null && (r.dense = ai);
	var i = cd(e), a = [], o, s, c, l = "", u = 0, d, f, p = {}, m = [], h = {};
	r.dense && (h["!data"] = []);
	var g, _, v = { value: "" }, y = {}, b = "", x = 0, S, C = "", w = 0, T = [], E = [], D = -1, O = -1, k = {
		s: {
			r: 1e6,
			c: 1e7
		},
		e: {
			r: 0,
			c: 0
		}
	}, A = 0, j = n || {}, M = {}, N = [], P = {}, ee = 0, F = 0, te = [], ne = 1, I = 1, L = [], re = {
		Names: [],
		WBProps: {}
	}, R = {}, ie = ["", ""], ae = [], z = {}, oe = "", B = 0, se = !1, V = !1, ce = 0;
	for (ld.lastIndex = 0, i = gc(el(i, "<!--", "-->")); g = ld.exec(i);) switch (g[3] = g[3].replace(/_[\s\S]*$/, "")) {
		case "table":
		case "工作表":
			g[1] === "/" ? (k.e.c >= k.s.c && k.e.r >= k.s.r ? h["!ref"] = X(k) : h["!ref"] = "A1:A1", r.sheetRows > 0 && r.sheetRows <= k.e.r && (h["!fullref"] = h["!ref"], k.e.r = r.sheetRows - 1, h["!ref"] = X(k)), N.length && (h["!merges"] = N), te.length && (h["!rows"] = te), d.name = d.名称 || d.name, typeof JSON < "u" && JSON.stringify(d), m.push(d.name), p[d.name] = h, V = !1) : g[0].charAt(g[0].length - 2) !== "/" && (d = K(g[0], !1), D = O = -1, k.s.r = k.s.c = 1e7, k.e.r = k.e.c = 0, h = {}, r.dense && (h["!data"] = []), N = [], te = [], V = !0);
			break;
		case "table-row-group":
			g[1] === "/" ? --A : ++A;
			break;
		case "table-row":
		case "行":
			if (g[1] === "/") {
				D += ne, ne = 1;
				break;
			}
			if ((f = K(g[0], !1)).行号 ? D = f.行号 - 1 : D == -1 && (D = 0), (ne = +f["number-rows-repeated"] || 1) < 10) for (ce = 0; ce < ne; ++ce) A > 0 && (te[D + ce] = { level: A });
			O = -1;
			break;
		case "covered-table-cell":
			if (g[1] !== "/") {
				if (++O, v = K(g[0], !1), I = parseInt(v["number-columns-repeated"] || "1", 10) || 1, r.sheetStubs) {
					for (; I-- > 0;) r.dense ? (h["!data"][D] || (h["!data"][D] = []), h["!data"][D][O] = { t: "z" }) : h[Y({
						r: D,
						c: O
					})] = { t: "z" }, ++O;
					--O;
				} else O += I - 1;
			}
			b = "", T = [];
			break;
		case "table-cell":
		case "数据":
			if (g[0].charAt(g[0].length - 2) === "/") ++O, v = K(g[0], !1), I = parseInt(v["number-columns-repeated"] || "1", 10) || 1, _ = {
				t: "z",
				v: null
			}, v.formula && r.cellFormula != 0 && (_.f = l6(q(v.formula))), v["style-name"] && M[v["style-name"]] && (_.z = M[v["style-name"]]), (v.数据类型 || v["value-type"]) == "string" && (_.t = "s", _.v = q(v["string-value"] || ""), r.dense ? (h["!data"][D] || (h["!data"][D] = []), h["!data"][D][O] = _) : h[J(O) + rm(D)] = _), O += I - 1;
			else if (g[1] !== "/") {
				++O, b = C = "", x = w = 0, T = [], E = [], I = 1;
				var le = ne ? D + ne - 1 : D;
				if (O > k.e.c && (k.e.c = O), O < k.s.c && (k.s.c = O), D < k.s.r && (k.s.r = D), le > k.e.r && (k.e.r = le), v = K(g[0], !1), y = au(g[0], !0), ae = [], z = {}, _ = {
					t: v.数据类型 || v["value-type"],
					v: null
				}, v["style-name"] && M[v["style-name"]] && (_.z = M[v["style-name"]]), r.cellFormula) {
					if (v.formula && (v.formula = q(v.formula)), v["number-matrix-columns-spanned"] && v["number-matrix-rows-spanned"] && (ee = parseInt(v["number-matrix-rows-spanned"], 10) || 0, F = parseInt(v["number-matrix-columns-spanned"], 10) || 0, P = {
						s: {
							r: D,
							c: O
						},
						e: {
							r: D + ee - 1,
							c: O + F - 1
						}
					}, _.F = X(P), L.push([P, _.F])), v.formula) _.f = l6(v.formula);
					else for (ce = 0; ce < L.length; ++ce) D >= L[ce][0].s.r && D <= L[ce][0].e.r && O >= L[ce][0].s.c && O <= L[ce][0].e.c && (_.F = L[ce][1]);
				}
				switch ((v["number-columns-spanned"] || v["number-rows-spanned"]) && (ee = parseInt(v["number-rows-spanned"] || "1", 10) || 1, F = parseInt(v["number-columns-spanned"] || "1", 10) || 1, ee * F > 1 && (P = {
					s: {
						r: D,
						c: O
					},
					e: {
						r: D + ee - 1,
						c: O + F - 1
					}
				}, N.push(P))), v["number-columns-repeated"] && (I = parseInt(v["number-columns-repeated"], 10)), _.t) {
					case "boolean":
						_.t = "b", _.v = pu(v["boolean-value"]) || +v["boolean-value"] >= 1;
						break;
					case "float":
						_.t = "n", _.v = parseFloat(v.value), r.cellDates && _.z && _o(_.z) && (_.v = gs(_.v + (re.WBProps.date1904 ? 1462 : 0)), _.t = typeof _.v == "number" ? "n" : "d");
						break;
					case "percentage":
					case "currency":
						_.t = "n", _.v = parseFloat(v.value);
						break;
					case "date":
						_.t = "d", _.v = rc(v["date-value"], re.WBProps.date1904), r.cellDates || (_.t = "n", _.v = hs(_.v, re.WBProps.date1904)), _.z || (_.z = "m/d/yy");
						break;
					case "time":
						_.t = "n", _.v = _s(v["time-value"]) / 86400, r.cellDates && (_.v = gs(_.v), _.t = typeof _.v == "number" ? "n" : "d"), _.z || (_.z = "HH:MM:SS");
						break;
					case "number":
						_.t = "n", _.v = parseFloat(v.数据数值);
						break;
					default: if (_.t === "string" || _.t === "text" || !_.t) _.t = "s", v["string-value"] != null && (b = q(v["string-value"]), T = []);
					else throw Error("Unsupported value type " + _.t);
				}
			} else {
				if (se = !1, y["calcext:value-type"] == "error" && rg[b] != null && (_.t = "e", _.w = b, _.v = rg[b]), _.t === "s" && (_.v = b || "", T.length && (_.R = T), se = x == 0), R.Target && (_.l = R), ae.length > 0 && (_.c = ae, ae = []), b && r.cellText !== !1 && (_.w = b), se && (_.t = "z", delete _.v), (!se || r.sheetStubs) && !(r.sheetRows && r.sheetRows <= D)) for (var ue = 0; ue < ne; ++ue) {
					if (I = parseInt(v["number-columns-repeated"] || "1", 10), r.dense) for (h["!data"][D + ue] || (h["!data"][D + ue] = []), h["!data"][D + ue][O] = ue == 0 ? _ : ac(_); --I > 0;) h["!data"][D + ue][O + I] = ac(_);
					else for (h[Y({
						r: D + ue,
						c: O
					})] = _; --I > 0;) h[Y({
						r: D + ue,
						c: O + I
					})] = ac(_);
					k.e.c <= O && (k.e.c = O);
				}
				I = parseInt(v["number-columns-repeated"] || "1", 10), O += I - 1, I = 0, _ = {}, b = "", T = [];
			}
			R = {};
			break;
		case "document":
		case "document-content":
		case "电子表格文档":
		case "spreadsheet":
		case "主体":
		case "scripts":
		case "styles":
		case "font-face-decls":
		case "master-styles":
			if (g[1] === "/") {
				if ((o = a.pop())[0] !== g[3]) throw "Bad state: " + o;
			} else g[0].charAt(g[0].length - 2) !== "/" && a.push([g[3], !0]);
			break;
		case "annotation":
			if (g[1] === "/") {
				if ((o = a.pop())[0] !== g[3]) throw "Bad state: " + o;
				z.t = b, T.length && (z.R = T), z.a = oe, ae.push(z), b = C, x = w, T = E;
			} else if (g[0].charAt(g[0].length - 2) !== "/") {
				a.push([g[3], !1]);
				var de = K(g[0], !0);
				de.display && pu(de.display) || (ae.hidden = !0), C = b, w = x, E = T, b = "", x = 0, T = [];
			}
			oe = "", B = 0;
			break;
		case "creator":
			g[1] === "/" ? oe = i.slice(B, g.index) : B = g.index + g[0].length;
			break;
		case "meta":
		case "元数据":
		case "settings":
		case "config-item-set":
		case "config-item-map-indexed":
		case "config-item-map-entry":
		case "config-item-map-named":
		case "shapes":
		case "frame":
		case "text-box":
		case "image":
		case "data-pilot-tables":
		case "list-style":
		case "form":
		case "dde-links":
		case "event-listeners":
		case "chart":
			if (g[1] === "/") {
				if ((o = a.pop())[0] !== g[3]) throw "Bad state: " + o;
			} else g[0].charAt(g[0].length - 2) !== "/" && a.push([g[3], !1]);
			b = "", x = 0, T = [];
			break;
		case "scientific-number":
		case "currency-symbol":
		case "fill-character": break;
		case "text-style":
		case "boolean-style":
		case "number-style":
		case "currency-style":
		case "percentage-style":
		case "date-style":
		case "time-style":
			if (g[1] === "/") {
				var fe = ld.lastIndex;
				t5(i.slice(c, ld.lastIndex), t, j), ld.lastIndex = fe;
			} else g[0].charAt(g[0].length - 2) !== "/" && (c = ld.lastIndex - g[0].length);
			break;
		case "script":
		case "libraries":
		case "automatic-styles":
		case "default-style":
		case "page-layout": break;
		case "style":
			var pe = K(g[0], !1);
			pe.family == "table-cell" && j[pe["data-style-name"]] && (M[pe.name] = j[pe["data-style-name"]]);
			break;
		case "map":
		case "font-face":
		case "paragraph-properties":
		case "table-properties":
		case "table-column-properties":
		case "table-row-properties":
		case "table-cell-properties":
		case "number":
		case "fraction":
		case "day":
		case "month":
		case "year":
		case "era":
		case "day-of-week":
		case "week-of-year":
		case "quarter":
		case "hours":
		case "minutes":
		case "seconds":
		case "am-pm":
		case "boolean": break;
		case "text":
			if (g[0].slice(-2) === "/>") break;
			if (g[1] === "/") switch (a[a.length - 1][0]) {
				case "number-style":
				case "date-style":
				case "time-style": l += i.slice(u, g.index);
			}
			else u = g.index + g[0].length;
			break;
		case "named-range":
			s = K(g[0], !1), ie = u6(s["cell-range-address"]);
			var me = {
				Name: s.name,
				Ref: ie[0] + "!" + ie[1]
			};
			V && (me.Sheet = m.length), re.Names.push(me);
			break;
		case "text-content":
		case "text-properties":
		case "embedded-text":
		case "body":
		case "电子表格":
		case "forms":
		case "table-column":
		case "table-header-rows":
		case "table-rows":
		case "table-column-group":
		case "table-header-columns":
		case "table-columns": break;
		case "null-date":
			(s = K(g[0], !1))["date-value"] === "1904-01-01" && (re.WBProps.date1904 = !0);
			break;
		case "graphic-properties":
		case "calculation-settings":
		case "named-expressions":
		case "label-range":
		case "label-ranges":
		case "named-expression":
		case "sort":
		case "sort-by":
		case "sort-groups":
		case "tab":
		case "line-break":
		case "span": break;
		case "p":
		case "文本串":
			if (["master-styles"].indexOf(a[a.length - 1][0]) > -1) break;
			if (g[1] === "/" && (!v || !v["string-value"])) {
				var he = e5(i.slice(x, g.index), S);
				b = (b.length > 0 ? b + "\n" : "") + he[0];
			} else g[0].slice(-2) == "/>" ? b += "\n" : (S = K(g[0], !1), x = g.index + g[0].length);
			break;
		case "s": break;
		case "database-range":
			if (g[1] === "/") break;
			try {
				ie = u6(K(g[0])["target-range-address"]), p[ie[0]]["!autofilter"] = { ref: ie[1] };
			} catch {}
			break;
		case "date":
		case "object":
		case "title":
		case "标题":
		case "desc":
		case "binary-data":
		case "table-source":
		case "scenario":
		case "iteration":
		case "content-validations":
		case "content-validation":
		case "help-message":
		case "error-message":
		case "database-ranges":
		case "filter":
		case "filter-and":
		case "filter-or":
		case "filter-condition":
		case "filter-set-item":
		case "list-level-style-bullet":
		case "list-level-style-number":
		case "list-level-properties":
		case "sender-firstname":
		case "sender-lastname":
		case "sender-initials":
		case "sender-title":
		case "sender-position":
		case "sender-email":
		case "sender-phone-private":
		case "sender-fax":
		case "sender-company":
		case "sender-phone-work":
		case "sender-street":
		case "sender-city":
		case "sender-postal-code":
		case "sender-country":
		case "sender-state-or-province":
		case "author-name":
		case "author-initials":
		case "chapter":
		case "file-name":
		case "template-name":
		case "sheet-name":
		case "event-listener":
		case "initial-creator":
		case "creation-date":
		case "print-date":
		case "generator":
		case "document-statistic":
		case "user-defined":
		case "editing-duration":
		case "editing-cycles":
		case "config-item":
		case "page-number":
		case "page-count":
		case "time":
		case "cell-range-source":
		case "detective":
		case "operation":
		case "highlighted-range":
		case "data-pilot-table":
		case "source-cell-range":
		case "source-service":
		case "data-pilot-field":
		case "data-pilot-level":
		case "data-pilot-subtotals":
		case "data-pilot-subtotal":
		case "data-pilot-members":
		case "data-pilot-member":
		case "data-pilot-display-info":
		case "data-pilot-sort-info":
		case "data-pilot-layout-info":
		case "data-pilot-field-reference":
		case "data-pilot-groups":
		case "data-pilot-group":
		case "data-pilot-group-member":
		case "rect":
		case "dde-connection-decls":
		case "dde-connection-decl":
		case "dde-link":
		case "dde-source":
		case "properties":
		case "property": break;
		case "a":
			if (g[1] !== "/") {
				if (!(R = K(g[0], !1)).href) break;
				R.Target = q(R.href), delete R.href, R.Target.charAt(0) == "#" && R.Target.indexOf(".") > -1 ? (ie = u6(R.Target.slice(1)), R.Target = "#" + ie[0] + "!" + ie[1]) : R.Target.match(/^\.\.[\\\/]/) && (R.Target = R.Target.slice(3));
			}
			break;
		case "table-protection":
		case "data-pilot-grand-total":
		case "office-document-common-attrs": break;
		default: switch (g[2]) {
			case "dc:":
			case "calcext:":
			case "loext:":
			case "ooo:":
			case "chartooo:":
			case "draw:":
			case "style:":
			case "chart:":
			case "form:":
			case "uof:":
			case "表:":
			case "字:": break;
			default: if (r.WTF) throw Error(g);
		}
	}
	var ge = {
		Sheets: p,
		SheetNames: m,
		Workbook: re
	};
	return r.bookSheets && delete ge.Sheets, ge;
}
function r5(e, t) {
	var n = n5(e, t);
	return n.bookType = "fods", n;
}
var i5 = function() {
	try {
		return typeof Uint8Array > "u" || Uint8Array.prototype.subarray === void 0 ? "slice" : typeof Buffer < "u" ? Buffer.prototype.subarray === void 0 ? "slice" : (typeof Buffer.from == "function" ? Buffer.from([72, 62]) : new Buffer([72, 62])) instanceof Uint8Array ? "subarray" : "slice" : "subarray";
	} catch {
		return "slice";
	}
}();
function a5(e) {
	return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function o5(e) {
	return typeof TextDecoder < "u" ? new TextDecoder().decode(e) : ed(hi(e));
}
function s5(e) {
	for (var t = 0, n = 0; n < e.length; ++n) t += e[n].length;
	var r = new Uint8Array(t), i = 0;
	for (n = 0; n < e.length; ++n) {
		var a = e[n], o = a.length;
		if (o < 250) for (var s = 0; s < o; ++s) r[i++] = a[s];
		else r.set(a, i), i += o;
	}
	return r;
}
function c5(e) {
	return e -= e >> 1 & 0x55555555, ((e = (e & 858993459) + (e >> 2 & 858993459)) + (e >> 4) & 0xf0f0f0f) * 16843009 >>> 24;
}
function l5(e, t) {
	var n = t.l, r = e[n] & 127;
	e: if (e[n++] >= 128 && (r |= (e[n] & 127) << 7, e[n++] < 128 || (r |= (e[n] & 127) << 14, e[n++] < 128) || (r |= (e[n] & 127) << 21, e[n++] < 128) || (r += (e[n] & 127) * 2 ** 28, ++n, e[n++] < 128) || (r += (e[n] & 127) * 2 ** 35, ++n, e[n++] < 128) || (r += (e[n] & 127) * 2 ** 42, ++n, e[n++] < 128))) break e;
	return t.l = n, r;
}
function Z(e) {
	var t = 0, n = e[t] & 127;
	return e[t++] < 128 || (n |= (e[t] & 127) << 7, e[t++] < 128) || (n |= (e[t] & 127) << 14, e[t++] < 128) || (n |= (e[t] & 127) << 21, e[t++] < 128) ? n : n |= (e[t] & 15) << 28;
}
function Q(e) {
	for (var t = [], n = { l: 0 }; n.l < e.length;) {
		var r = n.l, i = l5(e, n), a = i & 7;
		i = i / 8 | 0;
		var o, s = n.l;
		switch (a) {
			case 0:
				for (; e[s++] >= 128;);
				o = e[i5](n.l, s), n.l = s;
				break;
			case 1:
				o = e[i5](s, s + 8), n.l = s + 8;
				break;
			case 2:
				var c = l5(e, n);
				o = e[i5](n.l, n.l + c), n.l += c;
				break;
			case 5:
				o = e[i5](s, s + 4), n.l = s + 4;
				break;
			default: throw Error(`PB Type ${a} for Field ${i} at offset ${r}`);
		}
		var l = {
			data: o,
			type: a
		};
		t[i] ?? (t[i] = []), t[i].push(l);
	}
	return t;
}
function u5(e, t) {
	return e?.map(function(e) {
		return t(e.data);
	}) || [];
}
function d5(e) {
	for (var t = [], n = { l: 0 }; n.l < e.length;) {
		var r = l5(e, n), i = Q(e[i5](n.l, n.l + r));
		n.l += r;
		var a = {
			id: Z(i[1][0].data),
			messages: []
		};
		i[2].forEach(function(t) {
			var r = Q(t.data), i = Z(r[3][0].data);
			a.messages.push({
				meta: r,
				data: e[i5](n.l, n.l + i)
			}), n.l += i;
		}), i[3]?.[0] && (a.merge = Z(i[3][0].data) >>> 0 > 0), t.push(a);
	}
	return t;
}
function f5(e, t) {
	if (e != 0) throw Error(`Unexpected Snappy chunk type ${e}`);
	for (var n = { l: 0 }, r = l5(t, n), i = [], a = n.l; a < t.length;) {
		var o = t[a] & 3;
		if (o == 0) {
			var s = t[a++] >> 2;
			if (s < 60) ++s;
			else {
				var c = s - 59;
				s = t[a], c > 1 && (s |= t[a + 1] << 8), c > 2 && (s |= t[a + 2] << 16), c > 3 && (s |= t[a + 3] << 24), s >>>= 0, s++, a += c;
			}
			i.push(t[i5](a, a + s)), a += s;
		} else {
			var l = 0, u = 0;
			if (o == 1 ? (u = (t[a] >> 2 & 7) + 4, l = (t[a++] & 224) << 3, l |= t[a++]) : (u = (t[a++] >> 2) + 1, o == 2 ? (l = t[a] | t[a + 1] << 8, a += 2) : (l = (t[a] | t[a + 1] << 8 | t[a + 2] << 16 | t[a + 3] << 24) >>> 0, a += 4)), l == 0) throw Error("Invalid offset 0");
			for (var d = i.length - 1, f = l; d >= 0 && f >= i[d].length;) f -= i[d].length, --d;
			if (d < 0) {
				if (f == 0) f = i[d = 0].length;
				else throw Error("Invalid offset beyond length");
			}
			if (u < f) i.push(i[d][i5](i[d].length - f, i[d].length - f + u));
			else {
				for (f > 0 && (i.push(i[d][i5](i[d].length - f)), u -= f), ++d; u >= i[d].length;) i.push(i[d]), u -= i[d].length, ++d;
				u && i.push(i[d][i5](0, u));
			}
			i.length > 25 && (i = [s5(i)]);
		}
	}
	for (var p = 0, m = 0; m < i.length; ++m) p += i[m].length;
	if (p != r) throw Error(`Unexpected length: ${p} != ${r}`);
	return i;
}
function p5(e) {
	Array.isArray(e) && (e = new Uint8Array(e));
	for (var t = [], n = 0; n < e.length;) {
		var r = e[n++], i = e[n] | e[n + 1] << 8 | e[n + 2] << 16;
		n += 3, t.push.apply(t, f5(r, e[i5](n, n + i))), n += i;
	}
	if (n !== e.length) throw Error("data is not a valid framed stream!");
	return t.length == 1 ? t[0] : s5(t);
}
var m5 = function() {
	return {
		sst: [],
		rsst: [],
		ofmt: [],
		nfmt: [],
		fmla: [],
		ferr: [],
		cmnt: []
	};
};
function h5(e, t, n, r, i) {
	var a = t & 255, o = t >> 8, s = o >= 5 ? i : r;
	e: if (n & (o > 4 ? 8 : 4) && e.t == "n" && a == 7) {
		var c = s[7]?.[0] ? Z(s[7][0].data) : -1;
		if (c == -1) break e;
		var l = s[15]?.[0] ? Z(s[15][0].data) : -1, u = s[16]?.[0] ? Z(s[16][0].data) : -1, d = s[40]?.[0] ? Z(s[40][0].data) : -1, f = e.v, p = f;
		t: if (d) {
			if (f == 0) {
				l = u = 2;
				break t;
			}
			l = f >= 604800 ? 1 : f >= 86400 ? 2 : f >= 3600 ? 4 : f >= 60 ? 8 : f >= 1 ? 16 : 32, Math.floor(f) == f ? f % 60 ? u = 16 : f % 3600 ? u = 8 : f % 86400 ? u = 4 : f % 604800 && (u = 2) : u = 32, u < l && (u = l);
		}
		if (l == -1 || u == -1) break e;
		var m = [], h = [];
		l == 1 && (p = f / 604800, u == 1 ? h.push("d\"d\"") : (p |= 0, f -= 604800 * p), m.push(p + (c == 2 ? " week" + (p == 1 ? "" : "s") : c == 1 ? "w" : ""))), l <= 2 && u >= 2 && (p = f / 86400, u > 2 && (p |= 0, f -= 86400 * p), h.push("d\"d\""), m.push(p + (c == 2 ? " day" + (p == 1 ? "" : "s") : c == 1 ? "d" : ""))), l <= 4 && u >= 4 && (p = f / 3600, u > 4 && (p |= 0, f -= 3600 * p), h.push((l >= 4 ? "[h]" : "h") + "\"h\""), m.push(p + (c == 2 ? " hour" + (p == 1 ? "" : "s") : c == 1 ? "h" : ""))), l <= 8 && u >= 8 && (p = f / 60, u > 8 && (p |= 0, f -= 60 * p), h.push((l >= 8 ? "[m]" : "m") + "\"m\""), c == 0 ? m.push((l == 8 && u == 8 || p >= 10 ? "" : "0") + p) : m.push(p + (c == 2 ? " minute" + (p == 1 ? "" : "s") : c == 1 ? "m" : ""))), l <= 16 && u >= 16 && (p = f, u > 16 && (p |= 0, f -= p), h.push((l >= 16 ? "[s]" : "s") + "\"s\""), c == 0 ? m.push((u == 16 && l == 16 || p >= 10 ? "" : "0") + p) : m.push(p + (c == 2 ? " second" + (p == 1 ? "" : "s") : c == 1 ? "s" : ""))), u >= 32 && (p = Math.round(1e3 * f), l < 32 && h.push(".000\"ms\""), c == 0 ? m.push((p >= 100 ? "" : p >= 10 ? "0" : "00") + p) : m.push(p + (c == 2 ? " millisecond" + (p == 1 ? "" : "s") : c == 1 ? "ms" : ""))), e.w = m.join(c == 0 ? ":" : " "), e.z = h.join(c == 0 ? "\":\"" : " "), c == 0 && (e.w = e.w.replace(/:(\d\d\d)$/, ".$1"));
	}
}
function g5(e, t, n, r) {
	var i = a5(e), a = i.getUint32(4, !0), o = -1, s = -1, c = -1, l = NaN, u = 0, d = new Date(Date.UTC(2001, 0, 1)), f = n > 1 ? 12 : 8;
	a & 2 && (c = i.getUint32(f, !0), f += 4), f += c5(a & (n > 1 ? 3468 : 396)) * 4, a & 512 && (o = i.getUint32(f, !0), f += 4), f += c5(a & (n > 1 ? 12288 : 4096)) * 4, a & 16 && (s = i.getUint32(f, !0), f += 4), a & 32 && (l = i.getFloat64(f, !0), f += 8), a & 64 && (d.setTime(d.getTime() + (u = i.getFloat64(f, !0)) * 1e3), f += 8), n > 1 && (a = i.getUint32(8, !0) >>> 16) & 255 && (c == -1 && (c = i.getUint32(f, !0)), f += 4);
	var p, m = e[n >= 4 ? 1 : 2];
	switch (m) {
		case 0: return;
		case 2:
			p = {
				t: "n",
				v: l
			};
			break;
		case 3:
			p = {
				t: "s",
				v: t.sst[s]
			};
			break;
		case 5:
			p = r?.cellDates ? {
				t: "d",
				v: d
			} : {
				t: "n",
				v: u / 86400 + 35430,
				z: U[14]
			};
			break;
		case 6:
			p = {
				t: "b",
				v: l > 0
			};
			break;
		case 7:
			p = {
				t: "n",
				v: l
			};
			break;
		case 8:
			p = {
				t: "e",
				v: 0
			};
			break;
		case 9:
			if (o > -1) {
				var h = t.rsst[o];
				p = {
					t: "s",
					v: h.v
				}, h.l && (p.l = { Target: h.l });
			} else throw Error(`Unsupported cell type ${e[i5](0, 4)}`);
			break;
		default: throw Error(`Unsupported cell type ${e[i5](0, 4)}`);
	}
	return c > -1 && h5(p, m | n << 8, a, t.ofmt[c], t.nfmt[c]), m == 7 && (p.v /= 86400), p;
}
function _5(e, t, n) {
	var r = a5(e);
	r.getUint32(4, !0);
	var i = r.getUint32(8, !0), a = 12, o = -1, s = -1, c = -1, l = NaN, u = NaN, d = 0, f = new Date(Date.UTC(2001, 0, 1));
	i & 1 && (l = function(e, t) {
		for (var n = (e[t + 15] & 127) << 7 | e[t + 14] >> 1, r = e[t + 14] & 1, i = t + 13; i >= t; --i) r = r * 256 + e[i];
		return (e[t + 15] & 128 ? -r : r) * 10 ** (n - 6176);
	}(e, a), a += 16), i & 2 && (u = r.getFloat64(a, !0), a += 8), i & 4 && (f.setTime(f.getTime() + (d = r.getFloat64(a, !0)) * 1e3), a += 8), i & 8 && (s = r.getUint32(a, !0), a += 4), i & 16 && (o = r.getUint32(a, !0), a += 4), a += c5(i & 480) * 4, i & 512 && (r.getUint32(a, !0), a += 4), a += c5(i & 1024) * 4, i & 2048 && (r.getUint32(a, !0), a += 4);
	var p, m = e[1];
	switch (m) {
		case 0:
			p = { t: "z" };
			break;
		case 2:
			p = {
				t: "n",
				v: l
			};
			break;
		case 3:
			p = {
				t: "s",
				v: t.sst[s]
			};
			break;
		case 5:
			p = n?.cellDates ? {
				t: "d",
				v: f
			} : {
				t: "n",
				v: d / 86400 + 35430,
				z: U[14]
			};
			break;
		case 6:
			p = {
				t: "b",
				v: u > 0
			};
			break;
		case 7:
			p = {
				t: "n",
				v: u
			};
			break;
		case 8:
			p = {
				t: "e",
				v: 0
			};
			break;
		case 9:
			if (o > -1) {
				var h = t.rsst[o];
				p = {
					t: "s",
					v: h.v
				}, h.l && (p.l = { Target: h.l });
			} else throw Error(`Unsupported cell type ${e[1]} : ${i & 31} : ${e[i5](0, 4)}`);
			break;
		case 10:
			p = {
				t: "n",
				v: l
			};
			break;
		default: throw Error(`Unsupported cell type ${e[1]} : ${i & 31} : ${e[i5](0, 4)}`);
	}
	if (a += c5(i & 4096) * 4, i & 516096 && (c == -1 && (c = r.getUint32(a, !0)), a += 4), i & 524288) {
		var g = r.getUint32(a, !0);
		a += 4, t.cmnt[g] && (p.c = function(e) {
			var t = [];
			return t.push({
				t: e.t || "",
				a: e.a,
				T: e.replies && e.replies.length > 0
			}), e.replies && e.replies.forEach(function(e) {
				t.push({
					t: e.t || "",
					a: e.a,
					T: !0
				});
			}), t;
		}(t.cmnt[g]));
	}
	return c > -1 && h5(p, m | 1280, i >> 13, t.ofmt[c], t.nfmt[c]), m == 7 && (p.v /= 86400), p;
}
function e7(e) {
	return Z(Q(e)[1][0].data);
}
function t7(e, t) {
	var n = Q(t.data), r = Z(n[1][0].data), i = n[3], a = [];
	return (i || []).forEach(function(t) {
		var n = Q(t.data);
		if (n[1]) {
			var i = Z(n[1][0].data) >>> 0;
			switch (r) {
				case 1:
					a[i] = o5(n[3][0].data);
					break;
				case 8:
					var o = e[e7(Q(e[e7(n[9][0].data)][0].data)[1][0].data)][0], s = Z(o.meta[1][0].data);
					if (s != 2001) throw Error(`2000 unexpected reference to ${s}`);
					var c = Q(o.data), l = { v: c[3].map(function(e) {
						return o5(e.data);
					}).join("") };
					a[i] = l;
					e: if (c?.[11]?.[0]) {
						var u = Q(c[11][0].data)?.[1];
						if (!u) break e;
						u.forEach(function(t) {
							var n = Q(t.data);
							if (n[2]?.[0]) {
								var r = e[e7(n[2]?.[0].data)][0], i = Z(r.meta[1][0].data);
								switch (i) {
									case 2032:
										var a = Q(r.data);
										a?.[2]?.[0] && !l.l && (l.l = o5(a[2][0].data));
										break;
									case 2039: break;
									default: console.log(`unrecognized ObjectAttribute type ${i}`);
								}
							}
						});
					}
					break;
				case 2:
					a[i] = Q(n[6][0].data);
					break;
				case 3:
					a[i] = Q(n[5][0].data);
					break;
				case 10:
					a[i] = n7(e, e[e7(n[10][0].data)][0].data);
					break;
				default: throw r;
			}
		}
	}), a;
}
function n7(e, t) {
	var n = {
		t: "",
		a: ""
	}, r = Q(t);
	if (r?.[1]?.[0]?.data && (n.t = o5(r?.[1]?.[0]?.data) || ""), r?.[3]?.[0]?.data) {
		var i = Q(e[e7(r?.[3]?.[0]?.data)][0].data);
		i[1]?.[0]?.data && (n.a = o5(i[1][0].data));
	}
	return r?.[4] && (n.replies = [], r[4].forEach(function(t) {
		var r = e[e7(t.data)][0];
		n.replies.push(n7(e, r.data));
	})), n;
}
function r7(e, t) {
	var n = {}, r = [];
	if (e.FullPaths.forEach(function(e) {
		if (e.match(/\.iwpv2/)) throw Error("Unsupported password protection");
	}), e.FileIndex.forEach(function(e) {
		if (e.name.match(/\.iwa$/) && e.content[0] == 0) {
			var t;
			try {
				t = p5(e.content);
			} catch (t) {
				return console.log("?? " + e.content.length + " " + (t.message || t));
			}
			var i;
			try {
				i = d5(t);
			} catch (e) {
				return console.log("## " + (e.message || e));
			}
			i.forEach(function(e) {
				n[e.id] = e.messages, r.push(e.id);
			});
		}
	}), !r.length) throw Error("File has no messages");
	if (((n?.[1])?.[0].meta?.[1])?.[0].data && Z(n[1][0].meta[1][0].data) == 1e4) throw Error("Pages documents are not supported");
	var i = (n?.[1]?.[0]?.meta?.[1])?.[0].data && Z(n[1][0].meta[1][0].data) == 1 && n[1][0];
	if (i || r.forEach(function(e) {
		n[e].forEach(function(e) {
			if (Z(e.meta[1][0].data) >>> 0 == 1) {
				if (!i) i = e;
				else throw Error("Document has multiple roots");
			}
		});
	}), !i) throw Error("Cannot find Document root");
	return function(e, t, n) {
		var r = o9();
		r.Workbook = { WBProps: { date1904: !0 } };
		var i = Q(t.data);
		if (i[2]?.[0]) throw Error("Keynote presentations are not supported");
		if (u5(i[1], e7).forEach(function(t) {
			e[t].forEach(function(t) {
				if (Z(t.meta[1][0].data) == 2) {
					var i = function(e, t, n) {
						var r = Q(t.data), i = {
							name: r[1]?.[0] ? o5(r[1][0].data) : "",
							sheets: []
						};
						return u5(r[2], e7).forEach(function(t) {
							e[t].forEach(function(t) {
								Z(t.meta[1][0].data) == 6e3 && i.sheets.push(function(e, t, n) {
									var r = Q(t.data), i = { "!ref": "A1" };
									n?.dense && (i["!data"] = []);
									var a = e[e7(r[2][0].data)], o = Z(a[0].meta[1][0].data);
									if (o != 6001) throw Error(`6000 unexpected reference to ${o}`);
									return function(e, t, n, r) {
										var i = Q(t.data), a = {
											s: {
												r: 0,
												c: 0
											},
											e: {
												r: 0,
												c: 0
											}
										};
										if (a.e.r = (Z(i[6][0].data) >>> 0) - 1, a.e.r < 0) throw Error(`Invalid row varint ${i[6][0].data}`);
										if (a.e.c = (Z(i[7][0].data) >>> 0) - 1, a.e.c < 0) throw Error(`Invalid col varint ${i[7][0].data}`);
										n["!ref"] = X(a);
										var o = n["!data"] != null, s = n, c = Q(i[4][0].data), l = m5();
										c[4]?.[0] && (l.sst = t7(e, e[e7(c[4][0].data)][0])), c[6]?.[0] && (l.fmla = t7(e, e[e7(c[6][0].data)][0])), c[11]?.[0] && (l.ofmt = t7(e, e[e7(c[11][0].data)][0])), c[12]?.[0] && (l.ferr = t7(e, e[e7(c[12][0].data)][0])), c[17]?.[0] && (l.rsst = t7(e, e[e7(c[17][0].data)][0])), c[19]?.[0] && (l.cmnt = t7(e, e[e7(c[19][0].data)][0])), c[22]?.[0] && (l.nfmt = t7(e, e[e7(c[22][0].data)][0]));
										var u = Q(c[3][0].data), d = 0;
										if (!c[9]?.[0]) throw "NUMBERS file missing row tree";
										if (Q(c[9][0].data)[1].map(function(e) {
											return Q(e.data);
										}).forEach(function(t) {
											d = Z(t[1][0].data);
											var i = Z(t[2][0].data), a = u[1][i];
											if (!a) throw "NUMBERS missing tile " + i;
											var c = e[e7(Q(a.data)[2][0].data)][0], f = Z(c.meta[1][0].data);
											if (f != 6002) throw Error(`6001 unexpected reference to ${f}`);
											var p = function(e, t) {
												var n = Q(t.data), r = -1;
												n?.[7]?.[0] && (r = Z(n[7][0].data) >>> 0 ? 1 : 0);
												var i = u5(n[5], function(e) {
													return function(e, t) {
														var n = Q(e), r = Z(n[1][0].data) >>> 0, i = Z(n[2][0].data) >>> 0, a = n[8]?.[0]?.data && Z(n[8][0].data) > 0 || !1, o, s;
														if (n[7]?.[0]?.data && t != 0) o = n[7]?.[0]?.data, s = n[6]?.[0]?.data;
														else if (n[4]?.[0]?.data && t != 1) o = n[4]?.[0]?.data, s = n[3]?.[0]?.data;
														else throw `NUMBERS Tile missing ${t} cell storage`;
														for (var c = a ? 4 : 1, l = a5(o), u = [], d = 0; d < o.length / 2; ++d) {
															var f = l.getUint16(d * 2, !0);
															f < 65535 && u.push([d, f]);
														}
														if (u.length != i) throw `Expected ${i} cells, found ${u.length}`;
														var p = [];
														for (d = 0; d < u.length - 1; ++d) p[u[d][0]] = s[i5](u[d][1] * c, u[d + 1][1] * c);
														return u.length >= 1 && (p[u[u.length - 1][0]] = s[i5](u[u.length - 1][1] * c)), {
															R: r,
															cells: p
														};
													}(e, r);
												});
												return {
													nrows: Z(n[4][0].data) >>> 0,
													data: i.reduce(function(e, t) {
														return e[t.R] || (e[t.R] = []), t.cells.forEach(function(n, r) {
															if (e[t.R][r]) throw Error(`Duplicate cell r=${t.R} c=${r}`);
															e[t.R][r] = n;
														}), e;
													}, [])
												};
											}(e, c);
											p.data.forEach(function(e, t) {
												e.forEach(function(e, i) {
													var a = function(e, t, n) {
														switch (e[0]) {
															case 0:
															case 1:
															case 2:
															case 3:
															case 4: return g5(e, t, e[0], n);
															case 5: return _5(e, t, n);
															default: throw Error(`Unsupported payload version ${e[0]}`);
														}
													}(e, l, r);
													a && (o ? (s["!data"][d + t] || (s["!data"][d + t] = []), s["!data"][d + t][i] = a) : n[J(i) + rm(d + t)] = a);
												});
											}), d += p.nrows;
										}), c[13]?.[0]) {
											var f = e[e7(c[13][0].data)][0], p = Z(f.meta[1][0].data);
											if (p != 6144) throw Error(`Expected merge type 6144, found ${p}`);
											n["!merges"] = Q(f.data)?.[1].map(function(e) {
												var t = Q(e.data), n = a5(Q(t[1][0].data)[1][0].data), r = a5(Q(t[2][0].data)[1][0].data);
												return {
													s: {
														r: n.getUint16(0, !0),
														c: n.getUint16(2, !0)
													},
													e: {
														r: n.getUint16(0, !0) + r.getUint16(0, !0) - 1,
														c: n.getUint16(2, !0) + r.getUint16(2, !0) - 1
													}
												};
											});
										}
										if (!n["!merges"]?.length && i[47]?.[0]) {
											var m = Q(i[47][0].data);
											if (m[2]?.[0]) {
												var h = Q(m[2][0].data);
												h[3]?.[0] && (n["!merges"] = u5(h[3], function(e) {
													var t = Q(Q(Q(e)[2][0].data)[1][0].data);
													if (t[1]?.[0]) {
														var n = Q(t[1][0].data);
														if (Z(n[1][0].data) == 67) {
															var r = Q(n[40][0].data);
															if (r[3]?.[0] && r[4]?.[0]) {
																var i = Q(r[3][0].data), a = Q(r[4][0].data), o = Z(i[1][0].data), s = i[2]?.[0] ? Z(i[2][0].data) : o, c = Z(a[1][0].data), l = a[2]?.[0] ? Z(a[2][0].data) : c;
																return {
																	s: {
																		r: c,
																		c: o
																	},
																	e: {
																		r: l,
																		c: s
																	}
																};
															}
														}
													}
												}).filter(function(e) {
													return e != null;
												}));
											}
										}
									}(e, a[0], i, n), i;
								}(e, t, n));
							});
						}), i;
					}(e, t, n);
					i.sheets.forEach(function(e, t) {
						s9(r, e, t == 0 ? i.name : i.name + "_" + t, !0);
					});
				}
			});
		}), r.SheetNames.length == 0) throw Error("Empty NUMBERS file");
		return r.bookType = "numbers", r;
	}(n, i, t);
}
function i7(e) {
	(function(e) {
		return function(t) {
			for (var n = 0; n != e.length; ++n) {
				var r = e[n];
				t[r[0]] === void 0 && (t[r[0]] = r[1]), r[2] === "n" && (t[r[0]] = Number(t[r[0]]));
			}
		};
	})([
		["cellNF", !1],
		["cellHTML", !0],
		["cellFormula", !0],
		["cellStyles", !1],
		["cellText", !0],
		["cellDates", !1],
		["sheetStubs", !1],
		[
			"sheetRows",
			0,
			"n"
		],
		["bookDeps", !1],
		["bookSheets", !1],
		["bookProps", !1],
		["bookFiles", !1],
		["bookVBA", !1],
		["password", ""],
		["WTF", !1]
	])(e);
}
function a7(e) {
	return og.WS.indexOf(e) > -1 ? "sheet" : og.CS && e == og.CS ? "chart" : og.DS && e == og.DS ? "dialog" : og.MS && e == og.MS ? "macro" : e && e.length ? e : "sheet";
}
function o7(e, t, n, r, i, a, o, s) {
	if (e && e["!legdrawel"]) {
		var c = fl(n, gl(e["!legdrawel"].Target, r), !0);
		c && function(e, t, n) {
			var r = 0;
			(il(e, "shape") || []).forEach(function(e) {
				var i = "", a = !0, o = -1, s = -1, c = -1;
				if (e.replace(nu, function(t, n) {
					var r = K(t);
					switch (ou(r[0])) {
						case "<ClientData":
							r.ObjectType && (i = r.ObjectType);
							break;
						case "<Visible":
						case "<Visible/>":
							a = !1;
							break;
						case "<Row":
						case "<Row>":
							o = n + t.length;
							break;
						case "</Row>":
							s = +e.slice(o, n).trim();
							break;
						case "<Column":
						case "<Column>":
							o = n + t.length;
							break;
						case "</Column>": c = +e.slice(o, n).trim();
					}
					return "";
				}), i === "Note") {
					var l = a9(t, s >= 0 && c >= 0 ? Y({
						r: s,
						c
					}) : n[r].ref);
					l.c && (l.c.hidden = a), ++r;
				}
			});
		}(ed(c), e, s || []);
	}
}
function s7(e, t, n, r, i, a, o, s, c, l, u, d) {
	try {
		a[r] = cg(fl(e, n, !0), t);
		var f = dl(e, t), p;
		switch (s) {
			case "sheet":
				p = n8(f, t, i, c, a[r], l, u, d);
				break;
			case "chart":
				if (!(p = r8(f, t, i, c, a[r], l, u, d)) || !p["!drawel"]) break;
				var m = gl(p["!drawel"].Target, t), h = sg(m), g = gl(e4(fl(e, m, !0), cg(fl(e, h, !0), m)), m), _ = sg(g);
				p = lb(fl(e, g, !0), g, c, cg(fl(e, _, !0), g), l, p);
				break;
			case "macro":
				p = i8(f, t, i, c, a[r], l, u, d);
				break;
			case "dialog":
				p = a8(f, t, i, c, a[r], l, u, d);
				break;
			default: throw Error("Unrecognized sheet type " + s);
		}
		o[r] = p;
		var v = [], y = [];
		a && a[r] && us(a[r]).forEach(function(n) {
			var i = "";
			if (a[r][n].Type == og.CMNT) {
				if (i = gl(a[r][n].Target, t), !(v = s8(dl(e, i, !0), i, c)) || !v.length) return;
				t4(p, v, !1);
			}
			a[r][n].Type == og.TCMNT && (i = gl(a[r][n].Target, t), y = y.concat(n4(dl(e, i, !0), c)));
		}), y && y.length && t4(p, y, !0, c.people || []), o7(p, s, e, t, i, c, l, v);
	} catch (e) {
		if (c.WTF) throw e;
	}
}
function c7(e) {
	return e.charAt(0) == "/" ? e.slice(1) : e;
}
function l7(e, t) {
	var n = "";
	switch ((t || {}).type || "base64") {
		case "buffer": return [
			e[0],
			e[1],
			e[2],
			e[3],
			e[4],
			e[5],
			e[6],
			e[7]
		];
		case "base64":
			n = li(e.slice(0, 12));
			break;
		case "binary":
			n = e;
			break;
		case "array": return [
			e[0],
			e[1],
			e[2],
			e[3],
			e[4],
			e[5],
			e[6],
			e[7]
		];
		default: throw Error("Unrecognized type " + (t && t.type || "undefined"));
	}
	return [
		n.charCodeAt(0),
		n.charCodeAt(1),
		n.charCodeAt(2),
		n.charCodeAt(3),
		n.charCodeAt(4),
		n.charCodeAt(5),
		n.charCodeAt(6),
		n.charCodeAt(7)
	];
}
function u7(e, t) {
	return W.find(e, "EncryptedPackage") ? function(e, t) {
		var n = t || {}, r = "Workbook", i = W.find(e, r);
		try {
			if (r = "/!DataSpaces/Version", !(i = W.find(e, r)) || !i.content || (fv(i.content), r = "/!DataSpaces/DataSpaceMap", !(i = W.find(e, r)) || !i.content)) throw Error("ECMA-376 Encrypted file missing " + r);
			var a = mv(i.content);
			if (a.length !== 1 || a[0].comps.length !== 1 || a[0].comps[0].t !== 0 || a[0].name !== "StrongEncryptionDataSpace" || a[0].comps[0].v !== "EncryptedPackage") throw Error("ECMA-376 Encrypted file bad " + r);
			if (r = "/!DataSpaces/DataSpaceInfo/StrongEncryptionDataSpace", !(i = W.find(e, r)) || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
			var o = hv(i.content);
			if (o.length != 1 || o[0] != "StrongEncryptionTransform") throw Error("ECMA-376 Encrypted file bad " + r);
			if (r = "/!DataSpaces/TransformInfo/StrongEncryptionTransform/!Primary", !(i = W.find(e, r)) || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
			gv(i.content);
		} catch {}
		if (r = "/EncryptionInfo", !(i = W.find(e, r)) || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
		var s = function(e) {
			var t = dv(e);
			switch (t.Minor) {
				case 2: return [t.Minor, ty(e, t)];
				case 3: return [t.Minor, ny(e, t)];
				case 4: return [t.Minor, ry(e, t)];
			}
			throw Error("ECMA-376 Encrypted file unrecognized Version: " + t.Minor);
		}(i.content);
		if (r = "/EncryptedPackage", !(i = W.find(e, r)) || !i.content) throw Error("ECMA-376 Encrypted file missing " + r);
		if (s[0] == 4 && typeof decrypt_agile < "u") return decrypt_agile(s[1], i.content, n.password || "", n);
		if (s[0] == 2 && typeof decrypt_std76 < "u") return decrypt_std76(s[1], i.content, n.password || "", n);
		throw Error("File is password-protected");
	}(e, t) : lx(e, t);
}
function d7(e, t) {
	var n, r = t || {};
	return r.type ||= H && Buffer.isBuffer(e) ? "buffer" : "base64", n = hl(e, r), function(e, t) {
		if (rs(), t ||= {}, i7(t), ll(e, "META-INF/manifest.xml") || ll(e, "objectdata.xml")) return function(e, t) {
			t ||= {}, ll(e, "META-INF/manifest.xml") && function(e, t) {
				for (var n = cd(e), r, i; r = ld.exec(n);) switch (r[3]) {
					case "manifest": break;
					case "file-entry":
						if ((i = K(r[0], !1)).path == "/" && i.type !== lg) throw Error("This OpenDocument is not a spreadsheet");
						break;
					case "encryption-data":
					case "algorithm":
					case "start-key-generation":
					case "key-derivation": throw Error("Unsupported ODS Encryption");
					default: if (t && t.WTF) throw r;
				}
			}(dl(e, "META-INF/manifest.xml"), t);
			var n = fl(e, "styles.xml"), r = n && t5(ed(n), t), i = fl(e, "content.xml");
			if (!i) throw Error("Missing content.xml in ODS / UOF file");
			var a = n5(ed(i), t, r);
			return ll(e, "meta.xml") && (a.Props = dg(dl(e, "meta.xml"))), a.bookType = "ods", a;
		}(e, t);
		if (ll(e, "Index/Document.iwa")) {
			if (typeof Uint8Array > "u") throw Error("NUMBERS file parsing requires Uint8Array support");
			if (r7 !== void 0) {
				if (e.FileIndex) return r7(e, t);
				var n = W.utils.cfb_new();
				return ml(e).forEach(function(t) {
					(function(e, t, n) {
						if (e.FullPaths) {
							if (Array.isArray(n) && typeof n[0] == "string" && (n = n.join("")), typeof n == "string") {
								var r = H ? ui(n) : function(e) {
									for (var t = [], n = 0, r = e.length + 250, i = fi(e.length + 255), a = 0; a < e.length; ++a) {
										var o = e.charCodeAt(a);
										if (o < 128) i[n++] = o;
										else if (o < 2048) i[n++] = 192 | o >> 6 & 31, i[n++] = 128 | o & 63;
										else if (o >= 55296 && o < 57344) {
											o = (o & 1023) + 64;
											var s = e.charCodeAt(++a) & 1023;
											i[n++] = 240 | o >> 8 & 7, i[n++] = 128 | o >> 2 & 63, i[n++] = 128 | s >> 6 & 15 | (o & 3) << 4, i[n++] = 128 | s & 63;
										} else i[n++] = 224 | o >> 12 & 15, i[n++] = 128 | o >> 6 & 63, i[n++] = 128 | o & 63;
										n > r && (t.push(i.slice(0, n)), n = 0, i = fi(65535), r = 65530);
									}
									return t.push(i.slice(0, n)), _i(t);
								}(n);
								return W.utils.cfb_add(e, t, r);
							}
							W.utils.cfb_add(e, t, n);
						} else e.file(t, n);
					})(n, t, pl(e, t));
				}), r7(n, t);
			}
			throw Error("Unsupported NUMBERS file");
		}
		if (!ll(e, "[Content_Types].xml")) {
			if (ll(e, "index.xml.gz")) throw Error("Unsupported NUMBERS 08 file");
			if (ll(e, "index.xml")) throw Error("Unsupported NUMBERS 09 file");
			var r = W.find(e, "Index.zip");
			if (r) return t = ac(t), delete t.type, typeof r.content == "string" && (t.type = "binary"), typeof Bun < "u" && Buffer.isBuffer(r.content) ? g7(new Uint8Array(r.content), t) : g7(r.content, t);
			throw Error("Unsupported ZIP file");
		}
		var i = ml(e), a = function(e) {
			var t = {
				workbooks: [],
				sheets: [],
				charts: [],
				dialogs: [],
				macros: [],
				rels: [],
				strs: [],
				comments: [],
				threadedcomments: [],
				links: [],
				coreprops: [],
				extprops: [],
				custprops: [],
				themes: [],
				styles: [],
				calcchains: [],
				vba: [],
				drawings: [],
				metadata: [],
				people: [],
				TODO: [],
				xmlns: ""
			};
			if (!e || !e.match) return t;
			var n = {};
			if ((e.match(nu) || []).forEach(function(e) {
				var r = K(e);
				switch (r[0].replace(ru, "<")) {
					case "<Types":
						t.xmlns = r["xmlns" + (r[0].match(/<(\w+):/) || ["", ""])[1]];
						break;
					case "<Default":
						n[r.Extension.toLowerCase()] = r.ContentType;
						break;
					case "<Override": t[ag[r.ContentType]] !== void 0 && t[ag[r.ContentType]].push(r.PartName);
				}
			}), t.xmlns !== ud.CT) throw Error("Unknown Namespace: " + t.xmlns);
			return t.calcchain = t.calcchains.length > 0 ? t.calcchains[0] : "", t.sst = t.strs.length > 0 ? t.strs[0] : "", t.style = t.styles.length > 0 ? t.styles[0] : "", t.defaults = n, delete t.calcchains, t;
		}(fl(e, "[Content_Types].xml")), o = !1, s, c;
		if (a.workbooks.length === 0 && (c = "xl/workbook.xml", dl(e, c, !0) && a.workbooks.push(c)), a.workbooks.length === 0) {
			if (c = "xl/workbook.bin", !dl(e, c, !0)) throw Error("Could not find workbook");
			a.workbooks.push(c), o = !0;
		}
		a.workbooks[0].slice(-3) == "bin" && (o = !0);
		var l = {}, u = {};
		if (!t.bookSheets && !t.bookProps) {
			if (d6 = [], a.sst) try {
				d6 = o8(dl(e, c7(a.sst)), a.sst, t);
			} catch (e) {
				if (t.WTF) throw e;
			}
			t.cellStyles && a.themes.length && (l = d2(fl(e, a.themes[0].replace(/^\//, ""), !0) || "", t)), a.style && (u = function(e, t, n, r) {
				return t.slice(-4) === ".bin" ? function(e, t, n) {
					var r = {};
					for (var i in r.NumberFmt = [], U) r.NumberFmt[i] = U[i];
					r.CellXf = [], r.Fonts = [];
					var a = [], o = !1;
					return mp(e, function(e, i, s) {
						switch (s) {
							case 44:
								r.NumberFmt[e[0]] = e[1], ss(e[1], e[0]);
								break;
							case 43:
								r.Fonts.push(e), e.color.theme != null && t && t.themeElements && t.themeElements.clrScheme && (e.color.rgb = uy(t.themeElements.clrScheme[e.color.theme].rgb, e.color.tint || 0));
								break;
							case 1025:
							case 45:
							case 46: break;
							case 47:
								a[a.length - 1] == 617 && r.CellXf.push(e);
								break;
							case 48:
							case 507:
							case 572:
							case 475:
							case 1171:
							case 2102:
							case 1130:
							case 512:
							case 2095:
							case 3072: break;
							case 35:
								o = !0;
								break;
							case 36:
								o = !1;
								break;
							case 37:
								a.push(s), o = !0;
								break;
							case 38:
								a.pop(), o = !1;
								break;
							default: if (i.T > 0) a.push(s);
							else if (i.T < 0) a.pop();
							else if (!o || n.WTF && a[a.length - 1] != 37) throw Error("Unexpected record 0x" + s.toString(16));
						}
					}), r;
				}(e, n, r) : l2(e, n, r);
			}(dl(e, c7(a.style)), a.style, l, t));
		}
		a.links.map(function(n) {
			try {
				var r = cg(fl(e, sg(c7(n))), n);
				return c8(dl(e, c7(n)), r, n, t);
			} catch {}
		});
		var d = function(e, t, n) {
			return t.slice(-4) === ".bin" ? function(e, t) {
				var n = {
					AppVersion: {},
					WBProps: {},
					WBView: [],
					Sheets: [],
					CalcPr: {},
					xmlns: ""
				}, r = [], i = !1;
				t ||= {}, t.biff = 12;
				var a = [], o = [[]];
				return o.SheetNames = [], o.XTI = [], ux[16] = {
					n: "BrtFRTArchID$",
					f: t8
				}, mp(e, function(e, s, c) {
					switch (c) {
						case 156:
							o.SheetNames.push(e.name), n.Sheets.push(e);
							break;
						case 153:
							n.WBProps = e;
							break;
						case 39:
							e.Sheet != null && (t.SID = e.Sheet), e.Ref = e.Ptg ? _3(e.Ptg, null, null, o, t) : "#REF!", delete t.SID, delete e.Ptg, a.push(e);
							break;
						case 1036: break;
						case 357:
						case 358:
						case 355:
						case 667:
							o[0].length ? o.push([c, e]) : o[0] = [c, e], o[o.length - 1].XTI = [];
							break;
						case 362:
							o.length === 0 && (o[0] = [], o[0].XTI = []), o[o.length - 1].XTI = o[o.length - 1].XTI.concat(e), o.XTI = o.XTI.concat(e);
							break;
						case 361:
						case 2071:
						case 158:
						case 143:
						case 664:
						case 353:
						case 3072:
						case 3073:
						case 534:
						case 677:
						case 157:
						case 610:
						case 2050:
						case 155:
						case 548:
						case 676:
						case 128:
						case 665:
						case 2128:
						case 2125:
						case 549:
						case 2053:
						case 596:
						case 2076:
						case 2075:
						case 2082:
						case 397:
						case 154:
						case 1117:
						case 553:
						case 2091: break;
						case 35:
							r.push(c), i = !0;
							break;
						case 36:
							r.pop(), i = !1;
							break;
						case 37:
							r.push(c), i = !0;
							break;
						case 38:
							r.pop(), i = !1;
							break;
						case 16: break;
						default: if (!s.T && (!i || t.WTF && r[r.length - 1] != 37 && r[r.length - 1] != 35)) throw Error("Unexpected record 0x" + c.toString(16));
					}
				}, t), gb(n), n.Names = a, n.supbooks = o, n;
			}(e, n) : function(e, t) {
				if (!e) throw Error("Could not find file");
				var n = {
					AppVersion: {},
					WBProps: {},
					WBView: [],
					Sheets: [],
					CalcPr: {},
					Names: [],
					xmlns: ""
				}, r = !1, i = "xmlns", a = {}, o = 0;
				if (e.replace(nu, function(s, c) {
					var l = K(s);
					switch (ou(l[0])) {
						case "<?xml": break;
						case "<workbook":
							s.match(e8) && (i = "xmlns" + s.match(/<(\w+):/)[1]), n.xmlns = l[i];
							break;
						case "</workbook>": break;
						case "<fileVersion":
							delete l[0], n.AppVersion = l;
							break;
						case "<fileVersion/>":
						case "</fileVersion>":
						case "<fileSharing":
						case "<fileSharing/>": break;
						case "<workbookPr":
						case "<workbookPr/>":
							ub.forEach(function(e) {
								if (l[e[0]] != null) switch (e[2]) {
									case "bool":
										n.WBProps[e[0]] = pu(l[e[0]]);
										break;
									case "int":
										n.WBProps[e[0]] = parseInt(l[e[0]], 10);
										break;
									default: n.WBProps[e[0]] = l[e[0]];
								}
							}), l.codeName && (n.WBProps.CodeName = ed(l.codeName));
							break;
						case "</workbookPr>":
						case "<workbookProtection":
						case "<workbookProtection/>":
						case "<bookViews":
						case "<bookViews>":
						case "</bookViews>": break;
						case "<workbookView":
						case "<workbookView/>":
							delete l[0], n.WBView.push(l);
							break;
						case "</workbookView>":
						case "<sheets":
						case "<sheets>":
						case "</sheets>": break;
						case "<sheet":
							switch (l.state) {
								case "hidden":
									l.Hidden = 1;
									break;
								case "veryHidden":
									l.Hidden = 2;
									break;
								default: l.Hidden = 0;
							}
							delete l.state, l.name = q(ed(l.name)), delete l[0], n.Sheets.push(l);
							break;
						case "</sheet>":
						case "<functionGroups":
						case "<functionGroups/>":
						case "<functionGroup":
						case "<externalReferences":
						case "</externalReferences>":
						case "<externalReferences>":
						case "<externalReference":
						case "<definedNames/>": break;
						case "<definedNames>":
						case "<definedNames":
							r = !0;
							break;
						case "</definedNames>":
							r = !1;
							break;
						case "<definedName":
							a = {}, a.Name = ed(l.name), l.comment && (a.Comment = l.comment), l.localSheetId && (a.Sheet = +l.localSheetId), pu(l.hidden || "0") && (a.Hidden = !0), o = c + s.length;
							break;
						case "</definedName>":
							a.Ref = q(ed(e.slice(o, c))), n.Names.push(a);
							break;
						case "<definedName/>": break;
						case "<calcPr":
						case "<calcPr/>":
							delete l[0], n.CalcPr = l;
							break;
						case "</calcPr>":
						case "<oleSize":
						case "<customWorkbookViews>":
						case "</customWorkbookViews>":
						case "<customWorkbookViews":
						case "<customWorkbookView":
						case "</customWorkbookView>":
						case "<pivotCaches>":
						case "</pivotCaches>":
						case "<pivotCaches":
						case "<pivotCache":
						case "<smartTagPr":
						case "<smartTagPr/>":
						case "<smartTagTypes":
						case "<smartTagTypes>":
						case "</smartTagTypes>":
						case "<smartTagType":
						case "<webPublishing":
						case "<webPublishing/>":
						case "<fileRecoveryPr":
						case "<fileRecoveryPr/>":
						case "<webPublishObjects>":
						case "<webPublishObjects":
						case "</webPublishObjects>":
						case "<webPublishObject":
						case "<extLst":
						case "<extLst>":
						case "</extLst>":
						case "<extLst/>": break;
						case "<ext":
							r = !0;
							break;
						case "</ext>":
							r = !1;
							break;
						case "<ArchID": break;
						case "<AlternateContent":
						case "<AlternateContent>":
							r = !0;
							break;
						case "</AlternateContent>":
							r = !1;
							break;
						case "<revisionPtr": break;
						default: if (!r && t.WTF) throw Error("unrecognized " + l[0] + " in workbook");
					}
					return s;
				}), dd.indexOf(n.xmlns) === -1) throw Error("Unknown Namespace: " + n.xmlns);
				return gb(n), n;
			}(e, n);
		}(dl(e, c7(a.workbooks[0])), a.workbooks[0], t), f = {}, p = "";
		a.coreprops.length && ((p = dl(e, c7(a.coreprops[0]), !0)) && (f = dg(p)), a.extprops.length !== 0 && (p = dl(e, c7(a.extprops[0]), !0)) && function(e, t, n) {
			var r = {};
			return t ||= {}, e = ed(e), fg.forEach(function(n) {
				var i = (rl(e, n[0]) || [])[1];
				switch (n[2]) {
					case "string":
						i && (t[n[1]] = q(i));
						break;
					case "bool":
						t[n[1]] = i === "true";
						break;
					case "raw":
						var a = nl(e, n[0]);
						a && a.length > 0 && (r[n[1]] = a[1]);
				}
			}), r.HeadingPairs && r.TitlesOfParts && pg(r.HeadingPairs, r.TitlesOfParts, t, n), t;
		}(p, f, t));
		var m = {};
		(!t.bookSheets || t.bookProps) && a.custprops.length !== 0 && (p = fl(e, c7(a.custprops[0]), !0)) && (m = function(e, t) {
			var n = {}, r = "", i = e.match(mg);
			if (i) for (var a = 0; a != i.length; ++a) {
				var o = i[a], s = K(o);
				switch (ou(s[0])) {
					case "<?xml":
					case "<Properties": break;
					case "<property":
						r = q(s.name);
						break;
					case "</property>":
						r = null;
						break;
					default: if (o.indexOf("<vt:") === 0) {
						var c = o.split(">"), l = c[0].slice(4), u = c[1];
						switch (l) {
							case "lpstr":
							case "bstr":
							case "lpwstr":
								n[r] = q(u);
								break;
							case "bool":
								n[r] = pu(u);
								break;
							case "i1":
							case "i2":
							case "i4":
							case "i8":
							case "int":
							case "uint":
								n[r] = parseInt(u, 10);
								break;
							case "r4":
							case "r8":
							case "decimal":
								n[r] = parseFloat(u);
								break;
							case "filetime":
							case "date":
								n[r] = rc(u);
								break;
							case "cy":
							case "error":
								n[r] = q(u);
								break;
							default:
								if (l.slice(-1) == "/") break;
								t.WTF && typeof console < "u" && console.warn("Unexpected", o, l, c);
						}
					} else if (o.slice(0, 2) !== "</" && t.WTF) throw Error(o);
				}
			}
			return n;
		}(p, t));
		var h = {};
		if ((t.bookSheets || t.bookProps) && (d.Sheets ? s = d.Sheets.map(function(e) {
			return e.name;
		}) : f.Worksheets && f.SheetNames.length > 0 && (s = f.SheetNames), t.bookProps && (h.Props = f, h.Custprops = m), t.bookSheets && s !== void 0 && (h.SheetNames = s), t.bookSheets ? h.SheetNames : t.bookProps)) return h;
		s = {};
		var g = {};
		t.bookDeps && a.calcchain && (g = function(e, t, n) {
			return t.slice(-4) === ".bin" ? function(e, t, n) {
				var r = [];
				return mp(e, function(e, t, n) {
					if (n === 63) r.push(e);
					else if (!t.T) throw Error("Unexpected record 0x" + n.toString(16));
				}), r;
			}(e, t, n) : function(e) {
				var t = [];
				if (!e) return t;
				var n = 1;
				return (e.match(nu) || []).forEach(function(e) {
					var r = K(e);
					r[0] === "<c" && (delete r[0], r.i ? n = r.i : r.i = n, t.push(r));
				}), t;
			}(e, t, n);
		}(dl(e, c7(a.calcchain)), a.calcchain, t));
		var _ = 0, v = {}, y, b, x = d.Sheets;
		f.Worksheets = x.length, f.SheetNames = [];
		for (var S = 0; S != x.length; ++S) f.SheetNames[S] = x[S].name;
		var C = o ? "bin" : "xml", w = a.workbooks[0].lastIndexOf("/"), T = (a.workbooks[0].slice(0, w + 1) + "_rels/" + a.workbooks[0].slice(w + 1) + ".rels").replace(/^\//, "");
		ll(e, T) || (T = "xl/_rels/workbook." + C + ".rels");
		var E = cg(fl(e, T, !0), T.replace(/_rels.*/, "s5s"));
		(a.metadata || []).length >= 1 && (t.xlmeta = function(e, t, n) {
			return t.slice(-4) === ".bin" ? function(e, t, n) {
				var r = {
					Types: [],
					Cell: [],
					Value: []
				}, i = n || {}, a = [], o = !1, s = 2;
				return mp(e, function(e, t, n) {
					switch (n) {
						case 335:
							r.Types.push({ name: e.name });
							break;
						case 51:
							e.forEach(function(e) {
								s == 1 ? r.Cell.push({
									type: r.Types[e[0] - 1].name,
									index: e[1]
								}) : s == 0 && r.Value.push({
									type: r.Types[e[0] - 1].name,
									index: e[1]
								});
							});
							break;
						case 337:
							s = +!!e;
							break;
						case 338:
							s = 2;
							break;
						case 35:
							a.push(n), o = !0;
							break;
						case 36:
							a.pop(), o = !1;
							break;
						default: if (!t.T && (!o || i.WTF && a[a.length - 1] != 35)) throw Error("Unexpected record 0x" + n.toString(16));
					}
				}), r;
			}(e, t, n) : function(e, t, n) {
				var r = {
					Types: [],
					Cell: [],
					Value: []
				};
				if (!e) return r;
				var i = !1, a = 2, o;
				return e.replace(nu, function(e) {
					var t = K(e);
					switch (ou(t[0])) {
						case "<?xml":
						case "<metadata":
						case "</metadata>":
						case "<metadataTypes":
						case "</metadataTypes>": break;
						case "<metadataType":
							r.Types.push({ name: t.name });
							break;
						case "</metadataType>": break;
						case "<futureMetadata":
							for (var s = 0; s < r.Types.length; ++s) r.Types[s].name == t.name && (o = r.Types[s]);
							break;
						case "</futureMetadata>":
						case "<bk>":
						case "</bk>": break;
						case "<rc":
							a == 1 ? r.Cell.push({
								type: r.Types[t.t - 1].name,
								index: +t.v
							}) : a == 0 && r.Value.push({
								type: r.Types[t.t - 1].name,
								index: +t.v
							});
							break;
						case "</rc>": break;
						case "<cellMetadata":
							a = 1;
							break;
						case "</cellMetadata>":
							a = 2;
							break;
						case "<valueMetadata":
							a = 0;
							break;
						case "</valueMetadata>":
							a = 2;
							break;
						case "<extLst":
						case "<extLst>":
						case "</extLst>":
						case "<extLst/>": break;
						case "<ext":
							i = !0;
							break;
						case "</ext>":
							i = !1;
							break;
						case "<rvb":
							if (!o) break;
							o.offsets || (o.offsets = []), o.offsets.push(+t.i);
							break;
						default: if (!i && n?.WTF) throw Error("unrecognized " + t[0] + " in metadata");
					}
					return e;
				}), r;
			}(e, t, n);
		}(dl(e, c7(a.metadata[0])), a.metadata[0], t)), (a.people || []).length >= 1 && (t.people = function(e, t) {
			var n = [], r = !1;
			return e.replace(nu, function(e) {
				var i = K(e);
				switch (ou(i[0])) {
					case "<?xml":
					case "<personList":
					case "</personList>": break;
					case "<person":
						n.push({
							name: i.displayname,
							id: i.id
						});
						break;
					case "</person>":
					case "<extLst":
					case "<extLst>":
					case "</extLst>":
					case "<extLst/>": break;
					case "<ext":
						r = !0;
						break;
					case "</ext>":
						r = !1;
						break;
					default: if (!r && t.WTF) throw Error("unrecognized " + i[0] + " in threaded comments");
				}
				return e;
			}), n;
		}(dl(e, c7(a.people[0])), t)), E &&= function(e, t) {
			if (!e) return 0;
			try {
				e = t.map(function(t) {
					return t.id ||= t.strRelID, [
						t.name,
						e["!id"][t.id].Target,
						a7(e["!id"][t.id].Type)
					];
				});
			} catch {
				return null;
			}
			return !e || e.length === 0 ? null : e;
		}(E, d.Sheets);
		var D = +!!dl(e, "xl/worksheets/sheet.xml", !0);
		for (_ = 0; _ != f.Worksheets; ++_) {
			var O = "sheet";
			if (E && E[_] ? (y = "xl/" + E[_][1].replace(/[\/]?xl\//, ""), ll(e, y) || (y = E[_][1]), ll(e, y) || (y = T.replace(/_rels\/[\S\s]*$/, "") + E[_][1]), O = E[_][2]) : (y = "xl/worksheets/sheet" + (_ + 1 - D) + "." + C, y = y.replace(/sheet0\./, "sheet.")), b = y.replace(/^(.*)(\/)([^\/]*)$/, "$1/_rels/$3.rels"), t && t.sheets != null) switch (typeof t.sheets) {
				case "number":
					if (_ != t.sheets) continue;
					break;
				case "string":
					if (f.SheetNames[_].toLowerCase() != t.sheets.toLowerCase()) continue;
					break;
				default: if (Array.isArray && Array.isArray(t.sheets)) {
					for (var k = !1, A = 0; A != t.sheets.length; ++A) typeof t.sheets[A] == "number" && t.sheets[A] == _ && (k = 1), typeof t.sheets[A] == "string" && t.sheets[A].toLowerCase() == f.SheetNames[_].toLowerCase() && (k = 1);
					if (!k) continue;
				}
			}
			s7(e, y, b, f.SheetNames[_], _, v, s, O, t, d, l, u);
		}
		return h = {
			Directory: a,
			Workbook: d,
			Props: f,
			Custprops: m,
			Deps: g,
			Sheets: s,
			SheetNames: f.SheetNames,
			Strings: d6,
			Styles: u,
			Themes: l,
			SSF: ac(U)
		}, t && t.bookFiles && (e.files ? (h.keys = i, h.files = e.files) : (h.keys = [], h.files = {}, e.FullPaths.forEach(function(t, n) {
			t = t.replace(/^Root Entry[\/]/, ""), h.keys.push(t), h.files[t] = e.FileIndex[n];
		}))), t && t.bookVBA && (a.vba.length > 0 ? h.vbaraw = dl(e, c7(a.vba[0]), !0) : a.defaults && a.defaults.bin === r4 && (h.vbaraw = dl(e, "xl/vbaProject.bin", !0))), h.bookType = o ? "xlsb" : "xlsx", h;
	}(n, r);
}
function f7(e, t) {
	var n = 0;
	e: for (; n < e.length;) switch (e.charCodeAt(n)) {
		case 10:
		case 13:
		case 32:
			++n;
			break;
		case 60: return rx(e.slice(n), t);
		default: break e;
	}
	return ev.to_workbook(e, t);
}
function p7(e, t) {
	var n = "", r = l7(e, t);
	switch (t.type) {
		case "base64":
			n = li(e);
			break;
		case "binary":
			n = e;
			break;
		case "buffer":
			n = e.toString("binary");
			break;
		case "array":
			n = ic(e);
			break;
		default: throw Error("Unrecognized type " + t.type);
	}
	return r[0] == 239 && r[1] == 187 && r[2] == 191 && (n = ed(n)), t.type = "binary", f7(n, t);
}
function m7(e, t) {
	var n = e;
	return t.type == "base64" && (n = li(n)), typeof ArrayBuffer < "u" && e instanceof ArrayBuffer && (n = new Uint8Array(e)), n = H && Buffer.isBuffer(e) ? e.slice(2).toString("utf16le") : typeof Uint8Array < "u" && n instanceof Uint8Array ? typeof TextDecoder < "u" ? new TextDecoder("utf-16le").decode(n.slice(2)) : function(e) {
		for (var t = [], n = 0; n < e.length >> 1; ++n) t[n] = String.fromCharCode(e[2 * n] + (e[2 * n + 1] << 8));
		return t.join("");
	}(n.slice(2)) : ei(n.slice(2)), t.type = "binary", f7(n, t);
}
function h7(e, t, n, r) {
	return r ? (n.type = "string", ev.to_workbook(e, n)) : ev.to_workbook(t, n);
}
function g7(e, t) {
	gr();
	var n = t || {};
	if (n.codepage && console.error("Codepage tables are not loaded.  Non-ASCII characters may not give expected results"), typeof ArrayBuffer < "u" && e instanceof ArrayBuffer) return g7(new Uint8Array(e), (n = ac(n), n.type = "array", n));
	if (typeof Int8Array < "u" && e instanceof Int8Array) return g7(new Uint8Array(e.buffer, e.byteOffset, e.length), n);
	typeof Uint8Array < "u" && e instanceof Uint8Array && !n.type && (n.type = typeof Deno < "u" ? "buffer" : "array");
	var r = e, i = [
		0,
		0,
		0,
		0
	], a = !1;
	if (n.cellStyles && (n.cellNF = !0, n.sheetStubs = !0), f6 = {}, n.dateNF && (f6.dateNF = n.dateNF), n.type || (n.type = H && Buffer.isBuffer(e) ? "buffer" : "base64"), n.type == "file" && (n.type = H ? "buffer" : "binary", r = function(e) {
		if (typeof Deno < "u") return Deno.readFileSync(e);
		if (typeof $ < "u" && typeof File < "u" && typeof Folder < "u") try {
			var t = File(e);
			t.open("r"), t.encoding = "binary";
			var n = t.read();
			return t.close(), n;
		} catch (e) {
			if (!e.message || e.message.indexOf("onstruct") == -1) throw e;
		}
		throw Error("Cannot access file " + e);
	}(e), typeof Uint8Array < "u" && !H && (n.type = "array")), n.type == "string" && (a = !0, n.type = "binary", n.codepage = 65001, r = e.match(/[^\x00-\x7F]/) ? td(e) : e), n.type == "array" && typeof Uint8Array < "u" && e instanceof Uint8Array && typeof ArrayBuffer < "u") {
		var o = new Uint8Array(/* @__PURE__ */ new ArrayBuffer(3));
		if (o.foo = "bar", !o.foo) return n = ac(n), n.type = "array", g7(gi(r), n);
	}
	switch ((i = l7(r, n))[0]) {
		case 208:
			if (i[1] === 207 && i[2] === 17 && i[3] === 224 && i[4] === 161 && i[5] === 177 && i[6] === 26 && i[7] === 225) return u7(W.read(r, n), n);
			break;
		case 9:
			if (i[1] <= 8) return lx(r, n);
			break;
		case 60: return rx(r, n);
		case 73:
			if (i[1] === 73 && i[2] === 42 && i[3] === 0) throw Error("TIFF Image File is not a spreadsheet");
			if (i[1] === 68) return tv(r, n);
			break;
		case 84:
			if (i[1] === 65 && i[2] === 66 && i[3] === 76) return g0.to_workbook(r, n);
			break;
		case 80: return i[1] === 75 && i[2] < 9 && i[3] < 9 ? d7(r, n) : h7(e, r, n, a);
		case 239: return i[3] === 60 ? rx(r, n) : h7(e, r, n, a);
		case 255:
			if (i[1] === 254) return m7(r, n);
			if (i[1] === 0 && i[2] === 2 && i[3] === 0) return nv.to_workbook(r, n);
			break;
		case 0:
			if (i[1] === 0 && (i[2] >= 2 && i[3] === 0 || i[2] === 0 && (i[3] === 8 || i[3] === 9))) return nv.to_workbook(r, n);
			break;
		case 3:
		case 131:
		case 139:
		case 140: return m0.to_workbook(r, n);
		case 123:
			if (i[1] === 92 && i[2] === 114 && i[3] === 116) return cy(r, n);
			break;
		case 10:
		case 13:
		case 32: return p7(r, n);
		case 137:
			if (i[1] === 80 && i[2] === 78 && i[3] === 71) throw Error("PNG Image File is not a spreadsheet");
			break;
		case 8:
			if (i[1] === 231) throw Error("Unsupported Multiplan 1.x file!");
			break;
		case 12:
			if (i[1] === 236) throw Error("Unsupported Multiplan 2.x file!");
			if (i[1] === 237) throw Error("Unsupported Multiplan 3.x file!");
	}
	return p0.indexOf(i[0]) > -1 && i[2] <= 12 && i[3] <= 31 ? m0.to_workbook(r, n) : h7(e, r, n, a);
}
function _7(e, t, n, r, i, a, o) {
	var s = rm(n), c = o.defval, l = o.raw || !Object.prototype.hasOwnProperty.call(o, "raw"), u = !0, d = e["!data"] != null, f = i === 1 ? [] : {};
	if (i !== 1) {
		if (Object.defineProperty) try {
			Object.defineProperty(f, "__rowNum__", {
				value: n,
				enumerable: !1
			});
		} catch {
			f.__rowNum__ = n;
		}
		else f.__rowNum__ = n;
	}
	if (!d || e["!data"][n]) for (var p = t.s.c; p <= t.e.c; ++p) {
		var m = d ? (e["!data"][n] || [])[p] : e[r[p] + s];
		if (m == null || m.t === void 0) {
			if (c === void 0) continue;
			a[p] != null && (f[a[p]] = c);
		} else {
			var h = m.v;
			switch (m.t) {
				case "z":
					if (h == null) break;
					continue;
				case "e":
					h = h == 0 ? null : void 0;
					break;
				case "s":
				case "b":
				case "n": if (!m.z || !_o(m.z) || typeof (h = gs(h)) == "number") break;
				case "d":
					(!o || !o.UTC && o.raw !== !1) && (h = mc(new Date(h)));
					break;
				default: throw Error("unrecognized type " + m.t);
			}
			if (a[p] != null) {
				if (h == null) {
					if (m.t == "e" && h === null) f[a[p]] = null;
					else if (c !== void 0) f[a[p]] = c;
					else if (l && h === null) f[a[p]] = null;
					else continue;
				} else f[a[p]] = (m.t === "n" && typeof o.rawNumbers == "boolean" ? o.rawNumbers : l) ? h : um(m, h, o);
				h != null && (u = !1);
			}
		}
	}
	return {
		row: f,
		isempty: u
	};
}
function e9(e, t) {
	if (e == null || e["!ref"] == null) return [];
	var n = {
		t: "n",
		v: 0
	}, r = 0, i = 1, a = [], o = 0, s = "", c = {
		s: {
			r: 0,
			c: 0
		},
		e: {
			r: 0,
			c: 0
		}
	}, l = t || {}, u = l.range == null ? e["!ref"] : l.range;
	switch (l.header === 1 ? r = 1 : l.header === "A" ? r = 2 : Array.isArray(l.header) ? r = 3 : l.header ?? (r = 0), typeof u) {
		case "string":
			c = cm(u);
			break;
		case "number":
			c = cm(e["!ref"]), c.s.r = u;
			break;
		default: c = u;
	}
	r > 0 && (i = 0);
	var d = rm(c.s.r), f = [], p = [], m = 0, h = 0, g = e["!data"] != null, _ = c.s.r, v = 0, y = {};
	g && !e["!data"][_] && (e["!data"][_] = []);
	var b = l.skipHidden && e["!cols"] || [], x = l.skipHidden && e["!rows"] || [];
	for (v = c.s.c; v <= c.e.c; ++v) if (!(b[v] || {}).hidden) switch (f[v] = J(v), n = g ? e["!data"][_][v] : e[f[v] + d], r) {
		case 1:
			a[v] = v - c.s.c;
			break;
		case 2:
			a[v] = f[v];
			break;
		case 3:
			a[v] = l.header[v - c.s.c];
			break;
		default:
			if (n ??= {
				w: "__EMPTY",
				t: "s"
			}, s = o = um(n, null, l), !(h = y[o] || 0)) y[o] = 1;
			else {
				do
					s = o + "_" + h++;
				while (y[s]);
				y[o] = h, y[s] = 1;
			}
			a[v] = s;
	}
	for (_ = c.s.r + i; _ <= c.e.r; ++_) if (!(x[_] || {}).hidden) {
		var S = _7(e, c, _, f, r, a, l);
		(S.isempty === !1 || (r === 1 ? l.blankrows !== !1 : l.blankrows)) && (p[m++] = S.row);
	}
	return p.length = m, p;
}
var t9 = /"/g;
function n9(e, t, n, r, i, a, o, s, c) {
	for (var l = !0, u = [], d = "", f = rm(n), p = e["!data"] != null, m = p && e["!data"][n] || [], h = t.s.c; h <= t.e.c; ++h) if (r[h]) {
		var g = p ? m[h] : e[r[h] + f];
		if (g == null) d = "";
		else if (g.v != null) {
			l = !1, d = "" + (c.rawNumbers && g.t == "n" ? g.v : um(g, null, c));
			for (var _ = 0, v = 0; _ !== d.length; ++_) if ((v = d.charCodeAt(_)) === i || v === a || v === 34 || c.forceQuotes) {
				d = "\"" + d.replace(t9, "\"\"") + "\"";
				break;
			}
			d == "ID" && s == 0 && u.length == 0 && (d = "\"ID\"");
		} else g.f != null && !g.F ? (l = !1, (d = "=" + g.f).indexOf(",") >= 0 && (d = "\"" + d.replace(t9, "\"\"") + "\"")) : d = "";
		u.push(d);
	}
	if (c.strip) for (; u[u.length - 1] === "";) --u.length;
	return c.blankrows === !1 && l ? null : u.join(o);
}
function r9(e, t) {
	var n = [], r = t ?? {};
	if (e == null || e["!ref"] == null) return "";
	for (var i = cm(e["!ref"]), a = r.FS === void 0 ? "," : r.FS, o = a.charCodeAt(0), s = r.RS === void 0 ? "\n" : r.RS, c = s.charCodeAt(0), l = "", u = [], d = r.skipHidden && e["!cols"] || [], f = r.skipHidden && e["!rows"] || [], p = i.s.c; p <= i.e.c; ++p) (d[p] || {}).hidden || (u[p] = J(p));
	for (var m = 0, h = i.s.r; h <= i.e.r; ++h) (f[h] || {}).hidden || (l = n9(e, i, h, u, o, c, a, m, r)) != null && (l || r.blankrows !== !1) && n.push((m++ ? s : "") + l);
	return n.join("");
}
function i9(e, t, n) {
	var r = n || {}, i = e ? e["!data"] != null : r.dense;
	ai != null && i == null && (i = ai);
	var a = +!r.skipHeader, o = e || {};
	!e && i && (o["!data"] = []);
	var s = 0, c = 0;
	if (o && r.origin != null) {
		if (typeof r.origin == "number") s = r.origin;
		else {
			var l = typeof r.origin == "string" ? om(r.origin) : r.origin;
			s = l.r, c = l.c;
		}
	}
	var u = {
		s: {
			c: 0,
			r: 0
		},
		e: {
			c,
			r: s + t.length - 1 + a
		}
	};
	if (o["!ref"]) {
		var d = cm(o["!ref"]);
		u.e.c = Math.max(u.e.c, d.e.c), u.e.r = Math.max(u.e.r, d.e.r), s == -1 && (s = d.e.r + 1, u.e.r = s + t.length - 1 + a);
	} else s == -1 && (s = 0, u.e.r = t.length - 1 + a);
	var f = r.header || [], p = 0, m = [];
	t.forEach(function(e, t) {
		i && !o["!data"][s + t + a] && (o["!data"][s + t + a] = []), i && (m = o["!data"][s + t + a]), us(e).forEach(function(n) {
			(p = f.indexOf(n)) == -1 && (f[p = f.length] = n);
			var l = e[n], u = "z", d = "", h = i ? "" : J(c + p) + rm(s + t + a), g = i ? m[c + p] : o[h];
			l && typeof l == "object" && !(l instanceof Date) ? i ? m[c + p] = l : o[h] = l : (typeof l == "number" ? u = "n" : typeof l == "boolean" ? u = "b" : typeof l == "string" ? u = "s" : l instanceof Date ? (u = "d", r.UTC || (l = hc(l)), r.cellDates || (u = "n", l = hs(l)), d = g != null && g.z && _o(g.z) ? g.z : r.dateNF || U[14]) : l === null && r.nullError && (u = "e", l = 0), g ? (g.t = u, g.v = l, delete g.w, delete g.R, d && (g.z = d)) : i ? m[c + p] = g = {
				t: u,
				v: l
			} : o[h] = g = {
				t: u,
				v: l
			}, d && (g.z = d));
		});
	}), u.e.c = Math.max(u.e.c, c + f.length - 1);
	var h = rm(s);
	if (i && !o["!data"][s] && (o["!data"][s] = []), a) for (p = 0; p < f.length; ++p) i ? o["!data"][s][p + c] = {
		t: "s",
		v: f[p]
	} : o[J(p + c) + h] = {
		t: "s",
		v: f[p]
	};
	return o["!ref"] = X(u), o;
}
function a9(e, t, n) {
	if (typeof t == "string") {
		if (e["!data"] != null) {
			var r = om(t);
			return e["!data"][r.r] || (e["!data"][r.r] = []), e["!data"][r.r][r.c] || (e["!data"][r.r][r.c] = { t: "z" });
		}
		return e[t] || (e[t] = { t: "z" });
	}
	return typeof t == "number" ? a9(e, J(n || 0) + rm(t)) : a9(e, Y(t));
}
function o9(e, t) {
	var n = {
		SheetNames: [],
		Sheets: {}
	};
	return e && s9(n, e, t || "Sheet1"), n;
}
function s9(e, t, n, r) {
	var i = 1;
	if (!n) for (; i <= 65535 && e.SheetNames.indexOf(n = "Sheet" + i) != -1; ++i, n = void 0);
	if (!n || e.SheetNames.length >= 65535) throw Error("Too many worksheets");
	if (r && e.SheetNames.indexOf(n) >= 0 && n.length < 32) {
		var a = n.match(/\d+$/);
		i = a && +a[0] || 0;
		var o = a && n.slice(0, a.index) || n;
		for (++i; i <= 65535 && e.SheetNames.indexOf(n = o + i) != -1; ++i);
	}
	if (function(e, t) {
		try {
			if (e == "") throw Error("Sheet name cannot be blank");
			if (e.length > 31) throw Error("Sheet name cannot exceed 31 chars");
			if (e.charCodeAt(0) == 39 || e.charCodeAt(e.length - 1) == 39) throw Error("Sheet name cannot start or end with apostrophe (')");
			if (e.toLowerCase() == "history") throw Error("Sheet name cannot be 'History'");
			_b.forEach(function(t) {
				if (e.indexOf(t) != -1) throw Error("Sheet name cannot contain : \\ / ? * [ ]");
			});
		} catch (e) {
			throw e;
		}
		return !0;
	}(n), e.SheetNames.indexOf(n) >= 0) throw Error("Worksheet with name |" + n + "| already exists!");
	return e.SheetNames.push(n), e.Sheets[n] = t, n;
}
function c9(e, t, n) {
	return t ? (e.l = { Target: t }, n && (e.l.Tooltip = n)) : delete e.l, e;
}
var l9 = {
	encode_col: J,
	encode_row: rm,
	encode_cell: Y,
	encode_range: X,
	decode_col: im,
	decode_row: nm,
	split_cell: function(e) {
		return e.replace(/(\$?[A-Z]*)(\$?\d*)/, "$1,$2").split(",");
	},
	decode_cell: om,
	decode_range: sm,
	format_cell: um,
	sheet_new: function(e) {
		var t = {};
		return (e || {}).dense && (t["!data"] = []), t;
	},
	sheet_add_aoa: fm,
	sheet_add_json: i9,
	sheet_add_dom: hx,
	aoa_to_sheet: pm,
	json_to_sheet: function(e, t) {
		return i9(null, e, t);
	},
	table_to_sheet: gx,
	table_to_book: function(e, t) {
		return dm(gx(e, t), t);
	},
	sheet_to_csv: r9,
	sheet_to_txt: function(e, t) {
		return t ||= {}, t.FS = "	", t.RS = "\n", r9(e, t);
	},
	sheet_to_json: e9,
	sheet_to_html: function(e, t) {
		var n = t || {}, r = n.header == null ? "<html><head><meta charset=\"utf-8\"/><title>SheetJS Table Export</title></head><body>" : n.header, i = n.footer == null ? "</body></html>" : n.footer, a = [r], o = sm(e["!ref"] || "A1");
		if (a.push("<table" + (n && n.id ? " id=\"" + n.id + "\"" : "") + ">"), e["!ref"]) for (var s = o.s.r; s <= o.e.r; ++s) a.push(mx(e, o, s, n));
		return a.push("</table>" + i), a.join("");
	},
	sheet_to_formulae: function(e, t) {
		var n = "", r, i = "";
		if (e == null || e["!ref"] == null) return [];
		var a = cm(e["!ref"]), o = "", s = [], c, l = [], u = e["!data"] != null;
		for (c = a.s.c; c <= a.e.c; ++c) s[c] = J(c);
		for (var d = a.s.r; d <= a.e.r; ++d) for (o = rm(d), c = a.s.c; c <= a.e.c; ++c) if (n = s[c] + o, r = u ? (e["!data"][d] || [])[c] : e[n], i = "", r !== void 0) {
			if (r.F != null) {
				if (n = r.F, !r.f) continue;
				i = r.f, n.indexOf(":") == -1 && (n = n + ":" + n);
			}
			if (r.f != null) i = r.f;
			else if (t && t.values === !1) continue;
			else if (r.t == "z") continue;
			else if (r.t == "n" && r.v != null) i = "" + r.v;
			else if (r.t == "b") i = r.v ? "TRUE" : "FALSE";
			else if (r.w !== void 0) i = "'" + r.w;
			else if (r.v === void 0) continue;
			else i = r.t == "s" ? "'" + r.v : "" + r.v;
			l[l.length] = n + "=" + i;
		}
		return l;
	},
	sheet_to_row_object_array: e9,
	sheet_get_cell: a9,
	book_new: o9,
	book_append_sheet: s9,
	book_set_sheet_visibility: function(e, t, n) {
		e.Workbook ||= {}, e.Workbook.Sheets || (e.Workbook.Sheets = []);
		var r = function(e, t) {
			if (typeof t == "number") {
				if (t >= 0 && e.SheetNames.length > t) return t;
				throw Error("Cannot find sheet # " + t);
			}
			if (typeof t == "string") {
				var n = e.SheetNames.indexOf(t);
				if (n > -1) return n;
				throw Error("Cannot find sheet name |" + t + "|");
			}
			throw Error("Cannot find sheet |" + t + "|");
		}(e, t);
		switch (e.Workbook.Sheets[r] || (e.Workbook.Sheets[r] = {}), n) {
			case 0:
			case 1:
			case 2: break;
			default: throw Error("Bad sheet visibility setting " + n);
		}
		e.Workbook.Sheets[r].Hidden = n;
	},
	cell_set_number_format: function(e, t) {
		return e.z = t, e;
	},
	cell_set_hyperlink: c9,
	cell_set_internal_link: function(e, t, n) {
		return c9(e, "#" + t, n);
	},
	cell_add_comment: function(e, t, n) {
		e.c ||= [], e.c.push({
			t,
			a: n || "SheetJS"
		});
	},
	sheet_set_array_formula: function(e, t, n, r) {
		for (var i = typeof t == "string" ? cm(t) : t, a = typeof t == "string" ? t : X(t), o = i.s.r; o <= i.e.r; ++o) for (var s = i.s.c; s <= i.e.c; ++s) {
			var c = a9(e, o, s);
			c.t = "n", c.F = a, delete c.v, o == i.s.r && s == i.s.c && (c.f = n, r && (c.D = !0));
		}
		var l = sm(e["!ref"]);
		return l.s.r > i.s.r && (l.s.r = i.s.r), l.s.c > i.s.c && (l.s.c = i.s.c), l.e.r < i.e.r && (l.e.r = i.e.r), l.e.c < i.e.c && (l.e.c = i.e.c), e["!ref"] = X(l), e;
	},
	consts: {
		SHEET_VISIBLE: 0,
		SHEET_HIDDEN: 1,
		SHEET_VERY_HIDDEN: 2
	}
};
r.version;
export { l9 as n, n as r, g7 as t };
