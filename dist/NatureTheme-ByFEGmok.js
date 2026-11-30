import { o as e, t } from "./registry-Bm7agGAQ.js";
import { createContext as n, useContext as r, useLayoutEffect as i, useMemo as a } from "react";
import { jsx as o } from "react/jsx-runtime";
// src/themes/NatureTheme.tsx
var s = n({
	theme: t.base,
	mode: "system",
	resolvedMode: void 0
}), c = typeof document > "u" ? () => {} : i;
function l({ theme: n = "base", mode: r = "system", scope: i = "document", className: l, children: u }) {
	let d = t[n], f = e(d, r);
	c(() => {
		if (i !== "document") return;
		let e = document.documentElement, t = {
			theme: e.dataset.theme,
			mode: e.dataset.mode
		}, r = (t, n) => {
			n === void 0 ? delete e.dataset[t] : e.dataset[t] = n;
		};
		return r("theme", n === "base" ? void 0 : n), r("mode", f), () => {
			r("theme", t.theme), r("mode", t.mode);
		};
	}, [
		n,
		f,
		i
	]);
	let p = a(() => ({
		theme: d,
		mode: r,
		resolvedMode: f
	}), [
		d,
		r,
		f
	]);
	return /* @__PURE__ */ o(s.Provider, {
		value: p,
		children: i === "element" ? /* @__PURE__ */ o("div", {
			className: l,
			"data-theme": n,
			"data-mode": f,
			children: u
		}) : u
	});
}
function u() {
	return r(s);
}
function d() {
	return r(s).theme.components;
}
function f(e, t, n) {
	let r = d();
	return t ?? r[e] ?? n;
}
export { f as i, u as n, d as r, l as t };
