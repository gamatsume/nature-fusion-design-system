"use client";
import { c as e, i as t, o as n, r } from "./motionPause-B2xBRhsR.js";
import { useEffect as i, useMemo as a, useRef as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
// src/effects/pointerFollow.ts
var u = ["(prefers-reduced-motion: reduce)", "(pointer: coarse)"];
function d({ allowReducedMotion: e = !1, allowTouch: n = !1 } = {}) {
	return [...u.filter((t) => t.includes("reduced") ? !e : !n).map((e) => window.matchMedia(e)), t()];
}
var f = .5, p = 200;
function m(e, { follow: t = "current", trail: n, onEnabledChange: r, onPointer: i, allowTouch: a = !1, allowReducedMotion: o = !1, demo: s = !1, still: c = !1 } = {}) {
	if (typeof window > "u" || !window.matchMedia) return () => {};
	let l = c ? [] : d({
		allowReducedMotion: o,
		allowTouch: a
	}), u = !1, m = e.style, h = {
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
			active: u
		});
	}, w = (e) => {
		m.setProperty("--nf-pointer-active", e ? "1" : "0"), e !== u && (u = e, i?.({
			x: g.x,
			y: g.y,
			active: u
		}));
	}, ee = (t) => {
		let n = getComputedStyle(e).getPropertyValue(`--nf-motion-${t}-duration`), r = parseFloat(n);
		return (Number.isFinite(r) && r > 0 ? r : p) / 3;
	}, T = (e) => {
		let r = y ? e - y : 16;
		y = e;
		let i = 1 - Math.exp(-r / ee(t));
		if (g = {
			x: g.x + (h.x - g.x) * i,
			y: g.y + (h.y - g.y) * i
		}, n) {
			let e = 1 - Math.exp(-r / ee(n));
			_ = {
				x: _.x + (g.x - _.x) * e,
				y: _.y + (g.y - _.y) * e
			};
		}
		let a = (e) => Math.abs(h.x - e.x) < f && Math.abs(h.y - e.y) < f;
		a(g) && (!n || a(_)) ? (g = { ...h }, _ = { ...h }, C(), v = 0) : (C(), v = requestAnimationFrame(T));
	}, E = () => {
		v ||= (y = 0, requestAnimationFrame(T));
	}, D = () => {
		v && cancelAnimationFrame(v), v = 0;
	}, O = (t) => {
		if (t.pointerType === "touch" && !a) return;
		let n = e.getBoundingClientRect(), r = t.clientX - n.left, i = t.clientY - n.top, o = r >= 0 && i >= 0 && r <= n.width && i <= n.height;
		w(o), o && (h = {
			x: r,
			y: i
		}, E());
	}, k = () => w(!1), A = (e) => {
		e.pointerType === "touch" && w(!1);
	}, j = 0, M = (t) => {
		let n = e.getBoundingClientRect(), r = t / 1e3;
		h = {
			x: n.width * (.5 + .34 * Math.sin(r * .31)),
			y: n.height * (.5 + .3 * Math.sin(r * .47 + 1.2))
		}, w(!0), E(), j = requestAnimationFrame(M);
	}, N = (e) => {
		e && !j && (j = requestAnimationFrame(M)), !e && j && (cancelAnimationFrame(j), j = 0, D());
	}, P = (e) => {
		if (s) return N(e);
		e !== S && (S = e, e ? (window.addEventListener("pointermove", O, { passive: !0 }), document.documentElement.addEventListener("pointerleave", k), a && window.addEventListener("pointerdown", O, { passive: !0 }), a && window.addEventListener("pointerup", A, { passive: !0 })) : (window.removeEventListener("pointerdown", O), window.removeEventListener("pointerup", A), window.removeEventListener("pointermove", O), document.documentElement.removeEventListener("pointerleave", k), D(), w(!1)));
	}, F = () => {
		let t = !l.some((e) => e.matches);
		t !== b && (b = t, e.dataset.pointerFollow = b ? "on" : "off", r?.(b)), P(b && x);
	};
	e.dataset.pointerFollow = "off";
	let I = e.getBoundingClientRect();
	if (h = g = _ = {
		x: I.width / 2,
		y: I.height / 2
	}, C(), w(!1), c) return h = g = _ = {
		x: I.width * .68,
		y: I.height * .45
	}, b = !0, e.dataset.pointerFollow = "on", r?.(!0), C(), w(!0), () => {};
	let L = typeof IntersectionObserver > "u" ? void 0 : new IntersectionObserver(([e]) => {
		x = e.isIntersecting, F();
	});
	return L?.observe(e), l.forEach((e) => e.addEventListener("change", F)), F(), () => {
		L?.disconnect(), l.forEach((e) => e.removeEventListener("change", F)), P(!1);
	};
}
function h(e, t = {}) {
	let [n, r] = s(!1), { follow: a, trail: o, allowTouch: c, allowReducedMotion: l, demo: u, still: d } = t;
	return i(() => {
		let t = e.current;
		if (t) return m(t, {
			follow: a,
			trail: o,
			allowTouch: c,
			allowReducedMotion: l,
			demo: u,
			still: d,
			onEnabledChange: r
		});
	}, [
		e,
		a,
		o,
		c,
		l,
		u,
		d
	]), n;
}
// src/effects/params.ts
var g = {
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
}, _ = {
	angle: 0,
	intensity: 1
};
function v(e) {
	if (typeof getComputedStyle > "u") return _;
	let t = getComputedStyle(e), n = t.getPropertyValue("--nf-light-angle").trim(), r = parseFloat(n), i = Number.isFinite(r) ? n.endsWith("rad") ? r : r * Math.PI / 180 : _.angle, a = parseFloat(t.getPropertyValue("--nf-light-intensity"));
	return {
		angle: i,
		intensity: Number.isFinite(a) ? Math.min(1, Math.max(0, a)) : _.intensity
	};
}
var y = (e) => .7 + .3 * e.intensity, b = [
	"shimmer",
	"surface",
	"swell",
	"settle",
	"current"
];
function x(e) {
	return e;
}
function S(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, t.default]));
}
function C(e, t) {
	let n = S(e);
	for (let r of Object.keys(e)) {
		let e = t[r];
		e !== void 0 && (n[r] = e);
	}
	return n;
}
function w(e) {
	return e;
}
// src/effects/particleField.ts
var ee = .5, T = 200;
function E(e, t) {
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
	let o = n.still ? [] : d(n), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = -Infinity, u = () => getComputedStyle(e), f = {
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
			let t = s.get(e);
			return t === void 0 && (t = u().getPropertyValue(g[e]).trim() || "currentColor", s.set(e, t)), t;
		},
		mode: "light",
		light: v(e),
		still: !!n.still,
		duration: (e) => {
			let t = c.get(e);
			if (t === void 0) {
				let n = parseFloat(u().getPropertyValue(`--nf-motion-${e}-duration`));
				t = Number.isFinite(n) && n > 0 ? n : T, c.set(e, t);
			}
			return t;
		}
	}, p = [], h = {
		x: 0,
		y: 0
	}, _ = {
		x: 0,
		y: 0
	}, y = 0, b = 0, x = !1, S = !0, C = !1, w = () => {
		let t = e.getBoundingClientRect(), r = Math.min(window.devicePixelRatio || 1, n.maxDpr ?? 2);
		f.width = t.width, f.height = t.height, i.width = Math.max(1, Math.round(t.width * r)), i.height = Math.max(1, Math.round(t.height * r)), a.setTransform(r, 0, 0, r, 0, 0), !C && t.width > 0 && t.height > 0 && (C = !0, p = Array.from({ length: E() }, () => n.create(f, !0)));
	}, E = () => Math.max(0, Math.round(typeof n.count == "function" ? n.count(f) : n.count)), D = () => x && S && !document.hidden, O = (t) => {
		if (y = 0, !D()) return;
		let r = Math.min(.05, b ? (t - b) / 1e3 : 1 / 60);
		b = t, f.dt = r, f.time += r, (f.time - l > ee || l < 0) && (s.clear(), c.clear(), l = f.time, f.mode = k(u().getPropertyValue("--nf-color-surface-fill")) < .4 ? "dark" : "light", f.light = v(e));
		let i = f.pointer;
		i.x = h.x, i.y = h.y, i.vx += ((i.x - _.x) / r - i.vx) * .25, i.vy += ((i.y - _.y) / r - i.vy) * .25, _ = {
			x: i.x,
			y: i.y
		};
		let o = E();
		for (p.length > o && (p.length = o); p.length < o;) p.push(n.create(f, !0));
		a.clearRect(0, 0, f.width, f.height), n.before?.(a, f);
		for (let e = 0; e < p.length; e++) n.update(p[e], f) || (p[e] = n.create(f, !1)), n.draw(a, p[e], f);
		a.globalAlpha = 1, a.globalCompositeOperation = "source-over";
		let d = n.after?.(a, f) === !0;
		n.still || (p.length > 0 || d || Math.abs(i.vx) + Math.abs(i.vy) > 1 ? y = requestAnimationFrame(O) : b = 0);
	}, A = () => {
		!y && D() && (y = requestAnimationFrame(O));
	}, j = () => {
		y && cancelAnimationFrame(y), y = 0, b = 0;
	}, M = () => {
		let e = !o.some((e) => e.matches);
		e !== x && (x = e, n.onEnabledChange?.(x), x || a.clearRect(0, 0, f.width, f.height)), D() ? A() : j();
	}, N = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(() => {
		w(), n.still && A();
	});
	N?.observe(e), w();
	let P = typeof IntersectionObserver > "u" ? void 0 : new IntersectionObserver(([e]) => {
		S = e.isIntersecting, M();
	});
	P?.observe(e), document.addEventListener("visibilitychange", M), o.forEach((e) => e.addEventListener("change", M));
	let F, I = () => {
		F?.(), f.pointer.active = !1, F = n.follow === !1 ? void 0 : m(e, {
			follow: n.follow ?? "current",
			allowTouch: n.allowTouch,
			allowReducedMotion: n.allowReducedMotion,
			demo: n.demo,
			still: n.still,
			onPointer: (e) => {
				h = {
					x: e.x,
					y: e.y
				}, f.pointer.active = e.active, A();
			}
		});
	};
	return I(), h = _ = {
		x: f.width / 2,
		y: f.height / 2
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
function D(e, t) {
	let [n, r] = s(!1), a = o(null), c = o(t);
	c.current = t;
	let { maxDpr: l, allowTouch: u, allowReducedMotion: d, still: f } = t;
	return i(() => {
		let t = e.current;
		if (!t) return;
		let n = E(t, {
			...c.current,
			onEnabledChange: r
		});
		return a.current = n, () => {
			n.destroy(), a.current = null;
		};
	}, [
		e,
		l,
		u,
		d,
		f
	]), i(() => {
		a.current?.update(c.current);
	}), [n, a];
}
var O;
function k(e) {
	if (O ??= document.createElement("canvas").getContext("2d"), !O) return 1;
	O.fillStyle = "#fff", O.fillStyle = e.trim() || "#fff";
	let t = String(O.fillStyle), n = /^#([0-9a-f]{6})$/i.exec(t);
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
var A = /* @__PURE__ */ new Map();
function j(e, t = .2) {
	let n = `${e}|${t}`, r = A.get(n);
	if (r) return r;
	r = document.createElement("canvas"), r.width = r.height = 64;
	let i = r.getContext("2d");
	i.fillStyle = e, i.fillRect(0, 0, 64, 64), i.globalCompositeOperation = "destination-in";
	let a = i.createRadialGradient(32, 32, 0, 32, 32, 32);
	return a.addColorStop(0, "#000"), a.addColorStop(t, "#000"), a.addColorStop(1, "rgb(0 0 0 / 0)"), i.fillStyle = a, i.fillRect(0, 0, 64, 64), A.size > 64 && A.clear(), A.set(n, r), r;
}
// src/effects/pointerRipple.ts
function M(e, { onRipple: t, allowTouch: n = !1, allowReducedMotion: r = !1 }) {
	if (typeof window > "u" || !window.matchMedia) return () => {};
	let i = d({
		allowReducedMotion: r,
		allowTouch: n
	}), a = (r) => {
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
function N({ mean: e, min: t, onEvent: n }) {
	let i, a = !1, o = -Infinity, s = () => t + -Math.log(1 - Math.random()) * Math.max(0, e - t), c = (e = s()) => {
		clearTimeout(i), i = setTimeout(() => {
			if (a) {
				if (r()) return c();
				o = performance.now(), n(), c();
			}
		}, e);
	};
	return {
		start() {
			a || (a = !0, c(Math.max(s(), t - (performance.now() - o))));
		},
		stop() {
			a = !1, clearTimeout(i);
		},
		set(n) {
			n.mean !== void 0 && (e = n.mean), n.min !== void 0 && (t = n.min);
		},
		fire() {
			return r() || performance.now() - o < t ? !1 : (o = performance.now(), n(), a && c(), !0);
		}
	};
}
// src/effects/displacementField.ts
var P = (e, t, n) => {
	let r = Math.PI * 2 / n;
	return Math.sin(e * r + t * 2.1) * .55 + Math.sin(e * r * 2.73 - t * 3.7 + 1.3) * .3 + Math.sin(e * r * .41 + t * 1.1 + 4.2) * .15;
};
function F(e, t) {
	let n = t;
	if (typeof document > "u") return {
		update: () => {},
		destroy: () => {}
	};
	let r = document.createElement("canvas"), i = r.getContext("2d"), a = document.createElement("canvas"), o = a.getContext("2d"), s = 1, c = E(e, {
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
				let n = g((e + h / 2) / t.height), i = n > 0 ? P(e, u, p) * d * n : 0;
				o.drawImage(r, 0, Math.round(e * s), c, _, Math.round((i - d) * s), Math.round(e * s), c + Math.round(2 * d * s), _);
			}
			e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1;
			for (let n = 0; n < t.width; n += h) {
				let t = f > 0 ? P(n + p * .5, u * .8 + 2, m) * f : 0;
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
function I(e, t) {
	let [n, r] = s(!1), a = o(null), c = o(t);
	c.current = t;
	let { allowTouch: l, allowReducedMotion: u, still: d } = t;
	return i(() => {
		let t = e.current;
		if (!t) return;
		let n = F(t, {
			...c.current,
			onEnabledChange: r
		});
		return a.current = n, () => {
			n.destroy(), a.current = null;
		};
	}, [
		e,
		l,
		u,
		d
	]), i(() => {
		a.current?.update(c.current);
	}), n;
}
// src/effects/intro.ts
function L(e, t, n, r) {
	let i = n, a = () => ((i = i * 16807 % 2147483647) - 1) / 2147483646, o = (t, n) => [
		0,
		...t - n < 0 ? [e] : [],
		...t + n > e ? [-e] : []
	], s = "";
	for (let n = 0; n < t; n++) {
		let t = r[0] + a() * (r[1] - r[0]), n = (.35 + a() * .65).toFixed(2), i = a() * e, c = a() * e;
		for (let e of o(i, t)) for (let r of o(c, t)) s += `<circle cx='${(i + e).toFixed(1)}' cy='${(c + r).toFixed(1)}' r='${t.toFixed(2)}' fill-opacity='${n}'/>`;
	}
	return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${e}'>${s}</svg>`)}")`;
}
function te(e, t, n = "swell", a = 4) {
	i(() => {
		let i = e.current;
		if (!i || !t || r() || u.some((e) => window.matchMedia(e).matches)) return;
		let o = 0, s = !1, c = () => {
			s || (s = !0, cancelAnimationFrame(o), delete i.dataset.intro, window.removeEventListener("pointermove", c));
		}, l = () => {
			let e = (parseFloat(getComputedStyle(i).getPropertyValue(`--nf-motion-${n}-duration`)) || 600) * a, { width: t, height: r } = i.getBoundingClientRect(), l = parseFloat(getComputedStyle(i).getPropertyValue("--nf-hero-text-end")) || 0, u = Math.max(t * .58, l + t * .08), d = t * .94;
			if (d - u < t * .1 || window.matchMedia("(max-width: 1023px)").matches) return c();
			let f = performance.now();
			i.dataset.intro = "";
			let p = (n) => {
				if (s) return;
				let a = Math.min(1, (n - f) / e), l = a < .5 ? 2 * a * a : 1 - (-2 * a + 2) ** 2 / 2, m = u + (d - u) * l, h = r * (.7 - .4 * Math.sin(l * Math.PI));
				for (let e of ["x", "trail-x"]) i.style.setProperty(`--nf-pointer-${e}`, `${(e === "x" ? m : m - t * .08).toFixed(1)}px`);
				for (let e of ["y", "trail-y"]) i.style.setProperty(`--nf-pointer-${e}`, `${h.toFixed(1)}px`);
				i.style.setProperty("--nf-pointer-active", a < 1 ? "1" : "0"), a < 1 ? o = requestAnimationFrame(p) : c();
			};
			o = requestAnimationFrame(p);
		}, d = new IntersectionObserver(([e]) => {
			e.isIntersecting && (d.disconnect(), window.addEventListener("pointermove", c, { passive: !0 }), l());
		});
		return d.observe(i), () => {
			d.disconnect(), c();
		};
	}, [
		e,
		t,
		n,
		a
	]);
}
// src/effects/Noctiluca.tsx
var ne = x({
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
function R({ follow: e = "current", trail: t = "swell", strength: n = 1, size: r = 1, density: i = 1, className: s, allowTouch: u, allowReducedMotion: d, demo: f, still: p }) {
	let m = o(null), g = h(m, {
		follow: e,
		trail: t,
		allowTouch: u,
		allowReducedMotion: d,
		demo: f,
		still: p
	});
	te(m, g && !f && !p, "swell", 4);
	let _ = a(() => ({
		"--nf-noctiluca-dots-a": L(293, Math.round(130 * i), 3, [.9, 2.4]),
		"--nf-noctiluca-dots-b": L(409, Math.round(150 * i), 11, [.7, 1.8]),
		"--nf-effect-strength": n,
		"--nf-effect-size": r
	}), [
		i,
		n,
		r
	]);
	return /* @__PURE__ */ l("div", {
		ref: m,
		className: [
			"nf-effect",
			"nf-noctiluca",
			s
		].filter(Boolean).join(" "),
		style: _,
		"data-enabled": g || void 0,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ c("div", { className: "nf-noctiluca__afterglow" }),
			/* @__PURE__ */ c("div", { className: "nf-noctiluca__glow" }),
			/* @__PURE__ */ c("div", { className: "nf-noctiluca__plankton" })
		]
	});
}
var re = w({
	name: "noctiluca",
	title: "Noctiluca",
	nameJa: "夜光虫",
	description: "ポインタがかき混ぜた水が光る。",
	component: R,
	params: ne,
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
}), ie = x({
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
function z({ follow: e = "swell", strength: t = 1, size: n = 1, density: r = 1, className: i, allowTouch: s, allowReducedMotion: u, demo: d, still: f }) {
	let p = o(null), m = h(p, {
		follow: e,
		allowTouch: s,
		allowReducedMotion: u,
		demo: d,
		still: f
	});
	te(p, m && !d && !f, "swell", 5);
	let g = a(() => ({
		"--nf-komorebi-flecks": L(331, Math.round(46 * r), 7, [3, 11]),
		"--nf-komorebi-leaves": L(467, 38, 19, [10, 26]),
		"--nf-effect-strength": t,
		"--nf-effect-size": n
	}), [
		r,
		t,
		n
	]);
	return /* @__PURE__ */ l("div", {
		ref: p,
		className: [
			"nf-effect",
			"nf-komorebi",
			i
		].filter(Boolean).join(" "),
		style: g,
		"data-enabled": m || void 0,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ c("div", { className: "nf-komorebi__leaves" }),
			/* @__PURE__ */ c("div", { className: "nf-komorebi__light" }),
			/* @__PURE__ */ c("div", { className: "nf-komorebi__flecks" })
		]
	});
}
var ae = w({
	name: "komorebi",
	title: "Komorebi",
	nameJa: "木漏れ日",
	description: "葉の影ごしの光がポインタを追う。dark では窯の灯り。",
	component: z,
	params: ie,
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
}), B = x({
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
}), oe = 1400, V = .1, se = .9, ce = .9, H = 30, le = { last: -Infinity }, ue = 2600, de = .18, fe = (e) => Math.tan(Math.max(-Math.PI / 4, Math.min(Math.PI / 4, e)));
function pe(e, t, n, r, i, a = performance.now()) {
	let o = fe(i), s = t * (.06 + Math.random() * .18), c = n ? n.x - o * (n.y - s) + (Math.random() - .5) * e * .1 : e * (.1 + Math.random() * .8), l = Array.from({ length: 5 }, () => [
		(Math.random() - .5) * e * .35,
		(Math.random() - .3) * t * .2,
		60 + Math.random() * 140
	]), u = Math.random() < .6 ? [0, 110 + Math.random() * 90] : [0], d;
	if (n) {
		let e = {
			x: n.x + (Math.random() - .5) * 90,
			y: Math.min(t, n.y + 10 + Math.random() * 50)
		};
		d = he({
			x: c,
			y: s
		}, e, r, !0);
	} else if (Math.random() < .4) {
		let n = t * (.35 + Math.random() * .3);
		d = he({
			x: c,
			y: s
		}, {
			x: c + o * (n - s) + (Math.random() - .5) * e * .08,
			y: n
		}, r, !1);
	}
	return {
		t0: a,
		cx: c,
		cy: s,
		lumps: l,
		pulses: u,
		bolt: d
	};
}
function me(e, t, n, r) {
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
function he(e, t, n, r) {
	let i = me(e, t, 6, .22), a = [], o = Math.round(n * (r ? 5 : 3));
	for (let n = 0; n < o; n++) {
		let n = i[Math.floor((.15 + Math.random() * .6) * i.length)], r = Math.hypot(t.x - e.x, t.y - e.y) * (.15 + Math.random() * .3), o = t.x - e.x, s = Math.atan2(t.y - e.y, o) + (Math.random() < .5 ? -1 : 1) * (.4 + Math.random() * .6);
		a.push(me(n, {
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
function U({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: a, ...s }) {
	let l = C(B, s), u = o(null), d = o([]), f = o(null), p = o(null), m = o(null), [h, g] = D(u, {
		count: 0,
		follow: l.interaction ? l.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: r,
		still: a,
		create: () => void 0,
		update: () => !0,
		draw: () => {},
		after: (e, t) => {
			f.current = t;
			let n = `${Math.round(t.width)}x${Math.round(t.height)}|${l.branches}|${t.light.angle}`;
			if (t.still && p.current?.key !== n) {
				let e = pe(t.width, t.height, {
					x: t.width * .7,
					y: t.height * .6
				}, l.branches, t.light.angle, 0);
				e.pulses = [0], p.current = {
					...e,
					key: n
				};
			}
			let i = t.still && p.current ? p.current.t0 + H : performance.now(), a = t.duration(l.motion) * ce, o = (e, t) => e.pulses.reduce((n, r) => {
				let a = i - e.t0 - r;
				return a < 0 ? n : Math.max(n, a < H ? a / H : Math.exp(-(a - H) / t));
			}, 0), s = t.color(l.color), c = j(s, 0), u = t.still && p.current ? [p.current] : d.current = d.current.filter((e) => i - e.t0 < e.pulses[e.pulses.length - 1] + a * 7);
			if (r) {
				let e = [...u].reverse().find((e) => e.bolt);
				e && (m.current = e), m.current && !u.includes(m.current) && u.unshift(m.current);
			}
			for (let n of u) {
				let i = o(n, a);
				if (i > .002) {
					let r = Math.max(t.width, t.height) * .5;
					e.globalAlpha = V * l.intensity * i * .5, e.drawImage(c, n.cx - r, n.cy - r, r * 2, r * 2);
					for (let [t, r, a] of n.lumps) e.globalAlpha = V * l.intensity * i * .1, e.drawImage(c, n.cx + t - a, n.cy + r - a, a * 2, a * 2);
				}
				if (n.bolt) {
					let t = r && n === m.current ? Math.max(o(n, a * 1.8), de) : o(n, a * 1.8);
					if (t < .002) continue;
					let i = se * l.intensity * t * (n.bolt.near ? 1 : .5);
					e.strokeStyle = s, e.lineJoin = "round", e.lineCap = "round";
					let c = (t, n, r) => {
						e.globalAlpha = r, e.lineWidth = n, e.beginPath(), t.forEach((t, n) => n ? e.lineTo(t.x, t.y) : e.moveTo(t.x, t.y)), e.stroke();
					}, u = n.bolt.near ? 1 : .6;
					c(n.bolt.main, 10 * u, i * .16);
					for (let e of n.bolt.branches) c(e, .9 * u, i * .55);
					c(n.bolt.main, 2.2 * u, i);
				}
			}
			return !t.still && u.some((e) => e !== m.current || i - e.t0 < e.pulses[e.pulses.length - 1] + a * 7);
		}
	}), { frequency: _, branches: v, interaction: y } = l;
	return i(() => {
		let e = u.current;
		if (!e || !h || a) return;
		let i = (t) => {
			let n = performance.now();
			if (n - le.last < oe) return;
			le.last = n;
			let { width: r, height: i } = e.getBoundingClientRect(), a = f.current;
			d.current.push(pe(r, i, t ?? (y && a?.pointer.active ? a.pointer : void 0), v, a?.light.angle ?? 0)), g.current?.wake();
		}, o, s = N({
			mean: r ? ue : 9e3 - _ * 6800,
			min: oe,
			onEvent: () => {
				i(o), o = void 0;
			}
		});
		s.start(), r && s.fire();
		let c = y ? M(e, {
			allowTouch: t,
			allowReducedMotion: n,
			onRipple: (e) => {
				o = e, s.fire() || (o = void 0);
			}
		}) : void 0, l = new IntersectionObserver(([e]) => e.isIntersecting ? s.start() : s.stop());
		return l.observe(e), () => {
			s.stop(), c?.(), l.disconnect();
		};
	}, [
		h,
		a,
		r,
		_,
		v,
		y,
		t,
		n,
		g
	]), /* @__PURE__ */ c("div", {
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
var ge = w({
	name: "inazuma",
	title: "Inazuma",
	nameJa: "稲妻",
	description: "遠くの雲間がときどき光り、ポインタの近くに稲光が走る。",
	component: U,
	params: B,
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
		alpha: V * e.intensity
	}, {
		role: e.color,
		alpha: se * e.intensity
	}],
	theme: "ocean",
	bestMode: "dark",
	primitives: [
		"particleField",
		"ambientTimer",
		"pointerFollow",
		"pointerRipple"
	]
}), W = x({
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
}), _e = 1900, ve = 700, ye = 120, be = .45;
function G({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let s = C(W, a), l = o(null), u, d, f = !1, [p] = D(l, {
		count: (e) => Math.min(ve, e.width * e.height / _e * s.density),
		follow: s.interaction ? s.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: r,
		still: i,
		create: (e, t) => {
			let n = Math.random() ** 1.6, r = (.8 + n * 2.6) * s.size;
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
			f = t.mode === "light", u = j(t.color(f ? "surface" : s.color), .35), d = f ? j(t.color(s.color), .1) : void 0;
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t;
			if (e.phase += n * (.6 + e.depth * .5), s.interaction && r.active) {
				let t = e.x - r.x, i = e.y - r.y, a = Math.hypot(t, i) || 1, o = ye * (.6 + e.depth * .6);
				if (a < o) {
					let s = (1 - a / o) ** 2;
					e.vx += t / a * s * 900 * n + r.vx * s * 2.2 * n, e.vy += i / a * s * 500 * n + r.vy * s * 1.2 * n;
				}
			}
			let i = Math.exp(-n * 1.6);
			e.vx *= i, e.vy *= i;
			let a = (16 + e.depth * 46) * s.speed, o = s.wind * 70 * (.5 + e.depth) * s.speed;
			return e.x += (o + Math.cos(e.phase) * e.sway * .6 + e.vx) * n, e.y += (a + e.vy) * n, e.x < -40 ? e.x += t.width + 80 : e.x > t.width + 40 && (e.x -= t.width + 80), e.y < t.height + e.r * 3 && e.y > -t.height;
		},
		draw: (e, t) => {
			if (!u) return;
			let n = (.4 + t.depth * .6) * s.opacity, r = t.r * 2.4;
			if (d) {
				e.globalAlpha = n * be;
				let i = r * 1.35;
				e.drawImage(d, t.x - i, t.y - i + .5, i * 2, i * 2), e.globalAlpha = Math.min(1, n * 1.3);
			} else e.globalAlpha = n;
			e.drawImage(u, t.x - r, t.y - r, r * 2, r * 2);
		}
	});
	return /* @__PURE__ */ c("div", {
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
var xe = w({
	name: "yuki",
	title: "Yuki",
	nameJa: "雪",
	description: "大きさと速さの違う雪。ポインタの周りで風に流れる。",
	component: G,
	params: W,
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
		alpha: e.opacity * be
	}] : [{
		role: e.color,
		alpha: e.opacity
	}],
	gallery: {
		theme: "base",
		mode: "dark"
	},
	primitives: ["particleField", "pointerFollow"]
}), K = x({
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
}), Se = 2200, Ce = 500, we = 10, Te = [
	0,
	.16,
	.32
], Ee = 1.6, q = (e) => e === "light" ? 1.4 : 1, De = (e) => {
	let t = Math.sin(e * .41) * .5 + Math.sin(e * .17 + 1.3) * .35 + Math.sin(e * .07 + 4) * .15;
	return .2 + .8 * Math.min(1, Math.max(0, t * .5 + .55));
};
function J({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: a, ...s }) {
	let l = C(K, s), u = o(null), d = o([]), f = l.angle * Math.PI / 180, p = {
		x: Math.sin(f),
		y: Math.cos(f)
	}, [m, h] = D(u, {
		count: (e) => Math.min(Ce, e.width * e.height / Se * l.density),
		follow: !1,
		allowTouch: t,
		allowReducedMotion: n,
		still: a,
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
			let r = l.intermittent ? De(n.time) : 1, i = Math.min(1, (r - t.k) * 6);
			if (i <= 0) return;
			let a = (10 + t.depth * 24) * l.length;
			e.globalAlpha = Math.min(1, (.3 + t.depth * .7) * l.opacity * i * q(n.mode)), e.lineWidth = .6 + t.depth * .8, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - p.x * a, t.y - p.y * a), e.stroke();
		},
		after: (e, t) => {
			let n = performance.now(), r = t.duration(l.motion) * we, i = d.current = d.current.filter((e) => n - e.t0 < r * 1.4);
			e.strokeStyle = t.color(l.color), e.lineWidth = 1;
			for (let a of i) for (let i of Te) {
				let o = (n - a.t0) / r - i;
				if (o <= 0 || o >= 1) continue;
				let s = (6 + (1 - (1 - o) ** 3) * 90) * a.scale;
				e.globalAlpha = (1 - o) ** 2 * Math.min(1, l.opacity * Ee * q(t.mode)) * (1 - i), e.beginPath(), e.ellipse(a.x, a.y, s, s * .4, 0, 0, Math.PI * 2), e.stroke();
			}
			return i.length > 0;
		}
	}), g = l.puddle, _ = l.ripple;
	return i(() => {
		let e = u.current;
		if (!e || !m || a) return;
		let i = (e, t, n) => {
			d.current.push({
				x: e,
				y: t,
				t0: performance.now(),
				scale: n
			}), h.current?.wake();
		}, o = _ ? M(e, {
			allowTouch: t,
			allowReducedMotion: n,
			onRipple: ({ x: e, y: t }) => i(e, t, 1)
		}) : void 0, s = g > 0 ? N({
			mean: (r ? 900 : 2600) / g,
			min: 280,
			onEvent: () => {
				let { width: t, height: n } = e.getBoundingClientRect();
				i(Math.random() * t, n * (.45 + Math.random() * .5), .35 + Math.random() * .35);
			}
		}) : void 0;
		s?.start();
		let c = new IntersectionObserver(([e]) => e.isIntersecting ? s?.start() : s?.stop());
		return c.observe(e), () => {
			o?.(), s?.stop(), c.disconnect();
		};
	}, [
		m,
		a,
		r,
		g,
		_,
		t,
		n,
		h
	]), /* @__PURE__ */ c("div", {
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
var Oe = w({
	name: "shigure",
	title: "Shigure",
	nameJa: "時雨",
	description: "細い雨筋と、押した場所に広がる波紋。",
	component: J,
	params: K,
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
		alpha: Math.min(1, e.opacity * Ee * q(t))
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
}), Y = x({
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
}), X = Math.PI * 2, ke = .4, Ae = 2.6, je = (e) => e === "light" ? 1.6 : 1, Z = 40, Me = (e) => {
	let t = (e) => e * e * (3 - 2 * e);
	return e < .18 ? t(e / .18) : e < .55 ? 1 - t((e - .18) / .37) : 0;
};
function Ne({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let s = C(Y, a), l = o(null), u, d, f = {
		r: 0,
		psi: 0
	}, p = [], [m] = D(l, {
		count: s.count,
		follow: s.motion,
		allowTouch: t,
		allowReducedMotion: n,
		demo: r,
		still: i,
		create: (e) => ({
			x: Z + Math.random() * Math.max(1, e.width - 80),
			y: Z + Math.random() * Math.max(1, e.height - 80),
			vx: 0,
			vy: 0,
			heading: Math.random() * X,
			turn: 0,
			phase: Math.random(),
			rate: .85 + Math.random() * .3,
			orbit: Math.random() * X,
			orbitR: 36 + Math.random() * 70,
			glow: 0
		}),
		before: (e, t) => {
			let n = t.color(s.color);
			u = j(n, .02), d = j(n, .45);
			let r = 0, i = 0;
			for (let e of p) r += Math.cos(e.phase * X), i += Math.sin(e.phase * X);
			let a = p.length || 1;
			f = {
				r: Math.hypot(r, i) / a,
				psi: Math.atan2(i, r)
			}, p.length = 0;
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t;
			p.push(e);
			let i = s.sync * 1.6 * f.r * Math.sin(f.psi - e.phase * X);
			e.phase = (e.phase + n * (e.rate / s.blink + i / X)) % 1, e.phase < 0 && (e.phase += 1), e.glow = t.still ? .3 + (e.rate - .85) / .3 * .7 : Me(e.phase), e.turn += (Math.random() - .5) * n * 6, e.turn *= Math.exp(-n * 1.5), e.heading += e.turn * n;
			let a = 16 * s.speed, o = Math.cos(e.heading) * a, c = Math.sin(e.heading) * a * .7;
			if (s.attraction > 0 && r.active) {
				e.orbit += n * (.35 + s.speed * .3);
				let t = r.x + Math.cos(e.orbit) * e.orbitR - e.x, i = r.y + Math.sin(e.orbit) * e.orbitR * .7 - e.y, a = Math.hypot(t, i) || 1, l = Math.min(a * .9, 70 * (.5 + s.speed)) * s.attraction;
				o = o * (1 - s.attraction * .6) + t / a * l, c = c * (1 - s.attraction * .6) + i / a * l;
			}
			e.x < Z && (o += (Z - e.x) * .8), e.x > t.width - Z && (o -= (e.x - t.width + Z) * .8), e.y < Z && (c += (Z - e.y) * .8), e.y > t.height - Z && (c -= (e.y - t.height + Z) * .8);
			let l = Math.min(1, n * 1.4);
			return e.vx += (o - e.vx) * l, e.vy += (c - e.vy) * l, e.x += e.vx * n, e.y += e.vy * n, !0;
		},
		draw: (e, t, n) => {
			if (!u || !d) return;
			let r = t.glow * y(n.light), i = 22 * s.size * (.6 + .4 * r);
			e.globalAlpha = Math.min(1, ke * r * s.opacity * je(n.mode)), e.drawImage(u, t.x - i, t.y - i, i * 2, i * 2);
			let a = Ae * s.size;
			e.globalAlpha = (.12 + .88 * r) * s.opacity, e.drawImage(d, t.x - a, t.y - a, a * 2, a * 2);
		}
	});
	return /* @__PURE__ */ c("div", {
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
var Pe = w({
	name: "hotaru",
	title: "Hotaru",
	nameJa: "蛍",
	description: "ゆっくり明滅しながら漂い、ポインタに寄ってくる光。",
	component: Ne,
	params: Y,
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
		alpha: Math.min(1, ke * e.opacity * je(t))
	}, ...Ae * e.size >= 3 ? [{
		role: e.color,
		alpha: e.opacity
	}] : []],
	theme: "ocean",
	bestMode: "dark",
	primitives: ["particleField", "pointerFollow"]
}), Fe = x({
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
}), Ie = 4200, Le = 320, Re = 140;
function ze(e) {
	e.beginPath(), e.moveTo(0, 0), e.bezierCurveTo(.25, -.42, .78, -.4, .94, -.12), e.lineTo(.84, 0), e.lineTo(.94, .12), e.bezierCurveTo(.78, .4, .25, .42, 0, 0), e.closePath();
}
function Be({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let s = C(Fe, a), l = o(null), [u] = D(l, {
		count: (e) => Math.min(Le, e.width * e.height / Ie * s.density),
		follow: s.interaction ? s.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: r,
		still: i,
		create: (e, t) => {
			let n = Math.random() ** 1.3, r = Math.min(e.width, Math.abs(s.wind) * e.height * 1.2);
			return {
				x: t ? Math.random() * e.width : Math.random() * (e.width + r) - (s.wind >= 0 ? r : 0),
				y: t ? Math.random() * e.height : -20 - Math.random() * 40,
				depth: n,
				len: (9 + n * 11) * s.size,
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
			e.fillStyle = t.color(s.color);
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t, i = s.flutter;
			if (e.phase += n * (.8 + e.depth * .6), e.angle += e.spin * n * (.4 + i), e.flip += e.flipRate * n * (.3 + i), s.interaction && r.active) {
				let t = e.x - r.x, i = e.y - r.y, a = Math.hypot(t, i) || 1;
				if (a < Re) {
					let o = (1 - a / Re) ** 2;
					e.vx += (r.vx * 2.4 - i / a * 220 + t / a * 160) * o * n, e.vy += (r.vy * 2.4 + t / a * 220 + i / a * 100 - 120) * o * n, e.spin += (Math.random() - .5) * o * 6 * n;
				}
			}
			let a = Math.exp(-n * 1.2);
			e.vx *= a, e.vy *= a;
			let o = Math.abs(Math.cos(e.flip)), c = (22 + e.depth * 34) * s.speed * (.55 + .45 * (1 - o)), l = s.wind * 90 * (.5 + e.depth) * s.speed, u = Math.sin(e.phase) * 18 * i;
			return e.x += (l + u + e.vx) * n, e.y += (c + e.vy) * n, e.x < -t.width * .4 - 40 || e.x > t.width * 1.4 + 40 ? !1 : e.y < t.height + 40 && e.y > -t.height;
		},
		draw: (e, t) => {
			let n = Math.cos(t.flip);
			e.globalAlpha = (.45 + t.depth * .55) * s.opacity * (n < 0 ? .75 : 1), e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(t.len, t.len * Math.max(.15, Math.abs(n))), ze(e), e.fill(), e.restore();
		}
	});
	return /* @__PURE__ */ c("div", {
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
var Ve = w({
	name: "hanafubuki",
	title: "Hanafubuki",
	nameJa: "花吹雪",
	description: "風に舞う花びら。ポインタの風で巻き上がる。",
	component: Be,
	params: Fe,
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
}), He = x({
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
}), Ue = [[-.05, 1], [.4, .5]], We = [
	[-.4, .08],
	[-.12, .14],
	[.22, .2]
], Ge = .7, Q = {
	light: 1.2,
	dark: 1
}, Ke = 24, qe = .6, Je = .9, Ye = 1.2, Xe = (e, t, n) => {
	if (!/^#[0-9a-f]{6}$/i.test(e) || !/^#[0-9a-f]{6}$/i.test(t)) return e;
	let r = (e, t) => parseInt(e.slice(1 + t * 2, 3 + t * 2), 16);
	return "#" + [
		0,
		1,
		2
	].map((i) => Math.round(r(e, i) * (1 - n) + r(t, i) * n).toString(16).padStart(2, "0")).join("");
}, Ze = (e) => e === "light" ? "surface" : "effect-sunlight", $ = (e, t) => /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")}` : e;
function Qe({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let s = C(He, a), l = o(null), u = (e, t) => t.color(e), d = I(l, {
		allowTouch: t,
		allowReducedMotion: n,
		still: i,
		amplitude: s.amplitude,
		amplitudeY: s.amplitude * .6,
		wavelengthY: 180 * s.scale,
		wavelength: 44 * s.scale,
		speed: s.speed * (r ? 1.2 : 1),
		profile: (e) => {
			let t = Math.abs(e - s.horizon) / Math.max(.05, s.band);
			return Math.max(0, 1 - t * t);
		},
		source: (e, t) => {
			let n = t.height * s.horizon, r = t.height * s.band / 2, i = e.createLinearGradient(0, n - r, 0, Math.min(t.height, n + r)), a = Xe(u(s.color, t), u("effect-ember", t), s.warmth), o = Math.min(1, s.opacity * Q[t.mode]);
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
			let c = u(Ze(t.mode), t), l = y(t.light), d = Math.sin(t.light.angle), f = t.width / Ke;
			for (let [t, i] of We) {
				let a = n + t * r, o = Math.max(2, i * r), u = e.createLinearGradient(0, a - o, 0, a + o);
				u.addColorStop(0, $(c, 0)), u.addColorStop(.5, $(c, Math.min(1, s.opacity * Ge))), u.addColorStop(1, $(c, 0)), e.fillStyle = u;
				for (let t = 0; t < Ke; t++) {
					let n = (t + .5) / Ke;
					e.globalAlpha = l * (1 - qe * Math.abs(d) * (d >= 0 ? n : 1 - n)), e.fillRect(t * f, a - o, f + .5, 2 * o);
				}
				e.globalAlpha = 1;
			}
			e.fillStyle = u(s.lines, t);
			for (let [i, a] of Ue) {
				let o = n + i * r;
				o < 0 || o > t.height || (e.globalAlpha = Math.min(1, s.opacity * Je * a), e.fillRect(0, Math.round(o), t.width, 1));
			}
			if (s.mirage) {
				e.globalAlpha = Math.min(1, s.opacity * Ye) * l, e.fillStyle = u("effect-sunlight", t);
				let i = n + r * .18, a = Math.max(2, r * .1);
				for (let n = -40; n < t.width; n += 260) e.fillRect(n + 30, i, 180, a);
			}
			e.globalAlpha = 1;
		}
	});
	return /* @__PURE__ */ c("div", {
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
var $e = w({
	name: "kagerou",
	title: "Kagerou",
	nameJa: "陽炎",
	description: "地平の上の空気が揺らぎ、線がゆがむ。逃げ水も。",
	component: Qe,
	params: He,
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
			alpha: Math.min(1, e.opacity * Q[t]) * (1 - e.warmth)
		},
		{
			role: "effect-ember",
			alpha: Math.min(1, e.opacity * Q[t]) * e.warmth
		},
		{
			role: Ze(t),
			alpha: Math.min(1, e.opacity * Ge)
		},
		{
			role: e.lines,
			alpha: Math.min(1, e.opacity * Je)
		},
		...e.mirage ? [{
			role: "effect-sunlight",
			alpha: Math.min(1, e.opacity * Ye)
		}] : []
	],
	theme: "base",
	bestMode: "light",
	gallery: {
		theme: "base",
		mode: "light"
	},
	primitives: ["displacementField"]
}), et = {
	noctiluca: R,
	komorebi: z,
	inazuma: U,
	yuki: G,
	shigure: J,
	hotaru: Ne,
	hanafubuki: Be,
	kagerou: Qe
}, tt = [
	re,
	ae,
	ge,
	xe,
	Oe,
	Pe,
	Ve,
	$e
];
function nt(e) {
	return tt.find((t) => t.name === e);
}
function rt() {
	let { theme: t } = e();
	if (t.effect) return {
		name: t.effect,
		Component: et[t.effect]
	};
}
function it() {
	let e = rt();
	return e ? /* @__PURE__ */ c(e.Component, {}) : null;
}
export { Be as Hanafubuki, Ne as Hotaru, U as Inazuma, Qe as Kagerou, z as Komorebi, R as Noctiluca, u as POINTER_FOLLOW_OFF, J as Shigure, it as ThemeEffect, G as Yuki, N as ambientTimer, w as defineEffect, x as defineParams, F as displacementField, tt as effectCatalog, g as effectColorRoles, et as effects, nt as getEffectDefinition, j as glowSprite, Fe as hanafubukiParams, Y as hotaruParams, B as inazumaParams, r as isMotionPaused, He as kagerouParams, ie as komorebiParams, b as motionNames, d as motionOffQueries, ne as noctilucaParams, S as paramDefaults, E as particleField, m as pointerFollow, M as pointerRipple, K as shigureParams, P as shimmer, n as subscribeMotionPaused, I as useDisplacementField, D as useParticleField, h as usePointerFollow, rt as useThemeEffect, C as withDefaults, W as yukiParams };
