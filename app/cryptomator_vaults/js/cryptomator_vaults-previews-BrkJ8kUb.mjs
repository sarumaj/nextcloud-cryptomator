import { i } from "./cryptomator_vaults-rolldown-runtime-BIlKYjNY.mjs";
import { n, r, t } from "./cryptomator_vaults-sandbox-CoR1pxIz.mjs";
// src/previews.js
var e = "<style>body{font:14px/1.5 system-ui,sans-serif;margin:12px 16px;color:#222;background:#fff}pre,code{background:#f4f4f4;border-radius:4px}pre{padding:8px;overflow:auto}code{padding:1px 3px}table{border-collapse:collapse}td,th{border:1px solid #ddd;padding:3px 8px;text-align:start}img{max-width:100%}blockquote{border-left:3px solid #ccc;margin-left:0;padding-left:12px;color:#555}</style>";
async function a(i) {
	let { marked: n } = await import("./cryptomator_vaults-marked.esm-DMJFHLsj.mjs"), a = document.createElement("div");
	return a.innerHTML = await n.parse(new TextDecoder("utf-8").decode(i), {
		async: !0,
		gfm: !0
	}), t(a), r(e, a.innerHTML);
}
async function o(t) {
	let { default: a } = await import("./cryptomator_vaults-zip-DavJCZBF.mjs").then((n) => /* @__PURE__ */ i(n.t())), o = await a.loadAsync(t), s = [], c = 0, l = 0;
	return o.forEach((i, r) => {
		let t = r.dir ? "" : r._data?.uncompressedSize ?? "";
		r.dir || (c++, l += Number(t) || 0), s.push("<tr><td>" + n(i) + "</td><td>" + n(t) + "</td><td>" + n(r.date ? r.date.toISOString().slice(0, 16).replace("T", " ") : "") + "</td></tr>");
	}), r(e, "<p>" + c + (c === 1 ? " file, " : " files, ") + l + (l === 1 ? " byte" : " bytes") + " unpacked</p><table><thead><tr><th>Name</th><th>Bytes</th><th>Modified</th></tr></thead><tbody>" + s.join("") + "</tbody></table>");
}
async function s(i) {
	let { default: n } = await import("./cryptomator_vaults-libheif-bundle-BHk1aDrN.mjs"), r = new (await (n())).HeifDecoder().decode(i);
	if (!r.length) throw Error("no image in the file");
	let t = r[0], e = t.get_width(), a = t.get_height(), o = document.createElement("canvas");
	o.width = e, o.height = a;
	let s = o.getContext("2d"), c = s.createImageData(e, a);
	await new Promise((i, n) => t.display(c, (r) => r ? i() : n(/* @__PURE__ */ Error("the picture does not decode")))), s.putImageData(c, 0, 0);
	for (let i of r) i.free?.();
	let l = await new Promise((i) => o.toBlob(i, "image/png"));
	return new Uint8Array(await l.arrayBuffer());
}
export { s as heicToPng, a as markdownPage, o as zipPage };
