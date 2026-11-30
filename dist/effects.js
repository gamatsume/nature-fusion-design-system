"use client";
import { n as e } from "./NatureTheme-ByFEGmok.js";
import { useEffect as t, useMemo as n, useRef as r, useState as i } from "react";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
// src/effects/pointerFollow.ts
var s = ["(prefers-reduced-motion: reduce)", "(pointer: coarse)"], c = .5, l = 200;
function u(e, { follow: t = "current", trail: n, onEnabledChange: r, onPointer: i, allowTouch: a = !1, allowReducedMotion: o = !1, demo: u = !1, still: d = !1 } = {}) {
	if (typeof window > "u" || !window.matchMedia) return () => {};
	let f = d ? [] : s.filter((e) => e.includes("reduced") ? !o : !a).map((e) => window.matchMedia(e)), p = !1, m = e.style, h = {
		x: 0,
		y: 0
	}, g = {
		x: 0,
		y: 0
	}, _ = {
		x: 0,
		y: 0
	}, v = 0, y = 0, b = !1, x = !0, S = !1, C = () => {
		m.setProperty("--nf-pointer-x", `${g.x.toFixed(1)}px`), m.setProperty("--nf-pointer-y", `${g.y.toFixed(1)}px`), n && (m.setProperty("--nf-pointer-trail-x", `${_.x.toFixed(1)}px`), m.setProperty("--nf-pointer-trail-y", `${_.y.toFixed(1)}px`)), i?.({
			x: g.x,
			y: g.y,
			active: p
		});
	}, w = (e) => {
		m.setProperty("--nf-pointer-active", e ? "1" : "0"), e !== p && (p = e, i?.({
			x: g.x,
			y: g.y,
			active: p
		}));
	}, T = (t) => {
		let n = getComputedStyle(e).getPropertyValue(`--nf-motion-${t}-duration`), r = parseFloat(n);
		return (Number.isFinite(r) && r > 0 ? r : l) / 3;
	}, E = (e) => {
		let r = y ? e - y : 16;
		y = e;
		let i = 1 - Math.exp(-r / T(t));
		if (g = {
			x: g.x + (h.x - g.x) * i,
			y: g.y + (h.y - g.y) * i
		}, n) {
			let e = 1 - Math.exp(-r / T(n));
			_ = {
				x: _.x + (g.x - _.x) * e,
				y: _.y + (g.y - _.y) * e
			};
		}
		let a = (e) => Math.abs(h.x - e.x) < c && Math.abs(h.y - e.y) < c;
		a(g) && (!n || a(_)) ? (g = { ...h }, _ = { ...h }, C(), v = 0) : (C(), v = requestAnimationFrame(E));
	}, D = () => {
		v ||= (y = 0, requestAnimationFrame(E));
	}, O = () => {
		v && cancelAnimationFrame(v), v = 0;
	}, k = (t) => {
		if (t.pointerType === "touch" && !a) return;
		let n = e.getBoundingClientRect(), r = t.clientX - n.left, i = t.clientY - n.top, o = r >= 0 && i >= 0 && r <= n.width && i <= n.height;
		w(o), o && (h = {
			x: r,
			y: i
		}, D());
	}, A = () => w(!1), j = (e) => {
		e.pointerType === "touch" && w(!1);
	}, M = 0, N = (t) => {
		let n = e.getBoundingClientRect(), r = t / 1e3;
		h = {
			x: n.width * (.5 + .34 * Math.sin(r * .31)),
			y: n.height * (.5 + .3 * Math.sin(r * .47 + 1.2))
		}, w(!0), D(), M = requestAnimationFrame(N);
	}, P = (e) => {
		e && !M && (M = requestAnimationFrame(N)), !e && M && (cancelAnimationFrame(M), M = 0, O());
	}, F = (e) => {
		if (u) return P(e);
		e !== S && (S = e, e ? (window.addEventListener("pointermove", k, { passive: !0 }), document.documentElement.addEventListener("pointerleave", A), a && window.addEventListener("pointerdown", k, { passive: !0 }), a && window.addEventListener("pointerup", j, { passive: !0 })) : (window.removeEventListener("pointerdown", k), window.removeEventListener("pointerup", j), window.removeEventListener("pointermove", k), document.documentElement.removeEventListener("pointerleave", A), O(), w(!1)));
	}, I = () => {
		let t = !f.some((e) => e.matches);
		t !== b && (b = t, e.dataset.pointerFollow = b ? "on" : "off", r?.(b)), F(b && x);
	};
	e.dataset.pointerFollow = "off";
	let L = e.getBoundingClientRect();
	if (h = g = _ = {
		x: L.width / 2,
		y: L.height / 2
	}, C(), w(!1), d) return h = g = _ = {
		x: L.width * .68,
		y: L.height * .45
	}, b = !0, e.dataset.pointerFollow = "on", r?.(!0), C(), w(!0), () => {};
	let R = typeof IntersectionObserver > "u" ? void 0 : new IntersectionObserver(([e]) => {
		x = e.isIntersecting, I();
	});
	return R?.observe(e), f.forEach((e) => e.addEventListener("change", I)), I(), () => {
		R?.disconnect(), f.forEach((e) => e.removeEventListener("change", I)), F(!1);
	};
}
function d(e, n = {}) {
	let [r, a] = i(!1), { follow: o, trail: s, allowTouch: c, allowReducedMotion: l, demo: d, still: f } = n;
	return t(() => {
		let t = e.current;
		if (t) return u(t, {
			follow: o,
			trail: s,
			allowTouch: c,
			allowReducedMotion: l,
			demo: d,
			still: f,
			onEnabledChange: a
		});
	}, [
		e,
		o,
		s,
		c,
		l,
		d,
		f
	]), r;
}
// src/effects/params.ts
var f = {
	primary: "--nf-color-primary-fill",
	secondary: "--nf-color-secondary-fill",
	tertiary: "--nf-color-tertiary-fill",
	"primary-container": "--nf-color-primary-container-fill",
	"tertiary-container": "--nf-color-tertiary-container-fill",
	"effect-blossom": "--nf-color-effect-blossom",
	"effect-ember": "--nf-color-effect-ember",
	"effect-sunlight": "--nf-color-effect-sunlight",
	surface: "--nf-color-surface-fill",
	"on-surface": "--nf-color-surface-on-fill",
	"on-surface-variant": "--nf-color-on-surface-variant",
	"inverse-primary": "--nf-color-inverse-primary",
	outline: "--nf-color-outline"
}, p = [
	"shimmer",
	"surface",
	"swell",
	"settle",
	"current"
];
function m(e) {
	return e;
}
function h(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, t.default]));
}
function g(e, t) {
	let n = h(e);
	for (let r of Object.keys(e)) {
		let e = t[r];
		e !== void 0 && (n[r] = e);
	}
	return n;
}
function _(e) {
	return e;
}
// src/effects/particleField.ts
var v = .5, y = 200;
function b(e, t) {
	let n = t, r = {
		update: () => {},
		wake: () => {},
		destroy: () => {}
	};
	if (typeof window > "u" || !window.matchMedia) return r;
	let i = document.createElement("canvas");
	i.style.cssText = "position:absolute;inset:0;width:100%;height:100%", e.appendChild(i);
	let a = i.getContext("2d");
	if (!a) return i.remove(), r;
	let o = n.still ? [] : s.filter((e) => e.includes("reduced") ? !n.allowReducedMotion : !n.allowTouch).map((e) => window.matchMedia(e)), c = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), d = -Infinity, p = () => getComputedStyle(e), m = {
		width: 0,
		height: 0,
		dt: 0,
		time: 0,
		pointer: {
			x: 0,
			y: 0,
			vx: 0,
			vy: 0,
			active: !1
		},
		color: (e) => {
			let t = c.get(e);
			return t === void 0 && (t = p().getPropertyValue(f[e]).trim() || "currentColor", c.set(e, t)), t;
		},
		mode: "light",
		still: !!n.still,
		duration: (e) => {
			let t = l.get(e);
			if (t === void 0) {
				let n = parseFloat(p().getPropertyValue(`--nf-motion-${e}-duration`));
				t = Number.isFinite(n) && n > 0 ? n : y, l.set(e, t);
			}
			return t;
		}
	}, h = [], g = {
		x: 0,
		y: 0
	}, _ = {
		x: 0,
		y: 0
	}, b = 0, x = 0, S = !1, w = !0, T = !1, E = () => {
		let t = e.getBoundingClientRect(), r = Math.min(window.devicePixelRatio || 1, n.maxDpr ?? 2);
		m.width = t.width, m.height = t.height, i.width = Math.max(1, Math.round(t.width * r)), i.height = Math.max(1, Math.round(t.height * r)), a.setTransform(r, 0, 0, r, 0, 0), !T && t.width > 0 && t.height > 0 && (T = !0, h = Array.from({ length: D() }, () => n.create(m, !0)));
	}, D = () => Math.max(0, Math.round(typeof n.count == "function" ? n.count(m) : n.count)), O = () => S && w && !document.hidden, k = (e) => {
		if (b = 0, !O()) return;
		let t = Math.min(.05, x ? (e - x) / 1e3 : 1 / 60);
		x = e, m.dt = t, m.time += t, (m.time - d > v || d < 0) && (c.clear(), l.clear(), d = m.time, m.mode = C(p().getPropertyValue("--nf-color-surface-fill")) < .4 ? "dark" : "light");
		let r = m.pointer;
		r.x = g.x, r.y = g.y, r.vx += ((r.x - _.x) / t - r.vx) * .25, r.vy += ((r.y - _.y) / t - r.vy) * .25, _ = {
			x: r.x,
			y: r.y
		};
		let i = D();
		for (h.length > i && (h.length = i); h.length < i;) h.push(n.create(m, !0));
		a.clearRect(0, 0, m.width, m.height), n.before?.(a, m);
		for (let e = 0; e < h.length; e++) n.update(h[e], m) || (h[e] = n.create(m, !1)), n.draw(a, h[e], m);
		a.globalAlpha = 1, a.globalCompositeOperation = "source-over";
		let o = n.after?.(a, m) === !0;
		n.still || (h.length > 0 || o || Math.abs(r.vx) + Math.abs(r.vy) > 1 ? b = requestAnimationFrame(k) : x = 0);
	}, A = () => {
		!b && O() && (b = requestAnimationFrame(k));
	}, j = () => {
		b && cancelAnimationFrame(b), b = 0, x = 0;
	}, M = () => {
		let e = !o.some((e) => e.matches);
		e !== S && (S = e, n.onEnabledChange?.(S), S || a.clearRect(0, 0, m.width, m.height)), O() ? A() : j();
	}, N = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(() => {
		E(), n.still && A();
	});
	N?.observe(e), E();
	let P = typeof IntersectionObserver > "u" ? void 0 : new IntersectionObserver(([e]) => {
		w = e.isIntersecting, M();
	});
	P?.observe(e), document.addEventListener("visibilitychange", M), o.forEach((e) => e.addEventListener("change", M));
	let F, I = () => {
		F?.(), m.pointer.active = !1, F = n.follow === !1 ? void 0 : u(e, {
			follow: n.follow ?? "current",
			allowTouch: n.allowTouch,
			allowReducedMotion: n.allowReducedMotion,
			demo: n.demo,
			still: n.still,
			onPointer: (e) => {
				g = {
					x: e.x,
					y: e.y
				}, m.pointer.active = e.active, A();
			}
		});
	};
	return I(), g = _ = {
		x: m.width / 2,
		y: m.height / 2
	}, M(), {
		update(e) {
			let t = "follow" in e && e.follow !== n.follow || "demo" in e && e.demo !== n.demo;
			n = {
				...n,
				...e
			}, t && I(), A();
		},
		wake: A,
		destroy() {
			j(), N?.disconnect(), P?.disconnect(), F?.(), document.removeEventListener("visibilitychange", M), o.forEach((e) => e.removeEventListener("change", M)), i.remove();
		}
	};
}
function x(e, n) {
	let [a, o] = i(!1), s = r(null), c = r(n);
	c.current = n;
	let { maxDpr: l, allowTouch: u, allowReducedMotion: d, still: f } = n;
	return t(() => {
		let t = e.current;
		if (!t) return;
		let n = b(t, {
			...c.current,
			onEnabledChange: o
		});
		return s.current = n, () => {
			n.destroy(), s.current = null;
		};
	}, [
		e,
		l,
		u,
		d,
		f
	]), t(() => {
		s.current?.update(c.current);
	}), [a, s];
}
var S;
function C(e) {
	if (S ??= document.createElement("canvas").getContext("2d"), !S) return 1;
	S.fillStyle = "#fff", S.fillStyle = e.trim() || "#fff";
	let t = String(S.fillStyle), n = /^#([0-9a-f]{6})$/i.exec(t);
	if (!n) return 1;
	let r = parseInt(n[1], 16), i = [
		r >> 16 & 255,
		r >> 8 & 255,
		r & 255
	].map((e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	});
	return .2126 * i[0] + .7152 * i[1] + .0722 * i[2];
}
var w = /* @__PURE__ */ new Map();
function T(e, t = .2) {
	let n = `${e}|${t}`, r = w.get(n);
	if (r) return r;
	r = document.createElement("canvas"), r.width = r.height = 64;
	let i = r.getContext("2d");
	i.fillStyle = e, i.fillRect(0, 0, 64, 64), i.globalCompositeOperation = "destination-in";
	let a = i.createRadialGradient(32, 32, 0, 32, 32, 32);
	return a.addColorStop(0, "#000"), a.addColorStop(t, "#000"), a.addColorStop(1, "rgb(0 0 0 / 0)"), i.fillStyle = a, i.fillRect(0, 0, 64, 64), w.size > 64 && w.clear(), w.set(n, r), r;
}
// src/effects/pointerRipple.ts
function E(e, { onRipple: t, allowTouch: n = !1, allowReducedMotion: r = !1 }) {
	if (typeof window > "u" || !window.matchMedia) return () => {};
	let i = s.filter((e) => e.includes("reduced") ? !r : !n).map((e) => window.matchMedia(e)), a = (r) => {
		if (r.pointerType === "touch" && !n || i.some((e) => e.matches)) return;
		let a = e.getBoundingClientRect(), o = r.clientX - a.left, s = r.clientY - a.top;
		o < 0 || s < 0 || o > a.width || s > a.height || t({
			x: o,
			y: s
		});
	};
	return window.addEventListener("pointerdown", a, { passive: !0 }), () => window.removeEventListener("pointerdown", a);
}
// src/effects/ambientTimer.ts
function D({ mean: e, min: t, onEvent: n }) {
	let r, i = !1, a = -Infinity, o = () => t + -Math.log(1 - Math.random()) * Math.max(0, e - t), s = (e = o()) => {
		clearTimeout(r), r = setTimeout(() => {
			i && (a = performance.now(), n(), s());
		}, e);
	};
	return {
		start() {
			i || (i = !0, s(Math.max(o(), t - (performance.now() - a))));
		},
		stop() {
			i = !1, clearTimeout(r);
		},
		set(n) {
			n.mean !== void 0 && (e = n.mean), n.min !== void 0 && (t = n.min);
		},
		fire() {
			return performance.now() - a < t ? !1 : (a = performance.now(), n(), i && s(), !0);
		}
	};
}
// src/effects/displacementField.ts
var O = (e, t, n) => {
	let r = Math.PI * 2 / n;
	return Math.sin(e * r + t * 2.1) * .55 + Math.sin(e * r * 2.73 - t * 3.7 + 1.3) * .3 + Math.sin(e * r * .41 + t * 1.1 + 4.2) * .15;
};
function k(e, t) {
	let n = t;
	if (typeof document > "u") return {
		update: () => {},
		destroy: () => {}
	};
	let r = document.createElement("canvas"), i = r.getContext("2d"), a = document.createElement("canvas"), o = a.getContext("2d"), s = 1, c = b(e, {
		count: 0,
		follow: !1,
		create: () => void 0,
		update: () => !1,
		draw: () => {},
		after: (e, t) => {
			if (!i || !o || t.width <= 0 || t.height <= 0) return !!i && !!o && !t.still;
			s = e.getTransform().a || 1;
			let c = Math.round(t.width * s), l = Math.round(t.height * s);
			for (let e of [r, a]) (e.width !== c || e.height !== l) && (e.width = c, e.height = l);
			i.setTransform(1, 0, 0, 1, 0, 0), i.clearRect(0, 0, c, l), i.setTransform(s, 0, 0, s, 0, 0), n.source(i, t);
			let u = t.still ? 1.7 : t.time * (n.speed ?? 1), d = n.amplitude ?? 6, f = n.amplitudeY ?? d * .4, p = Math.max(4, n.wavelength ?? 48), m = Math.max(4, n.wavelengthY ?? p * 1.6), h = Math.max(1, n.slice ?? 2), g = n.profile ?? (() => 1);
			o.setTransform(1, 0, 0, 1, 0, 0), o.clearRect(0, 0, c, l);
			let _ = Math.round(h * s);
			for (let e = 0; e < t.height; e += h) {
				let n = g((e + h / 2) / t.height), i = n > 0 ? O(e, u, p) * d * n : 0;
				o.drawImage(r, 0, Math.round(e * s), c, _, Math.round((i - d) * s), Math.round(e * s), c + Math.round(2 * d * s), _);
			}
			e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1;
			for (let n = 0; n < t.width; n += h) {
				let t = f > 0 ? O(n + p * .5, u * .8 + 2, m) * f : 0;
				e.drawImage(a, Math.round(n * s), 0, _, l, Math.round(n * s), Math.round((t - f) * s), _, l + Math.round(2 * f * s));
			}
			return e.restore(), !t.still;
		},
		allowTouch: n.allowTouch,
		allowReducedMotion: n.allowReducedMotion,
		still: n.still,
		onEnabledChange: n.onEnabledChange
	});
	return {
		update(e) {
			n = {
				...n,
				...e
			}, c.wake();
		},
		destroy() {
			c.destroy();
		}
	};
}
function A(e, n) {
	let [a, o] = i(!1), s = r(null), c = r(n);
	c.current = n;
	let { allowTouch: l, allowReducedMotion: u, still: d } = n;
	return t(() => {
		let t = e.current;
		if (!t) return;
		let n = k(t, {
			...c.current,
			onEnabledChange: o
		});
		return s.current = n, () => {
			n.destroy(), s.current = null;
		};
	}, [
		e,
		l,
		u,
		d
	]), t(() => {
		s.current?.update(c.current);
	}), a;
}
// src/effects/intro.ts
function j(e, t, n, r) {
	let i = n, a = () => ((i = i * 16807 % 2147483647) - 1) / 2147483646, o = "";
	for (let n = 0; n < t; n++) {
		let t = r[0] + a() * (r[1] - r[0]), n = (.35 + a() * .65).toFixed(2);
		o += `<circle cx='${(a() * e).toFixed(1)}' cy='${(a() * e).toFixed(1)}' r='${t.toFixed(2)}' fill-opacity='${n}'/>`;
	}
	return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${e}'>${o}</svg>`)}")`;
}
function M(e, n, r = "swell", i = 4) {
	t(() => {
		let t = e.current;
		if (!t || !n || s.some((e) => window.matchMedia(e).matches)) return;
		let a = 0, o = !1, c = () => {
			o || (o = !0, cancelAnimationFrame(a), delete t.dataset.intro, window.removeEventListener("pointermove", c));
		}, l = () => {
			let e = (parseFloat(getComputedStyle(t).getPropertyValue(`--nf-motion-${r}-duration`)) || 600) * i, { width: n, height: s } = t.getBoundingClientRect(), l = parseFloat(getComputedStyle(t).getPropertyValue("--nf-hero-text-end")) || 0, u = Math.max(n * .58, l + n * .08), d = n * .94;
			if (d - u < n * .1 || window.matchMedia("(max-width: 1023px)").matches) return c();
			let f = performance.now();
			t.dataset.intro = "";
			let p = (r) => {
				if (o) return;
				let i = Math.min(1, (r - f) / e), l = i < .5 ? 2 * i * i : 1 - (-2 * i + 2) ** 2 / 2, m = u + (d - u) * l, h = s * (.7 - .4 * Math.sin(l * Math.PI));
				for (let e of ["x", "trail-x"]) t.style.setProperty(`--nf-pointer-${e}`, `${(e === "x" ? m : m - n * .08).toFixed(1)}px`);
				for (let e of ["y", "trail-y"]) t.style.setProperty(`--nf-pointer-${e}`, `${h.toFixed(1)}px`);
				t.style.setProperty("--nf-pointer-active", i < 1 ? "1" : "0"), i < 1 ? a = requestAnimationFrame(p) : c();
			};
			a = requestAnimationFrame(p);
		}, u = new IntersectionObserver(([e]) => {
			e.isIntersecting && (u.disconnect(), window.addEventListener("pointermove", c, { passive: !0 }), l());
		});
		return u.observe(t), () => {
			u.disconnect(), c();
		};
	}, [
		e,
		n,
		r,
		i
	]);
}
// src/effects/Noctiluca.tsx
var N = m({
	follow: {
		type: "motion",
		default: "current",
		label: "光の追従"
	},
	trail: {
		type: "motion",
		default: "swell",
		label: "残光の追従"
	},
	strength: {
		type: "range",
		min: .2,
		max: 1,
		step: .05,
		default: 1,
		label: "濃さ"
	},
	size: {
		type: "range",
		min: .5,
		max: 1.6,
		step: .1,
		default: 1,
		label: "光の大きさ"
	},
	density: {
		type: "range",
		min: .3,
		max: 2,
		step: .1,
		default: 1,
		label: "夜光虫の量"
	}
});
function P({ follow: e = "current", trail: t = "swell", strength: i = 1, size: s = 1, density: c = 1, className: l, allowTouch: u, allowReducedMotion: f, demo: p, still: m }) {
	let h = r(null), g = d(h, {
		follow: e,
		trail: t,
		allowTouch: u,
		allowReducedMotion: f,
		demo: p,
		still: m
	});
	M(h, g && !p && !m, "swell", 4);
	let _ = n(() => ({
		"--nf-noctiluca-dots-a": j(293, Math.round(130 * c), 3, [.9, 2.4]),
		"--nf-noctiluca-dots-b": j(409, Math.round(150 * c), 11, [.7, 1.8]),
		"--nf-effect-strength": i,
		"--nf-effect-size": s
	}), [
		c,
		i,
		s
	]);
	return /* @__PURE__ */ o("div", {
		ref: h,
		className: [
			"nf-effect",
			"nf-noctiluca",
			l
		].filter(Boolean).join(" "),
		style: _,
		"data-enabled": g || void 0,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ a("div", { className: "nf-noctiluca__afterglow" }),
			/* @__PURE__ */ a("div", { className: "nf-noctiluca__glow" }),
			/* @__PURE__ */ a("div", { className: "nf-noctiluca__plankton" })
		]
	});
}
var F = _({
	name: "noctiluca",
	title: "Noctiluca",
	nameJa: "夜光虫",
	description: "ポインタがかき混ぜた水が光る。",
	component: P,
	params: N,
	presets: [
		{
			id: "nagisa",
			label: "渚",
			values: {}
		},
		{
			id: "shiosai",
			label: "潮騒",
			values: {
				follow: "swell",
				trail: "swell"
			}
		},
		{
			id: "kirameki",
			label: "きらめき",
			values: {
				follow: "shimmer",
				trail: "current"
			}
		}
	],
	contrast: (e) => [{
		role: "tertiary",
		alpha: .18 * e.strength
	}, {
		role: "primary",
		alpha: .3 * e.strength
	}],
	theme: "ocean",
	bestMode: "dark",
	primitives: ["pointerFollow"]
}), I = m({
	follow: {
		type: "motion",
		default: "swell",
		label: "光の追従"
	},
	strength: {
		type: "range",
		min: .2,
		max: 1,
		step: .05,
		default: 1,
		label: "濃さ"
	},
	size: {
		type: "range",
		min: .5,
		max: 1.6,
		step: .1,
		default: 1,
		label: "光の大きさ"
	},
	density: {
		type: "range",
		min: .3,
		max: 2,
		step: .1,
		default: 1,
		label: "木漏れ日の量"
	}
});
function L({ follow: e = "swell", strength: t = 1, size: i = 1, density: s = 1, className: c, allowTouch: l, allowReducedMotion: u, demo: f, still: p }) {
	let m = r(null), h = d(m, {
		follow: e,
		allowTouch: l,
		allowReducedMotion: u,
		demo: f,
		still: p
	});
	M(m, h && !f && !p, "swell", 5);
	let g = n(() => ({
		"--nf-komorebi-flecks": j(331, Math.round(46 * s), 7, [3, 11]),
		"--nf-komorebi-leaves": j(467, 38, 19, [10, 26]),
		"--nf-effect-strength": t,
		"--nf-effect-size": i
	}), [
		s,
		t,
		i
	]);
	return /* @__PURE__ */ o("div", {
		ref: m,
		className: [
			"nf-effect",
			"nf-komorebi",
			c
		].filter(Boolean).join(" "),
		style: g,
		"data-enabled": h || void 0,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ a("div", { className: "nf-komorebi__leaves" }),
			/* @__PURE__ */ a("div", { className: "nf-komorebi__light" }),
			/* @__PURE__ */ a("div", { className: "nf-komorebi__flecks" })
		]
	});
}
var R = _({
	name: "komorebi",
	title: "Komorebi",
	nameJa: "木漏れ日",
	description: "葉の影ごしの光がポインタを追う。dark では窯の灯り。",
	component: L,
	params: I,
	presets: [{
		id: "gogo",
		label: "午後",
		values: {}
	}, {
		id: "asa",
		label: "朝",
		values: { follow: "current" }
	}],
	contrast: (e, t) => t === "dark" ? [{
		role: "effect-ember",
		alpha: .44 * e.strength
	}] : [{
		role: "effect-sunlight",
		alpha: e.strength
	}, {
		role: "effect-ember",
		alpha: .3 * e.strength
	}],
	theme: "base",
	bestMode: "dark",
	primitives: ["pointerFollow"]
}), z = m({
	frequency: {
		type: "range",
		min: .1,
		max: 1,
		step: .05,
		default: .35,
		label: "頻度"
	},
	intensity: {
		type: "range",
		min: .2,
		max: 1,
		step: .05,
		default: .6,
		label: "明るさ"
	},
	branches: {
		type: "range",
		min: 0,
		max: 1,
		step: .05,
		default: .5,
		label: "枝分かれ"
	},
	color: {
		type: "role",
		options: [
			"primary",
			"secondary",
			"tertiary",
			"effect-ember",
			"on-surface"
		],
		default: "primary",
		label: "色"
	},
	interaction: {
		type: "boolean",
		default: !0,
		label: "ポインタの近くに落ちる"
	},
	motion: {
		type: "motion",
		default: "swell",
		label: "光の減衰"
	}
}), ee = 1400, B = .1, te = .9, ne = .9, V = 30, re = { last: -Infinity }, ie = 2600, ae = .18;
function oe(e, t, n, r, i = performance.now()) {
	let a = n ? n.x + (Math.random() - .5) * e * .2 : e * (.1 + Math.random() * .8), o = t * (.06 + Math.random() * .18), s = Array.from({ length: 5 }, () => [
		(Math.random() - .5) * e * .35,
		(Math.random() - .3) * t * .2,
		60 + Math.random() * 140
	]), c = Math.random() < .6 ? [0, 110 + Math.random() * 90] : [0], l;
	if (n) {
		let e = {
			x: n.x + (Math.random() - .5) * 90,
			y: Math.min(t, n.y + 10 + Math.random() * 50)
		};
		l = ce({
			x: a,
			y: o
		}, e, r, !0);
	} else Math.random() < .4 && (l = ce({
		x: a,
		y: o
	}, {
		x: a + (Math.random() - .5) * e * .15,
		y: t * (.35 + Math.random() * .3)
	}, r, !1));
	return {
		t0: i,
		cx: a,
		cy: o,
		lumps: s,
		pulses: c,
		bolt: l
	};
}
function se(e, t, n, r) {
	let i = [e, t], a = Math.hypot(t.x - e.x, t.y - e.y) * r;
	for (let e = 0; e < n; e++) {
		let e = [i[0]];
		for (let t = 1; t < i.length; t++) {
			let n = i[t - 1], r = i[t], o = -(r.y - n.y), s = r.x - n.x, c = Math.hypot(o, s) || 1, l = (Math.random() - .5) * a;
			e.push({
				x: (n.x + r.x) / 2 + o / c * l,
				y: (n.y + r.y) / 2 + s / c * l
			}, r);
		}
		i = e, a *= .55;
	}
	return i;
}
function ce(e, t, n, r) {
	let i = se(e, t, 6, .22), a = [], o = Math.round(n * (r ? 5 : 3));
	for (let n = 0; n < o; n++) {
		let n = i[Math.floor((.15 + Math.random() * .6) * i.length)], r = Math.hypot(t.x - e.x, t.y - e.y) * (.15 + Math.random() * .3), o = t.x - e.x, s = Math.atan2(t.y - e.y, o) + (Math.random() < .5 ? -1 : 1) * (.4 + Math.random() * .6);
		a.push(se(n, {
			x: n.x + Math.cos(s) * r,
			y: n.y + Math.sin(s) * r
		}, 4, .3));
	}
	return {
		main: i,
		branches: a,
		near: r
	};
}
function le({ className: e, allowTouch: n, allowReducedMotion: i, demo: o, still: s, ...c }) {
	let l = g(z, c), u = r(null), d = r([]), f = r(null), p = r(null), m = r(null), [h, _] = x(u, {
		count: 0,
		follow: l.interaction ? l.motion : !1,
		allowTouch: n,
		allowReducedMotion: i,
		demo: o,
		still: s,
		create: () => void 0,
		update: () => !0,
		draw: () => {},
		after: (e, t) => {
			f.current = t;
			let n = `${Math.round(t.width)}x${Math.round(t.height)}|${l.branches}`;
			if (t.still && p.current?.key !== n) {
				let e = oe(t.width, t.height, {
					x: t.width * .7,
					y: t.height * .6
				}, l.branches, 0);
				e.pulses = [0], p.current = {
					...e,
					key: n
				};
			}
			let r = t.still && p.current ? p.current.t0 + V : performance.now(), i = t.duration(l.motion) * ne, a = (e, t) => e.pulses.reduce((n, i) => {
				let a = r - e.t0 - i;
				return a < 0 ? n : Math.max(n, a < V ? a / V : Math.exp(-(a - V) / t));
			}, 0), s = t.color(l.color), c = T(s, 0), u = t.still && p.current ? [p.current] : d.current = d.current.filter((e) => r - e.t0 < e.pulses[e.pulses.length - 1] + i * 7);
			if (o) {
				let e = [...u].reverse().find((e) => e.bolt);
				e && (m.current = e), m.current && !u.includes(m.current) && u.unshift(m.current);
			}
			for (let n of u) {
				let r = a(n, i);
				if (r > .002) {
					let i = Math.max(t.width, t.height) * .5;
					e.globalAlpha = B * l.intensity * r * .5, e.drawImage(c, n.cx - i, n.cy - i, i * 2, i * 2);
					for (let [t, i, a] of n.lumps) e.globalAlpha = B * l.intensity * r * .1, e.drawImage(c, n.cx + t - a, n.cy + i - a, a * 2, a * 2);
				}
				if (n.bolt) {
					let t = o && n === m.current ? Math.max(a(n, i * 1.8), ae) : a(n, i * 1.8);
					if (t < .002) continue;
					let r = te * l.intensity * t * (n.bolt.near ? 1 : .5);
					e.strokeStyle = s, e.lineJoin = "round", e.lineCap = "round";
					let c = (t, n, r) => {
						e.globalAlpha = r, e.lineWidth = n, e.beginPath(), t.forEach((t, n) => n ? e.lineTo(t.x, t.y) : e.moveTo(t.x, t.y)), e.stroke();
					}, u = n.bolt.near ? 1 : .6;
					c(n.bolt.main, 10 * u, r * .16);
					for (let e of n.bolt.branches) c(e, .9 * u, r * .55);
					c(n.bolt.main, 2.2 * u, r);
				}
			}
			return !t.still && u.some((e) => e !== m.current || r - e.t0 < e.pulses[e.pulses.length - 1] + i * 7);
		}
	}), { frequency: v, branches: y, interaction: b } = l;
	return t(() => {
		let e = u.current;
		if (!e || !h || s) return;
		let t = (t) => {
			let n = performance.now();
			if (n - re.last < ee) return;
			re.last = n;
			let { width: r, height: i } = e.getBoundingClientRect(), a = f.current;
			d.current.push(oe(r, i, t ?? (b && a?.pointer.active ? a.pointer : void 0), y)), _.current?.wake();
		}, r, a = D({
			mean: o ? ie : 9e3 - v * 6800,
			min: ee,
			onEvent: () => {
				t(r), r = void 0;
			}
		});
		a.start(), o && a.fire();
		let c = b ? E(e, {
			allowTouch: n,
			allowReducedMotion: i,
			onRipple: (e) => {
				r = e, a.fire() || (r = void 0);
			}
		}) : void 0, l = new IntersectionObserver(([e]) => e.isIntersecting ? a.start() : a.stop());
		return l.observe(e), () => {
			a.stop(), c?.(), l.disconnect();
		};
	}, [
		h,
		s,
		o,
		v,
		y,
		b,
		n,
		i,
		_
	]), /* @__PURE__ */ a("div", {
		ref: u,
		className: [
			"nf-effect",
			"nf-inazuma",
			e
		].filter(Boolean).join(" "),
		"data-enabled": h || void 0,
		"aria-hidden": "true"
	});
}
var ue = _({
	name: "inazuma",
	title: "Inazuma",
	nameJa: "稲妻",
	description: "遠くの雲間がときどき光り、ポインタの近くに稲光が走る。",
	component: le,
	params: z,
	presets: [
		{
			id: "enrai",
			label: "遠雷",
			values: {
				frequency: .2,
				intensity: .35,
				branches: .2,
				interaction: !1
			}
		},
		{
			id: "shunrai",
			label: "春雷",
			values: {}
		},
		{
			id: "raiu",
			label: "雷雨",
			values: {
				frequency: .9,
				intensity: .65,
				branches: .9
			}
		}
	],
	contrast: (e) => [{
		role: e.color,
		alpha: B * e.intensity
	}, {
		role: e.color,
		alpha: te * e.intensity
	}],
	theme: "ocean",
	bestMode: "dark",
	primitives: [
		"particleField",
		"ambientTimer",
		"pointerFollow",
		"pointerRipple"
	]
}), de = m({
	density: {
		type: "range",
		min: .05,
		max: 1,
		step: .05,
		default: .5,
		label: "量"
	},
	size: {
		type: "range",
		min: .4,
		max: 2,
		step: .1,
		default: 1,
		label: "粒の大きさ"
	},
	speed: {
		type: "range",
		min: .2,
		max: 2.5,
		step: .1,
		default: 1,
		label: "速さ"
	},
	wind: {
		type: "range",
		min: -1,
		max: 1,
		step: .05,
		default: .15,
		label: "風"
	},
	opacity: {
		type: "range",
		min: .2,
		max: 1,
		step: .05,
		default: .6,
		label: "濃さ"
	},
	color: {
		type: "role",
		options: [
			"secondary",
			"primary",
			"tertiary",
			"on-surface-variant",
			"outline"
		],
		default: "secondary",
		label: "色（light は縁）"
	},
	interaction: {
		type: "boolean",
		default: !0,
		label: "ポインタを避ける"
	},
	motion: {
		type: "motion",
		default: "current",
		label: "ポインタの追従"
	}
}), fe = 1900, pe = 700, me = 120, he = .45;
function H({ className: e, allowTouch: t, allowReducedMotion: n, demo: i, still: o, ...s }) {
	let c = g(de, s), l = r(null), u, d, f = !1, [p] = x(l, {
		count: (e) => Math.min(pe, e.width * e.height / fe * c.density),
		follow: c.interaction ? c.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: i,
		still: o,
		create: (e, t) => {
			let n = Math.random() ** 1.6, r = (.8 + n * 2.6) * c.size;
			return {
				x: Math.random() * (e.width + 80) - 40,
				y: t ? Math.random() * e.height : -r * 3 - Math.random() * 40,
				depth: n,
				r,
				phase: Math.random() * Math.PI * 2,
				sway: 6 + Math.random() * 14,
				vx: 0,
				vy: 0
			};
		},
		before: (e, t) => {
			f = t.mode === "light", u = T(t.color(f ? "surface" : c.color), .35), d = f ? T(t.color(c.color), .1) : void 0;
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t;
			if (e.phase += n * (.6 + e.depth * .5), c.interaction && r.active) {
				let t = e.x - r.x, i = e.y - r.y, a = Math.hypot(t, i) || 1, o = me * (.6 + e.depth * .6);
				if (a < o) {
					let s = (1 - a / o) ** 2;
					e.vx += t / a * s * 900 * n + r.vx * s * 2.2 * n, e.vy += i / a * s * 500 * n + r.vy * s * 1.2 * n;
				}
			}
			let i = Math.exp(-n * 1.6);
			e.vx *= i, e.vy *= i;
			let a = (16 + e.depth * 46) * c.speed, o = c.wind * 70 * (.5 + e.depth) * c.speed;
			return e.x += (o + Math.cos(e.phase) * e.sway * .6 + e.vx) * n, e.y += (a + e.vy) * n, e.x < -40 ? e.x += t.width + 80 : e.x > t.width + 40 && (e.x -= t.width + 80), e.y < t.height + e.r * 3 && e.y > -t.height;
		},
		draw: (e, t) => {
			if (!u) return;
			let n = (.4 + t.depth * .6) * c.opacity, r = t.r * 2.4;
			if (d) {
				e.globalAlpha = n * he;
				let i = r * 1.35;
				e.drawImage(d, t.x - i, t.y - i + .5, i * 2, i * 2), e.globalAlpha = Math.min(1, n * 1.3);
			} else e.globalAlpha = n;
			e.drawImage(u, t.x - r, t.y - r, r * 2, r * 2);
		}
	});
	return /* @__PURE__ */ a("div", {
		ref: l,
		className: [
			"nf-effect",
			"nf-yuki",
			e
		].filter(Boolean).join(" "),
		"data-enabled": p || void 0,
		"aria-hidden": "true"
	});
}
var ge = _({
	name: "yuki",
	title: "Yuki",
	nameJa: "雪",
	description: "大きさと速さの違う雪。ポインタの周りで風に流れる。",
	component: H,
	params: de,
	presets: [
		{
			id: "konayuki",
			label: "粉雪",
			values: {
				density: .85,
				size: .6,
				speed: .9,
				wind: .1,
				opacity: .6
			}
		},
		{
			id: "botan-yuki",
			label: "ぼたん雪",
			values: {
				density: .3,
				size: 1.8,
				speed: .45,
				wind: .05,
				opacity: .55
			}
		},
		{
			id: "fubuki",
			label: "吹雪",
			values: {
				density: 1,
				size: .9,
				speed: 2.2,
				wind: .85,
				opacity: .6
			}
		}
	],
	contrast: (e, t) => t === "light" ? [{
		role: e.color,
		alpha: e.opacity * he
	}] : [{
		role: e.color,
		alpha: e.opacity
	}],
	gallery: {
		theme: "base",
		mode: "dark"
	},
	primitives: ["particleField", "pointerFollow"]
}), U = m({
	density: {
		type: "range",
		min: .05,
		max: 1,
		step: .05,
		default: .45,
		label: "量"
	},
	speed: {
		type: "range",
		min: .3,
		max: 2,
		step: .1,
		default: 1,
		label: "速さ"
	},
	length: {
		type: "range",
		min: .3,
		max: 2,
		step: .1,
		default: 1,
		label: "雨筋の長さ"
	},
	angle: {
		type: "range",
		min: -30,
		max: 30,
		step: 1,
		default: 8,
		label: "傾き",
		unit: "°"
	},
	opacity: {
		type: "range",
		min: .1,
		max: .8,
		step: .05,
		default: .35,
		label: "濃さ"
	},
	puddle: {
		type: "range",
		min: 0,
		max: 1,
		step: .05,
		default: .4,
		label: "水面の波紋"
	},
	color: {
		type: "role",
		options: [
			"secondary",
			"primary",
			"tertiary",
			"on-surface-variant",
			"outline"
		],
		default: "secondary",
		label: "色"
	},
	intermittent: {
		type: "boolean",
		default: !0,
		label: "降ったりやんだり"
	},
	ripple: {
		type: "boolean",
		default: !0,
		label: "押した場所に波紋"
	},
	motion: {
		type: "motion",
		default: "swell",
		label: "波紋の速さ"
	}
}), _e = 2200, ve = 500, ye = 10, be = [
	0,
	.16,
	.32
], xe = 1.6, W = (e) => e === "light" ? 1.4 : 1, Se = (e) => {
	let t = Math.sin(e * .41) * .5 + Math.sin(e * .17 + 1.3) * .35 + Math.sin(e * .07 + 4) * .15;
	return .2 + .8 * Math.min(1, Math.max(0, t * .5 + .55));
};
function G({ className: e, allowTouch: n, allowReducedMotion: i, demo: o, still: s, ...c }) {
	let l = g(U, c), u = r(null), d = r([]), f = l.angle * Math.PI / 180, p = {
		x: Math.sin(f),
		y: Math.cos(f)
	}, [m, h] = x(u, {
		count: (e) => Math.min(ve, e.width * e.height / _e * l.density),
		follow: !1,
		allowTouch: n,
		allowReducedMotion: i,
		still: s,
		create: (e, t) => {
			let n = Math.random(), r = e.height * Math.abs(p.x / p.y);
			return {
				x: Math.random() * (e.width + r) - (p.x > 0 ? r : 0),
				y: t ? Math.random() * e.height : -Math.random() * e.height * .3 - 40,
				depth: n,
				k: Math.random()
			};
		},
		before: (e, t) => {
			e.strokeStyle = t.color(l.color), e.lineCap = "round";
		},
		update: (e, t) => {
			let n = (560 + e.depth * 720) * l.speed * t.dt;
			return e.x += p.x * n, e.y += p.y * n, e.y < t.height + 60;
		},
		draw: (e, t, n) => {
			let r = l.intermittent ? Se(n.time) : 1, i = Math.min(1, (r - t.k) * 6);
			if (i <= 0) return;
			let a = (10 + t.depth * 24) * l.length;
			e.globalAlpha = Math.min(1, (.3 + t.depth * .7) * l.opacity * i * W(n.mode)), e.lineWidth = .6 + t.depth * .8, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - p.x * a, t.y - p.y * a), e.stroke();
		},
		after: (e, t) => {
			let n = performance.now(), r = t.duration(l.motion) * ye, i = d.current = d.current.filter((e) => n - e.t0 < r * 1.4);
			e.strokeStyle = t.color(l.color), e.lineWidth = 1;
			for (let a of i) for (let i of be) {
				let o = (n - a.t0) / r - i;
				if (o <= 0 || o >= 1) continue;
				let s = (6 + (1 - (1 - o) ** 3) * 90) * a.scale;
				e.globalAlpha = (1 - o) ** 2 * Math.min(1, l.opacity * xe * W(t.mode)) * (1 - i), e.beginPath(), e.ellipse(a.x, a.y, s, s * .4, 0, 0, Math.PI * 2), e.stroke();
			}
			return i.length > 0;
		}
	}), _ = l.puddle, v = l.ripple;
	return t(() => {
		let e = u.current;
		if (!e || !m || s) return;
		let t = (e, t, n) => {
			d.current.push({
				x: e,
				y: t,
				t0: performance.now(),
				scale: n
			}), h.current?.wake();
		}, r = v ? E(e, {
			allowTouch: n,
			allowReducedMotion: i,
			onRipple: ({ x: e, y: n }) => t(e, n, 1)
		}) : void 0, a = _ > 0 ? D({
			mean: (o ? 900 : 2600) / _,
			min: 280,
			onEvent: () => {
				let { width: n, height: r } = e.getBoundingClientRect();
				t(Math.random() * n, r * (.45 + Math.random() * .5), .35 + Math.random() * .35);
			}
		}) : void 0;
		a?.start();
		let c = new IntersectionObserver(([e]) => e.isIntersecting ? a?.start() : a?.stop());
		return c.observe(e), () => {
			r?.(), a?.stop(), c.disconnect();
		};
	}, [
		m,
		s,
		o,
		_,
		v,
		n,
		i,
		h
	]), /* @__PURE__ */ a("div", {
		ref: u,
		className: [
			"nf-effect",
			"nf-shigure",
			e
		].filter(Boolean).join(" "),
		"data-enabled": m || void 0,
		"aria-hidden": "true"
	});
}
var Ce = _({
	name: "shigure",
	title: "Shigure",
	nameJa: "時雨",
	description: "細い雨筋と、押した場所に広がる波紋。",
	component: G,
	params: U,
	presets: [
		{
			id: "shigure",
			label: "時雨",
			values: {}
		},
		{
			id: "kirisame",
			label: "霧雨",
			values: {
				density: 1,
				speed: .5,
				length: .4,
				angle: 4,
				opacity: .3,
				puddle: .1,
				intermittent: !1
			}
		},
		{
			id: "yudachi",
			label: "夕立",
			values: {
				density: .9,
				speed: 1.8,
				length: 1.6,
				angle: 16,
				opacity: .4,
				puddle: .9,
				intermittent: !1
			}
		}
	],
	contrast: (e, t) => [{
		role: e.color,
		alpha: Math.min(1, e.opacity * xe * W(t))
	}],
	gallery: {
		theme: "ocean",
		mode: "dark"
	},
	primitives: [
		"particleField",
		"pointerRipple",
		"ambientTimer"
	]
}), K = m({
	count: {
		type: "range",
		min: 3,
		max: 60,
		step: 1,
		default: 16,
		label: "数"
	},
	size: {
		type: "range",
		min: .5,
		max: 2,
		step: .1,
		default: 1,
		label: "光の大きさ"
	},
	speed: {
		type: "range",
		min: .2,
		max: 2,
		step: .1,
		default: .6,
		label: "漂う速さ"
	},
	blink: {
		type: "range",
		min: 1.2,
		max: 6,
		step: .1,
		default: 3.2,
		label: "明滅の周期",
		unit: "s"
	},
	sync: {
		type: "range",
		min: 0,
		max: 1,
		step: .05,
		default: .2,
		label: "明滅のそろい"
	},
	attraction: {
		type: "range",
		min: 0,
		max: 1,
		step: .05,
		default: .5,
		label: "ポインタに寄る"
	},
	opacity: {
		type: "range",
		min: .2,
		max: 1,
		step: .05,
		default: .85,
		label: "明るさ"
	},
	color: {
		type: "role",
		options: [
			"tertiary",
			"effect-sunlight",
			"effect-ember",
			"primary",
			"secondary"
		],
		default: "tertiary",
		label: "色"
	},
	motion: {
		type: "motion",
		default: "swell",
		label: "ポインタの追従"
	}
}), q = Math.PI * 2, we = .4, Te = 2.6, Ee = (e) => e === "light" ? 1.6 : 1, J = 40, De = (e) => {
	let t = (e) => e * e * (3 - 2 * e);
	return e < .18 ? t(e / .18) : e < .55 ? 1 - t((e - .18) / .37) : 0;
};
function Y({ className: e, allowTouch: t, allowReducedMotion: n, demo: i, still: o, ...s }) {
	let c = g(K, s), l = r(null), u, d, f = {
		r: 0,
		psi: 0
	}, p = [], [m] = x(l, {
		count: c.count,
		follow: c.motion,
		allowTouch: t,
		allowReducedMotion: n,
		demo: i,
		still: o,
		create: (e) => ({
			x: J + Math.random() * Math.max(1, e.width - 80),
			y: J + Math.random() * Math.max(1, e.height - 80),
			vx: 0,
			vy: 0,
			heading: Math.random() * q,
			turn: 0,
			phase: Math.random(),
			rate: .85 + Math.random() * .3,
			orbit: Math.random() * q,
			orbitR: 36 + Math.random() * 70,
			glow: 0
		}),
		before: (e, t) => {
			let n = t.color(c.color);
			u = T(n, .02), d = T(n, .45);
			let r = 0, i = 0;
			for (let e of p) r += Math.cos(e.phase * q), i += Math.sin(e.phase * q);
			let a = p.length || 1;
			f = {
				r: Math.hypot(r, i) / a,
				psi: Math.atan2(i, r)
			}, p.length = 0;
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t;
			p.push(e);
			let i = c.sync * 1.6 * f.r * Math.sin(f.psi - e.phase * q);
			e.phase = (e.phase + n * (e.rate / c.blink + i / q)) % 1, e.phase < 0 && (e.phase += 1), e.glow = t.still ? .3 + (e.rate - .85) / .3 * .7 : De(e.phase), e.turn += (Math.random() - .5) * n * 6, e.turn *= Math.exp(-n * 1.5), e.heading += e.turn * n;
			let a = 16 * c.speed, o = Math.cos(e.heading) * a, s = Math.sin(e.heading) * a * .7;
			if (c.attraction > 0 && r.active) {
				e.orbit += n * (.35 + c.speed * .3);
				let t = r.x + Math.cos(e.orbit) * e.orbitR - e.x, i = r.y + Math.sin(e.orbit) * e.orbitR * .7 - e.y, a = Math.hypot(t, i) || 1, l = Math.min(a * .9, 70 * (.5 + c.speed)) * c.attraction;
				o = o * (1 - c.attraction * .6) + t / a * l, s = s * (1 - c.attraction * .6) + i / a * l;
			}
			e.x < J && (o += (J - e.x) * .8), e.x > t.width - J && (o -= (e.x - t.width + J) * .8), e.y < J && (s += (J - e.y) * .8), e.y > t.height - J && (s -= (e.y - t.height + J) * .8);
			let l = Math.min(1, n * 1.4);
			return e.vx += (o - e.vx) * l, e.vy += (s - e.vy) * l, e.x += e.vx * n, e.y += e.vy * n, !0;
		},
		draw: (e, t, n) => {
			if (!u || !d) return;
			let r = t.glow, i = 22 * c.size * (.6 + .4 * r);
			e.globalAlpha = Math.min(1, we * r * c.opacity * Ee(n.mode)), e.drawImage(u, t.x - i, t.y - i, i * 2, i * 2);
			let a = Te * c.size;
			e.globalAlpha = (.12 + .88 * r) * c.opacity, e.drawImage(d, t.x - a, t.y - a, a * 2, a * 2);
		}
	});
	return /* @__PURE__ */ a("div", {
		ref: l,
		className: [
			"nf-effect",
			"nf-hotaru",
			e
		].filter(Boolean).join(" "),
		"data-enabled": m || void 0,
		"aria-hidden": "true"
	});
}
var Oe = _({
	name: "hotaru",
	title: "Hotaru",
	nameJa: "蛍",
	description: "ゆっくり明滅しながら漂い、ポインタに寄ってくる光。",
	component: Y,
	params: K,
	presets: [
		{
			id: "yoi",
			label: "宵の蛍",
			values: {}
		},
		{
			id: "genji",
			label: "源氏蛍",
			values: {
				count: 12,
				size: 1.15,
				speed: .4,
				blink: 4,
				sync: .85
			}
		},
		{
			id: "heike",
			label: "平家蛍",
			values: {
				count: 40,
				size: .7,
				speed: .9,
				blink: 1.6,
				sync: .1
			}
		}
	],
	contrast: (e, t) => [{
		role: e.color,
		alpha: Math.min(1, we * e.opacity * Ee(t))
	}, ...Te * e.size >= 3 ? [{
		role: e.color,
		alpha: e.opacity
	}] : []],
	theme: "ocean",
	bestMode: "dark",
	primitives: ["particleField", "pointerFollow"]
}), X = m({
	density: {
		type: "range",
		min: .05,
		max: 1,
		step: .05,
		default: .65,
		label: "量"
	},
	size: {
		type: "range",
		min: .5,
		max: 2,
		step: .1,
		default: 1,
		label: "花びらの大きさ"
	},
	speed: {
		type: "range",
		min: .2,
		max: 2,
		step: .1,
		default: .8,
		label: "速さ"
	},
	wind: {
		type: "range",
		min: -1,
		max: 1,
		step: .05,
		default: .45,
		label: "風"
	},
	flutter: {
		type: "range",
		min: 0,
		max: 1,
		step: .05,
		default: .6,
		label: "舞い"
	},
	opacity: {
		type: "range",
		min: .2,
		max: 1,
		step: .05,
		default: .55,
		label: "濃さ"
	},
	color: {
		type: "role",
		options: [
			"effect-blossom",
			"effect-sunlight",
			"tertiary",
			"primary",
			"secondary"
		],
		default: "effect-blossom",
		label: "色"
	},
	interaction: {
		type: "boolean",
		default: !0,
		label: "ポインタの風で舞う"
	},
	motion: {
		type: "motion",
		default: "current",
		label: "ポインタの追従"
	}
}), ke = 4200, Ae = 320, je = 140;
function Me(e) {
	e.beginPath(), e.moveTo(0, 0), e.bezierCurveTo(.25, -.42, .78, -.4, .94, -.12), e.lineTo(.84, 0), e.lineTo(.94, .12), e.bezierCurveTo(.78, .4, .25, .42, 0, 0), e.closePath();
}
function Z({ className: e, allowTouch: t, allowReducedMotion: n, demo: i, still: o, ...s }) {
	let c = g(X, s), l = r(null), [u] = x(l, {
		count: (e) => Math.min(Ae, e.width * e.height / ke * c.density),
		follow: c.interaction ? c.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: i,
		still: o,
		create: (e, t) => {
			let n = Math.random() ** 1.3, r = Math.min(e.width, Math.abs(c.wind) * e.height * 1.2);
			return {
				x: t ? Math.random() * e.width : Math.random() * (e.width + r) - (c.wind >= 0 ? r : 0),
				y: t ? Math.random() * e.height : -20 - Math.random() * 40,
				depth: n,
				len: (9 + n * 11) * c.size,
				angle: Math.random() * Math.PI * 2,
				spin: (Math.random() - .5) * 2.4,
				flip: Math.random() * Math.PI * 2,
				flipRate: 1.5 + Math.random() * 3,
				phase: Math.random() * Math.PI * 2,
				vx: 0,
				vy: 0
			};
		},
		before: (e, t) => {
			e.fillStyle = t.color(c.color);
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t, i = c.flutter;
			if (e.phase += n * (.8 + e.depth * .6), e.angle += e.spin * n * (.4 + i), e.flip += e.flipRate * n * (.3 + i), c.interaction && r.active) {
				let t = e.x - r.x, i = e.y - r.y, a = Math.hypot(t, i) || 1;
				if (a < je) {
					let o = (1 - a / je) ** 2;
					e.vx += (r.vx * 2.4 - i / a * 220 + t / a * 160) * o * n, e.vy += (r.vy * 2.4 + t / a * 220 + i / a * 100 - 120) * o * n, e.spin += (Math.random() - .5) * o * 6 * n;
				}
			}
			let a = Math.exp(-n * 1.2);
			e.vx *= a, e.vy *= a;
			let o = Math.abs(Math.cos(e.flip)), s = (22 + e.depth * 34) * c.speed * (.55 + .45 * (1 - o)), l = c.wind * 90 * (.5 + e.depth) * c.speed, u = Math.sin(e.phase) * 18 * i;
			return e.x += (l + u + e.vx) * n, e.y += (s + e.vy) * n, e.x < -t.width * .4 - 40 || e.x > t.width * 1.4 + 40 ? !1 : e.y < t.height + 40 && e.y > -t.height;
		},
		draw: (e, t) => {
			let n = Math.cos(t.flip);
			e.globalAlpha = (.45 + t.depth * .55) * c.opacity * (n < 0 ? .75 : 1), e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(t.len, t.len * Math.max(.15, Math.abs(n))), Me(e), e.fill(), e.restore();
		}
	});
	return /* @__PURE__ */ a("div", {
		ref: l,
		className: [
			"nf-effect",
			"nf-hanafubuki",
			e
		].filter(Boolean).join(" "),
		"data-enabled": u || void 0,
		"aria-hidden": "true"
	});
}
var Ne = _({
	name: "hanafubuki",
	title: "Hanafubuki",
	nameJa: "花吹雪",
	description: "風に舞う花びら。ポインタの風で巻き上がる。",
	component: Z,
	params: X,
	presets: [
		{
			id: "chirisome",
			label: "散り初め",
			values: {
				density: .12,
				size: 1.2,
				speed: .5,
				wind: .2,
				flutter: .5
			}
		},
		{
			id: "hanafubuki",
			label: "花吹雪",
			values: {}
		},
		{
			id: "hanaarashi",
			label: "花嵐",
			values: {
				density: .9,
				size: .9,
				speed: 1.6,
				wind: .95,
				flutter: 1
			}
		}
	],
	contrast: (e) => [{
		role: e.color,
		alpha: e.opacity
	}],
	gallery: {
		theme: "base",
		mode: "dark"
	},
	primitives: ["particleField", "pointerFollow"]
}), Q = m({
	horizon: {
		type: "range",
		min: .3,
		max: 1,
		step: .05,
		default: .75,
		label: "地平の高さ（上 0 〜 下 1）"
	},
	band: {
		type: "range",
		min: .15,
		max: .8,
		step: .05,
		default: .6,
		label: "帯の幅"
	},
	amplitude: {
		type: "range",
		min: 1,
		max: 14,
		step: 1,
		default: 5,
		label: "揺らぎ",
		unit: "px"
	},
	scale: {
		type: "range",
		min: .5,
		max: 2,
		step: .1,
		default: 1,
		label: "揺らぎの大きさ"
	},
	speed: {
		type: "range",
		min: .3,
		max: 2,
		step: .1,
		default: 1,
		label: "速さ"
	},
	opacity: {
		type: "range",
		min: .1,
		max: .6,
		step: .05,
		default: .25,
		label: "濃さ"
	},
	color: {
		type: "role",
		options: [
			"on-surface-variant",
			"outline",
			"effect-ember",
			"effect-sunlight",
			"tertiary",
			"secondary"
		],
		default: "effect-ember",
		label: "空気の色"
	},
	warmth: {
		type: "range",
		min: 0,
		max: .6,
		step: .05,
		default: 0,
		label: "暖かさ（ember を混ぜる）"
	},
	lines: {
		type: "role",
		options: [
			"outline",
			"on-surface-variant",
			"primary",
			"tertiary"
		],
		default: "outline",
		label: "地平の線の色"
	},
	mirage: {
		type: "boolean",
		default: !1,
		label: "逃げ水（地面の光る帯）"
	}
}), Pe = [[-.05, 1], [.4, .5]], Fe = [
	[-.4, .08],
	[-.12, .14],
	[.22, .2]
], Ie = .7, Le = {
	light: 1.2,
	dark: 1
}, Re = .9, ze = 1.2, Be = (e, t, n) => {
	if (!/^#[0-9a-f]{6}$/i.test(e) || !/^#[0-9a-f]{6}$/i.test(t)) return e;
	let r = (e, t) => parseInt(e.slice(1 + t * 2, 3 + t * 2), 16);
	return "#" + [
		0,
		1,
		2
	].map((i) => Math.round(r(e, i) * (1 - n) + r(t, i) * n).toString(16).padStart(2, "0")).join("");
}, Ve = (e) => e === "light" ? "surface" : "effect-sunlight", $ = (e, t) => /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")}` : e;
function He({ className: e, allowTouch: t, allowReducedMotion: n, demo: i, still: o, ...s }) {
	let c = g(Q, s), l = r(null), u = (e, t) => t.color(e), d = A(l, {
		allowTouch: t,
		allowReducedMotion: n,
		still: o,
		amplitude: c.amplitude,
		amplitudeY: c.amplitude * .6,
		wavelengthY: 180 * c.scale,
		wavelength: 44 * c.scale,
		speed: c.speed * (i ? 1.2 : 1),
		profile: (e) => {
			let t = Math.abs(e - c.horizon) / Math.max(.05, c.band);
			return Math.max(0, 1 - t * t);
		},
		source: (e, t) => {
			let n = t.height * c.horizon, r = t.height * c.band / 2, i = e.createLinearGradient(0, n - r, 0, Math.min(t.height, n + r)), a = Be(u(c.color, t), u("effect-ember", t), c.warmth), o = Math.min(1, c.opacity * Le[t.mode]);
			for (let [e, t] of [
				[0, 0],
				[.2, .12],
				[.38, .5],
				[.55, .92],
				[.65, 1],
				[.78, .6],
				[.9, .18],
				[1, 0]
			]) i.addColorStop(e, $(a, o * t));
			e.fillStyle = i, e.fillRect(0, n - r, t.width, 2 * r);
			let s = u(Ve(t.mode), t);
			for (let [i, a] of Fe) {
				let o = n + i * r, l = Math.max(2, a * r), u = e.createLinearGradient(0, o - l, 0, o + l);
				u.addColorStop(0, $(s, 0)), u.addColorStop(.5, $(s, Math.min(1, c.opacity * Ie))), u.addColorStop(1, $(s, 0)), e.fillStyle = u, e.fillRect(0, o - l, t.width, 2 * l);
			}
			e.fillStyle = u(c.lines, t);
			for (let [i, a] of Pe) {
				let o = n + i * r;
				o < 0 || o > t.height || (e.globalAlpha = Math.min(1, c.opacity * Re * a), e.fillRect(0, Math.round(o), t.width, 1));
			}
			if (c.mirage) {
				e.globalAlpha = Math.min(1, c.opacity * ze), e.fillStyle = u("effect-sunlight", t);
				let i = n + r * .18, a = Math.max(2, r * .1);
				for (let n = -40; n < t.width; n += 260) e.fillRect(n + 30, i, 180, a);
			}
			e.globalAlpha = 1;
		}
	});
	return /* @__PURE__ */ a("div", {
		ref: l,
		className: [
			"nf-effect",
			"nf-kagerou",
			e
		].filter(Boolean).join(" "),
		"data-enabled": d || void 0,
		"aria-hidden": "true"
	});
}
var Ue = _({
	name: "kagerou",
	title: "Kagerou",
	nameJa: "陽炎",
	description: "地平の上の空気が揺らぎ、線がゆがむ。逃げ水も。",
	component: He,
	params: Q,
	presets: [
		{
			id: "haru",
			label: "春の陽炎",
			values: {}
		},
		{
			id: "nigemizu",
			label: "夏の逃げ水",
			values: {
				horizon: .9,
				band: .3,
				amplitude: 8,
				speed: 1.4,
				opacity: .15,
				color: "effect-sunlight",
				warmth: 0,
				mirage: !0
			}
		},
		{
			id: "tooi-michi",
			label: "遠い道",
			values: {
				horizon: .6,
				band: .2,
				amplitude: 3,
				scale: .6,
				speed: .7,
				opacity: .25
			}
		}
	],
	contrast: (e, t) => [
		{
			role: e.color,
			alpha: Math.min(1, e.opacity * Le[t]) * (1 - e.warmth)
		},
		{
			role: "effect-ember",
			alpha: Math.min(1, e.opacity * Le[t]) * e.warmth
		},
		{
			role: Ve(t),
			alpha: Math.min(1, e.opacity * Ie)
		},
		{
			role: e.lines,
			alpha: Math.min(1, e.opacity * Re)
		},
		...e.mirage ? [{
			role: "effect-sunlight",
			alpha: Math.min(1, e.opacity * ze)
		}] : []
	],
	theme: "base",
	bestMode: "light",
	gallery: {
		theme: "base",
		mode: "light"
	},
	primitives: ["displacementField"]
}), We = {
	noctiluca: P,
	komorebi: L,
	inazuma: le,
	yuki: H,
	shigure: G,
	hotaru: Y,
	hanafubuki: Z,
	kagerou: He
}, Ge = [
	F,
	R,
	ue,
	ge,
	Ce,
	Oe,
	Ne,
	Ue
];
function Ke(e) {
	return Ge.find((t) => t.name === e);
}
function qe() {
	let { theme: t } = e();
	if (t.effect) return {
		name: t.effect,
		Component: We[t.effect]
	};
}
function Je() {
	let e = qe();
	return e ? /* @__PURE__ */ a(e.Component, {}) : null;
}
export { Z as Hanafubuki, Y as Hotaru, le as Inazuma, He as Kagerou, L as Komorebi, P as Noctiluca, s as POINTER_FOLLOW_OFF, G as Shigure, Je as ThemeEffect, H as Yuki, D as ambientTimer, _ as defineEffect, m as defineParams, k as displacementField, Ge as effectCatalog, f as effectColorRoles, We as effects, Ke as getEffectDefinition, T as glowSprite, X as hanafubukiParams, K as hotaruParams, z as inazumaParams, Q as kagerouParams, I as komorebiParams, p as motionNames, N as noctilucaParams, h as paramDefaults, b as particleField, u as pointerFollow, E as pointerRipple, U as shigureParams, O as shimmer, A as useDisplacementField, x as useParticleField, d as usePointerFollow, qe as useThemeEffect, g as withDefaults, de as yukiParams };
