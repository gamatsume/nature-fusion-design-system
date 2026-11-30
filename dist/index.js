"use client";
import { i as e, n as t, r as n, t as r } from "./NatureTheme-ByFEGmok.js";
import { t as i } from "./modeScript-DXZjlQLC.js";
import { _ as a, a as o, c as s, d as c, f as l, g as u, h as d, i as f, l as p, m, n as h, o as g, p as _, r as v, s as y, t as b, u as x } from "./registry-Bm7agGAQ.js";
import { Children as S, Fragment as C, cloneElement as w, createContext as T, useCallback as ee, useContext as E, useEffect as D, useId as O, useLayoutEffect as k, useMemo as te, useRef as A, useState as j, useSyncExternalStore as ne } from "react";
import { Fragment as M, jsx as N, jsxs as P } from "react/jsx-runtime";
import { Button as F } from "@base-ui/react/button";
import { useRender as re } from "@base-ui/react/use-render";
import { mergeProps as ie } from "@base-ui/react/merge-props";
import { Field as I } from "@base-ui/react/field";
import { Input as ae } from "@base-ui/react/input";
import { Checkbox as L } from "@base-ui/react/checkbox";
import { RadioGroup as R } from "@base-ui/react/radio-group";
import { Radio as z } from "@base-ui/react/radio";
import { Select as B } from "@base-ui/react/select";
import { Accordion as V } from "@base-ui/react/accordion";
import { Tabs as H } from "@base-ui/react/tabs";
import { Dialog as U } from "@base-ui/react/dialog";
import { NavigationMenu as W } from "@base-ui/react/navigation-menu";
// src/components/_shared/cx.ts
var G = (...e) => e.filter(Boolean).join(" ") || void 0;
// src/components/Button/Button.tsx
function K({ variant: t = "primary", size: n, className: r, ...i }) {
	let a = e("Button", n, "m");
	return /* @__PURE__ */ N(F, {
		...i,
		className: G("nf-button", r),
		"data-variant": t,
		"data-size": a
	});
}
// src/components/_shared/icons.tsx
var q = {
	width: 16,
	height: 16,
	viewBox: "0 0 16 16",
	fill: "none",
	"aria-hidden": !0
}, J = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m3 8.5 3.2 3L13 4.5",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), oe = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M3.5 8h9",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round"
	})
}), Y = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m4 6 4 4 4-4",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), se = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m4 4 8 8M12 4l-8 8",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round"
	})
}), ce = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M9 3h4v4M13 3 7.5 8.5M11 9.5V12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h2.5",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), le = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M2.5 4.5h11M2.5 8h11M2.5 11.5h11",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round"
	})
}), X = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m10 4-4 4 4 4",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), ue = (e) => /* @__PURE__ */ N("svg", {
	...q,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "m6 4 4 4-4 4",
		stroke: "currentColor",
		strokeWidth: "1.75",
		strokeLinecap: "round",
		strokeLinejoin: "round"
	})
}), de = (e) => /* @__PURE__ */ N("svg", {
	...q,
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
function fe({ render: e, external: t, className: n, children: r, ...i }) {
	return re({
		defaultTagName: "a",
		render: e,
		props: ie({
			className: G("nf-link", n),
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
function pe({ label: e, description: t, error: n, className: r, required: i, disabled: a, ...o }) {
	return /* @__PURE__ */ P(I.Root, {
		className: G("nf-field", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ P(I.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ N("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ N(ae, {
				className: "nf-control",
				required: i,
				...o
			}),
			t && /* @__PURE__ */ N(I.Description, {
				className: "nf-field__description",
				children: t
			}),
			n ? /* @__PURE__ */ N(I.Error, {
				className: "nf-field__error",
				match: !0,
				children: n
			}) : /* @__PURE__ */ P(M, { children: [
				i && /* @__PURE__ */ N(I.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "入力してください"
				}),
				/* @__PURE__ */ N(I.Error, {
					className: "nf-field__error",
					match: "typeMismatch",
					children: "形式を確認してください"
				}),
				/* @__PURE__ */ N(I.Error, {
					className: "nf-field__error",
					match: "rangeUnderflow",
					children: o.min === void 0 ? "値が小さすぎます" : `${o.min}以上で入力してください`
				}),
				/* @__PURE__ */ N(I.Error, {
					className: "nf-field__error",
					match: "rangeOverflow",
					children: o.max === void 0 ? "値が大きすぎます" : `${o.max}以下で入力してください`
				})
			] })
		]
	});
}
// src/components/Checkbox/Checkbox.tsx
function me({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ P("label", {
		className: G("nf-checkbox", t),
		children: [/* @__PURE__ */ N(L.Root, {
			className: "nf-checkbox__box",
			...n,
			children: /* @__PURE__ */ P(L.Indicator, {
				className: "nf-checkbox__indicator",
				children: [/* @__PURE__ */ N(J, { className: "nf-checkbox__check" }), /* @__PURE__ */ N(oe, { className: "nf-checkbox__minus" })]
			})
		}), e]
	});
}
// src/components/Radio/Radio.tsx
function he({ label: e, className: t, children: n, ...r }) {
	let i = O();
	return /* @__PURE__ */ P("div", {
		className: G("nf-field", "nf-radio-group", t),
		children: [/* @__PURE__ */ N("div", {
			id: i,
			className: "nf-field__label",
			children: e
		}), /* @__PURE__ */ N(R, {
			"aria-labelledby": i,
			className: "nf-radio-group__items",
			...r,
			children: n
		})]
	});
}
function ge({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ P("label", {
		className: G("nf-radio", t),
		children: [/* @__PURE__ */ N(z.Root, {
			className: "nf-radio__circle",
			...n,
			children: /* @__PURE__ */ N(z.Indicator, { className: "nf-radio__dot" })
		}), e]
	});
}
// src/components/Select/Select.tsx
function _e({ label: e, items: t, placeholder: n = "選択してください", error: r, onValueChange: i, className: a, ...o }) {
	return /* @__PURE__ */ N(I.Root, {
		className: G("nf-field", "nf-select", a),
		invalid: r ? !0 : void 0,
		disabled: o.disabled,
		children: /* @__PURE__ */ P(B.Root, {
			items: t,
			onValueChange: (e) => i?.(e),
			...o,
			children: [
				/* @__PURE__ */ P(B.Label, {
					className: "nf-field__label",
					children: [e, o.required && /* @__PURE__ */ N("span", {
						className: "nf-field__required",
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				/* @__PURE__ */ P(B.Trigger, {
					className: "nf-control nf-select__trigger",
					children: [/* @__PURE__ */ N(B.Value, {
						className: "nf-select__value",
						placeholder: n
					}), /* @__PURE__ */ N(B.Icon, {
						className: "nf-select__icon",
						children: /* @__PURE__ */ N(Y, {})
					})]
				}),
				r ? /* @__PURE__ */ N(I.Error, {
					className: "nf-field__error",
					match: !0,
					children: r
				}) : o.required && /* @__PURE__ */ N(I.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "選択してください"
				}),
				/* @__PURE__ */ N(B.Portal, { children: /* @__PURE__ */ N(B.Positioner, {
					className: "nf-select__positioner",
					sideOffset: 4,
					alignItemWithTrigger: !1,
					children: /* @__PURE__ */ N(B.Popup, {
						className: "nf-select__popup",
						children: /* @__PURE__ */ N(B.List, {
							className: "nf-select__list",
							children: t.map((e) => /* @__PURE__ */ P(B.Item, {
								value: e.value,
								disabled: e.disabled,
								className: "nf-select__item",
								children: [/* @__PURE__ */ N(B.ItemIndicator, {
									className: "nf-select__item-indicator",
									children: /* @__PURE__ */ N(J, {})
								}), /* @__PURE__ */ N(B.ItemText, { children: e.label })]
							}, e.value))
						})
					})
				}) })
			]
		})
	});
}
// src/components/Accordion/Accordion.tsx
function ve({ className: e, ...t }) {
	return /* @__PURE__ */ N(V.Root, {
		className: G("nf-accordion", e),
		...t
	});
}
function ye({ title: e, children: t, className: n, ...r }) {
	return /* @__PURE__ */ P(V.Item, {
		className: G("nf-accordion__item", n),
		...r,
		children: [/* @__PURE__ */ N(V.Header, {
			className: "nf-accordion__header",
			children: /* @__PURE__ */ P(V.Trigger, {
				className: "nf-accordion__trigger",
				children: [/* @__PURE__ */ N("span", { children: e }), /* @__PURE__ */ N(Y, { className: "nf-accordion__icon" })]
			})
		}), /* @__PURE__ */ N(V.Panel, {
			className: "nf-accordion__panel",
			children: /* @__PURE__ */ N("div", {
				className: "nf-accordion__content",
				children: t
			})
		})]
	});
}
// src/components/Tabs/Tabs.tsx
function be({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, className: i, ...a }) {
	return /* @__PURE__ */ P(H.Root, {
		className: G("nf-tabs", i),
		value: t,
		defaultValue: n,
		onValueChange: (e) => r?.(e),
		children: [/* @__PURE__ */ P(H.List, {
			className: "nf-tabs__list",
			"aria-label": a["aria-label"],
			children: [e.map((e) => /* @__PURE__ */ N(H.Tab, {
				value: e.value,
				disabled: e.disabled,
				className: "nf-tabs__tab",
				children: e.label
			}, e.value)), /* @__PURE__ */ N(H.Indicator, { className: "nf-tabs__indicator" })]
		}), e.map((e) => /* @__PURE__ */ N(H.Panel, {
			value: e.value,
			className: "nf-tabs__panel",
			children: e.content
		}, e.value))]
	});
}
// src/components/Dialog/Dialog.tsx
var xe = U.Close;
function Se({ trigger: e, title: t, description: n, children: r, footer: i, open: a, defaultOpen: o, onOpenChange: s, onOpenChangeComplete: c }) {
	return /* @__PURE__ */ P(U.Root, {
		open: a,
		defaultOpen: o,
		onOpenChange: (e) => s?.(e),
		onOpenChangeComplete: c,
		children: [e && /* @__PURE__ */ N(U.Trigger, { render: e }), /* @__PURE__ */ P(U.Portal, { children: [/* @__PURE__ */ N(U.Backdrop, { className: "nf-dialog__backdrop" }), /* @__PURE__ */ P(U.Popup, {
			className: "nf-dialog__popup",
			children: [
				/* @__PURE__ */ N(U.Title, {
					className: "nf-dialog__title",
					children: t
				}),
				n && /* @__PURE__ */ N(U.Description, {
					className: "nf-dialog__description",
					children: n
				}),
				r && /* @__PURE__ */ N("div", {
					className: "nf-dialog__body",
					children: r
				}),
				/* @__PURE__ */ N("div", {
					className: "nf-dialog__footer",
					children: i ?? /* @__PURE__ */ N(U.Close, {
						render: /* @__PURE__ */ N(K, { variant: "secondary" }),
						children: "閉じる"
					})
				}),
				/* @__PURE__ */ N(U.Close, {
					className: "nf-dialog__close",
					"aria-label": "閉じる",
					children: /* @__PURE__ */ N(se, {})
				})
			]
		})] })]
	});
}
// src/components/Navigation/Navigation.tsx
var Z = T({ placement: "bar" });
function Ce({ items: e, className: t, "aria-label": n = "メイン" }) {
	let { placement: r, onNavigate: i } = E(Z);
	return /* @__PURE__ */ N(W.Root, {
		className: G("nf-navigation", t),
		"data-placement": r,
		orientation: r === "drawer" ? "vertical" : "horizontal",
		"aria-label": n,
		children: /* @__PURE__ */ N(W.List, {
			className: "nf-navigation__list",
			children: e.map((e) => /* @__PURE__ */ N(W.Item, {
				className: "nf-navigation__item",
				children: /* @__PURE__ */ N(W.Link, {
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
var we = `(min-width: ${y.pc})`;
function Te({ variant: t, logo: n, navigation: r, actions: i, drawerActions: a, skipTo: o, skipLabel: s = "本文へスキップ", menuLabel: c = "メニュー", className: l }) {
	let u = e("Header", t, "standard"), [d, f] = j(!1);
	return D(() => {
		if (!d) return;
		let e = window.matchMedia(we), t = () => e.matches && f(!1);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [d]), /* @__PURE__ */ P("header", {
		className: G("nf-header", l),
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
				r && /* @__PURE__ */ N(Z.Provider, {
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
				r && /* @__PURE__ */ P(U.Root, {
					open: d,
					onOpenChange: f,
					children: [/* @__PURE__ */ P(U.Trigger, {
						className: "nf-header__menu-button",
						children: [/* @__PURE__ */ N(le, {
							width: 20,
							height: 20
						}), /* @__PURE__ */ N("span", { children: c })]
					}), /* @__PURE__ */ P(U.Portal, { children: [/* @__PURE__ */ N(U.Backdrop, { className: "nf-header__backdrop" }), /* @__PURE__ */ P(U.Popup, {
						className: "nf-header__drawer",
						"data-variant": u,
						children: [
							/* @__PURE__ */ P("div", {
								className: "nf-header__drawer-head",
								children: [/* @__PURE__ */ N(U.Title, {
									className: "nf-header__drawer-title",
									children: c
								}), /* @__PURE__ */ N(U.Close, {
									className: "nf-header__close",
									"aria-label": "閉じる",
									children: /* @__PURE__ */ N(se, {
										width: 20,
										height: 20
									})
								})]
							}),
							/* @__PURE__ */ N(Z.Provider, {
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
var Ee = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return w(e, {
			className: G("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ N("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function De({ variant: t, logo: n, description: r, groups: i, navigationLabel: a = "フッター", copyright: o, className: s }) {
	let c = e("Footer", t, "standard");
	return /* @__PURE__ */ P("footer", {
		className: G("nf-footer", s),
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
							children: e.links.map((e) => /* @__PURE__ */ N("li", { children: /* @__PURE__ */ N(Ee, { link: e }) }, e.href))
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
function Oe({ variant: t, title: n, lead: r, actions: i, eyebrow: a, background: o, effect: s, headingLevel: c = 1, className: l }) {
	let u = e("Hero", t, "standard"), d = c === 1 ? "h1" : "h2", f = A(null), p = A(null);
	return k(() => {
		let e = f.current, t = p.current;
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
		ref: f,
		className: G("nf-hero", l),
		"data-variant": u,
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
				ref: p,
				className: "nf-container nf-hero__content",
				children: [
					a && /* @__PURE__ */ N("p", {
						className: "nf-hero__eyebrow",
						children: a
					}),
					/* @__PURE__ */ N(d, {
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
			})
		]
	});
}
// src/components/Card/Card.tsx
function ke({ variant: t, title: n, href: r, linkRender: i, media: a, meta: o, children: s, headingLevel: c = 3, className: l }) {
	let u = e("Card", t, "standard"), d = `h${c}`, f = !!(r || i), p = f ? i ? w(i, {
		className: "nf-card__link",
		children: n
	}) : /* @__PURE__ */ N("a", {
		className: "nf-card__link",
		href: r,
		children: n
	}) : n;
	return /* @__PURE__ */ P("article", {
		className: G("nf-card", l),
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
function Ae({ variant: t, label: n, children: r, index: i, defaultIndex: a = 0, onIndexChange: o, prevLabel: s = "前のスライド", nextLabel: c = "次のスライド", className: l }) {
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
		className: G("nf-carousel", l),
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
					children: /* @__PURE__ */ N(X, {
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
					children: /* @__PURE__ */ N(ue, {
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
var Q = [], je = "--nf-app-header-height";
function Me({ title: e, subtitle: t, headingLevel: n = 1, nav: r, navLabel: i = "メイン", tools: a, sticky: o, className: s }) {
	let c = `h${n}`, l = A(null);
	return D(() => {
		let e = l.current;
		if (!o || !e) return;
		let t = document.documentElement, n = {
			el: e,
			write: () => t.style.setProperty(je, `${e.offsetHeight}px`)
		};
		Q.push(n);
		let r = () => Q[0] === n && n.write();
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => {
			i.disconnect();
			let e = Q[0] === n;
			Q.splice(Q.indexOf(n), 1), e && (Q.length ? Q[0].write() : t.style.removeProperty(je));
		};
	}, [o]), /* @__PURE__ */ N("header", {
		ref: l,
		className: G("nf-app-header", s),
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
function Ne({ href: e, render: t, current: n, children: r }) {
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
var Pe = /* @__PURE__ */ new Map(), Fe = /* @__PURE__ */ new Set(), $ = {
	get(e) {
		try {
			return localStorage.getItem(e);
		} catch {
			return Pe.get(e) ?? null;
		}
	},
	set(e, t) {
		try {
			t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
		} catch {
			Pe.set(e, t);
		}
		Fe.forEach((e) => e());
	},
	subscribe(e) {
		return Fe.add(e), window.addEventListener("storage", e), () => {
			Fe.delete(e), window.removeEventListener("storage", e);
		};
	}
}, Ie = {
	width: 16,
	height: 16,
	viewBox: "0 0 16 16",
	fill: "none",
	"aria-hidden": !0
}, Le = (e) => /* @__PURE__ */ P("svg", {
	...Ie,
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
}), Re = (e) => /* @__PURE__ */ N("svg", {
	...Ie,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M13.5 9.6A5.5 5.5 0 1 1 6.4 2.5a4.5 4.5 0 0 0 7.1 7.1Z",
		stroke: "currentColor",
		strokeWidth: "1.5",
		strokeLinejoin: "round"
	})
}), ze = (e) => /* @__PURE__ */ N("svg", {
	...Ie,
	...e,
	children: /* @__PURE__ */ N("path", {
		d: "M6 4h.01M10 4h.01M6 8h.01M10 8h.01M6 12h.01M10 12h.01",
		stroke: "currentColor",
		strokeWidth: "2.5",
		strokeLinecap: "round"
	})
}), Be = (e) => e === "light" || e === "dark", Ve = () => {
	let e = document.documentElement.getAttribute("data-mode");
	return Be(e) ? e : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
function He({ storageKey: e = "nf-mode", legacyStorageKey: t, darkLabel: n = "ダーク", lightLabel: r = "ライト", onModeChange: i, variant: a = "secondary", className: o, ...s }) {
	D(() => {
		if (!t || t === e) return;
		let n = $.get(t);
		Be(n) && !Be($.get(e)) && $.set(e, n), n !== null && $.set(t, null);
	}, [e, t]);
	let c = () => {
		let t = Ve() === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-mode", t), $.set(e, t), i?.(t);
	};
	return /* @__PURE__ */ P(K, {
		...s,
		variant: a,
		className: G("nf-mode-toggle", o),
		onClick: c,
		children: [/* @__PURE__ */ P("span", {
			className: "nf-mode-toggle__to-dark",
			children: [/* @__PURE__ */ N(Re, {}), /* @__PURE__ */ N("span", {
				className: "nf-tool-label",
				children: n
			})]
		}), /* @__PURE__ */ P("span", {
			className: "nf-mode-toggle__to-light",
			children: [/* @__PURE__ */ N(Le, {}), /* @__PURE__ */ N("span", {
				className: "nf-tool-label",
				children: r
			})]
		})]
	});
}
// src/components/EmptyState/EmptyState.tsx
function Ue({ size: e = "inline", children: t, description: n, action: r, className: i }) {
	return /* @__PURE__ */ P("div", {
		className: G("nf-empty-state", i),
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
var We = (e) => S.toArray(e).length === 0;
function Ge({ title: e, headingLevel: t = 2, meta: n, actions: r, emphasis: i = "default", empty: a, emptyLayout: o = "inline", footer: s, children: c, id: l, className: u }) {
	let d = O(), f = `h${t}`, p = a !== void 0 && We(c), m = p && o === "inline", h = typeof a != "string" && typeof a != "number";
	return /* @__PURE__ */ P("section", {
		id: l,
		className: G("nf-panel", u),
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
					m && N(h ? "div" : Ue, {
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
				children: p ? h ? a : /* @__PURE__ */ N(Ue, {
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
var Ke = () => () => {}, qe = (e) => {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string"))] : null;
	} catch {
		return null;
	}
}, Je = (e, t) => {
	if (!t) return e;
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.map((e) => n.get(e)).filter((e) => !!e), ...e.filter((e) => !t.includes(e.id))];
}, Ye = 4;
function Xe({ items: e, storageKey: t, reorderable: n = !0, editing: r = !1, dense: i = !0, handleLabel: a = (e) => `「${e}」を移動（矢印キー）`, resetLabel: o = "並び順を元に戻す", editingHint: s = "ドラッグ、矢印キー、または「前へ」「後ろへ」で移動", prevLabel: c = (e) => `「${e}」を前へ`, nextLabel: l = (e) => `「${e}」を後ろへ`, onOrderChange: u, className: d }) {
	let [f, p] = j(null), m = ne(t ? $.subscribe : Ke, () => t ? $.get(t) : f, () => null), h = te(() => Je(e, qe(m)), [e, m]), g = h.map((e) => e.id), _ = g.some((t, n) => t !== e[n]?.id), v = (e) => t ? $.set(t, e) : p(e), [y, b] = j(""), x = A(/* @__PURE__ */ new Map()), [S, C] = j(null);
	D(() => {
		S && x.current.get(S)?.focus();
	}, [S, m]);
	let w = (e) => (t) => {
		t ? x.current.set(e, t) : x.current.delete(e);
	}, T = (e, t, n = "handle") => {
		if (e < 0 || t < 0 || t >= g.length || e === t) return;
		let r = [...g], [i] = r.splice(e, 1);
		r.splice(t, 0, i), v(JSON.stringify(r)), u?.(r);
		let a = h[e].label;
		b(`「${a}」を ${t + 1} 番目へ移動（全 ${g.length} 件）`), C(n === "handle" ? i : `${i}:${n}`);
	}, [E, O] = j({}), k = A(/* @__PURE__ */ new Map()), M = A(null), F = i && g.length > 0 && g.every((e) => E[e] !== void 0), re = ee((e) => (t) => {
		t ? k.current.set(e, t) : k.current.delete(e);
	}, []);
	D(() => {
		if (!i || !M.current) return;
		let e = M.current, t = () => {
			let t = parseFloat(getComputedStyle(e).columnGap) || 0;
			O((e) => {
				let n = {};
				for (let [e, r] of k.current) n[e] = Math.ceil((r.getBoundingClientRect().height + t) / Ye);
				return Object.keys(n).length === Object.keys(e).length && Object.keys(n).every((t) => e[t] === n[t]) ? e : n;
			});
		};
		t();
		let n = new ResizeObserver(t);
		n.observe(e);
		for (let e of k.current.values()) n.observe(e);
		return () => n.disconnect();
	}, [i, h]);
	let [ie, I] = j(!1);
	D(() => {
		let e = M.current;
		if (!e) return;
		let t = () => I(getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length === 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []);
	let [ae, L] = j(null), [R, z] = j(null), [B, V] = j(null), H = () => {
		L(null), z(null), V(null);
	};
	return /* @__PURE__ */ P("div", {
		className: G("nf-dashboard-grid", d),
		"data-editing": n && r || void 0,
		children: [
			n && (r || _) && /* @__PURE__ */ P("div", {
				className: "nf-dashboard-grid__toolbar",
				children: [r && /* @__PURE__ */ N("p", {
					className: "nf-dashboard-grid__hint",
					children: s
				}), _ && /* @__PURE__ */ N(K, {
					size: "s",
					variant: "secondary",
					onClick: () => {
						v(null), u?.(e.map((e) => e.id)), b("並び順を元に戻しました"), n && e[0] && C(e[0].id);
					},
					children: o
				})]
			}),
			/* @__PURE__ */ N("div", {
				ref: M,
				className: "nf-dashboard-grid__items",
				"data-packed": F || void 0,
				style: F ? { gridAutoRows: `${Ye}px` } : void 0,
				children: h.map((e, t) => /* @__PURE__ */ P("div", {
					className: "nf-dashboard-grid__item",
					"data-span": e.span,
					"data-dragging": R === e.id || void 0,
					"data-over": B === e.id || void 0,
					style: {
						"--nf-dashboard-span": e.span,
						gridRowEnd: F ? `span ${E[e.id]}` : void 0
					},
					draggable: n && ae === e.id,
					onDragStart: (t) => {
						t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.id), z(e.id);
					},
					onDragOver: (t) => {
						R && R !== e.id && (t.preventDefault(), t.dataTransfer.dropEffect = "move", B !== e.id && V(e.id));
					},
					onDrop: (e) => {
						e.preventDefault(), R && T(g.indexOf(R), t), H();
					},
					onDragEnd: H,
					children: [n && /* @__PURE__ */ P("div", {
						className: "nf-dashboard-grid__bar",
						children: [
							r && /* @__PURE__ */ N(K, {
								ref: w(`${e.id}:prev`),
								size: "s",
								variant: "secondary",
								className: "nf-dashboard-grid__step",
								"aria-label": c(e.label),
								disabled: t === 0,
								focusableWhenDisabled: !0,
								onClick: () => T(t, t - 1, "prev"),
								children: N(ie ? de : X, {})
							}),
							/* @__PURE__ */ N("button", {
								type: "button",
								ref: w(e.id),
								className: "nf-dashboard-grid__handle",
								"aria-label": a(e.label),
								title: "ドラッグ・矢印キーで並び替え",
								onPointerDown: () => L(e.id),
								onPointerUp: () => L(null),
								onBlur: () => C((t) => t === e.id ? null : t),
								onKeyDown: (e) => {
									let n = !!M.current && getComputedStyle(M.current).gridTemplateColumns.trim().split(/\s+/).length === 1, r = e.key === "ArrowLeft" || n && e.key === "ArrowUp", i = e.key === "ArrowRight" || n && e.key === "ArrowDown";
									r ? (e.preventDefault(), T(t, t - 1)) : i ? (e.preventDefault(), T(t, t + 1)) : e.key === "Home" ? (e.preventDefault(), T(t, 0)) : e.key === "End" && (e.preventDefault(), T(t, g.length - 1));
								},
								children: /* @__PURE__ */ N(ze, {})
							}),
							r && /* @__PURE__ */ N(K, {
								ref: w(`${e.id}:next`),
								size: "s",
								variant: "secondary",
								className: "nf-dashboard-grid__step",
								"aria-label": l(e.label),
								disabled: t === h.length - 1,
								focusableWhenDisabled: !0,
								onClick: () => T(t, t + 1, "next"),
								children: N(ie ? Y : ue, {})
							})
						]
					}), /* @__PURE__ */ N("div", {
						ref: re(e.id),
						className: "nf-dashboard-grid__content",
						children: e.node
					})]
				}, e.id))
			}),
			/* @__PURE__ */ N("p", {
				className: "nf-visually-hidden",
				role: "status",
				children: y
			})
		]
	});
}
// src/components/Pager/Pager.tsx
function Ze({ labels: e, index: t, onIndexChange: n, order: r = "timeline", unit: i = "ページ", resetTo: a = 0, resetLabel: o, children: s, className: c }) {
	let l = O(), u = A(null);
	if (e.length < 2) return s ? /* @__PURE__ */ N("div", {
		className: G("nf-pager", c),
		children: /* @__PURE__ */ N("span", {
			className: "nf-pager__extra",
			children: s
		})
	}) : null;
	let d = e.length - 1, f = r === "timeline", p = f ? t + 1 : t - 1, m = f ? t - 1 : t + 1, h = (e) => e >= 0 && e <= d, g = f && !!o, _ = t === a;
	return /* @__PURE__ */ P("div", {
		className: G("nf-pager", c),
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
				children: /* @__PURE__ */ N(X, {})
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
				}), /* @__PURE__ */ N(Y, {})]
			}),
			/* @__PURE__ */ N("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `次の${i}`,
				"aria-disabled": !h(m) || void 0,
				onClick: () => h(m) && n(m),
				children: /* @__PURE__ */ N(ue, {})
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
function Qe({ tone: e = "neutral", variant: t = "soft", children: n, className: r }) {
	return /* @__PURE__ */ N("span", {
		className: G("nf-badge", r),
		"data-tone": e,
		"data-variant": t,
		children: n
	});
}
function $e({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ P("span", {
		className: G("nf-tag", n),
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
function et({ caption: e, hideCaption: t, stickyHeader: n, maxHeight: r, zebra: i, fullWidth: a = !0, children: o, className: s }) {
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
		className: G("nf-table", s),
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
// src/components/DateGrid/DateGrid.tsx
var tt = {
	full: "できた",
	part: "一部",
	zero: "できなかった",
	none: "記録なし"
}, nt = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
];
function rt({ year: e, month: t, values: n, caption: r, hideCaption: i, weekStart: a = 0, today: o, levelLabels: s, legend: c = !0, onPickDay: l, dayLabel: u, className: d }) {
	let f = {
		...tt,
		...s
	}, p = (e, n) => u ? u(e, n) : `${t}月${e}日${e === o ? "（今日）" : ""} ${f[n]}`, m = new Date(e, t - 1, 1).getDay(), h = new Date(e, t, 0).getDate(), g = (m - a + 7) % 7, _ = [...Array(g).fill(null), ...Array.from({ length: h }, (e, t) => t + 1)];
	for (; _.length % 7;) _.push(null);
	let v = Array.from({ length: _.length / 7 }, (e, t) => _.slice(t * 7, t * 7 + 7)), y = Array.from({ length: 7 }, (e, t) => nt[(t + a) % 7]);
	return /* @__PURE__ */ P("div", {
		className: G("nf-date-grid", d),
		children: [/* @__PURE__ */ P("table", {
			className: "nf-date-grid__table",
			children: [
				/* @__PURE__ */ N("caption", {
					className: i ? "nf-visually-hidden" : "nf-date-grid__caption",
					children: r
				}),
				/* @__PURE__ */ N("thead", { children: /* @__PURE__ */ N("tr", { children: y.map((e) => /* @__PURE__ */ N("th", {
					scope: "col",
					abbr: `${e}曜日`,
					children: e
				}, e)) }) }),
				/* @__PURE__ */ N("tbody", { children: v.map((e, t) => /* @__PURE__ */ N("tr", { children: e.map((e, t) => {
					if (e === null) return /* @__PURE__ */ N("td", {}, t);
					let r = n[e] ?? "none";
					if (l && r !== "none") {
						let n = p(e, r);
						return /* @__PURE__ */ N("td", {
							"aria-current": e === o ? "date" : void 0,
							children: /* @__PURE__ */ N("button", {
								type: "button",
								className: "nf-date-grid__mark nf-date-grid__pick",
								"data-level": r,
								"data-today": e === o || void 0,
								"aria-label": n,
								title: n,
								onClick: () => l(e),
								children: e
							})
						}, t);
					}
					return /* @__PURE__ */ P("td", {
						"aria-current": e === o ? "date" : void 0,
						children: [/* @__PURE__ */ N("span", {
							className: "nf-date-grid__mark",
							"data-level": r,
							"data-today": e === o || void 0,
							children: e
						}), /* @__PURE__ */ N("span", {
							className: "nf-visually-hidden",
							children: e === o ? `今日・${f[r]}` : f[r]
						})]
					}, t);
				}) }, t)) })
			]
		}), c && /* @__PURE__ */ N("ul", {
			className: "nf-date-grid__legend",
			"aria-label": "凡例",
			children: [
				"full",
				"part",
				"zero",
				"none"
			].map((e) => /* @__PURE__ */ P("li", { children: [/* @__PURE__ */ N("span", {
				className: "nf-date-grid__swatch",
				"data-level": e,
				"aria-hidden": "true"
			}), f[e]] }, e))
		})]
	});
}
// src/components/Chart/BarChart.tsx
function it({ data: e, label: t, showLabel: n, orientation: r = "vertical", max: i, format: a = (e) => e, height: o = "4rem", edgeLabels: s = !0, className: c }) {
	let l = i ?? Math.max(1, ...e.map((e) => Math.max(e.value, e.secondary ?? 0))), u = (e) => `${Math.max(0, Math.min(1, e / l)) * 100}%`, d = e.some((e) => e.secondary !== void 0);
	return /* @__PURE__ */ P("figure", {
		className: G("nf-bar-chart", c),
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
function at({ values: e, label: t, description: n, area: r, width: i = 96, height: a = 24, className: o }) {
	let s = e.length, c = Math.min(...e), l = Math.max(...e), u = l - c || 1, d = e.map((e, t) => [s < 2 ? i / 2 : 2 + t * (i - 4) / (s - 1), 2 + (1 - (e - c) / u) * (a - 4)]), f = d.map(([e, t]) => `${e.toFixed(1)},${t.toFixed(1)}`).join(" "), p = n ?? (s ? `最初 ${e[0]}、最後 ${e[s - 1]}、最小 ${c}、最大 ${l}` : "データなし"), m = d[s - 1];
	return /* @__PURE__ */ P("svg", {
		className: G("nf-sparkline", o),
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
function ot({ children: e, className: t }) {
	return /* @__PURE__ */ N("dl", {
		className: G("nf-stat-group", t),
		children: e
	});
}
function st({ label: e, value: t, unit: n, note: r, meter: i, size: a = "m", className: o }) {
	return /* @__PURE__ */ P("div", {
		className: G("nf-stat", o),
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
function ct({ children: e, separator: t = "・", className: n }) {
	let r = S.toArray(e);
	return r.length ? /* @__PURE__ */ N("p", {
		className: G("nf-meta-line", n),
		children: r.map((e, n) => /* @__PURE__ */ P(C, { children: [n > 0 && /* @__PURE__ */ N("span", {
			className: "nf-meta-line__sep",
			"aria-hidden": "true",
			children: t
		}), e] }, n))
	}) : null;
}
// src/components/Checklist/Checklist.tsx
function lt({ children: e, className: t }) {
	return /* @__PURE__ */ N("ul", {
		className: G("nf-checklist", t),
		children: e
	});
}
function ut({ done: e, children: t, meta: n, doneLabel: r = "完了", todoLabel: i = "未完了", className: a }) {
	return /* @__PURE__ */ P("li", {
		className: G("nf-checklist__item", a),
		"data-done": e || void 0,
		children: [
			/* @__PURE__ */ N("span", {
				className: "nf-checklist__mark",
				"aria-hidden": "true",
				children: e ? /* @__PURE__ */ N(J, {}) : /* @__PURE__ */ N("span", { className: "nf-checklist__dot" })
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
function dt({ children: e, className: t }) {
	return /* @__PURE__ */ N("div", {
		className: G("nf-prose", t),
		children: e
	});
}
export { ve as Accordion, ye as AccordionItem, Me as AppHeader, Ne as AppHeaderLink, Qe as Badge, it as BarChart, K as Button, ke as Card, Ae as Carousel, me as Checkbox, lt as Checklist, ut as ChecklistItem, Xe as DashboardGrid, rt as DateGrid, Se as Dialog, xe as DialogClose, Ue as EmptyState, De as Footer, Te as Header, Oe as Hero, fe as Link, ct as MetaLine, He as ModeToggle, r as NatureTheme, Ce as Navigation, Z as NavigationPlacementContext, Ze as Pager, Ge as Panel, dt as Prose, ge as Radio, he as RadioGroup, _e as Select, at as Sparkline, st as Stat, ot as StatGroup, et as Table, be as Tabs, $e as Tag, pe as TextField, f as baseTheme, y as breakpoints, s as colorPalettes, p as colorTones, o as defineTheme, i as modeScript, x as modes, v as mossTheme, h as oceanTheme, c as ref, g as resolveMode, l as tailwindTokens, b as themeDefinitions, _ as themeModes, m as themeNames, d as themeTokens, u as tokens, t as useNatureTheme, n as useThemeComponents, e as useThemeVariant, a as vars };
