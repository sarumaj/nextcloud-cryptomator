// node_modules/marked/lib/marked.esm.js
function l() {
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
var i = l();
function c(e) {
	i = e;
}
var e = { exec: () => null };
function t(e) {
	let t = [];
	return (n) => {
		let r = Math.max(0, Math.min(3, n - 1)), i = t[r];
		return i || (i = e(r), t[r] = i), i;
	};
}
var a = /(^|[^\[])\^/g;
function o(e, t = "") {
	let n = typeof e == "string" ? e : e.source, r = {
		replace: (e, t) => {
			let i = typeof t == "string" ? t : t.source;
			return i = i.replace(a, "$1"), n = n.replace(e, i), r;
		},
		getRegex: () => new RegExp(n, t)
	};
	return r;
}
var s = ((e = "") => {
	try {
		return !!RegExp("(?<=1)(?<!1)" + e);
	} catch {
		return !1;
	}
})(), n = /(?!-[ \t])(?:\|[ \t]*)?:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*(?:\|[ \t]*)?/, r = o(/^ *([^\n ][^\n]*)\n {0,3}(delimiter)/).replace("delimiter", n).getRegex(), u = /\[[\t\fxX\p{Z}]\]/u, d = {
	codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm,
	codeTrailingBlankLine: /\n[ \t]+$/,
	listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,
	indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/,
	beginningSpace: /^[ \t]{1,3}/,
	endingHash: /#$/,
	startingSpaceChar: /^ /,
	endingSpaceChar: / $/,
	endingSpaceTabChar: /[ \t]$/,
	nonSpaceChar: /[^ ]/,
	newLineCharGlobal: /\n/g,
	tabCharGlobal: /\t/g,
	leadingSpaceTab: /^[ \t]+/,
	leadingSpaceTabGlobal: /^[ \t]+/gm,
	multipleSpaceGlobal: /\s+/g,
	multipleSpaceTabGlobal: /[ \t\r\n]+/g,
	blankLine: /^[ \t]*$/,
	doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
	textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,
	blockquoteStart: /^ {0,3}>/,
	blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,
	blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
	blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm,
	blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,
	blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/,
	blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,
	nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,
	onlyMarkers: /^[-*+>\d.) \t]*[-*+>.)][ \t]*$/,
	listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/,
	setextContinuationIndent: /\n[ \t]+/g,
	listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
	listIsTask: o(/^marker[ \t]+\S/, "u").replace("marker", u).getRegex(),
	listReplaceTask: o(/^marker[ \t]+/, "u").replace("marker", u).getRegex(),
	listTaskCheckbox: u,
	anyLine: /\n.*\n/,
	hrefBrackets: /^<([^\n]*)>$/,
	tableHeader: o(/^header(?:\n|$)/).replace("header", r).getRegex(),
	tableDelimiter: /[:|]/,
	tableDelimiterRow: o(/^(?=[- \t]*[:|])[ \t]*delimiter$/).replace("delimiter", n).getRegex(),
	tableContent: /[^ \t\r\n]/,
	tableRowBlankLine: /\n[ \t]*$/,
	tableAlignChars: /^\||\|[ \t]*$/g,
	tableAlignRight: /^[ \t]*-+:[ \t]*$/,
	tableAlignCenter: /^[ \t]*:-+:[ \t]*$/,
	tableAlignLeft: /^[ \t]*:-+[ \t]*$/,
	startATag: /^<a /i,
	endATag: /^<\/a>/i,
	startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
	endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
	startAngleBracket: /^</,
	endAngleBracket: />$/,
	pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
	unicodeAlphaNumeric: /[\p{L}\p{N}\p{M}\p{Cf}]/u,
	backtickRunOrEscape: /`+|\\([\p{P}\p{S}])/gu,
	numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,
	numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	escapeTest: /[&<>"']/,
	escapeReplace: /[&<>"']/g,
	escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
	escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
	caret: a,
	percentDecode: /%25/g,
	unchangedUrl: /^[\w\-.!~*'();/?:@&=+$,#%]*$/,
	findPipe: /\|/g,
	splitPipe: / \|/,
	slashPipe: /\\\|/g,
	carriageReturn: /\r\n|\r/g,
	spaceLine: /^ +$/gm,
	notSpaceStart: /^\S*/,
	endingNewline: /\n$/,
	listItemRegex: (e) => RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
	nextBulletRegex: t((e) => RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),
	hrRegex: t((e) => RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),
	fencesBeginRegex: t((e) => RegExp(`^ {0,${e}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),
	headingBeginRegex: t((e) => RegExp(`^ {0,${e}}#{1,6}(?:[ \\t\\n]|$)`)),
	pedanticHeadingBeginRegex: t((e) => RegExp(`^ {0,${e}}#`)),
	htmlBeginRegex: t((e) => RegExp(`^ {0,${e}}(?:</?(?:${y})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")),
	blockquoteBeginRegex: t((e) => RegExp(`^ {0,${e}}>`)),
	nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,
	nestedListMarkerSpace: /^([*+-]|\d{1,9}[.)])[ \t]+/,
	listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/,
	orderedListText: /^ {0,3}\d{1,9}[.)][ \t]+[^ \t\n]/
}, f = /^(?:[ \t]*(?:\n|$))+/, p = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, m = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/, h = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, g = /^ {0,3}(#{1,6})(?=[ \t\n]|$)([^\n]*)(?:\n+|$)/, _ = / {0,3}#{1,6}(?:[ \t\n]|$)/, v = / {0,3}(?:[*+-]|\d{1,9}[.)])/, y = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", b = o(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", y).getRegex(), x = /^(?!bull |blockCode|fences|blockquote|heading|html)((?:lineChar|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, S = (e, t, n = d.listInterruptsParagraph) => o(e).replace(/listInterrupt/g, n).replace(/bull/g, v).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, t).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/html/g, b).getRegex(), C = S(o(x).replace("lineChar", /[^\n]/).getRegex(), _), w = /^(?!listInterrupt|fences|blockquote|heading|html)((?:[^\n]|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, T = /^(?:bull |blockCode)/, E = /^(?:[ \t]*(?:\n|$)|listInterrupt|fences|blockquote|heading|hr|html)/, D = /\n(?:[ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html)/, O = {
	...d,
	lheadingStartBlocker: S(T, _),
	lheadingLineInterrupt: S(E, _),
	lheadingContInterrupt: S(D, _)
}, k = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/, ee = /^[^\n]+/, A = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/, j = o(/^ {0,3}\[(label)\]:[ \t]*(?:\n[ \t]*)?([^<\x00-\x20\x7f][^\x00-\x20\x7f]*|<(?:\\.|[^\n<>\\])*>)(?:(?:[ \t]+(?:\n[ \t]*)?|[ \t]*\n[ \t]*)(title))?[ \t]*(?:\n+|$)/).replace("label", A).replace("title", /(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex(), M = o(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, v).getRegex(), N = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, P = /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/, te = o("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", N).replace("tag", y).replace("attribute", P).getRegex(), ne = (e, t = _, n = !1) => o(k).replace("hr", h).replace("heading", t).replace("|lheading", "").replace(n ? "table" : "|table", n ? O.tableHeader : "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", e).replace("html", b).getRegex(), re = ne(O.listInterruptsParagraph), ie = ne(O.listInterruptsParagraph, _, !0), ae = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/, oe = ne(ae), se = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/, ce = (e) => o(/^(first)(?:next)*/).replace("first", o(se).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", o(se).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, e).getRegex(), le = {
	blockquote: ce(oe),
	code: p,
	def: j,
	fences: m,
	heading: g,
	hr: h,
	html: te,
	lheading: C,
	lheadingAfterDef: S(w, _),
	list: M,
	newline: f,
	paragraph: re,
	table: e,
	text: ee
}, ue = o(/ {0,3}<(?:(?!(?:script|pre|style|textarea)(?![a-z0-9-]))[a-z][a-z0-9-]*(?:attribute)*?[ \t]*\/?|\/[a-z][a-z0-9-]*[ \t]*)>[ \t]*(?:\n|$)/, "i").replace("attribute", P).getRegex(), de = o(/^header(?:\n((?:(?![ \t]*\n|hr|heading|blockquote|code|fences|list|html|tagLine)[^\n]*(?:\n|$))*)\n*|$)/, "i").replace("header", r).replace("hr", h).replace("heading", _).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", ae).replace("html", b).replace("tagLine", ue).getRegex(), et = {
	...le,
	table: de,
	paragraph: ie
}, tt = / {0,3}#{1,6}(?:\s|$)/, nt = S(o(x).replace("lineChar", /./).getRegex(), tt, /bull /), rt = {
	...le,
	blockquote: ce(ne(ae, tt)),
	html: o("^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:\"[^\"]*\"|'[^']*'|\\s[^'\"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))").replace("comment", N).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
	def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
	heading: /^(#{1,6})(.*)(?:\n+|$)/,
	fences: e,
	lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
	paragraph: o(k).replace("hr", h).replace("heading", " *#{1,6} *[^\n]").replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("lheading", nt).getRegex()
}, it = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, at = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, ot = /^( {2,}|\\)\n(?![ \t\n]*$)[ \t]*/, st = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, F = /[\p{P}\p{S}]/u, I = /[\s\p{P}\p{S}]/u, L = /[^\s\p{P}\p{S}]/u, ct = o(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, I).getRegex(), lt = /[\p{Pi}\p{Ps}"']/u, ut = /(?!~)[\p{P}\p{S}]/u, dt = /(?!~)[\s\p{P}\p{S}]/u, en = /(?:[^\s\p{P}\p{S}]|~)/u, tn = o(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", s ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex(), nn = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/, rn = o(nn, "u").replace(/punct/g, F).getRegex(), an = o(nn, "u").replace(/punct/g, ut).getRegex(), on = o(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, "u").replace(/openQuote/g, lt).replace(/punct/g, F).getRegex(), sn = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", cn = o(sn, "gu").replace(/notPunctSpace/g, L).replace(/punctSpace/g, I).replace(/punct/g, F).getRegex(), ln = o(sn, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${L.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, en).replace(/punctSpace/g, dt).replace(/punct/g, ut).getRegex(), un = o("^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, L).replace(/punctSpace/g, I).replace(/punct/g, F).getRegex(), dn = o("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, L).replace(/punctSpace/g, I).replace(/punct/g, F).getRegex(), er = o("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, L).replace(/punctSpace/g, I).replace(/punct/g, F).getRegex(), tr = o(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, F).getRegex(), nr = o("^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", "gu").replace(/notPunctSpace/g, L).replace(/punctSpace/g, I).replace(/punct/g, F).getRegex(), rr = /\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g, ir = o(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, F).getRegex(), ar = o(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), or = o(N).replace("(?:-->|$)", "-->").getRegex(), sr = o("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z][\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", or).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), cr = /\[(?:\\[\s\S]|[^\[\]\\])*\]/, lr = o(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", cr).getRegex(), ur = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/, dr = o(/\((?:char)*\)/).replace("char", ur).getRegex(), ei = o(/\((?:char|p1)*\)/).replace("char", ur).replace("p1", dr).getRegex(), ti = o(/\((?:char|p2)*\)/).replace("char", ur).replace("p2", ei).getRegex(), ni = o(/(?!<)(?:char|p3)+/).replace("char", ur).replace("p3", ti).getRegex(), ri = o(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", lr).replace("href", o(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", ni).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(), ii = o(/^!?\[(label)\]\[(ref)\]/).replace("label", lr).replace("ref", A).getRegex(), ai = o(/^!?\[(ref)\](?:\[\])?/).replace("ref", A).getRegex(), oi = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/, si = o(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", cr).getRegex(), ci = o("reflink|nolink(?!\\()", "g").replace("reflink", o(/^!?\[(label)\]\[(ref)\]/).replace("label", si).replace("ref", oi).getRegex()).replace("nolink", o(/^!?\[(ref)\](?:\[\])?/).replace("ref", oi).getRegex()).getRegex(), li = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, ui = o(/(?:char+dot)+char*[a-zA-Z0-9](?!char|dot)/).replace(/char/g, /(?:[\w-]|\\[-_])/).replace(/dot/g, /\\?\.(?=[a-zA-Z0-9])/).getRegex(), di = o(/(?:[A-Za-z0-9._+-]|\\[._+-])+(@)domain/).replace("domain", ui).getRegex(), ea = o(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, /(?:[A-Za-z0-9._+-]|\\[._+-])+@domain/).replace(/domain/g, ui).getRegex(), ta = {
	anyPunctuation: rr,
	anyPunctuationOutsideCode: ir,
	autolink: ar,
	blockSkip: tn,
	br: ot,
	code: at,
	del: e,
	delLDelim: e,
	delRDelim: e,
	emStrongLDelim: rn,
	emStrongRDelimAst: cn,
	emStrongRDelimUnd: dn,
	escape: it,
	link: ri,
	nolink: ai,
	punctuation: ct,
	reflink: ii,
	reflinkSearch: ci,
	tag: sr,
	text: st,
	url: e
}, na = {
	...ta,
	emStrongLDelim: on,
	emStrongRDelimAst: un,
	emStrongRDelimUnd: er,
	link: o(/^!?\[(label)\]\((.*?)\)/).replace("label", lr).getRegex(),
	reflink: o(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", lr).getRegex()
}, ra = /(?:[\w-]+\.){0,10}?[a-zA-Z0-9-]*_(?:[\w-]*\.[\w-]+|[\w-]+|(?=[^\s<]))(?!\.?[\w-])/;
function ia(e) {
	return o(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace("emailHead", e ? /[A-Za-z0-9.+-]+(?=@)|/ : "").replace("emailAhead", e ? /(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/ : "").replace("emailTail", e ? /|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/ : "").replace("protocolStart", s ? "(?<![a-zA-Z])" : "").replace("protocol", li).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", s ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex();
}
function aa(e) {
	return o(e).replace(/\{2,\}/g, "*").getRegex();
}
var oa = {
	...ta,
	emStrongRDelimAst: ln,
	emStrongLDelim: an,
	delLDelim: tr,
	delRDelim: nr,
	url: o(/^emailProtocol|^((?:protocol):\/\/|www\.)(?!invalidDomain)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("invalidDomain", ra).replace("emailProtocol", ea).replace("protocol", li).replace("email", di).getRegex(),
	del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,
	text: ia(!0)
}, sa = {
	...oa,
	br: o(ot).replace("{2,}", "*").getRegex(),
	text: aa(oa.text)
}, ca = {
	bare: o(/(^|[^A-Za-z0-9._+\\-]|\\(?![._+-]))(?:[A-Za-z0-9._+-]|\\[._+-])+(?=@domain)/, "g").replace("domain", ui).getRegex(),
	urlStart: o(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace("protocol", li).getRegex(),
	text: ia(!1)
}, la = {
	...ca,
	text: aa(ca.text)
}, R = {
	normal: le,
	gfm: et,
	pedantic: rt
}, z = {
	normal: ta,
	gfm: oa,
	breaks: sa,
	pedantic: na
}, ua = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
}, da = (e) => ua[e];
function B(e, t) {
	if (t) {
		if (O.escapeTest.test(e)) return e.replace(O.escapeReplace, da);
	} else if (O.escapeTestNoEncode.test(e)) return e.replace(O.escapeReplaceNoEncode, da);
	return e;
}
function eo(e) {
	if (O.unchangedUrl.test(e)) return e;
	try {
		e = encodeURI(e).replace(O.percentDecode, "%");
	} catch {
		return null;
	}
	return e;
}
function to(e, t) {
	let n = e.includes("\\|"), r = n ? function(e) {
		let t = [], n = 0;
		for (let r = e.indexOf("|"); r !== -1; r = e.indexOf("|", r + 1)) {
			let i = r;
			for (; i > n && e[i - 1] === "\\";) i--;
			(r - i) % 2 || (t.push(e.slice(n, r)), n = r + 1);
		}
		return t.push(e.slice(n)), t;
	}(e) : e.split("|");
	if (O.tableContent.test(r[0]) || r.shift(), r.length > 0 && !O.tableContent.test(r[r.length - 1]) && r.pop(), t) for (r.length > t && (r.length = t); r.length < t;) r.push("");
	for (let e = 0; e < r.length; e++) {
		let t = r[e], i = t.search(O.tableContent);
		if (i === -1) {
			r[e] = "";
			continue;
		}
		let a = t.length;
		for (; !O.tableContent.test(t[a - 1]);) a--;
		let o = t.slice(i, a);
		r[e] = n ? o.replace(O.slashPipe, "|") : o;
	}
	return r;
}
function V(e, t) {
	let n = e.length;
	for (; n > 0 && e[n - 1] === t;) n--;
	return e.slice(0, n);
}
function H(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (n !== 32 && n !== 9 && n !== 10) break;
		t--;
	}
	return e.slice(0, t);
}
function no(e) {
	let t = e.length;
	for (; t > 0;) {
		let n = e.charCodeAt(t - 1);
		if (n !== 32 && n !== 9 && n !== 10) break;
		t--;
	}
	let n = e.indexOf("\n", t);
	return n === -1 ? e : t === 0 ? "" : e.indexOf("\n", n + 1) === -1 ? e : e.slice(0, n);
}
function ro(e, t = !1) {
	let n = t ? O.multipleSpaceGlobal : O.multipleSpaceTabGlobal, r = e.trim().replace(n, " ").toLowerCase();
	return r.includes("ı") ? r.split("ı").map((e) => e.toUpperCase().toLowerCase()).join("ı") : r.toUpperCase().toLowerCase();
}
function io(e, t) {
	if (e.indexOf(t[0]) === -1 && e.indexOf(t[1]) === -1) return -1;
	let n = 0;
	for (let r = 0; r < e.length; r++) if (e[r] === "\\") r++;
	else if (e[r] === t[0]) n++;
	else if (e[r] === t[1] && --n < 0) return r;
	return n > 0 ? -2 : -1;
}
var ao = "?!.,:*_'\"~";
function oo(e) {
	return e >= 48 && e <= 57 || e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function so(e, t, n, r) {
	let i = 0;
	for (let a = 0; a < t; a++) e[a] === n ? i-- : e[a] === r && i++;
	return i;
}
var U = /* @__PURE__ */ new WeakMap(), co = 0;
function lo(e) {
	let t = {
		"*": -1,
		_: -1
	}, n = -1, r = e.length;
	for (let i = 0; i < r; i++) {
		let a = e[i];
		if (a !== "*" && a !== "_" && a !== "~") continue;
		let o = i === 0 ? "\n" : e[i - 1], s = i + 1;
		for (; s < r && e[s] === a;) s++;
		o !== " " && o !== "	" && o !== "\n" && o !== "\r" && o !== "\f" && (a === "~" ? n = i : t[a] = i), i = s - 1;
	}
	return {
		maskedSrc: e,
		lastPossibleEmStrongCloserIndex: t,
		lastPossibleDelCloserIndex: n
	};
}
function uo(e) {
	let t = {
		"*": [],
		_: []
	}, n = {
		"*": [],
		_: []
	}, r = e.length;
	for (let i = 0; i < r; i++) {
		let a = e[i];
		if (a !== "*" && a !== "_") continue;
		let o = i === 0 ? "\n" : e[i - 1], s = i + 1;
		for (; s < r && e[s] === a;) s++;
		o !== " " && o !== "	" && o !== "\n" && o !== "\r" && o !== "\f" && (t[a].push(i), n[a].push(s - i)), i = s - 1;
	}
	let i = {
		"*": [],
		_: []
	};
	for (let e of ["*", "_"]) {
		let t = n[e], r = Array(t.length), a = 0;
		for (let e = t.length - 1; e >= 0; e--) a += t[e], r[e] = a;
		i[e] = r;
	}
	return {
		closerRunStarts: t,
		closerCharSuffix: i
	};
}
function es(e) {
	let t = U.get(e);
	t && (t.pop()?.code && co--, t.length === 0 && U.delete(e));
}
function ts(e, t, n) {
	let r = U.get(e)?.at(-1);
	return r?.maskedSrc === t ? r.lastPossibleEmStrongCloserIndex[n] : lo(t).lastPossibleEmStrongCloserIndex[n];
}
function ns(e, t, n, r) {
	let i = U.get(e)?.at(-1), a;
	i && i.maskedSrc === t ? (i.closerRunIndex ||= uo(t), a = i.closerRunIndex) : a = uo(t);
	let o = a.closerRunStarts[n], s = 0, c = o.length;
	for (; s < c;) {
		let e = s + c >>> 1;
		o[e] < r ? s = e + 1 : c = e;
	}
	return s < o.length ? a.closerCharSuffix[n][s] : 0;
}
function rs(e, t) {
	let n = U.get(e)?.at(-1);
	return n?.maskedSrc === t ? n.lastPossibleDelCloserIndex : lo(t).lastPossibleDelCloserIndex;
}
function is(e, t) {
	let n = U.get(e)?.at(-1)?.tag;
	return n && n.currentSrc === t ? n : void 0;
}
function as(e, t) {
	let n = e.lastGt ??= e.src.lastIndexOf(">");
	if (n <= t) return !1;
	let r = e.src, i = r.charCodeAt(t + 1);
	return i === 63 ? (e.lastPiEnd ??= r.lastIndexOf("?>")) >= t + 2 : i === 33 ? r.charCodeAt(t + 2) === 45 && r.charCodeAt(t + 3) === 45 ? (e.lastCommentEnd ??= r.lastIndexOf("-->")) >= t + 2 : r.startsWith("<![CDATA[", t) ? (e.lastCdataEnd ??= r.lastIndexOf("]]>")) >= t + 9 : n >= t + 3 : !0;
}
function os(e, t) {
	let n = t;
	for (; e.charCodeAt(n) === 96;) n++;
	return n - t;
}
function ss(e, t, n) {
	for (; (t = e.indexOf("`", t)) !== -1;) {
		let r = os(e, t);
		if (r === n) return t;
		t += r;
	}
	return -1;
}
function cs(e, t = 0) {
	let n = t, r = "";
	for (let t of e) if (t === "	") {
		let e = 4 - n % 4;
		r += " ".repeat(e), n += e;
	} else r += t, n++;
	return r;
}
function ls(e, t, n) {
	let r = n.blockquoteFenceClose.exec(e)?.[1];
	return r && r[0] === t[0] && r.length >= t.length;
}
function us(e, t) {
	let n = 0, r = 0;
	for (; e[r] === " " || e[r] === "	";) {
		let i = e[r] === "	" ? 4 - n % 4 : 1;
		if (n + i > t) return n < t ? " ".repeat(n + i - t) + e.slice(r + 1) : e.slice(r);
		n += i, r++;
	}
	return e.slice(r);
}
function ds(e) {
	let t = "", n = 0;
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = "", o = 0, s = 0, c = 0, l = 0, u = 0;
		for (; u < i.length && c < l + 4; u++) if (i[u] === " " || i[u] === "	") c += i[u] === " " ? 1 : 4 - c % 4;
		else if (i[u] === ">" && (!t || o < n)) a += " ".repeat(c - a.length) + ">", c++, o++, s = u + 1, l = c + +(i[s] === " " || i[s] === "	");
		else break;
		o !== n && (t = "");
		let d = o ? a + " ".repeat(c - a.length) + i.slice(u) : i, f = d.slice(l);
		if (t) {
			if (!ls(f, t, O)) {
				i[s] === "	" && a.length % 4 != 3 && (a += " ".repeat(4 - a.length % 4), s++), e[r] = a + i.slice(s);
				continue;
			}
			t = "";
		} else {
			if (O.blockquoteListItemStart.test(f)) break;
			t = O.blockquoteFenceOpen.exec(f)?.[1] ?? "", n = o;
		}
		e[r] = d;
	}
}
var ec = z.normal.tag, tc = z.normal.autolink, nc = z.normal.code, rc = z.normal.anyPunctuationOutsideCode;
function ic(e, t, n, r) {
	if (n === nc) {
		let n = os(e, t);
		if (!r.has(n)) {
			let i = ss(e, t + n, n);
			if (i !== -1) return i + n - 1;
			r.add(n);
		}
		return t + n - 1;
	}
	let i = n.exec(e.slice(t));
	return i ? t + i[0].length - 1 : t;
}
function ac(e, t, n, r, i) {
	let a = t.href, o = t.title || null, s = function(e, t) {
		if (!e.includes("\\") || !e.includes("\\[") && !e.includes("\\]")) return e;
		let n = "", r = 0, i;
		for (let a = 0; a < e.length; a++) e[a] === "\\" && e[a + 1] !== void 0 ? ((e[a + 1] === "[" || e[a + 1] === "]") && (n += e.slice(r, a) + e[a + 1], r = a + 2), a++) : e[a] === "`" && (a = ic(e, a, t.inline.code, i ??= /* @__PURE__ */ new Set()));
		return r === 0 ? e : n + e.slice(r);
	}(e[1], i), c = e[0].charAt(0) === "!", l = r.state.inLink, u = r.state.linkEmitted, d = r.state.inRawBlock;
	r.state.inLink = !0, r.state.linkEmitted = !1;
	let f, p = !1, m = !1;
	try {
		f = r.inlineTokens(e[1]), p = r.state.linkEmitted, m = !0;
	} finally {
		r.state.linkEmitted = u, r.state.inLink = l, (c || !m) && (r.state.inRawBlock = d);
	}
	if (!c) {
		if (p) {
			r.state.inRawBlock = d;
			return;
		}
		r.state.linkEmitted = !0;
	}
	return {
		type: c ? "image" : "link",
		raw: n,
		href: a,
		title: o,
		text: s,
		tokens: f
	};
}
function oc(e, t, n) {
	return e.includes("	") ? e.replace(n.leadingSpaceTab, (e) => cs(e, t)) : e;
}
function sc(e) {
	let t = e.indexOf("\n");
	return t < 0 ? e : e.slice(0, t);
}
function cc(e, t, n) {
	let r = t.listTextInterrupt.exec(e);
	return !r || n && r[0] === "|";
}
function lc(e, t, { other: n }) {
	if (e === "?") return e;
	if (e) return ls(t, e, n) ? "" : e;
	let r = 0;
	for (; r < 3 && t[r] === " ";) r++;
	return t[r] === "<" || t[r] === ">" || n.blockquoteListItemStart.test(t) ? "?" : t[r] !== "`" && t[r] !== "~" ? "" : n.blockquoteFenceOpen.exec(t)?.[1] ?? "";
}
function uc(e, t, n, r, i) {
	let a = n.split("\n"), o = 0, s = 0;
	for (let n of e) {
		if (!t.startsWith(n.raw, o)) return;
		let e = s, c = n.raw.split("\n");
		if (o += n.raw.length, s += c.length - 1, n.type !== "code" || n.codeBlockStyle === "indented") continue;
		let l = c.at(-1) ? c : c.slice(0, -1), u = i.blockquoteFenceOpen.exec(l[0])?.[1], d = i.blockquoteFenceClose.exec(l.at(-1))?.[1];
		if (!u) continue;
		let f = i.indentCodeCompensation.exec(n.raw)?.[1].length ?? 0, p = a.slice(e + 1, e + l.length - +(d?.[0] === u[0] && d.length >= u.length));
		if (!p.some((e) => e.includes("	"))) continue;
		let m = p.map((e) => us(e, r + f)).join("\n");
		n.text = !m || m.endsWith("\n") ? m + "\n" : m;
	}
}
function dc(e, t, n) {
	let r = e, i = 0, a = +!!e.startsWith(" >"), o = !0, s;
	for (; !t.test(r) && (s = n.other.nestedBlockMarker.exec(r));) {
		let t = e.length - r.length + s[0].search(n.other.nonSpaceChar);
		o && (i += t - a, a = t), o = e[t] !== ">", r = r.slice(s[0].length), o || (a = e.length - r.length);
	}
	let c = e.search(n.other.nonSpaceChar);
	return c > 1 && e[c] === ">" ? [r, -1] : [r, o ? i + e.length - r.length + r.search(n.other.nonSpaceChar) - a : i];
}
function el(e, t) {
	return t.orderedListText.test(e) && !t.listInterruptsParagraph.test(e);
}
function tl(e, t, n) {
	let r = "", i;
	for (; i = n.other.nestedListMarkerSpace.exec(e);) {
		let n = cs(i[0], t);
		if (r += n, t += n.length, e = e.slice(i[0].length), n.length - i[1].length > 4) break;
	}
	return r + e;
}
function nl(e, t, n, r, i) {
	if (!t.includes("<")) return !1;
	let a = r.inline.tag === ec, o = r.inline.autolink === tc, s = a || o ? is(i, e) ?? {
		src: e,
		currentSrc: e
	} : void 0, c = s ? s.src.length - e.length : 0, l = s ? s.lastGt ??= s.src.lastIndexOf(">") : 0, u;
	if (a && o && l <= c + n) return !1;
	for (let i = 0; i < t.length; i++) {
		if (t[i] === "\\") {
			i++;
			continue;
		}
		if (t[i] === "`") {
			i = ic(t, i, r.inline.code, u ??= /* @__PURE__ */ new Set());
			continue;
		}
		if (t[i] !== "<") continue;
		let d = c + n + i;
		if (a && o && l <= d) return !1;
		let f = e.slice(n + i), p = (!a || as(s, d) ? r.inline.tag.exec(f) : null) || (!o || l > d ? r.inline.autolink.exec(f) : null);
		if (p) {
			if (p[0].length > t.length - i) return !0;
			i += p[0].length - 1;
		}
	}
	return !1;
}
function rl(e) {
	if (!e) return !1;
	let t = e.length - 1;
	for (; t >= 0 && e[t].type === "space";) {
		if (e[t].raw.includes("\n")) return !1;
		t--;
	}
	let n = e[t];
	return !n || n.raw.endsWith("\n") ? !1 : n.type === "paragraph" || n.type === "text" || n.type === "def" ? !0 : n.type === "list" ? rl(n.items.at(-1)?.tokens) : n.type === "blockquote" && rl(n.tokens);
}
var il = /* @__PURE__ */ new WeakMap();
function al(e, t) {
	if (e.ahead && (e.ahead.left -= t) < 0) throw Error();
}
function ol(e, t, n, r) {
	let { state: i, inlineQueue: a, tokens: o } = e, { links: s } = o;
	n.left -= t.length, n.depth++, e.state = {
		...i,
		top: !1,
		lineColumn: r,
		ahead: n
	}, e.inlineQueue = [], o.links = Object.create(null);
	try {
		return rl(e.blockTokens(t, []));
	} catch {
		return !0;
	} finally {
		e.state = i, e.inlineQueue = a, o.links = s, n.depth--;
	}
}
function sl(e, t) {
	return e.includes("	") && e.split("\n").some((e) => t.tableDelimiterRow.test(e.trimStart().replace(t.nestedContainerMarkers, "")));
}
function cl(e, t) {
	return t?.lineColumn?.(e.length - e.indexOf("\n") - 1) === -1;
}
function ll(e, t) {
	if (!e || !t.other.tableDelimiter.test(e[2])) return;
	let n = to(e[1]), r = to(e[2]);
	if (n.length === r.length) return [n, r];
}
var ul = /* @__PURE__ */ new Set([
	"code",
	"heading",
	"hr",
	"html",
	"table"
]), W = class e {
	options;
	rules;
	lexer;
	constructor(e) {
		this.options = e || i;
	}
	space(e) {
		let t = this.rules.block.newline.exec(e);
		if (t && t[0].length > 0) return {
			type: "space",
			raw: t[0]
		};
	}
	code(e) {
		let t = this.lexer?.state.lastToken?.type;
		if (!this.options.pedantic && (t === "def" || this.options.gfm && (t === "paragraph" || t === "text"))) return;
		let n = this.rules.block.code.exec(e);
		if (n) {
			let e = this.options.pedantic ? n[0] : no(n[0]).replace(this.rules.other.codeTrailingBlankLine, "");
			return {
				type: "code",
				raw: e,
				codeBlockStyle: "indented",
				text: e.replace(this.rules.other.codeRemoveIndent, "")
			};
		}
	}
	fences(e) {
		let t = this.rules.block.fences.exec(e);
		if (t) {
			let e = t[0], n = function(e, t, n, r) {
				let i = n.other.indentCodeCompensation.exec(e);
				if (i === null) return t;
				let a = i[1].length;
				return t.split("\n").map((t) => {
					let i = n.other.beginningSpace.exec(t);
					if (i === null) return t;
					let [o] = i, s = o.indexOf("	");
					if (s !== -1 && s < a) {
						if (r) return " ".repeat(4 - a) + t.slice(s + 1);
						if (e[a] === "~") return t;
					}
					return t.slice(Math.min(o.length, a));
				}).join("\n");
			}(e, t[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
			t[3] !== void 0 && (n === "" || n.endsWith("\n")) && (n += "\n");
			let r = t[2];
			if (r) {
				let e = 0, t = r.length;
				for (; e < t && (r[e] === " " || r[e] === "	");) e++;
				for (; t > e && (r[t - 1] === " " || r[t - 1] === "	");) t--;
				r = r.slice(e, t).replace(this.rules.inline.anyPunctuation, "$1");
			}
			return {
				type: "code",
				raw: e,
				lang: r,
				text: n
			};
		}
	}
	heading(e) {
		let t = this.rules.block.heading.exec(e);
		if (t) {
			let e;
			if (this.options.pedantic) e = t[2].trim(), this.rules.other.endingHash.test(e) && (e = V(e, "#").trim());
			else {
				if (e = H(t[2]), this.rules.other.endingHash.test(e)) {
					let t = V(e, "#");
					(!t || this.rules.other.endingSpaceTabChar.test(t)) && (e = H(t));
				}
				e = e.replace(this.rules.other.leadingSpaceTab, "");
			}
			return {
				type: "heading",
				raw: V(t[0], "\n"),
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
			raw: V(t[0], "\n")
		};
	}
	blockquote(e) {
		let t = this.rules.block.blockquote.exec(e);
		if (t) {
			let n = V(t[0], "\n").split("\n"), r = n.length, i = [], a = [], { pedantic: o, gfm: s } = this.options, c = s && !o, { state: l } = this.lexer, { other: u } = this.rules, { top: d, lineColumn: f, inBlockquote: p, lastToken: m } = l, h = t[0].includes("	"), g = f && h ? /* @__PURE__ */ new Map() : void 0, _ = 0, v = 0, y = 0, b, x = "";
			al(l, t[0].length), l.inBlockquote = !0, l.lineColumn = g && ((e) => g.get(_ - 1 - e) ?? 0);
			try {
				for (; v < r;) {
					let t = b ? r : v;
					for (; t < r && !u.blockquoteStart.test(n[t]) && !(t > v && c && u.tableDelimiterRow.test(n[t]));) t++;
					for (; t < r && u.blockquoteStart.test(n[t]);) t++;
					let s = n.slice(v, t);
					h && !b && d && !p && ds(s);
					let S = y;
					for (let t = 0; t < s.length; t++) {
						let r = s[t];
						if (r[0] === ">" || u.blockquoteStart.test(r)) {
							let t = r.indexOf(">") + 1;
							r = r.slice(t);
							let n = r[0] === " " || r[0] === "	";
							if (h) {
								let i = (f?.(e.length - S) ?? 0) + t;
								r[0] === "	" && b?.type !== "blockquote" && (r = oc(r, i, u)), g?.set(_, i + Number(n));
							}
							n && (r = r.slice(1));
						} else !b && t && u.listSetextUnderline.test(r) ? r = "    " + r.trimStart() : b?.type === "list" && c && u.tableDelimiterRow.test(r) && (r = r.trimStart());
						S += n[v + t].length + 1, _ += r.length + 1, s[t] = r;
					}
					let C = s.join("\n");
					if (b) {
						let e = b.raw + x, t = e + "\n" + C;
						l.lastToken = a.at(-1), l.top = d;
						let o = this[b.type](t);
						a.push(o);
						let c = o.raw.slice(e.length).split("\n").length - 1;
						if (b.type === "blockquote") {
							t.slice(o.raw.length) === "\n" && (c = s.length);
							let e = i.pop();
							i.push(e.slice(0, Math.max(0, e.length - x.length - b.text.length)) + o.text);
						}
						for (let e = 0; e < c; e++) {
							let t = n[v++];
							y += t.length + 1, b.type === "list" && i.push(u.blockquoteStart.test(t) ? s[e] : t);
						}
						if (b = void 0, v === r || !u.blockquoteStart.test(n[v])) break;
						continue;
					}
					if (v = t, y = S, i.push(C), l.top = !0, l.lastToken = m, this.lexer.blockTokens(C, a, !0), t === r) break;
					let w = a.length - 1;
					if (x = "", !o) for (; a[w]?.type === "space";) x = a[w--].raw + x;
					let T = a[w]?.type;
					if (ul.has(T) || T === "list" && !o && !rl(a[w].items.at(-1)?.tokens)) break;
					(T === "blockquote" || T === "list") && (b = a[w], a.length = w);
				}
			} finally {
				l.lineColumn = f, l.top = d, l.inBlockquote = p, l.lastToken = m;
			}
			return {
				type: "blockquote",
				raw: e.slice(0, y - 1),
				tokens: a,
				text: i.join("\n")
			};
		}
	}
	list(t) {
		let { block: n, other: r } = this.rules, i = n.list.exec(t);
		if (i) {
			let { state: a, inlineQueue: o } = this.lexer, { pedantic: s, gfm: c } = this.options, l = c && !s, u = a.lastToken?.type;
			if (!s && (u === "text" || u === "def") && !r.listInterruptsParagraph.test(t)) return;
			let d = t, f = i[1].trim(), p = f.length > 1, m = {
				type: "list",
				raw: "",
				ordered: p,
				start: p ? +f.slice(0, -1) : "",
				loose: !1,
				items: []
			}, h = r.listItemRegex(p ? "\\d{1,9}\\" + f.slice(-1) : s ? "[*+-]" : "\\" + f), { lineColumn: g, top: _, ahead: v } = a, y = [], b = !1, x = !this.options.pedantic && this.fences === e.prototype.fences && !this.options.extensions?.block?.length, S = [];
			for (; t && (i = h.exec(t)) && !n.hr.test(t);) {
				let e = "", u, d = 0, f = !1, p = g?.(t.length) ?? 0, h = t;
				t = t.slice(i[0].length);
				let _ = sc(i[2]), C = i[1].length, w = s ? cs(_, C) : oc(_, p + C, r), T = r.blankLine.test(w), E = T ? sc(t) : "", D = T ? 1 : w.search(r.nonSpaceChar);
				D > 4 && (D = 1);
				let O = s ? 2 : C + D;
				if (s ? e = w.replace(r.leadingSpaceTab, "") : T || (w = w.slice(D), a.top && !a.inBlockquote && w.includes("	") && (w = tl(w, O, this.rules)), e = w), T && r.blankLine.test(E)) do
					t = t.slice(E.length + 1), E = sc(t);
				while (t && r.blankLine.test(E));
				else if (t) {
					let i = r.nextBulletRegex(O), a = r.hrRegex(O), m = r.fencesBeginRegex(O), h = (s ? r.pedanticHeadingBeginRegex : r.headingBeginRegex)(O), g = r.htmlBeginRegex(O), _ = r.blockquoteBeginRegex(O), y = !1, b = s ? -2 : -1, x = 0, S = 0, C = !1, D = !0, k = 0, ee = "";
					for (; t;) {
						let A = sc(t);
						if (E = s ? A.replace(r.listReplaceNesting, "  ") : A, i.test(E) || _.test(E) || m.test(E) || h.test(E) || g.test(E) || a.test(E)) break;
						let j = s ? E : oc(E, 0, r), M = j.search(r.nonSpaceChar);
						if (M >= O || r.blankLine.test(E)) e += "\n" + j.slice(O), y = !1;
						else {
							if (T) break;
							let t = l && r.tableDelimiterRow.test(E);
							if (!s && !y) {
								let i = !1, s = "";
								for (let o of e.slice(k).split("\n")) {
									if (ee = lc(ee, o, this.rules), b === -2) continue;
									let c = o.search(r.nonSpaceChar), l = (b === -1 || S < 0) && !D;
									if (D = c < 0, k += o.length + 1, s && (c < 0 || c >= b)) {
										s = lc(s, o.slice(b), this.rules);
										continue;
									}
									if (s = "", t && c < 0 && b > 0 && !x) {
										i = !0;
										continue;
									}
									if (i && c >= b + 4) continue;
									if (i = !1, c < 0) {
										b = -1;
										continue;
									}
									let u = o.slice(c);
									if (t && (S = -1), b >= 0) {
										let e = S >= 0 ? S : b;
										if (c >= e + 4 || cc(u, r, t) || t && r.blockquoteListItemStart.test(u) && !r.listInterruptsParagraph.test(u) || c >= b && S === b && el(u, r) || C && c >= e && u[0] === ">" && el(u.replace(r.blockquoteSetextReplace2, ""), r)) continue;
									}
									b = -1;
									let d = t ? cs(o, p + O) : o, [f, m] = d.includes("	") ? [d, c] : dc(d, a, this.rules), h = f.search(r.nonSpaceChar);
									if (h < 0) continue;
									let g = f.slice(h);
									if (h < 4 && cc(g, r, t)) {
										b = d.length - g.length;
										let e = d.indexOf(">");
										t && e >= 0 && e < b && (b = e), x = f === d ? b + 4 : 0, S = m, C = e === m && d.lastIndexOf(">", b) === e, (l && u[0] !== ">" && !r.listInterruptsParagraph.test(u) || n.def.test(g) || t && (d.includes("|") || d.includes(">"))) && (S = -1);
									} else if (t && f !== d && !r.blockquoteStart.test(d)) {
										if (g[0] === "<") {
											let t = f + e.slice(k - 1);
											n.html.exec(t)?.[0] === t && (s = "?");
										} else s = r.blockquoteFenceOpen.exec(f)?.[1] ?? "";
										b = d.length - f.length, x = 0, i = !0;
									} else h < 4 && "`~<".includes(g[0]) && (b = -2);
								}
								if (s || ee && ee !== "?") break;
								if (r.onlyMarkers.test(w) && (v ? v.depth < 2 : tu(this))) {
									let n = H(e), i = 2 * e.length + 100, a = v ? 0 : il.get(o) ?? 2e4, s = v ?? {
										left: i + a - d,
										depth: 0
									};
									if (n.length <= s.left) {
										let e = ol(this.lexer, n, s, u || t || l && sl(n, r) ? (e) => u?.has(n.length - e) ? -1 : p + O : void 0);
										if (v || (d = i - Math.max(s.left - a, 0), s.left < a && il.set(o, Math.max(s.left, 0))), !e) {
											f = !!t && n.includes("	");
											break;
										}
									}
								}
								i && (b = -1);
							}
							let i = w;
							if (!s && !e.includes("\n") && !w.includes("	") && ([i] = dc(w, a, this.rules), r.blankLine.test(i))) break;
							let _ = !y && i.replace(r.tabCharGlobal, "    ").search(r.nonSpaceChar) >= 4;
							if (!y) {
								if (_ && b < 0 || m.test(i) || h.test(i) || g.test(i) || a.test(i)) break;
								if (!s) {
									let e = w.replace(r.nestedContainerMarkers, "");
									if (n.fences.test(e) || n.heading.test(e) || n.hr.test(e)) break;
								}
							}
							let A = !s && r.listSetextUnderline.test(E) && (_ || y || !E.includes("	") && n.lheading.test(`${w}
${E}`)), N = j.slice(M), P = A ? " ".repeat(_ ? x : b >= 0 && !x ? 0 : 4) + E.trimStart() : E;
							if (t) (u ??= /* @__PURE__ */ new Set()).add(e.length + 1), P = E.trimStart();
							else if (b >= 0 && !x && S >= 0 && M >= 4 && S + 4 <= M + O) P = !c && b > S && cc(N, r) ? N : " ".repeat(Math.max(S + 4, b > S ? M : 0)) + N;
							else {
								let e = !s && !y && j.startsWith("    ") ? n.list.exec(w) : null;
								if (e?.[2]) {
									let t = e[1].length, n = oc(e[2], t, r), i = n.search(r.nonSpaceChar);
									i > 0 && i <= 4 && !r.nestedBlockMarker.test(n.slice(i)) && M >= t + i && r.listInterruptsParagraph.test(j.slice(t + i)) && (P = `    ${j}`);
								}
								cc(N, r) || (S = -1);
							}
							e += "\n" + P, k = e.length + 1, y = !0;
						}
						T = r.blankLine.test(E), t = t.slice(A.length + 1), w = j.slice(O);
					}
				}
				let k = h.slice(0, h.length - t.length);
				if (m.loose || (m.loose = b, b = r.doubleBlankLine.test(k)), u || f || l && sl(e, r)) {
					let e = m.items.length;
					y[e] = (t) => u?.has(m.items[e].text.length - t) ? -1 : p + O;
				}
				m.items.push({
					type: "list_item",
					raw: k,
					task: !!c && r.listIsTask.test(e),
					loose: !1,
					text: e,
					tokens: []
				}), x && S.push(O);
			}
			let C = m.items.at(-1);
			if (C) C.raw = H(C.raw), C.text = H(C.text);
			else return;
			if (m.raw = H(d.slice(0, d.length - t.length)), v && t) return m;
			let w = [];
			for (let e = v ? m.items.length - 1 : 0; e < m.items.length; e++) {
				let t = m.items[e];
				a.top = !1, w.push(o.length), a.lineColumn = y[e];
				try {
					al(a, t.text.length), t.tokens = this.lexer.blockTokens(t.text, []);
				} finally {
					a.lineColumn = g, a.top = _;
				}
				if (v) return m;
				if (x && t.raw.includes("	") && t.tokens.some((e) => e.type === "code") && uc(t.tokens, t.text, t.raw, S[e], r), !m.loose) {
					for (let e of t.tokens) if (e.type === "space" && r.anyLine.test(e.raw)) {
						m.loose = !0;
						break;
					}
				}
			}
			for (let e = 0; e < m.items.length; e++) {
				let t = m.items[e], n = t.tokens[0];
				if (t.task && (n?.type === "text" || n?.type === "paragraph")) {
					t.text = t.text.replace(r.listReplaceTask, ""), n.raw = n.raw.replace(r.listReplaceTask, ""), n.text = n.text.replace(r.listReplaceTask, "");
					for (let t = w[e]; t < o.length; t++) if (o[t].tokens === n.tokens) {
						o[t].src = o[t].src.replace(r.listReplaceTask, "");
						break;
					}
					let i = r.listTaskCheckbox.exec(t.raw);
					if (i) {
						let e = {
							type: "checkbox",
							raw: i[0] + " ",
							checked: i[0][1] === "x" || i[0][1] === "X"
						};
						t.checked = e.checked, m.loose ? n.tokens ? (n.raw = e.raw + n.raw, n.text = e.raw + n.text, n.tokens.unshift(e)) : t.tokens.unshift({
							type: "paragraph",
							raw: e.raw,
							text: e.raw,
							tokens: [e]
						}) : t.tokens.unshift(e);
					}
				} else t.task &&= !1;
				if (m.loose) {
					t.loose = !0;
					for (let e of t.tokens) e.type === "text" && (e.type = "paragraph");
				}
			}
			return m;
		}
	}
	html(e) {
		let t = this.rules.block.html.exec(e);
		if (t) {
			let n = this.lexer.state.lastToken?.type;
			if (!this.options.pedantic && (n === "paragraph" || n === "text" || n === "def") && !this.rules.other.htmlBeginRegex(4).test(e)) return;
			let r = no(t[0]), i = r === t[0] ? r : r + "\n";
			return {
				type: "html",
				block: !0,
				raw: r,
				pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
				text: i
			};
		}
	}
	def(e) {
		let t = this.rules.block.def.exec(e);
		if (t) {
			if (!this.rules.other.startAngleBracket.test(t[2]) && io(t[2], "()") !== -1) return;
			let e = ro(t[1], this.options.pedantic), n = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", r = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
			return {
				type: "def",
				tag: e,
				raw: V(t[0], "\n"),
				href: n,
				title: r
			};
		}
	}
	table(e) {
		let { block: t, other: n } = this.rules, r;
		if (this.options.gfm && !this.options.pedantic) {
			let t = e.includes("\n") && n.tableHeader.exec(e);
			if (!t) return;
			if (!(r = ll(t, this.rules)) || cl(e, this.lexer?.state)) {
				this.lexer && (this.lexer.state.rejectedTable = t[0]);
				return;
			}
		}
		let i = t.table.exec(e);
		if (!i || !(r ??= ll(i, this.rules))) return;
		let [a, o] = r, s = i[3] && n.tableContent.test(i[3]) ? i[3].replace(n.tableRowBlankLine, "").split("\n") : [], c = o.map((e) => n.tableAlignRight.test(e) ? "right" : n.tableAlignCenter.test(e) ? "center" : n.tableAlignLeft.test(e) ? "left" : null), l = (e, t) => e.map((e, n) => ({
			text: e,
			tokens: this.lexer.inline(e),
			header: t,
			align: c[n]
		}));
		return {
			type: "table",
			raw: V(i[0], "\n"),
			header: l(a, !0),
			align: c,
			rows: s.map((e) => l(to(e, a.length), !1))
		};
	}
	lheading(e) {
		let { block: t, other: n } = this.rules, r = (!this.options.pedantic && this.lexer?.state.lastToken?.type === "def" ? t.lheadingAfterDef : t.lheading).exec(e);
		if (r) {
			if (this.options.gfm && !this.options.pedantic && n.tableDelimiter.test(r[1])) for (let t = 0, i; (i = r[1].indexOf("\n", t)) >= 0; t = i + 1) {
				let i = n.tableHeader.exec(r[1].slice(t));
				if (i && !cl(e.slice(t), this.lexer?.state)) {
					if (ll(i, this.rules)) {
						this.lexer && (this.lexer.state.lheadingTableStop = e.length - t);
						return;
					}
					break;
				}
			}
			let t = r[1].trim();
			return !this.options.pedantic && t.includes("\n") && (t = t.replace(n.setextContinuationIndent, "\n")), {
				type: "heading",
				raw: V(r[0], "\n"),
				depth: r[2].charAt(0) === "=" ? 1 : 2,
				text: t,
				tokens: this.lexer.inline(t)
			};
		}
	}
	paragraph(e) {
		var t;
		let { block: n, other: r } = this.rules, i = this.lexer.state.rejectedTable, a = (i && e.startsWith(i) ? (t = n.paragraph) === ie ? re : t : n.paragraph).exec(e);
		if (a) {
			let e = a[1].endsWith("\n") ? a[1].slice(0, -1) : a[1], t = e.indexOf("\n") === -1 && e.charCodeAt(0) > 32 ? e : e.replace(r.leadingSpaceTabGlobal, "");
			return {
				type: "paragraph",
				raw: a[0],
				text: t,
				tokens: this.lexer.inline(t)
			};
		}
	}
	text(e) {
		let { block: t, other: n } = this.rules, r = t.text.exec(e);
		if (r) {
			let i = this.lexer?.state, a = this.options.gfm && !this.options.pedantic, o = n.textIndentedContinuation.exec(e.slice(r[0].length))?.[0] ?? "", s = r[0] + o;
			if (o && a) {
				let t = s.lastIndexOf("\n"), r = e.slice(t + 1);
				ll(n.tableHeader.exec(r), this.rules) && !cl(r, i) && (s = s.slice(0, t));
			}
			let c = s;
			return a && (o || cl(e, i) || i?.lastToken?.type === "text" && (i.inBlockquote || t.code.test(s))) ? c = s.replace(n.leadingSpaceTabGlobal, "") : o && (c = r[0] + o.replace(n.codeRemoveIndent, "")), {
				type: "text",
				raw: s,
				text: c,
				tokens: this.lexer.inline(c)
			};
		}
	}
	escape(e) {
		if (e.charCodeAt(0) !== 92) return;
		let t = this.rules.inline.escape.exec(e);
		if (t) return {
			type: "escape",
			raw: t[0],
			text: t[1]
		};
	}
	tag(e) {
		if (e.charCodeAt(0) !== 60) return;
		if (this.rules.inline.tag === ec) {
			let t = is(this, e);
			if (t && !as(t, t.src.length - e.length)) return;
		}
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
		if (this.lexer.state.linkParenPossible === !1) return;
		let t = e.charCodeAt(0);
		if (t !== 91 && t !== 33) return;
		let n = this.rules.inline.link.exec(e);
		if (n) {
			let t = n[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && nl(e, n[1], t, this.rules, this)) return;
			let r = n[2];
			if (!this.options.pedantic && this.rules.other.startAngleBracket.test(r)) {
				if (!this.rules.other.endAngleBracket.test(r)) return;
				let e = V(r.slice(0, -1), "\\");
				if ((r.length - e.length) % 2 == 0) return;
			} else {
				let e = io(n[2], "()");
				if (e === -2) return;
				if (e > -1) {
					let t = (n[0].charAt(0) === "!" ? 5 : 4) + n[1].length + e;
					n[2] = n[2].substring(0, e), n[0] = n[0].substring(0, t).trim(), n[3] = "";
				}
			}
			let i = V(n[0].slice(0, -1), "\\");
			if ((n[0].length - i.length) % 2 == 0) return;
			let a = n[2], o = "";
			if (this.options.pedantic) {
				let e = this.rules.other.pedanticHrefTitle.exec(a);
				e && (a = e[1], o = e[3]);
			} else o = n[3] ? n[3].slice(1, -1) : "";
			return this.options.pedantic && (a = a.trim()), this.rules.other.startAngleBracket.test(a) && (a = this.options.pedantic && !this.rules.other.endAngleBracket.test(r.trim()) ? a.slice(1) : a.slice(1, -1)), ac(n, {
				href: a && a.replace(this.rules.inline.anyPunctuation, "$1"),
				title: o && o.replace(this.rules.inline.anyPunctuation, "$1")
			}, n[0], this.lexer, this.rules);
		}
	}
	reflink(e, t) {
		let n = e.charCodeAt(0), r;
		if ((n === 91 || n === 33) && ((r = this.rules.inline.reflink.exec(e)) || (r = this.rules.inline.nolink.exec(e)))) {
			let n = r[0].charAt(0) === "!" ? 2 : 1;
			if (!this.options.pedantic && nl(e, r[1], n, this.rules, this)) return;
			let i = t[ro(r[2] || r[1], this.options.pedantic)];
			if (!i) {
				let e = r[0].charAt(0);
				return this.lexer.state.inRawBlock ? {
					type: "text",
					raw: e,
					text: e,
					escaped: !0
				} : {
					type: "text",
					raw: e,
					text: e
				};
			}
			return ac(r, i, r[0], this.lexer, this.rules);
		}
	}
	emStrong(e, t, n = "") {
		let r = e[0];
		if (r !== "*" && r !== "_") return;
		let i = t.length - e.length, a = ts(this, t, r);
		if (a <= i) return;
		let o = this.rules.inline.emStrongLDelim.exec(e);
		if (!o || !o[1] && !o[2] && !o[3] && !o[4]) return;
		let s = n === r, c = i;
		for (; !this.options.pedantic && c > 0 && t[c - 1] === r;) c--;
		let l = [...t.slice(Math.max(0, c - 2), c)].at(-1) ?? "", u = l === "*" || l === "_" || this.rules.inline.punctuation.test(l);
		c < i && (n = l);
		let d = c < i ? u : n === "*" || n === "_" || this.rules.inline.punctuation.test(n);
		if (o[4] && this.rules.other.unicodeAlphaNumeric.test(n)) return;
		let f = o[1] || o[3] || "";
		if (!f || !n || d) {
			let n = [...o[0]].length - 1, d, p, m = n, h = 0, g = 0, _ = 0, v = 0, y = r === "*" ? "_" : "*", b = i - c + n, x = !this.options.pedantic && !!l.trim() && (!!f || r === "*" && !u), S = r === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, C = i + n;
			if (a < C) return;
			t = t.slice(-1 * e.length + n);
			let w = a - C;
			for (S.lastIndex = 0; (o = S.exec(t)) !== null && !(o.index > w);) {
				if (!(d = o[1] || o[2] || o[3] || o[4] || o[5] || o[6])) continue;
				p = [...d].length;
				let i = p > m - n, a = p <= g && !!((_ + p) % 3 || !(_ % 3 || p % 3));
				if (a) {
					for (; v < o.index && t[v] !== y;) v++;
					a = v >= o.index;
				}
				if (o[3] || o[4]) {
					m += p;
					continue;
				}
				if ((o[5] || o[6] || x && i) && b % 3 && !((b + p) % 3)) {
					if (s && (o[5] || o[6])) break;
					a ? (h -= p, g -= p) : (h += p, !this.options.pedantic && (o[5] || o[6]) && (g += p, _ = p));
					continue;
				}
				if (a && m <= p) {
					if (p !== g || S.lastIndex > w) break;
					g = 0, h -= p, w = t.indexOf(r, S.lastIndex);
					continue;
				}
				if (m -= p, i && (g = 0), m > 0) continue;
				p = Math.min(p, p + m + h);
				let c = [...o[0]][0].length, l = e.slice(0, n + o.index + c + p);
				if (Math.min(n, p) % 2) {
					let e = l.slice(1, -1);
					return {
						type: "em",
						raw: l,
						text: e,
						tokens: this.lexer.inlineTokens(e)
					};
				}
				let u = l.slice(2, -2);
				return {
					type: "strong",
					raw: l,
					text: u,
					tokens: this.lexer.inlineTokens(u)
				};
			}
		}
	}
	codespan(e) {
		if (e.charCodeAt(0) !== 96) return;
		let t = this.rules.inline.code === nc ? function(e, t) {
			if (co === 0) return;
			let n = U.get(e)?.at(-1)?.code;
			return n && n.currentSrc === t ? n : void 0;
		}(this, e) : void 0, n = t ? os(e, 0) : 0;
		if (t?.unclosed?.has(n)) return;
		let r = this.rules.inline.code.exec(e);
		if (!r) {
			t && (t.unclosed ??= /* @__PURE__ */ new Set()).add(n);
			return;
		}
		let i = r[2].replace(this.rules.other.newLineCharGlobal, " "), a = this.rules.other.nonSpaceChar.test(i), o = this.rules.other.startingSpaceChar.test(i) && this.rules.other.endingSpaceChar.test(i);
		return a && o && (i = i.substring(1, i.length - 1)), {
			type: "codespan",
			raw: r[0],
			text: i
		};
	}
	br(e) {
		let t = e.charCodeAt(0);
		if (t !== 32 && t !== 92 && t !== 10) return;
		let n = this.rules.inline.br.exec(e);
		if (n) return {
			type: "br",
			raw: n[0]
		};
	}
	del(e, t, n = "") {
		if (e.charCodeAt(0) !== 126) return;
		let r = t.length - e.length, i = rs(this, t);
		if (i <= r) return;
		let a = this.rules.inline.delLDelim.exec(e);
		if (a && (!a[1] || !n || n === "*" || n === "_" || r > 0 && t[r - 1] === "_" || this.rules.inline.punctuation.test(n))) {
			let n = [...a[0]].length - 1, o, s, c = n, l = this.rules.inline.delRDelim, u = r + n;
			if (i < u) return;
			t = t.slice(-1 * e.length + n);
			let d = i - u;
			for (l.lastIndex = 0; (a = l.exec(t)) !== null && !(a.index > d);) {
				if (!(o = a[1] || a[2] || a[3] || a[4] || a[5] || a[6]) || (s = [...o].length) !== n) continue;
				if (a[3] || a[4]) {
					c += s;
					continue;
				}
				if ((c -= s) > 0) continue;
				s = Math.min(s, s + c);
				let t = [...a[0]][0].length, r = e.slice(0, n + a.index + t + s), i = r.slice(n, -n);
				return {
					type: "del",
					raw: r,
					text: i,
					tokens: this.lexer.inlineTokens(i)
				};
			}
		}
	}
	autolink(e) {
		if (e.charCodeAt(0) !== 60) return;
		let t = this.rules.inline.autolink.exec(e);
		if (t) {
			let e, n;
			return t[2] === "@" ? (e = t[1], n = "mailto:" + e) : (e = t[1], n = e), {
				type: "link",
				raw: t[0],
				text: e,
				href: n,
				autolink: !0,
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
			let e = t[2] === "@", n = e ? t[0] : t[0].slice(0, function(e) {
				let t = e.length, n, r;
				for (; t > 0;) {
					let i = e[t - 1];
					if (i === ")") {
						if ((n ??= so(e, t, "(", ")")) <= 0) break;
						n--, t--;
					} else if (i === "]") {
						if ((r ??= so(e, t, "[", "]")) <= 0) break;
						r--, t--;
					} else if (i === ";") {
						let n = t - 2;
						for (; n >= 0 && oo(e.charCodeAt(n));) n--;
						t = n >= 0 && n < t - 2 && e[n] === "&" ? n : t - 1;
					} else if (ao.includes(i)) t--;
					else break;
				}
				return t;
			}(t[0])), r = !t[1] && n.includes("\\") ? n.replace(this.rules.inline.anyPunctuation, "$1") : n, i = r;
			return e ? i = "mailto:" + r : t[1] === "www." && (i = "http://" + r), {
				type: "link",
				raw: n,
				text: r,
				href: i,
				autolink: !0,
				tokens: [{
					type: "text",
					raw: r,
					text: r
				}]
			};
		}
	}
	inlineText(e) {
		return nu(e, this.rules.inline.text, this.lexer.state.inRawBlock);
	}
}, { prototype: G } = W, dl = {
	space: G.space,
	code: G.code,
	fences: G.fences,
	heading: G.heading,
	hr: G.hr,
	blockquote: G.blockquote,
	list: G.list,
	html: G.html,
	def: G.def,
	table: G.table,
	lheading: G.lheading,
	paragraph: G.paragraph,
	text: G.text
}, eu = {};
function tu(e) {
	let { lexer: t } = e, n = t.options?.extensions;
	if (t.tokenizer !== e || n?.block?.length || n?.startBlock?.length || t.blockTokens !== eu.blockTokens || t.inline !== eu.inline) return !1;
	for (let t in dl) {
		let n = t;
		if (e[n] !== dl[n]) return !1;
	}
	return !0;
}
function nu(e, t, n) {
	var r;
	let i = t.exec(e);
	if (i) return {
		type: "text",
		raw: i[0],
		text: n ? i[0] : (r = i[0], O.numericCharacterReference.test(r) ? r.replace(O.numericCharacterReferenceOrAmpersand, (e, t, n) => {
			if (t === void 0 && n === void 0) return "&amp;";
			let r = t === void 0 ? Number.parseInt(n, 16) : Number.parseInt(t, 10);
			return r === 0 || r > 1114111 || r >= 55296 && r <= 57343 ? "�" : r === 38 ? "&amp;" : String.fromCodePoint(r);
		}) : r),
		escaped: n
	};
}
var ru = 9, iu = 10, K = 32, au = 33, ou = 35, su = 42, cu = 43, lu = 45, uu = 48, du = 57, ed = 60, td = 62, nd = 70, rd = 72, id = 91, ad = 92, od = 95, sd = 96, cd = 102, ld = 104, ud = 109, dd = 119, ef = 120, tf = 126, nf = { ...R.normal }, rf = { ...R.gfm }, af = { ...R.pedantic }, of = { ...z.normal }, sf = { ...z.gfm }, cf = { ...z.breaks }, lf = { ...z.pedantic }, uf = z.normal.blockSkip, q = {
	...dl,
	emStrong: W.prototype.emStrong,
	del: W.prototype.del,
	escape: W.prototype.escape,
	tag: W.prototype.tag,
	link: W.prototype.link,
	reflink: W.prototype.reflink,
	codespan: W.prototype.codespan,
	br: W.prototype.br,
	autolink: W.prototype.autolink,
	url: W.prototype.url,
	inlineText: W.prototype.inlineText
}, df = /* @__PURE__ */ new WeakSet();
function ep(e, t, n) {
	let r = n || i, a = r.tokenizer;
	if (t && e.includes("\r") && (e = e.replace(O.carriageReturn, "\n")), !a && !r.extensions && !r.hooks?.emStrongMask) {
		let r = new J(n);
		return t ? r.inlineTokens(e) : r.lex(e);
	}
	let o = a?.lexer, s = a?.options, c = a?.rules, l = new J(n);
	df.add(l);
	try {
		return t ? l.inlineTokens(e) : l.lex(e);
	} finally {
		df.delete(l), a && o && s && c && df.has(o) && (a.lexer = o, a.options = s, a.rules = c);
	}
}
var J = class {
	tokens;
	options;
	state;
	inlineQueue;
	tokenizer;
	#e;
	#t = !1;
	constructor(e) {
		this.tokens = [], this.tokens.links = Object.create(null), this.options = e || i, this.options.tokenizer = this.options.tokenizer || new W(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
			inLink: !1,
			inRawBlock: !1,
			linkEmitted: !1,
			linkParenPossible: !0,
			top: !0,
			inBlockquote: !1
		};
		let t = {
			other: O,
			block: R.normal,
			inline: z.normal
		};
		this.options.pedantic ? (t.block = R.pedantic, t.inline = z.pedantic) : this.options.gfm && (t.block = R.gfm, t.inline = this.options.breaks ? z.breaks : z.gfm), this.tokenizer.rules = t;
	}
	#n(e, t) {
		let n = e === this.#e ? this.#t : e.raw.endsWith("\n");
		e.raw += (n ? "" : "\n") + t, this.#e = e, this.#t = t.length > 0 ? t.endsWith("\n") : !0;
	}
	static get rules() {
		return {
			block: R,
			inline: z
		};
	}
	static lex(e, t) {
		return ep(e, !1, t);
	}
	static lexInline(e, t) {
		return ep(e, !0, t);
	}
	lex(e) {
		e.includes("\r") && (e = e.replace(O.carriageReturn, "\n")), this.blockTokens(e, this.tokens);
		for (let e = 0; e < this.inlineQueue.length; e++) {
			let t = this.inlineQueue[e];
			this.state.inRawBlock = !1, this.state.inLink = !1, this.inlineTokens(t.src, t.tokens);
		}
		return this.inlineQueue = [], this.tokens;
	}
	blockTokens(e, t = [], n = !1) {
		let r = this.tokenizer;
		r.lexer = this;
		let i = this.state.lastToken, a = this.state.top, o = this.options.pedantic;
		o && (e = e.replace(O.tabCharGlobal, "    ").replace(O.spaceLine, ""));
		let s = !1, c = 0, l = 1 / 0, u, d = this.options.gfm && !o, f = d && r.paragraph === q.paragraph, p = r.rules.block, m = o ? af : this.options.gfm ? rf : nf, h = p.newline === m.newline && p.code === m.code && p.fences === m.fences && p.heading === m.heading && p.hr === m.hr && p.blockquote === m.blockquote && p.list === m.list && p.html === m.html && p.def === m.def && p.table === m.table && p.lheading === m.lheading && p.lheadingAfterDef === m.lheadingAfterDef && p.text === m.text && r.space === q.space && r.code === q.code && r.fences === q.fences && r.heading === q.heading && r.hr === q.hr && r.blockquote === q.blockquote && r.list === q.list && r.html === q.html && r.def === q.def && r.table === q.table && r.lheading === q.lheading;
		for (; e;) {
			if (e.length < l) l = e.length;
			else {
				this.#l(e.charCodeAt(0));
				break;
			}
			this.state.lastToken = t.at(-1);
			let i;
			if (this.options.extensions?.block?.some((n) => (i = n.call({ lexer: this }, e, t)) ? (e = e.substring(i.raw.length), t.push(i), s = !1, !0) : !1)) continue;
			let a = 0, p = 0, m = 0, g;
			if (h) {
				if ((p = e.charCodeAt(0)) === K) {
					for (a = 1; a < 4 && e.charCodeAt(a) === K;) a++;
					m = a < 4 ? e.charCodeAt(a) : K;
				} else m = p;
			}
			if ((!h || p === iu || p === K || p === ru) && (i = r.space(e))) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				i.raw.length === 1 && n !== void 0 ? (n.raw += i.raw, n === this.#e && (this.#t = i.raw === "\n")) : (t.push(i), s = !1);
				continue;
			}
			if ((!h || a === 4 || m === ru) && (i = r.code(e))) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (this.#n(n, i.raw), n.text += "\n" + V(i.text, "\n").replace(O.leadingSpaceTabGlobal, ""), this.inlineQueue.at(-1).src = n.text, s && i.raw.includes("\n") && O.lheadingContInterrupt.test(i.raw) && (s = !1)) : (t.push(i), s = !1);
				continue;
			}
			if ((!h || !o && a < 4 && (m === sd || m === tf)) && (i = r.fences(e)) || (!h || a < 4 && m === ou) && (i = r.heading(e)) || (!h || a < 4 && (m === lu || m === od || m === su)) && (i = r.hr(e)) || (!h || a < 4 && m === td) && (i = r.blockquote(e)) || (!h || a < 4 && (m === su || m === cu || m === lu || m >= uu && m <= du)) && (i = r.list(e)) || (!h || (o ? a === 4 || m === ed : a < 4 && m === ed)) && (i = r.html(e))) {
				e = e.substring(i.raw.length), t.push(i), s = !1;
				continue;
			}
			if ((!h || (o ? a === 4 || m === id : a < 4 && m === id)) && (i = r.def(e))) {
				e = e.substring(i.raw.length);
				let n = t.at(-1);
				n?.type === "paragraph" || n?.type === "text" ? (this.#n(n, i.raw), n.text += "\n" + i.raw.replace(O.leadingSpaceTabGlobal, ""), this.inlineQueue.at(-1).src = n.text, s && i.raw.includes("\n") && O.lheadingContInterrupt.test(i.raw) && (s = !1)) : (this.tokens.links[i.tag] || (this.tokens.links[i.tag] = {
					href: i.href,
					title: i.title
				}), t.push(i), s = !1);
				continue;
			}
			if ((!h || d && (g = e.indexOf("\n") !== -1)) && (i = r.table(e))) {
				e = e.substring(i.raw.length), t.push(i), s = !1;
				continue;
			}
			if (s && e.length < c && (s = !1, c = 0), !s && (!h || (g ?? e.indexOf("\n") !== -1))) {
				if (i = r.lheading(e)) {
					e = e.substring(i.raw.length), t.push(i), c = 0;
					continue;
				}
				this.state.lheadingTableStop ? (c = this.state.lheadingTableStop, this.state.lheadingTableStop = void 0) : c = 0;
			}
			let _ = e;
			if (this.options.extensions?.startBlock) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startBlock.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (_ = e.substring(0, t + 1));
			}
			if (this.state.top && (i = r.paragraph(_))) {
				let r = t.at(-1);
				(n || r === u && f) && r?.type === "paragraph" ? (this.#n(r, i.raw), r.text += "\n" + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = r.text, u = r) : (t.push(i), u = i), n = _.length !== e.length, e = e.substring(i.raw.length), s = !1;
			} else if (i = r.text(e)) {
				(e = e.substring(i.raw.length)).indexOf("\n", 1) !== -1 && !o && h && r.text === q.text && (s ? O.lheadingLineInterrupt.test(i.raw) && (s = !1) : !O.lheadingStartBlocker.test(i.raw) && !O.lheadingLineInterrupt.test(i.raw) && (s = !0));
				let n = t.at(-1);
				n?.type === "text" ? (this.#n(n, i.raw), n.text += "\n" + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = n.text) : t.push(i);
			} else if (e) {
				this.#l(e.charCodeAt(0));
				break;
			}
		}
		return this.state.top = a, this.state.rejectedTable = void 0, this.state.lastToken = i, t;
	}
	inline(e, t = []) {
		return this.inlineQueue.push({
			src: e,
			tokens: t
		}), t;
	}
	#r(e) {
		if (!e.includes("[")) return !1;
		let t = this.tokenizer.rules.inline.link;
		for (let n of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(n[0]) && e.charAt(n.index - 1) !== "!") return !0;
		for (let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
			let e = t[0], n = e.lastIndexOf("[");
			if (e.charAt(0) !== "!" && Object.hasOwn(this.tokens.links, ro(e.slice(n + 1, -1), this.options.pedantic)) && !(n > 1 && this.#r(e.slice(1, n - 1)))) return !0;
		}
		return !1;
	}
	inlineTokens(e, t = []) {
		this.tokenizer.lexer = this;
		let n = this.state.linkParenPossible;
		this.state.linkParenPossible = e.includes(")");
		try {
			return this.#i(e, t);
		} finally {
			this.state.linkParenPossible = n;
		}
	}
	#i(e, t) {
		let n = e.includes("*") || e.includes("_") || e.includes("~"), r = e.indexOf("<"), i = r !== -1 && e.indexOf("<", r + 1) !== -1 ? {
			src: e,
			currentSrc: e
		} : void 0, a = e.includes("\\`") ? { currentSrc: e } : void 0, o = this.tokenizer, s = o.emStrong === q.emStrong && o.del === q.del, c = s && o.escape === q.escape && o.tag === q.tag && o.link === q.link && o.reflink === q.reflink && o.codespan === q.codespan && o.br === q.br && o.autolink === q.autolink, l = o.rules.inline, u = this.options.pedantic ? lf : this.options.gfm ? this.options.breaks ? cf : sf : of, d = c && l.escape === u.escape && l.tag === u.tag && l.link === u.link && l.reflink === u.reflink && l.nolink === u.nolink && l.emStrongLDelim === u.emStrongLDelim && l.code === u.code && l.br === u.br && l.delLDelim === u.delLDelim && l.autolink === u.autolink, f = n || this.options.hooks?.emStrongMask || !s || l.emStrongLDelim !== u.emStrongLDelim || l.delLDelim !== u.delLDelim ? this.#c(e, a !== void 0, i) : e;
		if (!n && !i && !a) return this.#o(e, f, t, !1, d);
		let p = n && d && !this.options.extensions?.inline?.length && o.url === q.url && o.inlineText === q.inlineText;
		{
			let e = n ? f : void 0, t = i;
			{
				let n = e === void 0 ? {} : lo(e);
				t && (n.tag = t), a && (n.code = a, co++);
				let r = U.get(o);
				r ? r.push(n) : U.set(o, [n]);
			}
		}
		try {
			return this.#o(e, f, t, p, d, i, a);
		} finally {
			es(o);
		}
	}
	#a(e, t) {
		let n = e.at(-1);
		n?.type === "text" && !!n.escaped === this.state.inRawBlock ? (n.raw += t, n.text += t) : e.push({
			type: "text",
			raw: t,
			text: t,
			escaped: this.state.inRawBlock
		});
	}
	#o(e, t, n, r, i, a, o) {
		let s = this.tokenizer, c = s.url === q.url && s.inlineText === q.inlineText && function(e) {
			if (e.url === oa.url) {
				if (e.text === oa.text) return ca;
				if (e.text === sa.text) return la;
			}
		}(s.rules.inline), l = e.length, u = c && e.includes("@") ? e.matchAll(c.bare) : void 0, d = u?.next().value, f = !1, p = "", m = 1 / 0, h = -1;
		for (; e;) {
			if (a && (a.currentSrc = e), o && (o.currentSrc = e), e.length < m) m = e.length;
			else {
				this.#l(e.charCodeAt(0));
				break;
			}
			f || (p = ""), f = !1;
			let g;
			if (this.options.extensions?.inline?.some((t) => (g = t.call({ lexer: this }, e, n)) ? (e = e.substring(g.raw.length), n.push(g), !0) : !1)) continue;
			let _ = e.charCodeAt(0);
			if ((!i || _ === ad) && (g = s.escape(e)) || (!i || _ === ed) && (g = s.tag(e)) || (!i || _ === id || _ === au) && (g = s.link(e))) {
				e = e.substring(g.raw.length), n.push(g);
				continue;
			}
			if ((!i || _ === id || _ === au) && (g = s.reflink(e, this.tokens.links))) {
				e = e.substring(g.raw.length);
				let t = n.at(-1);
				g.type === "text" && t?.type === "text" && !!t.escaped == !!g.escaped ? (t.raw += g.raw, t.text += g.text) : n.push(g);
				continue;
			}
			if (r && (_ === su || _ === od)) {
				let r = _ === su ? "*" : "_", i = t.length - e.length, a = ts(s, t, r);
				if (a <= i || i >= h) {
					let o = !1;
					if (r === "_" && u && !this.state.inLink) {
						for (; d && d.index + d[0].length <= i;) d = u.next().value;
						o = !!d && d.index + d[1].length <= i;
					}
					if (!o) {
						let o = 1;
						for (; o < e.length && e.charCodeAt(o) === _;) o++;
						if (a <= i) {
							this.#a(n, e.substring(0, o)), e = e.substring(o), p = r, f = !0;
							continue;
						}
						if (h = i + o, o > 2) {
							let a = ns(s, t, r, i + o), c = o - a;
							if (c > 0) {
								this.#a(n, e.slice(0, c)), e = e.slice(c), r !== "_" && (p = r), f = !0;
								continue;
							}
						}
					}
				}
			} else if (r && _ === tf) {
				let r = t.length - e.length;
				if (rs(s, t) <= r) {
					let t = 1;
					for (; t < e.length && e.charCodeAt(t) === tf;) t++;
					this.#a(n, e.substring(0, t)), e = e.substring(t), p = "~", f = !0;
					continue;
				}
			}
			if ((!i || _ === su || _ === od) && (g = s.emStrong(e, t, p)) || (!i || _ === sd) && (g = s.codespan(e)) || (!i || _ === K || _ === ad || _ === iu) && (g = s.br(e)) || (!i || _ === tf) && (g = s.del(e, t, p)) || (!i || _ === ed) && (g = s.autolink(e))) {
				e = e.substring(g.raw.length), n.push(g);
				continue;
			}
			let v = 1 / 0, y = 1 / 0;
			if (u && !this.state.inLink) {
				let t = l - e.length;
				for (; d && d.index + d[0].length <= t;) d = u.next().value;
				d && (v = d.index + d[1].length - t, y = d.index + d[0].length - t);
			}
			if (!this.state.inLink && (!c || v <= 0 || (_ === ld || _ === rd || _ === cd || _ === nd || _ === dd || _ === ud || _ === ef) && c.urlStart.test(e)) && (g = s.url(e))) {
				e = e.substring(g.raw.length), n.push(g);
				continue;
			}
			let b = e;
			if (this.options.extensions?.startInline) {
				let t = 1 / 0, n = e.slice(1), r;
				this.options.extensions.startInline.forEach((e) => {
					typeof (r = e.call({ lexer: this }, n)) == "number" && r >= 0 && (t = Math.min(t, r));
				}), t < 1 / 0 && t >= 0 && (b = e.substring(0, t + 1));
			}
			if (v > 0 && y < b.length && (b = b.slice(0, v)), g = c ? nu(b, c.text, this.state.inRawBlock) : s.inlineText(b)) {
				if (e = e.substring(g.raw.length), g.raw.slice(-1) !== "_") {
					let e = g.raw, t = e.charCodeAt(e.length - 1);
					p = t >= 56320 && t <= 57343 && e.length >= 2 && e.charCodeAt(e.length - 2) >= 55296 && e.charCodeAt(e.length - 2) <= 56319 ? e.slice(-2) : e.slice(-1);
				}
				f = !0;
				let t = n.at(-1);
				t?.type === "text" && !!t.escaped == !!g.escaped ? (t.raw += g.raw, t.text += g.text) : n.push(g);
			} else if (e) {
				this.#l(e.charCodeAt(0));
				break;
			}
		}
		return n;
	}
	#s(e, t, n) {
		let { blockSkip: r, tag: i, autolink: a } = this.tokenizer.rules.inline, o = i === ec, s = a === tc, c = n && e !== t, l = "", u = 0, d;
		for (r.lastIndex = 0; d = r.exec(e);) {
			let f = d.index + (d[2] ? d[2].length : 0), p = d.index + d[0].length, m = d.groups?.b;
			if (m && t[p - m.length - 1] === "`") r.lastIndex = f + m.length;
			else {
				if (e.charAt(f) === "<") {
					let e = !o || !n || as(n, f), l = !s || !n || d[0] !== "<" || c && (n.lastGt ??= t.lastIndexOf(">")) > f;
					if (!e && !l) {
						r.lastIndex = f + 1;
						continue;
					}
					let u = t.slice(f), m = e && i.exec(u) || l && a.exec(u);
					if (!m) {
						r.lastIndex = f + 1;
						continue;
					}
					p = f + m[0].length, r.lastIndex = p;
				}
				l += e.slice(u, f) + "[" + "a".repeat(p - f - 2) + "]", u = p;
			}
		}
		return l + e.slice(u);
	}
	#c(e, t, n) {
		let r = e;
		if (function(e) {
			if (!e) return !1;
			for (let t in e) if (Object.hasOwn(e, t)) return !0;
			return !1;
		}(this.tokens.links) && e.includes("[")) {
			let e = this.tokenizer.rules.inline.reflinkSearch, t = (n) => {
				let r = "", i = 0, a, o = e.lastIndex;
				for (e.lastIndex = 0; a = e.exec(n);) {
					let o = a[0], s = a.index + +(o.charAt(0) === "!"), c = 0;
					for (; n[s - c - 1] === "\\";) c++;
					if (c % 2 == 1) {
						e.lastIndex = s + 1;
						continue;
					}
					let l = o.lastIndexOf("[");
					if (!Object.hasOwn(this.tokens.links, ro(o.slice(l + 1, -1), this.options.pedantic))) continue;
					let u = "[" + "a".repeat(o.length - 2) + "]";
					if (l > 1 && o.charAt(0) !== "!") {
						let n = o.slice(1, l - 1), r = e.lastIndex;
						e.lastIndex = 0;
						let i = this.#r(n);
						e.lastIndex = r, i && (u = "[" + t(n) + "][" + "a".repeat(o.length - l - 2) + "]", e.lastIndex = r);
					}
					r += n.slice(i, a.index) + u, i = a.index + o.length;
				}
				return e.lastIndex = o, r + n.slice(i);
			};
			r = t(r);
		}
		let i = this.tokenizer.rules.inline, { anyPunctuationOutsideCode: a } = i;
		return t && a === rc ? r = function(e) {
			let { backtickRunOrEscape: t } = O, n = /* @__PURE__ */ new Set(), r = "", i = 0, a;
			for (t.lastIndex = 0; a = t.exec(e);) {
				let o = a.index, s = a[0].length;
				if (a[1]) r += e.slice(i, o) + "+".repeat(s), i = o + s;
				else if (!n.has(s)) {
					let a = ss(e, o + s, s);
					a === -1 ? n.add(s) : (r += e.slice(i, o + s) + e.slice(o + s, a).replaceAll("`", "+"), i = a, t.lastIndex = a + s);
				}
			}
			return r + e.slice(i);
		}(r) : (a !== rc || r.includes("\\") || r.includes("`")) && (r = r.replace(a, (e, t, n) => n ? "+".repeat(e.length) : t ? t + e.slice(t.length, -t.length).replaceAll("`", "+") + t : e)), (i.blockSkip !== uf || r.includes("[") || r.includes("`") || r.includes("<")) && (r = this.#s(r, e, n)), r = this.options.hooks?.emStrongMask?.call({ lexer: this }, r) ?? r;
	}
	#l(e) {
		let t = "Infinite loop on byte: " + e;
		if (this.options.silent) console.error(t);
		else throw Error(t);
	}
};
eu.blockTokens = J.prototype.blockTokens, eu.inline = J.prototype.inline;
function tp(e, t = !1) {
	let n;
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = i;
		if (i.type === "codespan" || i.type === "escape" || t && i.type === "text") {
			let e = B(i.text, !0);
			e !== i.text && (a = {
				...i,
				text: e
			});
		} else if (i.type === "link" && i.autolink) {
			let e = B(i.text, !0), t = i.tokens, n = t && (t.length === 1 && t[0].type === "text" && t[0].text === i.text ? e === i.text ? t : [{
				...t[0],
				text: e
			}] : tp(t, !0));
			(e !== i.text || n !== t) && (a = n === t ? {
				...i,
				text: e
			} : {
				...i,
				text: e,
				tokens: n
			});
		} else if ("tokens" in i && i.tokens) {
			let e = tp(i.tokens, t);
			e !== i.tokens && (a = {
				...i,
				tokens: e
			});
		}
		a === i ? n && n.push(i) : (n ||= e.slice(0, r)).push(a);
	}
	return n || e;
}
var np = class {
	options;
	parser;
	constructor(e) {
		this.options = e || i;
	}
	space(e) {
		return "";
	}
	code({ text: e, lang: t, escaped: n }) {
		let r = (t || "").trim().match(O.notSpaceStart)?.[0], i = e ? e.replace(O.endingNewline, "") + "\n" : "";
		return r ? "<pre><code class=\"language-" + B(r) + "\">" + (n ? i : B(i, !0)) + "</code></pre>\n" : "<pre><code>" + (n ? i : B(i, !0)) + "</code></pre>\n";
	}
	blockquote({ tokens: e }) {
		return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
	}
	html({ text: e }) {
		return e;
	}
	def(e) {
		return "";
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
		return `<li>${this.parser.parse(e.tokens)}</li>
`;
	}
	checkbox({ checked: e }) {
		return "<input " + (e ? "checked=\"\" " : "") + "disabled=\"\" type=\"checkbox\"> ";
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
		return `<code>${B(e, !0)}</code>`;
	}
	br(e) {
		return "<br>";
	}
	del({ tokens: e }) {
		return `<del>${this.parser.parseInline(e)}</del>`;
	}
	link({ href: e, title: t, text: n, tokens: r, autolink: i }) {
		let a = i ? B(n, !0) : this.parser.parseInline(r), o = eo(e);
		if (o === null) return a;
		e = B(o, i);
		let s = "<a href=\"" + e + "\"";
		return t && (s += " title=\"" + B(t) + "\""), s += ">" + a + "</a>";
	}
	image({ href: e, title: t, text: n, tokens: r }) {
		r && (n = this.parser.parseInline(tp(r), this.parser.textRenderer));
		let i = eo(e);
		if (i === null) return B(n);
		e = i;
		let a = `<img src="${B(e)}" alt="${B(n)}"`;
		return t && (a += ` title="${B(t)}"`), a += ">";
	}
	text(e) {
		return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : B(e.text);
	}
}, rp = class {
	parser;
	strong({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	em({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	codespan({ text: e }) {
		return e;
	}
	del({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	html({ text: e }) {
		return e;
	}
	text({ text: e }) {
		return e;
	}
	link({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	image({ text: e, tokens: t }) {
		return t ? this.parser.parseInline(t, this) : e;
	}
	br() {
		return "\n";
	}
	checkbox({ raw: e }) {
		return e;
	}
}, ip = /* @__PURE__ */ new WeakSet();
function ap(e, t, n) {
	let r = (n || i).renderer, a = r?.parser, o = r?.options, s = new Y(n);
	if (!r) return t ? s.parseInline(e) : s.parse(e);
	ip.add(s);
	try {
		return t ? s.parseInline(e) : s.parse(e);
	} finally {
		ip.delete(s), a && o && ip.has(a) && (r.parser = a, r.options = o);
	}
}
var Y = class {
	options;
	renderer;
	textRenderer;
	constructor(e) {
		this.options = e || i, this.options.renderer = this.options.renderer || new np(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new rp(), this.textRenderer.parser = this;
	}
	static parse(e, t) {
		return ap(e, !1, t);
	}
	static parseInline(e, t) {
		return ap(e, !0, t);
	}
	parse(e) {
		this.renderer.parser = this;
		let t = this.options.extensions?.renderers, n = "";
		for (let r = 0; r < e.length; r++) {
			let i = e[r];
			if (t && Object.hasOwn(t, i.type) && t[i.type]) {
				let e = t[i.type].call({ parser: this }, i);
				if (e !== !1 || ![
					"space",
					"hr",
					"heading",
					"code",
					"table",
					"blockquote",
					"list",
					"checkbox",
					"html",
					"def",
					"paragraph",
					"text"
				].includes(i.type)) {
					n += e === !1 ? "" : e ?? "";
					continue;
				}
			}
			switch (i.type) {
				case "space":
					n += this.renderer.space(i);
					break;
				case "hr":
					n += this.renderer.hr(i);
					break;
				case "heading":
					n += this.renderer.heading(i);
					break;
				case "code":
					n += this.renderer.code(i);
					break;
				case "table":
					n += this.renderer.table(i);
					break;
				case "blockquote":
					n += this.renderer.blockquote(i);
					break;
				case "list":
					n += this.renderer.list(i);
					break;
				case "checkbox":
					n += this.renderer.checkbox(i);
					break;
				case "html":
					n += this.renderer.html(i);
					break;
				case "def":
					n += this.renderer.def(i);
					break;
				case "paragraph":
					n += this.renderer.paragraph(i);
					break;
				case "text":
					n += this.renderer.text(i);
					break;
				default: {
					let e = "Token with \"" + i.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return n;
	}
	parseInline(e, t = this.renderer) {
		t.parser = this;
		let n = this.options.extensions?.renderers, r = "";
		for (let i = 0; i < e.length; i++) {
			let a = e[i];
			if (n && Object.hasOwn(n, a.type) && n[a.type]) {
				let e = n[a.type].call({ parser: this }, a);
				if (e !== !1 || ![
					"escape",
					"html",
					"link",
					"image",
					"checkbox",
					"strong",
					"em",
					"codespan",
					"br",
					"del",
					"text"
				].includes(a.type)) {
					r += e === !1 ? "" : e ?? "";
					continue;
				}
			}
			switch (a.type) {
				case "escape":
					r += t.text(a);
					break;
				case "html":
					r += t.html(a);
					break;
				case "link":
					r += t.link(a);
					break;
				case "image":
					r += t.image(a);
					break;
				case "checkbox":
					r += t.checkbox(a);
					break;
				case "strong":
					r += t.strong(a);
					break;
				case "em":
					r += t.em(a);
					break;
				case "codespan":
					r += t.codespan(a);
					break;
				case "br":
					r += t.br(a);
					break;
				case "del":
					r += t.del(a);
					break;
				case "text":
					r += t.text(a);
					break;
				default: {
					let e = "Token with \"" + a.type + "\" type was not found.";
					if (this.options.silent) return console.error(e), "";
					throw Error(e);
				}
			}
		}
		return r;
	}
}, X = class {
	options;
	block;
	constructor(e) {
		this.options = e || i;
	}
	static passThroughHooks = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens",
		"emStrongMask"
	]);
	static passThroughHooksRespectAsync = /* @__PURE__ */ new Set([
		"preprocess",
		"postprocess",
		"processAllTokens"
	]);
	preprocess(e) {
		return e;
	}
	postprocess(e) {
		return e;
	}
	processAllTokens(e) {
		return e;
	}
	emStrongMask(e) {
		return e;
	}
	provideLexer(e = this.block) {
		return e ? J.lex : J.lexInline;
	}
	provideParser(e = this.block) {
		return e ? Y.parse : Y.parseInline;
	}
}, op = /* @__PURE__ */ new Set(["options", "parser"]), sp = /* @__PURE__ */ new Set([
	"options",
	"rules",
	"lexer"
]), cp = /* @__PURE__ */ new Set(["options", "block"]);
function Z(e, t) {
	if (Array.isArray(t)) for (let n = 0; n < t.length; n++) e.push(t[n]);
	else e.push(t);
}
var Q = new class {
	#e = 0;
	defaults = l();
	options = this.setOptions;
	parse = this.#t(!0);
	parseInline = this.#t(!1);
	Parser = Y;
	Renderer = np;
	TextRenderer = rp;
	Lexer = J;
	Tokenizer = W;
	Hooks = X;
	constructor(...e) {
		this.use(...e);
	}
	walkTokens(e, t) {
		return this.walkTokensWithExtensions(e, t, this.defaults.extensions);
	}
	walkTokensWithExtensions(e, t, n) {
		let r = [];
		for (let i of e) switch (Z(r, t.call(this, i)), i.type) {
			case "table": {
				let e = i;
				for (let i of e.header) Z(r, this.walkTokensWithExtensions(i.tokens, t, n));
				for (let i of e.rows) for (let e of i) Z(r, this.walkTokensWithExtensions(e.tokens, t, n));
				break;
			}
			case "list": {
				let e = i;
				Z(r, this.walkTokensWithExtensions(e.items, t, n));
				break;
			}
			default: {
				let e = i, a = n?.childTokens && Object.hasOwn(n.childTokens, e.type) ? n.childTokens[e.type] : void 0;
				a ? a.forEach((i) => {
					if (e[i]) {
						let a = e[i].flat(1 / 0);
						Z(r, this.walkTokensWithExtensions(a, t, n));
					}
				}) : e.tokens && Z(r, this.walkTokensWithExtensions(e.tokens, t, n));
			}
		}
		return r;
	}
	use(...e) {
		return e.forEach((e) => {
			let t = { ...e };
			if (t.async = this.defaults.async || t.async || !1, e.extensions) {
				let n = this.defaults.extensions || {
					renderers: Object.create(null),
					childTokens: Object.create(null)
				};
				e.extensions.forEach((e) => {
					if (!e.name) throw Error("extension name required");
					if ("renderer" in e && e.renderer) {
						let t = e.renderer, r = n.renderers[e.name];
						r ? n.renderers[e.name] = function(...e) {
							let n = t.apply(this, e);
							return n === !1 && (n = r.apply(this, e)), n;
						} : n.renderers[e.name] = t;
					}
					if ("tokenizer" in e && e.tokenizer) {
						if (!e.level || e.level !== "block" && e.level !== "inline") throw Error("extension level must be 'block' or 'inline'");
						let t = n[e.level];
						t ? t.unshift(e.tokenizer) : n[e.level] = [e.tokenizer], e.start && (e.level === "block" ? n.startBlock ? n.startBlock.push(e.start) : n.startBlock = [e.start] : e.level === "inline" && (n.startInline ? n.startInline.push(e.start) : n.startInline = [e.start]));
					}
					"childTokens" in e && e.childTokens && (n.childTokens[e.name] = e.childTokens);
				}), t.extensions = n;
			} else "extensions" in t && delete t.extensions;
			if (e.renderer) {
				let n = this.defaults.renderer || new np(this.defaults);
				for (let t in e.renderer) {
					if (!(t in n) || t in Object.prototype) throw Error(`renderer '${t}' does not exist`);
					if (op.has(t)) continue;
					let r = t, i = e.renderer[r];
					if (i === void 0) continue;
					let a = n[r];
					n[r] = (...e) => {
						let t = i.apply(n, e);
						return t === !1 && (t = a.apply(n, e)), t === !1 ? "" : t ?? "";
					};
				}
				t.renderer = n;
			} else "renderer" in t && delete t.renderer;
			if (e.tokenizer) {
				let n = this.defaults.tokenizer || new W(this.defaults);
				for (let t in e.tokenizer) {
					if (!(t in n) || t in Object.prototype) throw Error(`tokenizer '${t}' does not exist`);
					if (sp.has(t)) continue;
					let r = t, i = e.tokenizer[r];
					if (i === void 0) continue;
					let a = n[r];
					n[r] = (...e) => {
						let t = i.apply(n, e);
						return t === !1 && (t = a.apply(n, e)), t;
					};
				}
				t.tokenizer = n;
			} else "tokenizer" in t && delete t.tokenizer;
			if (e.hooks) {
				let n = this.defaults.hooks || new X();
				for (let t in e.hooks) {
					if (!(t in n) || t in Object.prototype) throw Error(`hook '${t}' does not exist`);
					if (cp.has(t)) continue;
					let r = t, i = e.hooks[r];
					if (i === void 0) continue;
					let a = n[r];
					if (X.passThroughHooks.has(t)) {
						let e = X.passThroughHooksRespectAsync.has(t);
						n[r] = function(t) {
							let r = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? this.lexer?.options?.hooks : void 0 : void 0) ?? n;
							if (e && r.options.async) return (async () => {
								let e = await i.call(r, t);
								return a.call(r, e);
							})();
							let o = i.call(r, t);
							return a.call(r, o);
						};
					} else n[r] = function(...e) {
						let t = this && typeof this == "object" && this.options ? this : n;
						if (t.options.async) return (async () => {
							let n = await i.apply(t, e);
							return n === !1 && (n = await a.apply(t, e)), n;
						})();
						let r = i.apply(t, e);
						return r === !1 && (r = a.apply(t, e)), r;
					};
				}
				t.hooks = n;
			} else "hooks" in t && delete t.hooks;
			if (e.walkTokens) {
				let n = this.defaults.walkTokens, r = e.walkTokens;
				t.walkTokens = function(e) {
					let t = [];
					return Z(t, r.call(this, e)), n && Z(t, n.call(this, e)), t;
				};
			} else "walkTokens" in t && delete t.walkTokens;
			this.defaults = {
				...this.defaults,
				...t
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
		return J.lex(e, t ?? this.defaults);
	}
	parser(e, t) {
		return Y.parse(e, t ?? this.defaults);
	}
	#t(e) {
		return (t, n) => {
			let r = { ...n }, i = {
				...this.defaults,
				...r
			}, a = this.#n(!!i.silent, !!i.async);
			if (this.defaults.async === !0 && r.async === !1) return a(/* @__PURE__ */ Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
			if (typeof t > "u" || t === null) return a(/* @__PURE__ */ Error("marked(): input parameter is undefined or null"));
			if (typeof t != "string") return a(/* @__PURE__ */ Error("marked(): input parameter is of type " + Object.prototype.toString.call(t) + ", string expected"));
			if (i.hooks && ((i.async || this.#e || i.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i.hooks) === X.prototype && (i.hooks = Object.assign(Object.create(X.prototype), i.hooks)), i.hooks.options = i, i.hooks.block = e), i.async) return (async () => {
				let n = i.hooks ? await i.hooks.preprocess(t) : t, r = await (i.hooks ? await i.hooks.provideLexer(e) : e ? J.lex : J.lexInline)(n, i), a = i.hooks ? await i.hooks.processAllTokens(r) : r;
				i.walkTokens && await Promise.all(this.walkTokensWithExtensions(a, i.walkTokens, i.extensions));
				let o = await (i.hooks ? await i.hooks.provideParser(e) : e ? Y.parse : Y.parseInline)(a, i);
				return i.hooks ? await i.hooks.postprocess(o) : o;
			})().catch(a);
			let o = i.hooks;
			try {
				o && (this.#e++, t = o.preprocess(t));
				let n = (i.hooks ? i.hooks.provideLexer(e) : e ? J.lex : J.lexInline)(t, i);
				i.hooks && (n = i.hooks.processAllTokens(n)), i.walkTokens && this.walkTokensWithExtensions(n, i.walkTokens, i.extensions);
				let r = (i.hooks ? i.hooks.provideParser(e) : e ? Y.parse : Y.parseInline)(n, i);
				return i.hooks && (r = i.hooks.postprocess(r)), r;
			} catch (e) {
				return a(e);
			} finally {
				o && this.#e--;
			}
		};
	}
	#n(e, t) {
		return (n) => {
			let r = n instanceof Error ? n : Error(String(n)), i = r.message + "\nPlease report this to https://github.com/markedjs/marked.";
			if (e) {
				let e = "<p>An error occurred:</p><pre>" + B(i, !0) + "</pre>";
				return t ? Promise.resolve(e) : e;
			}
			try {
				r.message = i;
			} catch {}
			if (t) return Promise.reject(r);
			throw r;
		};
	}
}();
function $(e, t) {
	return Q.parse(e, t);
}
$.options = $.setOptions = function(e) {
	return Q.setOptions(e), $.defaults = Q.defaults, c($.defaults), $;
}, $.getDefaults = l, $.defaults = i, $.use = function(...e) {
	return Q.use(...e), $.defaults = Q.defaults, c($.defaults), $;
}, $.walkTokens = function(e, t) {
	return Q.walkTokens(e, t);
}, $.parseInline = function(e, t) {
	return Q.parseInline(e, t);
}, $.Parser = Y, $.parser = Y.parse, $.Renderer = np, $.TextRenderer = rp, $.Lexer = J, $.lexer = J.lex, $.Tokenizer = W, $.Hooks = X, $.parse = $, $.options, $.setOptions, $.walkTokens, $.parseInline, Y.parse, J.lex;
export { $ as marked };
