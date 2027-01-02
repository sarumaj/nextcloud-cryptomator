import { n, r, t } from "./cryptomator_vaults-office-libraries-Dt7oEBZM.mjs";
import { r as e, t as i } from "./cryptomator_vaults-sandbox-CoR1pxIz.mjs";
// src/documents.js
async function a(n) {
	let t = document.createElement("div"), a = document.createElement("div");
	return await r(new Blob([n]), t, a, {
		inWrapper: !0,
		useBase64URL: !0,
		ignoreLastRenderedPageBreak: !0,
		renderHeaders: !0,
		renderFooters: !0,
		experimental: !1
	}), i(t), e(a.innerHTML + "<style>body{margin:0;background:#eee}</style>", t.innerHTML);
}
function o(r) {
	let a = t(r, {
		type: "array",
		sheetRows: 2001,
		cellHTML: !1,
		cellFormula: !1,
		dense: !0
	}), o = document.createElement("div");
	for (let r of a.SheetNames) {
		let t = document.createElement("section"), e = document.createElement("h2");
		e.textContent = r, t.append(e);
		let i = document.createElement("div");
		i.innerHTML = n.sheet_to_html(a.Sheets[r], {
			header: "",
			footer: ""
		}), t.append(i), o.append(t);
	}
	return i(o), e("<style>body{font:13px system-ui,sans-serif;margin:8px}h2{font-size:15px;margin:16px 0 6px}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:2px 6px;white-space:nowrap}</style>", o.innerHTML);
}
export { a as docxPage, o as sheetPage };
