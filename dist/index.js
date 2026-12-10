"use client";
import { a as e, c as t, l as n, n as r, o as i, r as a, s as o, t as s, u as c } from "./motionPause-D_l2ngfs.js";
import { r as l, t as u } from "./motionScript-O7olwZFi.js";
import { _ as d, a as f, c as p, d as m, f as h, g, h as _, i as v, l as y, m as b, n as x, o as S, p as C, r as w, s as T, t as ee, u as E, v as D, y as O } from "./registry-Bg29BEVD.js";
import { Children as k, Fragment as A, cloneElement as j, createContext as M, useCallback as te, useContext as N, useEffect as P, useId as F, useLayoutEffect as I, useMemo as ne, useRef as L, useState as R, useSyncExternalStore as re } from "react";
import { Fragment as z, jsx as B, jsxs as V } from "react/jsx-runtime";
import { Button as H } from "@base-ui/react/button";
import { useRender as ie } from "@base-ui/react/use-render";
import { mergeProps as ae } from "@base-ui/react/merge-props";
import { Field as U } from "@base-ui/react/field";
import { Input as oe } from "@base-ui/react/input";
import { Checkbox as se } from "@base-ui/react/checkbox";
import { Switch as ce } from "@base-ui/react/switch";
import { Tooltip as W } from "@base-ui/react/tooltip";
import { RadioGroup as le } from "@base-ui/react/radio-group";
import { Radio as ue } from "@base-ui/react/radio";
import { Select as G } from "@base-ui/react/select";
import { Toast as K } from "@base-ui/react/toast";
import { Accordion as de } from "@base-ui/react/accordion";
import { Tabs as fe } from "@base-ui/react/tabs";
import { Dialog as q } from "@base-ui/react/dialog";
import { AlertDialog as pe } from "@base-ui/react/alert-dialog";
import { Drawer as me } from "@base-ui/react/drawer";
import { NavigationMenu as he } from "@base-ui/react/navigation-menu";
import { Toggle as ge } from "@base-ui/react/toggle";
import { ToggleGroup as _e } from "@base-ui/react/toggle-group";
// src/icons/glyph.ts
var J = (e) => e, ve = (e) => e.parts.some((e) => e.fill === "filled"), Y = (e, t, n) => `M${e + n} ${t}a${n} ${n} 0 1 1-${2 * n} 0 ${n} ${n} 0 0 1 ${2 * n} 0Z`, ye = {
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
}, be = [
	16,
	20,
	24
], xe = ["regular", "semibold"], Se = (e, t, n) => e.dense && t === 16 ? "regular" : n, Ce = (e) => {
	let { regular: t, semibold: n } = ye[e];
	return `calc(${t}px + ${n - t}px * clamp(0, (var(--nf-icon-weight, 400) - 500) / 100, 1))`;
}, we = { transition: "fill-opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing), opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing)" };
function Te({ glyph: e, size: t = 16, weight: n, filled: r = !1, label: i, style: a, ...o }) {
	let s = Se(e, t, n ?? "regular"), c = n === void 0 && Se(e, t, "semibold") === "semibold", l = r && ve(e), u = e.parts.filter((e) => e.cut), d = "nf-icon-cut-" + F().replace(/[^\w-]/g, "");
	return /* @__PURE__ */ V("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: ye[t][s],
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
			strokeWidth: Ce(t),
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
			style: e.fill === "filled" || e.cut ? we : void 0
		}, t))]
	});
}
var X = (e) => {
	let t = (t) => /* @__PURE__ */ B(Te, {
		glyph: e,
		...t
	});
	return t.displayName = e.name.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase()) + "Icon", t.glyph = e, t;
}, Ee = J({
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
}), De = J({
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
}), Oe = J({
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
}), ke = J({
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
}), Ae = J({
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
}), je = J({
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
}), Me = J({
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
}), Ne = J({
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
}), Pe = J({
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
}), Fe = J({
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
}), Ie = J({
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
}), Le = J({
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
}), Re = J({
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
}), ze = J({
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
}), Be = J({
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
}), Ve = J({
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
}), He = J({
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
}), Ue = J({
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
}), We = J({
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
}), Ge = J({
	name: "minus",
	meaning: "一部だけ選択（Checkbox の indeterminate）",
	aliases: [
		"マイナス",
		"indeterminate",
		"dash"
	],
	keyline: "landscape",
	parts: [{ d: "M5 12h14" }]
}), Ke = J({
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
}), qe = J({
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
}), Je = J({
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
}), Ye = J({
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
}), Xe = (e, t) => {
	let n = (t - 90) * Math.PI / 180;
	return `${+(12 + e * Math.cos(n)).toFixed(2)} ${+(12 + e * Math.sin(n)).toFixed(2)}`;
}, Ze = J({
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
			return `${t ? "L" : "M"}${Xe(6.8, n - 15)}L${Xe(9, n - 9)}L${Xe(9, n + 9)}L${Xe(6.8, n + 15)}A6.8 6.8 0 0 1 ${Xe(6.8, n + 30)}`;
		}).join("") + "Z",
		fill: "filled"
	}, {
		d: Y(12, 12, 3),
		cut: !0
	}]
}), Qe = J({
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
}), $e = J({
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
}), et = J({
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
}), tt = J({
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
}), nt = J({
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
}), rt = J({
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
}), it = J({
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
}), at = J({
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
}), ot = J({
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
}), st = J({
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
}), ct = J({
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
}), lt = J({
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
}), ut = J({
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
}), dt = J({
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
}), ft = J({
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
}), pt = J({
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
}), mt = J({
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
}), ht = J({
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
}), gt = J({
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
}), _t = X(Oe), vt = X(Ge), yt = X(Pe), bt = X(We), xt = X(ke), St = X(Me), Ct = X(Ae), wt = X(je), Tt = X(Le), Et = X(He), Dt = X(Ye), Ot = X($e), kt = X(ze), At = X(Je), jt = X(Qe), Mt = X(Fe), Nt = X(Ve), Pt = X(et), Ft = X(rt), Z = X(Ie), It = X(Be), Lt = X(De), Rt = X(Ee), zt = X(nt), Bt = X(Ze), Vt = X(Ne), Ht = X(Ue), Ut = X(Re), Wt = X(Ke), Gt = X(tt), Kt = X(qe), qt = X(it), Jt = X(at), Yt = X(ot), Xt = X(st), Zt = X(ct), Qt = X(lt), $t = X(ut), en = X(dt), tn = X(ft), nn = X(pt), rn = X(mt), an = X(ht), on = X(gt), sn = [
	_t,
	vt,
	yt,
	bt,
	xt,
	St,
	Ct,
	wt,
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
	Z,
	It,
	Lt,
	Rt,
	zt,
	Bt,
	Vt,
	Ht,
	Ut,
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
	on
];
// src/motion/motionAllowed.ts
function cn() {
	return typeof window > "u" || a() ? !1 : !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
// src/motion/anchorLanding.ts
var ln = "data-nf-anchor-scroll", un = "data-nf-landing", dn = "h1, h2, h3, h4, h5, h6, [data-nf-landing-target]", fn = 120, pn = 1500, mn = /* @__PURE__ */ new WeakMap(), hn = 2;
function gn(e) {
	return typeof window > "u" || !cn() ? !1 : Math.abs(e - window.scrollY) <= window.innerHeight * 2;
}
function _n(e) {
	if (typeof document > "u") return null;
	let t = e.replace(/^#/, "");
	if (!t) return null;
	try {
		t = decodeURIComponent(t);
	} catch {}
	return document.getElementById(t);
}
var vn = "section, article, aside";
function yn(e, t) {
	if (!t || e.matches(t)) return e;
	if (!e.matches(vn)) return null;
	let n = e.getAttribute("aria-labelledby")?.trim().split(/\s+/)[0], r = n ? document.getElementById(n) : null;
	return r && e.contains(r) && r.matches(t) ? r : e.querySelector(t);
}
function bn(e, t = dn) {
	if (typeof window > "u" || !e) return;
	let n = typeof e == "string" ? _n(e) : e, r = n && yn(n, t);
	if (!r || !cn()) return;
	mn.get(r)?.();
	let i = 0, a = 0, o = () => {
		window.removeEventListener("scroll", c, !0), clearTimeout(i), clearTimeout(a), mn.delete(r);
	}, s = () => {
		o(), r.removeAttribute(un), r.offsetWidth, r.setAttribute(un, "");
		let e = (t) => {
			t.target === r && (r.removeAttribute(un), r.removeEventListener("animationend", e), r.removeEventListener("animationcancel", e));
		};
		r.addEventListener("animationend", e), r.addEventListener("animationcancel", e);
	}, c = () => {
		clearTimeout(i), i = window.setTimeout(s, fn);
	};
	window.addEventListener("scroll", c, {
		capture: !0,
		passive: !0
	}), i = window.setTimeout(s, fn), a = window.setTimeout(s, pn), mn.set(r, o);
}
function xn({ smooth: e = !0, highlight: t = !0, selector: n = dn } = {}) {
	if (typeof document > "u") return () => {};
	let r = document.documentElement;
	if (e && r.setAttribute(ln, ""), !e && !t) return () => {};
	let i = !0, a = (a) => {
		if (a.defaultPrevented || a.button !== 0 || a.metaKey || a.ctrlKey || a.shiftKey || a.altKey) return;
		let o = a.target?.closest?.("a[href]");
		if (!o || o.target && o.target !== "_self") return;
		let s = new URL(o.href, window.location.href), c = window.location;
		if (!s.hash || s.origin !== c.origin || s.pathname !== c.pathname || s.search !== c.search) return;
		let l = e && _n(s.hash);
		l && r.hasAttribute("data-nf-anchor-scroll") && !gn(l.getBoundingClientRect().top + window.scrollY) && (r.removeAttribute(ln), setTimeout(() => i && r.setAttribute("data-nf-anchor-scroll", ""), 0)), t && setTimeout(() => bn(s.hash, n), 0);
	}, o = () => bn(window.location.hash, n);
	return document.addEventListener("click", a), t && window.addEventListener("hashchange", o), () => {
		i = !1, document.removeEventListener("click", a), window.removeEventListener("hashchange", o), e && r.removeAttribute(ln);
	};
}
// src/motion/useAnchorLanding.ts
function Sn({ smooth: e = !0, highlight: t = !0, selector: n } = {}) {
	P(() => xn({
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
var Cn = "data-nf-view-transition";
async function wn(e) {
	let t = typeof document > "u" ? void 0 : document;
	if (!t?.startViewTransition || !cn()) {
		await e();
		return;
	}
	let n = t.documentElement, r = n.hasAttribute(Cn);
	n.setAttribute(Cn, "");
	try {
		await t.startViewTransition(e).finished;
	} catch {} finally {
		r || n.removeAttribute(Cn);
	}
}
// src/motion/stagger.ts
var Tn = 5;
function En(e) {
	return { "--nf-reveal-step": Math.max(0, Math.min(Math.floor(e) || 0, 5)) };
}
// src/components/_shared/cx.ts
var Q = (...e) => e.filter(Boolean).join(" ") || void 0;
// src/components/Button/Button.tsx
function Dn({ variant: e = "primary", size: t, className: n, ...r }) {
	let i = c("Button", t, "m");
	return /* @__PURE__ */ B(H, {
		...r,
		className: Q("nf-button", n),
		"data-variant": e,
		"data-size": i
	});
}
// src/components/Link/Link.tsx
function On({ render: e, external: t, className: n, children: r, ...i }) {
	return ie({
		defaultTagName: "a",
		render: e,
		props: ae({
			className: Q("nf-link", n),
			...t ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			children: /* @__PURE__ */ V(z, { children: [r, t && /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B(Tt, { className: "nf-link__external" }), /* @__PURE__ */ B("span", {
				className: "nf-visually-hidden",
				children: "（新しいタブで開く）"
			})] })] })
		}, i)
	});
}
// src/components/TextField/TextField.tsx
function kn({ label: e, description: t, error: n, className: r, required: i, disabled: a, ...o }) {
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
			/* @__PURE__ */ B(oe, {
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
			}) : /* @__PURE__ */ V(z, { children: [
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
function An(e) {
	let { children: t, description: n, error: r, className: i, fieldClassName: a, ...o } = e, s = n !== void 0 || "error" in e, c = /* @__PURE__ */ V("label", {
		className: Q("nf-checkbox", i),
		children: [/* @__PURE__ */ B(se.Root, {
			className: "nf-checkbox__box",
			...o,
			children: /* @__PURE__ */ V(se.Indicator, {
				className: "nf-checkbox__indicator",
				children: [/* @__PURE__ */ B(_t, {
					className: "nf-checkbox__check",
					weight: "semibold"
				}), /* @__PURE__ */ B(vt, {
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
var jn = typeof window > "u" ? () => {} : I;
function Mn({ label: e, description: t, error: n, className: r, required: i, disabled: a, rows: o = 3, autoResize: s, maxRows: c, showCount: l, maxLength: u, value: d, defaultValue: f, onChange: p, style: m, ...h }) {
	let g = L(null), [_, v] = R(() => (f ?? "").length), y = d === void 0 ? _ : d.length, b = te(() => {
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
	jn(b, [b, d]);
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
function Nn({ children: e, description: t, placement: n = "start", className: r, ...i }) {
	let a = F(), o = `${a}-label`, s = t ? `${a}-description` : void 0;
	return /* @__PURE__ */ V("label", {
		className: Q("nf-switch", r),
		"data-placement": n,
		children: [/* @__PURE__ */ B(ce.Root, {
			className: "nf-switch__track",
			"aria-labelledby": o,
			"aria-describedby": s,
			...i,
			children: /* @__PURE__ */ B(ce.Thumb, { className: "nf-switch__thumb" })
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
var Pn = typeof document > "u" ? () => {} : I;
function Fn(e) {
	let t = L(null), [n, r] = R({}), i = te(() => {
		let e = t.current;
		if (!e) return;
		let n = e.closest("[data-theme]")?.getAttribute("data-theme") ?? void 0, i = e.closest("[data-mode=\"light\"],[data-mode=\"dark\"]")?.getAttribute("data-mode") ?? void 0;
		r((e) => e.theme === n && e.mode === i ? e : {
			theme: n,
			mode: i
		});
	}, []);
	return Pn(i, [i, e]), {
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
var In = 500, Ln = M(!1);
function Rn({ content: e, children: t, side: n = "top", align: r = "center", sideOffset: i = 8, delay: a, closeDelay: o, open: s, defaultOpen: c, onOpenChange: l, disabled: u, className: d }) {
	let f = N(Ln), { anchor: p, read: m, portalProps: h } = Fn(s);
	return /* @__PURE__ */ V(W.Root, {
		open: s,
		defaultOpen: c,
		onOpenChange: (e) => {
			e && m(), l?.(e);
		},
		disabled: u,
		children: [
			/* @__PURE__ */ B(W.Trigger, {
				render: t,
				delay: a ?? (f ? void 0 : 500),
				closeDelay: o
			}),
			p,
			/* @__PURE__ */ B(W.Portal, {
				...h,
				children: /* @__PURE__ */ B(W.Positioner, {
					className: "nf-tooltip__positioner",
					side: n,
					align: r,
					sideOffset: i,
					collisionPadding: 8,
					children: /* @__PURE__ */ B(W.Popup, {
						className: Q("nf-tooltip", d),
						children: e
					})
				})
			})
		]
	});
}
function zn({ children: e, delay: t = 500, closeDelay: n, timeout: r }) {
	return /* @__PURE__ */ B(W.Provider, {
		delay: t,
		closeDelay: n,
		timeout: r,
		children: /* @__PURE__ */ B(Ln.Provider, {
			value: !0,
			children: e
		})
	});
}
// src/components/Radio/Radio.tsx
function Bn({ label: e, className: t, children: n, ...r }) {
	let i = F();
	return /* @__PURE__ */ V("div", {
		className: Q("nf-field", "nf-radio-group", t),
		children: [/* @__PURE__ */ B("div", {
			id: i,
			className: "nf-field__label",
			children: e
		}), /* @__PURE__ */ B(le, {
			"aria-labelledby": i,
			className: "nf-radio-group__items",
			...r,
			children: n
		})]
	});
}
function Vn({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ V("label", {
		className: Q("nf-radio", t),
		children: [/* @__PURE__ */ B(ue.Root, {
			className: "nf-radio__circle",
			...n,
			children: /* @__PURE__ */ B(ue.Indicator, { className: "nf-radio__dot" })
		}), e]
	});
}
// src/components/Select/Select.tsx
function Hn({ label: e, items: t, placeholder: n = "選択してください", description: r, id: i, error: a, onValueChange: o, className: s, ...c }) {
	let { anchor: l, read: u, portalProps: d } = Fn();
	return /* @__PURE__ */ B(U.Root, {
		className: Q("nf-field", "nf-select", s),
		invalid: a ? !0 : void 0,
		disabled: c.disabled,
		children: /* @__PURE__ */ V(G.Root, {
			items: t,
			onValueChange: (e) => o?.(e),
			onOpenChange: (e) => {
				e && u();
			},
			...c,
			children: [
				/* @__PURE__ */ V(G.Label, {
					className: "nf-field__label",
					children: [e, c.required && /* @__PURE__ */ B("span", {
						className: "nf-field__required",
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				/* @__PURE__ */ V(G.Trigger, {
					id: i,
					className: "nf-control nf-select__trigger",
					children: [/* @__PURE__ */ B(G.Value, {
						className: "nf-select__value",
						placeholder: n
					}), /* @__PURE__ */ B(G.Icon, {
						className: "nf-select__icon",
						children: /* @__PURE__ */ B(xt, {})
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
				/* @__PURE__ */ B(G.Portal, {
					...d,
					children: /* @__PURE__ */ B(G.Positioner, {
						className: "nf-select__positioner",
						sideOffset: 4,
						alignItemWithTrigger: !1,
						children: /* @__PURE__ */ B(G.Popup, {
							className: "nf-select__popup",
							children: /* @__PURE__ */ B(G.List, {
								className: "nf-select__list",
								children: t.map((e) => /* @__PURE__ */ V(G.Item, {
									value: e.value,
									disabled: e.disabled,
									className: "nf-select__item",
									children: [/* @__PURE__ */ B(G.ItemIndicator, {
										className: "nf-select__item-indicator",
										children: /* @__PURE__ */ B(_t, {})
									}), /* @__PURE__ */ B(G.ItemText, { children: e.label })]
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
var Un = {
	info: "お知らせ",
	success: "完了",
	warning: "注意",
	error: "エラー"
}, Wn = {
	info: Nt,
	success: Pt,
	warning: Ft,
	error: Z
};
function Gn({ tone: e, label: t, className: n }) {
	let r = Wn[e];
	return /* @__PURE__ */ B(r, {
		size: 20,
		filled: !0,
		className: n,
		label: t ?? Un[e]
	});
}
var Kn = (e) => e === "off" ? void 0 : e;
// src/components/Alert/Alert.tsx
function qn({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, id: o, className: s }) {
	return /* @__PURE__ */ V("div", {
		id: o,
		className: Q("nf-alert", s),
		"data-tone": e,
		role: Kn(i),
		children: [/* @__PURE__ */ B(Gn, {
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
function Jn(e) {
	let t = document.getElementById(e);
	if (!t) return !1;
	if (t.getAttribute("aria-hidden") === "true") {
		let e = t.parentElement?.querySelector("[role=\"checkbox\"], [role=\"switch\"], [role=\"radio\"]");
		e && (t = e);
	}
	return t.focus({ preventScroll: !0 }), (t.closest(".nf-field, .nf-checkbox") ?? t).scrollIntoView({ block: "center" }), !0;
}
function Yn({ title: e, errors: t, focusKey: n, autoFocus: r = !0, className: i }) {
	let a = L(null), o = F();
	if (P(() => {
		let e = a.current;
		r && t.length !== 0 && e && (e.focus({ preventScroll: !0 }), e.scrollIntoView({ block: "nearest" }));
	}, [
		r,
		n,
		t.length > 0
	]), t.length === 0) return null;
	let s = (e, t) => {
		Jn(t) && e.preventDefault();
	};
	return /* @__PURE__ */ V("div", {
		ref: a,
		className: Q("nf-alert", "nf-error-summary", i),
		"data-tone": "error",
		tabIndex: -1,
		role: "group",
		"aria-labelledby": o,
		children: [/* @__PURE__ */ B(Gn, {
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
					children: [Un.error, "："]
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
function Xn({ className: e, ...t }) {
	return /* @__PURE__ */ B(H, {
		...t,
		className: Q("nf-tone-action", e)
	});
}
// src/components/Banner/Banner.tsx
function Zn({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, closable: o = !0, closeLabel: s = "閉じる", open: c, defaultOpen: l = !0, onOpenChange: u, finalFocus: d, className: f }) {
	let p = L(null), [m, h] = R(l), [g, _] = R(!1), v = c ?? m, y = L(v), b = v && !y.current;
	return v ? /* @__PURE__ */ B("div", {
		ref: p,
		className: Q("nf-banner", f),
		"data-tone": e,
		"data-entering": b || void 0,
		"data-ending-style": g || void 0,
		role: Kn(i),
		children: /* @__PURE__ */ B("div", {
			className: "nf-banner__clip",
			children: /* @__PURE__ */ V("div", {
				className: "nf-banner__inner",
				children: [
					/* @__PURE__ */ B(Gn, {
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
						children: /* @__PURE__ */ B(yt, { size: 20 })
					})
				]
			})
		})
	}) : (y.current = !1, null);
}
// src/components/Toast/toastAvoid.ts
var Qn = "data-nf-toast-avoid", $n = (e) => parseFloat(e) || 0;
function er(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n) return {
		bottom: 0,
		right: 0
	};
	let r = t.documentElement.clientWidth, i = n.innerHeight, a = n.getComputedStyle(e), o = $n(a.getPropertyValue("--_edge")), s = $n(a.getPropertyValue("--nf-toast-width")), c = $n(a.getPropertyValue("--nf-toast-beside-min-width")), l = a.getPropertyValue("--_centred").trim() === "1", u = [...t.querySelectorAll(`[${Qn}]`)].filter((e) => !e.closest("[data-ending-style]")), d = 0;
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
var tr = `[${Qn}]`;
function nr(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n || typeof MutationObserver > "u") return () => {};
	let r = "", i = 0, a = ({ bottom: t, right: n }) => {
		let i = `${t}/${n}`;
		i !== r && (r = i, e.style.setProperty("--nf-toast-inset-bottom", `${t}px`), e.style.setProperty("--nf-toast-inset-right", `${n}px`), e.toggleAttribute("data-lifted", t > 0));
	}, o = () => {
		a(er(e)), i = n.requestAnimationFrame(o);
	}, s = () => {
		let e = t.querySelector(tr) !== null;
		e && !i && o(), !e && i && (n.cancelAnimationFrame(i), i = 0, a({
			bottom: 0,
			right: 0
		}));
	}, c = new MutationObserver(s);
	return c.observe(t.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: [Qn]
	}), s(), () => {
		c.disconnect(), n.cancelAnimationFrame(i), i = 0;
	};
}
// src/components/Toast/Toast.tsx
var rr = {
	success: 4e3,
	info: 5e3,
	warning: 7e3,
	error: 1e4
}, ir = 20, ar = 80, or = 15e3, sr = 40, cr = 6e3, lr = ({ tone: e = "info", live: t, action: n }) => t === "alert" || e === "error" && !!n, ur = (e) => e == null || e === !1 ? 0 : typeof e == "string" || typeof e == "number" ? String(e).length : sr;
function dr({ tone: e = "info", title: t, description: n, action: r, live: i }) {
	if (lr({
		tone: e,
		live: i,
		action: r
	})) return 0;
	let a = ur(t) + ur(n);
	return Math.min(or, rr[e] + Math.max(0, a - ir) * ar) + (r ? cr : 0);
}
function fr(e, t, n, r) {
	let i = t.tone ?? r?.data?.tone ?? "info", a = { type: i };
	"title" in t && (a.title = t.title), "description" in t && (a.description = t.description), "live" in t && (a.priority = t.live === "alert" ? "high" : "low"), "onClose" in t && (a.onClose = t.onClose);
	let { action: o } = t;
	"action" in t && (a.actionProps = o ? {
		children: o.label,
		onClick: () => {
			o.onClick(), o.close !== !1 && n(e);
		}
	} : void 0);
	let s = t.live ?? r?.data?.live ?? "status", c = "action" in t ? !!o : r?.data?.hasAction ?? !1, l = c ? {} : void 0, u = lr({
		tone: i,
		live: s,
		action: l
	});
	return u ? a.timeout = 0 : t.timeout === void 0 ? (!r || "title" in t || "description" in t || "tone" in t || "action" in t || "live" in t) && (a.timeout = dr({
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
var pr = 0, mr = /* @__PURE__ */ new Map();
function hr(e) {
	let t = (t) => e().close(t), n = (e, t) => {
		let n = {
			...mr.get(e),
			...t,
			id: e
		}, r = () => mr.delete(e);
		return mr.set(e, n), {
			...t,
			onRemove: r
		};
	}, r = ((r) => {
		pr += 1;
		let i = r.id ?? `nf-toast-${pr}`;
		mr.delete(i);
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
			...n(i, fr(i, a, t))
		}), i;
	});
	return r.close = t, r.update = (r, i) => e().update(r, n(r, fr(r, i, t, mr.get(r)))), r;
}
var gr = /* @__PURE__ */ new WeakMap();
function _r() {
	let e = K.createToastManager(), t = hr(() => e);
	return gr.set(t, e), t;
}
var vr = _r();
function yr() {
	let e = K.useToastManager(), t = ne(() => ({ current: e }), []);
	return t.current = e, ne(() => hr(() => t.current), [t]);
}
function br({ children: e, limit: t = 3, toaster: n = vr, label: r = "通知", closeLabel: i = "閉じる", className: a }) {
	return /* @__PURE__ */ V(K.Provider, {
		limit: t,
		toastManager: gr.get(n),
		children: [e, /* @__PURE__ */ B(xr, {
			label: r,
			closeLabel: i,
			className: a
		})]
	});
}
function xr({ label: e, closeLabel: t, className: n }) {
	let { toasts: r, close: i } = K.useToastManager(), { anchor: a, read: o, portalProps: s } = Fn(r.length > 0);
	P(o, [o, r.length]), P(() => {
		for (let e of r) e.limited && !e.data?.sticky && e.transitionStatus !== "ending" && i(e.id);
	}, [r, i]);
	let [c, l] = R(null), u = r.length > 0;
	return P(() => c && u ? nr(c) : void 0, [c, u]), /* @__PURE__ */ V(z, { children: [a, /* @__PURE__ */ B(K.Portal, {
		...s,
		children: /* @__PURE__ */ B(K.Viewport, {
			ref: l,
			className: Q("nf-toast-viewport", n),
			"aria-label": e,
			children: r.map((e) => /* @__PURE__ */ B(Sr, {
				toast: e,
				closeLabel: t
			}, e.id))
		})
	})] });
}
function Sr({ toast: e, closeLabel: t }) {
	let n = e.data?.tone ?? "info";
	return /* @__PURE__ */ B(K.Root, {
		toast: e,
		className: "nf-toast",
		"data-tone": n,
		swipeDirection: ["down", "right"],
		children: /* @__PURE__ */ V(K.Content, {
			className: "nf-toast__content",
			children: [
				/* @__PURE__ */ B(Gn, {
					tone: n,
					label: e.data?.toneLabel,
					className: "nf-toast__icon"
				}),
				/* @__PURE__ */ V("div", {
					className: "nf-toast__text",
					children: [
						e.title != null && /* @__PURE__ */ B(K.Title, { className: "nf-toast__title" }),
						e.description != null && /* @__PURE__ */ B(K.Description, { className: "nf-toast__description" }),
						e.actionProps && /* @__PURE__ */ B("div", {
							className: "nf-toast__actions",
							children: /* @__PURE__ */ B(K.Action, { className: "nf-tone-action nf-toast__action" })
						})
					]
				}),
				/* @__PURE__ */ B(K.Close, {
					className: "nf-toast__close",
					"aria-label": t,
					children: /* @__PURE__ */ B(yt, {})
				})
			]
		})
	});
}
// src/components/Accordion/Accordion.tsx
function Cr({ className: e, ...t }) {
	return /* @__PURE__ */ B(de.Root, {
		className: Q("nf-accordion", e),
		...t
	});
}
function wr({ title: e, children: t, className: n, headingLevel: r = 3, ...i }) {
	let a = `h${r}`;
	return /* @__PURE__ */ V(de.Item, {
		className: Q("nf-accordion__item", n),
		...i,
		children: [/* @__PURE__ */ B(de.Header, {
			className: "nf-accordion__header",
			render: /* @__PURE__ */ B(a, {}),
			children: /* @__PURE__ */ V(de.Trigger, {
				className: "nf-accordion__trigger",
				children: [/* @__PURE__ */ B("span", { children: e }), /* @__PURE__ */ B(xt, { className: "nf-accordion__icon" })]
			})
		}), /* @__PURE__ */ B(de.Panel, {
			className: "nf-accordion__panel",
			children: /* @__PURE__ */ B("div", {
				className: "nf-accordion__content",
				children: t
			})
		})]
	});
}
// src/components/Tabs/Tabs.tsx
function Tr({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, className: i, ...a }) {
	return /* @__PURE__ */ V(fe.Root, {
		className: Q("nf-tabs", i),
		value: t,
		defaultValue: n,
		onValueChange: (e) => r?.(e),
		children: [/* @__PURE__ */ V(fe.List, {
			className: "nf-tabs__list",
			"aria-label": a["aria-label"],
			children: [e.map((e) => /* @__PURE__ */ B(fe.Tab, {
				value: e.value,
				disabled: e.disabled,
				className: "nf-tabs__tab",
				children: e.label
			}, e.value)), /* @__PURE__ */ B(fe.Indicator, { className: "nf-tabs__indicator" })]
		}), e.map((e) => /* @__PURE__ */ B(fe.Panel, {
			value: e.value,
			className: "nf-tabs__panel",
			children: e.content
		}, e.value))]
	});
}
var Er = M(!1);
function Dr({ value: e, defaultValue: t, onValueChange: n, className: r, children: i }) {
	return /* @__PURE__ */ B(fe.Root, {
		className: Q("nf-tabs", r),
		value: e,
		defaultValue: t,
		onValueChange: (e) => n?.(e),
		children: /* @__PURE__ */ B(Er.Provider, {
			value: !0,
			children: i
		})
	});
}
function Or({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, controls: i, className: a, ...o }) {
	let s = N(Er), c = /* @__PURE__ */ V(fe.List, {
		className: Q("nf-tabs__list", a),
		...o,
		children: [e.map((e) => /* @__PURE__ */ B(fe.Tab, {
			value: e.value,
			disabled: e.disabled,
			className: "nf-tabs__tab",
			...!s && i ? { "aria-controls": i } : null,
			children: e.label
		}, e.value)), /* @__PURE__ */ B(fe.Indicator, { className: "nf-tabs__indicator" })]
	});
	return s ? c : /* @__PURE__ */ B(fe.Root, {
		className: "nf-tabs",
		"data-standalone": "",
		value: t,
		defaultValue: t === void 0 ? n : void 0,
		onValueChange: (e) => r?.(e),
		children: c
	});
}
function kr({ value: e, keepMounted: t, inset: n = !0, className: r, children: i }) {
	return /* @__PURE__ */ B(fe.Panel, {
		value: e,
		keepMounted: t,
		className: Q("nf-tabs__panel", r),
		"data-inset": n ? void 0 : "false",
		children: i
	});
}
// src/components/Dialog/Dialog.tsx
var Ar = q.Close;
function jr({ trigger: e, title: t, description: n, children: r, footer: i, size: a = "m", open: o, defaultOpen: s, onOpenChange: c, onOpenChangeComplete: l }) {
	let { anchor: u, read: d, portalProps: f } = Fn(o);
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
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ B(q.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ B("div", {
							className: "nf-dialog__body",
							children: r
						}),
						/* @__PURE__ */ B("div", {
							className: "nf-dialog__footer",
							[Qn]: "band",
							children: i ?? /* @__PURE__ */ B(q.Close, {
								render: /* @__PURE__ */ B(Dn, { variant: "secondary" }),
								children: "閉じる"
							})
						}),
						/* @__PURE__ */ B(q.Close, {
							className: "nf-dialog__close",
							"aria-label": "閉じる",
							children: /* @__PURE__ */ B(yt, {})
						})
					]
				})]
			})
		]
	});
}
// src/components/Dialog/ConfirmDialog.tsx
function Mr({ trigger: e, title: t, description: n, children: r, confirmLabel: i, cancelLabel: a = "キャンセル", onConfirm: o, tone: s = "destructive", size: c = "s", open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f }) {
	let p = L(null), { anchor: m, read: h, portalProps: g } = Fn(l);
	return /* @__PURE__ */ V(pe.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e && h(), d?.(e);
		},
		onOpenChangeComplete: f,
		children: [
			e && /* @__PURE__ */ B(pe.Trigger, { render: e }),
			m,
			/* @__PURE__ */ V(pe.Portal, {
				...g,
				children: [/* @__PURE__ */ B(pe.Backdrop, {
					className: "nf-dialog__backdrop",
					"data-size": c
				}), /* @__PURE__ */ V(pe.Popup, {
					className: "nf-dialog__popup nf-confirm-dialog",
					"data-size": c,
					"data-tone": s,
					initialFocus: p,
					children: [
						/* @__PURE__ */ B(pe.Title, {
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ B(pe.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ B("div", {
							className: "nf-dialog__body",
							children: r
						}),
						/* @__PURE__ */ V("div", {
							className: "nf-dialog__footer",
							[Qn]: "band",
							children: [/* @__PURE__ */ B(pe.Close, {
								ref: p,
								render: /* @__PURE__ */ B(Dn, { variant: "secondary" }),
								children: a
							}), /* @__PURE__ */ B(pe.Close, {
								render: /* @__PURE__ */ B(Dn, { className: "nf-confirm-dialog__confirm" }),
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
function Nr(e, t = (e) => e, n = []) {
	P(() => {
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
var Pr = me.Close, Fr = `(min-width: ${p.tablet})`, Ir = {
	half: .5,
	full: 1
}, Lr = [Ir.half, Ir.full], Rr = (e) => {
	let t = window.matchMedia(Fr);
	return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}, zr = () => re(Rr, () => window.matchMedia(Fr).matches, () => !1);
function Br({ trigger: e, title: t, description: n, children: r, footer: i, side: a = "auto", detent: o, defaultDetent: s = "half", onDetentChange: c, open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f, closeLabel: p = "閉じる", expandLabel: m = "全体に広げる", collapseLabel: h = "半分に戻す", className: g }) {
	let { anchor: _, read: v, portalProps: y } = Fn(l), b = zr(), x = a === "auto" ? b ? "right" : "bottom" : a, S = x === "bottom", [C, w] = R(s), T = o ?? C, ee = te((e) => {
		o === void 0 && w(e), c?.(e);
	}, [o, c]), [E, D] = R(!1), O = F(), [k, A] = R(null), [j, M] = R(!1), [N, I] = R(null);
	return Nr(N, void 0, [t]), P(() => {
		if (!k) return;
		let e = () => M(k.scrollHeight > k.clientHeight + 1);
		e();
		let t = new ResizeObserver(e);
		t.observe(k);
		for (let e of k.children) t.observe(e);
		return () => t.disconnect();
	}, [
		k,
		r,
		n
	]), /* @__PURE__ */ V(me.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e ? (v(), o === void 0 && w(s)) : D(!1), d?.(e);
		},
		onOpenChangeComplete: (e) => {
			D(e), f?.(e);
		},
		swipeDirection: S ? "down" : "right",
		snapPoints: S ? Lr : void 0,
		snapPoint: Ir[T],
		onSnapPointChange: (e) => {
			e === Ir.half ? ee("half") : e === Ir.full && ee("full");
		},
		children: [
			e && /* @__PURE__ */ B(me.Trigger, { render: e }),
			_,
			/* @__PURE__ */ V(me.Portal, {
				...y,
				children: [/* @__PURE__ */ B(me.Backdrop, { className: "nf-sheet__backdrop" }), /* @__PURE__ */ B(me.Viewport, {
					className: "nf-sheet__viewport",
					"data-side": x,
					children: /* @__PURE__ */ V(me.Popup, {
						className: g ? `nf-sheet ${g}` : "nf-sheet",
						"data-side": x,
						"data-detent": S ? T : void 0,
						"data-entered": E || void 0,
						[Qn]: S ? void 0 : "side",
						children: [
							S && /* @__PURE__ */ B("div", {
								className: "nf-sheet__grabber",
								"aria-hidden": "true",
								children: /* @__PURE__ */ B("span", { className: "nf-sheet__grabber-bar" })
							}),
							/* @__PURE__ */ V("div", {
								className: "nf-sheet__header",
								children: [/* @__PURE__ */ B(me.Title, {
									ref: I,
									id: O,
									className: "nf-sheet__title",
									children: t
								}), /* @__PURE__ */ V("div", {
									className: "nf-sheet__tools",
									children: [S && /* @__PURE__ */ B("button", {
										type: "button",
										className: "nf-sheet__tool",
										"aria-label": T === "half" ? m : h,
										onClick: () => ee(T === "half" ? "full" : "half"),
										children: B(T === "half" ? rn : an, {})
									}), /* @__PURE__ */ B(me.Close, {
										className: "nf-sheet__tool",
										"aria-label": p,
										children: /* @__PURE__ */ B(yt, {})
									})]
								})]
							}),
							/* @__PURE__ */ V(me.Content, {
								ref: A,
								className: "nf-sheet__content",
								tabIndex: j ? 0 : void 0,
								role: j ? "region" : void 0,
								"aria-labelledby": j ? O : void 0,
								children: [n && /* @__PURE__ */ B(me.Description, {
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
var Vr = M({ placement: "bar" });
function Hr({ items: e, className: t, "aria-label": n = "メイン" }) {
	let { placement: r, onNavigate: i } = N(Vr);
	return /* @__PURE__ */ B(he.Root, {
		className: Q("nf-navigation", t),
		"data-placement": r,
		orientation: r === "drawer" ? "vertical" : "horizontal",
		"aria-label": n,
		children: /* @__PURE__ */ B(he.List, {
			className: "nf-navigation__list",
			children: e.map((e) => /* @__PURE__ */ B(he.Item, {
				className: "nf-navigation__item",
				children: /* @__PURE__ */ B(he.Link, {
					className: "nf-navigation__link",
					href: e.href,
					render: e.render,
					active: e.current === !0,
					"aria-current": e.current === "location" ? "location" : e.current ? "page" : void 0,
					onClick: i,
					children: e.label
				})
			}, e.href))
		})
	});
}
// src/components/Header/Header.moss.tsx
function Ur({ material: e, logo: t, navigation: n, actions: r, skipTo: i, skipLabel: a = "本文へスキップ", className: o }) {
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
				n && /* @__PURE__ */ B(Vr.Provider, {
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
// src/components/Header/Header.ocean.tsx
var Wr = 4;
function Gr({ logo: e, navigation: t, menuButton: n = "label", menuButtonVariant: r = "outlined", drawerActions: i, skipTo: a, skipLabel: o = "本文へスキップ", menuLabel: s = "メニュー", closeLabel: c = "閉じる", className: l, menuClassName: u }) {
	let d = n === "icon", f = r === "outlined" ? void 0 : r, p = d && f ? 24 : 20, m = {
		"data-look": f,
		...d ? {
			"data-icon": "",
			"aria-label": s
		} : {}
	}, h = {
		"data-look": f,
		...d ? {
			"data-icon": "",
			"aria-label": c
		} : {}
	}, [g, _] = R(!1), { anchor: v, read: y, portalProps: b } = Fn(g), x = L(null), S = L(null), [C, w] = R(null);
	Nr(C, (e) => e.firstElementChild, [e]);
	let [T, ee] = R(null), E = () => {
		let e = S.current?.getBoundingClientRect(), t = !!e && e.width > 0 && e.top >= 0 && e.left >= 0 && e.bottom <= window.innerHeight && e.right <= document.documentElement.clientWidth;
		ee(t ? {
			top: e.top,
			left: e.left,
			width: e.width
		} : null);
	}, D = (e) => {
		e && (y(), window.scrollTo({
			top: window.scrollY,
			left: window.scrollX,
			behavior: "instant"
		}), E()), _(e);
	};
	P(() => {
		if (g) return window.addEventListener("resize", E), () => window.removeEventListener("resize", E);
	}, [g]);
	let [O, k] = R(!1), [A, j] = R(!1);
	P(() => {
		let e = window.scrollY, t = 0, n = () => {
			t = 0;
			let n = window.scrollY, r = x.current?.offsetHeight ?? 0;
			j(n > window.innerHeight - r), n <= r ? (k(!1), e = n) : Math.abs(n - e) < Wr || (k(n > e), e = n);
		}, r = () => {
			t ||= requestAnimationFrame(n);
		};
		return n(), window.addEventListener("scroll", r, { passive: !0 }), () => {
			cancelAnimationFrame(t), window.removeEventListener("scroll", r);
		};
	}, []);
	let M = {
		placement: "drawer",
		onNavigate: () => _(!1)
	};
	return /* @__PURE__ */ V("header", {
		ref: x,
		className: Q("nf-header", "nf-header-ocean", l),
		"data-menu": "always",
		"data-hidden": O && !g || void 0,
		"data-under": A || void 0,
		children: [a && /* @__PURE__ */ B("a", {
			className: "nf-header__skip",
			href: a,
			children: o
		}), /* @__PURE__ */ V("div", {
			className: "nf-container nf-header-ocean__inner",
			children: [/* @__PURE__ */ B("div", {
				ref: w,
				className: "nf-header__logo",
				children: e
			}), t && /* @__PURE__ */ V(q.Root, {
				open: g,
				onOpenChange: D,
				children: [
					/* @__PURE__ */ V(q.Trigger, {
						ref: S,
						className: "nf-header__menu-button",
						...m,
						children: [/* @__PURE__ */ B(bt, { size: p }), !d && /* @__PURE__ */ B("span", {
							className: "nf-header__menu-label",
							children: s
						})]
					}),
					v,
					/* @__PURE__ */ B(q.Portal, {
						...b,
						children: /* @__PURE__ */ V(q.Popup, {
							className: Q("nf-header__menu", u),
							"data-variant": "ocean",
							children: [/* @__PURE__ */ V("div", {
								className: "nf-container nf-header__menu-head",
								children: [/* @__PURE__ */ B(q.Title, {
									className: "nf-header__menu-title",
									children: s
								}), /* @__PURE__ */ V(q.Close, {
									className: "nf-header__menu-button",
									...h,
									"data-spot": T ? "" : void 0,
									style: T ? {
										"--_spot-top": `${T.top}px`,
										"--_spot-left": `${T.left}px`,
										"--_spot-width": `${T.width}px`
									} : void 0,
									children: [/* @__PURE__ */ B(yt, { size: p }), !d && /* @__PURE__ */ B("span", {
										className: "nf-header__menu-label",
										children: c
									})]
								})]
							}), /* @__PURE__ */ V("div", {
								className: "nf-container nf-header__menu-body",
								children: [/* @__PURE__ */ B(Vr.Provider, {
									value: M,
									children: t
								}), i && /* @__PURE__ */ B("div", {
									className: "nf-header__menu-actions",
									onClick: () => _(!1),
									children: i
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
function Kr(e, t) {
	let { menu: n, actions: r, drawerActions: i, navigation: a } = t;
	return e !== "mist" || !a ? {
		menu: n,
		actions: r,
		drawerActions: i
	} : {
		menu: "always",
		actions: void 0,
		drawerActions: r || i ? /* @__PURE__ */ V(z, { children: [r, i] }) : void 0
	};
}
var qr = 4;
function Jr(e, t) {
	P(() => {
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
			else if (Math.abs(e - r) > qr) n.toggleAttribute("data-away", e > r);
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
var Yr = `(min-width: ${p.pc})`, Xr = typeof document > "u" ? P : I;
function Zr(e) {
	let t = c("Header", e.variant, "standard");
	return B(t === "moss" ? Ur : t === "ocean" ? Gr : Qr, { ...e });
}
function Qr({ variant: e, material: t, logo: n, navigation: r, menu: i = "responsive", menuButton: a = "label", menuButtonVariant: o = "outlined", actions: s, drawerActions: l, skipTo: u, skipLabel: d = "本文へスキップ", menuLabel: f = "メニュー", closeLabel: p = "閉じる", className: m, menuClassName: h }) {
	let g = c("Header", e, "standard");
	({menu: i, actions: s, drawerActions: l} = Kr(g, {
		menu: i,
		actions: s,
		drawerActions: l,
		navigation: r
	}));
	let _ = i === "always", v = a === "icon", y = o === "outlined" ? void 0 : o, b = v && y ? 24 : 20, x = {
		"data-look": y,
		...v ? {
			"data-icon": "",
			"aria-label": f
		} : {}
	}, S = {
		"data-look": y,
		...v ? {
			"data-icon": "",
			"aria-label": p
		} : {}
	}, [C, w] = R(!1), { anchor: T, read: ee, portalProps: E } = Fn(C), D = L(null), [O, k] = R(null);
	Nr(O, (e) => e.firstElementChild, [n]);
	let [A, j] = R(null), M = () => {
		let e = D.current?.getBoundingClientRect(), t = !!e && e.width > 0 && e.top >= 0 && e.left >= 0 && e.bottom <= window.innerHeight && e.right <= document.documentElement.clientWidth;
		j(t ? {
			top: e.top,
			left: e.left
		} : null);
	}, te = (e) => {
		e && (ee(), _ && (window.scrollTo({
			top: window.scrollY,
			left: window.scrollX,
			behavior: "instant"
		}), M())), w(e);
	};
	P(() => {
		if (C && _) return window.addEventListener("resize", M), () => window.removeEventListener("resize", M);
	}, [C, _]);
	let N = L(null);
	Jr(N, g === "mist");
	let F = L(null), [I, ne] = R(!1), re = L(!1);
	re.current = I;
	let H = L(!1), ie = () => {
		if (!H.current) return !0;
		H.current = !1;
		let e = N.current?.querySelector(".nf-header__nav");
		return e?.querySelector("[aria-current]") ?? e?.querySelector("a[href], button") ?? !0;
	};
	Xr(() => {
		let e = N.current, t = F.current;
		if (_ || !r || !e || !t) return;
		let n = window.matchMedia(Yr), i = () => {
			if (!n.matches) return ne(!1);
			let e = t.getBoundingClientRect().width;
			t.setAttribute("data-measure", "");
			let r = t.getBoundingClientRect().width;
			t.removeAttribute("data-measure"), ne(r > e + .5);
		};
		i();
		let a = new ResizeObserver(i);
		return a.observe(e), n.addEventListener("change", i), document.fonts?.ready.then(i), () => {
			a.disconnect(), n.removeEventListener("change", i);
		};
	}, [
		_,
		r,
		n,
		s
	]), P(() => {
		if (!C || _) return;
		let e = window.matchMedia(Yr), t = () => {
			e.matches && !re.current && (H.current = !0, w(!1));
		};
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [
		C,
		_,
		I
	]);
	let ae = {
		placement: "drawer",
		onNavigate: () => w(!1)
	}, U = l && /* @__PURE__ */ B("div", {
		className: _ ? "nf-header__menu-actions" : "nf-header__drawer-actions",
		onClick: () => w(!1),
		children: l
	});
	return /* @__PURE__ */ V("header", {
		ref: N,
		className: Q("nf-header", m),
		"data-variant": g,
		"data-material": t || void 0,
		"data-menu": _ ? "always" : void 0,
		"data-folded": I || void 0,
		children: [u && /* @__PURE__ */ B("a", {
			className: "nf-header__skip",
			href: u,
			children: d
		}), /* @__PURE__ */ V("div", {
			ref: F,
			className: "nf-container nf-header__inner",
			children: [
				/* @__PURE__ */ B("div", {
					ref: k,
					className: "nf-header__logo",
					children: n
				}),
				r && !_ && /* @__PURE__ */ B(Vr.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ B("div", {
						className: "nf-header__nav",
						children: r
					})
				}),
				s && /* @__PURE__ */ B("div", {
					className: "nf-header__actions",
					children: s
				}),
				r && /* @__PURE__ */ V(q.Root, {
					open: C,
					onOpenChange: te,
					children: [
						/* @__PURE__ */ V(q.Trigger, {
							ref: D,
							className: "nf-header__menu-button",
							...x,
							children: [/* @__PURE__ */ B(bt, { size: b }), !v && /* @__PURE__ */ B("span", {
								className: "nf-header__menu-label",
								children: f
							})]
						}),
						T,
						/* @__PURE__ */ B(q.Portal, {
							...E,
							children: _ ? /* @__PURE__ */ V(q.Popup, {
								className: Q("nf-header__menu", h),
								"data-variant": g,
								children: [/* @__PURE__ */ V("div", {
									className: "nf-container nf-header__menu-head",
									children: [/* @__PURE__ */ B(q.Title, {
										className: "nf-header__menu-title",
										children: f
									}), /* @__PURE__ */ V(q.Close, {
										className: "nf-header__menu-button",
										...S,
										"data-spot": A ? "" : void 0,
										style: A ? {
											"--_spot-top": `${A.top}px`,
											"--_spot-left": `${A.left}px`
										} : void 0,
										children: [/* @__PURE__ */ B(yt, { size: b }), !v && /* @__PURE__ */ B("span", {
											className: "nf-header__menu-label",
											children: p
										})]
									})]
								}), /* @__PURE__ */ V("div", {
									className: "nf-container nf-header__menu-body",
									children: [/* @__PURE__ */ B(Vr.Provider, {
										value: ae,
										children: r
									}), U]
								})]
							}) : /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B(q.Backdrop, { className: "nf-header__backdrop" }), /* @__PURE__ */ V(q.Popup, {
								className: Q("nf-header__drawer", h),
								"data-variant": g,
								finalFocus: ie,
								children: [
									/* @__PURE__ */ V("div", {
										className: "nf-header__drawer-head",
										children: [/* @__PURE__ */ B(q.Title, {
											className: "nf-header__drawer-title",
											children: f
										}), /* @__PURE__ */ V(q.Close, {
											className: "nf-header__close",
											...S,
											children: [/* @__PURE__ */ B(yt, { size: b }), !v && /* @__PURE__ */ B("span", {
												className: "nf-header__menu-label",
												children: p
											})]
										})]
									}),
									/* @__PURE__ */ B(Vr.Provider, {
										value: ae,
										children: r
									}),
									U
								]
							})] })
						})
					]
				})
			]
		})]
	});
}
// src/components/Footer/Footer.moss.tsx
var $r = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return j(e, {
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
function ei({ logo: e, groups: t, navigationLabel: n = "フッター", copyright: r, className: i }) {
	let a = F();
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
							children: e.links.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B($r, { link: e }) }, e.href))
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
// src/components/Footer/Footer.ocean.tsx
var ti = typeof document > "u" ? P : I;
function ni({ link: e }) {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return j(e, {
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
function ri({ logo: e, groups: t, navigationLabel: n = "フッター", copyright: r, wordmark: i, ambient: a = "none", className: o }) {
	let s = L(null), [c, l] = R("");
	ti(() => {
		i === !0 && l(s.current?.textContent?.trim() ?? "");
	}, [i, e]);
	let u = i === !0 ? c : i === !1 ? null : i, d = (t ?? []).flatMap((e) => e.links).filter((e, t, n) => n.findIndex((t) => t.href === e.href) === t);
	return /* @__PURE__ */ V("footer", {
		className: Q("nf-footer", "nf-footer-ocean", o),
		"data-wordmark": u ? "" : void 0,
		children: [/* @__PURE__ */ V("div", {
			className: "nf-container nf-footer-ocean__inner",
			children: [
				e && /* @__PURE__ */ B("div", {
					ref: s,
					className: "nf-footer__logo",
					children: e
				}),
				d.length > 0 && /* @__PURE__ */ B("nav", {
					className: "nf-footer-ocean__nav",
					"aria-label": n,
					children: /* @__PURE__ */ B("ul", {
						className: "nf-footer-ocean__links",
						children: d.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(ni, { link: e }) }, e.href))
					})
				}),
				(r || a === "bubbles") && /* @__PURE__ */ V("div", {
					className: "nf-footer-ocean__base",
					children: [r && /* @__PURE__ */ B("p", {
						className: "nf-footer-ocean__copyright",
						children: r
					}), a === "bubbles" && /* @__PURE__ */ V("span", {
						className: "nf-footer__bubbles",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ B("span", {}),
							/* @__PURE__ */ B("span", {}),
							/* @__PURE__ */ B("span", {})
						]
					})]
				})
			]
		}), u && /* @__PURE__ */ B("span", {
			className: "nf-footer__wordmark",
			"aria-hidden": "true",
			children: u
		})]
	});
}
var ii = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return j(e, {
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
function ai({ logo: e, groups: t, navigationLabel: n, copyright: r, className: i }) {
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
						children: a.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(ii, { link: e }) }, e.href))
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
var oi = typeof document > "u" ? P : I, si = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return j(e, {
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
function ci(e) {
	let t = c("Footer", e.variant, "standard");
	return B(t === "moss" ? ei : t === "ocean" ? ri : li, { ...e });
}
function li({ variant: e, logo: t, description: n, groups: r, navigationLabel: i = "フッター", copyright: a, compactLayout: o = "columns", density: s = "default", wordmark: l, ambient: u = "none", className: d }) {
	let f = c("Footer", e, "standard"), p = L(null), [m, h] = R("");
	oi(() => {
		l === !0 && h(p.current?.textContent?.trim() ?? "");
	}, [l, t]);
	let g = l === !0 ? m : l === !1 ? null : l;
	return f === "mist" ? /* @__PURE__ */ B(ai, {
		logo: t,
		groups: r,
		navigationLabel: i,
		copyright: a,
		className: d
	}) : /* @__PURE__ */ V("footer", {
		className: Q("nf-footer", d),
		"data-variant": f,
		"data-compact": o === "stack" ? "stack" : void 0,
		"data-density": s === "airy" ? "airy" : void 0,
		"data-wordmark": g ? "" : void 0,
		children: [
			/* @__PURE__ */ V("div", {
				className: "nf-container nf-footer__inner",
				children: [
					(t || n) && /* @__PURE__ */ V("div", {
						className: "nf-footer__brand",
						children: [t && /* @__PURE__ */ B("div", {
							ref: p,
							className: "nf-footer__logo",
							children: t
						}), n && /* @__PURE__ */ B("p", {
							className: "nf-footer__description",
							children: n
						})]
					}),
					r && r.length > 0 && /* @__PURE__ */ B("nav", {
						className: "nf-footer__nav",
						"aria-label": i,
						children: r.map((e, t) => /* @__PURE__ */ V("div", {
							className: "nf-footer__group",
							children: [/* @__PURE__ */ B("p", {
								className: "nf-footer__group-title",
								children: e.title
							}), /* @__PURE__ */ B("ul", {
								className: "nf-footer__links",
								children: e.links.map((e) => /* @__PURE__ */ B("li", { children: /* @__PURE__ */ B(si, { link: e }) }, e.href))
							})]
						}, t))
					}),
					a && /* @__PURE__ */ B("p", {
						className: "nf-footer__copyright",
						children: a
					})
				]
			}),
			g && /* @__PURE__ */ B("span", {
				className: "nf-footer__wordmark",
				"aria-hidden": "true",
				children: g
			}),
			u === "bubbles" && /* @__PURE__ */ V("span", {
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
function ui({ title: e, lead: t, actions: n, eyebrow: r, background: i, effect: a, headingLevel: o = 1, id: s, diveHref: c, diveLabel: l = "潜る", className: u }) {
	let d = o === 1 ? "h1" : "h2", f = L(null), p = L(null);
	return I(() => {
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
					children: [/* @__PURE__ */ B(Jt, { size: 20 }), /* @__PURE__ */ B("span", { children: l })]
				})
			})
		]
	});
}
// src/components/Hero/Hero.tsx
function di(e) {
	return c("Hero", e.variant, "standard") === "ocean" ? /* @__PURE__ */ B(ui, { ...e }) : /* @__PURE__ */ B(fi, { ...e });
}
function fi({ variant: e, title: t, lead: n, actions: r, eyebrow: i, background: a, effect: o, media: s, headingLevel: l = 1, id: u, className: d }) {
	let f = c("Hero", e, "standard"), p = l === 1 ? "h1" : "h2", m = L(null), h = L(null);
	return I(() => {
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
function pi({ src: e, alt: t = "", children: n, placeholder: r, ratio: i, fit: a = "cover", position: o, caption: s, captionPlacement: c = "below", captionPosition: l = "bottom-end", fill: u, label: d, decorative: f, rounded: p, bleed: m, loading: h = "lazy", className: g, style: _ }) {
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
function mi({ title: e, eyebrow: t, lead: n, actions: r, level: i = 2, id: a, className: o }) {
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
function hi({ id: e, number: t, spacing: n = "xl", gap: r, axis: i, rule: a = !0, children: o, className: s, ...c }) {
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
			/* @__PURE__ */ B(mi, {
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
function gi({ gap: e = "group", axis: t, as: n = "div", children: r, className: i }) {
	return /* @__PURE__ */ B(n, {
		className: Q("nf-stack", i),
		"data-gap": e,
		"data-axis": t === "offset" ? t : void 0,
		role: n === "ul" || n === "ol" ? "list" : void 0,
		children: r
	});
}
// src/components/AnchorNav/useAnchorSpy.ts
var _i = 120;
function vi(e, { line: t = .25, before: n = "none", lastAtEnd: r = !0 } = {}) {
	let [i, a] = R(), o = e.join("\n");
	return P(() => {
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
			clearTimeout(c), c = window.setTimeout(i, _i);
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
var yi = 1500, bi = (e) => e.matches("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ? e : e.querySelector("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ?? e;
function xi({ items: e, label: t = "このページの目次", title: n, orientation: r = "auto", sticky: i = !0, line: a, onCurrentChange: o, className: s }) {
	let c = L(null), l = L(null), u = vi(e.map((e) => e.id), { line: a }), [d, f] = R(), p = d ?? u, m = L(o);
	m.current = o, P(() => m.current?.(p), [p]), P(() => {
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
	}, [e]), P(() => {
		let e = l.current;
		if (!e || !p || e.scrollWidth <= e.clientWidth) return;
		let t = e.querySelector("[aria-current]");
		if (!t) return;
		let n = t.offsetLeft - e.offsetLeft, r = n + t.offsetWidth, i = parseFloat(getComputedStyle(e).scrollPaddingLeft) || 0;
		n >= e.scrollLeft + i && r <= e.scrollLeft + e.clientWidth - i || e.scrollTo({
			left: n - (e.clientWidth - t.offsetWidth) / 2,
			behavior: cn() ? "smooth" : "auto"
		});
	}, [p]);
	let h = (e, t) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let n = document.getElementById(t), r = c.current, i = l.current;
		if (!n || !r || !i) return;
		e.preventDefault();
		let a = getComputedStyle(r), o = getComputedStyle(i).display === "flex", s = a.position === "sticky" ? (parseFloat(a.top) || 0) + (o ? r.offsetHeight : 0) : 0, u = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, d = parseFloat(getComputedStyle(n).scrollMarginTop) || 0, p = n.getBoundingClientRect().top + window.scrollY - Math.max(s, u) - d, m = gn(p);
		window.scrollTo({
			top: p,
			behavior: m ? "smooth" : "instant"
		}), history.replaceState(history.state, "", `#${encodeURIComponent(t)}`);
		let h = bi(n);
		if (h.hasAttribute("tabindex") || h.setAttribute("tabindex", "-1"), h.focus({ preventScroll: !0 }), bn(h), m) {
			f(t);
			let e = 0, n = () => {
				clearTimeout(e), window.removeEventListener("scrollend", n), f(void 0);
			};
			window.addEventListener("scrollend", n, { once: !0 }), e = window.setTimeout(n, yi);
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
var Si = typeof document > "u" ? P : I;
function Ci(e) {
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
function wi() {
	let e = L(null);
	return Si(() => {
		let t = e.current;
		if (t) {
			if (typeof IntersectionObserver < "u") return Ci(t);
			[t, ...t.querySelectorAll(".nf-reveal")].forEach((e) => e.dataset.shown = "");
		}
	}, []), e;
}
function Ti({ as: e, className: t, stagger: n, style: r, ...i }) {
	let a = wi();
	return /* @__PURE__ */ B(e ?? "div", {
		ref: a,
		className: Q("nf-reveal", t),
		style: n === void 0 ? r : {
			...En(n),
			...r
		},
		...i
	});
}
// src/components/Utakata/Utakata.tsx
function Ei(e) {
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
var Di = .4, Oi = (e) => Math.min(1, Math.max(0, e)), ki = (e, t, n) => {
	let r = Oi((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function Ai({ text: e, as: t, blur: n, drift: r, appear: o = [.05, .35], vanish: s = [.68, .95], stagger: c = .08, className: l, style: u }) {
	let d = t ?? "p", f = L(null), p = "nf-utakata-" + F().replace(/[^\w-]/g, ""), { words: m, spaced: h } = Ei(e), [g, _] = o, [v, y] = s || [2, 3];
	return P(() => {
		let e = f.current;
		if (!e) return;
		let t = [...e.querySelectorAll(".nf-utakata__word")], o = window.matchMedia("(prefers-reduced-motion: reduce)"), s = 0, l = () => {
			e.style.filter = "";
			for (let e of t) e.style.filter = "", e.style.opacity = "", e.style.transform = "";
		}, u = () => {
			if (s = 0, o.matches || a() || e.closest("[data-motion=\"paused\"]")) return l();
			let i = e.getBoundingClientRect(), u = window.innerHeight, d = e.clientWidth || 1, f = getComputedStyle(e), m = parseFloat(f.fontSize), h = (e, t) => parseFloat(f.getPropertyValue(e)) || t, b = m * (n ?? h("--nf-utakata-blur", .18)), x = m * (r ?? h("--nf-utakata-drift", .25)), S = 0;
			for (let e of t) {
				let t = i.top + e.offsetTop + e.offsetHeight / 2, n = (e.offsetLeft + e.offsetWidth / 2) / d, r = (u - t) / u + (.5 - n) * c, a = ki(g, _, r), o = ki(v, y, r), s = a * (1 - o), l = (1 - s) * b;
				S = Math.max(S, l);
				let f = (1 - a) * x - o * x;
				e.style.filter = l > Di ? `blur(${l.toFixed(2)}px)` : "", e.style.opacity = String(ki(0, .55, s)), e.style.transform = `translateY(${f.toFixed(2)}px)`;
			}
			e.style.filter = S > Di ? `url(#${p})` : "";
		}, d = () => {
			s ||= requestAnimationFrame(u);
		};
		u(), window.addEventListener("scroll", d, { passive: !0 }), window.addEventListener("resize", d), o.addEventListener("change", d);
		let m = i(d);
		return () => {
			cancelAnimationFrame(s), window.removeEventListener("scroll", d), window.removeEventListener("resize", d), o.removeEventListener("change", d), m(), l();
		};
	}, [
		e,
		n,
		r,
		g,
		_,
		v,
		y,
		c,
		p
	]), /* @__PURE__ */ V(d, {
		ref: f,
		className: Q("nf-utakata", l),
		style: u,
		children: [
			/* @__PURE__ */ B("span", {
				className: "nf-utakata__text",
				children: e
			}),
			/* @__PURE__ */ B("span", {
				className: "nf-utakata__words",
				"data-split": h ? "space" : "word",
				"aria-hidden": "true",
				children: m.map((e, t) => /* @__PURE__ */ B("span", {
					className: "nf-utakata__word",
					children: e
				}, t))
			}),
			/* @__PURE__ */ B("svg", {
				className: "nf-utakata__defs",
				width: "0",
				height: "0",
				"aria-hidden": "true",
				focusable: "false",
				children: /* @__PURE__ */ B("filter", {
					id: p,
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
var ji = typeof document > "u" ? P : I, Mi = 2 / 3, Ni = 150;
function Pi(e) {
	let t = e.trim();
	return t.endsWith("ms") ? parseFloat(t) : t.endsWith("s") ? parseFloat(t) * 1e3 : NaN;
}
var Fi = "[data-kasumi-plain]";
function Ii({ className: e, children: t, ...n }) {
	let r = L(null);
	return ji(() => {
		let e = r.current;
		if (!e) return;
		let t = [...e.querySelectorAll(".nf-kasumi__layer")], n = (e) => e.querySelector(":scope > .nf-kasumi__column") ?? e, i = (e) => [...n(e).children].filter((e) => e instanceof HTMLElement && !e.matches(Fi)), a = /* @__PURE__ */ new Set();
		t.forEach((e) => e.dataset.clear === void 0 && i(e).forEach((e) => e.dataset.clear === void 0 && a.add(e)));
		let o = (e) => {
			e.dataset.clear = "", e.style.removeProperty("--_mist"), a.delete(e);
		}, s = (e) => {
			e.dataset.clear === void 0 && (e.dataset.clear = "", i(e).forEach(o));
		}, c = () => t.forEach((e) => {
			let t = n(e).getBoundingClientRect();
			t.top < window.innerHeight && t.bottom > 0 && s(e);
		}), l = () => {
			let e = window.innerHeight, t = e * Mi;
			a.forEach((n) => {
				let r = n.getBoundingClientRect().top;
				r <= t ? o(n) : n.style.setProperty("--_mist", r >= e ? "1" : ((r - t) / (e - t)).toFixed(3));
			});
		}, u = 0, d = 0, f = () => {
			u = 0, l(), window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && c();
		}, p = Pi(getComputedStyle(e).getPropertyValue("--nf-motion-settle-duration")), m = p > 0 ? p * 4 : Ni, h = !1, g = () => {
			h = !1, c();
		}, _ = () => {
			u ||= requestAnimationFrame(f), clearTimeout(d), d = window.setTimeout(g, h ? Ni : m);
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
	}, [k.count(t)]), /* @__PURE__ */ B("div", {
		ref: r,
		className: Q("nf-kasumi", e),
		...n,
		children: t
	});
}
function Li({ as: e, ground: t, width: n = "text", size: r = "screen", className: i, children: a, ...o }) {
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
function Ri({ size: e, className: t, ...n }) {
	let r = c("Button", e, "m");
	return /* @__PURE__ */ B(ge, {
		...n,
		className: Q("nf-button nf-toggle-button", t),
		"data-variant": "secondary",
		"data-size": r
	});
}
function zi({ className: e, ...t }) {
	return /* @__PURE__ */ B(_e, {
		...t,
		className: Q("nf-toggle-button-group", e)
	});
}
// src/components/Card/Card.tsx
function Bi({ variant: e, title: t, href: n, linkRender: r, media: i, meta: a, children: o, headingLevel: s = 3, className: l }) {
	let u = c("Card", e, "standard"), d = `h${s}`, f = !!(n || r), p = f ? r ? j(r, {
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
function Vi({ variant: e, label: t, children: n, index: r, defaultIndex: i = 0, onIndexChange: a, prevLabel: o = "前のスライド", nextLabel: s = "次のスライド", className: l }) {
	let u = c("Carousel", e, "standard"), d = k.toArray(n), f = d.length, [p, m] = R(i), h = Math.min(Math.max(r ?? p, 0), Math.max(f - 1, 0)), g = F(), _ = L(null), [v, y] = R(h);
	P(() => {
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
					children: /* @__PURE__ */ B(Ct, { size: 20 })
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
					children: /* @__PURE__ */ B(wt, { size: 20 })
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
var Hi = [], Ui = "--nf-app-header-height";
function Wi({ title: e, subtitle: t, headingLevel: n = 1, nav: r, navLabel: i = "メイン", tools: a, sticky: o, material: s, className: c }) {
	let l = `h${n}`, u = L(null);
	return P(() => {
		let e = u.current;
		if (!o || !e) return;
		let t = document.documentElement, n = {
			el: e,
			write: () => t.style.setProperty(Ui, `${e.offsetHeight}px`)
		};
		Hi.push(n);
		let r = () => Hi[0] === n && n.write();
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => {
			i.disconnect();
			let e = Hi[0] === n;
			Hi.splice(Hi.indexOf(n), 1), e && (Hi.length ? Hi[0].write() : t.style.removeProperty(Ui));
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
function Gi({ href: e, render: t, current: n, children: r }) {
	let i = {
		className: "nf-app-header__link",
		"aria-current": n === !0 ? "page" : n || void 0,
		children: r
	};
	return t ? j(t, i) : /* @__PURE__ */ B("a", {
		href: e,
		...i
	});
}
// src/components/AppShell/AppShell.tsx
var Ki = `(min-width: ${p.tablet})`, qi = "--nf-app-shell-bottom";
function Ji({ nav: e, header: t, status: n, children: r, mainId: i, skipTo: a, skipLabel: o = "本文へスキップ", mainAs: s = "main", height: c = "viewport", className: l }) {
	let u = a ?? (i ? `#${i}` : void 0), d = L(null), f = L(null), p = s;
	return P(() => {
		if (c !== "viewport") return;
		let e = document.documentElement, t = window.matchMedia(Ki), n = () => {
			let n = (t.matches ? f.current : d.current)?.firstElementChild;
			e.style.setProperty(qi, `${n?.offsetHeight ?? 0}px`);
		};
		n();
		let r = new ResizeObserver(n);
		for (let e of [d.current?.firstElementChild, f.current?.firstElementChild]) e && r.observe(e);
		return t.addEventListener("change", n), () => {
			r.disconnect(), t.removeEventListener("change", n), e.style.removeProperty(qi);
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
function Yi({ items: e, className: t, "aria-label": n = "メイン" }) {
	return /* @__PURE__ */ B("nav", {
		className: Q("nf-nav-rail", t),
		"aria-label": n,
		children: /* @__PURE__ */ B("ul", {
			className: "nf-nav-rail__list",
			children: e.map((e) => {
				let t = {
					className: "nf-nav-rail__link",
					"aria-current": e.current === !0 ? "page" : e.current || void 0,
					children: /* @__PURE__ */ V(z, { children: [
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
					children: e.render ? j(e.render, t) : /* @__PURE__ */ B("a", {
						href: e.href,
						...t
					})
				}, e.href);
			})
		})
	});
}
// src/components/StatusBar/StatusBar.tsx
function Xi({ children: e, label: t = "状態", live: n, end: r, className: i }) {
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
function Zi({ label: e, children: t, tone: n, className: r }) {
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
var Qi = /* @__PURE__ */ new Map(), $i = /* @__PURE__ */ new Set(), ea = {
	get(e) {
		try {
			return localStorage.getItem(e);
		} catch {
			return Qi.get(e) ?? null;
		}
	},
	set(e, t) {
		try {
			t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
		} catch {
			Qi.set(e, t);
		}
		$i.forEach((e) => e());
	},
	subscribe(e) {
		return $i.add(e), window.addEventListener("storage", e), () => {
			$i.delete(e), window.removeEventListener("storage", e);
		};
	}
}, ta = (e) => e === "light" || e === "dark", na = () => {
	let e = document.documentElement.getAttribute("data-mode");
	return ta(e) ? e : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
function ra({ storageKey: e = "nf-mode", legacyStorageKey: t, darkLabel: n = "ダーク", lightLabel: r = "ライト", onModeChange: i, variant: a = "secondary", className: o, ...s }) {
	P(() => {
		if (!t || t === e) return;
		let n = ea.get(t);
		ta(n) && !ta(ea.get(e)) && ea.set(e, n), n !== null && ea.set(t, null);
	}, [e, t]);
	let c = () => {
		let t = na() === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-mode", t), ea.set(e, t), i?.(t);
	};
	return /* @__PURE__ */ V(Dn, {
		...s,
		variant: a,
		className: Q("nf-mode-toggle", o),
		onClick: c,
		children: [/* @__PURE__ */ V("span", {
			className: "nf-mode-toggle__to-dark",
			children: [/* @__PURE__ */ B(Kt, {}), /* @__PURE__ */ B("span", {
				className: "nf-tool-label",
				children: n
			})]
		}), /* @__PURE__ */ V("span", {
			className: "nf-mode-toggle__to-light",
			children: [/* @__PURE__ */ B(Gt, {}), /* @__PURE__ */ B("span", {
				className: "nf-tool-label",
				children: r
			})]
		})]
	});
}
// src/components/MotionPreference/MotionPreference.tsx
var ia = "nf-motion", aa = M(ia);
function oa({ storageKey: t = ia, children: n }) {
	return P(() => {
		let n = () => {
			let n = null;
			try {
				n = localStorage.getItem(t);
			} catch {
				return;
			}
			e(n === r, null);
		};
		n();
		let i = (e) => e.key === t && n();
		return window.addEventListener("storage", i), () => window.removeEventListener("storage", i);
	}, [t]), /* @__PURE__ */ B(aa.Provider, {
		value: t,
		children: n
	});
}
function sa() {
	return re(i, a, () => !1);
}
function ca(t) {
	let n = N(aa), r = t ?? n;
	return {
		paused: sa(),
		setPaused: (t) => e(t, r),
		toggle: () => e(!a(), r)
	};
}
function la({ storageKey: t, pauseLabel: n = "動きを止める", playLabel: r = "動かす", onPausedChange: i, variant: o = "secondary", className: s, ...c }) {
	let l = N(aa), u = t ?? l, d = () => {
		let t = !a();
		e(t, u), i?.(t);
	};
	return /* @__PURE__ */ V(Dn, {
		...c,
		variant: o,
		className: Q("nf-motion-toggle", s),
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
function ua({ size: e = "inline", tone: t = "neutral", children: n, description: r, action: i, onRetry: a, retryLabel: o = "再読み込み", live: s = "off", className: c }) {
	let l = t === "error", u = a ? /* @__PURE__ */ V(Dn, {
		variant: "secondary",
		size: "s",
		onClick: a,
		children: [/* @__PURE__ */ B(on, { size: 16 }), o]
	}) : i, d = u && (e === "block" || l);
	return /* @__PURE__ */ V("div", {
		className: Q("nf-empty-state", c),
		"data-size": e,
		"data-tone": l ? "error" : void 0,
		role: Kn(s),
		children: [
			/* @__PURE__ */ V("p", {
				className: "nf-empty-state__message",
				children: [l && /* @__PURE__ */ B(Gn, {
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
var da = (e) => k.toArray(e).length === 0;
function fa({ title: e, headingLevel: t = 2, meta: n, actions: r, emphasis: i = "default", empty: a, emptyLayout: o = "inline", footer: s, children: c, id: l, className: u }) {
	let d = F(), f = `h${t}`, p = a !== void 0 && da(c), m = p && o === "inline", h = typeof a != "string" && typeof a != "number";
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
					m && B(h ? "div" : ua, {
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
				children: p ? h ? a : /* @__PURE__ */ B(ua, {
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
var pa = () => () => {}, ma = (e) => {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string"))] : null;
	} catch {
		return null;
	}
}, ha = (e, t) => {
	if (!t) return e;
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.map((e) => n.get(e)).filter((e) => !!e), ...e.filter((e) => !t.includes(e.id))];
}, ga = typeof document > "u" ? P : I, _a = 4;
function va({ items: e, storageKey: t, reorderable: n = !0, editing: r, dense: i = !0, fillColumns: a = !1, handleLabel: o = (e) => `「${e}」を移動（矢印キー）`, resetLabel: s = "並び順を元に戻す", editingHint: c = "ドラッグ、矢印キー、または「前へ」「後ろへ」で移動", prevLabel: l = (e) => `「${e}」を前へ`, nextLabel: u = (e) => `「${e}」を後ろへ`, onOrderChange: d, className: f }) {
	let p = r ?? !1, m = n && (r === void 0 || p), [h, g] = R(null), _ = re(t ? ea.subscribe : pa, () => t ? ea.get(t) : h, () => null), v = ne(() => ha(e, ma(_)), [e, _]), y = v.map((e) => e.id), b = y.some((t, n) => t !== e[n]?.id), x = (e) => t ? ea.set(t, e) : g(e), [S, C] = R(""), w = L(/* @__PURE__ */ new Map()), [T, ee] = R(null);
	P(() => {
		T && w.current.get(T)?.focus();
	}, [T, _]);
	let E = (e) => (t) => {
		t ? w.current.set(e, t) : w.current.delete(e);
	}, D = (e, t, n = "handle") => {
		if (e < 0 || t < 0 || t >= y.length || e === t) return;
		let r = [...y], [i] = r.splice(e, 1);
		r.splice(t, 0, i), x(JSON.stringify(r)), d?.(r);
		let a = v[e].label;
		C(`「${a}」を ${t + 1} 番目へ移動（全 ${y.length} 件）`), ee(n === "handle" ? i : `${i}:${n}`);
	}, [O, k] = R({}), [A, j] = R({}), [M, N] = R({}), F = L(/* @__PURE__ */ new Map()), I = L(null), z = i && y.length > 0 && y.every((e) => O[e] !== void 0), H = z && a, ie = te((e) => (t) => {
		t ? F.current.set(e, t) : F.current.delete(e);
	}, []);
	ga(() => {
		if (!i || !I.current) return;
		let e = I.current, t = (e, t) => Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => e[n] === t[n]), n = () => {
			let n = parseFloat(getComputedStyle(e).columnGap) || 0, r = F.current.values().next().value, i = p && r ? Math.ceil(parseFloat(getComputedStyle(r).paddingTop) / _a) : 0;
			e.dataset.measuring = "";
			let o = e.style.gridAutoRows;
			e.style.gridAutoRows = `${_a}px`;
			let s = {};
			for (let [e, t] of F.current) s[e] = Math.ceil((t.getBoundingClientRect().height + n) / _a);
			let c = {}, l = {};
			if (p && F.current.size) {
				let t = getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).map(parseFloat), r = e.getBoundingClientRect().left, a = [];
				for (let [e, t] of F.current) {
					let n = t.parentElement;
					n && (a.push([
						n,
						n.style.gridRowEnd,
						n.style.getPropertyValue("--nf-dashboard-lane")
					]), n.style.gridRowEnd = `span ${s[e]}`, n.style.removeProperty("--nf-dashboard-lane"), delete n.dataset.lane);
				}
				for (let [e, i] of F.current) {
					let a = (i.parentElement?.getBoundingClientRect().left ?? r) - r, o = 0;
					for (let e = 0; o < t.length - 1 && e + t[o] / 2 < a; o++) e += t[o] + n;
					l[e] = o + 1;
				}
				for (let [e, t, n] of a) e.style.gridRowEnd = t, n && (e.style.setProperty("--nf-dashboard-lane", n), e.dataset.lane = n);
				for (let e of Object.keys(s)) s[e] += i;
			} else if (a && F.current.size) {
				let e = [];
				for (let [t, n] of F.current) {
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
						bottom: e.top + s[t.id] * _a
					});
				}
				for (let t of e) t.item.style.gridRowEnd = t.prev;
				let t = Math.max(...e.map((e) => e.bottom));
				for (let n of e) {
					let r = e.filter((e) => e !== n && e.top >= n.bottom - 1 && e.left < n.right - 1 && e.right > n.left + 1), i = r.length ? Math.min(...r.map((e) => e.top)) : t, a = Math.max(0, Math.round((i - n.bottom) / _a));
					c[n.id] = a;
				}
			}
			if (e.style.gridAutoRows = o, delete e.dataset.measuring, e.dataset.packed !== void 0 && !p) for (let [e, t] of F.current) {
				let n = t.parentElement;
				n && (n.style.gridRowEnd = `span ${s[e] + (a ? c[e] ?? 0 : 0)}`, a && c[e] !== void 0 ? n.dataset.fill = "" : delete n.dataset.fill);
			}
			k((e) => t(e, s) ? e : s), j((e) => t(e, c) ? e : c), N((e) => t(e, l) ? e : l);
		};
		n();
		let r = !0;
		queueMicrotask(() => {
			r && n();
		});
		let o = new ResizeObserver(n);
		o.observe(e);
		for (let e of F.current.values()) o.observe(e, { box: "border-box" });
		let s = a ? new MutationObserver(n) : null;
		for (let e of F.current.values()) s?.observe(e, {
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
	let [ae, U] = R(!1);
	P(() => {
		let e = I.current;
		if (!e) return;
		let t = () => U(getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length === 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []);
	let [oe, se] = R(null), [ce, W] = R(null), [le, ue] = R(null), G = () => {
		se(null), W(null), ue(null);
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
				}), b && /* @__PURE__ */ B(Dn, {
					size: "s",
					variant: "secondary",
					onClick: () => {
						x(null), d?.(e.map((e) => e.id)), C("並び順を元に戻しました"), n && e[0] && ee(e[0].id);
					},
					children: s
				})]
			}),
			/* @__PURE__ */ B("div", {
				ref: I,
				className: "nf-dashboard-grid__items",
				"data-packed": z || void 0,
				"data-fill-columns": H || void 0,
				style: z ? { gridAutoRows: `${_a}px` } : void 0,
				children: v.map((e, t) => /* @__PURE__ */ B("div", {
					className: "nf-dashboard-grid__item",
					"data-span": e.span,
					"data-dragging": ce === e.id || void 0,
					"data-over": le === e.id || void 0,
					"data-fill": H && A[e.id] !== void 0 || void 0,
					"data-lane": z && p && M[e.id] || void 0,
					style: {
						"--nf-dashboard-span": e.span,
						gridRowEnd: z ? `span ${O[e.id] + (H ? A[e.id] ?? 0 : 0)}` : void 0,
						"--nf-dashboard-lane": z && p ? M[e.id] : void 0
					},
					draggable: n && oe === e.id,
					onDragStart: (t) => {
						t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.id), W(e.id);
					},
					onDragOver: (t) => {
						ce && ce !== e.id && (t.preventDefault(), t.dataTransfer.dropEffect = "move", le !== e.id && ue(e.id));
					},
					onDrop: (e) => {
						e.preventDefault(), ce && D(y.indexOf(ce), t), G();
					},
					onDragEnd: G,
					children: /* @__PURE__ */ V("div", {
						ref: ie(e.id),
						className: "nf-dashboard-grid__content",
						children: [m && /* @__PURE__ */ V("div", {
							className: "nf-dashboard-grid__bar",
							children: [
								p && /* @__PURE__ */ B(Dn, {
									ref: E(`${e.id}:prev`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": l(e.label),
									disabled: t === 0,
									focusableWhenDisabled: !0,
									onClick: () => D(t, t - 1, "prev"),
									children: B(ae ? St : Ct, {})
								}),
								/* @__PURE__ */ B("button", {
									type: "button",
									ref: E(e.id),
									className: "nf-dashboard-grid__handle",
									"aria-label": o(e.label),
									title: "ドラッグ・矢印キーで並び替え",
									onPointerDown: () => se(e.id),
									onPointerUp: () => se(null),
									onBlur: () => ee((t) => t === e.id ? null : t),
									onKeyDown: (e) => {
										let n = !!I.current && getComputedStyle(I.current).gridTemplateColumns.trim().split(/\s+/).length === 1, r = e.key === "ArrowLeft" || n && e.key === "ArrowUp", i = e.key === "ArrowRight" || n && e.key === "ArrowDown";
										r ? (e.preventDefault(), D(t, t - 1)) : i ? (e.preventDefault(), D(t, t + 1)) : e.key === "Home" ? (e.preventDefault(), D(t, 0)) : e.key === "End" && (e.preventDefault(), D(t, y.length - 1));
									},
									children: /* @__PURE__ */ B(kt, {})
								}),
								p && /* @__PURE__ */ B(Dn, {
									ref: E(`${e.id}:next`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": u(e.label),
									disabled: t === v.length - 1,
									focusableWhenDisabled: !0,
									onClick: () => D(t, t + 1, "next"),
									children: B(ae ? xt : wt, {})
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
function ya({ labels: e, index: t, onIndexChange: n, order: r = "timeline", unit: i = "ページ", resetTo: a = 0, resetLabel: o, children: s, className: c }) {
	let l = F(), u = L(null);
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
				children: /* @__PURE__ */ B(Ct, {})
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
				}), /* @__PURE__ */ B(xt, {})]
			}),
			/* @__PURE__ */ B("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `次の${i}`,
				"aria-disabled": !h(m) || void 0,
				onClick: () => h(m) && n(m),
				children: /* @__PURE__ */ B(wt, {})
			}),
			s && /* @__PURE__ */ B("span", {
				className: "nf-pager__extra",
				children: s
			})
		]
	});
}
// src/components/Badge/Badge.tsx
var ba = (e) => typeof e == "string" || typeof e == "number" ? String(e) : void 0;
function xa({ tone: e = "neutral", variant: t = "soft", children: n, className: r }) {
	return /* @__PURE__ */ B("span", {
		className: Q("nf-badge", r),
		"data-tone": e,
		"data-variant": t,
		children: /* @__PURE__ */ B("span", {
			className: "nf-badge__text",
			title: ba(n),
			children: n
		})
	});
}
function Sa({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ V("span", {
		className: Q("nf-tag", n),
		children: [e && /* @__PURE__ */ B("span", {
			className: "nf-tag__label",
			title: ba(e),
			children: e
		}), /* @__PURE__ */ B("span", {
			className: "nf-tag__value",
			title: ba(t),
			children: t
		})]
	});
}
// src/components/Table/Table.tsx
function Ca({ caption: e, hideCaption: t, stickyHeader: n, maxHeight: r, zebra: i, fullWidth: a = !0, children: o, className: s }) {
	let c = L(null), [l, u] = R(!1);
	return P(() => {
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
		"aria-label": l && typeof e == "string" ? e : void 0,
		children: /* @__PURE__ */ V("table", {
			className: "nf-table__table",
			"data-full": a || void 0,
			children: [/* @__PURE__ */ B("caption", {
				className: t ? "nf-visually-hidden" : "nf-table__caption",
				children: e
			}), o]
		})
	});
}
// src/components/_shared/useRovingGrid.ts
function wa(e, t, n, r, i) {
	let [a, o] = R(null), s = L(/* @__PURE__ */ new Map()), c = a !== null && a < e && t(a) ? a : n, l = (n, r) => {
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
var Ta = {
	full: "できた",
	part: "一部",
	zero: "できなかった",
	none: "記録なし",
	future: "これからの日"
}, Ea = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
];
function Da({ year: e, month: t, values: n, caption: r, hideCaption: i, weekStart: a = 0, today: o, levelLabels: s, legend: c = !0, onPickDay: l, selectedDay: u, onFocusDay: d, dayLabel: f, className: p }) {
	let m = {
		...Ta,
		...s
	}, h = (e, n) => f ? f(e, n) : `${t}月${e}日${e === o ? "（今日）" : ""} ${m[n]}`, g = new Date(e, t - 1, 1).getDay(), _ = new Date(e, t, 0).getDate(), v = (g - a + 7) % 7, y = [...Array(v).fill(null), ...Array.from({ length: _ }, (e, t) => t + 1)];
	for (; y.length % 7;) y.push(null);
	let b = Array.from({ length: y.length / 7 }, (e, t) => y.slice(t * 7, t * 7 + 7)), x = Array.from({ length: 7 }, (e, t) => Ea[(t + a) % 7]), S = (e) => !!l && y[e] !== null && y[e] !== void 0 && n[y[e]] !== void 0, C = (e) => e === void 0 ? -1 : v + e - 1, w = [C(u), C(o)].find((e) => e >= 0 && S(e)) ?? y.findIndex((e, t) => S(t)), T = wa(y.length, S, w < 0 ? null : w, (e, t, n) => {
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
	return /* @__PURE__ */ V("div", {
		className: Q("nf-date-grid", p),
		children: [/* @__PURE__ */ V("table", {
			className: "nf-date-grid__table",
			role: ee ? "grid" : void 0,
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
			].filter((e) => e !== "future" || o !== void 0 && o < _).map((e) => /* @__PURE__ */ B("li", { children: e === "future" ? `数字だけ＝${m[e]}` : /* @__PURE__ */ V(z, { children: [/* @__PURE__ */ B("span", {
				className: "nf-date-grid__swatch",
				"data-level": e,
				"aria-hidden": "true"
			}), m[e]] }) }, e))
		})]
	});
}
// src/components/Calendar/Calendar.tsx
var Oa = {
	previousMonth: "前の月",
	nextMonth: "次の月",
	today: "今日",
	todayMark: "今日",
	unavailable: "選べない日",
	events: (e, t) => `予定${e}件：${t.join("、")}`,
	eventsByTone: (e, t) => `${e.map((e) => `${e.name}${e.count}件`).join("、")}：${t.join("、")}`,
	rangeStart: "開始日",
	rangeEnd: "終了日",
	pickEnd: "終了日を選ぶ（Esc で取り消し）"
}, ka = [
	"primary",
	"error",
	"neutral"
], Aa = (e) => String(e).padStart(2, "0"), ja = (e) => `${e.getFullYear()}-${Aa(e.getMonth() + 1)}-${Aa(e.getDate())}`, Ma = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), Na = (e, t) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + t), Pa = (e, t) => new Date(e, t + 1, 0).getDate(), Fa = (e, t) => {
	let n = e.getFullYear(), r = e.getMonth() + t;
	return new Date(n, r, Math.min(e.getDate(), Pa(n, r)));
}, Ia = (e) => new Date(e.getFullYear(), e.getMonth(), 1), La = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth(), $ = (e, t) => Ma(e).getTime() - Ma(t).getTime(), Ra = (e, t, n) => t && $(e, t) < 0 ? Ma(t) : n && $(e, n) > 0 ? Ma(n) : e, za = (e, t) => t ? e === "single" ? t instanceof Date ? {
	start: Ma(t),
	end: Ma(t)
} : null : t instanceof Date ? null : {
	start: Ma(t.start),
	end: Ma(t.end)
} : null;
function Ba(e) {
	let { month: t, defaultMonth: n, onMonthChange: r, today: i, min: a, max: o, disabledDates: s, weekStart: c = 0, locale: l = "ja", events: u, eventDisplay: d = "dots", legend: f, todayButton: p = !0, header: m = !0, labels: h, dayLabel: g, onFocusDate: _, "aria-label": v, className: y } = e, b = e.mode ?? "single", x = {
		...Oa,
		...h
	}, S = F(), [C] = R(() => /* @__PURE__ */ new Date()), w = Ma(i ?? C), T = e.value !== void 0, [ee, E] = R(() => za(b, e.defaultValue)), D = T ? za(b, e.value) : ee, [O, k] = R(() => Ia(Ra(n ?? D?.start ?? w, a, o))), A = t ? Ia(t) : O, j = (e) => {
		let n = Ia(e);
		La(n, A) || (t || k(n), r?.(n), te($(n, A) > 0 ? "next" : "previous"));
	}, [M, te] = R(null), [N, I] = R(null), [re, z] = R(null), [H, ie] = R(null), ae = L(!1), U = L(/* @__PURE__ */ new Map()), oe = ne(() => Array.isArray(s) ? new Set(s.map(ja)) : null, [s]), se = (e) => !!a && $(e, a) < 0 || !!o && $(e, o) > 0, ce = (e) => se(e) || (oe ? oe.has(ja(e)) : typeof s == "function" && s(e)), W = A.getFullYear(), le = A.getMonth(), ue = Pa(W, le), G = (A.getDay() - c + 7) % 7, K = Array.from({ length: 42 }, (e, t) => t >= G && t < G + ue ? new Date(W, le, t - G + 1) : null), de = (e) => !!e && La(e, A) && !se(e), fe = K.find((e) => e && !se(e)) ?? null, q = [
		H,
		N,
		D?.start,
		w
	].find(de) ?? fe;
	P(() => {
		ae.current && q && (ae.current = !1, U.current.get(ja(q))?.focus());
	});
	let pe = (e) => {
		let t = Ra(e, a, o);
		La(t, A) || j(t), ie(t), N && z(t), ae.current = !0;
	}, me = (t) => {
		if (ce(t)) return;
		if (b === "single") {
			T || E({
				start: t,
				end: t
			}), e.onValueChange?.(t);
			return;
		}
		if (!N) {
			I(t), z(t);
			return;
		}
		let n = $(N, t) <= 0 ? {
			start: N,
			end: t
		} : {
			start: t,
			end: N
		};
		I(null), z(null), T || E(n), e.onValueChange?.(n);
	}, he = (e, t) => {
		let n = Na(t, -((t.getDay() - c + 7) % 7)), r = null;
		switch (e.key) {
			case "ArrowLeft":
				r = Na(t, -1);
				break;
			case "ArrowRight":
				r = Na(t, 1);
				break;
			case "ArrowUp":
				r = Na(t, -7);
				break;
			case "ArrowDown":
				r = Na(t, 7);
				break;
			case "PageUp":
				r = Fa(t, e.shiftKey ? -12 : -1);
				break;
			case "PageDown":
				r = Fa(t, e.shiftKey ? 12 : 1);
				break;
			case "Home":
				r = n;
				break;
			case "End":
				r = Na(n, 6);
				break;
			case "Escape":
				if (!N) return;
				I(null), z(null), e.preventDefault(), e.stopPropagation();
				return;
			default: return;
		}
		e.preventDefault(), pe(r);
	}, ge = N ? $(N, re ?? N) <= 0 ? {
		start: N,
		end: re ?? N
	} : {
		start: re,
		end: N
	} : null, _e = ge ?? D, J = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long"
	}).format(A), ve = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long",
		day: "numeric",
		weekday: "long"
	}), Y = new Intl.NumberFormat(l), ye = Array.from({ length: 7 }, (e, t) => new Date(2026, 10, 1 + (t + c) % 7)), be = new Intl.DateTimeFormat(l, { weekday: "narrow" }), xe = new Intl.DateTimeFormat(l, { weekday: "long" }), Se = Fa(A, -1), Ce = Fa(A, 1), we = !!a && $(new Date(W, le, 0), a) < 0, Te = !!o && $(new Date(W, le + 1, 1), o) > 0, X = se(w);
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
				children: J
			}),
			m && /* @__PURE__ */ V("div", {
				className: "nf-calendar__header",
				children: [/* @__PURE__ */ B("div", {
					className: "nf-calendar__title",
					id: S,
					"aria-live": "polite",
					children: J
				}), /* @__PURE__ */ V("div", {
					className: "nf-calendar__nav",
					children: [
						/* @__PURE__ */ B("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": x.previousMonth,
							"aria-disabled": we || void 0,
							onClick: () => !we && j(Se),
							children: /* @__PURE__ */ B(Ct, {})
						}),
						p && /* @__PURE__ */ B("button", {
							type: "button",
							className: "nf-calendar__today",
							"aria-disabled": X || void 0,
							onClick: () => {
								X || (j(w), ie(w));
							},
							children: x.today
						}),
						/* @__PURE__ */ B("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": x.nextMonth,
							"aria-disabled": Te || void 0,
							onClick: () => !Te && j(Ce),
							children: /* @__PURE__ */ B(wt, {})
						})
					]
				})]
			}),
			/* @__PURE__ */ V("table", {
				className: "nf-calendar__grid",
				role: "grid",
				"aria-labelledby": S,
				"aria-multiselectable": b === "range" || void 0,
				children: [/* @__PURE__ */ B("thead", { children: /* @__PURE__ */ B("tr", { children: ye.map((e) => /* @__PURE__ */ B("th", {
					scope: "col",
					abbr: xe.format(e),
					children: be.format(e)
				}, e.getDay())) }) }), /* @__PURE__ */ B("tbody", {
					"data-animate": M ?? void 0,
					children: Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ B("tr", { children: K.slice(t * 7, t * 7 + 7).map((e, t) => {
						if (!e) return /* @__PURE__ */ B("td", {}, t);
						let n = ja(e), r = $(e, w) === 0, i = ce(e), a = u?.[n] ?? [], o = !!_e && $(e, _e.start) >= 0 && $(e, _e.end) <= 0, s = !!_e && $(e, _e.start) === 0, c = !!_e && $(e, _e.end) === 0, l = !ge && o, p = b === "range" && _e && $(_e.start, _e.end) !== 0 && o ? s ? "start" : c ? "end" : "middle" : void 0, m = !!N && $(e, N) === 0, h = {
							today: r,
							selected: l,
							unavailable: i,
							events: a
						}, v = [ve.format(e)];
						if (r && v.push(x.todayMark), b === "range" && l && s && v.push(x.rangeStart), b === "range" && l && c && !s && v.push(x.rangeEnd), m && v.push(x.rangeStart), a.length) {
							let e = a.map((e) => e.label), t = f && a.every((e) => !!f[e.tone ?? "primary"]) ? ka.filter((e) => f[e]).map((e) => ({
								name: f[e],
								count: a.filter((t) => (t.tone ?? "primary") === e).length
							})).filter((e) => e.count > 0) : [];
							v.push(t.length ? x.eventsByTone(t, e) : x.events(a.length, e));
						}
						i && v.push(x.unavailable);
						let y = g ? g(e, h) : v.join("、"), S = !!q && $(e, q) === 0;
						return /* @__PURE__ */ B("td", {
							"aria-selected": l || m,
							"aria-current": r ? "date" : void 0,
							"data-band": p,
							"data-pending": ge && p || void 0,
							children: /* @__PURE__ */ B("button", {
								type: "button",
								className: "nf-calendar__day",
								ref: (e) => {
									e ? U.current.set(n, e) : U.current.delete(n);
								},
								tabIndex: S ? 0 : -1,
								"aria-label": y,
								title: a.length ? y : void 0,
								"aria-disabled": i || void 0,
								"data-today": r || void 0,
								"data-selected": l && (b === "single" || s || c) || m || void 0,
								"data-preview": ge && !m && re && $(e, re) === 0 || void 0,
								"data-out-of-range": se(e) || void 0,
								onClick: () => {
									ie(e), me(e);
								},
								onFocus: () => {
									ie(e), N && z(e), _?.(e);
								},
								onPointerEnter: () => N && !i && z(e),
								onKeyDown: (t) => he(t, e),
								children: /* @__PURE__ */ V("span", {
									className: "nf-calendar__mark",
									children: [
										/* @__PURE__ */ B("span", {
											className: "nf-calendar__number",
											"aria-hidden": "true",
											children: Y.format(e.getDate())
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
											"data-count": Y.format(a.length)
										})
									]
								})
							})
						}, t);
					}) }, t))
				}, ja(A))]
			}),
			f && /* @__PURE__ */ B("ul", {
				className: "nf-calendar__legend",
				"aria-label": "凡例",
				children: ka.filter((e) => f[e]).map((e) => /* @__PURE__ */ V("li", { children: [/* @__PURE__ */ B("span", {
					className: "nf-calendar__dot",
					"data-tone": e,
					"aria-hidden": "true"
				}), f[e]] }, e))
			}),
			b === "range" && /* @__PURE__ */ B("span", {
				className: "nf-visually-hidden",
				"aria-live": "polite",
				children: N ? x.pickEnd : ""
			})
		]
	});
}
// src/components/ActivityGrid/ActivityGrid.tsx
var Va = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
], Ha = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, Ua = (e) => {
	if (e instanceof Date) return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
};
function Wa(e, t = 17, n = 0) {
	let r = Ua(e), i = new Date(r);
	i.setDate(i.getDate() - (r.getDay() - n + 7) % 7 - (t - 1) * 7);
	let a = [];
	for (let e = new Date(i); e <= r; e.setDate(e.getDate() + 1)) a.push(new Date(e));
	return {
		first: i,
		last: r,
		days: a
	};
}
var Ga = (e, t, n) => e <= 0 || t <= 0 ? 0 : Math.min(n, Math.max(1, Math.ceil(e / t * n - 1e-9)));
function Ka({ end: e, weeks: t = 17, weekStart: n = 0, values: r, levels: i = 4, max: a, toLevel: o = Ga, caption: s, hideCaption: c, summary: l, today: u, monthLabels: d = !0, weekdayLabels: f = !1, legend: p = !0, legendLabels: m, formatValue: h = (e) => e === null ? m?.none ?? "記録なし" : String(e), onPick: g, selected: _, onFocusDay: v, scrollLabel: y, className: b }) {
	let x = L(null), [S, C] = R(!1);
	P(() => {
		let e = x.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = () => C(e.scrollWidth > e.clientWidth + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []);
	let w = Ua(e), T = u === void 0 ? void 0 : Ha(Ua(u)), ee = Math.max(1, a ?? Math.max(0, ...Object.values(r))), { first: E } = Wa(w, t, n), D = Ha(w), O = Array.from({ length: t * 7 }, (e, t) => {
		let n = new Date(E);
		n.setDate(E.getDate() + t);
		let a = Ha(n), s = r[a], c = s === void 0 || a > D ? null : s;
		return {
			key: a,
			date: n,
			value: c,
			level: a > D ? "blank" : c === null ? T !== void 0 && a > T ? "future" : "none" : Math.max(0, Math.min(i, Math.round(o(c, ee, i))))
		};
	}), k = (e) => `${Math.round(e / Math.max(1, i) * 1e3) / 10}%`, A = (e) => `${e.date.getMonth() + 1}月${e.date.getDate()}日${e.key === T ? "（今日）" : ""} ${e.level === "future" ? "これからの日" : h(e.value, e.date)}`, j = Array.from({ length: t }, (e, t) => {
		let n = O.slice(t * 7, t * 7 + 7).find((e) => e.date.getDate() === 1 && e.level !== "blank");
		return n ? `${n.date.getMonth() + 1}月` : "";
	}), M = (e) => !!g && O[e] !== void 0 && O[e].value !== null, te = (e) => e === void 0 ? -1 : O.findIndex((t) => t.key === e), N = [te(_), te(T)].find((e) => e >= 0 && M(e)) ?? -1;
	if (N < 0) {
		for (let e = O.length - 1; e >= 0; e--) if (M(e)) {
			N = e;
			break;
		}
	}
	let F = wa(O.length, M, N < 0 ? null : N, (e, n, r) => {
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
	}), I = O.filter((e) => e.value !== null).length, ne = `${O[0].date.getFullYear()}年${O[0].date.getMonth() + 1}月${O[0].date.getDate()}日`, re = `${w.getFullYear()}年${w.getMonth() + 1}月${w.getDate()}日`, z = l === void 0 ? `${ne}〜${re}。記録のある日 ${I} 日。` : l, H = !!g;
	return /* @__PURE__ */ V("div", {
		className: Q("nf-activity-grid", b),
		"data-pickable": H || void 0,
		style: { "--nf-activity-grid-weeks": t },
		children: [/* @__PURE__ */ B("div", {
			ref: x,
			className: "nf-activity-grid__scroll",
			...S && !H ? {
				tabIndex: 0,
				role: "region",
				"aria-label": y ?? `${typeof s == "string" ? s : `${t}週間の記録`}（横にスクロール）`
			} : {},
			children: /* @__PURE__ */ V("table", {
				className: "nf-activity-grid__table",
				role: H ? "grid" : void 0,
				children: [
					/* @__PURE__ */ V("caption", {
						className: c ? "nf-visually-hidden" : "nf-activity-grid__caption",
						children: [s, z !== !1 && /* @__PURE__ */ V("span", {
							className: "nf-visually-hidden",
							children: [" ", z]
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
							title: `${Va[(r + n) % 7]}曜日`,
							children: Va[(r + n) % 7]
						}) : `${Va[(r + n) % 7]}曜日`
					}), Array.from({ length: t }, (e, t) => {
						let n = t * 7 + r, i = O[n];
						if (i.level === "blank") return /* @__PURE__ */ B("td", {}, i.key);
						let a = typeof i.level == "number" ? { "--nf-activity-grid-mix": k(i.level) } : void 0, o = A(i), s = i.key === T ? "date" : void 0;
						return M(n) ? /* @__PURE__ */ B("td", {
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
								...F.cellProps(n)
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
function qa({ data: e, label: t, showLabel: n, orientation: r = "vertical", max: i, format: a = (e) => e, height: o = "4rem", edgeLabels: s = !0, className: c }) {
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
function Ja({ values: e, label: t, description: n, area: r, width: i = 96, height: a = 24, className: o }) {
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
function Ya({ children: e, className: t }) {
	return /* @__PURE__ */ B("dl", {
		className: Q("nf-stat-group", t),
		children: e
	});
}
function Xa({ label: e, value: t, unit: n, note: r, meter: i, size: a = "m", className: o }) {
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
function Za({ children: e, separator: t = "・", className: n }) {
	let r = k.toArray(e);
	return r.length ? /* @__PURE__ */ B("p", {
		className: Q("nf-meta-line", n),
		children: r.map((e, n) => /* @__PURE__ */ V(A, { children: [n > 0 && /* @__PURE__ */ B("span", {
			className: "nf-meta-line__sep",
			"aria-hidden": "true",
			children: t
		}), e] }, n))
	}) : null;
}
// src/components/Checklist/Checklist.tsx
function Qa({ children: e, className: t }) {
	return /* @__PURE__ */ B("ul", {
		className: Q("nf-checklist", t),
		children: e
	});
}
function $a({ done: e, children: t, meta: n, doneLabel: r = "完了", todoLabel: i = "未完了", className: a }) {
	return /* @__PURE__ */ V("li", {
		className: Q("nf-checklist__item", a),
		"data-done": e || void 0,
		children: [
			/* @__PURE__ */ B("span", {
				className: "nf-checklist__mark",
				"aria-hidden": "true",
				children: e ? /* @__PURE__ */ B(_t, { weight: "semibold" }) : /* @__PURE__ */ B("span", { className: "nf-checklist__dot" })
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
function eo({ children: e, textMediaGap: t, mediaGap: n, measure: r, axis: i, bleed: a, className: o }) {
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
var to = 1e3, no = (e) => Math.min(1, Math.max(0, e / to)), ro = (e) => e < 250 ? "shallow" : e < 700 ? "mid" : "deep";
function io({ id: e, depth: t, to: n, label: r, media: i, labelledBy: a, children: o, className: s }) {
	let c = `${e}-depth`, l = {
		"--_depth-from": no(t),
		"--_depth-to": no((t + (n ?? t)) / 2),
		"--_depth-next": no(n ?? t)
	};
	return /* @__PURE__ */ V("section", {
		id: e,
		className: Q("nf-depth-section", s),
		"aria-labelledby": a ?? c,
		style: l,
		"data-zone": ro(t),
		"data-has-media": i ? !0 : void 0,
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
						id: c,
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
				children: o
			})
		]
	});
}
// src/components/DepthGauge/DepthGauge.tsx
var ao = .4, oo = .5, so = .75;
function co({ items: e, label: t = "深さ", floating: n = !0, className: r }) {
	let [i, a] = R({
		current: 0,
		depth: e[0]?.depth ?? 0,
		away: !0
	}), o = e.map((e) => `${e.id}:${e.depth}`).join(",");
	return P(() => {
		let t = 0, n = () => {
			t = 0;
			let n = window.innerHeight, r = e.map((e) => document.getElementById(e.id)?.getBoundingClientRect() ?? null), i = 0;
			r.forEach((e, t) => {
				e && e.top <= n * ao && (i = t);
			});
			let o = e[i]?.depth ?? 0, s = r[r.length - 1], c = window.scrollY < n * oo || !!s && s.bottom < n * so;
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
	}, [o]), /* @__PURE__ */ V("nav", {
		className: Q("nf-depth-gauge", r),
		"aria-label": t,
		"data-floating": n || void 0,
		"data-away": n && i.away || void 0,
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
export { ln as ANCHOR_SCROLL_ATTRIBUTE, hn as ANCHOR_SMOOTH_MAX_VIEWPORTS, Cr as Accordion, wr as AccordionItem, Ka as ActivityGrid, qn as Alert, xi as AnchorNav, Wi as AppHeader, Gi as AppHeaderLink, Ji as AppShell, Jt as ArrowDownIcon, Yt as ArrowLeftIcon, Xt as ArrowRightIcon, qt as ArrowUpIcon, xa as Badge, Zn as Banner, qa as BarChart, Rt as BellIcon, Dn as Button, Ba as Calendar, Lt as CalendarIcon, Bi as Card, Vi as Carousel, _t as CheckIcon, An as Checkbox, Qa as Checklist, $a as ChecklistItem, xt as ChevronDownIcon, Ct as ChevronLeftIcon, wt as ChevronRightIcon, St as ChevronUpIcon, Vt as ClockIcon, yt as CloseIcon, an as CollapseIcon, Mr as ConfirmDialog, $t as CopyIcon, va as DashboardGrid, Da as DateGrid, co as DepthGauge, io as DepthSection, jr as Dialog, Ar as DialogClose, Mt as DiceIcon, Qt as DownloadIcon, en as EditIcon, ua as EmptyState, Z as ErrorIcon, Yn as ErrorSummary, rn as ExpandIcon, Tt as ExternalIcon, Ut as EyeIcon, nn as FilterIcon, ci as Footer, kt as GripIcon, Zr as Header, di as Hero, It as HomeIcon, Te as Icon, Nt as InfoIcon, Ii as Kasumi, Li as KasumiLayer, un as LANDING_ATTRIBUTE, dn as LANDING_TARGETS, On as Link, Et as LinkIcon, Ht as LockIcon, s as MOTION_ATTRIBUTE, r as MOTION_PAUSED, pi as Media, bt as MenuIcon, Za as MetaLine, vt as MinusIcon, ra as ModeToggle, Wt as MonitorIcon, Kt as MoonIcon, la as MotionPauseToggle, oa as MotionPreference, o as NatureTheme, Yi as NavRail, Hr as Navigation, Vr as NavigationPlacementContext, ya as Pager, fa as Panel, Zt as PlusIcon, eo as Prose, Vn as Radio, Bn as RadioGroup, on as RefreshIcon, At as ResetIcon, Ti as Reveal, Tn as STAGGER_MAX_STEPS, Dt as SearchIcon, hi as Section, mi as SectionHeading, Hn as Select, Bt as SettingsIcon, Br as Sheet, Pr as SheetClose, jt as ShuffleIcon, Ot as SortIcon, Ja as Sparkline, gi as Stack, Xa as Stat, Ya as StatGroup, Xi as StatusBar, Zi as StatusItem, Pt as SuccessIcon, Gt as SunIcon, Nn as Switch, cr as TOAST_ACTION_EXTRA, In as TOOLTIP_DELAY, Ca as Table, Tr as Tabs, Or as TabsList, kr as TabsPanel, Dr as TabsRoot, Sa as Tag, kn as TextField, Mn as Textarea, br as ToastProvider, Ri as ToggleButton, zi as ToggleButtonGroup, Xn as ToneAction, Rn as Tooltip, zn as TooltipGroup, tn as TrashIcon, zt as UserIcon, Ai as Utakata, Cn as VIEW_TRANSITION_ATTRIBUTE, Ft as WarningIcon, Ha as activityDateKey, Ga as activityLevel, Wa as activityRange, Un as alertToneLabels, gn as anchorScrollSmooth, _n as anchorTarget, f as baseTheme, p as breakpoints, ja as calendarDateKey, y as colorPalettes, E as colorTones, _r as createToaster, S as defineTheme, ve as hasFilled, sn as iconList, be as iconSizes, ye as iconStroke, xe as iconWeights, a as isMotionPaused, bn as landOnAnchor, x as mistTheme, l as modeScript, m as modes, v as mossTheme, cn as motionAllowed, u as motionScript, w as oceanTheme, h as ref, T as resolveMode, e as setMotionPaused, En as staggerStyle, xn as startAnchorLanding, wn as startViewTransition, Se as strokeWeight, i as subscribeMotionPaused, C as tailwindTokens, ee as themeDefinitions, b as themeModes, _ as themeNames, g as themeTokens, vr as toast, dr as toastDuration, lr as toastStays, rr as toastToneDuration, d as tokenAliases, D as tokens, Sn as useAnchorLanding, vi as useAnchorSpy, sa as useMotionPaused, ca as useMotionPreference, t as useNatureTheme, wi as useReveal, n as useThemeComponents, c as useThemeVariant, yr as useToast, O as vars };
