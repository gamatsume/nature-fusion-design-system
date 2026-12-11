import { s as e, t } from "./registry-Fm0bV4jR.js";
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
// src/motion/riseOnView.ts
var S = "data-nf-rise", C = "data-nf-rise-target", w = 15e3, T = 1e3, E = 200, D = 8;
function O(e) {
	let t = getComputedStyle(e), n = t.transitionProperty.split(",").map((e) => e.trim()), r = t.transitionDuration.split(",").map((e) => e.trim()), i = n.indexOf("--nf-rise");
	if (i < 0) return w;
	let a = r[i % r.length] ?? "", o = parseFloat(a);
	return Number.isFinite(o) ? a.endsWith("ms") ? o : o * 1e3 : w;
}
function k(e, t = {}) {
	if (typeof window > "u" || typeof IntersectionObserver > "u") return () => {};
	let n = t.target ?? e.querySelector("[data-nf-rise-target]") ?? e, r = t.threshold ?? .6, i = window.matchMedia("(prefers-reduced-motion: reduce)"), a = null, o = !1, s = 0, c = 0, l = 0, u = () => !i.matches && !h() && !e.closest("[data-motion=\"paused\"]"), d = (t) => {
		a = t, t ? e.setAttribute(S, t) : e.removeAttribute(S);
	}, f = () => {
		window.clearTimeout(s), d(null);
	}, p = () => {
		window.clearTimeout(s), d("deep");
	}, m = () => {
		a === "rising" && (window.clearTimeout(s), d("surface"), t.onSettle?.());
	}, g = () => {
		if (a !== "rising") return;
		let t = parseFloat(getComputedStyle(e).getPropertyValue("--nf-rise")), n = performance.now() - c, r = l * D + T;
		if (Number.isFinite(t) && t < .999 && n < r) {
			let e = t > 0 ? n * (1 - t) / t : l;
			s = window.setTimeout(g, Math.min(Math.max(e, E), r - n));
		} else m();
	}, _ = () => {
		window.clearTimeout(s), d("deep"), e.offsetHeight, d("rising"), c = performance.now(), l = O(e), s = window.setTimeout(g, l + T);
	}, v = (t) => {
		t.target === e && t.propertyName === "--nf-rise" && m();
	}, b = new IntersectionObserver(([e]) => {
		if (o = e.isIntersecting, !u()) return f();
		o || p();
	}), x = new IntersectionObserver(([e]) => {
		if (!u()) return f();
		e.intersectionRatio >= r && a === "deep" && _();
	}, { threshold: [r] }), C = () => {
		u() ? o || p() : f();
	};
	u() ? p() : f(), e.addEventListener("transitionend", v), b.observe(e), x.observe(n), i.addEventListener("change", C);
	let w = y(C);
	return () => {
		window.clearTimeout(s), e.removeEventListener("transitionend", v), b.disconnect(), x.disconnect(), i.removeEventListener("change", C), w(), e.removeAttribute(S);
	};
}
export { m as a, b as c, u as d, d as f, p as i, y as l, C as n, h as o, f as p, k as r, x as s, S as t, l as u };
