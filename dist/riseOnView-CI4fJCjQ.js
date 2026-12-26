import { s as e, t } from "./registry-BeJTQhTZ.js";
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
var p = "data-motion", m = "paused", h = "data-motion-unsaved";
function g() {
	return typeof document < "u" && document.documentElement.getAttribute("data-motion") === "paused";
}
var _ = /* @__PURE__ */ new Set(), v, y = !1;
function b(e) {
	return typeof document > "u" || typeof MutationObserver > "u" ? () => {} : (_.add(e), v || (y = g(), v = new MutationObserver(() => {
		let e = g();
		e !== y && (y = e, _.forEach((e) => e()));
	}), v.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [p]
	})), () => {
		_.delete(e), _.size || (v?.disconnect(), v = void 0);
	});
}
function x(e, t = "nf-motion") {
	if (typeof document > "u") return;
	let n = document.documentElement;
	if (e ? n.setAttribute(p, m) : n.removeAttribute(p), n.removeAttribute(h), t !== null) try {
		e ? localStorage.setItem(t, m) : localStorage.removeItem(t);
	} catch {
		n.setAttribute(h, "");
	}
}
function S() {
	let e = /* @__PURE__ */ new Map();
	return {
		get matches() {
			return g();
		},
		addEventListener(t, n) {
			e.has(n) || e.set(n, b(n));
		},
		removeEventListener(t, n) {
			e.get(n)?.(), e.delete(n);
		}
	};
}
// src/motion/riseOnView.ts
var C = "data-nf-rise", w = "data-nf-rise-target", T = 15e3, E = 1e3, D = 200, O = 8;
function k(e) {
	let t = getComputedStyle(e), n = t.transitionProperty.split(",").map((e) => e.trim()), r = t.transitionDuration.split(",").map((e) => e.trim()), i = n.indexOf("--nf-rise");
	if (i < 0) return T;
	let a = r[i % r.length] ?? "", o = parseFloat(a);
	return Number.isFinite(o) ? a.endsWith("ms") ? o : o * 1e3 : T;
}
function A(e, t = {}) {
	if (typeof window > "u" || typeof IntersectionObserver > "u") return () => {};
	let n = t.target ?? e.querySelector("[data-nf-rise-target]") ?? e, r = t.threshold ?? .6, i = window.matchMedia("(prefers-reduced-motion: reduce)"), a = null, o = !1, s = 0, c = 0, l = 0, u = () => !i.matches && !g() && !e.closest("[data-motion=\"paused\"]"), d = (t) => {
		a = t, t ? e.setAttribute(C, t) : e.removeAttribute(C);
	}, f = () => {
		window.clearTimeout(s), d(null);
	}, p = () => {
		window.clearTimeout(s), d("deep");
	}, m = () => {
		a === "rising" && (window.clearTimeout(s), d("surface"), t.onSettle?.());
	}, h = () => {
		if (a !== "rising") return;
		let t = parseFloat(getComputedStyle(e).getPropertyValue("--nf-rise")), n = performance.now() - c, r = l * O + E;
		if (Number.isFinite(t) && t < .999 && n < r) {
			let e = t > 0 ? n * (1 - t) / t : l;
			s = window.setTimeout(h, Math.min(Math.max(e, D), r - n));
		} else m();
	}, _ = () => {
		window.clearTimeout(s), d("deep"), e.offsetHeight, d("rising"), c = performance.now(), l = k(e), s = window.setTimeout(h, l + E);
	}, v = (t) => {
		t.target === e && t.propertyName === "--nf-rise" && m();
	}, y = new IntersectionObserver(([e]) => {
		if (o = e.isIntersecting, !u()) return f();
		o || p();
	}), x = new IntersectionObserver(([e]) => {
		if (!u()) return f();
		e.intersectionRatio >= r && a === "deep" && _();
	}, { threshold: [r] }), S = () => {
		u() ? o || p() : f();
	};
	u() ? p() : f(), e.addEventListener("transitionend", v), y.observe(e), x.observe(n), i.addEventListener("change", S);
	let w = b(S);
	return () => {
		window.clearTimeout(s), e.removeEventListener("transitionend", v), y.disconnect(), x.disconnect(), i.removeEventListener("change", S), w(), e.removeAttribute(C);
	};
}
export { m as a, S as c, l as d, u as f, p as i, x as l, f as m, w as n, h as o, d as p, A as r, g as s, C as t, b as u };
