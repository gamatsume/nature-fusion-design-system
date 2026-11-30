"use client";
import { i as e, n as t, r as n, t as r } from "./NatureTheme-ByFEGmok.js";
import { t as i } from "./modeScript-DXZjlQLC.js";
import { _ as a, a as o, c as s, d as c, f as l, g as u, h as d, i as f, l as p, m, n as h, o as g, p as _, r as v, s as y, t as b, u as x } from "./registry-Bm7agGAQ.js";
import { Children as S, Fragment as C, cloneElement as w, createContext as T, useCallback as ee, useContext as E, useEffect as D, useId as O, useLayoutEffect as k, useMemo as te, useRef as A, useState as j, useSyncExternalStore as ne } from "react";
import { Fragment as M, jsx as N, jsxs as P } from "react/jsx-runtime";
import { Button as F } from "@base-ui/react/button";
import { useRender as I } from "@base-ui/react/use-render";
import { mergeProps as L } from "@base-ui/react/merge-props";
import { Field as R } from "@base-ui/react/field";
import { Input as z } from "@base-ui/react/input";
import { Checkbox as B } from "@base-ui/react/checkbox";
import { RadioGroup as V } from "@base-ui/react/radio-group";
import { Radio as H } from "@base-ui/react/radio";
import { Select as U } from "@base-ui/react/select";
import { Accordion as W } from "@base-ui/react/accordion";
import { Tabs as G } from "@base-ui/react/tabs";
import { Dialog as K } from "@base-ui/react/dialog";
import { NavigationMenu as q } from "@base-ui/react/navigation-menu";
import { Toggle as re } from "@base-ui/react/toggle";
import { ToggleGroup as ie } from "@base-ui/react/toggle-group";
// src/components/_shared/cx.ts
var J = (...e) => e.filter(Boolean).join(" ") || void 0;
// src/components/Button/Button.tsx
function Y({ variant: t = "primary", size: n, className: r, ...i }) {
	let a = e("Button", n, "m");
	return /* @__PURE__ */ N(F, {
		...i,
		className: J("nf-button", r),
		"data-variant": t,
		"data-size": a
	});
}
// src/components/_shared/icons.tsx
var X = {
	width: 16,
	height: 16,
	viewBox: "0 0 16 16",
	fill: "none",
	"aria-hidden": !0
}, ae = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m3 8.5 3.2 3L13 4.5",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), oe = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M3.5 8h9",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round"
	})
}), Z = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m4 6 4 4 4-4",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), se = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m4 4 8 8M12 4l-8 8",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round"
	})
}), ce = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M9 3h4v4M13 3 7.5 8.5M11 9.5V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2.5",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), le = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M2.5 4.5h11M2.5 8h11M2.5 11.5h11",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round"
	})
}), ue = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m10 4-4 4 4 4",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), de = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m6 4 4 4-4 4",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), fe = (e) => /* @__PURE__ */ N("svg", {
	...X,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m4 10 4-4 4 4",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
});
// src/components/Link/Link.tsx
function pe({ render: e, external: t, className: n, children: r, ...i }) {
	return I({
		defaultTagName: "a",
		render: e,
		props: L({
			className: J("nf-link", n),
			...t ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			children: /* @__PURE__ */ P(M, { children: [r, t && /* @__PURE__ */ P(M, { children: [/* @__PURE__ */ N(ce, { className: "nf-link__external" }), /* @__PURE__ */ N("span", {
				className: "nf-visually-hidden",
				children: "（新しいタブで開く）"
			})] })] })
		}, i)
	});
}
// src/components/TextField/TextField.tsx
function me({ label: e, description: t, error: n, className: r, required: i, disabled: a, ...o }) {
	return /* @__PURE__ */ P(R.Root, {
		className: J("nf-field", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ P(R.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ N("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ N(z, {
				className: "nf-control",
				required: i,
				...o
			}),
			t && /* @__PURE__ */ N(R.Description, {
				className: "nf-field__description",
				children: t
			}),
			n ? /* @__PURE__ */ N(R.Error, {
				className: "nf-field__error",
				match: !0,
				children: n
			}) : /* @__PURE__ */ P(M, { children: [
				i && /* @__PURE__ */ N(R.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "入力してください"
				}),
				/* @__PURE__ */ N(R.Error, {
					className: "nf-field__error",
					match: "typeMismatch",
					children: "形式を確認してください"
				}),
				/* @__PURE__ */ N(R.Error, {
					className: "nf-field__error",
					match: "rangeUnderflow",
					children: o.min === void 0 ? "値が小さすぎます" : `${o.min}以上で入力してください`
				}),
				/* @__PURE__ */ N(R.Error, {
					className: "nf-field__error",
					match: "rangeOverflow",
					children: o.max === void 0 ? "値が大きすぎます" : `${o.max}以下で入力してください`
				})
			] })
		]
	});
}
// src/components/Checkbox/Checkbox.tsx
function he({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ P("label", {
		className: J("nf-checkbox", t),
		children: [/* @__PURE__ */ N(B.Root, {
			className: "nf-checkbox__box",
			...n,
			children: /* @__PURE__ */ P(B.Indicator, {
				className: "nf-checkbox__indicator",
				children: [/* @__PURE__ */ N(ae, { className: "nf-checkbox__check" }), /* @__PURE__ */ N(oe, { className: "nf-checkbox__minus" })]
			})
		}), e]
	});
}
// src/components/Radio/Radio.tsx
function ge({ label: e, className: t, children: n, ...r }) {
	let i = O();
	return /* @__PURE__ */ P("div", {
		className: J("nf-field", "nf-radio-group", t),
		children: [/* @__PURE__ */ N("div", {
			id: i,
			className: "nf-field__label",
			children: e
		}), /* @__PURE__ */ N(V, {
			"aria-labelledby": i,
			className: "nf-radio-group__items",
			...r,
			children: n
		})]
	});
}
function _e({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ P("label", {
		className: J("nf-radio", t),
		children: [/* @__PURE__ */ N(H.Root, {
			className: "nf-radio__circle",
			...n,
			children: /* @__PURE__ */ N(H.Indicator, { className: "nf-radio__dot" })
		}), e]
	});
}
// src/components/Select/Select.tsx
function ve({ label: e, items: t, placeholder: n = "選択してください", error: r, onValueChange: i, className: a, ...o }) {
	return /* @__PURE__ */ N(R.Root, {
		className: J("nf-field", "nf-select", a),
		invalid: r ? !0 : void 0,
		disabled: o.disabled,
		children: /* @__PURE__ */ P(U.Root, {
			items: t,
			onValueChange: (e) => i?.(e),
			...o,
			children: [
				/* @__PURE__ */ P(U.Label, {
					className: "nf-field__label",
					children: [e, o.required && /* @__PURE__ */ N("span", {
						className: "nf-field__required",
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				/* @__PURE__ */ P(U.Trigger, {
					className: "nf-control nf-select__trigger",
					children: [/* @__PURE__ */ N(U.Value, {
						className: "nf-select__value",
						placeholder: n
					}), /* @__PURE__ */ N(U.Icon, {
						className: "nf-select__icon",
						children: /* @__PURE__ */ N(Z, {})
					})]
				}),
				r ? /* @__PURE__ */ N(R.Error, {
					className: "nf-field__error",
					match: !0,
					children: r
				}) : o.required && /* @__PURE__ */ N(R.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "選択してください"
				}),
				/* @__PURE__ */ N(U.Portal, { children: /* @__PURE__ */ N(U.Positioner, {
					className: "nf-select__positioner",
					sideOffset: 4,
					alignItemWithTrigger: !1,
					children: /* @__PURE__ */ N(U.Popup, {
						className: "nf-select__popup",
						children: /* @__PURE__ */ N(U.List, {
							className: "nf-select__list",
							children: t.map((e) => /* @__PURE__ */ P(U.Item, {
								value: e.value,
								disabled: e.disabled,
								className: "nf-select__item",
								children: [/* @__PURE__ */ N(U.ItemIndicator, {
									className: "nf-select__item-indicator",
									children: /* @__PURE__ */ N(ae, {})
								}), /* @__PURE__ */ N(U.ItemText, { children: e.label })]
							}, e.value))
						})
					})
				}) })
			]
		})
	});
}
// src/components/Accordion/Accordion.tsx
function ye({ className: e, ...t }) {
	return /* @__PURE__ */ N(W.Root, {
		className: J("nf-accordion", e),
		...t
	});
}
function be({ title: e, children: t, className: n, ...r }) {
	return /* @__PURE__ */ P(W.Item, {
		className: J("nf-accordion__item", n),
		...r,
		children: [/* @__PURE__ */ N(W.Header, {
			className: "nf-accordion__header",
			children: /* @__PURE__ */ P(W.Trigger, {
				className: "nf-accordion__trigger",
				children: [/* @__PURE__ */ N("span", { children: e }), /* @__PURE__ */ N(Z, { className: "nf-accordion__icon" })]
			})
		}), /* @__PURE__ */ N(W.Panel, {
			className: "nf-accordion__panel",
			children: /* @__PURE__ */ N("div", {
				className: "nf-accordion__content",
				children: t
			})
		})]
	});
}
// src/components/Tabs/Tabs.tsx
function xe({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, className: i, ...a }) {
	return /* @__PURE__ */ P(G.Root, {
		className: J("nf-tabs", i),
		value: t,
		defaultValue: n,
		onValueChange: (e) => r?.(e),
		children: [/* @__PURE__ */ P(G.List, {
			className: "nf-tabs__list",
			"aria-label": a["aria-label"],
			children: [e.map((e) => /* @__PURE__ */ N(G.Tab, {
				value: e.value,
				disabled: e.disabled,
				className: "nf-tabs__tab",
				children: e.label
			}, e.value)), /* @__PURE__ */ N(G.Indicator, { className: "nf-tabs__indicator" })]
		}), e.map((e) => /* @__PURE__ */ N(G.Panel, {
			value: e.value,
			className: "nf-tabs__panel",
			children: e.content
		}, e.value))]
	});
}
// src/components/Dialog/Dialog.tsx
var Se = K.Close;
function Ce({ trigger: e, title: t, description: n, children: r, footer: i, open: a, defaultOpen: o, onOpenChange: s, onOpenChangeComplete: c }) {
	return /* @__PURE__ */ P(K.Root, {
		open: a,
		defaultOpen: o,
		onOpenChange: (e) => s?.(e),
		onOpenChangeComplete: c,
		children: [e && /* @__PURE__ */ N(K.Trigger, { render: e }), /* @__PURE__ */ P(K.Portal, { children: [/* @__PURE__ */ N(K.Backdrop, { className: "nf-dialog__backdrop" }), /* @__PURE__ */ P(K.Popup, {
			className: "nf-dialog__popup",
			children: [
				/* @__PURE__ */ N(K.Title, {
					className: "nf-dialog__title",
					children: t
				}),
				n && /* @__PURE__ */ N(K.Description, {
					className: "nf-dialog__description",
					children: n
				}),
				r && /* @__PURE__ */ N("div", {
					className: "nf-dialog__body",
					children: r
				}),
				/* @__PURE__ */ N("div", {
					className: "nf-dialog__footer",
					children: i ?? /* @__PURE__ */ N(K.Close, {
						render: /* @__PURE__ */ N(Y, { variant: "secondary" }),
						children: "閉じる"
					})
				}),
				/* @__PURE__ */ N(K.Close, {
					className: "nf-dialog__close",
					"aria-label": "閉じる",
					children: /* @__PURE__ */ N(se, {})
				})
			]
		})] })]
	});
}
// src/components/Navigation/Navigation.tsx
var we = T({ placement: "bar" });
function Te({ items: e, className: t, "aria-label": n = "メイン" }) {
	let { placement: r, onNavigate: i } = E(we);
	return /* @__PURE__ */ N(q.Root, {
		className: J("nf-navigation", t),
		"data-placement": r,
		orientation: r === "drawer" ? "vertical" : "horizontal",
		"aria-label": n,
		children: /* @__PURE__ */ N(q.List, {
			className: "nf-navigation__list",
			children: e.map((e) => /* @__PURE__ */ N(q.Item, {
				className: "nf-navigation__item",
				children: /* @__PURE__ */ N(q.Link, {
					className: "nf-navigation__link",
					href: e.href,
					render: e.render,
					active: e.current === !0,
					"aria-current": e.current === "location" ? "location" : void 0,
					onClick: i,
					children: e.label
				})
			}, e.href))
		})
	});
}
// src/components/Header/Header.tsx
var Ee = `(min-width: ${y.pc})`;
function De({ variant: t, logo: n, navigation: r, actions: i, drawerActions: a, skipTo: o, skipLabel: s = "本文へスキップ", menuLabel: c = "メニュー", className: l }) {
	let u = e("Header", t, "standard"), [d, f] = j(!1);
	return D(() => {
		if (!d) return;
		let e = window.matchMedia(Ee), t = () => e.matches && f(!1);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [d]), /* @__PURE__ */ P("header", {
		className: J("nf-header", l),
		"data-variant": u,
		children: [o && /* @__PURE__ */ N("a", {
			className: "nf-header__skip",
			href: o,
			children: s
		}), /* @__PURE__ */ P("div", {
			className: "nf-container nf-header__inner",
			children: [
				/* @__PURE__ */ N("div", {
					className: "nf-header__logo",
					children: n
				}),
				r && /* @__PURE__ */ N(we.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ N("div", {
						className: "nf-header__nav",
						children: r
					})
				}),
				i && /* @__PURE__ */ N("div", {
					className: "nf-header__actions",
					children: i
				}),
				r && /* @__PURE__ */ P(K.Root, {
					open: d,
					onOpenChange: f,
					children: [/* @__PURE__ */ P(K.Trigger, {
						className: "nf-header__menu-button",
						children: [/* @__PURE__ */ N(le, {
							width: 20,
							height: 20
						}), /* @__PURE__ */ N("span", { children: c })]
					}), /* @__PURE__ */ P(K.Portal, { children: [/* @__PURE__ */ N(K.Backdrop, { className: "nf-header__backdrop" }), /* @__PURE__ */ P(K.Popup, {
						className: "nf-header__drawer",
						"data-variant": u,
						children: [
							/* @__PURE__ */ P("div", {
								className: "nf-header__drawer-head",
								children: [/* @__PURE__ */ N(K.Title, {
									className: "nf-header__drawer-title",
									children: c
								}), /* @__PURE__ */ N(K.Close, {
									className: "nf-header__close",
									"aria-label": "閉じる",
									children: /* @__PURE__ */ N(se, {
										width: 20,
										height: 20
									})
								})]
							}),
							/* @__PURE__ */ N(we.Provider, {
								value: {
									placement: "drawer",
									onNavigate: () => f(!1)
								},
								children: r
							}),
							a && /* @__PURE__ */ N("div", {
								className: "nf-header__drawer-actions",
								onClick: () => f(!1),
								children: a
							})
						]
					})] })]
				})
			]
		})]
	});
}
// src/components/Footer/Footer.tsx
var Oe = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return w(e, {
			className: J("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ N("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function ke({ variant: t, logo: n, description: r, groups: i, navigationLabel: a = "フッター", copyright: o, className: s }) {
	let c = e("Footer", t, "standard");
	return /* @__PURE__ */ P("footer", {
		className: J("nf-footer", s),
		"data-variant": c,
		children: [c === "ocean" && /* @__PURE__ */ N("svg", {
			className: "nf-footer__wave",
			viewBox: "0 0 1440 48",
			preserveAspectRatio: "none",
			"aria-hidden": "true",
			focusable: "false",
			children: /* @__PURE__ */ N("path", {
				d: "M0 24C180 4 360 4 540 22S900 44 1080 26 1350 6 1440 18",
				vectorEffect: "non-scaling-stroke"
			})
		}), /* @__PURE__ */ P("div", {
			className: "nf-container nf-footer__inner",
			children: [
				(n || r) && /* @__PURE__ */ P("div", {
					className: "nf-footer__brand",
					children: [n && /* @__PURE__ */ N("div", {
						className: "nf-footer__logo",
						children: n
					}), r && /* @__PURE__ */ N("p", {
						className: "nf-footer__description",
						children: r
					})]
				}),
				i && i.length > 0 && /* @__PURE__ */ N("nav", {
					className: "nf-footer__nav",
					"aria-label": a,
					children: i.map((e, t) => /* @__PURE__ */ P("div", {
						className: "nf-footer__group",
						children: [/* @__PURE__ */ N("p", {
							className: "nf-footer__group-title",
							children: e.title
						}), /* @__PURE__ */ N("ul", {
							className: "nf-footer__links",
							children: e.links.map((e) => /* @__PURE__ */ N("li", { children: /* @__PURE__ */ N(Oe, { link: e }) }, e.href))
						})]
					}, t))
				}),
				o && /* @__PURE__ */ N("p", {
					className: "nf-footer__copyright",
					children: o
				})
			]
		})]
	});
}
// src/components/Hero/Hero.tsx
function Ae({ variant: t, title: n, lead: r, actions: i, eyebrow: a, background: o, effect: s, media: c, headingLevel: l = 1, className: u }) {
	let d = e("Hero", t, "standard"), f = l === 1 ? "h1" : "h2", p = A(null), m = A(null);
	return k(() => {
		let e = p.current, t = m.current;
		if (!s || !e || !t || typeof ResizeObserver > "u") return;
		let n = () => {
			let n = e.getBoundingClientRect().left, r = 0;
			for (let e of Array.from(t.children)) if (e.classList.contains("nf-hero__actions")) for (let t of Array.from(e.children)) r = Math.max(r, t.getBoundingClientRect().right);
			else {
				let t = document.createRange();
				t.selectNodeContents(e), r = Math.max(r, t.getBoundingClientRect().right);
			}
			e.style.setProperty("--nf-hero-text-end", `${Math.ceil(r - n)}px`);
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(t), document.fonts?.ready.then(n), () => r.disconnect();
	}, [
		s,
		n,
		r,
		a,
		i
	]), /* @__PURE__ */ P("section", {
		ref: p,
		className: J("nf-hero", u),
		"data-variant": d,
		"data-has-background": o ? !0 : void 0,
		children: [
			/* @__PURE__ */ N("div", {
				className: "nf-hero__background",
				"aria-hidden": "true",
				children: o
			}),
			s && /* @__PURE__ */ N("div", {
				className: "nf-hero__effect",
				"aria-hidden": "true",
				children: s
			}),
			/* @__PURE__ */ P("div", {
				ref: m,
				className: "nf-container nf-hero__content",
				children: [
					a && /* @__PURE__ */ N("p", {
						className: "nf-hero__eyebrow",
						children: a
					}),
					/* @__PURE__ */ N(f, {
						className: "nf-hero__title",
						children: n
					}),
					r && /* @__PURE__ */ N("p", {
						className: "nf-hero__lead",
						children: r
					}),
					i && /* @__PURE__ */ N("div", {
						className: "nf-hero__actions",
						children: i
					})
				]
			}),
			d === "split" && c && /* @__PURE__ */ N("div", {
				className: "nf-hero__media",
				children: c
			})
		]
	});
}
// src/components/Media/Media.tsx
function je({ src: e, alt: t = "", children: n, placeholder: r, ratio: i, fit: a = "cover", position: o, caption: s, captionPlacement: c = "below", captionPosition: l = "bottom-end", fill: u, label: d, decorative: f, rounded: p, loading: m = "lazy", className: h, style: g }) {
	let _ = i ?? (!e && !n ? "4 / 3" : void 0);
	return /* @__PURE__ */ P(s ? "figure" : "div", {
		className: J("nf-media", h),
		"data-fit": a,
		"data-caption": s ? c : void 0,
		"data-caption-position": s && c === "overlay" ? l : void 0,
		"data-fill": u || i === "auto" || void 0,
		"data-rounded": p || void 0,
		"data-ratio": _ ? "" : void 0,
		"aria-hidden": f || void 0,
		style: {
			..._ && { "--nf-media-ratio": _ },
			...o && { "--nf-media-position": o },
			...g
		},
		children: [/* @__PURE__ */ N("div", {
			className: "nf-media__frame",
			...d && !f ? {
				role: "img",
				"aria-label": d
			} : {},
			children: e ? /* @__PURE__ */ N("img", {
				src: e,
				alt: t,
				loading: m
			}) : n ?? /* @__PURE__ */ N("div", {
				className: "nf-media__placeholder",
				children: r
			})
		}), s && /* @__PURE__ */ N("figcaption", {
			className: "nf-media__caption",
			children: s
		})]
	});
}
// src/components/SectionHeading/SectionHeading.tsx
function Me({ title: e, eyebrow: t, lead: n, actions: r, level: i = 2, id: a, className: o }) {
	let s = `h${i}`;
	return /* @__PURE__ */ P("div", {
		className: J("nf-section-heading", o),
		"data-has-actions": r ? !0 : void 0,
		children: [
			t && /* @__PURE__ */ N("p", {
				className: "nf-section-heading__eyebrow",
				children: t
			}),
			/* @__PURE__ */ N(s, {
				id: a,
				className: "nf-section-heading__title",
				children: e
			}),
			n && /* @__PURE__ */ N("p", {
				className: "nf-section-heading__lead",
				children: n
			}),
			r && /* @__PURE__ */ N("div", {
				className: "nf-section-heading__actions",
				children: r
			})
		]
	});
}
// src/components/Reveal/Reveal.tsx
var Ne = typeof document > "u" ? D : k;
function Pe(e) {
	let t = [...e.classList.contains("nf-reveal") ? [e] : [], ...e.querySelectorAll(".nf-reveal")], n = (e) => {
		e.dataset.shown = "", r.unobserve(e);
	}, r = new IntersectionObserver((e) => e.forEach((e) => e.isIntersecting && n(e.target)), { rootMargin: "0px 0px 10% 0px" });
	t.forEach((e) => r.observe(e));
	let i = 0, a = () => {
		i = 0;
		let e = window.innerHeight * 1.1;
		t.forEach((t) => t.dataset.shown === void 0 && t.getBoundingClientRect().top < e && n(t));
	}, o = () => {
		i ||= requestAnimationFrame(a);
	};
	return window.addEventListener("scroll", o, { passive: !0 }), window.addEventListener("hashchange", a), () => {
		r.disconnect(), cancelAnimationFrame(i), window.removeEventListener("scroll", o), window.removeEventListener("hashchange", a);
	};
}
function Fe() {
	let e = A(null);
	return Ne(() => {
		let t = e.current;
		if (t) {
			if (typeof IntersectionObserver < "u") return Pe(t);
			[t, ...t.querySelectorAll(".nf-reveal")].forEach((e) => e.dataset.shown = "");
		}
	}, []), e;
}
function Ie({ as: e, className: t, ...n }) {
	let r = Fe();
	return /* @__PURE__ */ N(e ?? "div", {
		ref: r,
		className: J("nf-reveal", t),
		...n
	});
}
// src/components/ToggleButton/ToggleButton.tsx
function Le({ size: t, className: n, ...r }) {
	let i = e("Button", t, "m");
	return /* @__PURE__ */ N(re, {
		...r,
		className: J("nf-button nf-toggle-button", n),
		"data-variant": "secondary",
		"data-size": i
	});
}
function Re({ className: e, ...t }) {
	return /* @__PURE__ */ N(ie, {
		...t,
		className: J("nf-toggle-button-group", e)
	});
}
// src/components/Card/Card.tsx
function ze({ variant: t, title: n, href: r, linkRender: i, media: a, meta: o, children: s, headingLevel: c = 3, className: l }) {
	let u = e("Card", t, "standard"), d = `h${c}`, f = !!(r || i), p = f ? i ? w(i, {
		className: "nf-card__link",
		children: n
	}) : /* @__PURE__ */ N("a", {
		className: "nf-card__link",
		href: r,
		children: n
	}) : n;
	return /* @__PURE__ */ P("article", {
		className: J("nf-card", l),
		"data-variant": u,
		"data-linked": f || void 0,
		children: [/* @__PURE__ */ P("div", {
			className: "nf-card__body",
			children: [
				/* @__PURE__ */ N(d, {
					className: "nf-card__title",
					children: p
				}),
				o && /* @__PURE__ */ N("p", {
					className: "nf-card__meta",
					children: o
				}),
				s && /* @__PURE__ */ N("div", {
					className: "nf-card__text",
					children: s
				})
			]
		}), a && /* @__PURE__ */ N("div", {
			className: "nf-card__media",
			children: a
		})]
	});
}
// src/components/Carousel/Carousel.tsx
function Be({ variant: t, label: n, children: r, index: i, defaultIndex: a = 0, onIndexChange: o, prevLabel: s = "前のスライド", nextLabel: c = "次のスライド", className: l }) {
	let u = e("Carousel", t, "standard"), d = S.toArray(r), f = d.length, [p, m] = j(a), h = Math.min(Math.max(i ?? p, 0), Math.max(f - 1, 0)), g = O(), _ = A(null), [v, y] = j(h);
	D(() => {
		let e = _.current;
		if (!e || v === h) return;
		let t = parseFloat(getComputedStyle(e).transitionDuration) * 1e3 || 0;
		if (!t) return y(h);
		let n = () => y(h);
		e.addEventListener("transitionend", n, { once: !0 });
		let r = setTimeout(n, t + 50);
		return () => {
			e.removeEventListener("transitionend", n), clearTimeout(r);
		};
	}, [h, v]);
	let b = (e) => {
		let t = (e + f) % f;
		i === void 0 && m(t), o?.(t);
	};
	return /* @__PURE__ */ P("section", {
		className: J("nf-carousel", l),
		"data-variant": u,
		"aria-roledescription": "carousel",
		"aria-label": n,
		children: [f > 1 && /* @__PURE__ */ P("div", {
			className: "nf-carousel__controls",
			children: [
				/* @__PURE__ */ N(F, {
					className: "nf-carousel__button",
					"aria-label": s,
					"aria-controls": g,
					onClick: () => b(h - 1),
					children: /* @__PURE__ */ N(ue, {
						width: 20,
						height: 20
					})
				}),
				/* @__PURE__ */ P("p", {
					className: "nf-carousel__position",
					"aria-live": "polite",
					"aria-atomic": "true",
					children: [
						v + 1,
						" / ",
						f
					]
				}),
				/* @__PURE__ */ N(F, {
					className: "nf-carousel__button",
					"aria-label": c,
					"aria-controls": g,
					onClick: () => b(h + 1),
					children: /* @__PURE__ */ N(de, {
						width: 20,
						height: 20
					})
				})
			]
		}), /* @__PURE__ */ N("div", {
			className: "nf-carousel__viewport",
			children: /* @__PURE__ */ N("div", {
				ref: _,
				id: g,
				className: "nf-carousel__track",
				style: { "--nf-carousel-index": h },
				children: d.map((e, t) => /* @__PURE__ */ N("div", {
					className: "nf-carousel__slide",
					role: "group",
					"aria-roledescription": "slide",
					"aria-label": `${t + 1} / ${f}`,
					inert: t !== h,
					"data-current": t === h || void 0,
					children: e
				}, t))
			})
		})]
	});
}
// src/components/AppHeader/AppHeader.tsx
var Q = [], Ve = "--nf-app-header-height";
function He({ title: e, subtitle: t, headingLevel: n = 1, nav: r, navLabel: i = "メイン", tools: a, sticky: o, className: s }) {
	let c = `h${n}`, l = A(null);
	return D(() => {
		let e = l.current;
		if (!o || !e) return;
		let t = document.documentElement, n = {
			el: e,
			write: () => t.style.setProperty(Ve, `${e.offsetHeight}px`)
		};
		Q.push(n);
		let r = () => Q[0] === n && n.write();
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => {
			i.disconnect();
			let e = Q[0] === n;
			Q.splice(Q.indexOf(n), 1), e && (Q.length ? Q[0].write() : t.style.removeProperty(Ve));
		};
	}, [o]), /* @__PURE__ */ N("header", {
		ref: l,
		className: J("nf-app-header", s),
		"data-sticky": o || void 0,
		children: /* @__PURE__ */ P("div", {
			className: "nf-app-header__inner",
			children: [
				/* @__PURE__ */ P("div", {
					className: "nf-app-header__titles",
					children: [/* @__PURE__ */ N(c, {
						className: "nf-app-header__title",
						children: e
					}), t && /* @__PURE__ */ N("p", {
						className: "nf-app-header__subtitle",
						children: t
					})]
				}),
				r && /* @__PURE__ */ N("nav", {
					className: "nf-app-header__nav",
					"aria-label": i,
					children: r
				}),
				a && /* @__PURE__ */ N("div", {
					className: "nf-app-header__tools",
					children: a
				})
			]
		})
	});
}
function Ue({ href: e, render: t, current: n, children: r }) {
	let i = {
		className: "nf-app-header__link",
		"aria-current": n === !0 ? "page" : n || void 0,
		children: r
	};
	return t ? w(t, i) : /* @__PURE__ */ N("a", {
		href: e,
		...i
	});
}
// src/components/_shared/storage.ts
var We = /* @__PURE__ */ new Map(), Ge = /* @__PURE__ */ new Set(), $ = {
	get(e) {
		try {
			return localStorage.getItem(e);
		} catch {
			return We.get(e) ?? null;
		}
	},
	set(e, t) {
		try {
			t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
		} catch {
			We.set(e, t);
		}
		Ge.forEach((e) => e());
	},
	subscribe(e) {
		return Ge.add(e), window.addEventListener("storage", e), () => {
			Ge.delete(e), window.removeEventListener("storage", e);
		};
	}
}, Ke = {
	width: 16,
	height: 16,
	viewBox: "0 0 16 16",
	fill: "none",
	"aria-hidden": !0
}, qe = (e) => /* @__PURE__ */ P("svg", {
	...Ke,
	...e,
	children: [/* @__PURE__ */ N("circle", {
		cx: "8",
		cy: "8",
		r: "3",
		stroke: "currentColor",
		strokeWidth: "1.5"
	}), /* @__PURE__ */ N("path", {
		d: "M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1 1M11.6 11.6l1 1M3.4 12.6l1-1M11.6 4.4l1-1",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinecap: "round"
	})]
}), Je = (e) => /* @__PURE__ */ N("svg", {
	...Ke,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M13.5 9.6A5.5 5.5 0 1 1 6.4 2.5a4.5 4.5 0 0 0 7.1 7.1Z",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinejoin: "round"
	})
}), Ye = (e) => /* @__PURE__ */ N("svg", {
	...Ke,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M6 4h.01M10 4h.01M6 8h.01M10 8h.01M6 12h.01M10 12h.01",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round"
	})
}), Xe = (e) => e === "light" || e === "dark", Ze = () => {
	let e = document.documentElement.getAttribute("data-mode");
	return Xe(e) ? e : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
function Qe({ storageKey: e = "nf-mode", legacyStorageKey: t, darkLabel: n = "ダーク", lightLabel: r = "ライト", onModeChange: i, variant: a = "secondary", className: o, ...s }) {
	D(() => {
		if (!t || t === e) return;
		let n = $.get(t);
		Xe(n) && !Xe($.get(e)) && $.set(e, n), n !== null && $.set(t, null);
	}, [e, t]);
	let c = () => {
		let t = Ze() === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-mode", t), $.set(e, t), i?.(t);
	};
	return /* @__PURE__ */ P(Y, {
		...s,
		variant: a,
		className: J("nf-mode-toggle", o),
		onClick: c,
		children: [/* @__PURE__ */ P("span", {
			className: "nf-mode-toggle__to-dark",
			children: [/* @__PURE__ */ N(Je, {}), /* @__PURE__ */ N("span", {
				className: "nf-tool-label",
				children: n
			})]
		}), /* @__PURE__ */ P("span", {
			className: "nf-mode-toggle__to-light",
			children: [/* @__PURE__ */ N(qe, {}), /* @__PURE__ */ N("span", {
				className: "nf-tool-label",
				children: r
			})]
		})]
	});
}
// src/components/EmptyState/EmptyState.tsx
function $e({ size: e = "inline", children: t, description: n, action: r, className: i }) {
	return /* @__PURE__ */ P("div", {
		className: J("nf-empty-state", i),
		"data-size": e,
		children: [
			/* @__PURE__ */ N("p", {
				className: "nf-empty-state__message",
				children: t
			}),
			e === "block" && n && /* @__PURE__ */ N("p", {
				className: "nf-empty-state__description",
				children: n
			}),
			e === "block" && r && /* @__PURE__ */ N("div", {
				className: "nf-empty-state__action",
				children: r
			})
		]
	});
}
// src/components/Panel/Panel.tsx
var et = (e) => S.toArray(e).length === 0;
function tt({ title: e, headingLevel: t = 2, meta: n, actions: r, emphasis: i = "default", empty: a, emptyLayout: o = "inline", footer: s, children: c, id: l, className: u }) {
	let d = O(), f = `h${t}`, p = a !== void 0 && et(c), m = p && o === "inline", h = typeof a != "string" && typeof a != "number";
	return /* @__PURE__ */ P("section", {
		id: l,
		className: J("nf-panel", u),
		"aria-labelledby": d,
		"data-emphasis": i,
		"data-empty": p ? o : void 0,
		children: [
			/* @__PURE__ */ P("div", {
				className: "nf-panel__header",
				children: [
					/* @__PURE__ */ N(f, {
						id: d,
						className: "nf-panel__title",
						children: e
					}),
					n && /* @__PURE__ */ N("span", {
						className: "nf-panel__meta",
						children: n
					}),
					m && N(h ? "div" : $e, {
						className: "nf-panel__empty",
						children: a
					}),
					r && /* @__PURE__ */ N("div", {
						className: "nf-panel__actions",
						children: r
					})
				]
			}),
			!m && /* @__PURE__ */ N("div", {
				className: "nf-panel__body",
				children: p ? h ? a : /* @__PURE__ */ N($e, {
					size: "block",
					children: a
				}) : c
			}),
			s && /* @__PURE__ */ N("div", {
				className: "nf-panel__footer",
				children: s
			})
		]
	});
}
// src/components/DashboardGrid/DashboardGrid.tsx
var nt = () => () => {}, rt = (e) => {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string"))] : null;
	} catch {
		return null;
	}
}, it = (e, t) => {
	if (!t) return e;
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.map((e) => n.get(e)).filter((e) => !!e), ...e.filter((e) => !t.includes(e.id))];
}, at = 4;
function ot({ items: e, storageKey: t, reorderable: n = !0, editing: r = !1, dense: i = !0, fillColumns: a = !1, handleLabel: o = (e) => `「${e}」を移動（矢印キー）`, resetLabel: s = "並び順を元に戻す", editingHint: c = "ドラッグ、矢印キー、または「前へ」「後ろへ」で移動", prevLabel: l = (e) => `「${e}」を前へ`, nextLabel: u = (e) => `「${e}」を後ろへ`, onOrderChange: d, className: f }) {
	let [p, m] = j(null), h = ne(t ? $.subscribe : nt, () => t ? $.get(t) : p, () => null), g = te(() => it(e, rt(h)), [e, h]), _ = g.map((e) => e.id), v = _.some((t, n) => t !== e[n]?.id), y = (e) => t ? $.set(t, e) : m(e), [b, x] = j(""), S = A(/* @__PURE__ */ new Map()), [C, w] = j(null);
	D(() => {
		C && S.current.get(C)?.focus();
	}, [C, h]);
	let T = (e) => (t) => {
		t ? S.current.set(e, t) : S.current.delete(e);
	}, E = (e, t, n = "handle") => {
		if (e < 0 || t < 0 || t >= _.length || e === t) return;
		let r = [..._], [i] = r.splice(e, 1);
		r.splice(t, 0, i), y(JSON.stringify(r)), d?.(r);
		let a = g[e].label;
		x(`「${a}」を ${t + 1} 番目へ移動（全 ${_.length} 件）`), w(n === "handle" ? i : `${i}:${n}`);
	}, [O, k] = j({}), [M, F] = j({}), I = A(/* @__PURE__ */ new Map()), L = A(null), R = i && _.length > 0 && _.every((e) => O[e] !== void 0), z = R && a, B = ee((e) => (t) => {
		t ? I.current.set(e, t) : I.current.delete(e);
	}, []);
	D(() => {
		if (!i || !L.current) return;
		let e = L.current, t = (e, t) => Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => e[n] === t[n]), n = () => {
			let n = parseFloat(getComputedStyle(e).columnGap) || 0;
			e.dataset.measuring = "";
			let r = {};
			for (let [e, t] of I.current) r[e] = Math.ceil((t.getBoundingClientRect().height + n) / at);
			let i = {};
			if (a && I.current.size) {
				let e = [];
				for (let [t, n] of I.current) {
					let i = n.parentElement;
					i && (e.push({
						id: t,
						item: i,
						prev: i.style.gridRowEnd,
						left: 0,
						right: 0,
						top: 0,
						bottom: 0
					}), i.style.gridRowEnd = `span ${r[t]}`);
				}
				for (let t of e) {
					let e = t.item.getBoundingClientRect();
					Object.assign(t, {
						left: e.left,
						right: e.right,
						top: e.top,
						bottom: e.top + r[t.id] * at
					});
				}
				for (let t of e) t.item.style.gridRowEnd = t.prev;
				let t = Math.max(...e.map((e) => e.bottom));
				for (let n of e) {
					let r = e.filter((e) => e !== n && e.top >= n.bottom - 1 && e.left < n.right - 1 && e.right > n.left + 1), a = r.length ? Math.min(...r.map((e) => e.top)) : t, o = Math.max(0, Math.round((a - n.bottom) / at));
					i[n.id] = o;
				}
			}
			delete e.dataset.measuring, k((e) => t(e, r) ? e : r), F((e) => t(e, i) ? e : i);
		};
		n();
		let r = new ResizeObserver(n);
		r.observe(e);
		for (let e of I.current.values()) r.observe(e);
		let o = a ? new MutationObserver(n) : null;
		for (let e of I.current.values()) o?.observe(e, {
			subtree: !0,
			childList: !0,
			characterData: !0
		});
		return () => {
			r.disconnect(), o?.disconnect();
		};
	}, [
		i,
		a,
		g
	]);
	let [V, H] = j(!1);
	D(() => {
		let e = L.current;
		if (!e) return;
		let t = () => H(getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length === 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []);
	let [U, W] = j(null), [G, K] = j(null), [q, re] = j(null), ie = () => {
		W(null), K(null), re(null);
	};
	return /* @__PURE__ */ P("div", {
		className: J("nf-dashboard-grid", f),
		"data-editing": n && r || void 0,
		children: [
			n && (r || v) && /* @__PURE__ */ P("div", {
				className: "nf-dashboard-grid__toolbar",
				children: [r && /* @__PURE__ */ N("p", {
					className: "nf-dashboard-grid__hint",
					children: c
				}), v && /* @__PURE__ */ N(Y, {
					size: "s",
					variant: "secondary",
					onClick: () => {
						y(null), d?.(e.map((e) => e.id)), x("並び順を元に戻しました"), n && e[0] && w(e[0].id);
					},
					children: s
				})]
			}),
			/* @__PURE__ */ N("div", {
				ref: L,
				className: "nf-dashboard-grid__items",
				"data-packed": R || void 0,
				"data-fill-columns": z || void 0,
				style: R ? { gridAutoRows: `${at}px` } : void 0,
				children: g.map((e, t) => /* @__PURE__ */ P("div", {
					className: "nf-dashboard-grid__item",
					"data-span": e.span,
					"data-dragging": G === e.id || void 0,
					"data-over": q === e.id || void 0,
					"data-fill": z && M[e.id] !== void 0 || void 0,
					style: {
						"--nf-dashboard-span": e.span,
						gridRowEnd: R ? `span ${O[e.id] + (z ? M[e.id] ?? 0 : 0)}` : void 0
					},
					draggable: n && U === e.id,
					onDragStart: (t) => {
						t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.id), K(e.id);
					},
					onDragOver: (t) => {
						G && G !== e.id && (t.preventDefault(), t.dataTransfer.dropEffect = "move", q !== e.id && re(e.id));
					},
					onDrop: (e) => {
						e.preventDefault(), G && E(_.indexOf(G), t), ie();
					},
					onDragEnd: ie,
					children: [n && /* @__PURE__ */ P("div", {
						className: "nf-dashboard-grid__bar",
						children: [
							r && /* @__PURE__ */ N(Y, {
								ref: T(`${e.id}:prev`),
								size: "s",
								variant: "secondary",
								className: "nf-dashboard-grid__step",
								"aria-label": l(e.label),
								disabled: t === 0,
								focusableWhenDisabled: !0,
								onClick: () => E(t, t - 1, "prev"),
								children: N(V ? fe : ue, {})
							}),
							/* @__PURE__ */ N("button", {
								type: "button",
								ref: T(e.id),
								className: "nf-dashboard-grid__handle",
								"aria-label": o(e.label),
								title: "ドラッグ・矢印キーで並び替え",
								onPointerDown: () => W(e.id),
								onPointerUp: () => W(null),
								onBlur: () => w((t) => t === e.id ? null : t),
								onKeyDown: (e) => {
									let n = !!L.current && getComputedStyle(L.current).gridTemplateColumns.trim().split(/\s+/).length === 1, r = e.key === "ArrowLeft" || n && e.key === "ArrowUp", i = e.key === "ArrowRight" || n && e.key === "ArrowDown";
									r ? (e.preventDefault(), E(t, t - 1)) : i ? (e.preventDefault(), E(t, t + 1)) : e.key === "Home" ? (e.preventDefault(), E(t, 0)) : e.key === "End" && (e.preventDefault(), E(t, _.length - 1));
								},
								children: /* @__PURE__ */ N(Ye, {})
							}),
							r && /* @__PURE__ */ N(Y, {
								ref: T(`${e.id}:next`),
								size: "s",
								variant: "secondary",
								className: "nf-dashboard-grid__step",
								"aria-label": u(e.label),
								disabled: t === g.length - 1,
								focusableWhenDisabled: !0,
								onClick: () => E(t, t + 1, "next"),
								children: N(V ? Z : de, {})
							})
						]
					}), /* @__PURE__ */ N("div", {
						ref: B(e.id),
						className: "nf-dashboard-grid__content",
						children: e.node
					})]
				}, e.id))
			}),
			/* @__PURE__ */ N("p", {
				className: "nf-visually-hidden",
				role: "status",
				children: b
			})
		]
	});
}
// src/components/Pager/Pager.tsx
function st({ labels: e, index: t, onIndexChange: n, order: r = "timeline", unit: i = "ページ", resetTo: a = 0, resetLabel: o, children: s, className: c }) {
	let l = O(), u = A(null);
	if (e.length < 2) return s ? /* @__PURE__ */ N("div", {
		className: J("nf-pager", c),
		children: /* @__PURE__ */ N("span", {
			className: "nf-pager__extra",
			children: s
		})
	}) : null;
	let d = e.length - 1, f = r === "timeline", p = f ? t + 1 : t - 1, m = f ? t - 1 : t + 1, h = (e) => e >= 0 && e <= d, g = f && !!o, _ = t === a;
	return /* @__PURE__ */ P("div", {
		className: J("nf-pager", c),
		role: "group",
		"aria-label": `${i}の切り替え`,
		"data-order": r,
		children: [
			/* @__PURE__ */ N("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `前の${i}`,
				"aria-disabled": !h(p) || void 0,
				onClick: () => h(p) && n(p),
				children: /* @__PURE__ */ N(ue, {})
			}),
			/* @__PURE__ */ P("span", {
				className: "nf-pager__select",
				children: [/* @__PURE__ */ N("select", {
					ref: u,
					id: l,
					"aria-label": `${i}を選ぶ`,
					value: t,
					onChange: (e) => n(Number(e.target.value)),
					children: e.map((e, t) => /* @__PURE__ */ N("option", {
						value: t,
						children: e
					}, t))
				}), /* @__PURE__ */ N(Z, {})]
			}),
			/* @__PURE__ */ N("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `次の${i}`,
				"aria-disabled": !h(m) || void 0,
				onClick: () => h(m) && n(m),
				children: /* @__PURE__ */ N(de, {})
			}),
			g && /* @__PURE__ */ N("button", {
				type: "button",
				className: "nf-pager__reset",
				"data-hidden": _ || void 0,
				inert: _,
				"aria-hidden": _ || void 0,
				onClick: () => {
					u.current?.focus(), n(a);
				},
				children: o
			}),
			s && /* @__PURE__ */ N("span", {
				className: "nf-pager__extra",
				children: s
			})
		]
	});
}
// src/components/Badge/Badge.tsx
function ct({ tone: e = "neutral", variant: t = "soft", children: n, className: r }) {
	return /* @__PURE__ */ N("span", {
		className: J("nf-badge", r),
		"data-tone": e,
		"data-variant": t,
		children: n
	});
}
function lt({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ P("span", {
		className: J("nf-tag", n),
		children: [e && /* @__PURE__ */ N("span", {
			className: "nf-tag__label",
			children: e
		}), /* @__PURE__ */ N("span", {
			className: "nf-tag__value",
			children: t
		})]
	});
}
// src/components/Table/Table.tsx
function ut({ caption: e, hideCaption: t, stickyHeader: n, maxHeight: r, zebra: i, fullWidth: a = !0, children: o, className: s }) {
	let c = A(null), [l, u] = j(!1);
	return D(() => {
		let e = c.current;
		if (!e) return;
		let t = () => u(e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []), /* @__PURE__ */ N("div", {
		ref: c,
		className: J("nf-table", s),
		style: r ? { maxHeight: r } : void 0,
		"data-sticky": n || void 0,
		"data-zebra": i || void 0,
		tabIndex: l ? 0 : void 0,
		role: l ? "region" : void 0,
		"aria-label": l && typeof e == "string" ? e : void 0,
		children: /* @__PURE__ */ P("table", {
			className: "nf-table__table",
			"data-full": a || void 0,
			children: [/* @__PURE__ */ N("caption", {
				className: t ? "nf-visually-hidden" : "nf-table__caption",
				children: e
			}), o]
		})
	});
}
// src/components/_shared/useRovingGrid.ts
function dt(e, t, n, r, i) {
	let [a, o] = j(null), s = A(/* @__PURE__ */ new Map()), c = a !== null && a < e && t(a) ? a : n, l = (n, r) => {
		for (let i = n + r; i >= 0 && i < e; i += r) if (t(i)) return i;
		return null;
	}, u = (n, r, i = 1) => {
		let a = r >= n ? i : -i;
		for (let i = n; a > 0 ? i <= r : i >= r; i += a) if (i >= 0 && i < e && t(i)) return i;
		return null;
	};
	return { cellProps: (e) => ({
		tabIndex: e === c ? 0 : -1,
		ref: (t) => {
			t ? s.current.set(e, t) : s.current.delete(e);
		},
		onFocus: () => {
			o(e), i?.(e);
		},
		onKeyDown: (t) => {
			let n = r(t.key, e, {
				step: (t) => l(e, t),
				within: u,
				ctrl: t.ctrlKey || t.metaKey
			});
			n !== void 0 && (t.preventDefault(), n !== null && n !== e && (o(n), s.current.get(n)?.focus()));
		}
	}) };
}
// src/components/DateGrid/DateGrid.tsx
var ft = {
	full: "できた",
	part: "一部",
	zero: "できなかった",
	none: "記録なし",
	future: "これからの日"
}, pt = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
];
function mt({ year: e, month: t, values: n, caption: r, hideCaption: i, weekStart: a = 0, today: o, levelLabels: s, legend: c = !0, onPickDay: l, selectedDay: u, onFocusDay: d, dayLabel: f, className: p }) {
	let m = {
		...ft,
		...s
	}, h = (e, n) => f ? f(e, n) : `${t}月${e}日${e === o ? "（今日）" : ""} ${m[n]}`, g = new Date(e, t - 1, 1).getDay(), _ = new Date(e, t, 0).getDate(), v = (g - a + 7) % 7, y = [...Array(v).fill(null), ...Array.from({ length: _ }, (e, t) => t + 1)];
	for (; y.length % 7;) y.push(null);
	let b = Array.from({ length: y.length / 7 }, (e, t) => y.slice(t * 7, t * 7 + 7)), x = Array.from({ length: 7 }, (e, t) => pt[(t + a) % 7]), S = (e) => !!l && y[e] !== null && y[e] !== void 0 && n[y[e]] !== void 0, C = (e) => e === void 0 ? -1 : v + e - 1, w = [C(u), C(o)].find((e) => e >= 0 && S(e)) ?? y.findIndex((e, t) => S(t)), T = dt(y.length, S, w < 0 ? null : w, (e, t, n) => {
		let r = t - t % 7;
		switch (e) {
			case "ArrowLeft": return n.step(-1);
			case "ArrowRight": return n.step(1);
			case "ArrowUp": return n.step(-7);
			case "ArrowDown": return n.step(7);
			case "Home": return n.ctrl ? n.within(0, t) : n.within(r, t);
			case "End": return n.ctrl ? n.within(y.length - 1, t) : n.within(r + 6, t);
			default: return;
		}
	}, (e) => {
		let t = y[e];
		t && d?.(t);
	}), ee = !!l;
	return /* @__PURE__ */ P("div", {
		className: J("nf-date-grid", p),
		children: [/* @__PURE__ */ P("table", {
			className: "nf-date-grid__table",
			role: ee ? "grid" : void 0,
			children: [
				/* @__PURE__ */ N("caption", {
					className: i ? "nf-visually-hidden" : "nf-date-grid__caption",
					children: r
				}),
				/* @__PURE__ */ N("thead", { children: /* @__PURE__ */ N("tr", { children: x.map((e) => /* @__PURE__ */ N("th", {
					scope: "col",
					abbr: `${e}曜日`,
					children: e
				}, e)) }) }),
				/* @__PURE__ */ N("tbody", { children: b.map((e, t) => /* @__PURE__ */ N("tr", { children: e.map((e, r) => {
					let i = t * 7 + r;
					if (e === null) return /* @__PURE__ */ N("td", {}, i);
					let a = n[e] ?? (o !== void 0 && e > o ? "future" : "none");
					if (l && a !== "none" && a !== "future") {
						let t = h(e, a);
						return /* @__PURE__ */ N("td", {
							"aria-current": e === o ? "date" : void 0,
							"aria-selected": e === u,
							children: /* @__PURE__ */ N("button", {
								type: "button",
								className: "nf-date-grid__mark nf-date-grid__pick",
								"data-level": a,
								"data-today": e === o || void 0,
								"data-selected": e === u || void 0,
								"aria-label": t,
								title: t,
								onClick: () => l(e),
								...T.cellProps(i),
								children: e
							})
						}, i);
					}
					return /* @__PURE__ */ P("td", {
						"aria-current": e === o ? "date" : void 0,
						children: [/* @__PURE__ */ N("span", {
							className: "nf-date-grid__mark",
							"data-level": a,
							"data-today": e === o || void 0,
							children: e
						}), /* @__PURE__ */ N("span", {
							className: "nf-visually-hidden",
							children: e === o ? `今日・${m[a]}` : m[a]
						})]
					}, i);
				}) }, t)) })
			]
		}), c && /* @__PURE__ */ N("ul", {
			className: "nf-date-grid__legend",
			"aria-label": "凡例",
			children: [
				"full",
				"part",
				"zero",
				"none",
				"future"
			].filter((e) => e !== "future" || o !== void 0 && o < _).map((e) => /* @__PURE__ */ P("li", { children: [/* @__PURE__ */ N("span", {
				className: "nf-date-grid__swatch",
				"data-level": e,
				"aria-hidden": "true",
				children: e === "future" ? "1" : null
			}), m[e]] }, e))
		})]
	});
}
// src/components/ActivityGrid/ActivityGrid.tsx
var ht = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
], gt = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, _t = (e) => {
	if (e instanceof Date) return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
};
function vt(e, t = 17, n = 0) {
	let r = _t(e), i = new Date(r);
	i.setDate(i.getDate() - (r.getDay() - n + 7) % 7 - (t - 1) * 7);
	let a = [];
	for (let e = new Date(i); e <= r; e.setDate(e.getDate() + 1)) a.push(new Date(e));
	return {
		first: i,
		last: r,
		days: a
	};
}
var yt = (e, t, n) => e <= 0 || t <= 0 ? 0 : Math.min(n, Math.max(1, Math.ceil(e / t * n - 1e-9)));
function bt({ end: e, weeks: t = 17, weekStart: n = 0, values: r, levels: i = 4, max: a, toLevel: o = yt, caption: s, hideCaption: c, summary: l, today: u, monthLabels: d = !0, weekdayLabels: f = !1, legend: p = !0, legendLabels: m, formatValue: h = (e) => e === null ? m?.none ?? "記録なし" : String(e), onPick: g, selected: _, onFocusDay: v, scrollLabel: y, className: b }) {
	let x = A(null), [S, C] = j(!1);
	D(() => {
		let e = x.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = () => C(e.scrollWidth > e.clientWidth + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []);
	let w = _t(e), T = u === void 0 ? void 0 : gt(_t(u)), ee = Math.max(1, a ?? Math.max(0, ...Object.values(r))), { first: E } = vt(w, t, n), O = gt(w), k = Array.from({ length: t * 7 }, (e, t) => {
		let n = new Date(E);
		n.setDate(E.getDate() + t);
		let a = gt(n), s = r[a], c = s === void 0 || a > O ? null : s;
		return {
			key: a,
			date: n,
			value: c,
			level: a > O ? "blank" : c === null ? T !== void 0 && a > T ? "future" : "none" : Math.max(0, Math.min(i, Math.round(o(c, ee, i))))
		};
	}), te = (e) => `${Math.round(e / Math.max(1, i) * 1e3) / 10}%`, ne = (e) => `${e.date.getMonth() + 1}月${e.date.getDate()}日${e.key === T ? "（今日）" : ""} ${e.level === "future" ? "これからの日" : h(e.value, e.date)}`, M = Array.from({ length: t }, (e, t) => {
		let n = k.slice(t * 7, t * 7 + 7).find((e) => e.date.getDate() === 1 && e.level !== "blank");
		return n ? `${n.date.getMonth() + 1}月` : "";
	}), F = (e) => !!g && k[e] !== void 0 && k[e].value !== null, I = (e) => e === void 0 ? -1 : k.findIndex((t) => t.key === e), L = [I(_), I(T)].find((e) => e >= 0 && F(e)) ?? -1;
	if (L < 0) {
		for (let e = k.length - 1; e >= 0; e--) if (F(e)) {
			L = e;
			break;
		}
	}
	let R = dt(k.length, F, L < 0 ? null : L, (e, n, r) => {
		let i = n % 7, a = n - i;
		switch (e) {
			case "ArrowLeft": return r.step(-7);
			case "ArrowRight": return r.step(7);
			case "ArrowUp": return n - 1 >= a ? r.within(n - 1, a) : null;
			case "ArrowDown": return n + 1 <= a + 6 ? r.within(n + 1, a + 6) : null;
			case "Home": return r.ctrl ? r.within(0, n) : r.within(i, n, 7);
			case "End": return r.ctrl ? r.within(k.length - 1, n) : r.within(i + (t - 1) * 7, n, 7);
			default: return;
		}
	}, (e) => {
		let t = k[e];
		t && t.value !== null && v?.(t.key, t.value);
	}), z = k.filter((e) => e.value !== null).length, B = `${k[0].date.getFullYear()}年${k[0].date.getMonth() + 1}月${k[0].date.getDate()}日`, V = `${w.getFullYear()}年${w.getMonth() + 1}月${w.getDate()}日`, H = l === void 0 ? `${B}〜${V}。記録のある日 ${z} 日。` : l, U = !!g;
	return /* @__PURE__ */ P("div", {
		className: J("nf-activity-grid", b),
		"data-pickable": U || void 0,
		style: { "--nf-activity-grid-weeks": t },
		children: [/* @__PURE__ */ N("div", {
			ref: x,
			className: "nf-activity-grid__scroll",
			...S && !U ? {
				tabIndex: 0,
				role: "region",
				"aria-label": y ?? `${typeof s == "string" ? s : `${t}週間の記録`}（横にスクロール）`
			} : {},
			children: /* @__PURE__ */ P("table", {
				className: "nf-activity-grid__table",
				role: U ? "grid" : void 0,
				children: [
					/* @__PURE__ */ P("caption", {
						className: c ? "nf-visually-hidden" : "nf-activity-grid__caption",
						children: [s, H !== !1 && /* @__PURE__ */ P("span", {
							className: "nf-visually-hidden",
							children: [" ", H]
						})]
					}),
					d && /* @__PURE__ */ N("thead", {
						"aria-hidden": "true",
						children: /* @__PURE__ */ P("tr", { children: [/* @__PURE__ */ N("td", {
							className: "nf-activity-grid__corner",
							"data-shown": f || void 0
						}), M.map((e, n) => /* @__PURE__ */ N("td", {
							className: "nf-activity-grid__month",
							"data-end": n >= t - 2 || void 0,
							children: e && /* @__PURE__ */ N("span", { children: e })
						}, n))] })
					}),
					/* @__PURE__ */ N("tbody", { children: Array.from({ length: 7 }, (e, r) => /* @__PURE__ */ P("tr", { children: [/* @__PURE__ */ N("th", {
						scope: "row",
						className: f ? "nf-activity-grid__weekday" : "nf-visually-hidden",
						children: f ? /* @__PURE__ */ N("abbr", {
							title: `${ht[(r + n) % 7]}曜日`,
							children: ht[(r + n) % 7]
						}) : `${ht[(r + n) % 7]}曜日`
					}), Array.from({ length: t }, (e, t) => {
						let n = t * 7 + r, i = k[n];
						if (i.level === "blank") return /* @__PURE__ */ N("td", {}, i.key);
						let a = typeof i.level == "number" ? { "--nf-activity-grid-mix": te(i.level) } : void 0, o = ne(i), s = i.key === T ? "date" : void 0;
						return F(n) ? /* @__PURE__ */ N("td", {
							"aria-current": s,
							"aria-selected": i.key === _,
							children: /* @__PURE__ */ N("button", {
								type: "button",
								className: "nf-activity-grid__cell nf-activity-grid__pick",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								"data-selected": i.key === _ || void 0,
								style: a,
								"aria-label": o,
								title: o,
								onClick: () => g?.(i.key, i.value ?? 0),
								...R.cellProps(n)
							})
						}, i.key) : /* @__PURE__ */ P("td", {
							"aria-current": s,
							children: [/* @__PURE__ */ N("span", {
								className: "nf-activity-grid__cell",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								style: a,
								title: o
							}), /* @__PURE__ */ N("span", {
								className: "nf-visually-hidden",
								children: o
							})]
						}, i.key);
					})] }, r)) })
				]
			})
		}), p && /* @__PURE__ */ P("div", {
			className: "nf-activity-grid__legend",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ N("span", { children: m?.less ?? "少ない" }),
				Array.from({ length: i + 1 }, (e, t) => /* @__PURE__ */ N("span", {
					className: "nf-activity-grid__cell",
					"data-level": t,
					style: { "--nf-activity-grid-mix": te(t) }
				}, t)),
				/* @__PURE__ */ N("span", { children: m?.more ?? "多い" }),
				/* @__PURE__ */ N("span", {
					className: "nf-activity-grid__cell nf-activity-grid__legend-none",
					"data-level": "none"
				}),
				/* @__PURE__ */ N("span", { children: m?.none ?? "記録なし" })
			]
		})]
	});
}
// src/components/Chart/BarChart.tsx
function xt({ data: e, label: t, showLabel: n, orientation: r = "vertical", max: i, format: a = (e) => e, height: o = "4rem", edgeLabels: s = !0, className: c }) {
	let l = i ?? Math.max(1, ...e.map((e) => Math.max(e.value, e.secondary ?? 0))), u = (e) => `${Math.max(0, Math.min(1, e / l)) * 100}%`, d = e.some((e) => e.secondary !== void 0);
	return /* @__PURE__ */ P("figure", {
		className: J("nf-bar-chart", c),
		"data-orientation": r,
		children: [
			n && /* @__PURE__ */ N("figcaption", {
				className: "nf-chart__label",
				"aria-hidden": "true",
				children: t
			}),
			r === "vertical" ? /* @__PURE__ */ P("div", {
				"aria-hidden": "true",
				children: [/* @__PURE__ */ N("div", {
					className: "nf-bar-chart__columns",
					style: { height: o },
					children: e.map((e, t) => /* @__PURE__ */ P("span", {
						className: "nf-bar-chart__column",
						title: `${e.label}：${e.value}`,
						children: [e.secondary !== void 0 && /* @__PURE__ */ N("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { height: u(e.secondary) }
						}), /* @__PURE__ */ N("span", {
							className: "nf-bar-chart__bar",
							style: { height: u(e.value) }
						})]
					}, t))
				}), s && e.length > 1 && /* @__PURE__ */ P("div", {
					className: "nf-bar-chart__edges",
					children: [/* @__PURE__ */ N("span", { children: e[0].label }), /* @__PURE__ */ N("span", { children: e[e.length - 1].label })]
				})]
			}) : /* @__PURE__ */ N("ul", {
				className: "nf-bar-chart__rows",
				"aria-hidden": "true",
				children: e.map((e, t) => /* @__PURE__ */ P("li", { children: [
					/* @__PURE__ */ N("span", {
						className: "nf-bar-chart__row-label",
						children: e.label
					}),
					/* @__PURE__ */ P("span", {
						className: "nf-bar-chart__track",
						children: [e.secondary !== void 0 && /* @__PURE__ */ N("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { width: u(e.secondary) }
						}), /* @__PURE__ */ N("span", {
							className: "nf-bar-chart__bar",
							style: { width: u(e.value) }
						})]
					}),
					/* @__PURE__ */ N("span", {
						className: "nf-bar-chart__value",
						children: a(e.value)
					})
				] }, t))
			}),
			/* @__PURE__ */ P("table", {
				className: "nf-visually-hidden",
				children: [/* @__PURE__ */ N("caption", { children: t }), /* @__PURE__ */ N("tbody", { children: e.map((e, t) => /* @__PURE__ */ P("tr", { children: [
					/* @__PURE__ */ N("th", {
						scope: "row",
						children: e.label
					}),
					/* @__PURE__ */ N("td", { children: a(e.value) }),
					d && /* @__PURE__ */ N("td", { children: e.secondary === void 0 ? "" : a(e.secondary) })
				] }, t)) })]
			})
		]
	});
}
// src/components/Chart/Sparkline.tsx
function St({ values: e, label: t, description: n, area: r, width: i = 96, height: a = 24, className: o }) {
	let s = e.length, c = Math.min(...e), l = Math.max(...e), u = l - c || 1, d = e.map((e, t) => [s < 2 ? i / 2 : 2 + t * (i - 4) / (s - 1), 2 + (1 - (e - c) / u) * (a - 4)]), f = d.map(([e, t]) => `${e.toFixed(1)},${t.toFixed(1)}`).join(" "), p = n ?? (s ? `最初 ${e[0]}、最後 ${e[s - 1]}、最小 ${c}、最大 ${l}` : "データなし"), m = d[s - 1];
	return /* @__PURE__ */ P("svg", {
		className: J("nf-sparkline", o),
		viewBox: `0 0 ${i} ${a}`,
		width: i,
		height: a,
		role: "img",
		"aria-label": `${t}：${p}`,
		preserveAspectRatio: "none",
		children: [
			r && s > 1 && /* @__PURE__ */ N("polygon", {
				className: "nf-sparkline__area",
				points: `${d[0][0]},${a} ${f} ${m[0]},${a}`
			}),
			s > 1 && /* @__PURE__ */ N("polyline", {
				className: "nf-sparkline__line",
				points: f,
				vectorEffect: "non-scaling-stroke"
			}),
			m && /* @__PURE__ */ N("circle", {
				className: "nf-sparkline__dot",
				cx: m[0],
				cy: m[1],
				r: "2"
			})
		]
	});
}
// src/components/Stat/Stat.tsx
function Ct({ children: e, className: t }) {
	return /* @__PURE__ */ N("dl", {
		className: J("nf-stat-group", t),
		children: e
	});
}
function wt({ label: e, value: t, unit: n, note: r, meter: i, size: a = "m", className: o }) {
	return /* @__PURE__ */ P("div", {
		className: J("nf-stat", o),
		"data-size": a,
		children: [
			/* @__PURE__ */ N("dt", {
				className: "nf-stat__label",
				children: e
			}),
			/* @__PURE__ */ P("dd", {
				className: "nf-stat__value",
				children: [t, n && /* @__PURE__ */ N("span", {
					className: "nf-stat__unit",
					children: n
				})]
			}),
			i !== void 0 && /* @__PURE__ */ N("dd", {
				className: "nf-stat__meter",
				"aria-hidden": "true",
				children: /* @__PURE__ */ N("span", { style: { width: `${Math.max(0, Math.min(1, i)) * 100}%` } })
			}),
			r && /* @__PURE__ */ N("dd", {
				className: "nf-stat__note",
				children: r
			})
		]
	});
}
// src/components/MetaLine/MetaLine.tsx
function Tt({ children: e, separator: t = "・", className: n }) {
	let r = S.toArray(e);
	return r.length ? /* @__PURE__ */ N("p", {
		className: J("nf-meta-line", n),
		children: r.map((e, n) => /* @__PURE__ */ P(C, { children: [n > 0 && /* @__PURE__ */ N("span", {
			className: "nf-meta-line__sep",
			"aria-hidden": "true",
			children: t
		}), e] }, n))
	}) : null;
}
// src/components/Checklist/Checklist.tsx
function Et({ children: e, className: t }) {
	return /* @__PURE__ */ N("ul", {
		className: J("nf-checklist", t),
		children: e
	});
}
function Dt({ done: e, children: t, meta: n, doneLabel: r = "完了", todoLabel: i = "未完了", className: a }) {
	return /* @__PURE__ */ P("li", {
		className: J("nf-checklist__item", a),
		"data-done": e || void 0,
		children: [
			/* @__PURE__ */ N("span", {
				className: "nf-checklist__mark",
				"aria-hidden": "true",
				children: e ? /* @__PURE__ */ N(ae, {}) : /* @__PURE__ */ N("span", { className: "nf-checklist__dot" })
			}),
			/* @__PURE__ */ P("span", {
				className: "nf-visually-hidden",
				children: [e ? r : i, "："]
			}),
			/* @__PURE__ */ N("span", {
				className: "nf-checklist__text",
				children: t
			}),
			n && /* @__PURE__ */ N("span", {
				className: "nf-checklist__meta",
				children: n
			})
		]
	});
}
// src/components/Prose/Prose.tsx
function Ot({ children: e, className: t }) {
	return /* @__PURE__ */ N("div", {
		className: J("nf-prose", t),
		children: e
	});
}
export { ye as Accordion, be as AccordionItem, bt as ActivityGrid, He as AppHeader, Ue as AppHeaderLink, ct as Badge, xt as BarChart, Y as Button, ze as Card, Be as Carousel, he as Checkbox, Et as Checklist, Dt as ChecklistItem, ot as DashboardGrid, mt as DateGrid, Ce as Dialog, Se as DialogClose, $e as EmptyState, ke as Footer, De as Header, Ae as Hero, pe as Link, je as Media, Tt as MetaLine, Qe as ModeToggle, r as NatureTheme, Te as Navigation, we as NavigationPlacementContext, st as Pager, tt as Panel, Ot as Prose, _e as Radio, ge as RadioGroup, Ie as Reveal, Me as SectionHeading, ve as Select, St as Sparkline, wt as Stat, Ct as StatGroup, ut as Table, xe as Tabs, lt as Tag, me as TextField, Le as ToggleButton, Re as ToggleButtonGroup, gt as activityDateKey, yt as activityLevel, vt as activityRange, f as baseTheme, y as breakpoints, s as colorPalettes, p as colorTones, o as defineTheme, i as modeScript, x as modes, v as mossTheme, h as oceanTheme, c as ref, g as resolveMode, l as tailwindTokens, b as themeDefinitions, _ as themeModes, m as themeNames, d as themeTokens, u as tokens, t as useNatureTheme, Fe as useReveal, n as useThemeComponents, e as useThemeVariant, a as vars };
