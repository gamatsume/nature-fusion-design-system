"use client";
import { a as e, c as t, d as n, f as r, i, l as a, n as o, o as s, p as c, r as l, t as u, u as d } from "./riseOnView-f1stAmnD.js";
import { r as f, t as p } from "./motionScript-BGc98QaI.js";
import { _ as m, a as h, b as g, c as _, d as v, f as y, g as b, h as x, i as S, l as C, m as w, n as T, o as E, p as ee, r as D, s as O, t as k, u as A, v as j, x as te, y as ne } from "./registry-BeJTQhTZ.js";
import { Children as M, Fragment as re, cloneElement as N, createContext as P, useCallback as ie, useContext as ae, useEffect as F, useId as I, useLayoutEffect as L, useMemo as oe, useRef as R, useState as z, useSyncExternalStore as se } from "react";
import { Fragment as ce, jsx as B, jsxs as V } from "react/jsx-runtime";
import { Button as H } from "@base-ui/react/button";
import { useRender as le } from "@base-ui/react/use-render";
import { mergeProps as ue } from "@base-ui/react/merge-props";
import { Field as U } from "@base-ui/react/field";
import { Input as de } from "@base-ui/react/input";
import { Checkbox as fe } from "@base-ui/react/checkbox";
import { Switch as pe } from "@base-ui/react/switch";
import { Tooltip as me } from "@base-ui/react/tooltip";
import { RadioGroup as he } from "@base-ui/react/radio-group";
import { Radio as ge } from "@base-ui/react/radio";
import { Select as W } from "@base-ui/react/select";
import { Toast as G } from "@base-ui/react/toast";
import { Accordion as _e } from "@base-ui/react/accordion";
import { Tabs as K } from "@base-ui/react/tabs";
import { Dialog as q } from "@base-ui/react/dialog";
import { AlertDialog as ve } from "@base-ui/react/alert-dialog";
import { Drawer as ye } from "@base-ui/react/drawer";
import { NavigationMenu as be } from "@base-ui/react/navigation-menu";
import { Toggle as xe } from "@base-ui/react/toggle";
import { ToggleGroup as Se } from "@base-ui/react/toggle-group";
// src/icons/glyph.ts
var J = (e) => e, Ce = (e) => e.parts.some((e) => e.fill === "filled"), Y = (e, t, n) => `M${e + n} ${t}a${n} ${n} 0 1 1-${2 * n} 0 ${n} ${n} 0 0 1 ${2 * n} 0Z`, we = {
	16: {
		regular: 1.5,
		semibold: 2
	},
	20: {
		regular: 1.5,
		semibold: 2
	},
	24: {
		regular: 2,
		semibold: 2.5
	}
}, Te = [
	16,
	20,
	24
], Ee = ["regular", "semibold"], De = (e, t, n) => e.dense && t === 16 ? "regular" : n, Oe = (e) => {
	let { regular: t, semibold: n } = we[e];
	return `calc(${t}px + ${n - t}px * clamp(0, (var(--nf-icon-weight, 400) - 500) / 100, 1))`;
}, ke = { transition: "fill-opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing), opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing)" };
function Ae({ glyph: e, size: t = 16, weight: n, filled: r = !1, label: i, style: a, ...o }) {
	let s = De(e, t, n ?? "regular"), c = n === void 0 && De(e, t, "semibold") === "semibold", l = r && Ce(e), u = e.parts.filter((e) => e.cut), d = "nf-icon-cut-" + I().replace(/[^\w-]/g, "");
	return /* @__PURE__ */ V("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: we[t][s],
		strokeLinecap: "round",
		strokeLinejoin: "round",
		focusable: "false",
		"data-icon": e.name,
		"data-filled": l || void 0,
		...i ? {
			role: "img",
			"aria-label": i
		} : { "aria-hidden": !0 },
		...o,
		style: c ? {
			strokeWidth: Oe(t),
			...a
		} : a,
		children: [u.length > 0 && /* @__PURE__ */ V("mask", {
			id: d,
			maskUnits: "userSpaceOnUse",
			x: "0",
			y: "0",
			width: "24",
			height: "24",
			children: [/* @__PURE__ */ B("rect", {
				width: "24",
				height: "24",
				fill: "#fff",
				stroke: "none"
			}), u.map((e, t) => /* @__PURE__ */ B("path", {
				d: e.d,
				stroke: "#000",
				fill: e.fill === "always" ? "#000" : "none",
				vectorEffect: "non-scaling-stroke"
			}, t))]
		}), e.parts.map((e, t) => /* @__PURE__ */ B("path", {
			d: e.d,
			fill: e.fill ? "currentColor" : void 0,
			fillOpacity: e.fill === "filled" && !l ? 0 : void 0,
			opacity: e.cut && l ? 0 : void 0,
			mask: u.length > 0 && e.fill === "filled" ? `url(#${d})` : void 0,
			vectorEffect: "non-scaling-stroke",
			style: e.fill === "filled" || e.cut ? ke : void 0
		}, t))]
	});
}
var X = (e) => {
	let t = (t) => /* @__PURE__ */ B(Ae, {
		glyph: e,
		...t
	});
	return t.displayName = e.name.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase()) + "Icon", t.glyph = e, t;
}, je = J({
	name: "bell",
	meaning: "通知",
	aliases: [
		"通知",
		"ベル",
		"お知らせ",
		"notification",
		"alert"
	],
	keyline: "portrait",
	parts: [{
		d: "M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z",
		fill: "filled"
	}, { d: "M12 3v2M10 21.5h4" }]
}), Me = J({
	name: "calendar",
	meaning: "日付・予定",
	aliases: [
		"カレンダー",
		"日付",
		"予定",
		"date",
		"schedule",
		"event"
	],
	dense: !0,
	keyline: "square",
	parts: [
		{
			d: "M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
			fill: "filled"
		},
		{
			d: "M3 10h18",
			cut: !0
		},
		{ d: "M8 3v4M16 3v4" }
	]
}), Ne = J({
	name: "check",
	meaning: "完了・選択済み",
	aliases: [
		"チェック",
		"完了",
		"done",
		"tick"
	],
	keyline: "landscape",
	parts: [{ d: "M4.5 12.5 9.5 17.5 19.5 6.5" }]
}), Pe = J({
	name: "chevron-down",
	meaning: "開く・選択肢を出す・下へ移す",
	aliases: [
		"下",
		"開く",
		"展開",
		"caret",
		"expand-more"
	],
	keyline: "landscape",
	parts: [{ d: "M6 9l6 6 6-6" }]
}), Fe = J({
	name: "chevron-left",
	meaning: "前へ・戻る",
	aliases: [
		"左",
		"前",
		"戻る",
		"back",
		"previous"
	],
	keyline: "portrait",
	parts: [{ d: "M15 6l-6 6 6 6" }]
}), Ie = J({
	name: "chevron-right",
	meaning: "次へ・進む",
	aliases: [
		"右",
		"次",
		"進む",
		"next",
		"forward"
	],
	keyline: "portrait",
	parts: [{ d: "M9 6l6 6-6 6" }]
}), Le = J({
	name: "chevron-up",
	meaning: "閉じる・上へ移す",
	aliases: [
		"上",
		"閉じる",
		"caret",
		"expand-less"
	],
	keyline: "landscape",
	parts: [{ d: "M6 15l6-6 6 6" }]
}), Re = J({
	name: "clock",
	meaning: "時刻・時間",
	aliases: [
		"時計",
		"時刻",
		"時間",
		"履歴",
		"time",
		"clock",
		"history"
	],
	keyline: "circle",
	parts: [{ d: Y(12, 12, 9) }, { d: "M12 7v5l3.5 2" }]
}), ze = J({
	name: "close",
	meaning: "閉じる",
	aliases: [
		"閉じる",
		"バツ",
		"x",
		"dismiss",
		"cancel"
	],
	keyline: "square",
	parts: [{ d: "M6 6l12 12M18 6 6 18" }]
}), Be = J({
	name: "dice",
	meaning: "ランダムに決める",
	aliases: [
		"サイコロ",
		"ランダム",
		"無作為",
		"dice",
		"random"
	],
	dense: !0,
	keyline: "square",
	parts: [{ d: "M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" }, {
		d: [8, 16].flatMap((e) => [8, 16].map((t) => Y(e, t, .75))).join(""),
		fill: "always"
	}]
}), Ve = J({
	name: "error",
	meaning: "エラー・失敗",
	aliases: [
		"エラー",
		"失敗",
		"禁止",
		"error",
		"danger",
		"stop"
	],
	keyline: "circle",
	parts: [
		{
			d: Array.from({ length: 8 }, (e, t) => {
				let n = (t * 45 + 22.5 - 90) * Math.PI / 180;
				return `${t ? "L" : "M"}${+(12 + 9.5 * Math.cos(n)).toFixed(2)} ${+(12 + 9.5 * Math.sin(n)).toFixed(2)}`;
			}).join("") + "Z",
			fill: "filled"
		},
		{
			d: "M12 7.5V13",
			cut: !0
		},
		{
			d: Y(12, 16.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), He = J({
	name: "external",
	meaning: "別のサイトへ移る",
	aliases: [
		"外部リンク",
		"新しいタブ",
		"open in new",
		"external link"
	],
	dense: !0,
	keyline: "square",
	parts: [{ d: "M10.5 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5.5" }, { d: "M15 3h6v6M21 3l-9.5 9.5" }]
}), Ue = J({
	name: "eye",
	meaning: "表示する・見える",
	aliases: [
		"目",
		"表示",
		"見る",
		"show",
		"view",
		"visible"
	],
	keyline: "landscape",
	parts: [{ d: "M2.5 12C4.5 7.5 8 5.5 12 5.5s7.5 2 9.5 6.5c-2 4.5-5.5 6.5-9.5 6.5S4.5 16.5 2.5 12Z" }, { d: Y(12, 12, 3) }]
}), We = J({
	name: "grip",
	meaning: "つかんで動かす",
	aliases: [
		"つまみ",
		"ドラッグ",
		"drag",
		"handle",
		"並べ替え"
	],
	dense: !0,
	keyline: "portrait",
	parts: [{
		d: [9, 15].flatMap((e) => [
			6,
			12,
			18
		].map((t) => Y(e, t, .75))).join(""),
		fill: "always"
	}]
}), Ge = J({
	name: "home",
	meaning: "ホーム・トップへ移る",
	aliases: [
		"ホーム",
		"家",
		"トップ",
		"home",
		"house"
	],
	keyline: "square",
	parts: [{
		d: "M3 10.5 12 3l9 7.5V19a2 2 0 0 1-2 2h-4.5v-6h-5v6H5a2 2 0 0 1-2-2Z",
		fill: "filled"
	}]
}), Ke = J({
	name: "info",
	meaning: "情報・補足",
	aliases: [
		"情報",
		"インフォメーション",
		"補足",
		"info",
		"information"
	],
	keyline: "circle",
	parts: [
		{
			d: Y(12, 12, 9),
			fill: "filled"
		},
		{
			d: "M12 11v5.5",
			cut: !0
		},
		{
			d: Y(12, 7.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), qe = J({
	name: "link",
	meaning: "リンク・URL",
	aliases: [
		"リンク",
		"URL",
		"共有",
		"link",
		"chain",
		"permalink"
	],
	dense: !0,
	keyline: "square",
	parts: [{ d: "M10.2 13.8a3.6 3.6 0 0 0 5.1 0l3.1-3.1a3.6 3.6 0 0 0-5.1-5.1l-1 1" }, { d: "M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-3.1 3.1a3.6 3.6 0 0 0 5.1 5.1l1-1" }]
}), Je = J({
	name: "lock",
	meaning: "鍵がかかっている・変えられない",
	aliases: [
		"鍵",
		"ロック",
		"保護",
		"lock",
		"locked",
		"secure"
	],
	keyline: "portrait",
	parts: [
		{ d: "M8 11V6.5a4 4 0 0 1 8 0V11" },
		{
			d: "M4 13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z",
			fill: "filled"
		},
		{
			d: "M12 15.5v2.5",
			cut: !0
		}
	]
}), Ye = J({
	name: "menu",
	meaning: "メニューを開く",
	aliases: [
		"メニュー",
		"ハンバーガー",
		"hamburger"
	],
	dense: !0,
	keyline: "landscape",
	parts: [{ d: "M4 6.5h16M4 12h16M4 17.5h16" }]
}), Xe = J({
	name: "minus",
	meaning: "一部だけ選択（Checkbox の indeterminate）",
	aliases: [
		"マイナス",
		"indeterminate",
		"dash"
	],
	keyline: "landscape",
	parts: [{ d: "M5 12h14" }]
}), Ze = J({
	name: "monitor",
	meaning: "画面・端末の設定に従う",
	aliases: [
		"モニター",
		"画面",
		"システム",
		"display",
		"system",
		"screen"
	],
	keyline: "landscape",
	parts: [{
		d: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",
		fill: "filled"
	}, { d: "M12 17v3.5M8 20.5h8" }]
}), Qe = J({
	name: "moon",
	meaning: "ダークのモード",
	aliases: [
		"月",
		"ダーク",
		"dark mode",
		"夜"
	],
	keyline: "circle",
	parts: [{
		d: "M20.5 15A9 9 0 1 1 9 3.5a9 9 0 0 0 11.5 11.5Z",
		fill: "filled"
	}]
}), $e = J({
	name: "reset",
	meaning: "初期の値に戻す",
	aliases: [
		"リセット",
		"戻す",
		"元に戻す",
		"reset",
		"undo",
		"restore"
	],
	keyline: "circle",
	parts: [{ d: "M4.5 13A7.5 7.5 0 1 0 6.7 7.7M6.7 3.2v4.5h4.5" }]
}), et = J({
	name: "search",
	meaning: "探す",
	aliases: [
		"検索",
		"探す",
		"虫眼鏡",
		"search",
		"find",
		"magnifier"
	],
	keyline: "square",
	parts: [{ d: Y(10, 10, 7) }, { d: "M15 15l6 6" }]
}), tt = (e, t) => {
	let n = (t - 90) * Math.PI / 180;
	return `${+(12 + e * Math.cos(n)).toFixed(2)} ${+(12 + e * Math.sin(n)).toFixed(2)}`;
}, nt = J({
	name: "settings",
	meaning: "設定",
	aliases: [
		"設定",
		"歯車",
		"ギア",
		"settings",
		"gear",
		"preferences"
	],
	dense: !0,
	keyline: "circle",
	parts: [{
		d: Array.from({ length: 8 }, (e, t) => {
			let n = t * 45;
			return `${t ? "L" : "M"}${tt(6.8, n - 15)}L${tt(9, n - 9)}L${tt(9, n + 9)}L${tt(6.8, n + 15)}A6.8 6.8 0 0 1 ${tt(6.8, n + 30)}`;
		}).join("") + "Z",
		fill: "filled"
	}, {
		d: Y(12, 12, 3),
		cut: !0
	}]
}), rt = J({
	name: "shuffle",
	meaning: "入れ替える・混ぜる",
	aliases: [
		"シャッフル",
		"入れ替え",
		"混ぜる",
		"shuffle",
		"mix"
	],
	dense: !0,
	keyline: "square",
	parts: [{ d: "M3 18h2.5c1.7 0 2.9-.8 3.8-2.2l4.4-7.6C14.6 6.8 15.8 6 17.5 6H21M18 3l3 3-3 3" }, { d: "M3 6h2.5c1.7 0 2.9.8 3.8 2.2l.9 1.6M13.8 14.2l.9 1.6c.9 1.4 2.1 2.2 3.8 2.2H21M18 15l3 3-3 3" }]
}), it = J({
	name: "sort",
	meaning: "並び順を入れ替える",
	aliases: [
		"並び替え",
		"並び順",
		"order",
		"reorder"
	],
	dense: !0,
	keyline: "square",
	parts: [{ d: "M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4" }]
}), at = J({
	name: "success",
	meaning: "成功・完了した",
	aliases: [
		"成功",
		"完了",
		"OK",
		"success",
		"check circle",
		"done"
	],
	keyline: "circle",
	parts: [{
		d: Y(12, 12, 9),
		fill: "filled"
	}, {
		d: "M8 12.5l2.75 2.75L16 10",
		cut: !0
	}]
}), ot = J({
	name: "sun",
	meaning: "ライトのモード",
	aliases: [
		"太陽",
		"ライト",
		"light mode",
		"昼"
	],
	dense: !0,
	keyline: "circle",
	parts: [{
		d: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
		fill: "filled"
	}, { d: "M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.41 1.41M16.95 16.95l1.41 1.41M5.64 18.36l1.41-1.41M16.95 7.05l1.41-1.41" }]
}), st = J({
	name: "user",
	meaning: "人・アカウント",
	aliases: [
		"ユーザー",
		"人",
		"アカウント",
		"person",
		"account",
		"profile"
	],
	keyline: "circle",
	parts: [{
		d: Y(12, 8, 4),
		fill: "filled"
	}, {
		d: "M4.5 20c0-3.3 3.4-5.5 7.5-5.5s7.5 2.2 7.5 5.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z",
		fill: "filled"
	}]
}), ct = J({
	name: "warning",
	meaning: "注意・警告",
	aliases: [
		"警告",
		"注意",
		"warning",
		"caution",
		"alert triangle"
	],
	keyline: "landscape",
	parts: [
		{
			d: "M12 4l9.5 16h-19Z",
			fill: "filled"
		},
		{
			d: "M12 10v4.5",
			cut: !0
		},
		{
			d: Y(12, 17.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), lt = J({
	name: "arrow-up",
	meaning: "上へ",
	aliases: [
		"上",
		"上へ",
		"上向き",
		"up",
		"upward"
	],
	keyline: "portrait",
	parts: [{ d: "M12 20V4M6 10l6-6 6 6" }]
}), ut = J({
	name: "arrow-down",
	meaning: "下へ",
	aliases: [
		"下",
		"下へ",
		"下向き",
		"down",
		"downward"
	],
	keyline: "portrait",
	parts: [{ d: "M12 4v16M6 14l6 6 6-6" }]
}), dt = J({
	name: "arrow-left",
	meaning: "左へ・戻る",
	aliases: [
		"左",
		"戻る",
		"前",
		"back",
		"previous",
		"left"
	],
	keyline: "landscape",
	parts: [{ d: "M20 12H4M10 6l-6 6 6 6" }]
}), ft = J({
	name: "arrow-right",
	meaning: "右へ・進む",
	aliases: [
		"右",
		"進む",
		"次",
		"forward",
		"next",
		"right"
	],
	keyline: "landscape",
	parts: [{ d: "M4 12h16M14 6l6 6-6 6" }]
}), pt = J({
	name: "plus",
	meaning: "足す・追加する",
	aliases: [
		"プラス",
		"追加",
		"足す",
		"新規",
		"add",
		"new",
		"create"
	],
	keyline: "square",
	parts: [{ d: "M12 5v14M5 12h14" }]
}), mt = J({
	name: "download",
	meaning: "ダウンロード・保存する",
	aliases: [
		"ダウンロード",
		"保存",
		"取り込む",
		"download",
		"save",
		"import"
	],
	dense: !0,
	keyline: "square",
	parts: [{ d: "M12 3v12M7 10l5 5 5-5" }, { d: "M3 16.5V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2.5" }]
}), ht = J({
	name: "copy",
	meaning: "複製・コピーする",
	aliases: [
		"コピー",
		"複製",
		"クリップボード",
		"copy",
		"duplicate",
		"clipboard"
	],
	dense: !0,
	keyline: "square",
	parts: [{ d: "M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" }, { d: "M11 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" }]
}), gt = J({
	name: "edit",
	meaning: "編集する",
	aliases: [
		"編集",
		"鉛筆",
		"ペン",
		"書く",
		"edit",
		"pencil",
		"write"
	],
	keyline: "square",
	parts: [{ d: "M3 21v-3.6L15.6 4.6a2 2 0 0 1 2.8 0l1 1a2 2 0 0 1 0 2.8L6.6 21Z" }, { d: "M13.6 6.6l3.8 3.8" }]
}), _t = J({
	name: "trash",
	meaning: "削除する",
	aliases: [
		"削除",
		"ごみ箱",
		"捨てる",
		"delete",
		"remove",
		"trash",
		"bin"
	],
	dense: !0,
	keyline: "portrait",
	parts: [
		{ d: "M9 5.5V3h6v2.5" },
		{ d: "M4 5.5h16" },
		{
			d: "M5.5 5.5l1 14.7a2 2 0 0 0 2 1.8h7a2 2 0 0 0 2-1.8l1-14.7Z",
			fill: "filled"
		},
		{
			d: "M10 10v7.5M14 10v7.5",
			cut: !0
		}
	]
}), vt = J({
	name: "filter",
	meaning: "絞り込む",
	aliases: [
		"絞り込み",
		"フィルター",
		"条件",
		"filter",
		"narrow",
		"refine"
	],
	dense: !0,
	keyline: "landscape",
	parts: [{ d: "M4 6.5h16M7 12h10M10 17.5h4" }]
}), yt = J({
	name: "expand",
	meaning: "展開する・全画面にする",
	aliases: [
		"展開",
		"全画面",
		"拡大",
		"expand",
		"fullscreen",
		"maximize"
	],
	keyline: "square",
	parts: [{ d: "M3 9.5V3h6.5M14.5 3H21v6.5M21 14.5V21h-6.5M9.5 21H3v-6.5" }]
}), bt = J({
	name: "collapse",
	meaning: "折りたたむ・縮小する",
	aliases: [
		"折りたたみ",
		"縮小",
		"全画面を閉じる",
		"collapse",
		"minimize",
		"exit fullscreen"
	],
	keyline: "square",
	parts: [{ d: "M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3" }]
}), xt = J({
	name: "refresh",
	meaning: "更新する・読み込み直す",
	aliases: [
		"更新",
		"再読み込み",
		"リロード",
		"refresh",
		"reload",
		"sync"
	],
	keyline: "circle",
	parts: [{ d: "M19.5 13A7.5 7.5 0 1 1 17.3 7.7M17.3 3.2v4.5h-4.5" }]
}), St = J({
	name: "bubbles",
	meaning: "水の中・上る泡（飾り）",
	aliases: [
		"泡",
		"水中",
		"海",
		"bubbles",
		"underwater"
	],
	keyline: "portrait",
	parts: [
		{ d: Y(10, 17, 4) },
		{ d: Y(16.5, 9.5, 2.5) },
		{ d: Y(9.5, 7, 1.5) },
		{
			d: Y(13.5, 3, .75),
			fill: "always"
		}
	]
}), Ct = J({
	name: "pause",
	meaning: "動きを止める（一時停止）",
	aliases: [
		"一時停止",
		"止める",
		"停止",
		"pause",
		"stop motion"
	],
	keyline: "portrait",
	parts: [{ d: "M8 4v16M16 4v16" }]
}), wt = J({
	name: "play",
	meaning: "動かす（再生）",
	aliases: [
		"再生",
		"動かす",
		"始める",
		"play",
		"resume"
	],
	keyline: "portrait",
	parts: [{ d: "M6 4v16l13-8Z" }]
}), Tt = X(Ne), Et = X(Xe), Dt = X(ze), Ot = X(Ye), kt = X(Pe), At = X(Le), jt = X(Fe), Mt = X(Ie), Nt = X(He), Pt = X(qe), Ft = X(et), It = X(it), Lt = X(We), Rt = X($e), zt = X(rt), Bt = X(Be), Vt = X(Ke), Ht = X(at), Ut = X(ct), Z = X(Ve), Wt = X(Ge), Gt = X(Me), Kt = X(je), qt = X(st), Jt = X(nt), Yt = X(Re), Xt = X(Je), Zt = X(Ue), Qt = X(Ze), $t = X(ot), en = X(Qe), tn = X(lt), nn = X(ut), rn = X(dt), an = X(ft), on = X(pt), sn = X(mt), cn = X(ht), ln = X(gt), un = X(_t), dn = X(vt), fn = X(yt), pn = X(bt), mn = X(xt), hn = X(St), gn = X(Ct), _n = X(wt), vn = [
	Tt,
	Et,
	Dt,
	Ot,
	kt,
	At,
	jt,
	Mt,
	Nt,
	Pt,
	Ft,
	It,
	Lt,
	Rt,
	zt,
	Bt,
	Vt,
	Ht,
	Ut,
	Z,
	Wt,
	Gt,
	Kt,
	qt,
	Jt,
	Yt,
	Xt,
	Zt,
	Qt,
	$t,
	en,
	tn,
	nn,
	rn,
	an,
	on,
	sn,
	cn,
	ln,
	un,
	dn,
	fn,
	pn,
	mn,
	hn,
	gn,
	_n
];
// src/motion/motionAllowed.ts
function yn() {
	return typeof window > "u" || s() ? !1 : !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
// src/motion/anchorLanding.ts
var bn = "data-nf-anchor-scroll", xn = "data-nf-landing", Sn = "h1, h2, h3, h4, h5, h6, [data-nf-landing-target]", Cn = 120, wn = 1500, Tn = /* @__PURE__ */ new WeakMap(), En = 2;
function Dn(e) {
	return typeof window > "u" || !yn() ? !1 : Math.abs(e - window.scrollY) <= window.innerHeight * 2;
}
function On(e) {
	if (typeof document > "u") return null;
	let t = e.replace(/^#/, "");
	if (!t) return null;
	try {
		t = decodeURIComponent(t);
	} catch {}
	return document.getElementById(t);
}
var kn = "section, article, aside";
function An(e, t) {
	if (!t || e.matches(t)) return e;
	if (!e.matches(kn)) return null;
	let n = e.getAttribute("aria-labelledby")?.trim().split(/\s+/)[0], r = n ? document.getElementById(n) : null;
	return r && e.contains(r) && r.matches(t) ? r : e.querySelector(t);
}
function jn(e, t = Sn) {
	if (typeof window > "u" || !e) return;
	let n = typeof e == "string" ? On(e) : e, r = n && An(n, t);
	if (!r || !yn()) return;
	Tn.get(r)?.();
	let i = 0, a = 0, o = () => {
		window.removeEventListener("scroll", c, !0), clearTimeout(i), clearTimeout(a), Tn.delete(r);
	}, s = () => {
		o(), r.removeAttribute(xn), r.offsetWidth, r.setAttribute(xn, "");
		let e = (t) => {
			t.target === r && (r.removeAttribute(xn), r.removeEventListener("animationend", e), r.removeEventListener("animationcancel", e));
		};
		r.addEventListener("animationend", e), r.addEventListener("animationcancel", e);
	}, c = () => {
		clearTimeout(i), i = window.setTimeout(s, Cn);
	};
	window.addEventListener("scroll", c, {
		capture: !0,
		passive: !0
	}), i = window.setTimeout(s, Cn), a = window.setTimeout(s, wn), Tn.set(r, o);
}
function Mn({ smooth: e = !0, highlight: t = !0, selector: n = Sn } = {}) {
	if (typeof document > "u") return () => {};
	let r = document.documentElement;
	if (e && r.setAttribute(bn, ""), !e && !t) return () => {};
	let i = !0, a = (a) => {
		if (a.defaultPrevented || a.button !== 0 || a.metaKey || a.ctrlKey || a.shiftKey || a.altKey) return;
		let o = a.target?.closest?.("a[href]");
		if (!o || o.target && o.target !== "_self") return;
		let s = new URL(o.href, window.location.href), c = window.location;
		if (!s.hash || s.origin !== c.origin || s.pathname !== c.pathname || s.search !== c.search) return;
		let l = e && On(s.hash);
		l && r.hasAttribute("data-nf-anchor-scroll") && !Dn(l.getBoundingClientRect().top + window.scrollY) && (r.removeAttribute(bn), setTimeout(() => i && r.setAttribute("data-nf-anchor-scroll", ""), 0)), t && setTimeout(() => jn(s.hash, n), 0);
	}, o = () => jn(window.location.hash, n);
	return document.addEventListener("click", a), t && window.addEventListener("hashchange", o), () => {
		i = !1, document.removeEventListener("click", a), window.removeEventListener("hashchange", o), e && r.removeAttribute(bn);
	};
}
// src/motion/useAnchorLanding.ts
function Nn({ smooth: e = !0, highlight: t = !0, selector: n } = {}) {
	F(() => Mn({
		smooth: e,
		highlight: t,
		selector: n
	}), [
		e,
		t,
		n
	]);
}
// src/motion/viewTransition.ts
var Pn = "data-nf-view-transition";
async function Fn(e) {
	let t = typeof document > "u" ? void 0 : document;
	if (!t?.startViewTransition || !yn()) {
		await e();
		return;
	}
	let n = t.documentElement, r = n.hasAttribute(Pn);
	n.setAttribute(Pn, "");
	try {
		await t.startViewTransition(e).finished;
	} catch {} finally {
		r || n.removeAttribute(Pn);
	}
}
// src/motion/stagger.ts
var In = 5;
function Ln(e) {
	return { "--nf-reveal-step": Math.max(0, Math.min(Math.floor(e) || 0, 5)) };
}
// src/motion/useRiseOnView.ts
function Rn(e, { target: t, threshold: n, onSettle: r } = {}) {
	let i = R(r);
	i.current = r, F(() => {
		let r = e.current;
		if (r) return l(r, {
			target: t,
			threshold: n,
			onSettle: () => i.current?.()
		});
	}, [
		e,
		t,
		n
	]);
}
// src/components/_shared/cx.ts
var Q = (...e) => e.filter(Boolean).join(" ") || void 0;
// src/components/Button/Button.tsx
function zn({ variant: e = "primary", size: t, className: n, ...r }) {
	let i = c("Button", t, "m");
	return /* @__PURE__ */ B(H, {
		...r,
		className: Q("nf-button", n),
		"data-variant": e,
		"data-size": i
	});
}
// src/components/Link/Link.tsx
function Bn({ render: e, external: t, className: n, children: r, ...i }) {
	return le({
		defaultTagName: "a",
		render: e,
		props: ue({
			className: Q("nf-link", n),
			...t ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			children: /* @__PURE__ */ V(ce, { children: [r, t && /* @__PURE__ */ V(ce, { children: [/* @__PURE__ */ B(Nt, { className: "nf-link__external" }), /* @__PURE__ */ B("span", {
				className: "nf-visually-hidden",
				children: "（新しいタブで開く）"
			})] })] })
		}, i)
	});
}
// src/components/TextField/TextField.tsx
function Vn({ label: e, description: t, error: n, className: r, required: i, disabled: a, ...o }) {
	return /* @__PURE__ */ V(U.Root, {
		className: Q("nf-field", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ V(U.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ B("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ B(de, {
				className: "nf-control",
				required: i,
				...o
			}),
			t && /* @__PURE__ */ B(U.Description, {
				className: "nf-field__description",
				children: t
			}),
			n ? /* @__PURE__ */ V(U.Error, {
				className: "nf-field__error",
				match: !0,
				children: [/* @__PURE__ */ B(Z, {
					size: 16,
					filled: !0,
					className: "nf-field__error-icon"
				}), n]
			}) : /* @__PURE__ */ V(ce, { children: [
				i && /* @__PURE__ */ V(U.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: [/* @__PURE__ */ B(Z, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), "入力してください"]
				}),
				/* @__PURE__ */ V(U.Error, {
					className: "nf-field__error",
					match: "typeMismatch",
					children: [/* @__PURE__ */ B(Z, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), "形式を確認してください"]
				}),
				/* @__PURE__ */ V(U.Error, {
					className: "nf-field__error",
					match: "rangeUnderflow",
					children: [/* @__PURE__ */ B(Z, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), o.min === void 0 ? "値が小さすぎます" : `${o.min}以上で入力してください`]
				}),
				/* @__PURE__ */ V(U.Error, {
					className: "nf-field__error",
					match: "rangeOverflow",
					children: [/* @__PURE__ */ B(Z, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), o.max === void 0 ? "値が大きすぎます" : `${o.max}以下で入力してください`]
				})
			] })
		]
	});
}
// src/components/Checkbox/Checkbox.tsx
function Hn(e) {
	let { children: t, description: n, error: r, className: i, fieldClassName: a, ...o } = e, s = n !== void 0 || "error" in e, c = /* @__PURE__ */ V("label", {
		className: Q("nf-checkbox", i),
		children: [/* @__PURE__ */ B(fe.Root, {
			className: "nf-checkbox__box",
			...o,
			children: /* @__PURE__ */ V(fe.Indicator, {
				className: "nf-checkbox__indicator",
				children: [/* @__PURE__ */ B(Tt, {
					className: "nf-checkbox__check",
					weight: "semibold"
				}), /* @__PURE__ */ B(Et, {
					className: "nf-checkbox__minus",
					weight: "semibold"
				})]
			})
		}), s && o.required ? /* @__PURE__ */ V("span", { children: [t, /* @__PURE__ */ B("span", {
			className: "nf-field__required",
			"aria-hidden": "true",
			children: "*"
		})] }) : t]
	});
	return s ? /* @__PURE__ */ V(U.Root, {
		className: Q("nf-field", "nf-checkbox-field", a),
		invalid: r ? !0 : void 0,
		disabled: o.disabled,
		children: [
			c,
			n && /* @__PURE__ */ B(U.Description, {
				className: "nf-field__description nf-checkbox-field__text",
				children: n
			}),
			r && /* @__PURE__ */ V(U.Error, {
				className: "nf-field__error nf-checkbox-field__text",
				match: !0,
				children: [/* @__PURE__ */ B(Z, {
					size: 16,
					filled: !0,
					className: "nf-field__error-icon"
				}), r]
			})
		]
	}) : c;
}
// src/components/Textarea/Textarea.tsx
var Un = typeof window > "u" ? () => {} : L;
function Wn({ label: e, description: t, error: n, className: r, required: i, disabled: a, rows: o = 3, autoResize: s, maxRows: c, showCount: l, maxLength: u, value: d, defaultValue: f, onChange: p, style: m, ...h }) {
	let g = R(null), [_, v] = z(() => (f ?? "").length), y = d === void 0 ? _ : d.length, b = ie(() => {
		let e = g.current;
		if (!e || !s) return;
		let t = getComputedStyle(e), n = parseFloat(t.lineHeight), r = parseFloat(t.borderTopWidth) + parseFloat(t.borderBottomWidth), i = parseFloat(t.paddingTop) + parseFloat(t.paddingBottom) + r, a = Math.ceil(o * n + i), l = c ? Math.ceil(Math.max(c, o) * n + i) : Infinity;
		e.style.height = `${a}px`;
		let u = Math.min(Math.max(a, Math.ceil(e.scrollHeight + r)), l);
		e.style.height = `${u}px`, e.style.overflowY = e.scrollHeight + r > l ? "auto" : "hidden";
	}, [
		s,
		c,
		o
	]);
	Un(b, [b, d]);
	let x = (e) => {
		v(e.currentTarget.value.length), b(), p?.(e);
	}, S = l ? u === void 0 ? `${y}文字` : `${y} / ${u}` : null;
	return /* @__PURE__ */ V(U.Root, {
		className: Q("nf-field", "nf-textarea", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ V(U.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ B("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ B(U.Control, {
				className: "nf-control nf-textarea__control",
				"data-auto-resize": s || void 0,
				render: /* @__PURE__ */ B("textarea", {
					ref: g,
					rows: o,
					style: {
						"--_rows": o,
						...m
					},
					maxLength: u,
					required: i,
					value: d,
					defaultValue: f,
					onChange: x,
					...h
				})
			}),
			/* @__PURE__ */ V("div", {
				className: "nf-textarea__footer",
				children: [/* @__PURE__ */ V("div", {
					className: "nf-textarea__messages",
					children: [t && /* @__PURE__ */ B(U.Description, {
						className: "nf-field__description",
						children: t
					}), n ? /* @__PURE__ */ V(U.Error, {
						className: "nf-field__error",
						match: !0,
						children: [/* @__PURE__ */ B(Z, {
							size: 16,
							filled: !0,
							className: "nf-field__error-icon"
						}), n]
					}) : i && /* @__PURE__ */ V(U.Error, {
						className: "nf-field__error",
						match: "valueMissing",
						children: [/* @__PURE__ */ B(Z, {
							size: 16,
							filled: !0,
							className: "nf-field__error-icon"
						}), "入力してください"]
					})]
				}), S && /* @__PURE__ */ B(U.Description, {
					className: "nf-field__description nf-textarea__count",
					children: S
				})]
			})
		]
	});
}
// src/components/Switch/Switch.tsx
function Gn({ children: e, description: t, placement: n = "start", className: r, ...i }) {
	let a = I(), o = `${a}-label`, s = t ? `${a}-description` : void 0;
	return /* @__PURE__ */ V("label", {
		className: Q("nf-switch", r),
		"data-placement": n,
		children: [/* @__PURE__ */ B(pe.Root, {
			className: "nf-switch__track",
			"aria-labelledby": o,
			"aria-describedby": s,
			...i,
			children: /* @__PURE__ */ B(pe.Thumb, { className: "nf-switch__thumb" })
		}), /* @__PURE__ */ V("span", {
			className: "nf-switch__text",
			children: [/* @__PURE__ */ B("span", {
				className: "nf-switch__label",
				id: o,
				children: e
			}), t && /* @__PURE__ */ B("span", {
				className: "nf-switch__description",
				id: s,
				children: t
			})]
		})]
	});
}
// src/components/_shared/usePortalScope.tsx
var Kn = typeof document > "u" ? () => {} : L;
function qn(e) {
	let t = R(null), [n, r] = z({}), i = ie(() => {
		let e = t.current;
		if (!e) return;
		let n = e.closest("[data-theme]")?.getAttribute("data-theme") ?? void 0, i = e.closest("[data-mode=\"light\"],[data-mode=\"dark\"]")?.getAttribute("data-mode") ?? void 0;
		r((e) => e.theme === n && e.mode === i ? e : {
			theme: n,
			mode: i
		});
	}, []);
	return Kn(i, [i, e]), {
		anchor: /* @__PURE__ */ B("span", {
			ref: t,
			hidden: !0,
			"data-nf-portal-anchor": ""
		}),
		read: i,
		portalProps: {
			"data-theme": n.theme,
			"data-mode": n.mode
		}
	};
}
// src/components/Tooltip/Tooltip.tsx
var Jn = 500, Yn = P(!1);
function Xn({ content: e, children: t, side: n = "top", align: r = "center", sideOffset: i = 8, delay: a, closeDelay: o, open: s, defaultOpen: c, onOpenChange: l, disabled: u, className: d }) {
	let f = ae(Yn), { anchor: p, read: m, portalProps: h } = qn(s);
	return /* @__PURE__ */ V(me.Root, {
		open: s,
		defaultOpen: c,
		onOpenChange: (e) => {
			e && m(), l?.(e);
		},
		disabled: u,
		children: [
			/* @__PURE__ */ B(me.Trigger, {
				render: t,
				delay: a ?? (f ? void 0 : 500),
				closeDelay: o
			}),
			p,
			/* @__PURE__ */ B(me.Portal, {
				...h,
				children: /* @__PURE__ */ B(me.Positioner, {
					className: "nf-tooltip__positioner",
					side: n,
					align: r,
					sideOffset: i,
					collisionPadding: 8,
					children: /* @__PURE__ */ B(me.Popup, {
						className: Q("nf-tooltip", d),
						children: e
					})
				})
			})
		]
	});
}
function Zn({ children: e, delay: t = 500, closeDelay: n, timeout: r }) {
	return /* @__PURE__ */ B(me.Provider, {
		delay: t,
		closeDelay: n,
		timeout: r,
		children: /* @__PURE__ */ B(Yn.Provider, {
			value: !0,
			children: e
		})
	});
}
// src/components/Radio/Radio.tsx
function Qn({ label: e, className: t, children: n, ...r }) {
	let i = I();
	return /* @__PURE__ */ V("div", {
		className: Q("nf-field", "nf-radio-group", t),
		children: [/* @__PURE__ */ B("div", {
			id: i,
			className: "nf-field__label",
			children: e
		}), /* @__PURE__ */ B(he, {
			"aria-labelledby": i,
			className: "nf-radio-group__items",
			...r,
			children: n
		})]
	});
}
function $n({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ V("label", {
		className: Q("nf-radio", t),
		children: [/* @__PURE__ */ B(ge.Root, {
			className: "nf-radio__circle",
			...n,
			children: /* @__PURE__ */ B(ge.Indicator, { className: "nf-radio__dot" })
		}), e]
	});
}
// src/components/Select/Select.tsx
function er({ label: e, items: t, placeholder: n = "選択してください", description: r, id: i, error: a, onValueChange: o, className: s, ...c }) {
	let { anchor: l, read: u, portalProps: d } = qn();
	return /* @__PURE__ */ B(U.Root, {
		className: Q("nf-field", "nf-select", s),
		invalid: a ? !0 : void 0,
		disabled: c.disabled,
		children: /* @__PURE__ */ V(W.Root, {
			items: t,
			onValueChange: (e) => o?.(e),
			onOpenChange: (e) => {
				e && u();
			},
			...c,
			children: [
				/* @__PURE__ */ V(W.Label, {
					className: "nf-field__label",
					children: [e, c.required && /* @__PURE__ */ B("span", {
						className: "nf-field__required",
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				/* @__PURE__ */ V(W.Trigger, {
					id: i,
					className: "nf-control nf-select__trigger",
					children: [/* @__PURE__ */ B(W.Value, {
						className: "nf-select__value",
						placeholder: n
					}), /* @__PURE__ */ B(W.Icon, {
						className: "nf-select__icon",
						children: /* @__PURE__ */ B(kt, {})
					})]
				}),
				r && /* @__PURE__ */ B(U.Description, {
					className: "nf-field__description",
					children: r
				}),
				a ? /* @__PURE__ */ V(U.Error, {
					className: "nf-field__error",
					match: !0,
					children: [/* @__PURE__ */ B(Z, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), a]
				}) : c.required && /* @__PURE__ */ V(U.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: [/* @__PURE__ */ B(Z, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), "選択してください"]
				}),
				l,
				/* @__PURE__ */ B(W.Portal, {
					...d,
					children: /* @__PURE__ */ B(W.Positioner, {
						className: "nf-select__positioner",
						sideOffset: 4,
						alignItemWithTrigger: !1,
						children: /* @__PURE__ */ B(W.Popup, {
							className: "nf-select__popup",
							children: /* @__PURE__ */ B(W.List, {
								className: "nf-select__list",
								children: t.map((e) => /* @__PURE__ */ V(W.Item, {
									value: e.value,
									disabled: e.disabled,
									className: "nf-select__item",
									children: [/* @__PURE__ */ B(W.ItemIndicator, {
										className: "nf-select__item-indicator",
										children: /* @__PURE__ */ B(Tt, {})
									}), /* @__PURE__ */ B(W.ItemText, { children: e.label })]
								}, e.value))
							})
						})
					})
				})
			]
		})
	});
}
// src/components/Alert/tone.tsx
var tr = {
	info: "お知らせ",
	success: "完了",
	warning: "注意",
	error: "エラー"
}, nr = {
	info: Vt,
	success: Ht,
	warning: Ut,
	error: Z
};
function rr({ tone: e, label: t, className: n }) {
	let r = nr[e];
	return /* @__PURE__ */ B(r, {
		size: 20,
		filled: !0,
		className: n,
		label: t ?? tr[e],
		"data-tone-icon": ""
	});
}
var ir = (e) => e === "off" ? void 0 : e;
// src/components/Alert/Alert.tsx
function ar({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, id: o, className: s }) {
	return /* @__PURE__ */ V("div", {
		id: o,
		className: Q("nf-alert", s),
		"data-tone": e,
		role: ir(i),
		children: [/* @__PURE__ */ B(rr, {
			tone: e,
			label: a,
			className: "nf-alert__icon"
		}), /* @__PURE__ */ V("div", {
			className: "nf-alert__content",
			children: [
				t && /* @__PURE__ */ B("p", {
					className: "nf-alert__title",
					children: t
				}),
				n && /* @__PURE__ */ B("div", {
					className: "nf-alert__body",
					children: n
				}),
				r && /* @__PURE__ */ B("div", {
					className: "nf-alert__action",
					children: r
				})
			]
		})]
	});
}
// src/components/Alert/ErrorSummary.tsx
function or(e) {
	let t = document.getElementById(e);
	if (!t) return !1;
	if (t.getAttribute("aria-hidden") === "true") {
		let e = t.parentElement?.querySelector("[role=\"checkbox\"], [role=\"switch\"], [role=\"radio\"]");
		e && (t = e);
	}
	return t.focus({ preventScroll: !0 }), (t.closest(".nf-field, .nf-checkbox") ?? t).scrollIntoView({ block: "center" }), !0;
}
function sr({ title: e, errors: t, focusKey: n, autoFocus: r = !0, className: i }) {
	let a = R(null), o = I();
	if (F(() => {
		let e = a.current;
		r && t.length !== 0 && e && (e.focus({ preventScroll: !0 }), e.scrollIntoView({ block: "nearest" }));
	}, [
		r,
		n,
		t.length > 0
	]), t.length === 0) return null;
	let s = (e, t) => {
		or(t) && e.preventDefault();
	};
	return /* @__PURE__ */ V("div", {
		ref: a,
		className: Q("nf-alert", "nf-error-summary", i),
		"data-tone": "error",
		tabIndex: -1,
		role: "group",
		"aria-labelledby": o,
		children: [/* @__PURE__ */ B(rr, {
			tone: "error",
			label: "",
			className: "nf-alert__icon"
		}), /* @__PURE__ */ V("div", {
			className: "nf-alert__content",
			children: [/* @__PURE__ */ V("p", {
				className: "nf-alert__title",
				id: o,
				children: [/* @__PURE__ */ V("span", {
					className: "nf-visually-hidden",
					children: [tr.error, "："]
				}), e ?? `入力内容を確認してください（${t.length}件）`]
			}), /* @__PURE__ */ B("ul", {
				className: "nf-error-summary__list",
				role: "list",
				children: t.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B("a", {
					className: "nf-error-summary__link",
					href: `#${e.id}`,
					onClick: (t) => s(t, e.id),
					children: e.message
				}) }, e.id))
			})]
		})]
	});
}
// src/components/Alert/ToneAction.tsx
function cr({ className: e, ...t }) {
	return /* @__PURE__ */ B(H, {
		...t,
		className: Q("nf-tone-action", e)
	});
}
// src/components/Banner/Banner.tsx
function lr({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, closable: o = !0, closeLabel: s = "閉じる", open: c, defaultOpen: l = !0, onOpenChange: u, finalFocus: d, className: f }) {
	let p = R(null), [m, h] = z(l), [g, _] = z(!1), v = c ?? m, y = R(v), b = v && !y.current;
	return v ? /* @__PURE__ */ B("div", {
		ref: p,
		className: Q("nf-banner", f),
		"data-tone": e,
		"data-entering": b || void 0,
		"data-ending-style": g || void 0,
		role: ir(i),
		children: /* @__PURE__ */ B("div", {
			className: "nf-banner__clip",
			children: /* @__PURE__ */ V("div", {
				className: "nf-banner__inner",
				children: [
					/* @__PURE__ */ B(rr, {
						tone: e,
						label: a,
						className: "nf-banner__icon"
					}),
					/* @__PURE__ */ V("div", {
						className: "nf-banner__content",
						children: [/* @__PURE__ */ V("div", {
							className: "nf-banner__message",
							children: [t && /* @__PURE__ */ B("strong", {
								className: "nf-banner__title",
								children: t
							}), n]
						}), r && /* @__PURE__ */ B("div", {
							className: "nf-banner__action",
							children: r
						})]
					}),
					o && /* @__PURE__ */ B("button", {
						type: "button",
						className: "nf-banner__close",
						"aria-label": s,
						onClick: async () => {
							let e = p.current;
							_(!0), await new Promise((e) => requestAnimationFrame(e)), e && await Promise.allSettled(e.getAnimations().map((e) => e.finished)), _(!1), h(!1), u?.(!1);
							let t = d?.current ?? document.querySelector("main");
							t && (t.matches("a[href], button, input, select, textarea, [tabindex]") || t.setAttribute("tabindex", "-1"), t.focus({ preventScroll: !0 }));
						},
						disabled: g,
						children: /* @__PURE__ */ B(Dt, { size: 20 })
					})
				]
			})
		})
	}) : (y.current = !1, null);
}
// src/components/Toast/toastAvoid.ts
var ur = "data-nf-toast-avoid", dr = (e) => parseFloat(e) || 0;
function fr(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n) return {
		bottom: 0,
		right: 0
	};
	let r = t.documentElement.clientWidth, i = n.innerHeight, a = n.getComputedStyle(e), o = dr(a.getPropertyValue("--_edge")), s = dr(a.getPropertyValue("--nf-toast-width")), c = dr(a.getPropertyValue("--nf-toast-beside-min-width")), l = a.getPropertyValue("--_centred").trim() === "1", u = [...t.querySelectorAll(`[${ur}]`)].filter((e) => !e.closest("[data-ending-style]")), d = 0;
	if (!l) for (let e of u) {
		if (e.getAttribute("data-nf-toast-avoid") !== "side") continue;
		let t = e.getBoundingClientRect();
		t.width === 0 || t.left >= r || t.left - o * 2 >= c && (d = Math.max(d, r - t.left));
	}
	let f = Math.min(s, r - o * 2 - d), p = l ? (r - f) / 2 : r - o - d - f, m = p + f, h = [...e.querySelectorAll(".nf-toast")].map((e) => e.getBoundingClientRect()), g = h.length ? Math.max(...h.map((e) => e.bottom)) - Math.min(...h.map((e) => e.top)) : 0, _ = i - o, v = _ - g, y = 0;
	for (let e of u) {
		if (e.getAttribute("data-nf-toast-avoid") !== "band") continue;
		let t = e.getBoundingClientRect();
		t.width === 0 || t.top >= i || t.right <= p || t.left >= m || t.bottom <= v || t.top >= _ || (y = Math.max(y, i - t.top));
	}
	return {
		bottom: Math.round(y),
		right: Math.round(d)
	};
}
var pr = `[${ur}]`;
function mr(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n || typeof MutationObserver > "u") return () => {};
	let r = "", i = 0, a = ({ bottom: t, right: n }) => {
		let i = `${t}/${n}`;
		i !== r && (r = i, e.style.setProperty("--nf-toast-inset-bottom", `${t}px`), e.style.setProperty("--nf-toast-inset-right", `${n}px`), e.toggleAttribute("data-lifted", t > 0));
	}, o = () => {
		a(fr(e)), i = n.requestAnimationFrame(o);
	}, s = () => {
		let e = t.querySelector(pr) !== null;
		e && !i && o(), !e && i && (n.cancelAnimationFrame(i), i = 0, a({
			bottom: 0,
			right: 0
		}));
	}, c = new MutationObserver(s);
	return c.observe(t.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: [ur]
	}), s(), () => {
		c.disconnect(), n.cancelAnimationFrame(i), i = 0;
	};
}
// src/components/Toast/Toast.tsx
var hr = {
	success: 4e3,
	info: 5e3,
	warning: 7e3,
	error: 1e4
}, gr = 20, _r = 80, vr = 15e3, yr = 40, br = 6e3, xr = ({ tone: e = "info", live: t, action: n }) => t === "alert" || e === "error" && !!n, Sr = (e) => e == null || e === !1 ? 0 : typeof e == "string" || typeof e == "number" ? String(e).length : yr;
function Cr({ tone: e = "info", title: t, description: n, action: r, live: i }) {
	if (xr({
		tone: e,
		live: i,
		action: r
	})) return 0;
	let a = Sr(t) + Sr(n);
	return Math.min(vr, hr[e] + Math.max(0, a - gr) * _r) + (r ? br : 0);
}
function wr(e, t, n, r) {
	let i = t.tone ?? r?.data?.tone ?? "info", a = { type: i };
	"title" in t && (a.title = t.title), "description" in t && (a.description = t.description), "live" in t && (a.priority = t.live === "alert" ? "high" : "low"), "onClose" in t && (a.onClose = t.onClose);
	let { action: o } = t;
	"action" in t && (a.actionProps = o ? {
		children: o.label,
		onClick: () => {
			o.onClick(), o.close !== !1 && n(e);
		}
	} : void 0);
	let s = t.live ?? r?.data?.live ?? "status", c = "action" in t ? !!o : r?.data?.hasAction ?? !1, l = c ? {} : void 0, u = xr({
		tone: i,
		live: s,
		action: l
	});
	return u ? a.timeout = 0 : t.timeout === void 0 ? (!r || "title" in t || "description" in t || "tone" in t || "action" in t || "live" in t) && (a.timeout = Cr({
		tone: i,
		live: s,
		action: l,
		title: "title" in t ? t.title : r?.title,
		description: "description" in t ? t.description : r?.description
	})) : a.timeout = t.timeout, a.data = {
		tone: i,
		toneLabel: t.toneLabel ?? r?.data?.toneLabel,
		live: s,
		hasAction: c,
		sticky: u
	}, a;
}
var Tr = 0, Er = /* @__PURE__ */ new Map();
function Dr(e) {
	let t = (t) => e().close(t), n = (e, t) => {
		let n = {
			...Er.get(e),
			...t,
			id: e
		}, r = () => Er.delete(e);
		return Er.set(e, n), {
			...t,
			onRemove: r
		};
	}, r = ((r) => {
		Tr += 1;
		let i = r.id ?? `nf-toast-${Tr}`;
		Er.delete(i);
		let a = {
			tone: "info",
			description: void 0,
			action: void 0,
			live: "status",
			toneLabel: void 0,
			onClose: void 0,
			...r
		};
		return e().add({
			id: i,
			...n(i, wr(i, a, t))
		}), i;
	});
	return r.close = t, r.update = (r, i) => e().update(r, n(r, wr(r, i, t, Er.get(r)))), r;
}
var Or = /* @__PURE__ */ new WeakMap();
function kr() {
	let e = G.createToastManager(), t = Dr(() => e);
	return Or.set(t, e), t;
}
var Ar = kr();
function jr() {
	let e = G.useToastManager(), t = oe(() => ({ current: e }), []);
	return t.current = e, oe(() => Dr(() => t.current), [t]);
}
function Mr({ children: e, limit: t = 3, toaster: n = Ar, label: r = "通知", closeLabel: i = "閉じる", className: a }) {
	return /* @__PURE__ */ V(G.Provider, {
		limit: t,
		toastManager: Or.get(n),
		children: [e, /* @__PURE__ */ B(Nr, {
			label: r,
			closeLabel: i,
			className: a
		})]
	});
}
function Nr({ label: e, closeLabel: t, className: n }) {
	let { toasts: r, close: i } = G.useToastManager(), { anchor: a, read: o, portalProps: s } = qn(r.length > 0);
	F(o, [o, r.length]), F(() => {
		for (let e of r) e.limited && !e.data?.sticky && e.transitionStatus !== "ending" && i(e.id);
	}, [r, i]);
	let [c, l] = z(null), u = r.length > 0;
	return F(() => c && u ? mr(c) : void 0, [c, u]), /* @__PURE__ */ V(ce, { children: [a, /* @__PURE__ */ B(G.Portal, {
		...s,
		children: /* @__PURE__ */ B(G.Viewport, {
			ref: l,
			className: Q("nf-toast-viewport", n),
			"aria-label": e,
			children: r.map((e) => /* @__PURE__ */ B(Pr, {
				toast: e,
				closeLabel: t
			}, e.id))
		})
	})] });
}
function Pr({ toast: e, closeLabel: t }) {
	let n = e.data?.tone ?? "info";
	return /* @__PURE__ */ B(G.Root, {
		toast: e,
		className: "nf-toast",
		"data-tone": n,
		swipeDirection: ["down", "right"],
		children: /* @__PURE__ */ V(G.Content, {
			className: "nf-toast__content",
			children: [
				/* @__PURE__ */ B(rr, {
					tone: n,
					label: e.data?.toneLabel,
					className: "nf-toast__icon"
				}),
				/* @__PURE__ */ V("div", {
					className: "nf-toast__text",
					children: [
						e.title != null && /* @__PURE__ */ B(G.Title, { className: "nf-toast__title" }),
						e.description != null && /* @__PURE__ */ B(G.Description, { className: "nf-toast__description" }),
						e.actionProps && /* @__PURE__ */ B("div", {
							className: "nf-toast__actions",
							children: /* @__PURE__ */ B(G.Action, { className: "nf-tone-action nf-toast__action" })
						})
					]
				}),
				/* @__PURE__ */ B(G.Close, {
					className: "nf-toast__close",
					"aria-label": t,
					children: /* @__PURE__ */ B(Dt, {})
				})
			]
		})
	});
}
// src/components/Accordion/Accordion.tsx
function Fr({ className: e, ...t }) {
	return /* @__PURE__ */ B(_e.Root, {
		className: Q("nf-accordion", e),
		...t
	});
}
function Ir({ title: e, children: t, className: n, headingLevel: r = 3, ...i }) {
	let a = `h${r}`;
	return /* @__PURE__ */ V(_e.Item, {
		className: Q("nf-accordion__item", n),
		...i,
		children: [/* @__PURE__ */ B(_e.Header, {
			className: "nf-accordion__header",
			render: /* @__PURE__ */ B(a, {}),
			children: /* @__PURE__ */ V(_e.Trigger, {
				className: "nf-accordion__trigger",
				children: [/* @__PURE__ */ B("span", { children: e }), /* @__PURE__ */ B(kt, { className: "nf-accordion__icon" })]
			})
		}), /* @__PURE__ */ B(_e.Panel, {
			className: "nf-accordion__panel",
			children: /* @__PURE__ */ B("div", {
				className: "nf-accordion__content",
				children: t
			})
		})]
	});
}
// src/components/Tabs/Tabs.tsx
function Lr({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, className: i, ...a }) {
	return /* @__PURE__ */ V(K.Root, {
		className: Q("nf-tabs", i),
		value: t,
		defaultValue: n,
		onValueChange: (e) => r?.(e),
		children: [/* @__PURE__ */ V(K.List, {
			className: "nf-tabs__list",
			"aria-label": a["aria-label"],
			children: [e.map((e) => /* @__PURE__ */ B(K.Tab, {
				value: e.value,
				disabled: e.disabled,
				className: "nf-tabs__tab",
				children: e.label
			}, e.value)), /* @__PURE__ */ B(K.Indicator, { className: "nf-tabs__indicator" })]
		}), e.map((e) => /* @__PURE__ */ B(K.Panel, {
			value: e.value,
			className: "nf-tabs__panel",
			children: e.content
		}, e.value))]
	});
}
var Rr = P(!1);
function zr({ value: e, defaultValue: t, onValueChange: n, className: r, children: i }) {
	return /* @__PURE__ */ B(K.Root, {
		className: Q("nf-tabs", r),
		value: e,
		defaultValue: t,
		onValueChange: (e) => n?.(e),
		children: /* @__PURE__ */ B(Rr.Provider, {
			value: !0,
			children: i
		})
	});
}
function Br({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, controls: i, className: a, ...o }) {
	let s = ae(Rr), c = /* @__PURE__ */ V(K.List, {
		className: Q("nf-tabs__list", a),
		...o,
		children: [e.map((e) => /* @__PURE__ */ B(K.Tab, {
			value: e.value,
			disabled: e.disabled,
			className: "nf-tabs__tab",
			...!s && i ? { "aria-controls": i } : null,
			children: e.label
		}, e.value)), /* @__PURE__ */ B(K.Indicator, { className: "nf-tabs__indicator" })]
	});
	return s ? c : /* @__PURE__ */ B(K.Root, {
		className: "nf-tabs",
		"data-standalone": "",
		value: t,
		defaultValue: t === void 0 ? n : void 0,
		onValueChange: (e) => r?.(e),
		children: c
	});
}
function Vr({ value: e, keepMounted: t, inset: n = !0, className: r, children: i }) {
	return /* @__PURE__ */ B(K.Panel, {
		value: e,
		keepMounted: t,
		className: Q("nf-tabs__panel", r),
		"data-inset": n ? void 0 : "false",
		children: i
	});
}
// src/components/Dialog/Dialog.tsx
var Hr = q.Close;
function Ur({ trigger: e, title: t, description: n, children: r, footer: i, size: a = "m", open: o, defaultOpen: s, onOpenChange: c, onOpenChangeComplete: l }) {
	let { anchor: u, read: d, portalProps: f } = qn(o), p = I();
	return /* @__PURE__ */ V(q.Root, {
		open: o,
		defaultOpen: s,
		onOpenChange: (e) => {
			e && d(), c?.(e);
		},
		onOpenChangeComplete: l,
		children: [
			e && /* @__PURE__ */ B(q.Trigger, { render: e }),
			u,
			/* @__PURE__ */ V(q.Portal, {
				...f,
				children: [/* @__PURE__ */ B(q.Backdrop, {
					className: "nf-dialog__backdrop",
					"data-size": a
				}), /* @__PURE__ */ V(q.Popup, {
					className: "nf-dialog__popup",
					"data-size": a,
					children: [
						/* @__PURE__ */ B(q.Title, {
							id: p,
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ B(q.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ B(Wr, {
							labelledBy: p,
							children: r
						}),
						/* @__PURE__ */ B("div", {
							className: "nf-dialog__footer",
							[ur]: "band",
							children: i ?? /* @__PURE__ */ B(q.Close, {
								render: /* @__PURE__ */ B(zn, { variant: "secondary" }),
								children: "閉じる"
							})
						}),
						/* @__PURE__ */ B(q.Close, {
							className: "nf-dialog__close",
							"aria-label": "閉じる",
							children: /* @__PURE__ */ B(Dt, {})
						})
					]
				})]
			})
		]
	});
}
function Wr({ labelledBy: e, children: t }) {
	let n = R(null), [r, i] = z(!1);
	return F(() => {
		let e = n.current;
		if (!e) return;
		let t = () => i(e.scrollHeight > e.clientHeight + 1);
		t();
		let r = new ResizeObserver(t);
		r.observe(e);
		for (let t of e.children) r.observe(t);
		return () => r.disconnect();
	}, []), /* @__PURE__ */ B("div", {
		ref: n,
		className: "nf-dialog__body",
		...r ? {
			tabIndex: 0,
			role: "region",
			"aria-labelledby": e
		} : null,
		children: t
	});
}
// src/components/Dialog/ConfirmDialog.tsx
function Gr({ trigger: e, title: t, description: n, children: r, confirmLabel: i, cancelLabel: a = "キャンセル", onConfirm: o, tone: s = "destructive", size: c = "s", open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f }) {
	let p = R(null), { anchor: m, read: h, portalProps: g } = qn(l);
	return /* @__PURE__ */ V(ve.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e && h(), d?.(e);
		},
		onOpenChangeComplete: f,
		children: [
			e && /* @__PURE__ */ B(ve.Trigger, { render: e }),
			m,
			/* @__PURE__ */ V(ve.Portal, {
				...g,
				children: [/* @__PURE__ */ B(ve.Backdrop, {
					className: "nf-dialog__backdrop",
					"data-size": c
				}), /* @__PURE__ */ V(ve.Popup, {
					className: "nf-dialog__popup nf-confirm-dialog",
					"data-size": c,
					"data-tone": s,
					initialFocus: p,
					children: [
						/* @__PURE__ */ B(ve.Title, {
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ B(ve.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ B("div", {
							className: "nf-dialog__body",
							children: r
						}),
						/* @__PURE__ */ V("div", {
							className: "nf-dialog__footer",
							[ur]: "band",
							children: [/* @__PURE__ */ B(ve.Close, {
								ref: p,
								render: /* @__PURE__ */ B(zn, { variant: "secondary" }),
								children: a
							}), /* @__PURE__ */ B(ve.Close, {
								render: /* @__PURE__ */ B(zn, { className: "nf-confirm-dialog__confirm" }),
								onClick: () => o?.(),
								children: i
							})]
						})
					]
				})]
			})
		]
	});
}
// src/components/_shared/useOverflowTitle.ts
function Kr(e, t = (e) => e, n = []) {
	F(() => {
		if (!e || typeof ResizeObserver > "u" || e.hasAttribute("title") && !e.hasAttribute("data-overflow-title")) return;
		let n = () => {
			let n = t(e), r = !!n && (n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1), i = e.textContent?.trim();
			r && i ? (e.title = i, e.setAttribute("data-overflow-title", "")) : e.hasAttribute("data-overflow-title") && (e.removeAttribute("title"), e.removeAttribute("data-overflow-title"));
		};
		n();
		let r = new ResizeObserver(n);
		r.observe(e);
		let i = t(e);
		return i && i !== e && r.observe(i), () => r.disconnect();
	}, [e, ...n]);
}
// src/components/Sheet/Sheet.tsx
var qr = ye.Close, Jr = `(min-width: ${_.tablet})`, Yr = {
	half: .5,
	full: 1
}, Xr = [Yr.half, Yr.full], Zr = (e) => {
	let t = window.matchMedia(Jr);
	return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}, Qr = () => se(Zr, () => window.matchMedia(Jr).matches, () => !1);
function $r({ trigger: e, title: t, description: n, children: r, footer: i, side: a = "auto", detent: o, defaultDetent: s = "half", onDetentChange: c, open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f, closeLabel: p = "閉じる", expandLabel: m = "全体に広げる", collapseLabel: h = "半分に戻す", className: g }) {
	let { anchor: _, read: v, portalProps: y } = qn(l), b = Qr(), x = a === "auto" ? b ? "right" : "bottom" : a, S = x === "bottom", [C, w] = z(s), T = o ?? C, E = ie((e) => {
		o === void 0 && w(e), c?.(e);
	}, [o, c]), [ee, D] = z(!1), O = I(), [k, A] = z(null), [j, te] = z(!1), [ne, M] = z(null);
	return Kr(ne, void 0, [t]), F(() => {
		if (!k) return;
		let e = () => te(k.scrollHeight > k.clientHeight + 1);
		e();
		let t = new ResizeObserver(e);
		t.observe(k);
		for (let e of k.children) t.observe(e);
		return () => t.disconnect();
	}, [
		k,
		r,
		n
	]), /* @__PURE__ */ V(ye.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e ? (v(), o === void 0 && w(s)) : D(!1), d?.(e);
		},
		onOpenChangeComplete: (e) => {
			D(e), f?.(e);
		},
		swipeDirection: S ? "down" : "right",
		snapPoints: S ? Xr : void 0,
		snapPoint: Yr[T],
		onSnapPointChange: (e) => {
			e === Yr.half ? E("half") : e === Yr.full && E("full");
		},
		children: [
			e && /* @__PURE__ */ B(ye.Trigger, { render: e }),
			_,
			/* @__PURE__ */ V(ye.Portal, {
				...y,
				children: [/* @__PURE__ */ B(ye.Backdrop, { className: "nf-sheet__backdrop" }), /* @__PURE__ */ B(ye.Viewport, {
					className: "nf-sheet__viewport",
					"data-side": x,
					children: /* @__PURE__ */ V(ye.Popup, {
						className: g ? `nf-sheet ${g}` : "nf-sheet",
						"data-side": x,
						"data-detent": S ? T : void 0,
						"data-entered": ee || void 0,
						[ur]: S ? void 0 : "side",
						children: [
							S && /* @__PURE__ */ B("div", {
								className: "nf-sheet__grabber",
								"aria-hidden": "true",
								children: /* @__PURE__ */ B("span", { className: "nf-sheet__grabber-bar" })
							}),
							/* @__PURE__ */ V("div", {
								className: "nf-sheet__header",
								children: [/* @__PURE__ */ B(ye.Title, {
									ref: M,
									id: O,
									className: "nf-sheet__title",
									children: t
								}), /* @__PURE__ */ V("div", {
									className: "nf-sheet__tools",
									children: [S && /* @__PURE__ */ B("button", {
										type: "button",
										className: "nf-sheet__tool",
										"aria-label": T === "half" ? m : h,
										onClick: () => E(T === "half" ? "full" : "half"),
										children: B(T === "half" ? fn : pn, {})
									}), /* @__PURE__ */ B(ye.Close, {
										className: "nf-sheet__tool",
										"aria-label": p,
										children: /* @__PURE__ */ B(Dt, {})
									})]
								})]
							}),
							/* @__PURE__ */ V(ye.Content, {
								ref: A,
								className: "nf-sheet__content",
								tabIndex: j ? 0 : void 0,
								role: j ? "region" : void 0,
								"aria-labelledby": j ? O : void 0,
								children: [n && /* @__PURE__ */ B(ye.Description, {
									className: "nf-sheet__description",
									children: n
								}), r && /* @__PURE__ */ B("div", {
									className: "nf-sheet__body",
									children: r
								})]
							}),
							i && /* @__PURE__ */ B("div", {
								className: "nf-sheet__footer",
								"data-nf-toast-avoid": "band",
								children: i
							})
						]
					})
				})]
			})
		]
	});
}
// src/components/Navigation/Navigation.tsx
var ei = P({ placement: "bar" });
function ti(e) {
	return e.current === "location" ? "location" : e.current ? "page" : e.items?.some((e) => e.current) ? "true" : void 0;
}
function ni({ item: e, onNavigate: t }) {
	return /* @__PURE__ */ B(be.Link, {
		className: "nf-navigation__link",
		href: e.href,
		render: e.render,
		active: e.current === !0,
		"aria-current": ti(e),
		onClick: t,
		children: e.label
	});
}
function ri({ items: e, className: t, "aria-label": n = "メイン" }) {
	let { placement: r, onNavigate: i } = ae(ei), a = r === "drawer";
	return /* @__PURE__ */ B(be.Root, {
		className: Q("nf-navigation", t),
		"data-placement": r,
		orientation: a ? "vertical" : "horizontal",
		"aria-label": n,
		children: /* @__PURE__ */ B(be.List, {
			className: "nf-navigation__list",
			children: e.map((e) => /* @__PURE__ */ V(be.Item, {
				className: "nf-navigation__item",
				children: [/* @__PURE__ */ B(ni, {
					item: e,
					onNavigate: i
				}), a && !!e.items?.length && /* @__PURE__ */ B("ul", {
					className: "nf-navigation__sublist",
					children: e.items.map((e) => /* @__PURE__ */ B("li", {
						className: "nf-navigation__subitem",
						children: /* @__PURE__ */ B(ni, {
							item: e,
							onNavigate: i
						})
					}, e.href))
				})]
			}, e.href))
		})
	});
}
// src/components/Header/Header.moss.tsx
function ii({ material: e, logo: t, navigation: n, actions: r, skipTo: i, skipLabel: a = "本文へスキップ", className: o }) {
	return /* @__PURE__ */ V("header", {
		className: Q("nf-header-moss", o),
		"data-variant": "moss",
		"data-material": e || void 0,
		children: [i && /* @__PURE__ */ B("a", {
			className: "nf-header-moss__skip",
			href: i,
			children: a
		}), /* @__PURE__ */ V("div", {
			className: "nf-header-moss__inner",
			children: [
				/* @__PURE__ */ B("div", {
					className: "nf-header-moss__logo",
					children: t
				}),
				n && /* @__PURE__ */ B(ei.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ B("div", {
						className: "nf-header-moss__nav",
						children: n
					})
				}),
				r && /* @__PURE__ */ B("div", {
					className: "nf-header-moss__actions",
					children: r
				})
			]
		})]
	});
}
function ai(e) {
	return (t) => {
		t.target instanceof Element && t.target.closest("label, input, select, textarea, [role=\"switch\"], [role=\"checkbox\"], [role=\"radio\"]") || e();
	};
}
// src/components/Header/Header.ocean.tsx
var oi = 4;
function si({ surface: e = "default", logo: t, navigation: n, menuButton: r = "label", menuButtonVariant: i = "outlined", drawerActions: a, skipTo: o, skipLabel: s = "本文へスキップ", menuLabel: c = "メニュー", closeLabel: l = "閉じる", className: u, menuClassName: d }) {
	let f = r === "icon", p = i === "outlined" ? void 0 : i, m = f && p ? 24 : 20, h = {
		"data-look": p,
		...f ? {
			"data-icon": "",
			"aria-label": c
		} : {}
	}, g = {
		"data-look": p,
		...f ? {
			"data-icon": "",
			"aria-label": l
		} : {}
	}, [_, v] = z(!1), { anchor: y, read: b, portalProps: x } = qn(_), S = R(null), C = R(null), [w, T] = z(null);
	Kr(w, (e) => e.firstElementChild, [t]);
	let [E, ee] = z(null), D = () => {
		let e = C.current?.getBoundingClientRect(), t = !!e && e.width > 0 && e.top >= 0 && e.left >= 0 && e.bottom <= window.innerHeight && e.right <= document.documentElement.clientWidth;
		ee(t ? {
			top: e.top,
			left: e.left,
			width: e.width
		} : null);
	}, O = (e) => {
		e && (b(), window.scrollTo({
			top: window.scrollY,
			left: window.scrollX,
			behavior: "instant"
		}), D()), v(e);
	};
	F(() => {
		if (_) return window.addEventListener("resize", D), () => window.removeEventListener("resize", D);
	}, [_]);
	let [k, A] = z(!1), [j, te] = z(!1);
	F(() => {
		let e = window.scrollY, t = 0, n = () => {
			t = 0;
			let n = window.scrollY, r = S.current?.offsetHeight ?? 0;
			te(n > window.innerHeight - r), n <= r ? (A(!1), e = n) : Math.abs(n - e) < oi || (A(n > e), e = n);
		}, r = () => {
			t ||= requestAnimationFrame(n);
		};
		return n(), window.addEventListener("scroll", r, { passive: !0 }), () => {
			cancelAnimationFrame(t), window.removeEventListener("scroll", r);
		};
	}, []);
	let ne = {
		placement: "drawer",
		onNavigate: () => v(!1)
	};
	return /* @__PURE__ */ V("header", {
		ref: S,
		className: Q("nf-header", "nf-header-ocean", u),
		"data-menu": "always",
		"data-hidden": k && !_ || void 0,
		"data-surface": e === "default" ? void 0 : e,
		"data-under": j || void 0,
		children: [o && /* @__PURE__ */ B("a", {
			className: "nf-header__skip",
			href: o,
			children: s
		}), /* @__PURE__ */ V("div", {
			className: "nf-container nf-header-ocean__inner",
			children: [/* @__PURE__ */ B("div", {
				ref: T,
				className: "nf-header__logo",
				children: t
			}), n && /* @__PURE__ */ V(q.Root, {
				open: _,
				onOpenChange: O,
				children: [
					/* @__PURE__ */ V(q.Trigger, {
						ref: C,
						className: "nf-header__menu-button",
						...h,
						children: [/* @__PURE__ */ B(Ot, { size: m }), !f && /* @__PURE__ */ B("span", {
							className: "nf-header__menu-label",
							children: c
						})]
					}),
					y,
					/* @__PURE__ */ B(q.Portal, {
						...x,
						children: /* @__PURE__ */ V(q.Popup, {
							className: Q("nf-header__menu", d),
							"data-variant": "ocean",
							children: [/* @__PURE__ */ V("div", {
								className: "nf-container nf-header__menu-head",
								children: [/* @__PURE__ */ B(q.Title, {
									className: "nf-header__menu-title",
									children: c
								}), /* @__PURE__ */ V(q.Close, {
									className: "nf-header__menu-button",
									...g,
									"data-spot": E ? "" : void 0,
									style: E ? {
										"--_spot-top": `${E.top}px`,
										"--_spot-left": `${E.left}px`,
										"--_spot-width": `${E.width}px`
									} : void 0,
									children: [/* @__PURE__ */ B(Dt, { size: m }), !f && /* @__PURE__ */ B("span", {
										className: "nf-header__menu-label",
										children: l
									})]
								})]
							}), /* @__PURE__ */ V("div", {
								className: "nf-container nf-header__menu-body",
								children: [/* @__PURE__ */ B(ei.Provider, {
									value: ne,
									children: n
								}), a && /* @__PURE__ */ B("div", {
									className: "nf-header__menu-actions",
									onClick: ai(() => v(!1)),
									children: a
								})]
							})]
						})
					})
				]
			})]
		})]
	});
}
// src/components/Header/Header.mist.tsx
function ci(e, t) {
	let { menu: n, actions: r, drawerActions: i, navigation: a } = t;
	return e !== "mist" || !a ? {
		menu: n,
		actions: r,
		drawerActions: i
	} : {
		menu: "always",
		actions: void 0,
		drawerActions: r || i ? /* @__PURE__ */ V(ce, { children: [r, i] }) : void 0
	};
}
var li = 4;
function ui(e, t) {
	F(() => {
		let n = e.current;
		if (!t || !n) return;
		let r = window.scrollY, i = 0, a = () => !!n.querySelector(":focus-visible"), o = !1, s = () => {
			o = !0, n.setAttribute("data-landed", ""), n.removeAttribute("data-away");
		}, c = () => {
			o && (o = !1, r = window.scrollY, n.removeAttribute("data-landed"));
		}, l = () => {
			i = 0;
			let e = window.scrollY;
			if (n.toggleAttribute("data-scrolled", e > 0), o) r = e;
			else if (e <= n.offsetHeight || a()) n.removeAttribute("data-away");
			else if (Math.abs(e - r) > li) n.toggleAttribute("data-away", e > r);
			else return;
			r = e;
		}, u = () => {
			i ||= requestAnimationFrame(l);
		}, d = () => a() && n.removeAttribute("data-away"), f = (e) => {
			if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
			let t = e.target?.closest?.("a[href]");
			if (!t || t.target && t.target !== "_self") return;
			let n = new URL(t.href, window.location.href), r = window.location;
			n.hash && n.origin === r.origin && n.pathname === r.pathname && n.search === r.search && s();
		}, p = [
			"wheel",
			"touchmove",
			"keydown"
		];
		return l(), window.addEventListener("scroll", u, { passive: !0 }), window.addEventListener("hashchange", s), document.addEventListener("click", f), p.forEach((e) => window.addEventListener(e, c, { passive: !0 })), n.addEventListener("focusin", d), () => {
			cancelAnimationFrame(i), window.removeEventListener("scroll", u), window.removeEventListener("hashchange", s), document.removeEventListener("click", f), p.forEach((e) => window.removeEventListener(e, c)), n.removeEventListener("focusin", d), n.removeAttribute("data-away"), n.removeAttribute("data-scrolled"), n.removeAttribute("data-landed");
		};
	}, [e, t]);
}
// src/components/Header/Header.tsx
var di = `(min-width: ${_.pc})`, fi = typeof document > "u" ? F : L;
function pi(e) {
	let t = c("Header", e.variant, "standard");
	return B(t === "moss" ? ii : t === "ocean" ? si : mi, { ...e });
}
function mi({ variant: e, material: t, surface: n = "default", logo: r, navigation: i, menu: a = "responsive", menuButton: o = "label", menuButtonVariant: s = "outlined", menuIcon: l = "lines", actions: u, drawerActions: d, skipTo: f, skipLabel: p = "本文へスキップ", menuLabel: m = "メニュー", closeLabel: h = "閉じる", className: g, menuClassName: _ }) {
	let v = c("Header", e, "standard"), y = v === "standard" && n !== "default";
	({menu: a, actions: u, drawerActions: d} = ci(v, {
		menu: a,
		actions: u,
		drawerActions: d,
		navigation: i
	}));
	let b = a === "always", x = a === "both", S = l === "horizon", C = o === "icon", w = s === "outlined" ? void 0 : s, T = C && w ? 24 : 20, E = S ? "horizon" : void 0, ee = {
		"data-look": w,
		"data-glyph": E,
		...C ? {
			"data-icon": "",
			"aria-label": m
		} : {}
	}, D = {
		"data-look": w,
		"data-glyph": E,
		...C ? {
			"data-icon": "",
			"aria-label": h
		} : {}
	}, [O, k] = z(!1), { anchor: A, read: j, portalProps: te } = qn(O), ne = R(null), [M, re] = z(null);
	Kr(M, (e) => e.firstElementChild, [r]);
	let [N, P] = z(null), ie = () => {
		let e = ne.current?.getBoundingClientRect(), t = !!e && e.width > 0 && e.top >= 0 && e.left >= 0 && e.bottom <= window.innerHeight && e.right <= document.documentElement.clientWidth;
		P(t ? {
			top: e.top,
			left: e.left
		} : null);
	}, ae = (e) => {
		e && (j(), b && (window.scrollTo({
			top: window.scrollY,
			left: window.scrollX,
			behavior: "instant"
		}), ie())), k(e);
	};
	F(() => {
		if (O && b) return window.addEventListener("resize", ie), () => window.removeEventListener("resize", ie);
	}, [O, b]);
	let I = R(null);
	ui(I, v === "mist");
	let L = R(null), [oe, se] = z(!1), H = R(!1);
	H.current = oe;
	let le = R(!1), ue = () => {
		if (!le.current) return !0;
		le.current = !1;
		let e = I.current?.querySelector(".nf-header__nav");
		return e?.querySelector("[aria-current]") ?? e?.querySelector("a[href], button") ?? !0;
	};
	fi(() => {
		let e = I.current, t = L.current;
		if (b || !i || !e || !t) return;
		let n = window.matchMedia(di), r = () => {
			if (!n.matches) return se(!1);
			let e = t.getBoundingClientRect().width;
			t.setAttribute("data-measure", "");
			let r = t.getBoundingClientRect().width;
			t.removeAttribute("data-measure"), se(r > e + .5);
		};
		r();
		let a = new ResizeObserver(r);
		return a.observe(e), n.addEventListener("change", r), document.fonts?.ready.then(r), () => {
			a.disconnect(), n.removeEventListener("change", r);
		};
	}, [
		b,
		i,
		r,
		u
	]), F(() => {
		if (!O || b || x) return;
		let e = window.matchMedia(di), t = () => {
			e.matches && !H.current && (le.current = !0, k(!1));
		};
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [
		O,
		b,
		x,
		oe
	]);
	let U = {
		placement: "drawer",
		onNavigate: () => k(!1)
	}, de = d && /* @__PURE__ */ B("div", {
		className: b ? "nf-header__menu-actions" : "nf-header__drawer-actions",
		onClick: ai(() => k(!1)),
		children: d
	});
	return /* @__PURE__ */ V("header", {
		ref: I,
		className: Q("nf-header", g),
		"data-variant": v,
		"data-material": t && !y || void 0,
		"data-surface": y ? n : void 0,
		"data-menu": b ? "always" : x ? "both" : void 0,
		"data-folded": oe || void 0,
		children: [f && /* @__PURE__ */ B("a", {
			className: "nf-header__skip",
			href: f,
			children: p
		}), /* @__PURE__ */ V("div", {
			ref: L,
			className: "nf-container nf-header__inner",
			children: [
				/* @__PURE__ */ B("div", {
					ref: re,
					className: "nf-header__logo",
					children: r
				}),
				i && !b && /* @__PURE__ */ B(ei.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ B("div", {
						className: "nf-header__nav",
						children: i
					})
				}),
				u && /* @__PURE__ */ B("div", {
					className: "nf-header__actions",
					children: u
				}),
				i && /* @__PURE__ */ V(q.Root, {
					open: O,
					onOpenChange: ae,
					children: [
						/* @__PURE__ */ V(q.Trigger, {
							ref: ne,
							className: "nf-header__menu-button",
							...ee,
							children: [S ? /* @__PURE__ */ B(hi, {}) : /* @__PURE__ */ B(Ot, { size: T }), !C && /* @__PURE__ */ B("span", {
								className: "nf-header__menu-label",
								children: m
							})]
						}),
						A,
						/* @__PURE__ */ B(q.Portal, {
							...te,
							children: b ? /* @__PURE__ */ V(q.Popup, {
								className: Q("nf-header__menu", _),
								"data-variant": v,
								children: [/* @__PURE__ */ V("div", {
									className: "nf-container nf-header__menu-head",
									children: [/* @__PURE__ */ B(q.Title, {
										className: "nf-header__menu-title",
										children: m
									}), /* @__PURE__ */ V(q.Close, {
										className: "nf-header__menu-button",
										...D,
										"data-spot": N ? "" : void 0,
										style: N ? {
											"--_spot-top": `${N.top}px`,
											"--_spot-left": `${N.left}px`
										} : void 0,
										children: [S ? /* @__PURE__ */ B(hi, { close: !0 }) : /* @__PURE__ */ B(Dt, { size: T }), !C && /* @__PURE__ */ B("span", {
											className: "nf-header__menu-label",
											children: h
										})]
									})]
								}), /* @__PURE__ */ V("div", {
									className: "nf-container nf-header__menu-body",
									children: [/* @__PURE__ */ B(ei.Provider, {
										value: U,
										children: i
									}), de]
								})]
							}) : /* @__PURE__ */ V(ce, { children: [/* @__PURE__ */ B(q.Backdrop, { className: "nf-header__backdrop" }), /* @__PURE__ */ V(q.Popup, {
								className: Q("nf-header__drawer", _),
								"data-variant": v,
								finalFocus: ue,
								children: [
									/* @__PURE__ */ V("div", {
										className: "nf-header__drawer-head",
										children: [/* @__PURE__ */ B(q.Title, {
											className: "nf-header__drawer-title",
											children: m
										}), /* @__PURE__ */ V(q.Close, {
											className: "nf-header__close",
											...D,
											children: [S ? /* @__PURE__ */ B(hi, { close: !0 }) : /* @__PURE__ */ B(Dt, { size: T }), !C && /* @__PURE__ */ B("span", {
												className: "nf-header__menu-label",
												children: h
											})]
										})]
									}),
									/* @__PURE__ */ B(ei.Provider, {
										value: U,
										children: i
									}),
									de
								]
							})] })
						})
					]
				})
			]
		})]
	});
}
function hi({ close: e }) {
	return /* @__PURE__ */ V("span", {
		className: "nf-header__horizon",
		"data-close": e ? "" : void 0,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ B("span", {}), /* @__PURE__ */ B("span", {})]
	});
}
// src/components/Footer/Footer.moss.tsx
var gi = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return N(e, {
			className: Q("nf-footer-moss__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ B("a", {
		className: "nf-footer-moss__link",
		href: r,
		children: n
	});
};
function _i({ logo: e, groups: t, navigationLabel: n = "フッター", copyright: r, className: i }) {
	let a = I();
	return /* @__PURE__ */ B("footer", {
		className: Q("nf-footer-moss", i),
		"data-variant": "moss",
		children: /* @__PURE__ */ V("div", {
			className: "nf-footer-moss__inner",
			children: [
				e && /* @__PURE__ */ B("div", {
					className: "nf-footer-moss__logo",
					children: e
				}),
				t && t.length > 0 && /* @__PURE__ */ B("nav", {
					className: "nf-footer-moss__nav",
					"aria-label": n,
					children: t.map((e, t) => /* @__PURE__ */ V("div", {
						className: "nf-footer-moss__group",
						children: [/* @__PURE__ */ B("span", {
							id: `${a}-${t}`,
							className: "nf-visually-hidden",
							children: e.title
						}), /* @__PURE__ */ B("ul", {
							className: "nf-footer-moss__links",
							"aria-labelledby": `${a}-${t}`,
							children: e.links.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(gi, { link: e }) }, e.href))
						})]
					}, t))
				}),
				r && /* @__PURE__ */ B("p", {
					className: "nf-footer-moss__copyright",
					children: r
				})
			]
		})
	});
}
// src/components/Footer/Footer.ocean.stage.tsx
var vi = typeof document > "u" ? F : L;
function yi({ logo: e, description: t, groups: n, navigationLabel: r = "フッター", copyright: i, credit: a, mark: o, scene: s, scenePlacement: c = "top", effect: u, logoVisibility: d = "visible", linkHover: f = "bubble", className: p }) {
	let m = R(null), h = R(null), g = R(null), _ = R(null), v = c === "floor" && !!s, y = !!(s || u);
	return vi(() => {
		let e = m.current, t = h.current, n = g.current;
		if (!e || !t || !n || typeof ResizeObserver > "u") return;
		let r = () => {
			let r = getComputedStyle(t), i = t.clientWidth - (parseFloat(r.paddingInlineStart) || 0) - (parseFloat(r.paddingInlineEnd) || 0), a = t.offsetHeight - (parseFloat(r.paddingBlockStart) || 0);
			i > 0 && e.style.setProperty("--nf-footer-content", `${Math.round(i)}px`), a > 0 && e.style.setProperty("--nf-footer-band", `${Math.round(a)}px`), n.offsetHeight > 0 && e.style.setProperty("--nf-scene-unit", `${n.offsetHeight}px`);
		};
		r();
		let i = 0, a = () => {
			i ||= requestAnimationFrame(() => {
				i = 0, r();
			});
		}, o = new ResizeObserver(a);
		o.observe(t), o.observe(n);
		let s = !0;
		return document.fonts?.ready.then(() => s && a()), () => {
			s = !1, o.disconnect(), i && cancelAnimationFrame(i);
		};
	}, []), F(() => {
		let e = m.current;
		if (!e || !y) return;
		let t = v ? _.current : g.current?.querySelector("[data-nf-rise-target]") ?? g.current;
		return l(e, {
			target: t,
			threshold: .6
		});
	}, [y, v]), /* @__PURE__ */ V("footer", {
		ref: m,
		className: Q("nf-footer", "nf-footer-ocean", p),
		"data-layout": "stage",
		"data-logo": d === "hidden" ? "hidden" : void 0,
		"data-link-hover": f === "bubble" ? "bubble" : void 0,
		children: [
			u && /* @__PURE__ */ B("div", {
				className: "nf-footer__effect",
				"aria-hidden": "true",
				children: u
			}),
			/* @__PURE__ */ B("div", {
				ref: g,
				className: "nf-footer__scene",
				"aria-hidden": "true",
				children: s && !v && /* @__PURE__ */ B("div", {
					className: "nf-container nf-footer__scene-inner",
					children: s
				})
			}),
			/* @__PURE__ */ V("div", {
				ref: h,
				className: "nf-container nf-footer-ocean__band",
				children: [
					(e || t) && /* @__PURE__ */ V("div", {
						className: "nf-footer__brand",
						children: [e && /* @__PURE__ */ B("div", {
							className: "nf-footer__logo",
							children: e
						}), t && /* @__PURE__ */ B("p", {
							className: "nf-footer__description",
							children: t
						})]
					}),
					n && n.length > 0 && /* @__PURE__ */ B("nav", {
						className: "nf-footer__nav",
						"aria-label": r,
						children: n.map((e, t) => /* @__PURE__ */ V("div", {
							className: "nf-footer__group",
							children: [/* @__PURE__ */ B("p", {
								className: "nf-footer__group-title",
								children: e.title
							}), /* @__PURE__ */ B("ul", {
								className: "nf-footer__links",
								children: e.links.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(xi, { link: e }) }, e.href))
							})]
						}, t))
					}),
					(i || o || a) && /* @__PURE__ */ V("div", {
						className: "nf-footer__base",
						children: [
							i && /* @__PURE__ */ B("p", {
								className: "nf-footer__legal",
								children: i
							}),
							o && /* @__PURE__ */ B("span", {
								className: "nf-footer__mark",
								"aria-hidden": "true",
								children: o
							}),
							a && /* @__PURE__ */ B("p", {
								className: "nf-footer__credit",
								children: a
							})
						]
					})
				]
			}),
			v && /* @__PURE__ */ B("div", {
				ref: _,
				className: "nf-container nf-footer__floor",
				"aria-hidden": "true",
				children: s
			})
		]
	});
}
// src/components/Footer/Footer.ocean.tsx
var bi = typeof document > "u" ? F : L;
function xi({ link: e }) {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return N(e, {
			className: Q("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ B("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
}
var Si = "M0 72 C120 58 220 44 340 54 S560 86 700 68 S930 30 1060 46 C1110 54 1160 64 1200 70";
function Ci(e) {
	return e.layout === "stage" ? /* @__PURE__ */ B(yi, { ...e }) : /* @__PURE__ */ B(wi, { ...e });
}
function wi({ logo: e, groups: t, navigationLabel: n = "フッター", copyright: r, credit: i, wordmark: a, ambient: o = "none", logoVisibility: s = "visible", linkHover: c = "underline", seabed: l = !1, className: u }) {
	let d = R(null), [f, p] = z("");
	bi(() => {
		a === !0 && p(d.current?.textContent?.trim() ?? "");
	}, [a, e]);
	let m = a === !0 ? f : a === !1 ? null : a, h = (t ?? []).flatMap((e) => e.links).filter((e, t, n) => n.findIndex((t) => t.href === e.href) === t);
	return /* @__PURE__ */ V("footer", {
		className: Q("nf-footer", "nf-footer-ocean", u),
		"data-wordmark": m ? "" : void 0,
		"data-logo": s === "hidden" ? "hidden" : void 0,
		"data-link-hover": c === "bubble" ? "bubble" : void 0,
		"data-seabed": l || void 0,
		children: [
			l && /* @__PURE__ */ V("svg", {
				className: "nf-footer-ocean__seabed",
				viewBox: "0 0 1200 100",
				preserveAspectRatio: "none",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ B("path", {
					className: "nf-footer-ocean__seabed-ground",
					d: Si + " V100 H0 Z"
				}), /* @__PURE__ */ B("path", {
					className: "nf-footer-ocean__seabed-line",
					d: Si
				})]
			}),
			/* @__PURE__ */ V("div", {
				className: "nf-container nf-footer-ocean__inner",
				children: [
					e && /* @__PURE__ */ B("div", {
						ref: d,
						className: "nf-footer__logo",
						children: e
					}),
					h.length > 0 && /* @__PURE__ */ B("nav", {
						className: "nf-footer-ocean__nav",
						"aria-label": n,
						children: /* @__PURE__ */ B("ul", {
							className: "nf-footer-ocean__links",
							children: h.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(xi, { link: e }) }, e.href))
						})
					}),
					(r || i || o === "bubbles") && /* @__PURE__ */ V("div", {
						className: "nf-footer-ocean__base",
						children: [
							r && /* @__PURE__ */ B("p", {
								className: "nf-footer-ocean__copyright",
								children: r
							}),
							i && /* @__PURE__ */ B("p", {
								className: "nf-footer-ocean__copyright nf-footer__credit",
								children: i
							}),
							o === "bubbles" && /* @__PURE__ */ V("span", {
								className: "nf-footer__bubbles",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ B("span", {}),
									/* @__PURE__ */ B("span", {}),
									/* @__PURE__ */ B("span", {}),
									/* @__PURE__ */ B("span", {}),
									/* @__PURE__ */ B("span", {})
								]
							})
						]
					})
				]
			}),
			m && /* @__PURE__ */ B("span", {
				className: "nf-footer__wordmark",
				"aria-hidden": "true",
				children: m
			})
		]
	});
}
var Ti = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return N(e, {
			className: Q("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ B("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function Ei({ logo: e, groups: t, navigationLabel: n, copyright: r, className: i }) {
	let a = (t ?? []).flatMap((e) => e.links).slice(0, 3);
	return /* @__PURE__ */ B("footer", {
		className: Q("nf-footer", i),
		"data-variant": "mist",
		children: /* @__PURE__ */ V("div", {
			className: "nf-container nf-footer__row",
			children: [
				e && /* @__PURE__ */ B("div", {
					className: "nf-footer__logo",
					children: e
				}),
				a.length > 0 && /* @__PURE__ */ B("nav", {
					className: "nf-footer__row-nav",
					"aria-label": n,
					children: /* @__PURE__ */ B("ul", {
						className: "nf-footer__row-links",
						children: a.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(Ti, { link: e }) }, e.href))
					})
				}),
				r && /* @__PURE__ */ B("p", {
					className: "nf-footer__row-copyright",
					children: r
				})
			]
		})
	});
}
// src/components/Footer/Footer.tsx
var Di = typeof document > "u" ? F : L, Oi = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return N(e, {
			className: Q("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ B("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function ki(e) {
	let t = c("Footer", e.variant, "standard");
	return B(t === "moss" ? _i : t === "ocean" ? Ci : Ai, { ...e });
}
function Ai({ variant: e, logo: t, logoVisibility: n = "visible", description: r, groups: i, navigationLabel: a = "フッター", copyright: o, compactLayout: s = "columns", density: l = "default", wordmark: u, ambient: d = "none", className: f }) {
	let p = c("Footer", e, "standard"), m = R(null), [h, g] = z("");
	Di(() => {
		u === !0 && g(m.current?.textContent?.trim() ?? "");
	}, [u, t]);
	let _ = u === !0 ? h : u === !1 ? null : u;
	return p === "mist" ? /* @__PURE__ */ B(Ei, {
		logo: t,
		groups: i,
		navigationLabel: a,
		copyright: o,
		className: f
	}) : /* @__PURE__ */ V("footer", {
		className: Q("nf-footer", f),
		"data-variant": p,
		"data-compact": s === "stack" ? "stack" : void 0,
		"data-density": l === "airy" ? "airy" : void 0,
		"data-wordmark": _ ? "" : void 0,
		"data-logo": n === "hidden" ? "hidden" : void 0,
		children: [
			/* @__PURE__ */ V("div", {
				className: "nf-container nf-footer__inner",
				children: [
					(t || r) && /* @__PURE__ */ V("div", {
						className: "nf-footer__brand",
						children: [t && /* @__PURE__ */ B("div", {
							ref: m,
							className: "nf-footer__logo",
							children: t
						}), r && /* @__PURE__ */ B("p", {
							className: "nf-footer__description",
							children: r
						})]
					}),
					i && i.length > 0 && /* @__PURE__ */ B("nav", {
						className: "nf-footer__nav",
						"aria-label": a,
						children: i.map((e, t) => /* @__PURE__ */ V("div", {
							className: "nf-footer__group",
							children: [/* @__PURE__ */ B("p", {
								className: "nf-footer__group-title",
								children: e.title
							}), /* @__PURE__ */ B("ul", {
								className: "nf-footer__links",
								children: e.links.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(Oi, { link: e }) }, e.href))
							})]
						}, t))
					}),
					o && /* @__PURE__ */ B("p", {
						className: "nf-footer__copyright",
						children: o
					})
				]
			}),
			_ && /* @__PURE__ */ B("span", {
				className: "nf-footer__wordmark",
				"aria-hidden": "true",
				children: _
			}),
			d === "bubbles" && /* @__PURE__ */ V("span", {
				className: "nf-footer__bubbles",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ B("span", {}),
					/* @__PURE__ */ B("span", {}),
					/* @__PURE__ */ B("span", {})
				]
			})
		]
	});
}
// src/components/Hero/Hero.ocean.tsx
function ji({ title: e, lead: t, actions: n, eyebrow: r, background: i, effect: a, headingLevel: o = 1, id: s, diveHref: c, diveLabel: l = "潜る", className: u }) {
	let d = o === 1 ? "h1" : "h2", f = R(null), p = R(null);
	return L(() => {
		let e = f.current, t = p.current;
		if (!a || !e || !t || typeof ResizeObserver > "u") return;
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
		a,
		e,
		t,
		r,
		n
	]), /* @__PURE__ */ V("section", {
		ref: f,
		id: s,
		className: Q("nf-hero", "nf-hero-ocean", u),
		"data-has-background": i ? !0 : void 0,
		children: [
			/* @__PURE__ */ B("div", {
				className: "nf-hero__background",
				"aria-hidden": "true",
				children: i
			}),
			a && /* @__PURE__ */ B("div", {
				className: "nf-hero__effect",
				"aria-hidden": "true",
				children: a
			}),
			/* @__PURE__ */ V("div", {
				ref: p,
				className: "nf-container nf-hero__content",
				children: [
					r && /* @__PURE__ */ B("p", {
						className: "nf-hero__eyebrow",
						children: r
					}),
					/* @__PURE__ */ B(d, {
						className: "nf-hero__title",
						children: e
					}),
					t && /* @__PURE__ */ B("p", {
						className: "nf-hero__lead",
						children: t
					}),
					n && /* @__PURE__ */ B("div", {
						className: "nf-hero__actions",
						children: n
					})
				]
			}),
			c && /* @__PURE__ */ B("div", {
				className: "nf-container nf-hero-ocean__foot",
				children: /* @__PURE__ */ V("a", {
					className: "nf-hero-ocean__dive",
					href: c,
					children: [/* @__PURE__ */ B(nn, { size: 20 }), /* @__PURE__ */ B("span", { children: l })]
				})
			})
		]
	});
}
// src/components/Hero/Hero.tsx
function Mi(e) {
	return c("Hero", e.variant, "standard") === "ocean" ? /* @__PURE__ */ B(ji, { ...e }) : /* @__PURE__ */ B(Ni, { ...e });
}
function Ni({ variant: e, title: t, lead: n, actions: r, eyebrow: i, background: a, effect: o, media: s, headingLevel: l = 1, id: u, className: d }) {
	let f = c("Hero", e, "standard"), p = l === 1 ? "h1" : "h2", m = R(null), h = R(null);
	return L(() => {
		let e = m.current, t = h.current;
		if (!o || !e || !t || typeof ResizeObserver > "u") return;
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
		o,
		t,
		n,
		i,
		r
	]), /* @__PURE__ */ V("section", {
		ref: m,
		id: u,
		className: Q("nf-hero", d),
		"data-variant": f,
		"data-has-background": a ? !0 : void 0,
		children: [
			/* @__PURE__ */ B("div", {
				className: "nf-hero__background",
				"aria-hidden": "true",
				children: a
			}),
			o && /* @__PURE__ */ B("div", {
				className: "nf-hero__effect",
				"aria-hidden": "true",
				children: o
			}),
			/* @__PURE__ */ V("div", {
				ref: h,
				className: "nf-container nf-hero__content",
				children: [
					i && /* @__PURE__ */ B("p", {
						className: "nf-hero__eyebrow",
						children: i
					}),
					/* @__PURE__ */ B(p, {
						className: "nf-hero__title",
						children: t
					}),
					n && /* @__PURE__ */ B("p", {
						className: "nf-hero__lead",
						children: n
					}),
					r && /* @__PURE__ */ B("div", {
						className: "nf-hero__actions",
						children: r
					})
				]
			}),
			f === "split" && s && /* @__PURE__ */ B("div", {
				className: "nf-hero__media",
				children: s
			})
		]
	});
}
// src/components/Media/Media.tsx
function Pi({ src: e, alt: t = "", children: n, placeholder: r, ratio: i, fit: a = "cover", position: o, caption: s, captionPlacement: c = "below", captionPosition: l = "bottom-end", fill: u, label: d, decorative: f, rounded: p, bleed: m, loading: h = "lazy", className: g, style: _ }) {
	let v = i ?? (!e && !n ? "4 / 3" : void 0);
	return /* @__PURE__ */ V(s ? "figure" : "div", {
		className: Q("nf-media", m && "nf-bleed", g),
		"data-fit": a,
		"data-caption": s ? c : void 0,
		"data-caption-position": s && c === "overlay" ? l : void 0,
		"data-fill": u || i === "auto" || void 0,
		"data-rounded": p || void 0,
		"data-bleed": m || void 0,
		"data-ratio": v ? "" : void 0,
		"aria-hidden": f || void 0,
		style: {
			...v && { "--nf-media-ratio": v },
			...o && { "--nf-media-position": o },
			..._
		},
		children: [/* @__PURE__ */ B("div", {
			className: "nf-media__frame",
			...d && !f ? {
				role: "img",
				"aria-label": d
			} : {},
			children: e ? /* @__PURE__ */ B("img", {
				src: e,
				alt: t,
				loading: h
			}) : n ?? /* @__PURE__ */ B("div", {
				className: "nf-media__placeholder",
				children: r
			})
		}), s && /* @__PURE__ */ B("figcaption", {
			className: "nf-media__caption",
			children: s
		})]
	});
}
// src/components/SectionHeading/SectionHeading.tsx
function Fi({ title: e, eyebrow: t, lead: n, actions: r, level: i = 2, id: a, className: o }) {
	let s = `h${i}`;
	return /* @__PURE__ */ V("div", {
		className: Q("nf-section-heading", o),
		"data-has-actions": r ? !0 : void 0,
		children: [/* @__PURE__ */ V("div", {
			className: "nf-section-heading__text",
			children: [
				t && /* @__PURE__ */ B("p", {
					className: "nf-section-heading__eyebrow",
					children: t
				}),
				/* @__PURE__ */ B(s, {
					id: a,
					className: "nf-section-heading__title",
					children: e
				}),
				n && /* @__PURE__ */ B("p", {
					className: "nf-section-heading__lead",
					children: n
				})
			]
		}), r && /* @__PURE__ */ B("div", {
			className: "nf-section-heading__actions",
			children: r
		})]
	});
}
// src/components/Section/Section.tsx
function Ii({ id: e, number: t, spacing: n = "xl", gap: r, axis: i, rule: a = !0, children: o, className: s, ...c }) {
	let l = `${e}-title`;
	return /* @__PURE__ */ V("section", {
		id: e,
		className: Q("nf-section", s),
		"aria-labelledby": l,
		"data-spacing": n,
		"data-axis": i && i !== "start" ? i : void 0,
		children: [
			(t || a) && /* @__PURE__ */ B("div", {
				className: "nf-section__mark",
				"aria-hidden": "true",
				"data-rule": a || void 0,
				children: t && /* @__PURE__ */ B("span", {
					className: "nf-section__number",
					children: t
				})
			}),
			/* @__PURE__ */ B(Fi, {
				...c,
				id: l,
				className: "nf-section__heading"
			}),
			o && /* @__PURE__ */ B("div", {
				className: "nf-section__body",
				"data-gap": r,
				children: o
			})
		]
	});
}
// src/components/Stack/Stack.tsx
function Li({ gap: e = "group", axis: t, as: n = "div", children: r, className: i }) {
	return /* @__PURE__ */ B(n, {
		className: Q("nf-stack", i),
		"data-gap": e,
		"data-axis": t === "offset" ? t : void 0,
		role: n === "ul" || n === "ol" ? "list" : void 0,
		children: r
	});
}
// src/components/AnchorNav/useAnchorSpy.ts
var Ri = 120;
function zi(e, { line: t = .25, before: n = "none", lastAtEnd: r = !0 } = {}) {
	let [i, a] = z(), o = e.join("\n");
	return F(() => {
		let e = o ? o.split("\n") : [];
		if (!e.length || typeof window > "u") return;
		let i = () => {
			let i = window.innerHeight * t, o = n === "first" ? e[0] : void 0;
			for (let t of e) {
				let e = document.getElementById(t);
				e && e.getBoundingClientRect().top <= i && (o = t);
			}
			let s = document.documentElement;
			r && s.scrollHeight > window.innerHeight && window.scrollY + window.innerHeight >= s.scrollHeight - 2 && (o = e[e.length - 1]), a(o);
		}, s;
		if (typeof IntersectionObserver < "u") {
			s = new IntersectionObserver(i, {
				rootMargin: `0px 0px -${Math.round((1 - t) * 100)}% 0px`,
				threshold: [0, 1]
			});
			for (let t of e) {
				let e = document.getElementById(t);
				e && s.observe(e);
			}
		}
		let c = 0, l = "onscrollend" in window, u = () => {
			clearTimeout(c), c = window.setTimeout(i, Ri);
		}, d = l ? "scrollend" : "scroll", f = l ? i : u;
		return i(), window.addEventListener(d, f, { passive: !0 }), window.addEventListener("resize", u), () => {
			s?.disconnect(), clearTimeout(c), window.removeEventListener(d, f), window.removeEventListener("resize", u);
		};
	}, [
		o,
		t,
		n,
		r
	]), i;
}
// src/components/AnchorNav/AnchorNav.tsx
var Bi = 1500, Vi = (e) => e.matches("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ? e : e.querySelector("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ?? e;
function Hi({ items: e, label: t = "このページの目次", title: n, orientation: r = "auto", sticky: i = !0, line: a, onCurrentChange: o, className: s }) {
	let c = R(null), l = R(null), u = zi(e.map((e) => e.id), { line: a }), [d, f] = z(), p = d ?? u, m = R(o);
	m.current = o, F(() => m.current?.(p), [p]), F(() => {
		let e = l.current;
		if (!e) return;
		let t = () => {
			let t = e.scrollWidth - e.clientWidth;
			e.toggleAttribute("data-more-start", t > 1 && e.scrollLeft > 1), e.toggleAttribute("data-more-end", t > 1 && e.scrollLeft < t - 1);
		};
		t(), e.addEventListener("scroll", t, { passive: !0 });
		let n = typeof ResizeObserver < "u" ? new ResizeObserver(t) : void 0;
		return n?.observe(e), () => {
			e.removeEventListener("scroll", t), n?.disconnect();
		};
	}, [e]), F(() => {
		let e = l.current;
		if (!e || !p || e.scrollWidth <= e.clientWidth) return;
		let t = e.querySelector("[aria-current]");
		if (!t) return;
		let n = t.offsetLeft - e.offsetLeft, r = n + t.offsetWidth, i = parseFloat(getComputedStyle(e).scrollPaddingLeft) || 0;
		n >= e.scrollLeft + i && r <= e.scrollLeft + e.clientWidth - i || e.scrollTo({
			left: n - (e.clientWidth - t.offsetWidth) / 2,
			behavior: yn() ? "smooth" : "auto"
		});
	}, [p]);
	let h = (e, t) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let n = document.getElementById(t), r = c.current, i = l.current;
		if (!n || !r || !i) return;
		e.preventDefault();
		let a = getComputedStyle(r), o = getComputedStyle(i).display === "flex", s = a.position === "sticky" ? (parseFloat(a.top) || 0) + (o ? r.offsetHeight : 0) : 0, u = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, d = parseFloat(getComputedStyle(n).scrollMarginTop) || 0, p = n.getBoundingClientRect().top + window.scrollY - Math.max(s, u) - d, m = Dn(p);
		window.scrollTo({
			top: p,
			behavior: m ? "smooth" : "instant"
		}), history.replaceState(history.state, "", `#${encodeURIComponent(t)}`);
		let h = Vi(n);
		if (h.hasAttribute("tabindex") || h.setAttribute("tabindex", "-1"), h.focus({ preventScroll: !0 }), jn(h), m) {
			f(t);
			let e = 0, n = () => {
				clearTimeout(e), window.removeEventListener("scrollend", n), f(void 0);
			};
			window.addEventListener("scrollend", n, { once: !0 }), e = window.setTimeout(n, Bi);
		}
	};
	return /* @__PURE__ */ V("nav", {
		ref: c,
		className: Q("nf-anchor-nav", s),
		"aria-label": t,
		"data-orientation": r,
		"data-sticky": i || void 0,
		children: [n && /* @__PURE__ */ B("p", {
			className: "nf-anchor-nav__title",
			children: n
		}), /* @__PURE__ */ B("ul", {
			ref: l,
			className: "nf-anchor-nav__list",
			children: e.map((e) => /* @__PURE__ */ B("li", {
				className: "nf-anchor-nav__item",
				"data-level": e.level ?? 2,
				children: /* @__PURE__ */ B("a", {
					className: "nf-anchor-nav__link",
					href: `#${encodeURIComponent(e.id)}`,
					"aria-current": e.id === p ? "location" : void 0,
					onClick: (t) => h(t, e.id),
					children: e.label
				})
			}, e.id))
		})]
	});
}
// src/components/Reveal/Reveal.tsx
var Ui = typeof document > "u" ? F : L;
function Wi(e) {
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
function Gi() {
	let e = R(null);
	return Ui(() => {
		let t = e.current;
		if (t) {
			if (typeof IntersectionObserver < "u") return Wi(t);
			[t, ...t.querySelectorAll(".nf-reveal")].forEach((e) => e.dataset.shown = "");
		}
	}, []), e;
}
function Ki({ as: e, className: t, stagger: n, style: r, ...i }) {
	let a = Gi();
	return /* @__PURE__ */ B(e ?? "div", {
		ref: a,
		className: Q("nf-reveal", t),
		style: n === void 0 ? r : {
			...Ln(n),
			...r
		},
		...i
	});
}
// src/components/Utakata/Utakata.tsx
function qi(e) {
	let t = e.split(/\s+/).filter(Boolean);
	if (t.length > 1 || typeof Intl > "u" || !("Segmenter" in Intl)) return {
		words: t,
		spaced: !0
	};
	let n = [];
	for (let { segment: t, isWordLike: r } of new Intl.Segmenter("ja", { granularity: "word" }).segment(e.trim())) !r && n.length ? n[n.length - 1] += t : n.push(t);
	return {
		words: n,
		spaced: !1
	};
}
var Ji = .4, Yi = .06, Xi = "(width >= 768px)", Zi = 2, Qi = (e) => Math.min(1, Math.max(0, e)), $i = (e, t, n) => {
	let r = Qi((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function ea({ text: e, as: t, drive: n = "scroll", fit: r = "none", blur: i, drift: o, appear: c = [.05, .35], vanish: l = [.68, .95], stagger: u = .08, tide: d = !1, tideDuration: f, flow: p = !1, flowSpeed: m = .8, className: h, style: g }) {
	let _ = t ?? "p", v = R(null), y = "nf-utakata-" + I().replace(/[^\w-]/g, ""), { words: b, spaced: x } = qi(e), [S, C] = c, [w, T] = l || [2, 3];
	F(() => {
		let e = v.current;
		if (!e || n !== "scroll") return;
		let t = [...e.querySelectorAll(".nf-utakata__word")], r = window.matchMedia("(prefers-reduced-motion: reduce)"), c = 0, l = () => {
			e.style.filter = "";
			for (let e of t) e.style.filter = "", e.style.opacity = "", e.style.transform = "";
		}, d = () => {
			if (c = 0, r.matches || s() || e.closest("[data-motion=\"paused\"]")) return l();
			let n = e.getBoundingClientRect(), a = window.innerHeight, d = e.clientWidth || 1, f = getComputedStyle(e), p = parseFloat(f.fontSize), m = (e, t) => parseFloat(f.getPropertyValue(e)) || t, h = p * (i ?? m("--nf-utakata-blur", .18)), g = p * (o ?? m("--nf-utakata-drift", .25)), _ = 0;
			for (let e of t) {
				let t = n.top + e.offsetTop + e.offsetHeight / 2, r = (e.offsetLeft + e.offsetWidth / 2) / d, i = (a - t) / a + (.5 - r) * u, o = $i(S, C, i), s = $i(w, T, i), c = o * (1 - s), l = (1 - c) * h;
				_ = Math.max(_, l);
				let f = (1 - o) * g - s * g;
				e.style.filter = l > Ji ? `blur(${l.toFixed(2)}px)` : "", e.style.opacity = String($i(0, .55, c)), e.style.transform = `translateY(${f.toFixed(2)}px)`;
			}
			e.style.filter = _ > Ji ? `url(#${y})` : "";
		}, f = () => {
			c ||= requestAnimationFrame(d);
		};
		d(), window.addEventListener("scroll", f, { passive: !0 }), window.addEventListener("resize", f), r.addEventListener("change", f);
		let p = a(f);
		return () => {
			cancelAnimationFrame(c), window.removeEventListener("scroll", f), window.removeEventListener("resize", f), r.removeEventListener("change", f), p(), l();
		};
	}, [
		n,
		e,
		i,
		o,
		S,
		C,
		w,
		T,
		u,
		y
	]), F(() => {
		let e = v.current;
		if (!e || n !== "rise" || !(d || p) || typeof IntersectionObserver > "u") return;
		let t = new IntersectionObserver(([t]) => e.toggleAttribute("data-in-view", !!t?.isIntersecting));
		return t.observe(e), () => {
			t.disconnect(), e.removeAttribute("data-in-view");
		};
	}, [
		n,
		d,
		p
	]);
	let [E, ee] = z(Zi);
	F(() => {
		let e = v.current;
		if (!e || n !== "rise" || !p) return;
		let t = 0, r = () => {
			t = 0;
			let n = e.querySelector(".nf-utakata__copy"), r = parseFloat(getComputedStyle(e).fontSize);
			n && n.offsetWidth > 0 && r > 0 && (ee(Math.max(Zi, Math.ceil(e.clientWidth / n.offsetWidth) + 1)), e.style.setProperty("--_flow-duration", `${(n.offsetWidth / r / Math.max(m, .05)).toFixed(2)}s`));
		}, i = () => {
			t ||= requestAnimationFrame(r);
		};
		i();
		let a = typeof ResizeObserver > "u" ? null : new ResizeObserver(i);
		a?.observe(e);
		let o = !0;
		return document.fonts?.ready.then(() => o && i()), () => {
			o = !1, cancelAnimationFrame(t), a?.disconnect(), e.style.removeProperty("--_flow-duration");
		};
	}, [
		n,
		p,
		m,
		e
	]), F(() => {
		let e = v.current, t = e?.querySelector(".nf-utakata__words");
		if (!e || !t || r !== "width" || n === "rise" && p) return;
		let i = window.matchMedia(Xi), a = 0, o = () => {
			if (a = 0, !i.matches) return e.style.removeProperty("--nf-utakata-fit-size");
			let n = getComputedStyle(e), r = e.clientWidth - (parseFloat(n.paddingInlineStart) || 0) - (parseFloat(n.paddingInlineEnd) || 0), o = parseFloat(getComputedStyle(t).fontSize), s = t.getBoundingClientRect().width;
			if (!(r > 0 && o > 0 && s > o * Yi)) return;
			let c = o * r / (s - o * Yi);
			Math.abs(c - o) > .25 && e.style.setProperty("--nf-utakata-fit-size", `${c.toFixed(2)}px`);
		}, s = () => {
			a ||= requestAnimationFrame(o);
		};
		o();
		let c = new ResizeObserver(s);
		c.observe(e), i.addEventListener("change", s);
		let l = !0;
		return document.fonts?.ready.then(() => l && s()), () => {
			l = !1, cancelAnimationFrame(a), c.disconnect(), i.removeEventListener("change", s), e.style.removeProperty("--nf-utakata-fit-size");
		};
	}, [
		r,
		e,
		n,
		p
	]);
	let D = n === "rise", O = D && p, k = Math.max(b.length - 1, 1), A = b.map((e, t) => /* @__PURE__ */ B("span", {
		className: "nf-utakata__word",
		style: D ? { "--_t": b.length > 1 ? t / k : 0 } : void 0,
		children: e
	}, t)), j = D ? {
		"--_goo": `url(#${y})`,
		...O && { "--_flow-copies": E },
		...d && f !== void 0 && { "--_tide-cycle": `${f}s` },
		...i !== void 0 && { "--_blur": `${i}em` },
		...o !== void 0 && { "--_drift": `${o}em` },
		...g
	} : g;
	return /* @__PURE__ */ V(_, {
		ref: v,
		className: Q("nf-utakata", h),
		style: j,
		"data-drive": n,
		"data-tide": D && d ? "" : void 0,
		"data-flow": O ? "" : void 0,
		"data-fit": r === "none" || O ? void 0 : r,
		...D && { "data-nf-rise-target": "" },
		children: [
			/* @__PURE__ */ B("span", {
				className: "nf-utakata__text",
				children: e
			}),
			/* @__PURE__ */ B("span", {
				className: "nf-utakata__words",
				"data-split": x ? "space" : "word",
				"aria-hidden": "true",
				children: O ? Array.from({ length: E }, (e, t) => /* @__PURE__ */ B("span", {
					className: "nf-utakata__copy",
					children: A
				}, t)) : A
			}),
			/* @__PURE__ */ B("svg", {
				className: "nf-utakata__defs",
				width: "0",
				height: "0",
				"aria-hidden": "true",
				focusable: "false",
				children: /* @__PURE__ */ B("filter", {
					id: y,
					x: "-20%",
					y: "-50%",
					width: "140%",
					height: "200%",
					children: /* @__PURE__ */ B("feColorMatrix", {
						in: "SourceGraphic",
						type: "matrix",
						values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
					})
				})
			})
		]
	});
}
// src/components/Kasumi/Kasumi.tsx
var ta = typeof document > "u" ? F : L, na = 2 / 3, ra = 150;
function ia(e) {
	let t = e.trim();
	return t.endsWith("ms") ? parseFloat(t) : t.endsWith("s") ? parseFloat(t) * 1e3 : NaN;
}
var aa = "[data-kasumi-plain]";
function oa({ className: e, children: t, ...n }) {
	let r = R(null);
	return ta(() => {
		let e = r.current;
		if (!e) return;
		let t = [...e.querySelectorAll(".nf-kasumi__layer")], n = (e) => e.querySelector(":scope > .nf-kasumi__column") ?? e, i = (e) => [...n(e).children].filter((e) => e instanceof HTMLElement && !e.matches(aa)), a = /* @__PURE__ */ new Set();
		t.forEach((e) => e.dataset.clear === void 0 && i(e).forEach((e) => e.dataset.clear === void 0 && a.add(e)));
		let o = (e) => {
			e.dataset.clear = "", e.style.removeProperty("--_mist"), a.delete(e);
		}, s = (e) => {
			e.dataset.clear === void 0 && (e.dataset.clear = "", i(e).forEach(o));
		}, c = () => t.forEach((e) => {
			let t = n(e).getBoundingClientRect();
			t.top < window.innerHeight && t.bottom > 0 && s(e);
		}), l = () => {
			let e = window.innerHeight, t = e * na;
			a.forEach((n) => {
				let r = n.getBoundingClientRect().top;
				r <= t ? o(n) : n.style.setProperty("--_mist", r >= e ? "1" : ((r - t) / (e - t)).toFixed(3));
			});
		}, u = 0, d = 0, f = () => {
			u = 0, l(), window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && c();
		}, p = ia(getComputedStyle(e).getPropertyValue("--nf-motion-settle-duration")), m = p > 0 ? p * 4 : ra, h = !1, g = () => {
			h = !1, c();
		}, _ = () => {
			u ||= requestAnimationFrame(f), clearTimeout(d), d = window.setTimeout(g, h ? ra : m);
		}, v = () => {
			h && (h = !1, clearTimeout(d), c());
		}, y = () => {
			h = !0, requestAnimationFrame(c);
		}, b = (e) => {
			let t = e.target?.closest?.("a[href]");
			if (!t) return;
			let n = new URL(t.href, window.location.href);
			n.hash && n.origin === location.origin && n.pathname === location.pathname && n.search === location.search && (h = !0);
		}, x = (t) => {
			let n = t.target?.closest?.(".nf-kasumi__layer");
			n && e.contains(n) && s(n);
		};
		return f(), e.dataset.ready = "", window.addEventListener("scroll", _, { passive: !0 }), window.addEventListener("resize", _, { passive: !0 }), window.addEventListener("scrollend", v), window.addEventListener("hashchange", y), document.addEventListener("click", b), e.addEventListener("focusin", x), location.hash && y(), () => {
			cancelAnimationFrame(u), clearTimeout(d), window.removeEventListener("scroll", _), window.removeEventListener("resize", _), window.removeEventListener("scrollend", v), window.removeEventListener("hashchange", y), document.removeEventListener("click", b), e.removeEventListener("focusin", x), delete e.dataset.ready;
		};
	}, [M.count(t)]), /* @__PURE__ */ B("div", {
		ref: r,
		className: Q("nf-kasumi", e),
		...n,
		children: t
	});
}
function sa({ as: e, ground: t, width: n = "text", size: r = "screen", className: i, children: a, ...o }) {
	return /* @__PURE__ */ B(e ?? "div", {
		className: Q("nf-kasumi__layer", i),
		"data-ground": t,
		"data-width": n,
		"data-size": r,
		...o,
		children: /* @__PURE__ */ B("div", {
			className: "nf-kasumi__column",
			children: a
		})
	});
}
// src/components/ToggleButton/ToggleButton.tsx
function ca({ size: e, className: t, ...n }) {
	let r = c("Button", e, "m");
	return /* @__PURE__ */ B(xe, {
		...n,
		className: Q("nf-button nf-toggle-button", t),
		"data-variant": "secondary",
		"data-size": r
	});
}
function la({ className: e, ...t }) {
	return /* @__PURE__ */ B(Se, {
		...t,
		className: Q("nf-toggle-button-group", e)
	});
}
// src/components/Card/Card.tsx
function ua({ variant: e, title: t, href: n, linkRender: r, media: i, meta: a, children: o, headingLevel: s = 3, className: l }) {
	let u = c("Card", e, "standard"), d = `h${s}`, f = !!(n || r), p = f ? r ? N(r, {
		className: "nf-card__link",
		children: t
	}) : /* @__PURE__ */ B("a", {
		className: "nf-card__link",
		href: n,
		children: t
	}) : t;
	return /* @__PURE__ */ V("article", {
		className: Q("nf-card", l),
		"data-variant": u,
		"data-linked": f || void 0,
		children: [/* @__PURE__ */ V("div", {
			className: "nf-card__body",
			children: [
				/* @__PURE__ */ B(d, {
					className: "nf-card__title",
					children: p
				}),
				a && /* @__PURE__ */ B("p", {
					className: "nf-card__meta",
					children: a
				}),
				o && /* @__PURE__ */ B("div", {
					className: "nf-card__text",
					children: o
				})
			]
		}), i && /* @__PURE__ */ B("div", {
			className: "nf-card__media",
			children: i
		})]
	});
}
// src/components/Carousel/Carousel.tsx
function da({ variant: e, label: t, children: n, index: r, defaultIndex: i = 0, onIndexChange: a, prevLabel: o = "前のスライド", nextLabel: s = "次のスライド", className: l }) {
	let u = c("Carousel", e, "standard"), d = M.toArray(n), f = d.length, [p, m] = z(i), h = Math.min(Math.max(r ?? p, 0), Math.max(f - 1, 0)), g = I(), _ = R(null), [v, y] = z(h);
	F(() => {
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
		r === void 0 && m(t), a?.(t);
	};
	return /* @__PURE__ */ V("section", {
		className: Q("nf-carousel", l),
		"data-variant": u,
		"aria-roledescription": "carousel",
		"aria-label": t,
		children: [f > 1 && /* @__PURE__ */ V("div", {
			className: "nf-carousel__controls",
			children: [
				/* @__PURE__ */ B(H, {
					className: "nf-carousel__button",
					"aria-label": o,
					"aria-controls": g,
					onClick: () => b(h - 1),
					children: /* @__PURE__ */ B(jt, { size: 20 })
				}),
				/* @__PURE__ */ V("p", {
					className: "nf-carousel__position",
					"aria-live": "polite",
					"aria-atomic": "true",
					children: [
						v + 1,
						" / ",
						f
					]
				}),
				/* @__PURE__ */ B(H, {
					className: "nf-carousel__button",
					"aria-label": s,
					"aria-controls": g,
					onClick: () => b(h + 1),
					children: /* @__PURE__ */ B(Mt, { size: 20 })
				})
			]
		}), /* @__PURE__ */ B("div", {
			className: "nf-carousel__viewport",
			children: /* @__PURE__ */ B("div", {
				ref: _,
				id: g,
				className: "nf-carousel__track",
				style: { "--nf-carousel-index": h },
				children: d.map((e, t) => /* @__PURE__ */ B("div", {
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
var fa = [], pa = "--nf-app-header-height";
function ma({ title: e, subtitle: t, headingLevel: n = 1, nav: r, navLabel: i = "メイン", tools: a, sticky: o, material: s, className: c }) {
	let l = `h${n}`, u = R(null);
	return F(() => {
		let e = u.current;
		if (!o || !e) return;
		let t = document.documentElement, n = {
			el: e,
			write: () => t.style.setProperty(pa, `${e.offsetHeight}px`)
		};
		fa.push(n);
		let r = () => fa[0] === n && n.write();
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => {
			i.disconnect();
			let e = fa[0] === n;
			fa.splice(fa.indexOf(n), 1), e && (fa.length ? fa[0].write() : t.style.removeProperty(pa));
		};
	}, [o]), /* @__PURE__ */ B("header", {
		ref: u,
		className: Q("nf-app-header", c),
		"data-sticky": o || void 0,
		"data-material": o && s || void 0,
		children: /* @__PURE__ */ V("div", {
			className: "nf-app-header__inner",
			children: [
				/* @__PURE__ */ V("div", {
					className: "nf-app-header__titles",
					children: [/* @__PURE__ */ B(l, {
						className: "nf-app-header__title",
						children: e
					}), t && /* @__PURE__ */ B("p", {
						className: "nf-app-header__subtitle",
						children: t
					})]
				}),
				r && /* @__PURE__ */ B("nav", {
					className: "nf-app-header__nav",
					"aria-label": i,
					children: r
				}),
				a && /* @__PURE__ */ B("div", {
					className: "nf-app-header__tools",
					children: a
				})
			]
		})
	});
}
function ha({ href: e, render: t, current: n, children: r }) {
	let i = {
		className: "nf-app-header__link",
		"aria-current": n === !0 ? "page" : n || void 0,
		children: r
	};
	return t ? N(t, i) : /* @__PURE__ */ B("a", {
		href: e,
		...i
	});
}
// src/components/AppShell/AppShell.tsx
var ga = `(min-width: ${_.tablet})`, _a = "--nf-app-shell-bottom";
function va({ nav: e, header: t, status: n, children: r, mainId: i, skipTo: a, skipLabel: o = "本文へスキップ", mainAs: s = "main", height: c = "viewport", className: l }) {
	let u = a ?? (i ? `#${i}` : void 0), d = R(null), f = R(null), p = s;
	return F(() => {
		if (c !== "viewport") return;
		let e = document.documentElement, t = window.matchMedia(ga), n = () => {
			let n = (t.matches ? f.current : d.current)?.firstElementChild;
			e.style.setProperty(_a, `${n?.offsetHeight ?? 0}px`);
		};
		n();
		let r = new ResizeObserver(n);
		for (let e of [d.current?.firstElementChild, f.current?.firstElementChild]) e && r.observe(e);
		return t.addEventListener("change", n), () => {
			r.disconnect(), t.removeEventListener("change", n), e.style.removeProperty(_a);
		};
	}, [
		c,
		!!e,
		!!n
	]), /* @__PURE__ */ V("div", {
		className: Q("nf-app-shell", l),
		"data-height": c,
		children: [
			u && /* @__PURE__ */ B("a", {
				className: "nf-app-shell__skip",
				href: u,
				children: o
			}),
			e && /* @__PURE__ */ B("div", {
				ref: d,
				className: "nf-app-shell__nav",
				children: e
			}),
			t && /* @__PURE__ */ B("div", {
				className: "nf-app-shell__header",
				children: t
			}),
			/* @__PURE__ */ B(p, {
				id: i,
				className: "nf-app-shell__main",
				children: r
			}),
			n && /* @__PURE__ */ B("div", {
				ref: f,
				className: "nf-app-shell__status",
				children: n
			})
		]
	});
}
// src/components/NavRail/NavRail.tsx
function ya({ items: e, className: t, "aria-label": n = "メイン" }) {
	return /* @__PURE__ */ B("nav", {
		className: Q("nf-nav-rail", t),
		"aria-label": n,
		children: /* @__PURE__ */ B("ul", {
			className: "nf-nav-rail__list",
			children: e.map((e) => {
				let t = {
					className: "nf-nav-rail__link",
					"aria-current": e.current === !0 ? "page" : e.current || void 0,
					children: /* @__PURE__ */ V(ce, { children: [
						e.icon && /* @__PURE__ */ B("span", {
							className: "nf-nav-rail__icon",
							"aria-hidden": "true",
							children: e.icon
						}),
						/* @__PURE__ */ B("span", {
							className: "nf-nav-rail__label",
							children: e.label
						}),
						e.badge != null && e.badge !== !1 && /* @__PURE__ */ B("span", {
							className: "nf-nav-rail__badge",
							"aria-hidden": e.badgeLabel ? !0 : void 0,
							children: e.badge
						}),
						e.badgeLabel && /* @__PURE__ */ B("span", {
							className: "nf-visually-hidden",
							children: `（${e.badgeLabel}）`
						})
					] })
				};
				return /* @__PURE__ */ B("li", {
					className: "nf-nav-rail__item",
					children: e.render ? N(e.render, t) : /* @__PURE__ */ B("a", {
						href: e.href,
						...t
					})
				}, e.href);
			})
		})
	});
}
// src/components/StatusBar/StatusBar.tsx
function ba({ children: e, label: t = "状態", live: n, end: r, className: i }) {
	return /* @__PURE__ */ V("div", {
		className: Q("nf-status-bar", i),
		role: n ? "status" : void 0,
		children: [/* @__PURE__ */ B("ul", {
			className: "nf-status-bar__items",
			"aria-label": t,
			children: e
		}), r && /* @__PURE__ */ B("div", {
			className: "nf-status-bar__end",
			children: r
		})]
	});
}
function xa({ label: e, children: t, tone: n, className: r }) {
	return /* @__PURE__ */ V("li", {
		className: Q("nf-status-bar__item", r),
		"data-tone": n,
		children: [
			n && /* @__PURE__ */ B("span", {
				className: "nf-status-bar__dot",
				"aria-hidden": "true"
			}),
			e && /* @__PURE__ */ B("span", {
				className: "nf-status-bar__label",
				children: e
			}),
			/* @__PURE__ */ B("span", {
				className: "nf-status-bar__value",
				children: t
			})
		]
	});
}
// src/components/_shared/storage.ts
var Sa = /* @__PURE__ */ new Map(), Ca = /* @__PURE__ */ new Set(), wa = {
	get(e) {
		try {
			return localStorage.getItem(e);
		} catch {
			return Sa.get(e) ?? null;
		}
	},
	set(e, t) {
		try {
			t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
		} catch {
			Sa.set(e, t);
		}
		Ca.forEach((e) => e());
	},
	subscribe(e) {
		return Ca.add(e), window.addEventListener("storage", e), () => {
			Ca.delete(e), window.removeEventListener("storage", e);
		};
	}
}, Ta = (e) => e === "light" || e === "dark", Ea = () => {
	let e = document.documentElement.getAttribute("data-mode");
	return Ta(e) ? e : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
function Da({ storageKey: e = "nf-mode", legacyStorageKey: t, darkLabel: n = "ダーク", lightLabel: r = "ライト", onModeChange: i, variant: a = "secondary", className: o, ...s }) {
	F(() => {
		if (!t || t === e) return;
		let n = wa.get(t);
		Ta(n) && !Ta(wa.get(e)) && wa.set(e, n), n !== null && wa.set(t, null);
	}, [e, t]);
	let c = () => {
		let t = Ea() === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-mode", t), wa.set(e, t), i?.(t);
	};
	return /* @__PURE__ */ V(zn, {
		...s,
		variant: a,
		className: Q("nf-mode-toggle", o),
		onClick: c,
		children: [/* @__PURE__ */ V("span", {
			className: "nf-mode-toggle__to-dark",
			children: [/* @__PURE__ */ B(en, {}), /* @__PURE__ */ B("span", {
				className: "nf-tool-label",
				children: n
			})]
		}), /* @__PURE__ */ V("span", {
			className: "nf-mode-toggle__to-light",
			children: [/* @__PURE__ */ B($t, {}), /* @__PURE__ */ B("span", {
				className: "nf-tool-label",
				children: r
			})]
		})]
	});
}
// src/components/MotionPreference/MotionPreference.tsx
var Oa = "nf-motion", ka = P(Oa);
function Aa({ storageKey: n = Oa, children: r }) {
	return F(() => {
		let r = () => {
			let r = null;
			try {
				r = localStorage.getItem(n);
			} catch {
				return;
			}
			t(r === e, null);
		};
		r();
		let i = (e) => e.key === n && r();
		return window.addEventListener("storage", i), () => window.removeEventListener("storage", i);
	}, [n]), /* @__PURE__ */ B(ka.Provider, {
		value: n,
		children: r
	});
}
function ja() {
	return se(a, s, () => !1);
}
function Ma(e) {
	let n = ae(ka), r = e ?? n;
	return {
		paused: ja(),
		setPaused: (e) => t(e, r),
		toggle: () => t(!s(), r)
	};
}
function Na({ storageKey: e, pauseLabel: n = "動きを止める", playLabel: r = "動かす", onPausedChange: i, variant: a = "secondary", className: o, ...c }) {
	let l = ae(ka), u = e ?? l, d = () => {
		let e = !s();
		t(e, u), i?.(e);
	};
	return /* @__PURE__ */ V(zn, {
		...c,
		variant: a,
		className: Q("nf-motion-toggle", o),
		onClick: d,
		children: [/* @__PURE__ */ B("span", {
			className: "nf-motion-toggle__pause",
			children: n
		}), /* @__PURE__ */ B("span", {
			className: "nf-motion-toggle__play",
			children: r
		})]
	});
}
// src/components/EmptyState/EmptyState.tsx
function Pa({ size: e = "inline", tone: t = "neutral", children: n, description: r, action: i, onRetry: a, retryLabel: o = "再読み込み", live: s = "off", className: c }) {
	let l = t === "error", u = a ? /* @__PURE__ */ V(zn, {
		variant: "secondary",
		size: "s",
		onClick: a,
		children: [/* @__PURE__ */ B(mn, { size: 16 }), o]
	}) : i, d = u && (e === "block" || l);
	return /* @__PURE__ */ V("div", {
		className: Q("nf-empty-state", c),
		"data-size": e,
		"data-tone": l ? "error" : void 0,
		role: ir(s),
		children: [
			/* @__PURE__ */ V("p", {
				className: "nf-empty-state__message",
				children: [l && /* @__PURE__ */ B(rr, {
					tone: "error",
					className: "nf-empty-state__icon"
				}), n]
			}),
			e === "block" && r && /* @__PURE__ */ B("p", {
				className: "nf-empty-state__description",
				children: r
			}),
			d && /* @__PURE__ */ B("div", {
				className: "nf-empty-state__action",
				children: u
			})
		]
	});
}
// src/components/Panel/Panel.tsx
var Fa = (e) => M.toArray(e).length === 0;
function Ia({ title: e, headingLevel: t = 2, meta: n, actions: r, emphasis: i = "default", empty: a, emptyLayout: o = "inline", footer: s, children: c, id: l, className: u }) {
	let d = I(), f = `h${t}`, p = a !== void 0 && Fa(c), m = p && o === "inline", h = typeof a != "string" && typeof a != "number";
	return /* @__PURE__ */ V("section", {
		id: l,
		className: Q("nf-panel", u),
		"aria-labelledby": d,
		"data-emphasis": i,
		"data-empty": p ? o : void 0,
		children: [
			/* @__PURE__ */ V("div", {
				className: "nf-panel__header",
				children: [
					/* @__PURE__ */ B(f, {
						id: d,
						className: "nf-panel__title",
						children: e
					}),
					n && /* @__PURE__ */ B("span", {
						className: "nf-panel__meta",
						children: n
					}),
					m && B(h ? "div" : Pa, {
						className: "nf-panel__empty",
						children: a
					}),
					r && /* @__PURE__ */ B("div", {
						className: "nf-panel__actions",
						children: r
					})
				]
			}),
			!m && /* @__PURE__ */ B("div", {
				className: "nf-panel__body",
				children: p ? h ? a : /* @__PURE__ */ B(Pa, {
					size: "block",
					children: a
				}) : c
			}),
			s && /* @__PURE__ */ B("div", {
				className: "nf-panel__footer",
				children: s
			})
		]
	});
}
// src/components/DashboardGrid/DashboardGrid.tsx
var La = () => () => {}, Ra = (e) => {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string"))] : null;
	} catch {
		return null;
	}
}, za = (e, t) => {
	if (!t) return e;
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.map((e) => n.get(e)).filter((e) => !!e), ...e.filter((e) => !t.includes(e.id))];
}, Ba = typeof document > "u" ? F : L, Va = 4;
function Ha({ items: e, storageKey: t, reorderable: n = !0, editing: r, dense: i = !0, fillColumns: a = !1, handleLabel: o = (e) => `「${e}」を移動（矢印キー）`, resetLabel: s = "並び順を元に戻す", editingHint: c = "ドラッグ、矢印キー、または「前へ」「後ろへ」で移動", prevLabel: l = (e) => `「${e}」を前へ`, nextLabel: u = (e) => `「${e}」を後ろへ`, onOrderChange: d, className: f }) {
	let p = r ?? !1, m = n && (r === void 0 || p), [h, g] = z(null), _ = se(t ? wa.subscribe : La, () => t ? wa.get(t) : h, () => null), v = oe(() => za(e, Ra(_)), [e, _]), y = v.map((e) => e.id), b = y.some((t, n) => t !== e[n]?.id), x = (e) => t ? wa.set(t, e) : g(e), [S, C] = z(""), w = R(/* @__PURE__ */ new Map()), [T, E] = z(null);
	F(() => {
		T && w.current.get(T)?.focus();
	}, [T, _]);
	let ee = (e) => (t) => {
		t ? w.current.set(e, t) : w.current.delete(e);
	}, D = (e, t, n = "handle") => {
		if (e < 0 || t < 0 || t >= y.length || e === t) return;
		let r = [...y], [i] = r.splice(e, 1);
		r.splice(t, 0, i), x(JSON.stringify(r)), d?.(r);
		let a = v[e].label;
		C(`「${a}」を ${t + 1} 番目へ移動（全 ${y.length} 件）`), E(n === "handle" ? i : `${i}:${n}`);
	}, [O, k] = z({}), [A, j] = z({}), [te, ne] = z({}), M = R(/* @__PURE__ */ new Map()), re = R(null), N = i && y.length > 0 && y.every((e) => O[e] !== void 0), P = N && a, ae = ie((e) => (t) => {
		t ? M.current.set(e, t) : M.current.delete(e);
	}, []);
	Ba(() => {
		if (!i || !re.current) return;
		let e = re.current, t = (e, t) => Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => e[n] === t[n]), n = () => {
			let n = parseFloat(getComputedStyle(e).columnGap) || 0, r = M.current.values().next().value, i = p && r ? Math.ceil(parseFloat(getComputedStyle(r).paddingTop) / Va) : 0;
			e.dataset.measuring = "";
			let o = e.style.gridAutoRows;
			e.style.gridAutoRows = `${Va}px`;
			let s = {};
			for (let [e, t] of M.current) s[e] = Math.ceil((t.getBoundingClientRect().height + n) / Va);
			let c = {}, l = {};
			if (p && M.current.size) {
				let t = getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).map(parseFloat), r = e.getBoundingClientRect().left, a = [];
				for (let [e, t] of M.current) {
					let n = t.parentElement;
					n && (a.push([
						n,
						n.style.gridRowEnd,
						n.style.getPropertyValue("--nf-dashboard-lane")
					]), n.style.gridRowEnd = `span ${s[e]}`, n.style.removeProperty("--nf-dashboard-lane"), delete n.dataset.lane);
				}
				for (let [e, i] of M.current) {
					let a = (i.parentElement?.getBoundingClientRect().left ?? r) - r, o = 0;
					for (let e = 0; o < t.length - 1 && e + t[o] / 2 < a; o++) e += t[o] + n;
					l[e] = o + 1;
				}
				for (let [e, t, n] of a) e.style.gridRowEnd = t, n && (e.style.setProperty("--nf-dashboard-lane", n), e.dataset.lane = n);
				for (let e of Object.keys(s)) s[e] += i;
			} else if (a && M.current.size) {
				let e = [];
				for (let [t, n] of M.current) {
					let r = n.parentElement;
					r && (e.push({
						id: t,
						item: r,
						prev: r.style.gridRowEnd,
						left: 0,
						right: 0,
						top: 0,
						bottom: 0
					}), r.style.gridRowEnd = `span ${s[t]}`);
				}
				for (let t of e) {
					let e = t.item.getBoundingClientRect();
					Object.assign(t, {
						left: e.left,
						right: e.right,
						top: e.top,
						bottom: e.top + s[t.id] * Va
					});
				}
				for (let t of e) t.item.style.gridRowEnd = t.prev;
				let t = Math.max(...e.map((e) => e.bottom));
				for (let n of e) {
					let r = e.filter((e) => e !== n && e.top >= n.bottom - 1 && e.left < n.right - 1 && e.right > n.left + 1), i = r.length ? Math.min(...r.map((e) => e.top)) : t, a = Math.max(0, Math.round((i - n.bottom) / Va));
					c[n.id] = a;
				}
			}
			if (e.style.gridAutoRows = o, delete e.dataset.measuring, e.dataset.packed !== void 0 && !p) for (let [e, t] of M.current) {
				let n = t.parentElement;
				n && (n.style.gridRowEnd = `span ${s[e] + (a ? c[e] ?? 0 : 0)}`, a && c[e] !== void 0 ? n.dataset.fill = "" : delete n.dataset.fill);
			}
			k((e) => t(e, s) ? e : s), j((e) => t(e, c) ? e : c), ne((e) => t(e, l) ? e : l);
		};
		n();
		let r = !0;
		queueMicrotask(() => {
			r && n();
		});
		let o = new ResizeObserver(n);
		o.observe(e);
		for (let e of M.current.values()) o.observe(e, { box: "border-box" });
		let s = a ? new MutationObserver(n) : null;
		for (let e of M.current.values()) s?.observe(e, {
			subtree: !0,
			childList: !0,
			characterData: !0
		});
		return () => {
			r = !1, o.disconnect(), s?.disconnect();
		};
	}, [
		i,
		a,
		v,
		p
	]);
	let [I, L] = z(!1);
	F(() => {
		let e = re.current;
		if (!e) return;
		let t = () => L(getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length === 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []);
	let [ce, H] = z(null), [le, ue] = z(null), [U, de] = z(null), fe = () => {
		H(null), ue(null), de(null);
	};
	return /* @__PURE__ */ V("div", {
		className: Q("nf-dashboard-grid", f),
		"data-editing": n && p || void 0,
		children: [
			n && (p || b) && /* @__PURE__ */ V("div", {
				className: "nf-dashboard-grid__toolbar",
				children: [p && /* @__PURE__ */ B("p", {
					className: "nf-dashboard-grid__hint",
					children: c
				}), b && /* @__PURE__ */ B(zn, {
					size: "s",
					variant: "secondary",
					onClick: () => {
						x(null), d?.(e.map((e) => e.id)), C("並び順を元に戻しました"), n && e[0] && E(e[0].id);
					},
					children: s
				})]
			}),
			/* @__PURE__ */ B("div", {
				ref: re,
				className: "nf-dashboard-grid__items",
				"data-packed": N || void 0,
				"data-fill-columns": P || void 0,
				style: N ? { gridAutoRows: `${Va}px` } : void 0,
				children: v.map((e, t) => /* @__PURE__ */ B("div", {
					className: "nf-dashboard-grid__item",
					"data-span": e.span,
					"data-dragging": le === e.id || void 0,
					"data-over": U === e.id || void 0,
					"data-fill": P && A[e.id] !== void 0 || void 0,
					"data-lane": N && p && te[e.id] || void 0,
					style: {
						"--nf-dashboard-span": e.span,
						gridRowEnd: N ? `span ${O[e.id] + (P ? A[e.id] ?? 0 : 0)}` : void 0,
						"--nf-dashboard-lane": N && p ? te[e.id] : void 0
					},
					draggable: n && ce === e.id,
					onDragStart: (t) => {
						t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.id), ue(e.id);
					},
					onDragOver: (t) => {
						le && le !== e.id && (t.preventDefault(), t.dataTransfer.dropEffect = "move", U !== e.id && de(e.id));
					},
					onDrop: (e) => {
						e.preventDefault(), le && D(y.indexOf(le), t), fe();
					},
					onDragEnd: fe,
					children: /* @__PURE__ */ V("div", {
						ref: ae(e.id),
						className: "nf-dashboard-grid__content",
						children: [m && /* @__PURE__ */ V("div", {
							className: "nf-dashboard-grid__bar",
							children: [
								p && /* @__PURE__ */ B(zn, {
									ref: ee(`${e.id}:prev`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": l(e.label),
									disabled: t === 0,
									focusableWhenDisabled: !0,
									onClick: () => D(t, t - 1, "prev"),
									children: B(I ? At : jt, {})
								}),
								/* @__PURE__ */ B("button", {
									type: "button",
									ref: ee(e.id),
									className: "nf-dashboard-grid__handle",
									"aria-label": o(e.label),
									title: "ドラッグ・矢印キーで並び替え",
									onPointerDown: () => H(e.id),
									onPointerUp: () => H(null),
									onBlur: () => E((t) => t === e.id ? null : t),
									onKeyDown: (e) => {
										let n = !!re.current && getComputedStyle(re.current).gridTemplateColumns.trim().split(/\s+/).length === 1, r = e.key === "ArrowLeft" || n && e.key === "ArrowUp", i = e.key === "ArrowRight" || n && e.key === "ArrowDown";
										r ? (e.preventDefault(), D(t, t - 1)) : i ? (e.preventDefault(), D(t, t + 1)) : e.key === "Home" ? (e.preventDefault(), D(t, 0)) : e.key === "End" && (e.preventDefault(), D(t, y.length - 1));
									},
									children: /* @__PURE__ */ B(Lt, {})
								}),
								p && /* @__PURE__ */ B(zn, {
									ref: ee(`${e.id}:next`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": u(e.label),
									disabled: t === v.length - 1,
									focusableWhenDisabled: !0,
									onClick: () => D(t, t + 1, "next"),
									children: B(I ? kt : Mt, {})
								})
							]
						}), e.node]
					})
				}, e.id))
			}),
			/* @__PURE__ */ B("p", {
				className: "nf-visually-hidden",
				role: "status",
				children: S
			})
		]
	});
}
// src/components/Pager/Pager.tsx
function Ua({ labels: e, index: t, onIndexChange: n, order: r = "timeline", unit: i = "ページ", resetTo: a = 0, resetLabel: o, children: s, className: c }) {
	let l = I(), u = R(null);
	if (e.length < 2) return s ? /* @__PURE__ */ B("div", {
		className: Q("nf-pager", c),
		children: /* @__PURE__ */ B("span", {
			className: "nf-pager__extra",
			children: s
		})
	}) : null;
	let d = e.length - 1, f = r === "timeline", p = f ? t + 1 : t - 1, m = f ? t - 1 : t + 1, h = (e) => e >= 0 && e <= d, g = f && !!o, _ = t === a;
	return /* @__PURE__ */ V("div", {
		className: Q("nf-pager", c),
		role: "group",
		"aria-label": `${i}の切り替え`,
		"data-order": r,
		children: [
			g && /* @__PURE__ */ B("button", {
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
			/* @__PURE__ */ B("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `前の${i}`,
				"aria-disabled": !h(p) || void 0,
				onClick: () => h(p) && n(p),
				children: /* @__PURE__ */ B(jt, {})
			}),
			/* @__PURE__ */ V("span", {
				className: "nf-pager__select",
				children: [/* @__PURE__ */ B("select", {
					ref: u,
					id: l,
					"aria-label": `${i}を選ぶ`,
					value: t,
					onChange: (e) => n(Number(e.target.value)),
					children: e.map((e, t) => /* @__PURE__ */ B("option", {
						value: t,
						children: e
					}, t))
				}), /* @__PURE__ */ B(kt, {})]
			}),
			/* @__PURE__ */ B("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `次の${i}`,
				"aria-disabled": !h(m) || void 0,
				onClick: () => h(m) && n(m),
				children: /* @__PURE__ */ B(Mt, {})
			}),
			s && /* @__PURE__ */ B("span", {
				className: "nf-pager__extra",
				children: s
			})
		]
	});
}
// src/components/Badge/Badge.tsx
var Wa = (e) => typeof e == "string" || typeof e == "number" ? String(e) : void 0;
function Ga({ tone: e = "neutral", variant: t = "soft", children: n, className: r }) {
	return /* @__PURE__ */ B("span", {
		className: Q("nf-badge", r),
		"data-tone": e,
		"data-variant": t,
		children: /* @__PURE__ */ B("span", {
			className: "nf-badge__text",
			title: Wa(n),
			children: n
		})
	});
}
function Ka({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ V("span", {
		className: Q("nf-tag", n),
		children: [e && /* @__PURE__ */ B("span", {
			className: "nf-tag__label",
			title: Wa(e),
			children: e
		}), /* @__PURE__ */ B("span", {
			className: "nf-tag__value",
			title: Wa(t),
			children: t
		})]
	});
}
// src/components/Table/Table.tsx
function qa({ caption: e, hideCaption: t, stickyHeader: n, maxHeight: r, zebra: i, fullWidth: a = !0, children: o, className: s }) {
	let c = R(null), [l, u] = z(!1), d = I();
	return F(() => {
		let e = c.current;
		if (!e) return;
		let t = () => u(e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []), /* @__PURE__ */ B("div", {
		ref: c,
		className: Q("nf-table", s),
		style: r ? { maxHeight: r } : void 0,
		"data-sticky": n || void 0,
		"data-zebra": i || void 0,
		tabIndex: l ? 0 : void 0,
		role: l ? "region" : void 0,
		"aria-labelledby": l ? d : void 0,
		children: /* @__PURE__ */ V("table", {
			className: "nf-table__table",
			"data-full": a || void 0,
			children: [/* @__PURE__ */ B("caption", {
				id: d,
				className: t ? "nf-visually-hidden" : "nf-table__caption",
				children: e
			}), o]
		})
	});
}
// src/components/_shared/useRovingGrid.ts
function Ja(e, t, n, r, i) {
	let [a, o] = z(null), s = R(/* @__PURE__ */ new Map()), c = a !== null && a < e && t(a) ? a : n, l = (n, r) => {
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
var Ya = {
	full: "できた",
	part: "一部",
	zero: "できなかった",
	none: "記録なし",
	future: "これからの日"
}, Xa = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
];
function Za({ year: e, month: t, values: n, caption: r, hideCaption: i, weekStart: a = 0, today: o, levelLabels: s, legend: c = !0, onPickDay: l, selectedDay: u, onFocusDay: d, dayLabel: f, className: p }) {
	let m = {
		...Ya,
		...s
	}, h = (e, n) => f ? f(e, n) : `${t}月${e}日${e === o ? "（今日）" : ""} ${m[n]}`, g = new Date(e, t - 1, 1).getDay(), _ = new Date(e, t, 0).getDate(), v = (g - a + 7) % 7, y = [...Array(v).fill(null), ...Array.from({ length: _ }, (e, t) => t + 1)];
	for (; y.length % 7;) y.push(null);
	let b = Array.from({ length: y.length / 7 }, (e, t) => y.slice(t * 7, t * 7 + 7)), x = Array.from({ length: 7 }, (e, t) => Xa[(t + a) % 7]), S = (e) => !!l && y[e] !== null && y[e] !== void 0 && n[y[e]] !== void 0, C = (e) => e === void 0 ? -1 : v + e - 1, w = [C(u), C(o)].find((e) => e >= 0 && S(e)) ?? y.findIndex((e, t) => S(t)), T = Ja(y.length, S, w < 0 ? null : w, (e, t, n) => {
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
	}), E = !!l;
	return /* @__PURE__ */ V("div", {
		className: Q("nf-date-grid", p),
		children: [/* @__PURE__ */ V("table", {
			className: "nf-date-grid__table",
			role: E ? "grid" : void 0,
			children: [
				/* @__PURE__ */ B("caption", {
					className: i ? "nf-visually-hidden" : "nf-date-grid__caption",
					children: r
				}),
				/* @__PURE__ */ B("thead", { children: /* @__PURE__ */ B("tr", { children: x.map((e) => /* @__PURE__ */ B("th", {
					scope: "col",
					abbr: `${e}曜日`,
					children: e
				}, e)) }) }),
				/* @__PURE__ */ B("tbody", { children: b.map((e, t) => /* @__PURE__ */ B("tr", { children: e.map((e, r) => {
					let i = t * 7 + r;
					if (e === null) return /* @__PURE__ */ B("td", {}, i);
					let a = n[e] ?? (o !== void 0 && e > o ? "future" : "none");
					if (l && a !== "none" && a !== "future") {
						let t = h(e, a);
						return /* @__PURE__ */ B("td", {
							"aria-current": e === o ? "date" : void 0,
							"aria-selected": e === u,
							children: /* @__PURE__ */ B("button", {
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
					return /* @__PURE__ */ V("td", {
						"aria-current": e === o ? "date" : void 0,
						children: [/* @__PURE__ */ B("span", {
							className: "nf-date-grid__mark",
							"data-level": a,
							"data-today": e === o || void 0,
							children: e
						}), /* @__PURE__ */ B("span", {
							className: "nf-visually-hidden",
							children: e === o ? `今日・${m[a]}` : m[a]
						})]
					}, i);
				}) }, t)) })
			]
		}), c && /* @__PURE__ */ B("ul", {
			className: "nf-date-grid__legend",
			"aria-label": "凡例",
			children: [
				"full",
				"part",
				"zero",
				"none",
				"future"
			].filter((e) => e !== "future" || o !== void 0 && o < _).map((e) => /* @__PURE__ */ B("li", { children: e === "future" ? `数字だけ＝${m[e]}` : /* @__PURE__ */ V(ce, { children: [/* @__PURE__ */ B("span", {
				className: "nf-date-grid__swatch",
				"data-level": e,
				"aria-hidden": "true"
			}), m[e]] }) }, e))
		})]
	});
}
// src/components/Calendar/Calendar.tsx
var Qa = {
	previousMonth: "前の月",
	nextMonth: "次の月",
	today: "今日",
	todayMark: "今日",
	unavailable: "選べない日",
	events: (e, t) => `予定${e}件：${t.join("、")}`,
	eventsByTone: (e, t) => `${e.map((e) => `${e.name}${e.count}件`).join("、")}：${t.join("、")}`,
	rangeStart: "開始日",
	rangeEnd: "終了日",
	pickEnd: "終了日を選ぶ（Esc で取り消し）",
	legend: "凡例"
}, $a = [
	"primary",
	"error",
	"neutral"
], eo = (e) => String(e).padStart(2, "0"), to = (e) => `${e.getFullYear()}-${eo(e.getMonth() + 1)}-${eo(e.getDate())}`, no = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), ro = (e, t) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + t), io = (e, t) => new Date(e, t + 1, 0).getDate(), ao = (e, t) => {
	let n = e.getFullYear(), r = e.getMonth() + t;
	return new Date(n, r, Math.min(e.getDate(), io(n, r)));
}, oo = (e) => new Date(e.getFullYear(), e.getMonth(), 1), so = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth(), $ = (e, t) => no(e).getTime() - no(t).getTime(), co = (e, t, n) => t && $(e, t) < 0 ? no(t) : n && $(e, n) > 0 ? no(n) : e, lo = (e, t) => t ? e === "single" ? t instanceof Date ? {
	start: no(t),
	end: no(t)
} : null : t instanceof Date ? null : {
	start: no(t.start),
	end: no(t.end)
} : null;
function uo(e) {
	let { month: t, defaultMonth: n, onMonthChange: r, today: i, min: a, max: o, disabledDates: s, weekStart: c = 0, locale: l = "ja", events: u, eventDisplay: d = "dots", legend: f, todayButton: p = !0, header: m = !0, labels: h, dayLabel: g, onFocusDate: _, "aria-label": v, className: y } = e, b = e.mode ?? "single", x = {
		...Qa,
		...h
	}, S = I(), [C] = z(() => /* @__PURE__ */ new Date()), w = no(i ?? C), T = e.value !== void 0, [E, ee] = z(() => lo(b, e.defaultValue)), D = T ? lo(b, e.value) : E, [O, k] = z(() => oo(co(n ?? D?.start ?? w, a, o))), A = t ? oo(t) : O, j = (e) => {
		let n = oo(e);
		so(n, A) || (t || k(n), r?.(n), ne($(n, A) > 0 ? "next" : "previous"));
	}, [te, ne] = z(null), [M, re] = z(null), [N, P] = z(null), [ie, ae] = z(null), L = R(!1), se = R(/* @__PURE__ */ new Map()), ce = oe(() => Array.isArray(s) ? new Set(s.map(to)) : null, [s]), H = (e) => !!a && $(e, a) < 0 || !!o && $(e, o) > 0, le = (e) => H(e) || (ce ? ce.has(to(e)) : typeof s == "function" && s(e)), ue = A.getFullYear(), U = A.getMonth(), de = io(ue, U), fe = (A.getDay() - c + 7) % 7, pe = Array.from({ length: 42 }, (e, t) => t >= fe && t < fe + de ? new Date(ue, U, t - fe + 1) : null), me = (e) => !!e && so(e, A) && !H(e), he = pe.find((e) => e && !H(e)) ?? null, ge = [
		ie,
		M,
		D?.start,
		w
	].find(me) ?? he;
	F(() => {
		L.current && ge && (L.current = !1, se.current.get(to(ge))?.focus());
	});
	let W = (e) => {
		let t = co(e, a, o);
		so(t, A) || j(t), ae(t), M && P(t), L.current = !0;
	}, G = (t) => {
		if (le(t)) return;
		if (b === "single") {
			T || ee({
				start: t,
				end: t
			}), e.onValueChange?.(t);
			return;
		}
		if (!M) {
			re(t), P(t);
			return;
		}
		let n = $(M, t) <= 0 ? {
			start: M,
			end: t
		} : {
			start: t,
			end: M
		};
		re(null), P(null), T || ee(n), e.onValueChange?.(n);
	}, _e = (e, t) => {
		let n = ro(t, -((t.getDay() - c + 7) % 7)), r = null;
		switch (e.key) {
			case "ArrowLeft":
				r = ro(t, -1);
				break;
			case "ArrowRight":
				r = ro(t, 1);
				break;
			case "ArrowUp":
				r = ro(t, -7);
				break;
			case "ArrowDown":
				r = ro(t, 7);
				break;
			case "PageUp":
				r = ao(t, e.shiftKey ? -12 : -1);
				break;
			case "PageDown":
				r = ao(t, e.shiftKey ? 12 : 1);
				break;
			case "Home":
				r = n;
				break;
			case "End":
				r = ro(n, 6);
				break;
			case "Escape":
				if (!M) return;
				re(null), P(null), e.preventDefault(), e.stopPropagation();
				return;
			default: return;
		}
		e.preventDefault(), W(r);
	}, K = M ? $(M, N ?? M) <= 0 ? {
		start: M,
		end: N ?? M
	} : {
		start: N,
		end: M
	} : null, q = K ?? D, ve = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long"
	}).format(A), ye = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long",
		day: "numeric",
		weekday: "long"
	}), be = new Intl.NumberFormat(l), xe = Array.from({ length: 7 }, (e, t) => new Date(2026, 10, 1 + (t + c) % 7)), Se = new Intl.DateTimeFormat(l, { weekday: "narrow" }), J = new Intl.DateTimeFormat(l, { weekday: "long" }), Ce = ao(A, -1), Y = ao(A, 1), we = !!a && $(new Date(ue, U, 0), a) < 0, Te = !!o && $(new Date(ue, U + 1, 1), o) > 0, Ee = H(w);
	return /* @__PURE__ */ V("div", {
		className: Q("nf-calendar", y),
		role: "group",
		"aria-label": v,
		"data-mode": b,
		"data-event-display": d,
		children: [
			!m && /* @__PURE__ */ B("div", {
				className: "nf-visually-hidden",
				id: S,
				children: ve
			}),
			m && /* @__PURE__ */ V("div", {
				className: "nf-calendar__header",
				children: [/* @__PURE__ */ B("div", {
					className: "nf-calendar__title",
					id: S,
					"aria-live": "polite",
					children: ve
				}), /* @__PURE__ */ V("div", {
					className: "nf-calendar__nav",
					children: [
						/* @__PURE__ */ B("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": x.previousMonth,
							"aria-disabled": we || void 0,
							onClick: () => !we && j(Ce),
							children: /* @__PURE__ */ B(jt, {})
						}),
						p && /* @__PURE__ */ B("button", {
							type: "button",
							className: "nf-calendar__today",
							"aria-disabled": Ee || void 0,
							onClick: () => {
								Ee || (j(w), ae(w));
							},
							children: x.today
						}),
						/* @__PURE__ */ B("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": x.nextMonth,
							"aria-disabled": Te || void 0,
							onClick: () => !Te && j(Y),
							children: /* @__PURE__ */ B(Mt, {})
						})
					]
				})]
			}),
			/* @__PURE__ */ V("table", {
				className: "nf-calendar__grid",
				role: "grid",
				"aria-labelledby": S,
				"aria-multiselectable": b === "range" || void 0,
				children: [/* @__PURE__ */ B("thead", { children: /* @__PURE__ */ B("tr", { children: xe.map((e) => /* @__PURE__ */ B("th", {
					scope: "col",
					abbr: J.format(e),
					children: Se.format(e)
				}, e.getDay())) }) }), /* @__PURE__ */ B("tbody", {
					"data-animate": te ?? void 0,
					children: Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ B("tr", { children: pe.slice(t * 7, t * 7 + 7).map((e, t) => {
						if (!e) return /* @__PURE__ */ B("td", {}, t);
						let n = to(e), r = $(e, w) === 0, i = le(e), a = u?.[n] ?? [], o = !!q && $(e, q.start) >= 0 && $(e, q.end) <= 0, s = !!q && $(e, q.start) === 0, c = !!q && $(e, q.end) === 0, l = !K && o, p = b === "range" && q && $(q.start, q.end) !== 0 && o ? s ? "start" : c ? "end" : "middle" : void 0, m = !!M && $(e, M) === 0, h = {
							today: r,
							selected: l,
							unavailable: i,
							events: a
						}, v = [ye.format(e)];
						if (r && v.push(x.todayMark), b === "range" && l && s && v.push(x.rangeStart), b === "range" && l && c && !s && v.push(x.rangeEnd), m && v.push(x.rangeStart), a.length) {
							let e = a.map((e) => e.label), t = f && a.every((e) => !!f[e.tone ?? "primary"]) ? $a.filter((e) => f[e]).map((e) => ({
								name: f[e],
								count: a.filter((t) => (t.tone ?? "primary") === e).length
							})).filter((e) => e.count > 0) : [];
							v.push(t.length ? x.eventsByTone(t, e) : x.events(a.length, e));
						}
						i && v.push(x.unavailable);
						let y = g ? g(e, h) : v.join("、"), S = !!ge && $(e, ge) === 0;
						return /* @__PURE__ */ B("td", {
							"aria-selected": l || m,
							"aria-current": r ? "date" : void 0,
							"data-band": p,
							"data-pending": K && p || void 0,
							children: /* @__PURE__ */ B("button", {
								type: "button",
								className: "nf-calendar__day",
								ref: (e) => {
									e ? se.current.set(n, e) : se.current.delete(n);
								},
								tabIndex: S ? 0 : -1,
								"aria-label": y,
								title: a.length ? y : void 0,
								"aria-disabled": i || void 0,
								"data-today": r || void 0,
								"data-selected": l && (b === "single" || s || c) || m || void 0,
								"data-preview": K && !m && N && $(e, N) === 0 || void 0,
								"data-out-of-range": H(e) || void 0,
								onClick: () => {
									ae(e), G(e);
								},
								onFocus: () => {
									ae(e), M && P(e), _?.(e);
								},
								onPointerEnter: () => M && !i && P(e),
								onKeyDown: (t) => _e(t, e),
								children: /* @__PURE__ */ V("span", {
									className: "nf-calendar__mark",
									children: [
										/* @__PURE__ */ B("span", {
											className: "nf-calendar__number",
											"aria-hidden": "true",
											children: be.format(e.getDate())
										}),
										a.length > 0 && d === "dots" && /* @__PURE__ */ B("span", {
											className: "nf-calendar__dots",
											"aria-hidden": "true",
											children: a.slice(0, 3).map((e, t) => /* @__PURE__ */ B("span", {
												className: "nf-calendar__dot",
												"data-tone": e.tone ?? "primary"
											}, t))
										}),
										a.length > 0 && d === "count" && /* @__PURE__ */ B("span", {
											className: "nf-calendar__count",
											"aria-hidden": "true",
											"data-count": be.format(a.length)
										})
									]
								})
							})
						}, t);
					}) }, t))
				}, to(A))]
			}),
			f && /* @__PURE__ */ B("ul", {
				className: "nf-calendar__legend",
				"aria-label": x.legend,
				children: $a.filter((e) => f[e]).map((e) => /* @__PURE__ */ V("li", { children: [/* @__PURE__ */ B("span", {
					className: "nf-calendar__dot",
					"data-tone": e,
					"aria-hidden": "true"
				}), f[e]] }, e))
			}),
			b === "range" && /* @__PURE__ */ B("span", {
				className: "nf-visually-hidden",
				"aria-live": "polite",
				children: M ? x.pickEnd : ""
			})
		]
	});
}
// src/components/ActivityGrid/ActivityGrid.tsx
var fo = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
], po = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, mo = (e) => {
	if (e instanceof Date) return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
};
function ho(e, t = 17, n = 0) {
	let r = mo(e), i = new Date(r);
	i.setDate(i.getDate() - (r.getDay() - n + 7) % 7 - (t - 1) * 7);
	let a = [];
	for (let e = new Date(i); e <= r; e.setDate(e.getDate() + 1)) a.push(new Date(e));
	return {
		first: i,
		last: r,
		days: a
	};
}
var go = (e, t, n) => e <= 0 || t <= 0 ? 0 : Math.min(n, Math.max(1, Math.ceil(e / t * n - 1e-9)));
function _o({ end: e, weeks: t = 17, weekStart: n = 0, values: r, levels: i = 4, max: a, toLevel: o = go, caption: s, hideCaption: c, summary: l, today: u, monthLabels: d = !0, weekdayLabels: f = !1, legend: p = !0, legendLabels: m, formatValue: h = (e) => e === null ? m?.none ?? "記録なし" : String(e), onPick: g, selected: _, onFocusDay: v, scrollLabel: y, className: b }) {
	let x = R(null), [S, C] = z(!1);
	F(() => {
		let e = x.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = () => C(e.scrollWidth > e.clientWidth + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []);
	let w = mo(e), T = u === void 0 ? void 0 : po(mo(u)), E = Math.max(1, a ?? Math.max(0, ...Object.values(r))), { first: ee } = ho(w, t, n), D = po(w), O = Array.from({ length: t * 7 }, (e, t) => {
		let n = new Date(ee);
		n.setDate(ee.getDate() + t);
		let a = po(n), s = r[a], c = s === void 0 || a > D ? null : s;
		return {
			key: a,
			date: n,
			value: c,
			level: a > D ? "blank" : c === null ? T !== void 0 && a > T ? "future" : "none" : Math.max(0, Math.min(i, Math.round(o(c, E, i))))
		};
	}), k = (e) => `${Math.round(e / Math.max(1, i) * 1e3) / 10}%`, A = (e) => `${e.date.getMonth() + 1}月${e.date.getDate()}日${e.key === T ? "（今日）" : ""} ${e.level === "future" ? "これからの日" : h(e.value, e.date)}`, j = Array.from({ length: t }, (e, t) => {
		let n = O.slice(t * 7, t * 7 + 7).find((e) => e.date.getDate() === 1 && e.level !== "blank");
		return n ? `${n.date.getMonth() + 1}月` : "";
	}), te = (e) => !!g && O[e] !== void 0 && O[e].value !== null, ne = (e) => e === void 0 ? -1 : O.findIndex((t) => t.key === e), M = [ne(_), ne(T)].find((e) => e >= 0 && te(e)) ?? -1;
	if (M < 0) {
		for (let e = O.length - 1; e >= 0; e--) if (te(e)) {
			M = e;
			break;
		}
	}
	let re = Ja(O.length, te, M < 0 ? null : M, (e, n, r) => {
		let i = n % 7, a = n - i;
		switch (e) {
			case "ArrowLeft": return r.step(-7);
			case "ArrowRight": return r.step(7);
			case "ArrowUp": return n - 1 >= a ? r.within(n - 1, a) : null;
			case "ArrowDown": return n + 1 <= a + 6 ? r.within(n + 1, a + 6) : null;
			case "Home": return r.ctrl ? r.within(0, n) : r.within(i, n, 7);
			case "End": return r.ctrl ? r.within(O.length - 1, n) : r.within(i + (t - 1) * 7, n, 7);
			default: return;
		}
	}, (e) => {
		let t = O[e];
		t && t.value !== null && v?.(t.key, t.value);
	}), N = O.filter((e) => e.value !== null).length, P = `${O[0].date.getFullYear()}年${O[0].date.getMonth() + 1}月${O[0].date.getDate()}日`, ie = `${w.getFullYear()}年${w.getMonth() + 1}月${w.getDate()}日`, ae = l === void 0 ? `${P}〜${ie}。記録のある日 ${N} 日。` : l, I = !!g;
	return /* @__PURE__ */ V("div", {
		className: Q("nf-activity-grid", b),
		"data-pickable": I || void 0,
		style: { "--nf-activity-grid-weeks": t },
		children: [/* @__PURE__ */ B("div", {
			ref: x,
			className: "nf-activity-grid__scroll",
			...S && !I ? {
				tabIndex: 0,
				role: "region",
				"aria-label": y ?? `${typeof s == "string" ? s : `${t}週間の記録`}（横にスクロール）`
			} : {},
			children: /* @__PURE__ */ V("table", {
				className: "nf-activity-grid__table",
				role: I ? "grid" : void 0,
				children: [
					/* @__PURE__ */ V("caption", {
						className: c ? "nf-visually-hidden" : "nf-activity-grid__caption",
						children: [s, ae !== !1 && /* @__PURE__ */ V("span", {
							className: "nf-visually-hidden",
							children: [" ", ae]
						})]
					}),
					d && /* @__PURE__ */ B("thead", {
						"aria-hidden": "true",
						children: /* @__PURE__ */ V("tr", { children: [/* @__PURE__ */ B("td", {
							className: "nf-activity-grid__corner",
							"data-shown": f || void 0
						}), j.map((e, n) => /* @__PURE__ */ B("td", {
							className: "nf-activity-grid__month",
							"data-end": n >= t - 2 || void 0,
							children: e && /* @__PURE__ */ B("span", { children: e })
						}, n))] })
					}),
					/* @__PURE__ */ B("tbody", { children: Array.from({ length: 7 }, (e, r) => /* @__PURE__ */ V("tr", { children: [/* @__PURE__ */ B("th", {
						scope: "row",
						className: f ? "nf-activity-grid__weekday" : "nf-visually-hidden",
						children: f ? /* @__PURE__ */ B("abbr", {
							title: `${fo[(r + n) % 7]}曜日`,
							children: fo[(r + n) % 7]
						}) : `${fo[(r + n) % 7]}曜日`
					}), Array.from({ length: t }, (e, t) => {
						let n = t * 7 + r, i = O[n];
						if (i.level === "blank") return /* @__PURE__ */ B("td", {}, i.key);
						let a = typeof i.level == "number" ? { "--nf-activity-grid-mix": k(i.level) } : void 0, o = A(i), s = i.key === T ? "date" : void 0;
						return te(n) ? /* @__PURE__ */ B("td", {
							"aria-current": s,
							"aria-selected": i.key === _,
							children: /* @__PURE__ */ B("button", {
								type: "button",
								className: "nf-activity-grid__cell nf-activity-grid__pick",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								"data-selected": i.key === _ || void 0,
								style: a,
								"aria-label": o,
								title: o,
								onClick: () => g?.(i.key, i.value ?? 0),
								...re.cellProps(n)
							})
						}, i.key) : /* @__PURE__ */ V("td", {
							"aria-current": s,
							children: [/* @__PURE__ */ B("span", {
								className: "nf-activity-grid__cell",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								style: a,
								title: o
							}), /* @__PURE__ */ B("span", {
								className: "nf-visually-hidden",
								children: o
							})]
						}, i.key);
					})] }, r)) })
				]
			})
		}), p && /* @__PURE__ */ V("div", {
			className: "nf-activity-grid__legend",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ B("span", { children: m?.less ?? "少ない" }),
				Array.from({ length: i + 1 }, (e, t) => /* @__PURE__ */ B("span", {
					className: "nf-activity-grid__cell",
					"data-level": t,
					style: { "--nf-activity-grid-mix": k(t) }
				}, t)),
				/* @__PURE__ */ B("span", { children: m?.more ?? "多い" }),
				/* @__PURE__ */ B("span", {
					className: "nf-activity-grid__cell nf-activity-grid__legend-none",
					"data-level": "none"
				}),
				/* @__PURE__ */ B("span", { children: m?.none ?? "記録なし" })
			]
		})]
	});
}
// src/components/Chart/BarChart.tsx
function vo({ data: e, label: t, showLabel: n, orientation: r = "vertical", max: i, format: a = (e) => e, height: o = "4rem", edgeLabels: s = !0, className: c }) {
	let l = i ?? Math.max(1, ...e.map((e) => Math.max(e.value, e.secondary ?? 0))), u = (e) => `${Math.max(0, Math.min(1, e / l)) * 100}%`, d = e.some((e) => e.secondary !== void 0);
	return /* @__PURE__ */ V("figure", {
		className: Q("nf-bar-chart", c),
		"data-orientation": r,
		children: [
			n && /* @__PURE__ */ B("figcaption", {
				className: "nf-chart__label",
				"aria-hidden": "true",
				children: t
			}),
			r === "vertical" ? /* @__PURE__ */ V("div", {
				"aria-hidden": "true",
				children: [/* @__PURE__ */ B("div", {
					className: "nf-bar-chart__columns",
					style: { height: o },
					children: e.map((e, t) => /* @__PURE__ */ V("span", {
						className: "nf-bar-chart__column",
						title: `${e.label}：${e.value}`,
						children: [e.secondary !== void 0 && /* @__PURE__ */ B("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { height: u(e.secondary) }
						}), /* @__PURE__ */ B("span", {
							className: "nf-bar-chart__bar",
							style: { height: u(e.value) }
						})]
					}, t))
				}), s && e.length > 1 && /* @__PURE__ */ V("div", {
					className: "nf-bar-chart__edges",
					children: [/* @__PURE__ */ B("span", { children: e[0].label }), /* @__PURE__ */ B("span", { children: e[e.length - 1].label })]
				})]
			}) : /* @__PURE__ */ B("ul", {
				className: "nf-bar-chart__rows",
				"aria-hidden": "true",
				children: e.map((e, t) => /* @__PURE__ */ V("li", { children: [
					/* @__PURE__ */ B("span", {
						className: "nf-bar-chart__row-label",
						title: e.label,
						children: e.label
					}),
					/* @__PURE__ */ V("span", {
						className: "nf-bar-chart__track",
						children: [e.secondary !== void 0 && /* @__PURE__ */ B("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { width: u(e.secondary) }
						}), /* @__PURE__ */ B("span", {
							className: "nf-bar-chart__bar",
							style: { width: u(e.value) }
						})]
					}),
					/* @__PURE__ */ B("span", {
						className: "nf-bar-chart__value",
						children: a(e.value)
					})
				] }, t))
			}),
			/* @__PURE__ */ V("table", {
				className: "nf-visually-hidden",
				children: [/* @__PURE__ */ B("caption", { children: t }), /* @__PURE__ */ B("tbody", { children: e.map((e, t) => /* @__PURE__ */ V("tr", { children: [
					/* @__PURE__ */ B("th", {
						scope: "row",
						children: e.label
					}),
					/* @__PURE__ */ B("td", { children: a(e.value) }),
					d && /* @__PURE__ */ B("td", { children: e.secondary === void 0 ? "" : a(e.secondary) })
				] }, t)) })]
			})
		]
	});
}
// src/components/Chart/Sparkline.tsx
function yo({ values: e, label: t, description: n, area: r, width: i = 96, height: a = 24, className: o }) {
	let s = e.length, c = Math.min(...e), l = Math.max(...e), u = l - c || 1, d = e.map((e, t) => [s < 2 ? i / 2 : 2 + t * (i - 4) / (s - 1), 2 + (1 - (e - c) / u) * (a - 4)]), f = d.map(([e, t]) => `${e.toFixed(1)},${t.toFixed(1)}`).join(" "), p = n ?? (s ? `最初 ${e[0]}、最後 ${e[s - 1]}、最小 ${c}、最大 ${l}` : "データなし"), m = d[s - 1];
	return /* @__PURE__ */ V("svg", {
		className: Q("nf-sparkline", o),
		viewBox: `0 0 ${i} ${a}`,
		width: i,
		height: a,
		role: "img",
		"aria-label": `${t}：${p}`,
		preserveAspectRatio: "none",
		children: [
			r && s > 1 && /* @__PURE__ */ B("polygon", {
				className: "nf-sparkline__area",
				points: `${d[0][0]},${a} ${f} ${m[0]},${a}`
			}),
			s > 1 && /* @__PURE__ */ B("polyline", {
				className: "nf-sparkline__line",
				points: f,
				vectorEffect: "non-scaling-stroke"
			}),
			m && /* @__PURE__ */ B("circle", {
				className: "nf-sparkline__dot",
				cx: m[0],
				cy: m[1],
				r: "2"
			})
		]
	});
}
// src/components/Stat/Stat.tsx
function bo({ children: e, className: t }) {
	return /* @__PURE__ */ B("dl", {
		className: Q("nf-stat-group", t),
		children: e
	});
}
function xo({ label: e, value: t, unit: n, note: r, meter: i, size: a = "m", className: o }) {
	return /* @__PURE__ */ V("div", {
		className: Q("nf-stat", o),
		"data-size": a,
		children: [
			/* @__PURE__ */ B("dt", {
				className: "nf-stat__label",
				children: e
			}),
			/* @__PURE__ */ V("dd", {
				className: "nf-stat__value",
				children: [t, n && /* @__PURE__ */ B("span", {
					className: "nf-stat__unit",
					children: n
				})]
			}),
			i !== void 0 && /* @__PURE__ */ B("dd", {
				className: "nf-stat__meter",
				"aria-hidden": "true",
				children: /* @__PURE__ */ B("span", { style: { width: `${Math.max(0, Math.min(1, i)) * 100}%` } })
			}),
			r && /* @__PURE__ */ B("dd", {
				className: "nf-stat__note",
				children: r
			})
		]
	});
}
// src/components/MetaLine/MetaLine.tsx
function So({ children: e, separator: t = "・", className: n }) {
	let r = M.toArray(e);
	return r.length ? /* @__PURE__ */ B("p", {
		className: Q("nf-meta-line", n),
		children: r.map((e, n) => /* @__PURE__ */ V(re, { children: [n > 0 && /* @__PURE__ */ B("span", {
			className: "nf-meta-line__sep",
			"aria-hidden": "true",
			children: t
		}), e] }, n))
	}) : null;
}
// src/components/Checklist/Checklist.tsx
function Co({ children: e, className: t }) {
	return /* @__PURE__ */ B("ul", {
		className: Q("nf-checklist", t),
		children: e
	});
}
function wo({ done: e, children: t, meta: n, doneLabel: r = "完了", todoLabel: i = "未完了", className: a }) {
	return /* @__PURE__ */ V("li", {
		className: Q("nf-checklist__item", a),
		"data-done": e || void 0,
		children: [
			/* @__PURE__ */ B("span", {
				className: "nf-checklist__mark",
				"aria-hidden": "true",
				children: e ? /* @__PURE__ */ B(Tt, { weight: "semibold" }) : /* @__PURE__ */ B("span", { className: "nf-checklist__dot" })
			}),
			/* @__PURE__ */ V("span", {
				className: "nf-visually-hidden",
				children: [e ? r : i, "："]
			}),
			/* @__PURE__ */ B("span", {
				className: "nf-checklist__text",
				children: t
			}),
			n && /* @__PURE__ */ B("span", {
				className: "nf-checklist__meta",
				children: n
			})
		]
	});
}
// src/components/Prose/Prose.tsx
function To({ children: e, textMediaGap: t, mediaGap: n, measure: r, axis: i, bleed: a, className: o }) {
	return /* @__PURE__ */ B("div", {
		className: Q("nf-prose", o),
		"data-text-media": t,
		"data-media-gap": n,
		"data-measure": r || void 0,
		"data-axis": i === "offset" ? i : void 0,
		"data-bleed": a,
		children: e
	});
}
// src/components/DepthSection/DepthSection.tsx
var Eo = 1e3, Do = (e) => Math.min(1, Math.max(0, e / Eo)), Oo = (e) => e < 250 ? "shallow" : e < 700 ? "mid" : "deep";
function ko({ id: e, depth: t, to: n, label: r, media: i, labelledBy: a, size: o = "screen", children: s, className: c }) {
	let l = `${e}-depth`, u = {
		"--_depth-from": Do(t),
		"--_depth-to": Do((t + (n ?? t)) / 2),
		"--_depth-next": Do(n ?? t)
	};
	return /* @__PURE__ */ V("section", {
		id: e,
		className: Q("nf-depth-section", c),
		"aria-labelledby": a ?? l,
		style: u,
		"data-zone": Oo(t),
		"data-has-media": i ? !0 : void 0,
		"data-size": o === "content" ? "content" : void 0,
		children: [
			i && /* @__PURE__ */ B("div", {
				className: "nf-depth-section__media",
				"aria-hidden": "true",
				children: i
			}),
			/* @__PURE__ */ B("div", {
				className: "nf-depth-section__head",
				children: /* @__PURE__ */ B("div", {
					className: "nf-container",
					children: /* @__PURE__ */ V("p", {
						id: l,
						className: "nf-depth-section__mark",
						children: [/* @__PURE__ */ B("span", {
							className: "nf-depth-section__label",
							children: r
						}), /* @__PURE__ */ V("span", {
							className: "nf-depth-section__depth",
							children: [t, "m"]
						})]
					})
				})
			}),
			/* @__PURE__ */ B("div", {
				className: "nf-depth-section__body",
				children: s
			})
		]
	});
}
// src/components/DepthGauge/DepthGauge.tsx
var Ao = `(min-width: ${_.pc})`, jo = .4, Mo = .5, No = .75;
function Po({ items: e, label: t = "深さ", floating: n = !0, className: r }) {
	let [i, a] = z({
		current: 0,
		depth: e[0]?.depth ?? 0,
		away: !0
	}), [o, s] = z(!1);
	F(() => {
		let e = window.matchMedia(Ao), t = () => s(e.matches);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let c = e.map((e) => `${e.id}:${e.depth}`).join(",");
	return F(() => {
		let t = 0, n = () => {
			t = 0;
			let n = window.innerHeight, r = e.map((e) => document.getElementById(e.id)?.getBoundingClientRect() ?? null), i = 0;
			r.forEach((e, t) => {
				e && e.top <= n * jo && (i = t);
			});
			let o = e[i]?.depth ?? 0, s = r[r.length - 1], c = window.scrollY < n * Mo || !!s && s.bottom < n * No;
			a((e) => e.current === i && e.depth === o && e.away === c ? e : {
				current: i,
				depth: o,
				away: c
			});
		}, r = () => {
			t ||= requestAnimationFrame(n);
		};
		return n(), window.addEventListener("scroll", r, { passive: !0 }), window.addEventListener("resize", r), () => {
			cancelAnimationFrame(t), window.removeEventListener("scroll", r), window.removeEventListener("resize", r);
		};
	}, [c]), /* @__PURE__ */ V("nav", {
		className: Q("nf-depth-gauge", r),
		"aria-label": t,
		"data-floating": n || void 0,
		"data-away": n && i.away || void 0,
		"data-nf-offgrid": n && o ? "" : void 0,
		children: [/* @__PURE__ */ V("p", {
			className: "nf-depth-gauge__now",
			"aria-hidden": "true",
			children: [i.depth, /* @__PURE__ */ B("span", { children: "m" })]
		}), /* @__PURE__ */ B("ol", {
			className: "nf-depth-gauge__list",
			children: e.map((e, t) => /* @__PURE__ */ B("li", {
				className: "nf-depth-gauge__item",
				children: /* @__PURE__ */ V("a", {
					className: "nf-depth-gauge__link",
					href: `#${e.id}`,
					"aria-current": t === i.current ? "location" : void 0,
					children: [/* @__PURE__ */ B("span", {
						className: "nf-depth-gauge__label",
						children: e.label
					}), /* @__PURE__ */ V("span", {
						className: "nf-depth-gauge__depth",
						children: [e.depth, "m"]
					})]
				})
			}, e.id))
		})]
	});
}
export { bn as ANCHOR_SCROLL_ATTRIBUTE, En as ANCHOR_SMOOTH_MAX_VIEWPORTS, Fr as Accordion, Ir as AccordionItem, _o as ActivityGrid, ar as Alert, Hi as AnchorNav, ma as AppHeader, ha as AppHeaderLink, va as AppShell, nn as ArrowDownIcon, rn as ArrowLeftIcon, an as ArrowRightIcon, tn as ArrowUpIcon, Ga as Badge, lr as Banner, vo as BarChart, Kt as BellIcon, hn as BubblesIcon, zn as Button, uo as Calendar, Gt as CalendarIcon, ua as Card, da as Carousel, Tt as CheckIcon, Hn as Checkbox, Co as Checklist, wo as ChecklistItem, kt as ChevronDownIcon, jt as ChevronLeftIcon, Mt as ChevronRightIcon, At as ChevronUpIcon, Yt as ClockIcon, Dt as CloseIcon, pn as CollapseIcon, Gr as ConfirmDialog, cn as CopyIcon, Ha as DashboardGrid, Za as DateGrid, Po as DepthGauge, ko as DepthSection, Ur as Dialog, Hr as DialogClose, Bt as DiceIcon, sn as DownloadIcon, ln as EditIcon, Pa as EmptyState, Z as ErrorIcon, sr as ErrorSummary, fn as ExpandIcon, Nt as ExternalIcon, Zt as EyeIcon, dn as FilterIcon, ki as Footer, Lt as GripIcon, pi as Header, Mi as Hero, Wt as HomeIcon, Ae as Icon, Vt as InfoIcon, oa as Kasumi, sa as KasumiLayer, xn as LANDING_ATTRIBUTE, Sn as LANDING_TARGETS, Bn as Link, Pt as LinkIcon, Xt as LockIcon, i as MOTION_ATTRIBUTE, e as MOTION_PAUSED, Pi as Media, Ot as MenuIcon, So as MetaLine, Et as MinusIcon, Da as ModeToggle, Qt as MonitorIcon, en as MoonIcon, Na as MotionPauseToggle, Aa as MotionPreference, d as NatureTheme, ya as NavRail, ri as Navigation, ei as NavigationPlacementContext, Ua as Pager, Ia as Panel, gn as PauseIcon, _n as PlayIcon, on as PlusIcon, To as Prose, u as RISE_ATTRIBUTE, o as RISE_TARGET_ATTRIBUTE, $n as Radio, Qn as RadioGroup, mn as RefreshIcon, Rt as ResetIcon, Ki as Reveal, In as STAGGER_MAX_STEPS, Ft as SearchIcon, Ii as Section, Fi as SectionHeading, er as Select, Jt as SettingsIcon, $r as Sheet, qr as SheetClose, zt as ShuffleIcon, It as SortIcon, yo as Sparkline, Li as Stack, xo as Stat, bo as StatGroup, ba as StatusBar, xa as StatusItem, Ht as SuccessIcon, $t as SunIcon, Gn as Switch, br as TOAST_ACTION_EXTRA, Jn as TOOLTIP_DELAY, qa as Table, Lr as Tabs, Br as TabsList, Vr as TabsPanel, zr as TabsRoot, Ka as Tag, Vn as TextField, Wn as Textarea, Mr as ToastProvider, ca as ToggleButton, la as ToggleButtonGroup, cr as ToneAction, Xn as Tooltip, Zn as TooltipGroup, un as TrashIcon, qt as UserIcon, ea as Utakata, Pn as VIEW_TRANSITION_ATTRIBUTE, Ut as WarningIcon, po as activityDateKey, go as activityLevel, ho as activityRange, tr as alertToneLabels, Dn as anchorScrollSmooth, On as anchorTarget, h as baseTheme, _ as breakpoints, to as calendarDateKey, C as colorPalettes, A as colorTones, kr as createToaster, E as defineTheme, Ce as hasFilled, vn as iconList, Te as iconSizes, we as iconStroke, Ee as iconWeights, s as isMotionPaused, jn as landOnAnchor, T as mistTheme, f as modeScript, v as modes, S as mossTheme, yn as motionAllowed, p as motionScript, D as oceanTheme, y as ref, O as resolveMode, l as riseOnView, t as setMotionPaused, Ln as staggerStyle, Mn as startAnchorLanding, Fn as startViewTransition, De as strokeWeight, a as subscribeMotionPaused, ee as tailwindTokens, k as themeDefinitions, w as themeModes, x as themeNames, b as themeScopeModes, m as themeScopeTokens, j as themeTokens, Ar as toast, Cr as toastDuration, xr as toastStays, hr as toastToneDuration, ne as tokenAliases, g as tokens, Nn as useAnchorLanding, zi as useAnchorSpy, ja as useMotionPaused, Ma as useMotionPreference, n as useNatureTheme, Gi as useReveal, Rn as useRiseOnView, r as useThemeComponents, c as useThemeVariant, jr as useToast, te as vars };
