import { o as e, t } from "./registry-BcfRYRpz.js";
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
// src/components/MotionPreference/motionPause.ts
var p = "data-motion", m = "paused";
function h() {
	return typeof document < "u" && document.documentElement.getAttribute("data-motion") === "paused";
}
var g = /* @__PURE__ */ new Set(), _, v = !1;
function y(e) {
	return typeof document > "u" || typeof MutationObserver > "u" ? () => {} : (g.add(e), _ || (v = h(), _ = new MutationObserver(() => {
		let e = h();
		e !== v && (v = e, g.forEach((e) => e()));
	}), _.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [p]
	})), () => {
		g.delete(e), g.size || (_?.disconnect(), _ = void 0);
	});
}
function b(e, t = "nf-motion") {
	if (typeof document > "u") return;
	let n = document.documentElement;
	if (e ? n.setAttribute(p, m) : n.removeAttribute(p), t !== null) try {
		e ? localStorage.setItem(t, m) : localStorage.removeItem(t);
	} catch {}
}
function x() {
	let e = /* @__PURE__ */ new Map();
	return {
		get matches() {
			return h();
		},
		addEventListener(t, n) {
			e.has(n) || e.set(n, y(n));
		},
		removeEventListener(t, n) {
			e.get(n)?.(), e.delete(n);
		}
	};
}
export { b as a, u as c, x as i, d as l, m as n, y as o, h as r, l as s, p as t, f as u };
