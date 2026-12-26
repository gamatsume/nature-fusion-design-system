"use client";
import { c as e, f as t, s as n, t as r, u as i } from "./riseOnView-CI4fJCjQ.js";
import { useEffect as a, useLayoutEffect as o, useMemo as s, useRef as c, useState as l, useSyncExternalStore as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/effects/pointerFollow.ts
var p = ["(prefers-reduced-motion: reduce)", "(pointer: coarse)"];
function m({ allowReducedMotion: t = !1, allowTouch: n = !1 } = {}) {
	return [...p.filter((e) => e.includes("reduced") ? !t : !n).map((e) => window.matchMedia(e)), e()];
}
var h = .5, g = 200;
function _(e, { follow: t = "current", trail: n, onEnabledChange: r, onPointer: i, allowTouch: a = !1, allowReducedMotion: o = !1, demo: s = !1, still: c = !1 } = {}) {
	if (typeof window > "u" || !window.matchMedia) return () => {};
	let l = c ? [] : m({
		allowReducedMotion: o,
		allowTouch: a
	}), u = !1, d = e.style, f = {
		x: 0,
		y: 0
	}, p = {
		x: 0,
		y: 0
	}, _ = {
		x: 0,
		y: 0
	}, v = 0, y = 0, b = !1, x = !0, S = !1, C = () => {
		d.setProperty("--nf-pointer-x", `${p.x.toFixed(1)}px`), d.setProperty("--nf-pointer-y", `${p.y.toFixed(1)}px`), n && (d.setProperty("--nf-pointer-trail-x", `${_.x.toFixed(1)}px`), d.setProperty("--nf-pointer-trail-y", `${_.y.toFixed(1)}px`)), i?.({
			x: p.x,
			y: p.y,
			active: u
		});
	}, w = (e) => {
		d.setProperty("--nf-pointer-active", e ? "1" : "0"), e !== u && (u = e, i?.({
			x: p.x,
			y: p.y,
			active: u
		}));
	}, T = (t) => {
		let n = getComputedStyle(e).getPropertyValue(`--nf-motion-${t}-duration`), r = parseFloat(n);
		return (Number.isFinite(r) && r > 0 ? r : g) / 3;
	}, E = (e) => {
		let r = y ? e - y : 16;
		y = e;
		let i = 1 - Math.exp(-r / T(t));
		if (p = {
			x: p.x + (f.x - p.x) * i,
			y: p.y + (f.y - p.y) * i
		}, n) {
			let e = 1 - Math.exp(-r / T(n));
			_ = {
				x: _.x + (p.x - _.x) * e,
				y: _.y + (p.y - _.y) * e
			};
		}
		let a = (e) => Math.abs(f.x - e.x) < h && Math.abs(f.y - e.y) < h;
		a(p) && (!n || a(_)) ? (p = { ...f }, _ = { ...f }, C(), v = 0) : (C(), v = requestAnimationFrame(E));
	}, D = () => {
		v ||= (y = 0, requestAnimationFrame(E));
	}, O = () => {
		v && cancelAnimationFrame(v), v = 0;
	}, k = (t) => {
		if (t.pointerType === "touch" && !a) return;
		let n = e.getBoundingClientRect(), r = t.clientX - n.left, i = t.clientY - n.top, o = r >= 0 && i >= 0 && r <= n.width && i <= n.height;
		w(o), o && (f = {
			x: r,
			y: i
		}, D());
	}, A = () => w(!1), j = (e) => {
		e.pointerType === "touch" && w(!1);
	}, M = 0, N = (t) => {
		let n = e.getBoundingClientRect(), r = t / 1e3;
		f = {
			x: n.width * (.5 + .34 * Math.sin(r * .31)),
			y: n.height * (.5 + .3 * Math.sin(r * .47 + 1.2))
		}, w(!0), D(), M = requestAnimationFrame(N);
	}, P = (e) => {
		e && !M && (M = requestAnimationFrame(N)), !e && M && (cancelAnimationFrame(M), M = 0, O());
	}, F = (e) => {
		if (s) return P(e);
		e !== S && (S = e, e ? (window.addEventListener("pointermove", k, { passive: !0 }), document.documentElement.addEventListener("pointerleave", A), a && window.addEventListener("pointerdown", k, { passive: !0 }), a && window.addEventListener("pointerup", j, { passive: !0 })) : (window.removeEventListener("pointerdown", k), window.removeEventListener("pointerup", j), window.removeEventListener("pointermove", k), document.documentElement.removeEventListener("pointerleave", A), O(), w(!1)));
	}, I = () => {
		let t = !l.some((e) => e.matches);
		t !== b && (b = t, e.dataset.pointerFollow = b ? "on" : "off", r?.(b)), F(b && x);
	};
	e.dataset.pointerFollow = "off";
	let L = e.getBoundingClientRect();
	if (f = p = _ = {
		x: L.width / 2,
		y: L.height / 2
	}, C(), w(!1), c) return f = p = _ = {
		x: L.width * .68,
		y: L.height * .45
	}, b = !0, e.dataset.pointerFollow = "on", r?.(!0), C(), w(!0), () => {};
	let R = typeof IntersectionObserver > "u" ? void 0 : new IntersectionObserver(([e]) => {
		x = e.isIntersecting, I();
	});
	return R?.observe(e), l.forEach((e) => e.addEventListener("change", I)), I(), () => {
		R?.disconnect(), l.forEach((e) => e.removeEventListener("change", I)), F(!1);
	};
}
function v(e, t = {}) {
	let [n, r] = l(!1), { follow: i, trail: o, allowTouch: s, allowReducedMotion: c, demo: u, still: d } = t;
	return a(() => {
		let t = e.current;
		if (t) return _(t, {
			follow: i,
			trail: o,
			allowTouch: s,
			allowReducedMotion: c,
			demo: u,
			still: d,
			onEnabledChange: r
		});
	}, [
		e,
		i,
		o,
		s,
		c,
		u,
		d
	]), n;
}
// src/effects/params.ts
var y = {
	primary: "--nf-color-primary-fill",
	secondary: "--nf-color-secondary-fill",
	tertiary: "--nf-color-tertiary-fill",
	"primary-container": "--nf-color-primary-container-fill",
	"tertiary-container": "--nf-color-tertiary-container-fill",
	"secondary-container": "--nf-color-secondary-container-fill",
	"effect-blossom": "--nf-color-effect-blossom",
	"effect-ember": "--nf-color-effect-ember",
	"effect-sunlight": "--nf-color-effect-sunlight",
	surface: "--nf-color-surface-fill",
	"surface-container-low": "--nf-color-surface-container-low-fill",
	"on-surface": "--nf-color-surface-on-fill",
	"on-surface-variant": "--nf-color-on-surface-variant",
	"inverse-primary": "--nf-color-inverse-primary",
	outline: "--nf-color-outline"
}, b = {
	angle: 0,
	intensity: 1
};
function x(e) {
	if (typeof getComputedStyle > "u") return b;
	let t = getComputedStyle(e), n = t.getPropertyValue("--nf-light-angle").trim(), r = parseFloat(n), i = Number.isFinite(r) ? n.endsWith("rad") ? r : r * Math.PI / 180 : b.angle, a = parseFloat(t.getPropertyValue("--nf-light-intensity"));
	return {
		angle: i,
		intensity: Number.isFinite(a) ? Math.min(1, Math.max(0, a)) : b.intensity
	};
}
var S = (e) => .7 + .3 * e.intensity, C = [
	"shimmer",
	"surface",
	"swell",
	"settle",
	"current"
];
function w(e) {
	return e;
}
function T(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, t.default]));
}
function E(e, t) {
	let n = T(e);
	for (let r of Object.keys(e)) {
		let e = t[r];
		e !== void 0 && (n[r] = e);
	}
	return n;
}
function D(e) {
	return e;
}
// src/effects/particleField.ts
var O = .5, k = 200;
function A(e, t) {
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
	let o = n.still ? [] : m(n), s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = -Infinity, u = () => getComputedStyle(e), d = {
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
			return t === void 0 && (t = u().getPropertyValue(y[e]).trim() || "currentColor", s.set(e, t)), t;
		},
		mode: "light",
		light: x(e),
		still: !!n.still,
		duration: (e) => {
			let t = c.get(e);
			if (t === void 0) {
				let n = parseFloat(u().getPropertyValue(`--nf-motion-${e}-duration`));
				t = Number.isFinite(n) && n > 0 ? n : k, c.set(e, t);
			}
			return t;
		}
	}, f = [], p = {
		x: 0,
		y: 0
	}, h = {
		x: 0,
		y: 0
	}, g = 0, v = 0, b = !1, S = !0, C = !1, w = () => {
		let t = e.getBoundingClientRect(), r = Math.min(window.devicePixelRatio || 1, n.maxDpr ?? 2);
		d.width = t.width, d.height = t.height, i.width = Math.max(1, Math.round(t.width * r)), i.height = Math.max(1, Math.round(t.height * r)), a.setTransform(r, 0, 0, r, 0, 0), !C && t.width > 0 && t.height > 0 && (C = !0, f = Array.from({ length: T() }, () => n.create(d, !0)));
	}, T = () => Math.max(0, Math.round(typeof n.count == "function" ? n.count(d) : n.count)), E = () => b && S && !document.hidden, D = (t) => {
		if (g = 0, !E()) return;
		let r = Math.min(.05, v ? (t - v) / 1e3 : 1 / 60);
		v = t, d.dt = r, d.time += r, (d.time - l > O || l < 0) && (s.clear(), c.clear(), l = d.time, d.mode = N(u().getPropertyValue("--nf-color-surface-fill")) < .4 ? "dark" : "light", d.light = x(e));
		let i = d.pointer;
		i.x = p.x, i.y = p.y, i.vx += ((i.x - h.x) / r - i.vx) * .25, i.vy += ((i.y - h.y) / r - i.vy) * .25, h = {
			x: i.x,
			y: i.y
		};
		let o = T();
		for (f.length > o && (f.length = o); f.length < o;) f.push(n.create(d, !0));
		a.clearRect(0, 0, d.width, d.height), n.before?.(a, d);
		for (let e = 0; e < f.length; e++) n.update(f[e], d) || (f[e] = n.create(d, !1)), n.draw(a, f[e], d);
		a.globalAlpha = 1, a.globalCompositeOperation = "source-over";
		let m = n.after?.(a, d) === !0;
		n.still || (f.length > 0 || m || Math.abs(i.vx) + Math.abs(i.vy) > 1 ? g = requestAnimationFrame(D) : v = 0);
	}, A = () => {
		!g && E() && (g = requestAnimationFrame(D));
	}, j = () => {
		g && cancelAnimationFrame(g), g = 0, v = 0;
	}, M = () => {
		let e = !o.some((e) => e.matches);
		e !== b && (b = e, n.onEnabledChange?.(b), b || a.clearRect(0, 0, d.width, d.height)), E() ? A() : j();
	}, P = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(() => {
		w(), n.still && A();
	});
	P?.observe(e), w();
	let F = typeof IntersectionObserver > "u" ? void 0 : new IntersectionObserver(([e]) => {
		S = e.isIntersecting, M();
	});
	F?.observe(e), document.addEventListener("visibilitychange", M), o.forEach((e) => e.addEventListener("change", M));
	let I, L = () => {
		I?.(), d.pointer.active = !1, I = n.follow === !1 ? void 0 : _(e, {
			follow: n.follow ?? "current",
			allowTouch: n.allowTouch,
			allowReducedMotion: n.allowReducedMotion,
			demo: n.demo,
			still: n.still,
			onPointer: (e) => {
				p = {
					x: e.x,
					y: e.y
				}, d.pointer.active = e.active, A();
			}
		});
	};
	return L(), p = h = {
		x: d.width / 2,
		y: d.height / 2
	}, M(), {
		update(e) {
			let t = "follow" in e && e.follow !== n.follow || "demo" in e && e.demo !== n.demo;
			n = {
				...n,
				...e
			}, t && L(), A();
		},
		wake: A,
		destroy() {
			j(), P?.disconnect(), F?.disconnect(), I?.(), document.removeEventListener("visibilitychange", M), o.forEach((e) => e.removeEventListener("change", M)), i.remove();
		}
	};
}
function j(e, t) {
	let [n, r] = l(!1), i = c(null), o = c(t);
	o.current = t;
	let { maxDpr: s, allowTouch: u, allowReducedMotion: d, still: f } = t;
	return a(() => {
		let t = e.current;
		if (!t) return;
		let n = A(t, {
			...o.current,
			onEnabledChange: r
		});
		return i.current = n, () => {
			n.destroy(), i.current = null;
		};
	}, [
		e,
		s,
		u,
		d,
		f
	]), a(() => {
		i.current?.update(o.current);
	}), [n, i];
}
var M;
function N(e) {
	if (M ??= document.createElement("canvas").getContext("2d"), !M) return 1;
	M.fillStyle = "#fff", M.fillStyle = e.trim() || "#fff";
	let t = String(M.fillStyle), n = /^#([0-9a-f]{6})$/i.exec(t);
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
var P = /* @__PURE__ */ new Map();
function F(e, t = .2) {
	let n = `${e}|${t}`, r = P.get(n);
	if (r) return r;
	r = document.createElement("canvas"), r.width = r.height = 64;
	let i = r.getContext("2d");
	i.fillStyle = e, i.fillRect(0, 0, 64, 64), i.globalCompositeOperation = "destination-in";
	let a = i.createRadialGradient(32, 32, 0, 32, 32, 32);
	return a.addColorStop(0, "#000"), a.addColorStop(t, "#000"), a.addColorStop(1, "rgb(0 0 0 / 0)"), i.fillStyle = a, i.fillRect(0, 0, 64, 64), P.size > 64 && P.clear(), P.set(n, r), r;
}
// src/effects/pointerRipple.ts
function I(e, { onRipple: t, allowTouch: n = !1, allowReducedMotion: r = !1 }) {
	if (typeof window > "u" || !window.matchMedia) return () => {};
	let i = m({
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
function L({ mean: e, min: t, onEvent: r }) {
	let i, a = !1, o = -Infinity, s = () => t + -Math.log(1 - Math.random()) * Math.max(0, e - t), c = (e = s()) => {
		clearTimeout(i), i = setTimeout(() => {
			if (a) {
				if (n()) return c();
				o = performance.now(), r(), c();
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
			return n() || performance.now() - o < t ? !1 : (o = performance.now(), r(), a && c(), !0);
		}
	};
}
// src/effects/displacementField.ts
var R = (e, t, n) => {
	let r = Math.PI * 2 / n;
	return Math.sin(e * r + t * 2.1) * .55 + Math.sin(e * r * 2.73 - t * 3.7 + 1.3) * .3 + Math.sin(e * r * .41 + t * 1.1 + 4.2) * .15;
};
function ee(e, t) {
	let n = t;
	if (typeof document > "u") return {
		update: () => {},
		destroy: () => {}
	};
	let r = document.createElement("canvas"), i = r.getContext("2d"), a = document.createElement("canvas"), o = a.getContext("2d"), s = 1, c = A(e, {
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
				let n = g((e + h / 2) / t.height), i = n > 0 ? R(e, u, p) * d * n : 0;
				o.drawImage(r, 0, Math.round(e * s), c, _, Math.round((i - d) * s), Math.round(e * s), c + Math.round(2 * d * s), _);
			}
			e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1;
			for (let n = 0; n < t.width; n += h) {
				let t = f > 0 ? R(n + p * .5, u * .8 + 2, m) * f : 0;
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
function te(e, t) {
	let [n, r] = l(!1), i = c(null), o = c(t);
	o.current = t;
	let { allowTouch: s, allowReducedMotion: u, still: d } = t;
	return a(() => {
		let t = e.current;
		if (!t) return;
		let n = ee(t, {
			...o.current,
			onEnabledChange: r
		});
		return i.current = n, () => {
			n.destroy(), i.current = null;
		};
	}, [
		e,
		s,
		u,
		d
	]), a(() => {
		i.current?.update(o.current);
	}), n;
}
// src/effects/webglField.ts
var ne = .5, re = .05, ie = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i, z;
function ae(e) {
	if (ie.test(e)) {
		let t = parseInt(e.length === 4 ? e.slice(1).replace(/./g, "$&$&") : e.slice(1), 16);
		return [
			(t >> 16) / 255,
			(t >> 8 & 255) / 255,
			(t & 255) / 255
		];
	}
	if (z === void 0) {
		let e = document.createElement("canvas");
		e.width = e.height = 1, z = e.getContext("2d", { willReadFrequently: !0 });
	}
	if (!z) return [
		0,
		0,
		0
	];
	z.clearRect(0, 0, 1, 1), z.fillStyle = "#000", z.fillStyle = e, z.fillRect(0, 0, 1, 1);
	let [t, n, r] = z.getImageData(0, 0, 1, 1).data;
	return [
		t / 255,
		n / 255,
		r / 255
	];
}
function oe(e, t) {
	let n = t, r = {
		update: () => {},
		redraw: () => {},
		destroy: () => {}
	};
	if (typeof window > "u" || !window.matchMedia) return r;
	let i = document.createElement("canvas");
	i.setAttribute("aria-hidden", "true"), i.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block", e.appendChild(i);
	let a, o = (e) => {
		e !== a && (a = e, n.onStatusChange?.(e));
	}, s = /* @__PURE__ */ new Map(), c = -Infinity, l = {
		width: 0,
		height: 0,
		pixelWidth: 1,
		pixelHeight: 1,
		dpr: 1,
		dt: 0,
		time: 0,
		still: !!n.still,
		running: !1,
		canvas: i,
		rgb: (t) => {
			let n = s.get(t);
			return n || (n = ae(getComputedStyle(e).getPropertyValue(y[t]).trim() || "#000"), s.set(t, n)), n;
		}
	}, u = i.getContext("webgl2", {
		antialias: !1,
		premultipliedAlpha: !1,
		powerPreference: "low-power"
	}), d, f = () => {
		if (d = void 0, !u) return !1;
		for (let e of n.requires ?? []) if (!(typeof e == "string" ? [e] : e).some((e) => u.getExtension(e))) return !1;
		try {
			return d = n.setup(u, l), !0;
		} catch {
			return !1;
		}
	}, p = m(n), h = !p.some((e) => e.matches), g = !0, _ = 0, v = 0, b = !1, x = !1, S = () => {
		let t = e.getBoundingClientRect(), r = Math.max(1, t.width), a = Math.max(1, t.height), o = Math.min(window.devicePixelRatio || 1, n.maxDpr ?? 2, Math.sqrt((n.maxPixels ?? 921600) / (r * a)));
		l.width = r, l.height = a, l.dpr = o, l.pixelWidth = i.width = Math.max(1, Math.round(r * o)), l.pixelHeight = i.height = Math.max(1, Math.round(a * o)), u && d !== void 0 && !b && n.resize?.(u, d, l);
	}, C = () => {
		(l.time - c > ne || c < 0 || l.still) && (s.clear(), c = l.time);
	}, w = (e, t) => {
		u && d !== void 0 && !b && (l.dt = e, l.time += e, l.still = t, l.running = !t, C(), n.draw(u, d, l), x = !0);
	}, T = () => h && !n.still && g && !document.hidden && d !== void 0 && !b, E = (e) => {
		if (_ = 0, !T()) return;
		let t = (n.maxFps ?? 60) === 30 ? 1 / 30 : 0, r = v ? (e - v) / 1e3 : t || 1 / 60;
		r + .004 < t || (v = e, w(Math.min(re, r), !1)), _ = requestAnimationFrame(E);
	}, D = () => {
		_ && cancelAnimationFrame(_), _ = 0, v = 0, l.running = !1;
	}, O = () => {
		D(), w(0, !0);
	}, k = () => {
		h = !p.some((e) => e.matches), d === void 0 || b || (!h || n.still ? (O(), o("still")) : T() ? (_ ||= requestAnimationFrame(E), o("running")) : (D(), x || w(0, !0), o("idle")));
	}, A, j = () => {
		A ??= [i.style.getPropertyValue("visibility"), i.style.getPropertyPriority("visibility")], i.style.setProperty("visibility", "hidden");
	}, M = () => {
		A && i.style.setProperty("visibility", ...A), A = void 0;
	}, N = (e) => {
		e.preventDefault(), b = !0, D(), j(), o("lost");
	}, P = () => {
		b = !1, x = !1, M(), f() ? (S(), k()) : (j(), o("unsupported"));
	};
	if (i.addEventListener("webglcontextlost", N), i.addEventListener("webglcontextrestored", P), !f()) return o("unsupported"), {
		...r,
		destroy() {
			i.removeEventListener("webglcontextlost", N), i.removeEventListener("webglcontextrestored", P), i.remove();
		}
	};
	S();
	let F = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(() => {
		S(), T() || w(0, !0);
	});
	F?.observe(e);
	let I = typeof IntersectionObserver > "u" ? void 0 : new IntersectionObserver(([e]) => {
		g = e.isIntersecting, k();
	});
	return I?.observe(e), document.addEventListener("visibilitychange", k), p.forEach((e) => e.addEventListener("change", k)), k(), {
		update(e) {
			let t = !!n.still;
			n = {
				...n,
				...e
			}, !!n.still !== t && k();
		},
		redraw() {
			T() || w(0, !0);
		},
		destroy() {
			D(), F?.disconnect(), I?.disconnect(), document.removeEventListener("visibilitychange", k), p.forEach((e) => e.removeEventListener("change", k)), i.removeEventListener("webglcontextlost", N), i.removeEventListener("webglcontextrestored", P), u && d !== void 0 && !b && n.dispose?.(u, d), u?.getExtension("WEBGL_lose_context")?.loseContext(), i.remove();
		}
	};
}
function se(e, t) {
	let [n, r] = l(), i = c(null), o = c(t);
	o.current = t;
	let { maxPixels: s, maxDpr: u, maxFps: d, allowTouch: f, allowReducedMotion: p } = t;
	return a(() => {
		let t = e.current;
		if (!t) return;
		let n = oe(t, {
			...o.current,
			onStatusChange: r
		});
		return i.current = n, () => {
			n.destroy(), i.current = null;
		};
	}, [
		e,
		s,
		u,
		d,
		f,
		p
	]), a(() => {
		i.current?.update(o.current);
	}), [n, i];
}
function B([e, t, n], r) {
	let i = Math.min(3, Math.max(0, r)), a = e * .2126 + t * .7152 + n * .0722;
	return [
		e,
		t,
		n
	].map((e) => Math.min(1, Math.max(0, a + (e - a) * i)));
}
function V([e, t, n], r) {
	return [
		e,
		t,
		n
	].map((e) => Math.min(1, Math.max(0, e * r)));
}
// src/effects/intro.ts
function H(e, t, n, r) {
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
function ce(e, t, r = "swell", i = 4) {
	a(() => {
		let a = e.current;
		if (!a || !t || n() || p.some((e) => window.matchMedia(e).matches)) return;
		let o = 0, s = !1, c = () => {
			s || (s = !0, cancelAnimationFrame(o), delete a.dataset.intro, window.removeEventListener("pointermove", c));
		}, l = () => {
			let e = (parseFloat(getComputedStyle(a).getPropertyValue(`--nf-motion-${r}-duration`)) || 600) * i, { width: t, height: n } = a.getBoundingClientRect(), l = parseFloat(getComputedStyle(a).getPropertyValue("--nf-hero-text-end")) || 0, u = Math.max(t * .58, l + t * .08), d = t * .94;
			if (d - u < t * .1 || window.matchMedia("(max-width: 1023px)").matches) return c();
			let f = performance.now();
			a.dataset.intro = "";
			let p = (r) => {
				if (s) return;
				let i = Math.min(1, (r - f) / e), l = i < .5 ? 2 * i * i : 1 - (-2 * i + 2) ** 2 / 2, m = u + (d - u) * l, h = n * (.7 - .4 * Math.sin(l * Math.PI));
				for (let e of ["x", "trail-x"]) a.style.setProperty(`--nf-pointer-${e}`, `${(e === "x" ? m : m - t * .08).toFixed(1)}px`);
				for (let e of ["y", "trail-y"]) a.style.setProperty(`--nf-pointer-${e}`, `${h.toFixed(1)}px`);
				a.style.setProperty("--nf-pointer-active", i < 1 ? "1" : "0"), i < 1 ? o = requestAnimationFrame(p) : c();
			};
			o = requestAnimationFrame(p);
		}, u = new IntersectionObserver(([e]) => {
			e.isIntersecting && (u.disconnect(), window.addEventListener("pointermove", c, { passive: !0 }), l());
		});
		return u.observe(a), () => {
			u.disconnect(), c();
		};
	}, [
		e,
		t,
		r,
		i
	]);
}
// src/effects/Noctiluca.tsx
var le = w({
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
function U({ follow: e = "current", trail: t = "swell", strength: n = 1, size: r = 1, density: i = 1, className: a, allowTouch: o, allowReducedMotion: l, demo: u, still: p }) {
	let m = c(null), h = v(m, {
		follow: e,
		trail: t,
		allowTouch: o,
		allowReducedMotion: l,
		demo: u,
		still: p
	});
	ce(m, h && !u && !p, "swell", 4);
	let g = s(() => ({
		"--nf-noctiluca-dots-a": H(293, Math.round(130 * i), 3, [.9, 2.4]),
		"--nf-noctiluca-dots-b": H(409, Math.round(150 * i), 11, [.7, 1.8]),
		"--nf-effect-strength": n,
		"--nf-effect-size": r
	}), [
		i,
		n,
		r
	]);
	return /* @__PURE__ */ f("div", {
		ref: m,
		className: [
			"nf-effect",
			"nf-noctiluca",
			a
		].filter(Boolean).join(" "),
		style: g,
		"data-enabled": h || void 0,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ d("div", { className: "nf-noctiluca__afterglow" }),
			/* @__PURE__ */ d("div", { className: "nf-noctiluca__glow" }),
			/* @__PURE__ */ d("div", { className: "nf-noctiluca__plankton" })
		]
	});
}
var ue = D({
	name: "noctiluca",
	title: "Noctiluca",
	nameJa: "夜光虫",
	description: "ポインタがかき混ぜた水が光る。",
	component: U,
	params: le,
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
}), de = w({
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
function W({ follow: e = "swell", strength: t = 1, size: n = 1, density: r = 1, className: i, allowTouch: a, allowReducedMotion: o, demo: l, still: u }) {
	let p = c(null), m = v(p, {
		follow: e,
		allowTouch: a,
		allowReducedMotion: o,
		demo: l,
		still: u
	});
	ce(p, m && !l && !u, "swell", 5);
	let h = s(() => ({
		"--nf-komorebi-flecks": H(331, Math.round(46 * r), 7, [3, 11]),
		"--nf-komorebi-leaves": H(467, 38, 19, [10, 26]),
		"--nf-effect-strength": t,
		"--nf-effect-size": n
	}), [
		r,
		t,
		n
	]);
	return /* @__PURE__ */ f("div", {
		ref: p,
		className: [
			"nf-effect",
			"nf-komorebi",
			i
		].filter(Boolean).join(" "),
		style: h,
		"data-enabled": m || void 0,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ d("div", { className: "nf-komorebi__leaves" }),
			/* @__PURE__ */ d("div", { className: "nf-komorebi__light" }),
			/* @__PURE__ */ d("div", { className: "nf-komorebi__flecks" })
		]
	});
}
var fe = D({
	name: "komorebi",
	title: "Komorebi",
	nameJa: "木漏れ日",
	description: "葉の影ごしの光がポインタを追う。dark では窯の灯り。",
	component: W,
	params: de,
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
}), G = w({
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
}), pe = 1400, K = .1, me = .9, he = .9, q = 30, ge = { last: -Infinity }, _e = 2600, ve = .18, ye = (e) => Math.tan(Math.max(-Math.PI / 4, Math.min(Math.PI / 4, e)));
function be(e, t, n, r, i, a = performance.now()) {
	let o = ye(i), s = t * (.06 + Math.random() * .18), c = n ? n.x - o * (n.y - s) + (Math.random() - .5) * e * .1 : e * (.1 + Math.random() * .8), l = Array.from({ length: 5 }, () => [
		(Math.random() - .5) * e * .35,
		(Math.random() - .3) * t * .2,
		60 + Math.random() * 140
	]), u = Math.random() < .6 ? [0, 110 + Math.random() * 90] : [0], d;
	if (n) {
		let e = {
			x: n.x + (Math.random() - .5) * 90,
			y: Math.min(t, n.y + 10 + Math.random() * 50)
		};
		d = Se({
			x: c,
			y: s
		}, e, r, !0);
	} else if (Math.random() < .4) {
		let n = t * (.35 + Math.random() * .3);
		d = Se({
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
function xe(e, t, n, r) {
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
function Se(e, t, n, r) {
	let i = xe(e, t, 6, .22), a = [], o = Math.round(n * (r ? 5 : 3));
	for (let n = 0; n < o; n++) {
		let n = i[Math.floor((.15 + Math.random() * .6) * i.length)], r = Math.hypot(t.x - e.x, t.y - e.y) * (.15 + Math.random() * .3), o = t.x - e.x, s = Math.atan2(t.y - e.y, o) + (Math.random() < .5 ? -1 : 1) * (.4 + Math.random() * .6);
		a.push(xe(n, {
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
function J({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...o }) {
	let s = E(G, o), l = c(null), u = c([]), f = c(null), p = c(null), m = c(null), [h, g] = j(l, {
		count: 0,
		follow: s.interaction ? s.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: r,
		still: i,
		create: () => void 0,
		update: () => !0,
		draw: () => {},
		after: (e, t) => {
			f.current = t;
			let n = `${Math.round(t.width)}x${Math.round(t.height)}|${s.branches}|${t.light.angle}`;
			if (t.still && p.current?.key !== n) {
				let e = be(t.width, t.height, {
					x: t.width * .7,
					y: t.height * .6
				}, s.branches, t.light.angle, 0);
				e.pulses = [0], p.current = {
					...e,
					key: n
				};
			}
			let i = t.still && p.current ? p.current.t0 + q : performance.now(), a = t.duration(s.motion) * he, o = (e, t) => e.pulses.reduce((n, r) => {
				let a = i - e.t0 - r;
				return a < 0 ? n : Math.max(n, a < q ? a / q : Math.exp(-(a - q) / t));
			}, 0), c = t.color(s.color), l = F(c, 0), d = t.still && p.current ? [p.current] : u.current = u.current.filter((e) => i - e.t0 < e.pulses[e.pulses.length - 1] + a * 7);
			if (r) {
				let e = [...d].reverse().find((e) => e.bolt);
				e && (m.current = e), m.current && !d.includes(m.current) && d.unshift(m.current);
			}
			for (let n of d) {
				let i = o(n, a);
				if (i > .002) {
					let r = Math.max(t.width, t.height) * .5;
					e.globalAlpha = K * s.intensity * i * .5, e.drawImage(l, n.cx - r, n.cy - r, r * 2, r * 2);
					for (let [t, r, a] of n.lumps) e.globalAlpha = K * s.intensity * i * .1, e.drawImage(l, n.cx + t - a, n.cy + r - a, a * 2, a * 2);
				}
				if (n.bolt) {
					let t = r && n === m.current ? Math.max(o(n, a * 1.8), ve) : o(n, a * 1.8);
					if (t < .002) continue;
					let i = me * s.intensity * t * (n.bolt.near ? 1 : .5);
					e.strokeStyle = c, e.lineJoin = "round", e.lineCap = "round";
					let l = (t, n, r) => {
						e.globalAlpha = r, e.lineWidth = n, e.beginPath(), t.forEach((t, n) => n ? e.lineTo(t.x, t.y) : e.moveTo(t.x, t.y)), e.stroke();
					}, u = n.bolt.near ? 1 : .6;
					l(n.bolt.main, 10 * u, i * .16);
					for (let e of n.bolt.branches) l(e, .9 * u, i * .55);
					l(n.bolt.main, 2.2 * u, i);
				}
			}
			return !t.still && d.some((e) => e !== m.current || i - e.t0 < e.pulses[e.pulses.length - 1] + a * 7);
		}
	}), { frequency: _, branches: v, interaction: y } = s;
	return a(() => {
		let e = l.current;
		if (!e || !h || i) return;
		let a = (t) => {
			let n = performance.now();
			if (n - ge.last < pe) return;
			ge.last = n;
			let { width: r, height: i } = e.getBoundingClientRect(), a = f.current;
			u.current.push(be(r, i, t ?? (y && a?.pointer.active ? a.pointer : void 0), v, a?.light.angle ?? 0)), g.current?.wake();
		}, o, s = L({
			mean: r ? _e : 9e3 - _ * 6800,
			min: pe,
			onEvent: () => {
				a(o), o = void 0;
			}
		});
		s.start(), r && s.fire();
		let c = y ? I(e, {
			allowTouch: t,
			allowReducedMotion: n,
			onRipple: (e) => {
				o = e, s.fire() || (o = void 0);
			}
		}) : void 0, d = new IntersectionObserver(([e]) => e.isIntersecting ? s.start() : s.stop());
		return d.observe(e), () => {
			s.stop(), c?.(), d.disconnect();
		};
	}, [
		h,
		i,
		r,
		_,
		v,
		y,
		t,
		n,
		g
	]), /* @__PURE__ */ d("div", {
		ref: l,
		className: [
			"nf-effect",
			"nf-inazuma",
			e
		].filter(Boolean).join(" "),
		"data-enabled": h || void 0,
		"aria-hidden": "true"
	});
}
var Ce = D({
	name: "inazuma",
	title: "Inazuma",
	nameJa: "稲妻",
	description: "遠くの雲間がときどき光り、ポインタの近くに稲光が走る。",
	component: J,
	params: G,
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
		alpha: K * e.intensity
	}, {
		role: e.color,
		alpha: me * e.intensity
	}],
	theme: "ocean",
	bestMode: "dark",
	primitives: [
		"particleField",
		"ambientTimer",
		"pointerFollow",
		"pointerRipple"
	]
}), we = w({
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
}), Te = 1900, Ee = 700, De = 120, Oe = .45;
function ke({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let o = E(we, a), s = c(null), l, u, f = !1, [p] = j(s, {
		count: (e) => Math.min(Ee, e.width * e.height / Te * o.density),
		follow: o.interaction ? o.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: r,
		still: i,
		create: (e, t) => {
			let n = Math.random() ** 1.6, r = (.8 + n * 2.6) * o.size;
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
			f = t.mode === "light", l = F(t.color(f ? "surface" : o.color), .35), u = f ? F(t.color(o.color), .1) : void 0;
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t;
			if (e.phase += n * (.6 + e.depth * .5), o.interaction && r.active) {
				let t = e.x - r.x, i = e.y - r.y, a = Math.hypot(t, i) || 1, o = De * (.6 + e.depth * .6);
				if (a < o) {
					let s = (1 - a / o) ** 2;
					e.vx += t / a * s * 900 * n + r.vx * s * 2.2 * n, e.vy += i / a * s * 500 * n + r.vy * s * 1.2 * n;
				}
			}
			let i = Math.exp(-n * 1.6);
			e.vx *= i, e.vy *= i;
			let a = (16 + e.depth * 46) * o.speed, s = o.wind * 70 * (.5 + e.depth) * o.speed;
			return e.x += (s + Math.cos(e.phase) * e.sway * .6 + e.vx) * n, e.y += (a + e.vy) * n, e.x < -40 ? e.x += t.width + 80 : e.x > t.width + 40 && (e.x -= t.width + 80), e.y < t.height + e.r * 3 && e.y > -t.height;
		},
		draw: (e, t) => {
			if (!l) return;
			let n = (.4 + t.depth * .6) * o.opacity, r = t.r * 2.4;
			if (u) {
				e.globalAlpha = n * Oe;
				let i = r * 1.35;
				e.drawImage(u, t.x - i, t.y - i + .5, i * 2, i * 2), e.globalAlpha = Math.min(1, n * 1.3);
			} else e.globalAlpha = n;
			e.drawImage(l, t.x - r, t.y - r, r * 2, r * 2);
		}
	});
	return /* @__PURE__ */ d("div", {
		ref: s,
		className: [
			"nf-effect",
			"nf-yuki",
			e
		].filter(Boolean).join(" "),
		"data-enabled": p || void 0,
		"aria-hidden": "true"
	});
}
var Ae = D({
	name: "yuki",
	title: "Yuki",
	nameJa: "雪",
	description: "大きさと速さの違う雪。ポインタの周りで風に流れる。",
	component: ke,
	params: we,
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
		alpha: e.opacity * Oe
	}] : [{
		role: e.color,
		alpha: e.opacity
	}],
	gallery: {
		theme: "base",
		mode: "dark"
	},
	primitives: ["particleField", "pointerFollow"]
}), Y = w({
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
}), je = 2200, Me = 500, Ne = 10, Pe = [
	0,
	.16,
	.32
], Fe = 1.6, Ie = (e) => e === "light" ? 1.4 : 1, Le = (e) => {
	let t = Math.sin(e * .41) * .5 + Math.sin(e * .17 + 1.3) * .35 + Math.sin(e * .07 + 4) * .15;
	return .2 + .8 * Math.min(1, Math.max(0, t * .5 + .55));
};
function Re({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...o }) {
	let s = E(Y, o), l = c(null), u = c([]), f = s.angle * Math.PI / 180, p = {
		x: Math.sin(f),
		y: Math.cos(f)
	}, [m, h] = j(l, {
		count: (e) => Math.min(Me, e.width * e.height / je * s.density),
		follow: !1,
		allowTouch: t,
		allowReducedMotion: n,
		still: i,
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
			e.strokeStyle = t.color(s.color), e.lineCap = "round";
		},
		update: (e, t) => {
			let n = (560 + e.depth * 720) * s.speed * t.dt;
			return e.x += p.x * n, e.y += p.y * n, e.y < t.height + 60;
		},
		draw: (e, t, n) => {
			let r = s.intermittent ? Le(n.time) : 1, i = Math.min(1, (r - t.k) * 6);
			if (i <= 0) return;
			let a = (10 + t.depth * 24) * s.length;
			e.globalAlpha = Math.min(1, (.3 + t.depth * .7) * s.opacity * i * Ie(n.mode)), e.lineWidth = .6 + t.depth * .8, e.beginPath(), e.moveTo(t.x, t.y), e.lineTo(t.x - p.x * a, t.y - p.y * a), e.stroke();
		},
		after: (e, t) => {
			let n = performance.now(), r = t.duration(s.motion) * Ne, i = u.current = u.current.filter((e) => n - e.t0 < r * 1.4);
			e.strokeStyle = t.color(s.color), e.lineWidth = 1;
			for (let a of i) for (let i of Pe) {
				let o = (n - a.t0) / r - i;
				if (o <= 0 || o >= 1) continue;
				let c = (6 + (1 - (1 - o) ** 3) * 90) * a.scale;
				e.globalAlpha = (1 - o) ** 2 * Math.min(1, s.opacity * Fe * Ie(t.mode)) * (1 - i), e.beginPath(), e.ellipse(a.x, a.y, c, c * .4, 0, 0, Math.PI * 2), e.stroke();
			}
			return i.length > 0;
		}
	}), g = s.puddle, _ = s.ripple;
	return a(() => {
		let e = l.current;
		if (!e || !m || i) return;
		let a = (e, t, n) => {
			u.current.push({
				x: e,
				y: t,
				t0: performance.now(),
				scale: n
			}), h.current?.wake();
		}, o = _ ? I(e, {
			allowTouch: t,
			allowReducedMotion: n,
			onRipple: ({ x: e, y: t }) => a(e, t, 1)
		}) : void 0, s = g > 0 ? L({
			mean: (r ? 900 : 2600) / g,
			min: 280,
			onEvent: () => {
				let { width: t, height: n } = e.getBoundingClientRect();
				a(Math.random() * t, n * (.45 + Math.random() * .5), .35 + Math.random() * .35);
			}
		}) : void 0;
		s?.start();
		let c = new IntersectionObserver(([e]) => e.isIntersecting ? s?.start() : s?.stop());
		return c.observe(e), () => {
			o?.(), s?.stop(), c.disconnect();
		};
	}, [
		m,
		i,
		r,
		g,
		_,
		t,
		n,
		h
	]), /* @__PURE__ */ d("div", {
		ref: l,
		className: [
			"nf-effect",
			"nf-shigure",
			e
		].filter(Boolean).join(" "),
		"data-enabled": m || void 0,
		"aria-hidden": "true"
	});
}
var ze = D({
	name: "shigure",
	title: "Shigure",
	nameJa: "時雨",
	description: "細い雨筋と、押した場所に広がる波紋。",
	component: Re,
	params: Y,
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
		alpha: Math.min(1, e.opacity * Fe * Ie(t))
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
}), Be = w({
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
}), X = Math.PI * 2, Ve = .4, He = 2.6, Ue = (e) => e === "light" ? 1.6 : 1, Z = 40, We = (e) => {
	let t = (e) => e * e * (3 - 2 * e);
	return e < .18 ? t(e / .18) : e < .55 ? 1 - t((e - .18) / .37) : 0;
};
function Ge({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let o = E(Be, a), s = c(null), l, u, f = {
		r: 0,
		psi: 0
	}, p = [], [m] = j(s, {
		count: o.count,
		follow: o.motion,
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
			let n = t.color(o.color);
			l = F(n, .02), u = F(n, .45);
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
			let i = o.sync * 1.6 * f.r * Math.sin(f.psi - e.phase * X);
			e.phase = (e.phase + n * (e.rate / o.blink + i / X)) % 1, e.phase < 0 && (e.phase += 1), e.glow = t.still ? .3 + (e.rate - .85) / .3 * .7 : We(e.phase), e.turn += (Math.random() - .5) * n * 6, e.turn *= Math.exp(-n * 1.5), e.heading += e.turn * n;
			let a = 16 * o.speed, s = Math.cos(e.heading) * a, c = Math.sin(e.heading) * a * .7;
			if (o.attraction > 0 && r.active) {
				e.orbit += n * (.35 + o.speed * .3);
				let t = r.x + Math.cos(e.orbit) * e.orbitR - e.x, i = r.y + Math.sin(e.orbit) * e.orbitR * .7 - e.y, a = Math.hypot(t, i) || 1, l = Math.min(a * .9, 70 * (.5 + o.speed)) * o.attraction;
				s = s * (1 - o.attraction * .6) + t / a * l, c = c * (1 - o.attraction * .6) + i / a * l;
			}
			e.x < Z && (s += (Z - e.x) * .8), e.x > t.width - Z && (s -= (e.x - t.width + Z) * .8), e.y < Z && (c += (Z - e.y) * .8), e.y > t.height - Z && (c -= (e.y - t.height + Z) * .8);
			let l = Math.min(1, n * 1.4);
			return e.vx += (s - e.vx) * l, e.vy += (c - e.vy) * l, e.x += e.vx * n, e.y += e.vy * n, !0;
		},
		draw: (e, t, n) => {
			if (!l || !u) return;
			let r = t.glow * S(n.light), i = 22 * o.size * (.6 + .4 * r);
			e.globalAlpha = Math.min(1, Ve * r * o.opacity * Ue(n.mode)), e.drawImage(l, t.x - i, t.y - i, i * 2, i * 2);
			let a = He * o.size;
			e.globalAlpha = (.12 + .88 * r) * o.opacity, e.drawImage(u, t.x - a, t.y - a, a * 2, a * 2);
		}
	});
	return /* @__PURE__ */ d("div", {
		ref: s,
		className: [
			"nf-effect",
			"nf-hotaru",
			e
		].filter(Boolean).join(" "),
		"data-enabled": m || void 0,
		"aria-hidden": "true"
	});
}
var Ke = D({
	name: "hotaru",
	title: "Hotaru",
	nameJa: "蛍",
	description: "ゆっくり明滅しながら漂い、ポインタに寄ってくる光。",
	component: Ge,
	params: Be,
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
		alpha: Math.min(1, Ve * e.opacity * Ue(t))
	}, ...He * e.size >= 3 ? [{
		role: e.color,
		alpha: e.opacity
	}] : []],
	theme: "ocean",
	bestMode: "dark",
	primitives: ["particleField", "pointerFollow"]
}), qe = w({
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
}), Je = 4200, Ye = 320, Xe = 140;
function Ze(e) {
	e.beginPath(), e.moveTo(0, 0), e.bezierCurveTo(.25, -.42, .78, -.4, .94, -.12), e.lineTo(.84, 0), e.lineTo(.94, .12), e.bezierCurveTo(.78, .4, .25, .42, 0, 0), e.closePath();
}
function Qe({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let o = E(qe, a), s = c(null), [l] = j(s, {
		count: (e) => Math.min(Ye, e.width * e.height / Je * o.density),
		follow: o.interaction ? o.motion : !1,
		allowTouch: t,
		allowReducedMotion: n,
		demo: r,
		still: i,
		create: (e, t) => {
			let n = Math.random() ** 1.3, r = Math.min(e.width, Math.abs(o.wind) * e.height * 1.2);
			return {
				x: t ? Math.random() * e.width : Math.random() * (e.width + r) - (o.wind >= 0 ? r : 0),
				y: t ? Math.random() * e.height : -20 - Math.random() * 40,
				depth: n,
				len: (9 + n * 11) * o.size,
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
			e.fillStyle = t.color(o.color);
		},
		update: (e, t) => {
			let { dt: n, pointer: r } = t, i = o.flutter;
			if (e.phase += n * (.8 + e.depth * .6), e.angle += e.spin * n * (.4 + i), e.flip += e.flipRate * n * (.3 + i), o.interaction && r.active) {
				let t = e.x - r.x, i = e.y - r.y, a = Math.hypot(t, i) || 1;
				if (a < Xe) {
					let o = (1 - a / Xe) ** 2;
					e.vx += (r.vx * 2.4 - i / a * 220 + t / a * 160) * o * n, e.vy += (r.vy * 2.4 + t / a * 220 + i / a * 100 - 120) * o * n, e.spin += (Math.random() - .5) * o * 6 * n;
				}
			}
			let a = Math.exp(-n * 1.2);
			e.vx *= a, e.vy *= a;
			let s = Math.abs(Math.cos(e.flip)), c = (22 + e.depth * 34) * o.speed * (.55 + .45 * (1 - s)), l = o.wind * 90 * (.5 + e.depth) * o.speed, u = Math.sin(e.phase) * 18 * i;
			return e.x += (l + u + e.vx) * n, e.y += (c + e.vy) * n, e.x < -t.width * .4 - 40 || e.x > t.width * 1.4 + 40 ? !1 : e.y < t.height + 40 && e.y > -t.height;
		},
		draw: (e, t) => {
			let n = Math.cos(t.flip);
			e.globalAlpha = (.45 + t.depth * .55) * o.opacity * (n < 0 ? .75 : 1), e.save(), e.translate(t.x, t.y), e.rotate(t.angle), e.scale(t.len, t.len * Math.max(.15, Math.abs(n))), Ze(e), e.fill(), e.restore();
		}
	});
	return /* @__PURE__ */ d("div", {
		ref: s,
		className: [
			"nf-effect",
			"nf-hanafubuki",
			e
		].filter(Boolean).join(" "),
		"data-enabled": l || void 0,
		"aria-hidden": "true"
	});
}
var $e = D({
	name: "hanafubuki",
	title: "Hanafubuki",
	nameJa: "花吹雪",
	description: "風に舞う花びら。ポインタの風で巻き上がる。",
	component: Qe,
	params: qe,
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
}), et = w({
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
}), tt = [[-.05, 1], [.4, .5]], nt = [
	[-.4, .08],
	[-.12, .14],
	[.22, .2]
], rt = .7, it = {
	light: 1.2,
	dark: 1
}, at = 24, ot = .6, st = .9, ct = 1.2, lt = (e, t, n) => {
	if (!/^#[0-9a-f]{6}$/i.test(e) || !/^#[0-9a-f]{6}$/i.test(t)) return e;
	let r = (e, t) => parseInt(e.slice(1 + t * 2, 3 + t * 2), 16);
	return "#" + [
		0,
		1,
		2
	].map((i) => Math.round(r(e, i) * (1 - n) + r(t, i) * n).toString(16).padStart(2, "0")).join("");
}, ut = (e) => e === "light" ? "surface" : "effect-sunlight", Q = (e, t) => /^#[0-9a-f]{6}$/i.test(e) ? `${e}${Math.round(Math.min(1, Math.max(0, t)) * 255).toString(16).padStart(2, "0")}` : e;
function dt({ className: e, allowTouch: t, allowReducedMotion: n, demo: r, still: i, ...a }) {
	let o = E(et, a), s = c(null), l = (e, t) => t.color(e), u = te(s, {
		allowTouch: t,
		allowReducedMotion: n,
		still: i,
		amplitude: o.amplitude,
		amplitudeY: o.amplitude * .6,
		wavelengthY: 180 * o.scale,
		wavelength: 44 * o.scale,
		speed: o.speed * (r ? 1.2 : 1),
		profile: (e) => {
			let t = Math.abs(e - o.horizon) / Math.max(.05, o.band);
			return Math.max(0, 1 - t * t);
		},
		source: (e, t) => {
			let n = t.height * o.horizon, r = t.height * o.band / 2, i = e.createLinearGradient(0, n - r, 0, Math.min(t.height, n + r)), a = lt(l(o.color, t), l("effect-ember", t), o.warmth), s = Math.min(1, o.opacity * it[t.mode]);
			for (let [e, t] of [
				[0, 0],
				[.2, .12],
				[.38, .5],
				[.55, .92],
				[.65, 1],
				[.78, .6],
				[.9, .18],
				[1, 0]
			]) i.addColorStop(e, Q(a, s * t));
			e.fillStyle = i, e.fillRect(0, n - r, t.width, 2 * r);
			let c = l(ut(t.mode), t), u = S(t.light), d = Math.sin(t.light.angle), f = t.width / at;
			for (let [t, i] of nt) {
				let a = n + t * r, s = Math.max(2, i * r), l = e.createLinearGradient(0, a - s, 0, a + s);
				l.addColorStop(0, Q(c, 0)), l.addColorStop(.5, Q(c, Math.min(1, o.opacity * rt))), l.addColorStop(1, Q(c, 0)), e.fillStyle = l;
				for (let t = 0; t < at; t++) {
					let n = (t + .5) / at;
					e.globalAlpha = u * (1 - ot * Math.abs(d) * (d >= 0 ? n : 1 - n)), e.fillRect(t * f, a - s, f + .5, 2 * s);
				}
				e.globalAlpha = 1;
			}
			e.fillStyle = l(o.lines, t);
			for (let [i, a] of tt) {
				let s = n + i * r;
				s < 0 || s > t.height || (e.globalAlpha = Math.min(1, o.opacity * st * a), e.fillRect(0, Math.round(s), t.width, 1));
			}
			if (o.mirage) {
				e.globalAlpha = Math.min(1, o.opacity * ct) * u, e.fillStyle = l("effect-sunlight", t);
				let i = n + r * .18, a = Math.max(2, r * .1);
				for (let n = -40; n < t.width; n += 260) e.fillRect(n + 30, i, 180, a);
			}
			e.globalAlpha = 1;
		}
	});
	return /* @__PURE__ */ d("div", {
		ref: s,
		className: [
			"nf-effect",
			"nf-kagerou",
			e
		].filter(Boolean).join(" "),
		"data-enabled": u || void 0,
		"aria-hidden": "true"
	});
}
var ft = D({
	name: "kagerou",
	title: "Kagerou",
	nameJa: "陽炎",
	description: "地平の上の空気が揺らぎ、線がゆがむ。逃げ水も。",
	component: dt,
	params: et,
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
			alpha: Math.min(1, e.opacity * it[t]) * (1 - e.warmth)
		},
		{
			role: "effect-ember",
			alpha: Math.min(1, e.opacity * it[t]) * e.warmth
		},
		{
			role: ut(t),
			alpha: Math.min(1, e.opacity * rt)
		},
		{
			role: e.lines,
			alpha: Math.min(1, e.opacity * st)
		},
		...e.mirage ? [{
			role: "effect-sunlight",
			alpha: Math.min(1, e.opacity * ct)
		}] : []
	],
	theme: "base",
	bestMode: "light",
	gallery: {
		theme: "base",
		mode: "light"
	},
	primitives: ["displacementField"]
}), pt = "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }", mt = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nout vec4 o;\nuniform vec2 uRes;\nuniform float uTime;\nuniform float uRise;\nuniform float uDpr;\nuniform sampler2D uImg;\nuniform vec2 uImgSize;\nuniform vec3 uPage;   // the page's ground (the top edge blends into it)\nuniform vec3 uWarm;   // warm color of the light motes\n\n// the beam's place (share of x, top edge → bottom edge): the beam in the bundled photo\nconst float BEAM_TOP = 0.515;\nconst float BEAM_BOTTOM = 0.43;\n\nfloat hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat noise2(vec2 p){\n  vec2 i = floor(p), f = fract(p);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x),\n             mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);\n}\nfloat fbm(vec2 p){\n  float v = 0.0, a = 0.5;\n  for (int i = 0; i < 4; i++) { v += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; }\n  return v;\n}\n\n// the photo covers the field (sides cut when wider; when taller the bottom is cut, the surface stays at the top)\nvec2 cover(vec2 uv){\n  float ca = uRes.x / uRes.y, ia = uImgSize.x / uImgSize.y;\n  vec2 s = ca > ia ? vec2(1.0, ia / ca) : vec2(ca / ia, 1.0);\n  return vec2((1.0 - s.x) * 0.5, 0.0) + uv * s;\n}\n\n// warm light motes: out-of-focus round lights that sink slowly, sway and twinkle\nfloat bokeh(vec2 px, float cell, float fall, float size, float density, float seed, float soft, float t){\n  vec2 g = (px - vec2(sin(t * 0.07 + seed) * cell * 0.3, t * fall * cell)) / cell;\n  vec2 id = floor(g);\n  vec2 f = fract(g);\n  float h = hash21(id + seed);\n  if (h > density) return 0.0;\n  vec2 pos = vec2(hash21(id + seed + 1.3), hash21(id + seed + 2.7)) * 0.6 + 0.2;\n  float s = size * mix(0.6, 1.5, hash21(id + seed + 4.1)) * uDpr;\n  float d = length((f - pos) * cell);\n  float twinkle = 0.5 + 0.5 * sin(t * (0.3 + h * 0.9) + h * 50.0);\n  return smoothstep(s, s * soft, d) * twinkle;\n}\n\nvoid main(){\n  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);\n  vec2 px = uv * uRes;\n  float t = uTime;\n  float ia = uImgSize.x / uImgSize.y;\n\n  // --- ripples: the photo bends a little, more near the surface\n  float nearTop = 1.0 - smoothstep(0.0, 0.55, uv.y);\n  vec2 q = uv * vec2(uRes.x / uRes.y, 1.0);\n  vec2 w = vec2(fbm(q * vec2(2.5, 5.0) + vec2(t * 0.05, t * 0.03)),\n                fbm(q * vec2(2.5, 5.0) + vec2(4.7 - t * 0.04, 1.3 + t * 0.02))) - 0.5;\n  vec2 duv = uv + w * vec2(0.006, 0.01) * (0.35 + 1.3 * nearTop);\n  vec2 tc = cover(duv);\n\n  // --- the photo, edges softened a little\n  vec3 base = mix(texture(uImg, tc).rgb, textureLod(uImg, tc, 1.5).rgb, 0.3);\n\n  // --- glints: bright places twinkle, each on its own\n  float lum = dot(base, vec3(0.299, 0.587, 0.114));\n  float glint = smoothstep(0.2, 0.5, lum) * (1.0 - smoothstep(0.2, 0.5, tc.y));\n  float flick = 0.55 + 0.9 * noise2(tc * vec2(90.0, 45.0) + vec2(t * 0.8, -t * 0.6));\n  base *= 1.0 + glint * (flick - 1.0) * 0.9;\n\n  // --- glow: three reduced copies of the photo spread light out from the bright places\n  vec3 b1 = textureLod(uImg, tc, 3.0).rgb;\n  vec3 b2 = textureLod(uImg, cover(duv + w * 0.03), 5.0).rgb;\n  vec3 b3 = textureLod(uImg, cover(uv), 7.0).rgb;\n  // only the bright places (dark water is not lifted)\n  vec3 L = vec3(0.299, 0.587, 0.114);\n  vec3 glow = b1 * smoothstep(0.1, 0.35, dot(b1, L)) * 0.9\n            + b2 * smoothstep(0.07, 0.22, dot(b2, L)) * 1.3\n            + b3 * smoothstep(0.06, 0.16, dot(b3, L)) * 1.2;\n\n  // --- the beam: along the photo's beam, swaying slowly, breathing, with streaks flowing down\n  float by = smoothstep(0.25, 1.0, tc.y);\n  float bx = mix(BEAM_TOP, BEAM_BOTTOM, by) + sin(t * 0.13) * 0.006 + (fbm(vec2(tc.y * 3.0, t * 0.05)) - 0.5) * 0.025;\n  float bw = mix(0.018, 0.11, by);\n  float dx = (tc.x - bx) * ia;\n  float shaft = exp(-dx * dx / (bw * bw))\n              * smoothstep(0.2, 0.34, tc.y) * (1.0 - 0.6 * smoothstep(0.55, 1.0, tc.y));\n  shaft *= 0.6 + 0.6 * fbm(vec2(tc.y * 2.0 - t * 0.1, t * 0.07));\n  shaft *= 0.75 + 0.35 * noise2(vec2(dx * 35.0, tc.y * 3.0 - t * 0.15));\n  vec3 beamTone = textureLod(uImg, vec2(0.48, 0.45), 6.0).rgb;\n  beamTone = beamTone / max(max(beamTone.r, max(beamTone.g, beamTone.b)), 1e-3);\n\n  // --- motes: large blurred ones in front, small ones behind\n  float m = bokeh(px, 90.0 * uDpr, 0.05, 2.2, 0.28, 3.0, 0.15, t) * 0.7\n          + bokeh(px, 46.0 * uDpr, 0.08, 1.2, 0.3, 11.0, 0.3, t)\n          + bokeh(px, 170.0 * uDpr, 0.03, 6.0, 0.18, 29.0, 0.0, t) * 0.25;\n\n  // --- a tall (portrait, SP) field: the band's text runs far up it, so the beam and the motes fade from the band down\n  // (no lit pixel in the text boxes); 0 on a wide field (unchanged)\n  float tall = 1.0 - smoothstep(0.8, 1.2, uRes.x / uRes.y);\n  float band = tall * smoothstep(0.35, 0.6, uv.y);\n  shaft *= 1.0 - 0.6 * band;\n  m *= 1.0 - 0.85 * band;\n\n  vec3 col = base + glow * 0.5 + beamTone * shaft * 0.12;\n  col += uWarm * m * (0.18 + 0.9 * (shaft + glint * 2.0));\n\n  // --- amount of light (--nf-rise): dark while melted, the light returns as the words form\n  col *= mix(0.3, 1.0, uRise);\n  // top edge: blends from the page's ground. Bottom: sunk a little under the band's text\n  col = mix(uPage, col, smoothstep(0.0, 0.14, uv.y));\n  // (tall field: sunk more, from higher up)\n  col *= 1.0 - (0.35 + 0.15 * tall) * smoothstep(0.55 - 0.15 * tall, 1.0, uv.y);\n  // film grain\n  col += (hash21(px + fract(t * 7.0) * 113.0) - 0.5) * 0.03;\n  o = vec4(col, 1.0);\n}", ht = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nout vec4 o;\nuniform vec2 uRes;    // drawing size (px)\nuniform float uUnit;  // length unit: the scene's height (px)\nuniform float uDpr;\nuniform float uTime;\nuniform float uRise;  // 0 = melted (dim light), 1 = formed\nuniform vec3 uInk;    // water the light does not reach (near black)\nuniform vec3 uDeep;   // deep navy\nuniform vec3 uMid;    // blue of the light shafts\nuniform vec3 uHigh;   // light blue near the surface\nuniform vec3 uWhite;  // core of the light\nuniform float uAngle; // light angle (rad, --nf-light-angle): tilts the fan's center\nuniform float uGain;  // light strength (lightGain)\n\nfloat hash1(float x){ return fract(sin(x * 127.1) * 43758.5453); }\nfloat hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat noise1(float x){\n  float i = floor(x), f = fract(x);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(hash1(i), hash1(i + 1.0), f);\n}\nfloat noise2(vec2 p){\n  vec2 i = floor(p), f = fract(p);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x),\n             mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);\n}\nfloat fbm(vec2 p){\n  float v = 0.0, a = 0.5;\n  for (int i = 0; i < 4; i++) { v += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; }\n  return v;\n}\n\n// caustics: a net of thin light lines that drifts and changes shape\nfloat caustic(vec2 q, float t){\n  vec2 w = q + vec2(fbm(q * 0.7 + vec2(t * 0.06, 0.0)), fbm(q * 0.7 + vec2(7.3, -t * 0.05))) * 1.6;\n  float r1 = 1.0 - abs(noise2(w * 2.1) * 2.0 - 1.0);\n  float r2 = 1.0 - abs(noise2(w * 3.9 + 11.0 + t * 0.03) * 2.0 - 1.0);\n  return pow(r1, 7.0) * 0.75 + pow(r2, 10.0) * 0.55;\n}\n\n// one layer of marine snow: one particle per cell of the grid, sinking slowly and swaying\nfloat snow(vec2 px, float cell, float fall, float size, float density, float seed, float t){\n  vec2 g = (px - vec2(0.0, t * fall * cell)) / cell;\n  vec2 id = floor(g);\n  vec2 f = fract(g);\n  float h = hash21(id + seed);\n  if (h > density) return 0.0;\n  vec2 pos = vec2(hash21(id + seed + 1.3), hash21(id + seed + 2.7)) * 0.7 + 0.15;\n  pos.x += sin(t * 0.25 + h * 40.0) * 0.1;\n  float s = size * mix(0.6, 1.6, pow(hash21(id + seed + 4.1), 3.0)) * uDpr;\n  float d = length((f - pos) * cell);\n  float dot1 = smoothstep(s, s * 0.2, d);\n  float twinkle = 0.55 + 0.45 * sin(t * (0.4 + h * 1.3) + h * 60.0);\n  return dot1 * twinkle * (0.25 + 0.75 * pow(hash21(id + seed + 5.9), 2.0));\n}\n\n// maps brightness to the color steps: dark down to black, only the brightest to white\nvec3 ramp(float x){\n  vec3 c = uInk;\n  c = mix(c, uDeep, smoothstep(0.0, 0.14, x));\n  c = mix(c, uMid, smoothstep(0.1, 0.45, x));\n  c = mix(c, uHigh, smoothstep(0.42, 0.85, x));\n  c = mix(c, uWhite, smoothstep(0.8, 1.25, x));\n  return c;\n}\n\nvoid main(){\n  vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uRes;       // top to bottom\n  vec2 p = vec2(px.x - uRes.x * 0.5, px.y) / uUnit; // center = 0, the scene's height = 1\n  float t = uTime;\n  float light = mix(0.18, 1.0, uRise) * uGain;\n\n  // --- light shafts: a fan from the bright surface above the field\n  vec2 d = p - vec2(0.0, -0.6);\n  float dist = length(d);\n  float ang = atan(d.x, d.y) - uAngle;\n  // the surface's motion sways the shafts in bundles, more toward the bottom\n  ang += (noise1(t * 0.05) - 0.5) * 0.04\n       + (fbm(vec2(ang * 3.0, t * 0.045)) - 0.5) * 0.07\n       + (noise2(vec2(ang * 7.0, dist * 1.5 - t * 0.12)) - 0.5) * 0.03 * smoothstep(0.3, 1.5, dist);\n  float broad = fbm(vec2(ang * 4.0 + 3.0, t * 0.03));\n  float bundle = fbm(vec2(ang * 13.0, t * 0.05 + dist * 0.12));\n  float thread = noise2(vec2(ang * 42.0, t * 0.08 - dist * 0.25));\n  float shafts = smoothstep(0.42, 0.78, broad) * 0.55\n               + pow(smoothstep(0.42, 0.85, bundle), 1.6) * 0.75\n               + pow(smoothstep(0.5, 0.95, thread), 2.0) * 0.4 * exp(-dist * 0.8);\n  // each shaft's brightness breathes slowly\n  shafts *= 0.45 + 0.9 * fbm(vec2(ang * 9.0 - 5.0, t * 0.07));\n  float fan = exp(-ang * ang / (2.0 * 0.3 * 0.3));\n  // deep sea: the shafts darken downward (nearly gone at the scene's bottom)\n  float reach = exp(-max(p.y, 0.0) * 1.35);\n  float rays = shafts * fan * reach;\n\n  // --- the surface: the scene's top edge, finer farther away (seen at a slant from below)\n  float sy = max(p.y, 0.0);\n  float z = 1.0 / (0.16 + sy * 1.4);\n  vec2 q = vec2(p.x * z * 0.9, z * 1.8);\n  float caus = caustic(q, t);\n  float band = smoothstep(0.5, 0.0, sy);\n  float sun = exp(-p.x * p.x * 3.2) * exp(-sy * 3.2);\n  float core = exp(-(p.x * p.x * 6.0 + (sy + 0.03) * (sy + 0.03) * 60.0));\n  float surface = band * (0.05 + caus * (0.12 + 2.0 * sun)) + core * (0.6 + 1.4 * caus);\n\n  // --- the water: a little bluer at the top, black below\n  float water = exp(-sy * 2.2) * 0.1 * (0.5 + 0.5 * fan);\n\n  float lum = (water + rays * 0.8 + surface) * light;\n  // darker at the sides\n  lum *= 1.0 - 0.55 * smoothstep(0.35, 1.0, abs(vUv.x - 0.5) * 2.0);\n\n  // --- particles: brighter inside the shafts\n  float motes = snow(px, 16.0 * uDpr, 0.35, 0.7, 0.5, 1.0, t) * 0.55\n              + snow(px, 31.0 * uDpr, 0.22, 0.8, 0.45, 9.0, t) * 0.8\n              + snow(px, 67.0 * uDpr, 0.12, 1.2, 0.35, 23.0, t);\n  float litMotes = motes * (0.3 + 2.6 * (rays + surface * 0.6)) * mix(0.35, 1.0, uRise);\n\n  vec3 col = ramp(lum) + mix(uHigh, uWhite, 0.4) * litMotes * 1.2;\n  // a very weak grain that hides the banding of the color steps\n  col += (hash21(px + fract(t * 7.0) * 113.0) - 0.5) * (2.0 / 255.0);\n  o = vec4(col, 1.0);\n}", gt = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nout vec4 o;\nuniform vec2 uRes;\nuniform float uDpr;\nuniform float uTime;\nuniform float uRise;\nuniform vec3 uInk;    // the water (navy, near black)\nuniform vec3 uDeep;   // navy near the surface\nuniform vec3 uMid;    // blue of the light shaft\nuniform vec3 uHigh;   // light blue of the glow\nuniform vec3 uWhite;  // core of the light\nuniform vec3 uWarm;   // warm color of the glints\nuniform vec3 uPage;   // the page's ground (the top edge blends into it)\nuniform float uGlints; // 1 = the small lights round the source (balls, drops, discs); 0 = without them\n\nconst float A = 2.0;                 // the frame's aspect (width / height)\nconst vec2 SRC = vec2(0.515, 0.265); // the light source (place in the frame)\n\nfloat hash1(float x){ return fract(sin(x * 127.1) * 43758.5453); }\nfloat hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\nfloat noise1(float x){\n  float i = floor(x), f = fract(x);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(hash1(i), hash1(i + 1.0), f);\n}\nfloat noise2(vec2 p){\n  vec2 i = floor(p), f = fract(p);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x),\n             mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);\n}\nfloat fbm(vec2 p){\n  float v = 0.0, a = 0.5;\n  for (int i = 0; i < 4; i++) { v += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; }\n  return v;\n}\n\n// a 2:1 frame covering the field (too wide: the sides are cut; too tall: the bottom is cut; the top stays)\nvec2 frame(vec2 uv){\n  float ca = uRes.x / uRes.y;\n  vec2 s = ca > A ? vec2(1.0, A / ca) : vec2(ca / A, 1.0);\n  return vec2((1.0 - s.x) * 0.5, 0.0) + uv * s;\n}\n\n// the field of one ball of light (inverse square of the distance). sq squashes it across / down\nfloat ball(vec2 p, vec2 c, float r, vec2 sq){\n  vec2 d = (p - c) * vec2(A, 1.0) * sq;\n  return r * r / (dot(d, d) + 1e-6);\n}\n\n// glints around the source (metaballs): slowly circling balls whose fields add up, so near ones melt together\nfloat goo(vec2 p, float t){\n  float s = 0.0;\n  for (int i = 0; i < 14; i++) {\n    float fi = float(i);\n    float k = hash1(fi);\n    vec2 home = SRC + vec2((hash1(fi + 7.0) - 0.5) * mix(0.05, 0.11, k), -0.01 - k * 0.12);\n    vec2 drift = vec2(sin(t * (0.18 + 0.08 * hash1(fi + 2.0)) + fi * 2.1),\n                      cos(t * (0.22 + 0.08 * hash1(fi + 5.0)) + fi * 1.3)) * vec2(0.024, 0.008);\n    float r = mix(0.004, 0.009, hash1(fi + 3.0)) * mix(1.0, 0.6, k)\n            * (0.7 + 0.6 * noise1(t * 0.18 + fi * 4.0));\n    s += ball(p, home + drift, r, vec2(0.8, 3.2));\n  }\n  // two drops of light, stretched down, dripping from the surface\n  s += ball(p, vec2(0.512, 0.13 + sin(t * 0.15) * 0.008), 0.0045, vec2(2.6, 0.55));\n  s += ball(p, vec2(0.534, 0.145 + cos(t * 0.13) * 0.008), 0.004, vec2(2.2, 0.6));\n  return s;\n}\n\n// warm motes (bokeh): sink slowly, sway and twinkle\nfloat bokeh(vec2 px, float cell, float fall, float size, float density, float seed, float soft, float t){\n  vec2 g = (px - vec2(sin(t * 0.07 + seed) * cell * 0.3, t * fall * cell)) / cell;\n  vec2 id = floor(g);\n  vec2 f = fract(g);\n  float h = hash21(id + seed);\n  if (h > density) return 0.0;\n  vec2 pos = vec2(hash21(id + seed + 1.3), hash21(id + seed + 2.7)) * 0.6 + 0.2;\n  float s = size * mix(0.6, 1.5, hash21(id + seed + 4.1)) * uDpr;\n  float d = length((f - pos) * cell);\n  float twinkle = 0.5 + 0.5 * sin(t * (0.3 + h * 0.9) + h * 50.0);\n  return smoothstep(s, s * soft, d) * twinkle;\n}\n\nvoid main(){\n  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);\n  vec2 px = uv * uRes;\n  vec2 f = frame(uv);\n  float t = uTime;\n\n  // --- melt: a slow domain warp over everything, stronger near the surface\n  float nearTop = 1.0 - smoothstep(0.0, 0.5, f.y);\n  vec2 wq = f * vec2(3.0, 4.5);\n  vec2 warp = vec2(fbm(wq + vec2(t * 0.05, -t * 0.035)),\n                   fbm(wq + vec2(5.2 - t * 0.04, 1.7 + t * 0.05))) - 0.5;\n  vec2 g = f + warp * vec2(0.01, 0.016) * (0.4 + 1.2 * nearTop);\n\n  // --- water: navy near black, its shading drifts slowly\n  vec3 col = mix(uInk, uDeep, 0.25 * fbm(g * vec2(2.0, 3.0) + t * 0.012));\n\n  // --- surface: the top band. Ripples finer further away (up); only near the source they shine\n  float band = smoothstep(0.02, 0.1, g.y) * (1.0 - smoothstep(0.2, 0.3, g.y));\n  float persp = 1.0 / (0.06 + g.y);\n  vec2 rq = vec2((g.x - SRC.x) * A * persp * 1.8, persp * 4.5);\n  rq += vec2(fbm(rq * 0.35 + t * 0.05), fbm(rq * 0.35 + 9.0 - t * 0.04)) * 1.1;\n  float ridge = pow(1.0 - abs(noise2(rq + vec2(t * 0.08, 0.0)) * 2.0 - 1.0), 3.0)\n              * smoothstep(0.3, 0.7, noise2(rq * vec2(0.6, 0.3) + 4.0 - t * 0.03));\n  float sx = (g.x - SRC.x) * A;\n  float near = exp(-sx * sx / 0.06) * exp(-pow(max(SRC.y - g.y, 0.0), 2.0) / 0.01);\n  float ripple = ridge * band * (0.02 + 1.0 * near);\n  col += mix(uMid, uHigh, near) * ripple * 0.2;\n  // the band is faintly bright\n  col += uDeep * 0.5 * band * (0.6 + 0.6 * fbm(vec2(g.x * 5.0 - t * 0.02, g.y * 9.0)));\n\n  // --- glints: the melted balls and the ripple crests near the source join and part\n  float field = goo(g, t) * uGlints + ridge * near * band * 1.3;\n  float glint = smoothstep(0.55, 2.2, field);\n  float sheen = min(field, 2.5) * 0.14;\n\n  // --- core and glow: breathe slowly\n  float pulse = 0.85 + 0.3 * noise1(t * 0.12);\n  vec2 dc = (g - SRC) * vec2(A, 2.4);\n  float dd = dot(dc, dc);\n  float core = exp(-dd / 0.0016) * 0.75 * pulse;\n  float halo = (exp(-dd / 0.003) * 0.6 + exp(-dd / 0.025) * 0.4 + exp(-sqrt(dd) / 0.22) * 0.16) * pulse;\n\n  // --- shaft: from the source down to the left. It sways, its streaks flow, wider and fainter below\n  float by = clamp((g.y - SRC.y) / (1.0 - SRC.y), 0.0, 1.0);\n  float bx = mix(SRC.x, 0.39, by)\n           + (fbm(vec2(g.y * 2.2 - t * 0.035, t * 0.025)) - 0.5) * 0.04 * by\n           + sin(t * 0.11) * 0.004;\n  float bw = mix(0.03, 0.12, sqrt(by));\n  float dx = (g.x - bx) * A;\n  float shaft = exp(-dx * dx / (bw * bw))\n              * smoothstep(SRC.y - 0.04, SRC.y + 0.03, g.y)\n              * (1.0 - 0.75 * smoothstep(0.35, 1.0, g.y));\n  // a faint haze around the shaft\n  shaft += exp(-dx * dx / (bw * bw * 6.0)) * 0.3\n         * smoothstep(SRC.y - 0.02, SRC.y + 0.08, g.y) * (1.0 - 0.8 * smoothstep(0.3, 1.0, g.y));\n  shaft *= 0.65 + 0.5 * fbm(vec2(g.y * 1.6 - t * 0.07, t * 0.04));\n  shaft *= 0.75 + 0.4 * noise2(vec2(dx * 28.0, g.y * 2.5 - t * 0.12));\n\n  // --- blurred light on the far surface (upper right)\n  float smudge = 0.0;\n  smudge += exp(-pow((g.x - 0.935) * A / 0.07, 2.0) - pow((g.y - 0.058 + sin(t * 0.05) * 0.004) / 0.018, 2.0));\n  smudge += 0.45 * exp(-pow((g.x - 0.59) * A / 0.1, 2.0) - pow((g.y - 0.045) / 0.02, 2.0));\n  smudge += 0.3 * exp(-pow((g.x - 0.86) * A / 0.12, 2.0) - pow((g.y - 0.0) / 0.02, 2.0));\n  smudge *= 0.7 + 0.5 * fbm(vec2(g.x * 6.0 + t * 0.04, t * 0.03));\n\n  // --- warm bokeh discs drifting under the source\n  float disc = 0.0;\n  for (int i = 0; i < 4; i++) {\n    float fi = float(i);\n    vec2 c = SRC + vec2(-0.03 + hash1(fi + 11.0) * 0.05, 0.03 + hash1(fi + 13.0) * 0.05)\n           + vec2(sin(t * 0.09 + fi * 2.0), cos(t * 0.07 + fi * 3.0)) * 0.008;\n    vec2 d = (g - c) * vec2(A, 1.0);\n    float r = mix(0.004, 0.007, hash1(fi + 17.0));\n    disc += smoothstep(r, r * 0.55, length(d)) * (0.5 + 0.5 * sin(t * 0.4 + fi * 7.0));\n  }\n  disc *= uGlints;\n\n  // --- motes: large blurred ones in front, small ones behind\n  float m = bokeh(px, 90.0 * uDpr, 0.05, 2.0, 0.22, 3.0, 0.15, t) * 0.7\n          + bokeh(px, 46.0 * uDpr, 0.08, 1.1, 0.28, 11.0, 0.3, t)\n          + bokeh(px, 170.0 * uDpr, 0.03, 6.0, 0.14, 29.0, 0.0, t) * 0.2;\n\n  col += mix(uMid, uWhite, 0.15) * shaft * 0.4;\n  col += uHigh * halo * 0.5 + mix(uHigh, uWarm, 0.7) * sheen * 0.5;\n  col += uHigh * smudge * 0.22;\n  col += uWarm * glint * 0.5;\n  col += uWhite * core;\n  col += uWarm * disc * 0.35;\n  col += mix(uHigh, uWarm, 0.6) * m * (0.12 + 0.9 * (shaft + halo));\n\n  // --- amount of light (--nf-rise): dim while melted, back as it forms\n  col *= mix(0.3, 1.0, uRise);\n  // top edge: blends from the page's ground. Bottom: sunk a little (the text of the band over it)\n  col = mix(uPage, col, smoothstep(0.0, 0.1, uv.y));\n  col *= 1.0 - 0.3 * smoothstep(0.55, 1.0, uv.y);\n  // film grain\n  col += (hash21(px + fract(t * 7.0) * 113.0) - 0.5) * 0.025;\n  o = vec4(col, 1.0);\n}", _t = "nf-deep-water", vt = 16e5, yt = 1.5, bt = 42, xt = 2e4, St = {
	ink: (e) => V(e.rgb("surface"), .12),
	deep: (e) => V(e.rgb("surface"), 2),
	mid: (e) => B(V(e.rgb("inverse-primary"), 1.15), 2.6),
	high: (e) => B(e.rgb("primary"), 1.9),
	white: (e) => e.rgb("on-surface"),
	page: (e) => e.rgb("surface"),
	warm: (e) => e.rgb("effect-sunlight")
}, Ct = {
	ink: (e) => B(V(e.rgb("surface"), .5), 1.2),
	deep: (e) => B(V(e.rgb("surface-container-low"), .45), 1.3),
	mid: (e) => B(e.rgb("secondary-container"), 1.3),
	high: (e) => B(V(e.rgb("primary"), .8), 1.2),
	white: (e) => e.rgb("on-surface"),
	page: (e) => e.rgb("surface"),
	warm: (e) => B(e.rgb("effect-sunlight"), 3)
}, wt = [
	"uRes",
	"uUnit",
	"uDpr",
	"uTime",
	"uRise",
	"uAngle",
	"uGain",
	"uGlints",
	"uImg",
	"uImgSize",
	...Object.keys(St).map((e) => "u" + e[0].toUpperCase() + e.slice(1))
];
function $(e, t) {
	let n = parseFloat(getComputedStyle(e).getPropertyValue(t));
	return Number.isFinite(n) ? n : void 0;
}
function Tt(e) {
	let { pattern: t = "melt", src: n } = e;
	return /* @__PURE__ */ d(Et, {
		...e,
		pattern: t
	}, `${t} ${n ?? ""}`);
}
function Et({ pattern: e, src: t, rise: n, still: i, allowTouch: s, allowReducedMotion: u, glints: f = !0, className: p }) {
	let m = c(null), [h, g] = l(!1);
	o(() => {
		let e = m.current?.parentElement, t = () => {
			let t = e?.closest("[data-motion=\"paused\"]");
			g(!!t && t !== document.documentElement);
		};
		if (t(), typeof MutationObserver > "u") return;
		let n = new MutationObserver(t);
		for (let t = e; t && t !== document.documentElement; t = t.parentElement) n.observe(t, {
			attributes: !0,
			attributeFilter: ["data-motion"]
		});
		return () => n.disconnect();
	}, []);
	let _ = c(n);
	_.current = n;
	let v = c(f);
	v.current = f;
	let [y, b] = se(m, {
		maxPixels: vt,
		maxDpr: yt,
		maxFps: 30,
		allowTouch: s,
		allowReducedMotion: u,
		still: i || h,
		setup: (n) => {
			let r = m.current, i = (e, t) => {
				let r = n.createShader(e);
				if (n.shaderSource(r, t), n.compileShader(r), !n.getShaderParameter(r, n.COMPILE_STATUS)) throw Error(n.getShaderInfoLog(r) ?? "shader");
				return r;
			}, a = n.createProgram();
			if (n.attachShader(a, i(n.VERTEX_SHADER, pt)), n.attachShader(a, i(n.FRAGMENT_SHADER, {
				melt: gt,
				photo: mt,
				deep: ht
			}[e])), n.linkProgram(a), !n.getProgramParameter(a, n.LINK_STATUS)) throw Error("link");
			n.useProgram(a);
			let o = n.createBuffer();
			n.bindBuffer(n.ARRAY_BUFFER, o), n.bufferData(n.ARRAY_BUFFER, new Float32Array([
				-1,
				-1,
				1,
				-1,
				-1,
				1,
				1,
				1
			]), n.STATIC_DRAW);
			let s = n.getAttribLocation(a, "aPos");
			n.enableVertexAttribArray(s), n.vertexAttribPointer(s, 2, n.FLOAT, !1, 0, 0);
			let c = Object.fromEntries(wt.map((e) => [e, n.getUniformLocation(a, e)])), l = {
				prog: a,
				buf: o,
				tex: null,
				u: c,
				ready: e !== "photo",
				disposed: !1
			};
			if (r.toggleAttribute("data-ready", l.ready), e === "photo" && t) {
				let e = new Image();
				e.decoding = "async", new URL(t, location.href).origin !== location.origin && (e.crossOrigin = "anonymous"), e.onload = () => {
					if (l.disposed || n.isContextLost()) return;
					let t = n.createTexture();
					n.activeTexture(n.TEXTURE0), n.bindTexture(n.TEXTURE_2D, t), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, e), n.generateMipmap(n.TEXTURE_2D), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR_MIPMAP_LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), n.uniform1i(c.uImg, 0), n.uniform2f(c.uImgSize, e.naturalWidth, e.naturalHeight), l.tex = t, l.ready = !0, r.setAttribute("data-ready", ""), b.current?.redraw();
				}, e.src = t;
			}
			return l;
		},
		draw: (t, n, r) => {
			if (!n.ready) return;
			let i = m.current;
			if (!i) return;
			let a = n.u, o = _.current ?? $(i, "--nf-rise") ?? 1, s = $(i, "--nf-scene-unit") ?? r.height, c = x(i);
			t.viewport(0, 0, r.pixelWidth, r.pixelHeight), t.uniform2f(a.uRes, r.pixelWidth, r.pixelHeight), t.uniform1f(a.uUnit, Math.max(s, 1) * r.dpr), t.uniform1f(a.uDpr, r.dpr), t.uniform1f(a.uTime, bt + (r.still ? 0 : r.time)), t.uniform1f(a.uRise, Math.min(1, Math.max(0, o))), t.uniform1f(a.uGlints, +!!v.current), t.uniform1f(a.uAngle, c.angle), t.uniform1f(a.uGain, S(c));
			for (let [n, i] of Object.entries(e === "melt" ? Ct : St)) t.uniform3fv(a["u" + n[0].toUpperCase() + n.slice(1)], i(r));
			t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
		},
		dispose: (e, t) => {
			t.disposed = !0, e.deleteTexture(t.tex), e.deleteBuffer(t.buf), e.deleteProgram(t.prog);
		}
	});
	return a(() => {
		if (y !== "still" && y !== "idle") return;
		let e = requestAnimationFrame(() => b.current?.redraw());
		return () => cancelAnimationFrame(e);
	}, [
		y,
		n,
		f,
		b
	]), a(() => {
		let e = m.current;
		if (y !== "still" || n !== void 0 || !e || typeof MutationObserver > "u") return;
		let t = 0, i = 0, a = 0, o = null, s = () => {
			t && cancelAnimationFrame(t), t = 0;
		}, c = () => {
			s(), t = requestAnimationFrame(() => {
				t = 0, b.current?.redraw();
			});
		}, l = (n) => {
			t = 0;
			let s = o?.getAttribute(r);
			!(s === "rising" || s === "surface" && ($(e, "--nf-rise") ?? 1) < .999) || n - a > xt ? b.current?.redraw() : (n - i >= 1e3 / 30 - 4 && (i = n, b.current?.redraw()), t = requestAnimationFrame(l));
		}, u = (e) => {
			o = e, e.getAttribute("data-nf-rise") === "rising" ? t ||= (a = performance.now(), requestAnimationFrame(l)) : t && e.getAttribute("data-nf-rise") === "surface" || c();
		}, d = (t) => {
			t.propertyName === "--nf-rise" && t.target instanceof Element && t.target.contains(e) && c();
		}, f = new MutationObserver((t) => {
			for (let n of t) n.target instanceof Element && n.target.contains(e) && u(n.target);
		});
		f.observe(document.documentElement, {
			subtree: !0,
			attributes: !0,
			attributeFilter: [r]
		});
		let p = e.closest(`[${r}]`);
		return p && u(p), document.addEventListener("transitionend", d, !0), () => {
			s(), f.disconnect(), document.removeEventListener("transitionend", d, !0);
		};
	}, [
		y,
		n,
		b
	]), /* @__PURE__ */ d("div", {
		ref: m,
		className: [
			"nf-shinkai",
			_t,
			p
		].filter(Boolean).join(" "),
		"data-pattern": e,
		"aria-hidden": "true"
	});
}
// src/effects/registry.tsx
var Dt = {
	noctiluca: U,
	komorebi: W,
	inazuma: J,
	yuki: ke,
	shigure: Re,
	hotaru: Ge,
	hanafubuki: Qe,
	kagerou: dt
}, Ot = [
	ue,
	fe,
	Ce,
	Ae,
	ze,
	Ke,
	$e,
	ft
];
function kt(e) {
	return Ot.find((t) => t.name === e);
}
var At = "(prefers-color-scheme: dark)", jt = (e) => {
	let t = window.matchMedia(At);
	t.addEventListener("change", e);
	let n = new MutationObserver(e);
	return n.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["data-mode"]
	}), () => {
		t.removeEventListener("change", e), n.disconnect();
	};
}, Mt = () => {
	let e = document.documentElement.dataset.mode;
	return e === "light" || e === "dark" ? e : window.matchMedia(At).matches ? "dark" : "light";
};
function Nt() {
	let { theme: e, resolvedMode: n } = t(), r = u(jt, Mt, () => void 0), i = n ?? r;
	if (e.effect && !(e.effectModes.length < e.modes.length && !(i && e.effectModes.includes(i)))) return {
		name: e.effect,
		Component: Dt[e.effect],
		props: e.effectProps ?? {}
	};
}
function Pt() {
	let e = Nt();
	return e ? /* @__PURE__ */ d(e.Component, { ...e.props }) : null;
}
// src/effects/index.ts
var Ft = Tt;
export { Ft as DeepWater, Qe as Hanafubuki, Ge as Hotaru, J as Inazuma, dt as Kagerou, W as Komorebi, U as Noctiluca, p as POINTER_FOLLOW_OFF, Re as Shigure, Tt as Shinkai, Pt as ThemeEffect, ke as Yuki, L as ambientTimer, D as defineEffect, w as defineParams, ee as displacementField, Ot as effectCatalog, y as effectColorRoles, Dt as effects, kt as getEffectDefinition, F as glowSprite, qe as hanafubukiParams, Be as hotaruParams, G as inazumaParams, n as isMotionPaused, et as kagerouParams, de as komorebiParams, C as motionNames, m as motionOffQueries, le as noctilucaParams, T as paramDefaults, A as particleField, _ as pointerFollow, I as pointerRipple, B as saturate, Y as shigureParams, R as shimmer, i as subscribeMotionPaused, te as useDisplacementField, j as useParticleField, v as usePointerFollow, Nt as useThemeEffect, se as useWebglField, oe as webglField, E as withDefaults, we as yukiParams };
