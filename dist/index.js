"use client";
import { a as e, d as t, f as n, i as r, l as i, m as a, n as o, p as s, r as c, s as l, t as u, u as d } from "./riseOnView-CI4fJCjQ.js";
import { r as f, t as p } from "./motionScript-DP_5F5DD.js";
import { _ as m, a as h, b as g, c as _, d as v, f as y, g as b, h as x, i as S, l as C, m as w, n as T, o as E, p as D, r as O, s as k, t as A, u as ee, v as j, x as M, y as te } from "./registry-BeJTQhTZ.js";
import { Children as N, Fragment as P, cloneElement as F, createContext as I, useCallback as ne, useContext as re, useEffect as L, useId as R, useLayoutEffect as z, useMemo as ie, useRef as B, useState as V, useSyncExternalStore as ae } from "react";
import { Fragment as oe, jsx as H, jsxs as U } from "react/jsx-runtime";
import { Button as se } from "@base-ui/react/button";
import { useRender as W } from "@base-ui/react/use-render";
import { mergeProps as ce } from "@base-ui/react/merge-props";
import { Field as G } from "@base-ui/react/field";
import { Input as le } from "@base-ui/react/input";
import { Checkbox as ue } from "@base-ui/react/checkbox";
import { Switch as de } from "@base-ui/react/switch";
import { Tooltip as fe } from "@base-ui/react/tooltip";
import { RadioGroup as pe } from "@base-ui/react/radio-group";
import { Radio as me } from "@base-ui/react/radio";
import { Select as K } from "@base-ui/react/select";
import { Toast as he } from "@base-ui/react/toast";
import { Accordion as ge } from "@base-ui/react/accordion";
import { Tabs as _e } from "@base-ui/react/tabs";
import { Dialog as q } from "@base-ui/react/dialog";
import { AlertDialog as J } from "@base-ui/react/alert-dialog";
import { Drawer as ve } from "@base-ui/react/drawer";
import { NavigationMenu as ye } from "@base-ui/react/navigation-menu";
import { Toggle as be } from "@base-ui/react/toggle";
import { ToggleGroup as xe } from "@base-ui/react/toggle-group";
// src/icons/glyph.ts
var Y = (e) => e, Se = (e) => e.parts.some((e) => e.fill === "filled"), X = (e, t, n) => `M${e + n} ${t}a${n} ${n} 0 1 1-${2 * n} 0 ${n} ${n} 0 0 1 ${2 * n} 0Z`, Ce = {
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
}, we = [
	16,
	20,
	24
], Te = ["regular", "semibold"], Ee = (e, t, n) => e.dense && t === 16 ? "regular" : n, De = (e) => {
	let { regular: t, semibold: n } = Ce[e];
	return `calc(${t}px + ${n - t}px * clamp(0, (var(--nf-icon-weight, 400) - 500) / 100, 1))`;
}, Oe = { transition: "fill-opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing), opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing)" };
function ke({ glyph: e, size: t = 16, weight: n, filled: r = !1, label: i, style: a, ...o }) {
	let s = Ee(e, t, n ?? "regular"), c = n === void 0 && Ee(e, t, "semibold") === "semibold", l = r && Se(e), u = e.parts.filter((e) => e.cut), d = "nf-icon-cut-" + R().replace(/[^\w-]/g, "");
	return /* @__PURE__ */ U("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: Ce[t][s],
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
			strokeWidth: De(t),
			...a
		} : a,
		children: [u.length > 0 && /* @__PURE__ */ U("mask", {
			id: d,
			maskUnits: "userSpaceOnUse",
			x: "0",
			y: "0",
			width: "24",
			height: "24",
			children: [/* @__PURE__ */ H("rect", {
				width: "24",
				height: "24",
				fill: "#fff",
				stroke: "none"
			}), u.map((e, t) => /* @__PURE__ */ H("path", {
				d: e.d,
				stroke: "#000",
				fill: e.fill === "always" ? "#000" : "none",
				vectorEffect: "non-scaling-stroke"
			}, t))]
		}), e.parts.map((e, t) => /* @__PURE__ */ H("path", {
			d: e.d,
			fill: e.fill ? "currentColor" : void 0,
			fillOpacity: e.fill === "filled" && !l ? 0 : void 0,
			opacity: e.cut && l ? 0 : void 0,
			mask: u.length > 0 && e.fill === "filled" ? `url(#${d})` : void 0,
			vectorEffect: "non-scaling-stroke",
			style: e.fill === "filled" || e.cut ? Oe : void 0
		}, t))]
	});
}
var Z = (e) => {
	let t = (t) => /* @__PURE__ */ H(ke, {
		glyph: e,
		...t
	});
	return t.displayName = e.name.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase()) + "Icon", t.glyph = e, t;
}, Ae = Y({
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
}), je = Y({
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
}), Me = Y({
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
}), Ne = Y({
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
}), Pe = Y({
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
}), Fe = Y({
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
}), Ie = Y({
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
}), Le = Y({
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
	parts: [{ d: X(12, 12, 9) }, { d: "M12 7v5l3.5 2" }]
}), Re = Y({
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
}), ze = Y({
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
		d: [8, 16].flatMap((e) => [8, 16].map((t) => X(e, t, .75))).join(""),
		fill: "always"
	}]
}), Be = Y({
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
			d: X(12, 16.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), Ve = Y({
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
}), He = Y({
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
	parts: [{ d: "M2.5 12C4.5 7.5 8 5.5 12 5.5s7.5 2 9.5 6.5c-2 4.5-5.5 6.5-9.5 6.5S4.5 16.5 2.5 12Z" }, { d: X(12, 12, 3) }]
}), Ue = Y({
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
		].map((t) => X(e, t, .75))).join(""),
		fill: "always"
	}]
}), We = Y({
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
}), Ge = Y({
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
			d: X(12, 12, 9),
			fill: "filled"
		},
		{
			d: "M12 11v5.5",
			cut: !0
		},
		{
			d: X(12, 7.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), Ke = Y({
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
}), qe = Y({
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
}), Je = Y({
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
}), Ye = Y({
	name: "minus",
	meaning: "一部だけ選択（Checkbox の indeterminate）",
	aliases: [
		"マイナス",
		"indeterminate",
		"dash"
	],
	keyline: "landscape",
	parts: [{ d: "M5 12h14" }]
}), Xe = Y({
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
}), Ze = Y({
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
}), Qe = Y({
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
}), $e = Y({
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
	parts: [{ d: X(10, 10, 7) }, { d: "M15 15l6 6" }]
}), et = (e, t) => {
	let n = (t - 90) * Math.PI / 180;
	return `${+(12 + e * Math.cos(n)).toFixed(2)} ${+(12 + e * Math.sin(n)).toFixed(2)}`;
}, tt = Y({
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
			return `${t ? "L" : "M"}${et(6.8, n - 15)}L${et(9, n - 9)}L${et(9, n + 9)}L${et(6.8, n + 15)}A6.8 6.8 0 0 1 ${et(6.8, n + 30)}`;
		}).join("") + "Z",
		fill: "filled"
	}, {
		d: X(12, 12, 3),
		cut: !0
	}]
}), nt = Y({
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
}), rt = Y({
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
}), it = Y({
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
		d: X(12, 12, 9),
		fill: "filled"
	}, {
		d: "M8 12.5l2.75 2.75L16 10",
		cut: !0
	}]
}), at = Y({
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
}), ot = Y({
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
		d: X(12, 8, 4),
		fill: "filled"
	}, {
		d: "M4.5 20c0-3.3 3.4-5.5 7.5-5.5s7.5 2.2 7.5 5.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z",
		fill: "filled"
	}]
}), st = Y({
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
			d: X(12, 17.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), ct = Y({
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
}), lt = Y({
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
}), ut = Y({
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
}), dt = Y({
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
}), ft = Y({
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
}), pt = Y({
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
}), mt = Y({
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
}), ht = Y({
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
}), gt = Y({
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
}), _t = Y({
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
}), vt = Y({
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
}), yt = Y({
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
}), bt = Y({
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
}), xt = Y({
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
		{ d: X(10, 17, 4) },
		{ d: X(16.5, 9.5, 2.5) },
		{ d: X(9.5, 7, 1.5) },
		{
			d: X(13.5, 3, .75),
			fill: "always"
		}
	]
}), St = Y({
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
}), Ct = Y({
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
}), wt = Z(Me), Tt = Z(Ye), Et = Z(Re), Dt = Z(Je), Ot = Z(Ne), kt = Z(Ie), At = Z(Pe), jt = Z(Fe), Mt = Z(Ve), Nt = Z(Ke), Pt = Z($e), Ft = Z(rt), It = Z(Ue), Lt = Z(Qe), Rt = Z(nt), zt = Z(ze), Bt = Z(Ge), Vt = Z(it), Ht = Z(st), Ut = Z(Be), Wt = Z(We), Gt = Z(je), Kt = Z(Ae), qt = Z(ot), Jt = Z(tt), Yt = Z(Le), Xt = Z(qe), Zt = Z(He), Qt = Z(Xe), $t = Z(at), en = Z(Ze), tn = Z(ct), nn = Z(lt), rn = Z(ut), an = Z(dt), on = Z(ft), sn = Z(pt), cn = Z(mt), ln = Z(ht), un = Z(gt), dn = Z(_t), fn = Z(vt), pn = Z(yt), mn = Z(bt), hn = Z(xt), gn = Z(St), _n = Z(Ct), vn = [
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
	return typeof window > "u" || l() ? !1 : !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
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
	L(() => Mn({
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
	let i = B(r);
	i.current = r, L(() => {
		let r = e.current;
		if (r) return c(r, {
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
	let i = a("Button", t, "m");
	return /* @__PURE__ */ H(se, {
		...r,
		className: Q("nf-button", n),
		"data-variant": e,
		"data-size": i
	});
}
// src/components/Link/Link.tsx
function Bn({ render: e, external: t, className: n, children: r, ...i }) {
	return W({
		defaultTagName: "a",
		render: e,
		props: ce({
			className: Q("nf-link", n),
			...t ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			children: /* @__PURE__ */ U(oe, { children: [r, t && /* @__PURE__ */ U(oe, { children: [/* @__PURE__ */ H(Mt, { className: "nf-link__external" }), /* @__PURE__ */ H("span", {
				className: "nf-visually-hidden",
				children: "（新しいタブで開く）"
			})] })] })
		}, i)
	});
}
// src/components/TextField/TextField.tsx
function Vn({ label: e, description: t, error: n, className: r, required: i, disabled: a, ...o }) {
	return /* @__PURE__ */ U(G.Root, {
		className: Q("nf-field", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ U(G.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ H("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ H(le, {
				className: "nf-control",
				required: i,
				...o
			}),
			t && /* @__PURE__ */ H(G.Description, {
				className: "nf-field__description",
				children: t
			}),
			n ? /* @__PURE__ */ U(G.Error, {
				className: "nf-field__error",
				match: !0,
				children: [/* @__PURE__ */ H(Ut, {
					size: 16,
					filled: !0,
					className: "nf-field__error-icon"
				}), n]
			}) : /* @__PURE__ */ U(oe, { children: [
				i && /* @__PURE__ */ U(G.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: [/* @__PURE__ */ H(Ut, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), "入力してください"]
				}),
				/* @__PURE__ */ U(G.Error, {
					className: "nf-field__error",
					match: "typeMismatch",
					children: [/* @__PURE__ */ H(Ut, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), "形式を確認してください"]
				}),
				/* @__PURE__ */ U(G.Error, {
					className: "nf-field__error",
					match: "rangeUnderflow",
					children: [/* @__PURE__ */ H(Ut, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), o.min === void 0 ? "値が小さすぎます" : `${o.min}以上で入力してください`]
				}),
				/* @__PURE__ */ U(G.Error, {
					className: "nf-field__error",
					match: "rangeOverflow",
					children: [/* @__PURE__ */ H(Ut, {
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
	let { children: t, description: n, error: r, className: i, fieldClassName: a, ...o } = e, s = n !== void 0 || "error" in e, c = /* @__PURE__ */ U("label", {
		className: Q("nf-checkbox", i),
		children: [/* @__PURE__ */ H(ue.Root, {
			className: "nf-checkbox__box",
			...o,
			children: /* @__PURE__ */ U(ue.Indicator, {
				className: "nf-checkbox__indicator",
				children: [/* @__PURE__ */ H(wt, {
					className: "nf-checkbox__check",
					weight: "semibold"
				}), /* @__PURE__ */ H(Tt, {
					className: "nf-checkbox__minus",
					weight: "semibold"
				})]
			})
		}), s && o.required ? /* @__PURE__ */ U("span", { children: [t, /* @__PURE__ */ H("span", {
			className: "nf-field__required",
			"aria-hidden": "true",
			children: "*"
		})] }) : t]
	});
	return s ? /* @__PURE__ */ U(G.Root, {
		className: Q("nf-field", "nf-checkbox-field", a),
		invalid: r ? !0 : void 0,
		disabled: o.disabled,
		children: [
			c,
			n && /* @__PURE__ */ H(G.Description, {
				className: "nf-field__description nf-checkbox-field__text",
				children: n
			}),
			r && /* @__PURE__ */ U(G.Error, {
				className: "nf-field__error nf-checkbox-field__text",
				match: !0,
				children: [/* @__PURE__ */ H(Ut, {
					size: 16,
					filled: !0,
					className: "nf-field__error-icon"
				}), r]
			})
		]
	}) : c;
}
// src/components/_shared/useRevealOnTab.ts
var Un = (e) => parseFloat(e) || 0;
function Wn(e) {
	let t = getComputedStyle(e), n = e.offsetHeight + Un(t.scrollMarginTop) + Un(t.scrollMarginBottom), r = e.ownerDocument.documentElement;
	for (let t = e.parentElement; t; t = t.parentElement) {
		let i = getComputedStyle(t);
		if ((t === r || /auto|scroll|hidden/.test(i.overflowY)) && t !== e.ownerDocument.body && n > t.clientHeight - Un(i.scrollPaddingTop) - Un(i.scrollPaddingBottom)) return !1;
	}
	return !0;
}
function Gn(e) {
	L(() => {
		let t = e.current;
		if (!t) return;
		let n = t.ownerDocument, r = n.defaultView ?? window, i = !1, a = !1, o = !1, s = !1, c = 0, l = 0, u = (e) => {
			o = !1, e.key === "Tab" && (i = !0, clearTimeout(c), c = window.setTimeout(() => {
				i = !1;
			}));
		}, d = (e) => {
			e.target === r && (e.type === "blur" ? s = n.activeElement === t : (a = !s, s = !1, window.setTimeout(() => {
				a = !1;
			})));
		}, f = () => {
			o = a && !i, i && h();
		}, p = () => {
			o = !1;
		}, m = (e) => {
			o && e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey && h(), o = !1;
		}, h = () => {
			cancelAnimationFrame(l), l = requestAnimationFrame(() => {
				n.activeElement === t && Wn(t) && t.scrollIntoView({
					block: "nearest",
					inline: "nearest",
					behavior: "instant"
				});
			});
		};
		return n.addEventListener("keydown", u, !0), n.addEventListener("keyup", m, !0), n.addEventListener("pointerdown", p, !0), r.addEventListener("focus", d), r.addEventListener("blur", d), t.addEventListener("focus", f), t.addEventListener("blur", p), () => {
			n.removeEventListener("keydown", u, !0), n.removeEventListener("keyup", m, !0), n.removeEventListener("pointerdown", p, !0), r.removeEventListener("focus", d), r.removeEventListener("blur", d), t.removeEventListener("focus", f), t.removeEventListener("blur", p), clearTimeout(c), cancelAnimationFrame(l);
		};
	}, [e]);
}
// src/components/Textarea/Textarea.tsx
var Kn = typeof window > "u" ? () => {} : z;
function qn({ label: e, description: t, error: n, className: r, required: i, disabled: a, rows: o = 3, autoResize: s, maxRows: c, showCount: l, maxLength: u, value: d, defaultValue: f, onChange: p, style: m, ...h }) {
	let g = B(null), [_, v] = V(() => (f ?? "").length), y = d === void 0 ? _ : d.length, b = ne(() => {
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
	Kn(b, [b, d]), Gn(g);
	let x = (e) => {
		v(e.currentTarget.value.length), b(), p?.(e);
	}, S = l ? u === void 0 ? `${y}文字` : `${y} / ${u}` : null;
	return /* @__PURE__ */ U(G.Root, {
		className: Q("nf-field", "nf-textarea", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ U(G.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ H("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ H(G.Control, {
				className: "nf-control nf-textarea__control",
				"data-auto-resize": s || void 0,
				render: /* @__PURE__ */ H("textarea", {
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
			/* @__PURE__ */ U("div", {
				className: "nf-textarea__footer",
				children: [/* @__PURE__ */ U("div", {
					className: "nf-textarea__messages",
					children: [t && /* @__PURE__ */ H(G.Description, {
						className: "nf-field__description",
						children: t
					}), n ? /* @__PURE__ */ U(G.Error, {
						className: "nf-field__error",
						match: !0,
						children: [/* @__PURE__ */ H(Ut, {
							size: 16,
							filled: !0,
							className: "nf-field__error-icon"
						}), n]
					}) : i && /* @__PURE__ */ U(G.Error, {
						className: "nf-field__error",
						match: "valueMissing",
						children: [/* @__PURE__ */ H(Ut, {
							size: 16,
							filled: !0,
							className: "nf-field__error-icon"
						}), "入力してください"]
					})]
				}), S && /* @__PURE__ */ H(G.Description, {
					className: "nf-field__description nf-textarea__count",
					children: S
				})]
			})
		]
	});
}
// src/components/Switch/Switch.tsx
function Jn({ children: e, description: t, placement: n = "start", className: r, ...i }) {
	let a = R(), o = `${a}-label`, s = t ? `${a}-description` : void 0;
	return /* @__PURE__ */ U("label", {
		className: Q("nf-switch", r),
		"data-placement": n,
		children: [/* @__PURE__ */ H(de.Root, {
			className: "nf-switch__track",
			"aria-labelledby": o,
			"aria-describedby": s,
			...i,
			children: /* @__PURE__ */ H(de.Thumb, { className: "nf-switch__thumb" })
		}), /* @__PURE__ */ U("span", {
			className: "nf-switch__text",
			children: [/* @__PURE__ */ H("span", {
				className: "nf-switch__label",
				id: o,
				children: e
			}), t && /* @__PURE__ */ H("span", {
				className: "nf-switch__description",
				id: s,
				children: t
			})]
		})]
	});
}
// src/components/_shared/usePortalScope.tsx
var Yn = typeof document > "u" ? () => {} : z;
function Xn(e) {
	let t = B(null), [n, r] = V({}), i = ne(() => {
		let e = t.current;
		if (!e) return;
		let n = e.closest("[data-theme]")?.getAttribute("data-theme") ?? void 0, i = e.closest("[data-mode=\"light\"],[data-mode=\"dark\"]")?.getAttribute("data-mode") ?? void 0;
		r((e) => e.theme === n && e.mode === i ? e : {
			theme: n,
			mode: i
		});
	}, []);
	return Yn(i, [i, e]), {
		anchor: /* @__PURE__ */ H("span", {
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
var Zn = 500, Qn = I(!1);
function $n({ content: e, children: t, side: n = "top", align: r = "center", sideOffset: i = 8, delay: a, closeDelay: o, open: s, defaultOpen: c, onOpenChange: l, disabled: u, className: d }) {
	let f = re(Qn), { anchor: p, read: m, portalProps: h } = Xn(s);
	return /* @__PURE__ */ U(fe.Root, {
		open: s,
		defaultOpen: c,
		onOpenChange: (e) => {
			e && m(), l?.(e);
		},
		disabled: u,
		children: [
			/* @__PURE__ */ H(fe.Trigger, {
				render: t,
				delay: a ?? (f ? void 0 : 500),
				closeDelay: o
			}),
			p,
			/* @__PURE__ */ H(fe.Portal, {
				...h,
				children: /* @__PURE__ */ H(fe.Positioner, {
					className: "nf-tooltip__positioner",
					side: n,
					align: r,
					sideOffset: i,
					collisionPadding: 8,
					children: /* @__PURE__ */ H(fe.Popup, {
						className: Q("nf-tooltip", d),
						children: e
					})
				})
			})
		]
	});
}
function er({ children: e, delay: t = 500, closeDelay: n, timeout: r }) {
	return /* @__PURE__ */ H(fe.Provider, {
		delay: t,
		closeDelay: n,
		timeout: r,
		children: /* @__PURE__ */ H(Qn.Provider, {
			value: !0,
			children: e
		})
	});
}
// src/components/Radio/Radio.tsx
function tr({ label: e, className: t, children: n, ...r }) {
	let i = R();
	return /* @__PURE__ */ U("div", {
		className: Q("nf-field", "nf-radio-group", t),
		children: [/* @__PURE__ */ H("div", {
			id: i,
			className: "nf-field__label",
			children: e
		}), /* @__PURE__ */ H(pe, {
			"aria-labelledby": i,
			className: "nf-radio-group__items",
			...r,
			children: n
		})]
	});
}
function nr({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ U("label", {
		className: Q("nf-radio", t),
		children: [/* @__PURE__ */ H(me.Root, {
			className: "nf-radio__circle",
			...n,
			children: /* @__PURE__ */ H(me.Indicator, { className: "nf-radio__dot" })
		}), e]
	});
}
// src/components/Select/Select.tsx
function rr({ label: e, items: t, placeholder: n = "選択してください", description: r, id: i, error: a, onValueChange: o, className: s, ...c }) {
	let { anchor: l, read: u, portalProps: d } = Xn();
	return /* @__PURE__ */ H(G.Root, {
		className: Q("nf-field", "nf-select", s),
		invalid: a ? !0 : void 0,
		disabled: c.disabled,
		children: /* @__PURE__ */ U(K.Root, {
			items: t,
			onValueChange: (e) => o?.(e),
			onOpenChange: (e) => {
				e && u();
			},
			...c,
			children: [
				/* @__PURE__ */ U(K.Label, {
					className: "nf-field__label",
					children: [e, c.required && /* @__PURE__ */ H("span", {
						className: "nf-field__required",
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				/* @__PURE__ */ U(K.Trigger, {
					id: i,
					className: "nf-control nf-select__trigger",
					children: [/* @__PURE__ */ H(K.Value, {
						className: "nf-select__value",
						placeholder: n
					}), /* @__PURE__ */ H(K.Icon, {
						className: "nf-select__icon",
						children: /* @__PURE__ */ H(Ot, {})
					})]
				}),
				r && /* @__PURE__ */ H(G.Description, {
					className: "nf-field__description",
					children: r
				}),
				a ? /* @__PURE__ */ U(G.Error, {
					className: "nf-field__error",
					match: !0,
					children: [/* @__PURE__ */ H(Ut, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), a]
				}) : c.required && /* @__PURE__ */ U(G.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: [/* @__PURE__ */ H(Ut, {
						size: 16,
						filled: !0,
						className: "nf-field__error-icon"
					}), "選択してください"]
				}),
				l,
				/* @__PURE__ */ H(K.Portal, {
					...d,
					children: /* @__PURE__ */ H(K.Positioner, {
						className: "nf-select__positioner",
						positionMethod: "fixed",
						sideOffset: 4,
						alignItemWithTrigger: !1,
						children: /* @__PURE__ */ H(K.Popup, {
							className: "nf-select__popup",
							children: /* @__PURE__ */ H(K.List, {
								className: "nf-select__list",
								children: t.map((e) => /* @__PURE__ */ U(K.Item, {
									value: e.value,
									disabled: e.disabled,
									className: "nf-select__item",
									children: [/* @__PURE__ */ H(K.ItemIndicator, {
										className: "nf-select__item-indicator",
										children: /* @__PURE__ */ H(wt, {})
									}), /* @__PURE__ */ H(K.ItemText, { children: e.label })]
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
var ir = {
	info: "お知らせ",
	success: "完了",
	warning: "注意",
	error: "エラー"
}, ar = {
	info: Bt,
	success: Vt,
	warning: Ht,
	error: Ut
};
function or({ tone: e, label: t, className: n }) {
	let r = ar[e];
	return /* @__PURE__ */ H(r, {
		size: 20,
		filled: !0,
		className: n,
		label: t ?? ir[e],
		"data-tone-icon": ""
	});
}
var sr = (e) => e === "off" ? void 0 : e;
// src/components/Alert/Alert.tsx
function cr({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, id: o, className: s }) {
	return /* @__PURE__ */ U("div", {
		id: o,
		className: Q("nf-alert", s),
		"data-tone": e,
		role: sr(i),
		children: [/* @__PURE__ */ H(or, {
			tone: e,
			label: a,
			className: "nf-alert__icon"
		}), /* @__PURE__ */ U("div", {
			className: "nf-alert__content",
			children: [
				t && /* @__PURE__ */ H("p", {
					className: "nf-alert__title",
					children: t
				}),
				n && /* @__PURE__ */ H("div", {
					className: "nf-alert__body",
					children: n
				}),
				r && /* @__PURE__ */ H("div", {
					className: "nf-alert__action",
					children: r
				})
			]
		})]
	});
}
// src/components/Alert/ErrorSummary.tsx
function lr(e) {
	let t = document.getElementById(e);
	if (!t) return !1;
	if (t.getAttribute("aria-hidden") === "true") {
		let e = t.parentElement?.querySelector("[role=\"checkbox\"], [role=\"switch\"], [role=\"radio\"]");
		e && (t = e);
	}
	return t.focus({ preventScroll: !0 }), (t.closest(".nf-field, .nf-checkbox") ?? t).scrollIntoView({ block: "center" }), !0;
}
function ur({ title: e, errors: t, focusKey: n, autoFocus: r = !0, className: i }) {
	let a = B(null), o = R();
	if (L(() => {
		let e = a.current;
		r && t.length !== 0 && e && (e.focus({ preventScroll: !0 }), e.scrollIntoView({ block: Wn(e) ? "nearest" : "start" }));
	}, [
		r,
		n,
		t.length > 0
	]), t.length === 0) return null;
	let s = (e, t) => {
		lr(t) && e.preventDefault();
	};
	return /* @__PURE__ */ U("div", {
		ref: a,
		className: Q("nf-alert", "nf-error-summary", i),
		"data-tone": "error",
		tabIndex: -1,
		role: "group",
		"aria-labelledby": o,
		children: [/* @__PURE__ */ H(or, {
			tone: "error",
			label: "",
			className: "nf-alert__icon"
		}), /* @__PURE__ */ U("div", {
			className: "nf-alert__content",
			children: [/* @__PURE__ */ U("p", {
				className: "nf-alert__title",
				id: o,
				children: [/* @__PURE__ */ U("span", {
					className: "nf-visually-hidden",
					children: [ir.error, "："]
				}), e ?? `入力内容を確認してください（${t.length}件）`]
			}), /* @__PURE__ */ H("ul", {
				className: "nf-error-summary__list",
				role: "list",
				children: t.map((e) => /* @__PURE__ */ H("li", { children: /* @__PURE__ */ H("a", {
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
function dr({ className: e, ...t }) {
	return /* @__PURE__ */ H(se, {
		...t,
		className: Q("nf-tone-action", e)
	});
}
// src/components/Banner/Banner.tsx
function fr({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, closable: o = !0, closeLabel: s = "閉じる", open: c, defaultOpen: l = !0, onOpenChange: u, finalFocus: d, className: f }) {
	let p = B(null), [m, h] = V(l), [g, _] = V(!1), v = c ?? m, y = B(v), b = v && !y.current;
	return v ? /* @__PURE__ */ H("div", {
		ref: p,
		className: Q("nf-banner", f),
		"data-tone": e,
		"data-entering": b || void 0,
		"data-ending-style": g || void 0,
		role: sr(i),
		children: /* @__PURE__ */ H("div", {
			className: "nf-banner__clip",
			children: /* @__PURE__ */ U("div", {
				className: "nf-banner__inner",
				children: [
					/* @__PURE__ */ H(or, {
						tone: e,
						label: a,
						className: "nf-banner__icon"
					}),
					/* @__PURE__ */ U("div", {
						className: "nf-banner__content",
						children: [/* @__PURE__ */ U("div", {
							className: "nf-banner__message",
							children: [t && /* @__PURE__ */ H("strong", {
								className: "nf-banner__title",
								children: t
							}), n]
						}), r && /* @__PURE__ */ H("div", {
							className: "nf-banner__action",
							children: r
						})]
					}),
					o && /* @__PURE__ */ H("button", {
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
						children: /* @__PURE__ */ H(Et, { size: 20 })
					})
				]
			})
		})
	}) : (y.current = !1, null);
}
// src/components/Toast/toastAvoid.ts
var pr = "data-nf-toast-avoid", mr = (e) => parseFloat(e) || 0;
function hr(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n) return {
		bottom: 0,
		right: 0
	};
	let r = t.documentElement.clientWidth, i = n.innerHeight, a = n.getComputedStyle(e), o = mr(a.getPropertyValue("--_edge")), s = mr(a.getPropertyValue("--nf-toast-width")), c = mr(a.getPropertyValue("--nf-toast-beside-min-width")), l = a.getPropertyValue("--_centred").trim() === "1", u = [...t.querySelectorAll(`[${pr}]`)].filter((e) => !e.closest("[data-ending-style]")), d = 0;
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
var gr = `[${pr}]`;
function _r(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n || typeof MutationObserver > "u") return () => {};
	let r = "", i = 0, a = ({ bottom: t, right: n }) => {
		let i = `${t}/${n}`;
		i !== r && (r = i, e.style.setProperty("--nf-toast-inset-bottom", `${t}px`), e.style.setProperty("--nf-toast-inset-right", `${n}px`), e.toggleAttribute("data-lifted", t > 0));
	}, o = () => {
		a(hr(e)), i = n.requestAnimationFrame(o);
	}, s = () => {
		let e = t.querySelector(gr) !== null;
		e && !i && o(), !e && i && (n.cancelAnimationFrame(i), i = 0, a({
			bottom: 0,
			right: 0
		}));
	}, c = new MutationObserver(s);
	return c.observe(t.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: [pr]
	}), s(), () => {
		c.disconnect(), n.cancelAnimationFrame(i), i = 0;
	};
}
// src/components/Toast/Toast.tsx
var vr = {
	success: 4e3,
	info: 5e3,
	warning: 7e3,
	error: 1e4
}, yr = 20, br = 80, xr = 15e3, Sr = 40, Cr = 6e3, wr = ({ tone: e = "info", live: t, action: n }) => t === "alert" || e === "error" && !!n, Tr = (e) => e == null || e === !1 ? 0 : typeof e == "string" || typeof e == "number" ? String(e).length : Sr;
function Er({ tone: e = "info", title: t, description: n, action: r, live: i }) {
	if (wr({
		tone: e,
		live: i,
		action: r
	})) return 0;
	let a = Tr(t) + Tr(n);
	return Math.min(xr, vr[e] + Math.max(0, a - yr) * br) + (r ? Cr : 0);
}
function Dr(e, t, n, r) {
	let i = t.tone ?? r?.data?.tone ?? "info", a = { type: i };
	"title" in t && (a.title = t.title), "description" in t && (a.description = t.description), "live" in t && (a.priority = t.live === "alert" ? "high" : "low"), "onClose" in t && (a.onClose = t.onClose);
	let { action: o } = t;
	"action" in t && (a.actionProps = o ? {
		children: o.label,
		onClick: () => {
			o.onClick(), o.close !== !1 && n(e);
		}
	} : void 0);
	let s = t.live ?? r?.data?.live ?? "status", c = "action" in t ? !!o : r?.data?.hasAction ?? !1, l = c ? {} : void 0, u = wr({
		tone: i,
		live: s,
		action: l
	});
	return u ? a.timeout = 0 : t.timeout === void 0 ? (!r || "title" in t || "description" in t || "tone" in t || "action" in t || "live" in t) && (a.timeout = Er({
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
var Or = 0, kr = /* @__PURE__ */ new Map();
function Ar(e) {
	let t = (t) => e().close(t), n = (e, t) => {
		let n = {
			...kr.get(e),
			...t,
			id: e
		}, r = () => kr.delete(e);
		return kr.set(e, n), {
			...t,
			onRemove: r
		};
	}, r = ((r) => {
		Or += 1;
		let i = r.id ?? `nf-toast-${Or}`;
		kr.delete(i);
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
			...n(i, Dr(i, a, t))
		}), i;
	});
	return r.close = t, r.update = (r, i) => e().update(r, n(r, Dr(r, i, t, kr.get(r)))), r;
}
var jr = /* @__PURE__ */ new WeakMap();
function Mr() {
	let e = he.createToastManager(), t = Ar(() => e);
	return jr.set(t, e), t;
}
var Nr = Mr();
function Pr() {
	let e = he.useToastManager(), t = ie(() => ({ current: e }), []);
	return t.current = e, ie(() => Ar(() => t.current), [t]);
}
function Fr({ children: e, limit: t = 3, toaster: n = Nr, label: r = "通知", closeLabel: i = "閉じる", className: a }) {
	return /* @__PURE__ */ U(he.Provider, {
		limit: t,
		toastManager: jr.get(n),
		children: [e, /* @__PURE__ */ H(Ir, {
			label: r,
			closeLabel: i,
			className: a
		})]
	});
}
function Ir({ label: e, closeLabel: t, className: n }) {
	let { toasts: r, close: i } = he.useToastManager(), { anchor: a, read: o, portalProps: s } = Xn(r.length > 0);
	L(o, [o, r.length]), L(() => {
		for (let e of r) e.limited && !e.data?.sticky && e.transitionStatus !== "ending" && i(e.id);
	}, [r, i]);
	let [c, l] = V(null), u = r.length > 0;
	return L(() => c && u ? _r(c) : void 0, [c, u]), /* @__PURE__ */ U(oe, { children: [a, /* @__PURE__ */ H(he.Portal, {
		...s,
		children: /* @__PURE__ */ H(he.Viewport, {
			ref: l,
			className: Q("nf-toast-viewport", n),
			"aria-label": e,
			children: r.map((e) => /* @__PURE__ */ H(Lr, {
				toast: e,
				closeLabel: t
			}, e.id))
		})
	})] });
}
function Lr({ toast: e, closeLabel: t }) {
	let n = e.data?.tone ?? "info";
	return /* @__PURE__ */ H(he.Root, {
		toast: e,
		className: "nf-toast",
		"data-tone": n,
		swipeDirection: ["down", "right"],
		children: /* @__PURE__ */ U(he.Content, {
			className: "nf-toast__content",
			children: [
				/* @__PURE__ */ H(or, {
					tone: n,
					label: e.data?.toneLabel,
					className: "nf-toast__icon"
				}),
				/* @__PURE__ */ U("div", {
					className: "nf-toast__text",
					children: [
						e.title != null && /* @__PURE__ */ H(he.Title, { className: "nf-toast__title" }),
						e.description != null && /* @__PURE__ */ H(he.Description, { className: "nf-toast__description" }),
						e.actionProps && /* @__PURE__ */ H("div", {
							className: "nf-toast__actions",
							children: /* @__PURE__ */ H(he.Action, { className: "nf-tone-action nf-toast__action" })
						})
					]
				}),
				/* @__PURE__ */ H(he.Close, {
					className: "nf-toast__close",
					"aria-label": t,
					children: /* @__PURE__ */ H(Et, {})
				})
			]
		})
	});
}
// src/components/Accordion/Accordion.tsx
function Rr({ className: e, ...t }) {
	return /* @__PURE__ */ H(ge.Root, {
		className: Q("nf-accordion", e),
		...t
	});
}
function zr({ title: e, children: t, className: n, headingLevel: r = 3, ...i }) {
	let a = `h${r}`;
	return /* @__PURE__ */ U(ge.Item, {
		className: Q("nf-accordion__item", n),
		...i,
		children: [/* @__PURE__ */ H(ge.Header, {
			className: "nf-accordion__header",
			render: /* @__PURE__ */ H(a, {}),
			children: /* @__PURE__ */ U(ge.Trigger, {
				className: "nf-accordion__trigger",
				children: [/* @__PURE__ */ H("span", { children: e }), /* @__PURE__ */ H(Ot, { className: "nf-accordion__icon" })]
			})
		}), /* @__PURE__ */ H(ge.Panel, {
			className: "nf-accordion__panel",
			children: /* @__PURE__ */ H("div", {
				className: "nf-accordion__content",
				children: t
			})
		})]
	});
}
// src/components/Tabs/Tabs.tsx
function Br({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, className: i, ...a }) {
	return /* @__PURE__ */ U(_e.Root, {
		className: Q("nf-tabs", i),
		value: t,
		defaultValue: n,
		onValueChange: (e) => r?.(e),
		children: [/* @__PURE__ */ U(_e.List, {
			className: "nf-tabs__list",
			"aria-label": a["aria-label"],
			children: [e.map((e) => /* @__PURE__ */ H(_e.Tab, {
				value: e.value,
				disabled: e.disabled,
				className: "nf-tabs__tab",
				children: e.label
			}, e.value)), /* @__PURE__ */ H(_e.Indicator, { className: "nf-tabs__indicator" })]
		}), e.map((e) => /* @__PURE__ */ H(_e.Panel, {
			value: e.value,
			className: "nf-tabs__panel",
			children: e.content
		}, e.value))]
	});
}
var Vr = I(!1);
function Hr({ value: e, defaultValue: t, onValueChange: n, className: r, children: i }) {
	return /* @__PURE__ */ H(_e.Root, {
		className: Q("nf-tabs", r),
		value: e,
		defaultValue: t,
		onValueChange: (e) => n?.(e),
		children: /* @__PURE__ */ H(Vr.Provider, {
			value: !0,
			children: i
		})
	});
}
function Ur({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, controls: i, className: a, ...o }) {
	let s = re(Vr), c = /* @__PURE__ */ U(_e.List, {
		className: Q("nf-tabs__list", a),
		...o,
		children: [e.map((e) => /* @__PURE__ */ H(_e.Tab, {
			value: e.value,
			disabled: e.disabled,
			className: "nf-tabs__tab",
			...!s && i ? { "aria-controls": i } : null,
			children: e.label
		}, e.value)), /* @__PURE__ */ H(_e.Indicator, { className: "nf-tabs__indicator" })]
	});
	return s ? c : /* @__PURE__ */ H(_e.Root, {
		className: "nf-tabs",
		"data-standalone": "",
		value: t,
		defaultValue: t === void 0 ? n : void 0,
		onValueChange: (e) => r?.(e),
		children: c
	});
}
function Wr({ value: e, keepMounted: t, inset: n = !0, className: r, children: i }) {
	return /* @__PURE__ */ H(_e.Panel, {
		value: e,
		keepMounted: t,
		className: Q("nf-tabs__panel", r),
		"data-inset": n ? void 0 : "false",
		children: i
	});
}
// src/components/Dialog/Dialog.tsx
var Gr = q.Close;
function Kr({ trigger: e, title: t, description: n, children: r, footer: i, size: a = "m", open: o, defaultOpen: s, onOpenChange: c, onOpenChangeComplete: l }) {
	let { anchor: u, read: d, portalProps: f } = Xn(o), p = R();
	return /* @__PURE__ */ U(q.Root, {
		open: o,
		defaultOpen: s,
		onOpenChange: (e) => {
			e && d(), c?.(e);
		},
		onOpenChangeComplete: l,
		children: [
			e && /* @__PURE__ */ H(q.Trigger, { render: e }),
			u,
			/* @__PURE__ */ U(q.Portal, {
				...f,
				children: [/* @__PURE__ */ H(q.Backdrop, {
					className: "nf-dialog__backdrop",
					"data-size": a
				}), /* @__PURE__ */ U(q.Popup, {
					className: "nf-dialog__popup",
					"data-size": a,
					children: [
						/* @__PURE__ */ H(q.Title, {
							id: p,
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ H(q.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ H(qr, {
							labelledBy: p,
							children: r
						}),
						/* @__PURE__ */ H("div", {
							className: "nf-dialog__footer",
							[pr]: "band",
							children: i ?? /* @__PURE__ */ H(q.Close, {
								render: /* @__PURE__ */ H(zn, { variant: "secondary" }),
								children: "閉じる"
							})
						}),
						/* @__PURE__ */ H(q.Close, {
							className: "nf-dialog__close",
							"aria-label": "閉じる",
							children: /* @__PURE__ */ H(Et, {})
						})
					]
				})]
			})
		]
	});
}
function qr({ labelledBy: e, children: t }) {
	let n = B(null), [r, i] = V(!1);
	return L(() => {
		let e = n.current;
		if (!e) return;
		let t = () => i(e.scrollHeight > e.clientHeight + 1);
		t();
		let r = new ResizeObserver(t);
		r.observe(e);
		for (let t of e.children) r.observe(t);
		return () => r.disconnect();
	}, []), /* @__PURE__ */ H("div", {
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
function Jr({ trigger: e, title: t, description: n, children: r, confirmLabel: i, cancelLabel: a = "キャンセル", onConfirm: o, tone: s = "destructive", size: c = "s", open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f }) {
	let p = B(null), { anchor: m, read: h, portalProps: g } = Xn(l);
	return /* @__PURE__ */ U(J.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e && h(), d?.(e);
		},
		onOpenChangeComplete: f,
		children: [
			e && /* @__PURE__ */ H(J.Trigger, { render: e }),
			m,
			/* @__PURE__ */ U(J.Portal, {
				...g,
				children: [/* @__PURE__ */ H(J.Backdrop, {
					className: "nf-dialog__backdrop",
					"data-size": c
				}), /* @__PURE__ */ U(J.Popup, {
					className: "nf-dialog__popup nf-confirm-dialog",
					"data-size": c,
					"data-tone": s,
					initialFocus: p,
					children: [
						/* @__PURE__ */ H(J.Title, {
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ H(J.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ H("div", {
							className: "nf-dialog__body",
							children: r
						}),
						/* @__PURE__ */ U("div", {
							className: "nf-dialog__footer",
							[pr]: "band",
							children: [/* @__PURE__ */ H(J.Close, {
								ref: p,
								render: /* @__PURE__ */ H(zn, { variant: "secondary" }),
								children: a
							}), /* @__PURE__ */ H(J.Close, {
								render: /* @__PURE__ */ H(zn, { className: "nf-confirm-dialog__confirm" }),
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
function Yr(e, t = (e) => e, n = []) {
	L(() => {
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
var Xr = ve.Close, Zr = `(min-width: ${_.tablet})`, Qr = {
	half: .5,
	full: 1
}, $r = [Qr.half, Qr.full], ei = (e) => {
	let t = window.matchMedia(Zr);
	return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}, ti = () => ae(ei, () => window.matchMedia(Zr).matches, () => !1);
function ni({ trigger: e, title: t, description: n, children: r, footer: i, side: a = "auto", detent: o, defaultDetent: s = "half", onDetentChange: c, open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f, closeLabel: p = "閉じる", expandLabel: m = "全体に広げる", collapseLabel: h = "半分に戻す", className: g }) {
	let { anchor: _, read: v, portalProps: y } = Xn(l), b = ti(), x = a === "auto" ? b ? "right" : "bottom" : a, S = x === "bottom", [C, w] = V(s), T = o ?? C, E = ne((e) => {
		o === void 0 && w(e), c?.(e);
	}, [o, c]), [D, O] = V(!1), k = R(), [A, ee] = V(null), [j, M] = V(!1), [te, N] = V(null);
	return Yr(te, void 0, [t]), L(() => {
		if (!A) return;
		let e = () => M(A.scrollHeight > A.clientHeight + 1);
		e();
		let t = new ResizeObserver(e);
		t.observe(A);
		for (let e of A.children) t.observe(e);
		return () => t.disconnect();
	}, [
		A,
		r,
		n
	]), /* @__PURE__ */ U(ve.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e ? (v(), o === void 0 && w(s)) : O(!1), d?.(e);
		},
		onOpenChangeComplete: (e) => {
			O(e), f?.(e);
		},
		swipeDirection: S ? "down" : "right",
		snapPoints: S ? $r : void 0,
		snapPoint: Qr[T],
		onSnapPointChange: (e) => {
			e === Qr.half ? E("half") : e === Qr.full && E("full");
		},
		children: [
			e && /* @__PURE__ */ H(ve.Trigger, { render: e }),
			_,
			/* @__PURE__ */ U(ve.Portal, {
				...y,
				children: [/* @__PURE__ */ H(ve.Backdrop, { className: "nf-sheet__backdrop" }), /* @__PURE__ */ H(ve.Viewport, {
					className: "nf-sheet__viewport",
					"data-side": x,
					children: /* @__PURE__ */ U(ve.Popup, {
						className: g ? `nf-sheet ${g}` : "nf-sheet",
						"data-side": x,
						"data-detent": S ? T : void 0,
						"data-entered": D || void 0,
						[pr]: S ? void 0 : "side",
						children: [
							S && /* @__PURE__ */ H("div", {
								className: "nf-sheet__grabber",
								"aria-hidden": "true",
								children: /* @__PURE__ */ H("span", { className: "nf-sheet__grabber-bar" })
							}),
							/* @__PURE__ */ U("div", {
								className: "nf-sheet__header",
								children: [/* @__PURE__ */ H(ve.Title, {
									ref: N,
									id: k,
									className: "nf-sheet__title",
									children: t
								}), /* @__PURE__ */ U("div", {
									className: "nf-sheet__tools",
									children: [S && /* @__PURE__ */ H("button", {
										type: "button",
										className: "nf-sheet__tool",
										"aria-label": T === "half" ? m : h,
										onClick: () => E(T === "half" ? "full" : "half"),
										children: H(T === "half" ? fn : pn, {})
									}), /* @__PURE__ */ H(ve.Close, {
										className: "nf-sheet__tool",
										"aria-label": p,
										children: /* @__PURE__ */ H(Et, {})
									})]
								})]
							}),
							/* @__PURE__ */ U(ve.Content, {
								ref: ee,
								className: "nf-sheet__content",
								tabIndex: j ? 0 : void 0,
								role: j ? "region" : void 0,
								"aria-labelledby": j ? k : void 0,
								children: [n && /* @__PURE__ */ H(ve.Description, {
									className: "nf-sheet__description",
									children: n
								}), r && /* @__PURE__ */ H("div", {
									className: "nf-sheet__body",
									children: r
								})]
							}),
							i && /* @__PURE__ */ H("div", {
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
var ri = I({ placement: "bar" });
function ii(e) {
	return e.current === "location" ? "location" : e.current ? "page" : e.items?.some((e) => e.current) ? "true" : void 0;
}
function ai({ item: e, onNavigate: t }) {
	return /* @__PURE__ */ H(ye.Link, {
		className: "nf-navigation__link",
		href: e.href,
		render: e.render,
		active: e.current === !0,
		"aria-current": ii(e),
		onClick: t,
		children: e.label
	});
}
function oi({ items: e, className: t, "aria-label": n = "メイン" }) {
	let { placement: r, onNavigate: i } = re(ri), a = r === "drawer";
	return /* @__PURE__ */ H(ye.Root, {
		className: Q("nf-navigation", t),
		"data-placement": r,
		orientation: a ? "vertical" : "horizontal",
		"aria-label": n,
		children: /* @__PURE__ */ H(ye.List, {
			className: "nf-navigation__list",
			children: e.map((e) => /* @__PURE__ */ U(ye.Item, {
				className: "nf-navigation__item",
				children: [/* @__PURE__ */ H(ai, {
					item: e,
					onNavigate: i
				}), a && !!e.items?.length && /* @__PURE__ */ H("ul", {
					className: "nf-navigation__sublist",
					children: e.items.map((e) => /* @__PURE__ */ H("li", {
						className: "nf-navigation__subitem",
						children: /* @__PURE__ */ H(ai, {
							item: e,
							onNavigate: i
						})
					}, e.href))
				})]
			}, e.href))
		})
	});
}
// src/components/_shared/useAnchorFocus.ts
var si = "a[href], button, input, select, textarea, summary, [tabindex]", ci = "section, article, aside", li = "h1, h2, h3, h4, h5, h6";
function ui(e) {
	if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
	let t = e.target instanceof Element ? e.target.closest("a[href]") : null;
	if (!t || t.target && t.target !== "_self") return null;
	let n = new URL(t.href, window.location.href), r = window.location;
	if (n.hash.length < 2 || n.origin !== r.origin || n.pathname !== r.pathname || n.search !== r.search) return null;
	let i = n.hash.slice(1);
	try {
		i = decodeURIComponent(i);
	} catch {}
	let a = document.getElementById(i);
	return a && a.getClientRects().length > 0 ? a : null;
}
function di(e) {
	if (e.matches(si) || !e.matches(ci)) return e;
	let t = e.getAttribute("aria-labelledby")?.trim().split(/\s+/)[0], n = t ? document.getElementById(t) : null;
	return n && e.contains(n) ? n : e.querySelector(li) ?? e;
}
function fi() {
	let e = B(null);
	return {
		onClickCapture: (t) => {
			e.current = ui(t);
		},
		take: () => {
			let t = e.current;
			return e.current = null, t?.isConnected ? (queueMicrotask(() => {
				let e = di(t);
				e.matches(si) || (e.setAttribute("tabindex", "-1"), e.addEventListener("blur", () => e.removeAttribute("tabindex"), { once: !0 })), e.focus({ preventScroll: !0 });
			}), !0) : !1;
		}
	};
}
// src/components/Header/Header.moss.tsx
function pi({ material: e, logo: t, navigation: n, actions: r, skipTo: i, skipLabel: a = "本文へスキップ", className: o }) {
	return /* @__PURE__ */ U("header", {
		className: Q("nf-header-moss", o),
		"data-variant": "moss",
		"data-material": e || void 0,
		children: [i && /* @__PURE__ */ H("a", {
			className: "nf-header-moss__skip",
			href: i,
			children: a
		}), /* @__PURE__ */ U("div", {
			className: "nf-header-moss__inner",
			children: [
				/* @__PURE__ */ H("div", {
					className: "nf-header-moss__logo",
					children: t
				}),
				n && /* @__PURE__ */ H(ri.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ H("div", {
						className: "nf-header-moss__nav",
						children: n
					})
				}),
				r && /* @__PURE__ */ H("div", {
					className: "nf-header-moss__actions",
					children: r
				})
			]
		})]
	});
}
function mi(e) {
	return (t) => {
		t.target instanceof Element && t.target.closest("label, input, select, textarea, [role=\"switch\"], [role=\"checkbox\"], [role=\"radio\"]") || e();
	};
}
// src/components/Header/Header.ocean.tsx
var hi = 4;
function gi({ surface: e = "default", logo: t, navigation: n, menuButton: r = "label", menuButtonVariant: i = "outlined", drawerActions: a, skipTo: o, skipLabel: s = "本文へスキップ", menuLabel: c = "メニュー", closeLabel: l = "閉じる", className: u, menuClassName: d }) {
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
	}, [_, v] = V(!1), { anchor: y, read: b, portalProps: x } = Xn(_), S = fi(), C = B(null), w = B(null), [T, E] = V(null);
	Yr(T, (e) => e.firstElementChild, [t]);
	let [D, O] = V(null), k = () => {
		let e = w.current?.getBoundingClientRect(), t = !!e && e.width > 0 && e.top >= 0 && e.left >= 0 && e.bottom <= window.innerHeight && e.right <= document.documentElement.clientWidth;
		O(t ? {
			top: e.top,
			left: e.left,
			width: e.width
		} : null);
	}, A = (e) => {
		e && (b(), window.scrollTo({
			top: window.scrollY,
			left: window.scrollX,
			behavior: "instant"
		}), k()), v(e);
	};
	L(() => {
		if (_) return window.addEventListener("resize", k), () => window.removeEventListener("resize", k);
	}, [_]);
	let [ee, j] = V(!1), [M, te] = V(!1);
	L(() => {
		let e = window.scrollY, t = 0, n = () => {
			t = 0;
			let n = window.scrollY, r = C.current?.offsetHeight ?? 0;
			te(n > window.innerHeight - r), n <= r ? (j(!1), e = n) : Math.abs(n - e) < hi || (j(n > e), e = n);
		}, r = () => {
			t ||= requestAnimationFrame(n);
		};
		return n(), window.addEventListener("scroll", r, { passive: !0 }), () => {
			cancelAnimationFrame(t), window.removeEventListener("scroll", r);
		};
	}, []);
	let N = {
		placement: "drawer",
		onNavigate: () => v(!1)
	};
	return /* @__PURE__ */ U("header", {
		ref: C,
		className: Q("nf-header", "nf-header-ocean", u),
		"data-menu": "always",
		"data-hidden": ee && !_ || void 0,
		"data-surface": e === "default" ? void 0 : e,
		"data-under": M || void 0,
		children: [o && /* @__PURE__ */ H("a", {
			className: "nf-header__skip",
			href: o,
			children: s
		}), /* @__PURE__ */ U("div", {
			className: "nf-container nf-header-ocean__inner",
			children: [/* @__PURE__ */ H("div", {
				ref: E,
				className: "nf-header__logo",
				children: t
			}), n && /* @__PURE__ */ U(q.Root, {
				open: _,
				onOpenChange: A,
				children: [
					/* @__PURE__ */ U(q.Trigger, {
						ref: w,
						className: "nf-header__menu-button",
						...h,
						children: [/* @__PURE__ */ H(Dt, { size: m }), !f && /* @__PURE__ */ H("span", {
							className: "nf-header__menu-label",
							children: c
						})]
					}),
					y,
					/* @__PURE__ */ H(q.Portal, {
						...x,
						children: /* @__PURE__ */ U(q.Popup, {
							className: Q("nf-header__menu", d),
							"data-variant": "ocean",
							finalFocus: () => !S.take(),
							onClickCapture: S.onClickCapture,
							children: [/* @__PURE__ */ U("div", {
								className: "nf-container nf-header__menu-head",
								children: [/* @__PURE__ */ H(q.Title, {
									className: "nf-header__menu-title",
									children: c
								}), /* @__PURE__ */ U(q.Close, {
									className: "nf-header__menu-button",
									...g,
									"data-spot": D ? "" : void 0,
									style: D ? {
										"--_spot-top": `${D.top}px`,
										"--_spot-left": `${D.left}px`,
										"--_spot-width": `${D.width}px`
									} : void 0,
									children: [/* @__PURE__ */ H(Et, { size: m }), !f && /* @__PURE__ */ H("span", {
										className: "nf-header__menu-label",
										children: l
									})]
								})]
							}), /* @__PURE__ */ U("div", {
								className: "nf-container nf-header__menu-body",
								children: [/* @__PURE__ */ H(ri.Provider, {
									value: N,
									children: n
								}), a && /* @__PURE__ */ H("div", {
									className: "nf-header__menu-actions",
									onClick: mi(() => v(!1)),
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
function _i(e, t) {
	let { menu: n, actions: r, drawerActions: i, navigation: a } = t;
	return e !== "mist" || !a ? {
		menu: n,
		actions: r,
		drawerActions: i
	} : {
		menu: "always",
		actions: void 0,
		drawerActions: r || i ? /* @__PURE__ */ U(oe, { children: [r, i] }) : void 0
	};
}
var vi = 4;
function yi(e, t) {
	L(() => {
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
			else if (Math.abs(e - r) > vi) n.toggleAttribute("data-away", e > r);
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
var bi = `(min-width: ${_.pc})`, xi = typeof document > "u" ? L : z;
function Si(e) {
	let t = a("Header", e.variant, "standard");
	return H(t === "moss" ? pi : t === "ocean" ? gi : Ci, { ...e });
}
function Ci({ variant: e, material: t, surface: n = "default", logo: r, navigation: i, menu: o = "responsive", menuButton: s = "label", menuButtonVariant: c = "outlined", menuIcon: l = "lines", actions: u, drawerActions: d, skipTo: f, skipLabel: p = "本文へスキップ", menuLabel: m = "メニュー", closeLabel: h = "閉じる", className: g, menuClassName: _ }) {
	let v = a("Header", e, "standard"), y = v === "standard" && n !== "default";
	({menu: o, actions: u, drawerActions: d} = _i(v, {
		menu: o,
		actions: u,
		drawerActions: d,
		navigation: i
	}));
	let b = o === "always", x = o === "both", S = l === "horizon", C = s === "icon", w = c === "outlined" ? void 0 : c, T = C && w ? 24 : 20, E = S ? "horizon" : void 0, D = {
		"data-look": w,
		"data-glyph": E,
		...C ? {
			"data-icon": "",
			"aria-label": m
		} : {}
	}, O = {
		"data-look": w,
		"data-glyph": E,
		...C ? {
			"data-icon": "",
			"aria-label": h
		} : {}
	}, [k, A] = V(!1), { anchor: ee, read: j, portalProps: M } = Xn(k), te = B(null), [N, P] = V(null);
	Yr(N, (e) => e.firstElementChild, [r]);
	let [F, I] = V(null), ne = () => {
		let e = te.current?.getBoundingClientRect(), t = !!e && e.width > 0 && e.top >= 0 && e.left >= 0 && e.bottom <= window.innerHeight && e.right <= document.documentElement.clientWidth;
		I(t ? {
			top: e.top,
			left: e.left
		} : null);
	}, re = (e) => {
		e && (j(), b && (window.scrollTo({
			top: window.scrollY,
			left: window.scrollX,
			behavior: "instant"
		}), ne())), A(e);
	};
	L(() => {
		if (k && b) return window.addEventListener("resize", ne), () => window.removeEventListener("resize", ne);
	}, [k, b]);
	let R = B(null);
	yi(R, v === "mist");
	let z = B(null), [ie, ae] = V(!1), se = B(!1);
	se.current = ie;
	let W = B(!1), ce = fi(), G = () => {
		if (!W.current) return !ce.take();
		W.current = !1;
		let e = R.current?.querySelector(".nf-header__nav");
		return e?.querySelector("[aria-current]") ?? e?.querySelector("a[href], button") ?? !0;
	};
	xi(() => {
		let e = R.current, t = z.current;
		if (b || !i || !e || !t) return;
		let n = window.matchMedia(bi), r = () => {
			if (!n.matches) return ae(!1);
			let e = t.getBoundingClientRect().width;
			t.setAttribute("data-measure", "");
			let r = t.getBoundingClientRect().width;
			t.removeAttribute("data-measure"), ae(r > e + .5);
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
	]), L(() => {
		if (!k || b || x) return;
		let e = window.matchMedia(bi), t = () => {
			e.matches && !se.current && (W.current = !0, A(!1));
		};
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [
		k,
		b,
		x,
		ie
	]);
	let le = {
		placement: "drawer",
		onNavigate: () => A(!1)
	}, ue = d && /* @__PURE__ */ H("div", {
		className: b ? "nf-header__menu-actions" : "nf-header__drawer-actions",
		onClick: mi(() => A(!1)),
		children: d
	});
	return /* @__PURE__ */ U("header", {
		ref: R,
		className: Q("nf-header", g),
		"data-variant": v,
		"data-material": t && !y || void 0,
		"data-surface": y ? n : void 0,
		"data-menu": b ? "always" : x ? "both" : void 0,
		"data-folded": ie || void 0,
		children: [f && /* @__PURE__ */ H("a", {
			className: "nf-header__skip",
			href: f,
			children: p
		}), /* @__PURE__ */ U("div", {
			ref: z,
			className: "nf-container nf-header__inner",
			children: [
				/* @__PURE__ */ H("div", {
					ref: P,
					className: "nf-header__logo",
					children: r
				}),
				i && !b && /* @__PURE__ */ H(ri.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ H("div", {
						className: "nf-header__nav",
						children: i
					})
				}),
				u && /* @__PURE__ */ H("div", {
					className: "nf-header__actions",
					children: u
				}),
				i && /* @__PURE__ */ U(q.Root, {
					open: k,
					onOpenChange: re,
					children: [
						/* @__PURE__ */ U(q.Trigger, {
							ref: te,
							className: "nf-header__menu-button",
							...D,
							children: [S ? /* @__PURE__ */ H(wi, {}) : /* @__PURE__ */ H(Dt, { size: T }), !C && /* @__PURE__ */ H("span", {
								className: "nf-header__menu-label",
								children: m
							})]
						}),
						ee,
						/* @__PURE__ */ H(q.Portal, {
							...M,
							children: b ? /* @__PURE__ */ U(q.Popup, {
								className: Q("nf-header__menu", _),
								"data-variant": v,
								finalFocus: G,
								onClickCapture: ce.onClickCapture,
								children: [/* @__PURE__ */ U("div", {
									className: "nf-container nf-header__menu-head",
									children: [/* @__PURE__ */ H(q.Title, {
										className: "nf-header__menu-title",
										children: m
									}), /* @__PURE__ */ U(q.Close, {
										className: "nf-header__menu-button",
										...O,
										"data-spot": F ? "" : void 0,
										style: F ? {
											"--_spot-top": `${F.top}px`,
											"--_spot-left": `${F.left}px`
										} : void 0,
										children: [S ? /* @__PURE__ */ H(wi, { close: !0 }) : /* @__PURE__ */ H(Et, { size: T }), !C && /* @__PURE__ */ H("span", {
											className: "nf-header__menu-label",
											children: h
										})]
									})]
								}), /* @__PURE__ */ U("div", {
									className: "nf-container nf-header__menu-body",
									children: [/* @__PURE__ */ H(ri.Provider, {
										value: le,
										children: i
									}), ue]
								})]
							}) : /* @__PURE__ */ U(oe, { children: [/* @__PURE__ */ H(q.Backdrop, { className: "nf-header__backdrop" }), /* @__PURE__ */ U(q.Popup, {
								className: Q("nf-header__drawer", _),
								"data-variant": v,
								finalFocus: G,
								onClickCapture: ce.onClickCapture,
								children: [
									/* @__PURE__ */ U("div", {
										className: "nf-header__drawer-head",
										children: [/* @__PURE__ */ H(q.Title, {
											className: "nf-header__drawer-title",
											children: m
										}), /* @__PURE__ */ U(q.Close, {
											className: "nf-header__close",
											...O,
											children: [S ? /* @__PURE__ */ H(wi, { close: !0 }) : /* @__PURE__ */ H(Et, { size: T }), !C && /* @__PURE__ */ H("span", {
												className: "nf-header__menu-label",
												children: h
											})]
										})]
									}),
									/* @__PURE__ */ H(ri.Provider, {
										value: le,
										children: i
									}),
									ue
								]
							})] })
						})
					]
				})
			]
		})]
	});
}
function wi({ close: e }) {
	return /* @__PURE__ */ U("span", {
		className: "nf-header__horizon",
		"data-close": e ? "" : void 0,
		"aria-hidden": "true",
		children: [/* @__PURE__ */ H("span", {}), /* @__PURE__ */ H("span", {})]
	});
}
// src/components/Footer/Footer.moss.tsx
var Ti = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return F(e, {
			className: Q("nf-footer-moss__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ H("a", {
		className: "nf-footer-moss__link",
		href: r,
		children: n
	});
};
function Ei({ logo: e, groups: t, navigationLabel: n = "フッター", copyright: r, className: i }) {
	let a = R();
	return /* @__PURE__ */ H("footer", {
		className: Q("nf-footer-moss", i),
		"data-variant": "moss",
		children: /* @__PURE__ */ U("div", {
			className: "nf-footer-moss__inner",
			children: [
				e && /* @__PURE__ */ H("div", {
					className: "nf-footer-moss__logo",
					children: e
				}),
				t && t.length > 0 && /* @__PURE__ */ H("nav", {
					className: "nf-footer-moss__nav",
					"aria-label": n,
					children: t.map((e, t) => /* @__PURE__ */ U("div", {
						className: "nf-footer-moss__group",
						children: [/* @__PURE__ */ H("span", {
							id: `${a}-${t}`,
							className: "nf-visually-hidden",
							children: e.title
						}), /* @__PURE__ */ H("ul", {
							className: "nf-footer-moss__links",
							"aria-labelledby": `${a}-${t}`,
							children: e.links.map((e) => /* @__PURE__ */ H("li", { children: /* @__PURE__ */ H(Ti, { link: e }) }, e.href))
						})]
					}, t))
				}),
				r && /* @__PURE__ */ H("p", {
					className: "nf-footer-moss__copyright",
					children: r
				})
			]
		})
	});
}
// src/components/Footer/Footer.ocean.stage.tsx
var Di = typeof document > "u" ? L : z;
function Oi({ logo: e, description: t, groups: n, navigationLabel: r = "フッター", copyright: i, credit: a, mark: o, scene: s, scenePlacement: l = "top", effect: u, logoVisibility: d = "visible", linkHover: f = "bubble", className: p }) {
	let m = B(null), h = B(null), g = B(null), _ = B(null), v = l === "floor" && !!s, y = !!(s || u);
	return Di(() => {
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
	}, []), L(() => {
		let e = m.current;
		if (!e || !y) return;
		let t = v ? _.current : g.current?.querySelector("[data-nf-rise-target]") ?? g.current;
		return c(e, {
			target: t,
			threshold: .6
		});
	}, [y, v]), /* @__PURE__ */ U("footer", {
		ref: m,
		className: Q("nf-footer", "nf-footer-ocean", p),
		"data-layout": "stage",
		"data-logo": d === "hidden" ? "hidden" : void 0,
		"data-link-hover": f === "bubble" ? "bubble" : void 0,
		children: [
			u && /* @__PURE__ */ H("div", {
				className: "nf-footer__effect",
				"aria-hidden": "true",
				children: u
			}),
			/* @__PURE__ */ H("div", {
				ref: g,
				className: "nf-footer__scene",
				"aria-hidden": "true",
				children: s && !v && /* @__PURE__ */ H("div", {
					className: "nf-container nf-footer__scene-inner",
					children: s
				})
			}),
			/* @__PURE__ */ U("div", {
				ref: h,
				className: "nf-container nf-footer-ocean__band",
				children: [
					(e || t) && /* @__PURE__ */ U("div", {
						className: "nf-footer__brand",
						children: [e && /* @__PURE__ */ H("div", {
							className: "nf-footer__logo",
							children: e
						}), t && /* @__PURE__ */ H("p", {
							className: "nf-footer__description",
							children: t
						})]
					}),
					n && n.length > 0 && /* @__PURE__ */ H("nav", {
						className: "nf-footer__nav",
						"aria-label": r,
						children: n.map((e, t) => /* @__PURE__ */ U("div", {
							className: "nf-footer__group",
							children: [/* @__PURE__ */ H("p", {
								className: "nf-footer__group-title",
								children: e.title
							}), /* @__PURE__ */ H("ul", {
								className: "nf-footer__links",
								children: e.links.map((e) => /* @__PURE__ */ H("li", { children: /* @__PURE__ */ H(Ai, { link: e }) }, e.href))
							})]
						}, t))
					}),
					(i || o || a) && /* @__PURE__ */ U("div", {
						className: "nf-footer__base",
						children: [
							i && /* @__PURE__ */ H("p", {
								className: "nf-footer__legal",
								children: i
							}),
							o && /* @__PURE__ */ H("span", {
								className: "nf-footer__mark",
								"aria-hidden": "true",
								children: o
							}),
							a && /* @__PURE__ */ H("p", {
								className: "nf-footer__credit",
								children: a
							})
						]
					})
				]
			}),
			v && /* @__PURE__ */ H("div", {
				ref: _,
				className: "nf-container nf-footer__floor",
				"aria-hidden": "true",
				children: s
			})
		]
	});
}
// src/components/Footer/Footer.ocean.tsx
var ki = typeof document > "u" ? L : z;
function Ai({ link: e }) {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return F(e, {
			className: Q("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ H("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
}
var ji = "M0 72 C120 58 220 44 340 54 S560 86 700 68 S930 30 1060 46 C1110 54 1160 64 1200 70";
function Mi(e) {
	return e.layout === "stage" ? /* @__PURE__ */ H(Oi, { ...e }) : /* @__PURE__ */ H(Ni, { ...e });
}
function Ni({ logo: e, groups: t, navigationLabel: n = "フッター", copyright: r, credit: i, wordmark: a, ambient: o = "none", logoVisibility: s = "visible", linkHover: c = "underline", seabed: l = !1, className: u }) {
	let d = B(null), [f, p] = V("");
	ki(() => {
		a === !0 && p(d.current?.textContent?.trim() ?? "");
	}, [a, e]);
	let m = a === !0 ? f : a === !1 ? null : a, h = (t ?? []).flatMap((e) => e.links).filter((e, t, n) => n.findIndex((t) => t.href === e.href) === t);
	return /* @__PURE__ */ U("footer", {
		className: Q("nf-footer", "nf-footer-ocean", u),
		"data-wordmark": m ? "" : void 0,
		"data-logo": s === "hidden" ? "hidden" : void 0,
		"data-link-hover": c === "bubble" ? "bubble" : void 0,
		"data-seabed": l || void 0,
		children: [
			l && /* @__PURE__ */ U("svg", {
				className: "nf-footer-ocean__seabed",
				viewBox: "0 0 1200 100",
				preserveAspectRatio: "none",
				"aria-hidden": "true",
				focusable: "false",
				children: [/* @__PURE__ */ H("path", {
					className: "nf-footer-ocean__seabed-ground",
					d: ji + " V100 H0 Z"
				}), /* @__PURE__ */ H("path", {
					className: "nf-footer-ocean__seabed-line",
					d: ji
				})]
			}),
			/* @__PURE__ */ U("div", {
				className: "nf-container nf-footer-ocean__inner",
				children: [
					e && /* @__PURE__ */ H("div", {
						ref: d,
						className: "nf-footer__logo",
						children: e
					}),
					h.length > 0 && /* @__PURE__ */ H("nav", {
						className: "nf-footer-ocean__nav",
						"aria-label": n,
						children: /* @__PURE__ */ H("ul", {
							className: "nf-footer-ocean__links",
							children: h.map((e) => /* @__PURE__ */ H("li", { children: /* @__PURE__ */ H(Ai, { link: e }) }, e.href))
						})
					}),
					(r || i || o === "bubbles") && /* @__PURE__ */ U("div", {
						className: "nf-footer-ocean__base",
						children: [
							r && /* @__PURE__ */ H("p", {
								className: "nf-footer-ocean__copyright",
								children: r
							}),
							i && /* @__PURE__ */ H("p", {
								className: "nf-footer-ocean__copyright nf-footer__credit",
								children: i
							}),
							o === "bubbles" && /* @__PURE__ */ U("span", {
								className: "nf-footer__bubbles",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ H("span", {}),
									/* @__PURE__ */ H("span", {}),
									/* @__PURE__ */ H("span", {}),
									/* @__PURE__ */ H("span", {}),
									/* @__PURE__ */ H("span", {})
								]
							})
						]
					})
				]
			}),
			m && /* @__PURE__ */ H("span", {
				className: "nf-footer__wordmark",
				"aria-hidden": "true",
				children: m
			})
		]
	});
}
var Pi = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return F(e, {
			className: Q("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ H("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function Fi({ logo: e, groups: t, navigationLabel: n, copyright: r, className: i }) {
	let a = (t ?? []).flatMap((e) => e.links).slice(0, 3);
	return /* @__PURE__ */ H("footer", {
		className: Q("nf-footer", i),
		"data-variant": "mist",
		children: /* @__PURE__ */ U("div", {
			className: "nf-container nf-footer__row",
			children: [
				e && /* @__PURE__ */ H("div", {
					className: "nf-footer__logo",
					children: e
				}),
				a.length > 0 && /* @__PURE__ */ H("nav", {
					className: "nf-footer__row-nav",
					"aria-label": n,
					children: /* @__PURE__ */ H("ul", {
						className: "nf-footer__row-links",
						children: a.map((e) => /* @__PURE__ */ H("li", { children: /* @__PURE__ */ H(Pi, { link: e }) }, e.href))
					})
				}),
				r && /* @__PURE__ */ H("p", {
					className: "nf-footer__row-copyright",
					children: r
				})
			]
		})
	});
}
// src/components/Footer/Footer.tsx
var Ii = typeof document > "u" ? L : z, Li = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return F(e, {
			className: Q("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ H("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function Ri(e) {
	let t = a("Footer", e.variant, "standard");
	return H(t === "moss" ? Ei : t === "ocean" ? Mi : zi, { ...e });
}
function zi({ variant: e, logo: t, logoVisibility: n = "visible", description: r, groups: i, navigationLabel: o = "フッター", copyright: s, compactLayout: c = "columns", density: l = "default", wordmark: u, ambient: d = "none", className: f }) {
	let p = a("Footer", e, "standard"), m = B(null), [h, g] = V("");
	Ii(() => {
		u === !0 && g(m.current?.textContent?.trim() ?? "");
	}, [u, t]);
	let _ = u === !0 ? h : u === !1 ? null : u;
	return p === "mist" ? /* @__PURE__ */ H(Fi, {
		logo: t,
		groups: i,
		navigationLabel: o,
		copyright: s,
		className: f
	}) : /* @__PURE__ */ U("footer", {
		className: Q("nf-footer", f),
		"data-variant": p,
		"data-compact": c === "stack" ? "stack" : void 0,
		"data-density": l === "airy" ? "airy" : void 0,
		"data-wordmark": _ ? "" : void 0,
		"data-logo": n === "hidden" ? "hidden" : void 0,
		children: [
			/* @__PURE__ */ U("div", {
				className: "nf-container nf-footer__inner",
				children: [
					(t || r) && /* @__PURE__ */ U("div", {
						className: "nf-footer__brand",
						children: [t && /* @__PURE__ */ H("div", {
							ref: m,
							className: "nf-footer__logo",
							children: t
						}), r && /* @__PURE__ */ H("p", {
							className: "nf-footer__description",
							children: r
						})]
					}),
					i && i.length > 0 && /* @__PURE__ */ H("nav", {
						className: "nf-footer__nav",
						"aria-label": o,
						children: i.map((e, t) => /* @__PURE__ */ U("div", {
							className: "nf-footer__group",
							children: [/* @__PURE__ */ H("p", {
								className: "nf-footer__group-title",
								children: e.title
							}), /* @__PURE__ */ H("ul", {
								className: "nf-footer__links",
								children: e.links.map((e) => /* @__PURE__ */ H("li", { children: /* @__PURE__ */ H(Li, { link: e }) }, e.href))
							})]
						}, t))
					}),
					s && /* @__PURE__ */ H("p", {
						className: "nf-footer__copyright",
						children: s
					})
				]
			}),
			_ && /* @__PURE__ */ H("span", {
				className: "nf-footer__wordmark",
				"aria-hidden": "true",
				children: _
			}),
			d === "bubbles" && /* @__PURE__ */ U("span", {
				className: "nf-footer__bubbles",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ H("span", {}),
					/* @__PURE__ */ H("span", {}),
					/* @__PURE__ */ H("span", {})
				]
			})
		]
	});
}
// src/components/Hero/Hero.ocean.tsx
function Bi({ title: e, lead: t, actions: n, eyebrow: r, background: i, effect: a, headingLevel: o = 1, id: s, diveHref: c, diveLabel: l = "潜る", className: u }) {
	let d = o === 1 ? "h1" : "h2", f = B(null), p = B(null);
	return z(() => {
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
	]), /* @__PURE__ */ U("section", {
		ref: f,
		id: s,
		className: Q("nf-hero", "nf-hero-ocean", u),
		"data-has-background": i ? !0 : void 0,
		children: [
			/* @__PURE__ */ H("div", {
				className: "nf-hero__background",
				"aria-hidden": "true",
				children: i
			}),
			a && /* @__PURE__ */ H("div", {
				className: "nf-hero__effect",
				"aria-hidden": "true",
				children: a
			}),
			/* @__PURE__ */ U("div", {
				ref: p,
				className: "nf-container nf-hero__content",
				children: [
					r && /* @__PURE__ */ H("p", {
						className: "nf-hero__eyebrow",
						children: r
					}),
					/* @__PURE__ */ H(d, {
						className: "nf-hero__title",
						children: e
					}),
					t && /* @__PURE__ */ H("p", {
						className: "nf-hero__lead",
						children: t
					}),
					n && /* @__PURE__ */ H("div", {
						className: "nf-hero__actions",
						children: n
					})
				]
			}),
			c && /* @__PURE__ */ H("div", {
				className: "nf-container nf-hero-ocean__foot",
				children: /* @__PURE__ */ U("a", {
					className: "nf-hero-ocean__dive",
					href: c,
					children: [/* @__PURE__ */ H(nn, { size: 20 }), /* @__PURE__ */ H("span", { children: l })]
				})
			})
		]
	});
}
// src/components/Hero/Hero.tsx
function Vi(e) {
	return a("Hero", e.variant, "standard") === "ocean" ? /* @__PURE__ */ H(Bi, { ...e }) : /* @__PURE__ */ H(Hi, { ...e });
}
function Hi({ variant: e, title: t, lead: n, actions: r, eyebrow: i, background: o, effect: s, media: c, headingLevel: l = 1, id: u, className: d }) {
	let f = a("Hero", e, "standard"), p = l === 1 ? "h1" : "h2", m = B(null), h = B(null);
	return z(() => {
		let e = m.current, t = h.current;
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
		t,
		n,
		i,
		r
	]), /* @__PURE__ */ U("section", {
		ref: m,
		id: u,
		className: Q("nf-hero", d),
		"data-variant": f,
		"data-has-background": o ? !0 : void 0,
		children: [
			/* @__PURE__ */ H("div", {
				className: "nf-hero__background",
				"aria-hidden": "true",
				children: o
			}),
			s && /* @__PURE__ */ H("div", {
				className: "nf-hero__effect",
				"aria-hidden": "true",
				children: s
			}),
			/* @__PURE__ */ U("div", {
				ref: h,
				className: "nf-container nf-hero__content",
				children: [
					i && /* @__PURE__ */ H("p", {
						className: "nf-hero__eyebrow",
						children: i
					}),
					/* @__PURE__ */ H(p, {
						className: "nf-hero__title",
						children: t
					}),
					n && /* @__PURE__ */ H("p", {
						className: "nf-hero__lead",
						children: n
					}),
					r && /* @__PURE__ */ H("div", {
						className: "nf-hero__actions",
						children: r
					})
				]
			}),
			f === "split" && c && /* @__PURE__ */ H("div", {
				className: "nf-hero__media",
				children: c
			})
		]
	});
}
// src/components/Media/Media.tsx
function Ui({ src: e, alt: t = "", children: n, placeholder: r, ratio: i, fit: a = "cover", position: o, caption: s, captionPlacement: c = "below", captionPosition: l = "bottom-end", fill: u, label: d, decorative: f, rounded: p, bleed: m, loading: h = "lazy", className: g, style: _ }) {
	let v = i ?? (!e && !n ? "4 / 3" : void 0);
	return /* @__PURE__ */ U(s ? "figure" : "div", {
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
		children: [/* @__PURE__ */ H("div", {
			className: "nf-media__frame",
			...d && !f ? {
				role: "img",
				"aria-label": d
			} : {},
			children: e ? /* @__PURE__ */ H("img", {
				src: e,
				alt: t,
				loading: h
			}) : n ?? /* @__PURE__ */ H("div", {
				className: "nf-media__placeholder",
				children: r
			})
		}), s && /* @__PURE__ */ H("figcaption", {
			className: "nf-media__caption",
			children: s
		})]
	});
}
// src/components/SectionHeading/SectionHeading.tsx
function Wi({ title: e, eyebrow: t, lead: n, actions: r, level: i = 2, id: a, className: o }) {
	let s = `h${i}`;
	return /* @__PURE__ */ U("div", {
		className: Q("nf-section-heading", o),
		"data-has-actions": r ? !0 : void 0,
		children: [/* @__PURE__ */ U("div", {
			className: "nf-section-heading__text",
			children: [
				t && /* @__PURE__ */ H("p", {
					className: "nf-section-heading__eyebrow",
					children: t
				}),
				/* @__PURE__ */ H(s, {
					id: a,
					className: "nf-section-heading__title",
					children: e
				}),
				n && /* @__PURE__ */ H("p", {
					className: "nf-section-heading__lead",
					children: n
				})
			]
		}), r && /* @__PURE__ */ H("div", {
			className: "nf-section-heading__actions",
			children: r
		})]
	});
}
// src/components/Section/Section.tsx
function Gi({ id: e, number: t, spacing: n = "xl", gap: r, axis: i, rule: a = !0, children: o, className: s, ...c }) {
	let l = `${e}-title`;
	return /* @__PURE__ */ U("section", {
		id: e,
		className: Q("nf-section", s),
		"aria-labelledby": l,
		"data-spacing": n,
		"data-axis": i && i !== "start" ? i : void 0,
		children: [
			(t || a) && /* @__PURE__ */ H("div", {
				className: "nf-section__mark",
				"aria-hidden": "true",
				"data-rule": a || void 0,
				children: t && /* @__PURE__ */ H("span", {
					className: "nf-section__number",
					children: t
				})
			}),
			/* @__PURE__ */ H(Wi, {
				...c,
				id: l,
				className: "nf-section__heading"
			}),
			o && /* @__PURE__ */ H("div", {
				className: "nf-section__body",
				"data-gap": r,
				children: o
			})
		]
	});
}
// src/components/Stack/Stack.tsx
function Ki({ gap: e = "group", axis: t, as: n = "div", children: r, className: i }) {
	return /* @__PURE__ */ H(n, {
		className: Q("nf-stack", i),
		"data-gap": e,
		"data-axis": t === "offset" ? t : void 0,
		role: n === "ul" || n === "ol" ? "list" : void 0,
		children: r
	});
}
// src/components/AnchorNav/useAnchorSpy.ts
var qi = 120;
function Ji(e, { line: t = .25, before: n = "none", lastAtEnd: r = !0 } = {}) {
	let [i, a] = V(), o = e.join("\n");
	return L(() => {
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
			clearTimeout(c), c = window.setTimeout(i, qi);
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
var Yi = 1500, Xi = (e) => e.matches("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ? e : e.querySelector("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ?? e;
function Zi({ items: e, label: t = "このページの目次", title: n, orientation: r = "auto", sticky: i = !0, line: a, onCurrentChange: o, className: s }) {
	let c = B(null), l = B(null), u = Ji(e.map((e) => e.id), { line: a }), [d, f] = V(), p = d ?? u, m = B(o);
	m.current = o, L(() => m.current?.(p), [p]), L(() => {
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
	}, [e]), L(() => {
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
		let h = Xi(n);
		if (h.hasAttribute("tabindex") || h.setAttribute("tabindex", "-1"), h.focus({ preventScroll: !0 }), jn(h), m) {
			f(t);
			let e = 0, n = () => {
				clearTimeout(e), window.removeEventListener("scrollend", n), f(void 0);
			};
			window.addEventListener("scrollend", n, { once: !0 }), e = window.setTimeout(n, Yi);
		}
	};
	return /* @__PURE__ */ U("nav", {
		ref: c,
		className: Q("nf-anchor-nav", s),
		"aria-label": t,
		"data-orientation": r,
		"data-sticky": i || void 0,
		children: [n && /* @__PURE__ */ H("p", {
			className: "nf-anchor-nav__title",
			children: n
		}), /* @__PURE__ */ H("ul", {
			ref: l,
			className: "nf-anchor-nav__list",
			children: e.map((e) => /* @__PURE__ */ H("li", {
				className: "nf-anchor-nav__item",
				"data-level": e.level ?? 2,
				children: /* @__PURE__ */ H("a", {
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
var Qi = typeof document > "u" ? L : z;
function $i(e) {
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
function ea() {
	let e = B(null);
	return Qi(() => {
		let t = e.current;
		if (t) {
			if (typeof IntersectionObserver < "u") return $i(t);
			[t, ...t.querySelectorAll(".nf-reveal")].forEach((e) => e.dataset.shown = "");
		}
	}, []), e;
}
function ta({ as: e, className: t, stagger: n, style: r, ...i }) {
	let a = ea();
	return /* @__PURE__ */ H(e ?? "div", {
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
function na(e) {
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
var ra = .4, ia = .06, aa = "(width >= 768px)", oa = 2, sa = (e) => Math.min(1, Math.max(0, e)), ca = (e, t, n) => {
	let r = sa((n - e) / (t - e));
	return r * r * (3 - 2 * r);
};
function la({ text: e, as: t, drive: n = "scroll", fit: r = "none", blur: i, drift: a, appear: o = [.05, .35], vanish: s = [.68, .95], stagger: c = .08, tide: u = !1, tideDuration: f, flow: p = !1, flowSpeed: m = .8, className: h, style: g }) {
	let _ = t ?? "p", v = B(null), y = "nf-utakata-" + R().replace(/[^\w-]/g, ""), { words: b, spaced: x } = na(e), [S, C] = o, [w, T] = s || [2, 3];
	L(() => {
		let e = v.current;
		if (!e || n !== "scroll") return;
		let t = [...e.querySelectorAll(".nf-utakata__word")], r = window.matchMedia("(prefers-reduced-motion: reduce)"), o = 0, s = () => {
			e.style.filter = "";
			for (let e of t) e.style.filter = "", e.style.opacity = "", e.style.transform = "";
		}, u = () => {
			if (o = 0, r.matches || l() || e.closest("[data-motion=\"paused\"]")) return s();
			let n = e.getBoundingClientRect(), u = window.innerHeight, d = e.clientWidth || 1, f = getComputedStyle(e), p = parseFloat(f.fontSize), m = (e, t) => parseFloat(f.getPropertyValue(e)) || t, h = p * (i ?? m("--nf-utakata-blur", .18)), g = p * (a ?? m("--nf-utakata-drift", .25)), _ = 0;
			for (let e of t) {
				let t = n.top + e.offsetTop + e.offsetHeight / 2, r = (e.offsetLeft + e.offsetWidth / 2) / d, i = (u - t) / u + (.5 - r) * c, a = ca(S, C, i), o = ca(w, T, i), s = a * (1 - o), l = (1 - s) * h;
				_ = Math.max(_, l);
				let f = (1 - a) * g - o * g;
				e.style.filter = l > ra ? `blur(${l.toFixed(2)}px)` : "", e.style.opacity = String(ca(0, .55, s)), e.style.transform = `translateY(${f.toFixed(2)}px)`;
			}
			e.style.filter = _ > ra ? `url(#${y})` : "";
		}, f = () => {
			o ||= requestAnimationFrame(u);
		};
		u(), window.addEventListener("scroll", f, { passive: !0 }), window.addEventListener("resize", f), r.addEventListener("change", f);
		let p = d(f);
		return () => {
			cancelAnimationFrame(o), window.removeEventListener("scroll", f), window.removeEventListener("resize", f), r.removeEventListener("change", f), p(), s();
		};
	}, [
		n,
		e,
		i,
		a,
		S,
		C,
		w,
		T,
		c,
		y
	]), L(() => {
		let e = v.current;
		if (!e || n !== "rise" || !(u || p) || typeof IntersectionObserver > "u") return;
		let t = new IntersectionObserver(([t]) => e.toggleAttribute("data-in-view", !!t?.isIntersecting));
		return t.observe(e), () => {
			t.disconnect(), e.removeAttribute("data-in-view");
		};
	}, [
		n,
		u,
		p
	]);
	let [E, D] = V(oa);
	L(() => {
		let e = v.current;
		if (!e || n !== "rise" || !p) return;
		let t = 0, r = () => {
			t = 0;
			let n = e.querySelector(".nf-utakata__copy"), r = parseFloat(getComputedStyle(e).fontSize);
			n && n.offsetWidth > 0 && r > 0 && (D(Math.max(oa, Math.ceil(e.clientWidth / n.offsetWidth) + 1)), e.style.setProperty("--_flow-duration", `${(n.offsetWidth / r / Math.max(m, .05)).toFixed(2)}s`));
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
	]), L(() => {
		let e = v.current, t = e?.querySelector(".nf-utakata__words");
		if (!e || !t || r !== "width" || n === "rise" && p) return;
		let i = window.matchMedia(aa), a = 0, o = () => {
			if (a = 0, !i.matches) return e.style.removeProperty("--nf-utakata-fit-size");
			let n = getComputedStyle(e), r = e.clientWidth - (parseFloat(n.paddingInlineStart) || 0) - (parseFloat(n.paddingInlineEnd) || 0), o = parseFloat(getComputedStyle(t).fontSize), s = t.getBoundingClientRect().width;
			if (!(r > 0 && o > 0 && s > o * ia)) return;
			let c = o * r / (s - o * ia);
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
	let O = n === "rise", k = O && p, A = Math.max(b.length - 1, 1), ee = b.map((e, t) => /* @__PURE__ */ H("span", {
		className: "nf-utakata__word",
		style: O ? { "--_t": b.length > 1 ? t / A : 0 } : void 0,
		children: e
	}, t)), j = O ? {
		"--_goo": `url(#${y})`,
		...k && { "--_flow-copies": E },
		...u && f !== void 0 && { "--_tide-cycle": `${f}s` },
		...i !== void 0 && { "--_blur": `${i}em` },
		...a !== void 0 && { "--_drift": `${a}em` },
		...g
	} : g;
	return /* @__PURE__ */ U(_, {
		ref: v,
		className: Q("nf-utakata", h),
		style: j,
		"data-drive": n,
		"data-tide": O && u ? "" : void 0,
		"data-flow": k ? "" : void 0,
		"data-fit": r === "none" || k ? void 0 : r,
		...O && { "data-nf-rise-target": "" },
		children: [
			/* @__PURE__ */ H("span", {
				className: "nf-utakata__text",
				children: e
			}),
			/* @__PURE__ */ H("span", {
				className: "nf-utakata__words",
				"data-split": x ? "space" : "word",
				"aria-hidden": "true",
				children: k ? Array.from({ length: E }, (e, t) => /* @__PURE__ */ H("span", {
					className: "nf-utakata__copy",
					children: ee
				}, t)) : ee
			}),
			/* @__PURE__ */ H("svg", {
				className: "nf-utakata__defs",
				width: "0",
				height: "0",
				"aria-hidden": "true",
				focusable: "false",
				children: /* @__PURE__ */ H("filter", {
					id: y,
					x: "-20%",
					y: "-50%",
					width: "140%",
					height: "200%",
					children: /* @__PURE__ */ H("feColorMatrix", {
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
var ua = typeof document > "u" ? L : z, da = 2 / 3, fa = 150;
function pa(e) {
	let t = e.trim();
	return t.endsWith("ms") ? parseFloat(t) : t.endsWith("s") ? parseFloat(t) * 1e3 : NaN;
}
var ma = "[data-kasumi-plain]";
function ha({ className: e, children: t, ...n }) {
	let r = B(null);
	return ua(() => {
		let e = r.current;
		if (!e) return;
		let t = [...e.querySelectorAll(".nf-kasumi__layer")], n = (e) => e.querySelector(":scope > .nf-kasumi__column") ?? e, i = (e) => [...n(e).children].filter((e) => e instanceof HTMLElement && !e.matches(ma)), a = /* @__PURE__ */ new Set();
		t.forEach((e) => e.dataset.clear === void 0 && i(e).forEach((e) => e.dataset.clear === void 0 && a.add(e)));
		let o = (e) => {
			e.dataset.clear = "", e.style.removeProperty("--_mist"), a.delete(e);
		}, s = (e) => {
			e.dataset.clear === void 0 && (e.dataset.clear = "", i(e).forEach(o));
		}, c = () => t.forEach((e) => {
			let t = n(e).getBoundingClientRect();
			t.top < window.innerHeight && t.bottom > 0 && s(e);
		}), l = () => {
			let e = window.innerHeight, t = e * da;
			a.forEach((n) => {
				let r = n.getBoundingClientRect().top;
				r <= t ? o(n) : n.style.setProperty("--_mist", r >= e ? "1" : ((r - t) / (e - t)).toFixed(3));
			});
		}, u = 0, d = 0, f = () => {
			u = 0, l(), window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 && c();
		}, p = pa(getComputedStyle(e).getPropertyValue("--nf-motion-settle-duration")), m = p > 0 ? p * 4 : fa, h = !1, g = () => {
			h = !1, c();
		}, _ = () => {
			u ||= requestAnimationFrame(f), clearTimeout(d), d = window.setTimeout(g, h ? fa : m);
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
	}, [N.count(t)]), /* @__PURE__ */ H("div", {
		ref: r,
		className: Q("nf-kasumi", e),
		...n,
		children: t
	});
}
function ga({ as: e, ground: t, width: n = "text", size: r = "screen", className: i, children: a, ...o }) {
	return /* @__PURE__ */ H(e ?? "div", {
		className: Q("nf-kasumi__layer", i),
		"data-ground": t,
		"data-width": n,
		"data-size": r,
		...o,
		children: /* @__PURE__ */ H("div", {
			className: "nf-kasumi__column",
			children: a
		})
	});
}
// src/components/ToggleButton/ToggleButton.tsx
function _a({ size: e, className: t, ...n }) {
	let r = a("Button", e, "m");
	return /* @__PURE__ */ H(be, {
		...n,
		className: Q("nf-button nf-toggle-button", t),
		"data-variant": "secondary",
		"data-size": r
	});
}
function va({ className: e, ...t }) {
	return /* @__PURE__ */ H(xe, {
		...t,
		className: Q("nf-toggle-button-group", e)
	});
}
// src/components/Card/Card.tsx
function ya({ variant: e, title: t, href: n, linkRender: r, media: i, meta: o, children: s, headingLevel: c = 3, className: l }) {
	let u = a("Card", e, "standard"), d = `h${c}`, f = !!(n || r), p = f ? r ? F(r, {
		className: "nf-card__link",
		children: t
	}) : /* @__PURE__ */ H("a", {
		className: "nf-card__link",
		href: n,
		children: t
	}) : t;
	return /* @__PURE__ */ U("article", {
		className: Q("nf-card", l),
		"data-variant": u,
		"data-linked": f || void 0,
		children: [/* @__PURE__ */ U("div", {
			className: "nf-card__body",
			children: [
				/* @__PURE__ */ H(d, {
					className: "nf-card__title",
					children: p
				}),
				o && /* @__PURE__ */ H("p", {
					className: "nf-card__meta",
					children: o
				}),
				s && /* @__PURE__ */ H("div", {
					className: "nf-card__text",
					children: s
				})
			]
		}), i && /* @__PURE__ */ H("div", {
			className: "nf-card__media",
			children: i
		})]
	});
}
// src/components/Carousel/Carousel.tsx
function ba({ variant: e, label: t, children: n, index: r, defaultIndex: i = 0, onIndexChange: o, prevLabel: s = "前のスライド", nextLabel: c = "次のスライド", className: l }) {
	let u = a("Carousel", e, "standard"), d = N.toArray(n), f = d.length, [p, m] = V(i), h = Math.min(Math.max(r ?? p, 0), Math.max(f - 1, 0)), g = R(), _ = B(null), [v, y] = V(h);
	L(() => {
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
		r === void 0 && m(t), o?.(t);
	};
	return /* @__PURE__ */ U("section", {
		className: Q("nf-carousel", l),
		"data-variant": u,
		"aria-roledescription": "carousel",
		"aria-label": t,
		children: [f > 1 && /* @__PURE__ */ U("div", {
			className: "nf-carousel__controls",
			children: [
				/* @__PURE__ */ H(se, {
					className: "nf-carousel__button",
					"aria-label": s,
					"aria-controls": g,
					onClick: () => b(h - 1),
					children: /* @__PURE__ */ H(At, { size: 20 })
				}),
				/* @__PURE__ */ U("p", {
					className: "nf-carousel__position",
					"aria-live": "polite",
					"aria-atomic": "true",
					children: [
						v + 1,
						" / ",
						f
					]
				}),
				/* @__PURE__ */ H(se, {
					className: "nf-carousel__button",
					"aria-label": c,
					"aria-controls": g,
					onClick: () => b(h + 1),
					children: /* @__PURE__ */ H(jt, { size: 20 })
				})
			]
		}), /* @__PURE__ */ H("div", {
			className: "nf-carousel__viewport",
			children: /* @__PURE__ */ H("div", {
				ref: _,
				id: g,
				className: "nf-carousel__track",
				style: { "--nf-carousel-index": h },
				children: d.map((e, t) => /* @__PURE__ */ H("div", {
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
var xa = [], Sa = "--nf-app-header-height";
function Ca({ title: e, subtitle: t, headingLevel: n = 1, nav: r, navLabel: i = "メイン", tools: a, sticky: o, material: s, className: c }) {
	let l = `h${n}`, u = B(null);
	return L(() => {
		let e = u.current;
		if (!o || !e) return;
		let t = document.documentElement, n = {
			el: e,
			write: () => t.style.setProperty(Sa, `${e.offsetHeight}px`)
		};
		xa.push(n);
		let r = () => xa[0] === n && n.write();
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => {
			i.disconnect();
			let e = xa[0] === n;
			xa.splice(xa.indexOf(n), 1), e && (xa.length ? xa[0].write() : t.style.removeProperty(Sa));
		};
	}, [o]), /* @__PURE__ */ H("header", {
		ref: u,
		className: Q("nf-app-header", c),
		"data-sticky": o || void 0,
		"data-material": o && s || void 0,
		children: /* @__PURE__ */ U("div", {
			className: "nf-app-header__inner",
			children: [
				/* @__PURE__ */ U("div", {
					className: "nf-app-header__titles",
					children: [/* @__PURE__ */ H(l, {
						className: "nf-app-header__title",
						children: e
					}), t && /* @__PURE__ */ H("p", {
						className: "nf-app-header__subtitle",
						children: t
					})]
				}),
				r && /* @__PURE__ */ H("nav", {
					className: "nf-app-header__nav",
					"aria-label": i,
					children: r
				}),
				a && /* @__PURE__ */ H("div", {
					className: "nf-app-header__tools",
					children: a
				})
			]
		})
	});
}
function wa({ href: e, render: t, current: n, children: r }) {
	let i = {
		className: "nf-app-header__link",
		"aria-current": n === !0 ? "page" : n || void 0,
		children: r
	};
	return t ? F(t, i) : /* @__PURE__ */ H("a", {
		href: e,
		...i
	});
}
// src/components/AppShell/AppShell.tsx
var Ta = `(min-width: ${_.tablet})`, Ea = "--nf-app-shell-bottom";
function Da({ nav: e, header: t, status: n, children: r, mainId: i, skipTo: a, skipLabel: o = "本文へスキップ", mainAs: s = "main", height: c = "viewport", className: l }) {
	let u = a ?? (i ? `#${i}` : void 0), d = B(null), f = B(null), p = s;
	return L(() => {
		if (c !== "viewport") return;
		let e = document.documentElement, t = window.matchMedia(Ta), n = () => {
			let n = (t.matches ? f.current : d.current)?.firstElementChild;
			e.style.setProperty(Ea, `${n?.offsetHeight ?? 0}px`);
		};
		n();
		let r = new ResizeObserver(n);
		for (let e of [d.current?.firstElementChild, f.current?.firstElementChild]) e && r.observe(e);
		return t.addEventListener("change", n), () => {
			r.disconnect(), t.removeEventListener("change", n), e.style.removeProperty(Ea);
		};
	}, [
		c,
		!!e,
		!!n
	]), /* @__PURE__ */ U("div", {
		className: Q("nf-app-shell", l),
		"data-height": c,
		children: [
			u && /* @__PURE__ */ H("a", {
				className: "nf-app-shell__skip",
				href: u,
				children: o
			}),
			e && /* @__PURE__ */ H("div", {
				ref: d,
				className: "nf-app-shell__nav",
				children: e
			}),
			t && /* @__PURE__ */ H("div", {
				className: "nf-app-shell__header",
				children: t
			}),
			/* @__PURE__ */ H(p, {
				id: i,
				className: "nf-app-shell__main",
				children: r
			}),
			n && /* @__PURE__ */ H("div", {
				ref: f,
				className: "nf-app-shell__status",
				children: n
			})
		]
	});
}
// src/components/NavRail/NavRail.tsx
function Oa({ items: e, className: t, "aria-label": n = "メイン" }) {
	return /* @__PURE__ */ H("nav", {
		className: Q("nf-nav-rail", t),
		"aria-label": n,
		children: /* @__PURE__ */ H("ul", {
			className: "nf-nav-rail__list",
			children: e.map((e) => {
				let t = {
					className: "nf-nav-rail__link",
					"aria-current": e.current === !0 ? "page" : e.current || void 0,
					children: /* @__PURE__ */ U(oe, { children: [
						e.icon && /* @__PURE__ */ H("span", {
							className: "nf-nav-rail__icon",
							"aria-hidden": "true",
							children: e.icon
						}),
						/* @__PURE__ */ H("span", {
							className: "nf-nav-rail__label",
							children: e.label
						}),
						e.badge != null && e.badge !== !1 && /* @__PURE__ */ H("span", {
							className: "nf-nav-rail__badge",
							"aria-hidden": e.badgeLabel ? !0 : void 0,
							children: e.badge
						}),
						e.badgeLabel && /* @__PURE__ */ H("span", {
							className: "nf-visually-hidden",
							children: `（${e.badgeLabel}）`
						})
					] })
				};
				return /* @__PURE__ */ H("li", {
					className: "nf-nav-rail__item",
					children: e.render ? F(e.render, t) : /* @__PURE__ */ H("a", {
						href: e.href,
						...t
					})
				}, e.href);
			})
		})
	});
}
// src/components/StatusBar/StatusBar.tsx
function ka({ children: e, label: t = "状態", live: n, end: r, className: i }) {
	return /* @__PURE__ */ U("div", {
		className: Q("nf-status-bar", i),
		role: n ? "status" : void 0,
		children: [/* @__PURE__ */ H("ul", {
			className: "nf-status-bar__items",
			"aria-label": t,
			children: e
		}), r && /* @__PURE__ */ H("div", {
			className: "nf-status-bar__end",
			children: r
		})]
	});
}
function Aa({ label: e, children: t, tone: n, className: r }) {
	return /* @__PURE__ */ U("li", {
		className: Q("nf-status-bar__item", r),
		"data-tone": n,
		children: [
			n && /* @__PURE__ */ H("span", {
				className: "nf-status-bar__dot",
				"aria-hidden": "true"
			}),
			e && /* @__PURE__ */ H("span", {
				className: "nf-status-bar__label",
				children: e
			}),
			/* @__PURE__ */ H("span", {
				className: "nf-status-bar__value",
				children: t
			})
		]
	});
}
// src/components/_shared/storage.ts
var ja = /* @__PURE__ */ new Map(), Ma = /* @__PURE__ */ new Set(), Na = {
	get(e) {
		try {
			return localStorage.getItem(e);
		} catch {
			return ja.get(e) ?? null;
		}
	},
	set(e, t) {
		try {
			t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
		} catch {
			ja.set(e, t);
		}
		Ma.forEach((e) => e());
	},
	subscribe(e) {
		return Ma.add(e), window.addEventListener("storage", e), () => {
			Ma.delete(e), window.removeEventListener("storage", e);
		};
	}
}, Pa = (e) => e === "light" || e === "dark", Fa = () => {
	let e = document.documentElement.getAttribute("data-mode");
	return Pa(e) ? e : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
function Ia({ storageKey: e = "nf-mode", legacyStorageKey: t, darkLabel: n = "ダーク", lightLabel: r = "ライト", onModeChange: i, variant: a = "secondary", className: o, ...s }) {
	L(() => {
		if (!t || t === e) return;
		let n = Na.get(t);
		Pa(n) && !Pa(Na.get(e)) && Na.set(e, n), n !== null && Na.set(t, null);
	}, [e, t]);
	let c = () => {
		let t = Fa() === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-mode", t), Na.set(e, t), i?.(t);
	};
	return /* @__PURE__ */ U(zn, {
		...s,
		variant: a,
		className: Q("nf-mode-toggle", o),
		onClick: c,
		children: [/* @__PURE__ */ U("span", {
			className: "nf-mode-toggle__to-dark",
			children: [/* @__PURE__ */ H(en, {}), /* @__PURE__ */ H("span", {
				className: "nf-tool-label",
				children: n
			})]
		}), /* @__PURE__ */ U("span", {
			className: "nf-mode-toggle__to-light",
			children: [/* @__PURE__ */ H($t, {}), /* @__PURE__ */ H("span", {
				className: "nf-tool-label",
				children: r
			})]
		})]
	});
}
// src/components/MotionPreference/MotionPreference.tsx
var La = "nf-motion", Ra = I(La);
function za({ storageKey: t = La, children: n }) {
	return L(() => {
		let n = () => {
			let n = null;
			try {
				n = localStorage.getItem(t);
			} catch {
				return;
			}
			i(n === e, null);
		};
		n();
		let r = (e) => e.key === t && n(), a = (e) => e.persisted && !document.documentElement.hasAttribute("data-motion-unsaved") && n();
		return window.addEventListener("storage", r), window.addEventListener("pageshow", a), () => {
			window.removeEventListener("storage", r), window.removeEventListener("pageshow", a);
		};
	}, [t]), /* @__PURE__ */ H(Ra.Provider, {
		value: t,
		children: n
	});
}
function Ba() {
	return ae(d, l, () => !1);
}
function Va(e) {
	let t = re(Ra), n = e ?? t;
	return {
		paused: Ba(),
		setPaused: (e) => i(e, n),
		toggle: () => i(!l(), n)
	};
}
function Ha({ storageKey: e, pauseLabel: t = "動きを止める", playLabel: n = "動かす", onPausedChange: r, variant: a = "secondary", className: o, ...s }) {
	let c = re(Ra), u = e ?? c, d = () => {
		let e = !l();
		i(e, u), r?.(e);
	};
	return /* @__PURE__ */ U(zn, {
		...s,
		variant: a,
		className: Q("nf-motion-toggle", o),
		onClick: d,
		children: [/* @__PURE__ */ H("span", {
			className: "nf-motion-toggle__pause",
			children: t
		}), /* @__PURE__ */ H("span", {
			className: "nf-motion-toggle__play",
			children: n
		})]
	});
}
// src/components/EmptyState/EmptyState.tsx
function Ua({ size: e = "inline", tone: t = "neutral", children: n, description: r, action: i, onRetry: a, retryLabel: o = "再読み込み", live: s = "off", className: c }) {
	let l = t === "error", u = a ? /* @__PURE__ */ U(zn, {
		variant: "secondary",
		size: "s",
		onClick: a,
		children: [/* @__PURE__ */ H(mn, { size: 16 }), o]
	}) : i, d = u && (e === "block" || l);
	return /* @__PURE__ */ U("div", {
		className: Q("nf-empty-state", c),
		"data-size": e,
		"data-tone": l ? "error" : void 0,
		role: sr(s),
		children: [
			/* @__PURE__ */ U("p", {
				className: "nf-empty-state__message",
				children: [l && /* @__PURE__ */ H(or, {
					tone: "error",
					className: "nf-empty-state__icon"
				}), n]
			}),
			e === "block" && r && /* @__PURE__ */ H("p", {
				className: "nf-empty-state__description",
				children: r
			}),
			d && /* @__PURE__ */ H("div", {
				className: "nf-empty-state__action",
				children: u
			})
		]
	});
}
// src/components/Panel/Panel.tsx
var Wa = (e) => N.toArray(e).length === 0;
function Ga({ title: e, headingLevel: t = 2, meta: n, actions: r, emphasis: i = "default", empty: a, emptyLayout: o = "inline", footer: s, children: c, id: l, className: u }) {
	let d = R(), f = `h${t}`, p = a !== void 0 && Wa(c), m = p && o === "inline", h = typeof a != "string" && typeof a != "number";
	return /* @__PURE__ */ U("section", {
		id: l,
		className: Q("nf-panel", u),
		"aria-labelledby": d,
		"data-emphasis": i,
		"data-empty": p ? o : void 0,
		children: [
			/* @__PURE__ */ U("div", {
				className: "nf-panel__header",
				children: [
					/* @__PURE__ */ H(f, {
						id: d,
						className: "nf-panel__title",
						children: e
					}),
					n && /* @__PURE__ */ H("span", {
						className: "nf-panel__meta",
						children: n
					}),
					m && H(h ? "div" : Ua, {
						className: "nf-panel__empty",
						children: a
					}),
					r && /* @__PURE__ */ H("div", {
						className: "nf-panel__actions",
						children: r
					})
				]
			}),
			!m && /* @__PURE__ */ H("div", {
				className: "nf-panel__body",
				children: p ? h ? a : /* @__PURE__ */ H(Ua, {
					size: "block",
					children: a
				}) : c
			}),
			s && /* @__PURE__ */ H("div", {
				className: "nf-panel__footer",
				children: s
			})
		]
	});
}
// src/components/DashboardGrid/DashboardGrid.tsx
var Ka = () => () => {}, qa = (e) => {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string"))] : null;
	} catch {
		return null;
	}
}, Ja = (e, t) => {
	if (!t) return e;
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.map((e) => n.get(e)).filter((e) => !!e), ...e.filter((e) => !t.includes(e.id))];
}, Ya = typeof document > "u" ? L : z, Xa = 4;
function Za({ items: e, storageKey: t, reorderable: n = !0, editing: r, dense: i = !0, fillColumns: a = !1, handleLabel: o = (e) => `「${e}」を移動（矢印キー）`, resetLabel: s = "並び順を元に戻す", editingHint: c = "ドラッグ、矢印キー、または「前へ」「後ろへ」で移動", prevLabel: l = (e) => `「${e}」を前へ`, nextLabel: u = (e) => `「${e}」を後ろへ`, onOrderChange: d, className: f }) {
	let p = r ?? !1, m = n && (r === void 0 || p), [h, g] = V(null), _ = ae(t ? Na.subscribe : Ka, () => t ? Na.get(t) : h, () => null), v = ie(() => Ja(e, qa(_)), [e, _]), y = v.map((e) => e.id), b = y.some((t, n) => t !== e[n]?.id), x = (e) => t ? Na.set(t, e) : g(e), [S, C] = V(""), w = B(/* @__PURE__ */ new Map()), [T, E] = V(null);
	L(() => {
		T && w.current.get(T)?.focus();
	}, [T, _]);
	let D = (e) => (t) => {
		t ? w.current.set(e, t) : w.current.delete(e);
	}, O = (e, t, n = "handle") => {
		if (e < 0 || t < 0 || t >= y.length || e === t) return;
		let r = [...y], [i] = r.splice(e, 1);
		r.splice(t, 0, i), x(JSON.stringify(r)), d?.(r);
		let a = v[e].label;
		C(`「${a}」を ${t + 1} 番目へ移動（全 ${y.length} 件）`), E(n === "handle" ? i : `${i}:${n}`);
	}, [k, A] = V({}), [ee, j] = V({}), [M, te] = V({}), N = B(/* @__PURE__ */ new Map()), P = B(null), F = i && y.length > 0 && y.every((e) => k[e] !== void 0), I = F && a, re = ne((e) => (t) => {
		t ? N.current.set(e, t) : N.current.delete(e);
	}, []);
	Ya(() => {
		if (!i || !P.current) return;
		let e = P.current, t = (e, t) => Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => e[n] === t[n]), n = () => {
			let n = parseFloat(getComputedStyle(e).columnGap) || 0, r = N.current.values().next().value, i = p && r ? Math.ceil(parseFloat(getComputedStyle(r).paddingTop) / Xa) : 0;
			e.dataset.measuring = "";
			let o = e.style.gridAutoRows;
			e.style.gridAutoRows = `${Xa}px`;
			let s = {};
			for (let [e, t] of N.current) s[e] = Math.ceil((t.getBoundingClientRect().height + n) / Xa);
			let c = {}, l = {};
			if (p && N.current.size) {
				let t = getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).map(parseFloat), r = e.getBoundingClientRect().left, a = [];
				for (let [e, t] of N.current) {
					let n = t.parentElement;
					n && (a.push([
						n,
						n.style.gridRowEnd,
						n.style.getPropertyValue("--nf-dashboard-lane")
					]), n.style.gridRowEnd = `span ${s[e]}`, n.style.removeProperty("--nf-dashboard-lane"), delete n.dataset.lane);
				}
				for (let [e, i] of N.current) {
					let a = (i.parentElement?.getBoundingClientRect().left ?? r) - r, o = 0;
					for (let e = 0; o < t.length - 1 && e + t[o] / 2 < a; o++) e += t[o] + n;
					l[e] = o + 1;
				}
				for (let [e, t, n] of a) e.style.gridRowEnd = t, n && (e.style.setProperty("--nf-dashboard-lane", n), e.dataset.lane = n);
				for (let e of Object.keys(s)) s[e] += i;
			} else if (a && N.current.size) {
				let e = [];
				for (let [t, n] of N.current) {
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
						bottom: e.top + s[t.id] * Xa
					});
				}
				for (let t of e) t.item.style.gridRowEnd = t.prev;
				let t = Math.max(...e.map((e) => e.bottom));
				for (let n of e) {
					let r = e.filter((e) => e !== n && e.top >= n.bottom - 1 && e.left < n.right - 1 && e.right > n.left + 1), i = r.length ? Math.min(...r.map((e) => e.top)) : t, a = Math.max(0, Math.round((i - n.bottom) / Xa));
					c[n.id] = a;
				}
			}
			if (e.style.gridAutoRows = o, delete e.dataset.measuring, e.dataset.packed !== void 0 && !p) for (let [e, t] of N.current) {
				let n = t.parentElement;
				n && (n.style.gridRowEnd = `span ${s[e] + (a ? c[e] ?? 0 : 0)}`, a && c[e] !== void 0 ? n.dataset.fill = "" : delete n.dataset.fill);
			}
			A((e) => t(e, s) ? e : s), j((e) => t(e, c) ? e : c), te((e) => t(e, l) ? e : l);
		};
		n();
		let r = !0;
		queueMicrotask(() => {
			r && n();
		});
		let o = new ResizeObserver(n);
		o.observe(e);
		for (let e of N.current.values()) o.observe(e, { box: "border-box" });
		let s = a ? new MutationObserver(n) : null;
		for (let e of N.current.values()) s?.observe(e, {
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
	let [R, z] = V(!1);
	L(() => {
		let e = P.current;
		if (!e) return;
		let t = () => z(getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length === 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []);
	let [oe, se] = V(null), [W, ce] = V(null), [G, le] = V(null), ue = () => {
		se(null), ce(null), le(null);
	};
	return /* @__PURE__ */ U("div", {
		className: Q("nf-dashboard-grid", f),
		"data-editing": n && p || void 0,
		children: [
			n && (p || b) && /* @__PURE__ */ U("div", {
				className: "nf-dashboard-grid__toolbar",
				children: [p && /* @__PURE__ */ H("p", {
					className: "nf-dashboard-grid__hint",
					children: c
				}), b && /* @__PURE__ */ H(zn, {
					size: "s",
					variant: "secondary",
					onClick: () => {
						x(null), d?.(e.map((e) => e.id)), C("並び順を元に戻しました"), n && e[0] && E(e[0].id);
					},
					children: s
				})]
			}),
			/* @__PURE__ */ H("div", {
				ref: P,
				className: "nf-dashboard-grid__items",
				"data-packed": F || void 0,
				"data-fill-columns": I || void 0,
				style: F ? { gridAutoRows: `${Xa}px` } : void 0,
				children: v.map((e, t) => /* @__PURE__ */ H("div", {
					className: "nf-dashboard-grid__item",
					"data-span": e.span,
					"data-dragging": W === e.id || void 0,
					"data-over": G === e.id || void 0,
					"data-fill": I && ee[e.id] !== void 0 || void 0,
					"data-lane": F && p && M[e.id] || void 0,
					style: {
						"--nf-dashboard-span": e.span,
						gridRowEnd: F ? `span ${k[e.id] + (I ? ee[e.id] ?? 0 : 0)}` : void 0,
						"--nf-dashboard-lane": F && p ? M[e.id] : void 0
					},
					draggable: n && oe === e.id,
					onDragStart: (t) => {
						t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.id), ce(e.id);
					},
					onDragOver: (t) => {
						W && W !== e.id && (t.preventDefault(), t.dataTransfer.dropEffect = "move", G !== e.id && le(e.id));
					},
					onDrop: (e) => {
						e.preventDefault(), W && O(y.indexOf(W), t), ue();
					},
					onDragEnd: ue,
					children: /* @__PURE__ */ U("div", {
						ref: re(e.id),
						className: "nf-dashboard-grid__content",
						children: [m && /* @__PURE__ */ U("div", {
							className: "nf-dashboard-grid__bar",
							children: [
								p && /* @__PURE__ */ H(zn, {
									ref: D(`${e.id}:prev`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": l(e.label),
									disabled: t === 0,
									focusableWhenDisabled: !0,
									onClick: () => O(t, t - 1, "prev"),
									children: H(R ? kt : At, {})
								}),
								/* @__PURE__ */ H("button", {
									type: "button",
									ref: D(e.id),
									className: "nf-dashboard-grid__handle",
									"aria-label": o(e.label),
									title: "ドラッグ・矢印キーで並び替え",
									onPointerDown: () => se(e.id),
									onPointerUp: () => se(null),
									onBlur: () => E((t) => t === e.id ? null : t),
									onKeyDown: (e) => {
										let n = !!P.current && getComputedStyle(P.current).gridTemplateColumns.trim().split(/\s+/).length === 1, r = e.key === "ArrowLeft" || n && e.key === "ArrowUp", i = e.key === "ArrowRight" || n && e.key === "ArrowDown";
										r ? (e.preventDefault(), O(t, t - 1)) : i ? (e.preventDefault(), O(t, t + 1)) : e.key === "Home" ? (e.preventDefault(), O(t, 0)) : e.key === "End" && (e.preventDefault(), O(t, y.length - 1));
									},
									children: /* @__PURE__ */ H(It, {})
								}),
								p && /* @__PURE__ */ H(zn, {
									ref: D(`${e.id}:next`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": u(e.label),
									disabled: t === v.length - 1,
									focusableWhenDisabled: !0,
									onClick: () => O(t, t + 1, "next"),
									children: H(R ? Ot : jt, {})
								})
							]
						}), e.node]
					})
				}, e.id))
			}),
			/* @__PURE__ */ H("p", {
				className: "nf-visually-hidden",
				role: "status",
				children: S
			})
		]
	});
}
// src/components/Pager/Pager.tsx
function Qa({ labels: e, index: t, onIndexChange: n, order: r = "timeline", unit: i = "ページ", resetTo: a = 0, resetLabel: o, children: s, className: c }) {
	let l = R(), u = B(null);
	if (e.length < 2) return s ? /* @__PURE__ */ H("div", {
		className: Q("nf-pager", c),
		children: /* @__PURE__ */ H("span", {
			className: "nf-pager__extra",
			children: s
		})
	}) : null;
	let d = e.length - 1, f = r === "timeline", p = f ? t + 1 : t - 1, m = f ? t - 1 : t + 1, h = (e) => e >= 0 && e <= d, g = f && !!o, _ = t === a;
	return /* @__PURE__ */ U("div", {
		className: Q("nf-pager", c),
		role: "group",
		"aria-label": `${i}の切り替え`,
		"data-order": r,
		children: [
			g && /* @__PURE__ */ H("button", {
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
			/* @__PURE__ */ H("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `前の${i}`,
				"aria-disabled": !h(p) || void 0,
				onClick: () => h(p) && n(p),
				children: /* @__PURE__ */ H(At, {})
			}),
			/* @__PURE__ */ U("span", {
				className: "nf-pager__select",
				children: [/* @__PURE__ */ H("select", {
					ref: u,
					id: l,
					"aria-label": `${i}を選ぶ`,
					value: t,
					onChange: (e) => n(Number(e.target.value)),
					children: e.map((e, t) => /* @__PURE__ */ H("option", {
						value: t,
						children: e
					}, t))
				}), /* @__PURE__ */ H(Ot, {})]
			}),
			/* @__PURE__ */ H("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `次の${i}`,
				"aria-disabled": !h(m) || void 0,
				onClick: () => h(m) && n(m),
				children: /* @__PURE__ */ H(jt, {})
			}),
			s && /* @__PURE__ */ H("span", {
				className: "nf-pager__extra",
				children: s
			})
		]
	});
}
// src/components/Badge/Badge.tsx
var $a = (e) => typeof e == "string" || typeof e == "number" ? String(e) : void 0;
function eo({ tone: e = "neutral", variant: t = "soft", children: n, className: r }) {
	return /* @__PURE__ */ H("span", {
		className: Q("nf-badge", r),
		"data-tone": e,
		"data-variant": t,
		children: /* @__PURE__ */ H("span", {
			className: "nf-badge__text",
			title: $a(n),
			children: n
		})
	});
}
function to({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ U("span", {
		className: Q("nf-tag", n),
		children: [e && /* @__PURE__ */ H("span", {
			className: "nf-tag__label",
			title: $a(e),
			children: e
		}), /* @__PURE__ */ H("span", {
			className: "nf-tag__value",
			title: $a(t),
			children: t
		})]
	});
}
// src/components/Table/Table.tsx
function no({ caption: e, hideCaption: t, stickyHeader: n, maxHeight: r, zebra: i, fullWidth: a = !0, children: o, className: s }) {
	let c = B(null), [l, u] = V(!1), d = R();
	return L(() => {
		let e = c.current;
		if (!e) return;
		let t = () => u(e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []), /* @__PURE__ */ H("div", {
		ref: c,
		className: Q("nf-table", s),
		style: r ? { maxHeight: r } : void 0,
		"data-sticky": n || void 0,
		"data-zebra": i || void 0,
		tabIndex: l ? 0 : void 0,
		role: l ? "region" : void 0,
		"aria-labelledby": l ? d : void 0,
		children: /* @__PURE__ */ U("table", {
			className: "nf-table__table",
			"data-full": a || void 0,
			children: [/* @__PURE__ */ H("caption", {
				id: d,
				className: t ? "nf-visually-hidden" : "nf-table__caption",
				children: e
			}), o]
		})
	});
}
// src/components/_shared/useRovingGrid.ts
function ro(e, t, n, r, i) {
	let [a, o] = V(null), s = B(/* @__PURE__ */ new Map()), c = a !== null && a < e && t(a) ? a : n, l = (n, r) => {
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
var io = {
	full: "できた",
	part: "一部",
	zero: "できなかった",
	none: "記録なし",
	future: "これからの日"
}, ao = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
];
function oo({ year: e, month: t, values: n, caption: r, hideCaption: i, weekStart: a = 0, today: o, levelLabels: s, legend: c = !0, onPickDay: l, selectedDay: u, onFocusDay: d, dayLabel: f, className: p }) {
	let m = {
		...io,
		...s
	}, h = (e, n) => f ? f(e, n) : `${t}月${e}日${e === o ? "（今日）" : ""} ${m[n]}`, g = new Date(e, t - 1, 1).getDay(), _ = new Date(e, t, 0).getDate(), v = (g - a + 7) % 7, y = [...Array(v).fill(null), ...Array.from({ length: _ }, (e, t) => t + 1)];
	for (; y.length % 7;) y.push(null);
	let b = Array.from({ length: y.length / 7 }, (e, t) => y.slice(t * 7, t * 7 + 7)), x = Array.from({ length: 7 }, (e, t) => ao[(t + a) % 7]), S = (e) => !!l && y[e] !== null && y[e] !== void 0 && n[y[e]] !== void 0, C = (e) => e === void 0 ? -1 : v + e - 1, w = [C(u), C(o)].find((e) => e >= 0 && S(e)) ?? y.findIndex((e, t) => S(t)), T = ro(y.length, S, w < 0 ? null : w, (e, t, n) => {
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
	return /* @__PURE__ */ U("div", {
		className: Q("nf-date-grid", p),
		children: [/* @__PURE__ */ U("table", {
			className: "nf-date-grid__table",
			role: E ? "grid" : void 0,
			children: [
				/* @__PURE__ */ H("caption", {
					className: i ? "nf-visually-hidden" : "nf-date-grid__caption",
					children: r
				}),
				/* @__PURE__ */ H("thead", { children: /* @__PURE__ */ H("tr", { children: x.map((e) => /* @__PURE__ */ H("th", {
					scope: "col",
					abbr: `${e}曜日`,
					children: e
				}, e)) }) }),
				/* @__PURE__ */ H("tbody", { children: b.map((e, t) => /* @__PURE__ */ H("tr", { children: e.map((e, r) => {
					let i = t * 7 + r;
					if (e === null) return /* @__PURE__ */ H("td", {}, i);
					let a = n[e] ?? (o !== void 0 && e > o ? "future" : "none");
					if (l && a !== "none" && a !== "future") {
						let t = h(e, a);
						return /* @__PURE__ */ H("td", {
							"aria-current": e === o ? "date" : void 0,
							"aria-selected": e === u,
							children: /* @__PURE__ */ H("button", {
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
					return /* @__PURE__ */ U("td", {
						"aria-current": e === o ? "date" : void 0,
						children: [/* @__PURE__ */ H("span", {
							className: "nf-date-grid__mark",
							"data-level": a,
							"data-today": e === o || void 0,
							children: e
						}), /* @__PURE__ */ H("span", {
							className: "nf-visually-hidden",
							children: e === o ? `今日・${m[a]}` : m[a]
						})]
					}, i);
				}) }, t)) })
			]
		}), c && /* @__PURE__ */ H("ul", {
			className: "nf-date-grid__legend",
			"aria-label": "凡例",
			children: [
				"full",
				"part",
				"zero",
				"none",
				"future"
			].filter((e) => e !== "future" || o !== void 0 && o < _).map((e) => /* @__PURE__ */ H("li", { children: e === "future" ? `数字だけ＝${m[e]}` : /* @__PURE__ */ U(oe, { children: [/* @__PURE__ */ H("span", {
				className: "nf-date-grid__swatch",
				"data-level": e,
				"aria-hidden": "true"
			}), m[e]] }) }, e))
		})]
	});
}
// src/components/Calendar/Calendar.tsx
var so = {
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
}, co = [
	"primary",
	"error",
	"neutral"
], lo = (e) => String(e).padStart(2, "0"), uo = (e) => `${e.getFullYear()}-${lo(e.getMonth() + 1)}-${lo(e.getDate())}`, fo = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), po = (e, t) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + t), mo = (e, t) => new Date(e, t + 1, 0).getDate(), ho = (e, t) => {
	let n = e.getFullYear(), r = e.getMonth() + t;
	return new Date(n, r, Math.min(e.getDate(), mo(n, r)));
}, go = (e) => new Date(e.getFullYear(), e.getMonth(), 1), _o = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth(), $ = (e, t) => fo(e).getTime() - fo(t).getTime(), vo = (e, t, n) => t && $(e, t) < 0 ? fo(t) : n && $(e, n) > 0 ? fo(n) : e, yo = (e, t) => t ? e === "single" ? t instanceof Date ? {
	start: fo(t),
	end: fo(t)
} : null : t instanceof Date ? null : {
	start: fo(t.start),
	end: fo(t.end)
} : null;
function bo(e) {
	let { month: t, defaultMonth: n, onMonthChange: r, today: i, min: a, max: o, disabledDates: s, weekStart: c = 0, locale: l = "ja", events: u, eventDisplay: d = "dots", legend: f, todayButton: p = !0, header: m = !0, labels: h, dayLabel: g, onFocusDate: _, dayId: v, "aria-label": y, className: b } = e, x = e.mode ?? "single", S = {
		...so,
		...h
	}, C = R(), [w] = V(() => /* @__PURE__ */ new Date()), T = fo(i ?? w), E = e.value !== void 0, [D, O] = V(() => yo(x, e.defaultValue)), k = E ? yo(x, e.value) : D, [A, ee] = V(() => go(vo(n ?? k?.start ?? T, a, o))), j = t ? go(t) : A, M = (e) => {
		let n = go(e);
		_o(n, j) || (t || ee(n), r?.(n), N($(n, j) > 0 ? "next" : "previous"));
	}, [te, N] = V(null), [P, F] = V(null), [I, ne] = V(null), [re, z] = V(null), ae = B(!1), oe = B(/* @__PURE__ */ new Map()), se = ie(() => Array.isArray(s) ? new Set(s.map(uo)) : null, [s]), W = (e) => !!a && $(e, a) < 0 || !!o && $(e, o) > 0, ce = (e) => W(e) || (se ? se.has(uo(e)) : typeof s == "function" && s(e)), G = j.getFullYear(), le = j.getMonth(), ue = mo(G, le), de = (j.getDay() - c + 7) % 7, fe = Array.from({ length: 42 }, (e, t) => t >= de && t < de + ue ? new Date(G, le, t - de + 1) : null), pe = (e) => !!e && _o(e, j) && !W(e), me = fe.find((e) => e && !W(e)) ?? null, K = [
		re,
		P,
		k?.start,
		T
	].find(pe) ?? me;
	L(() => {
		ae.current && K && (ae.current = !1, oe.current.get(uo(K))?.focus());
	});
	let he = (e) => {
		let t = vo(e, a, o);
		_o(t, j) || M(t), z(t), P && ne(t), ae.current = !0;
	}, ge = (t) => {
		if (ce(t)) return;
		if (x === "single") {
			E || O({
				start: t,
				end: t
			}), e.onValueChange?.(t);
			return;
		}
		if (!P) {
			F(t), ne(t);
			return;
		}
		let n = $(P, t) <= 0 ? {
			start: P,
			end: t
		} : {
			start: t,
			end: P
		};
		F(null), ne(null), E || O(n), e.onValueChange?.(n);
	}, _e = (e, t) => {
		let n = po(t, -((t.getDay() - c + 7) % 7)), r = null;
		switch (e.key) {
			case "ArrowLeft":
				r = po(t, -1);
				break;
			case "ArrowRight":
				r = po(t, 1);
				break;
			case "ArrowUp":
				r = po(t, -7);
				break;
			case "ArrowDown":
				r = po(t, 7);
				break;
			case "PageUp":
				r = ho(t, e.shiftKey ? -12 : -1);
				break;
			case "PageDown":
				r = ho(t, e.shiftKey ? 12 : 1);
				break;
			case "Home":
				r = n;
				break;
			case "End":
				r = po(n, 6);
				break;
			case "Escape":
				if (!P) return;
				F(null), ne(null), e.preventDefault(), e.stopPropagation();
				return;
			default: return;
		}
		e.preventDefault(), he(r);
	}, q = P ? $(P, I ?? P) <= 0 ? {
		start: P,
		end: I ?? P
	} : {
		start: I,
		end: P
	} : null, J = q ?? k, ve = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long"
	}).format(j), ye = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long",
		day: "numeric",
		weekday: "long"
	}), be = new Intl.NumberFormat(l), xe = Array.from({ length: 7 }, (e, t) => new Date(2026, 10, 1 + (t + c) % 7)), Y = new Intl.DateTimeFormat(l, { weekday: "narrow" }), Se = new Intl.DateTimeFormat(l, { weekday: "long" }), X = ho(j, -1), Ce = ho(j, 1), we = !!a && $(new Date(G, le, 0), a) < 0, Te = !!o && $(new Date(G, le + 1, 1), o) > 0, Ee = W(T);
	return /* @__PURE__ */ U("div", {
		className: Q("nf-calendar", b),
		role: "group",
		"aria-label": y,
		"data-mode": x,
		"data-event-display": d,
		children: [
			!m && /* @__PURE__ */ H("div", {
				className: "nf-visually-hidden",
				id: C,
				children: ve
			}),
			m && /* @__PURE__ */ U("div", {
				className: "nf-calendar__header",
				children: [/* @__PURE__ */ H("div", {
					className: "nf-calendar__title",
					id: C,
					"aria-live": "polite",
					children: ve
				}), /* @__PURE__ */ U("div", {
					className: "nf-calendar__nav",
					children: [
						/* @__PURE__ */ H("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": S.previousMonth,
							"aria-disabled": we || void 0,
							onClick: () => !we && M(X),
							children: /* @__PURE__ */ H(At, {})
						}),
						p && /* @__PURE__ */ H("button", {
							type: "button",
							className: "nf-calendar__today",
							"aria-disabled": Ee || void 0,
							onClick: () => {
								Ee || (M(T), z(T));
							},
							children: S.today
						}),
						/* @__PURE__ */ H("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": S.nextMonth,
							"aria-disabled": Te || void 0,
							onClick: () => !Te && M(Ce),
							children: /* @__PURE__ */ H(jt, {})
						})
					]
				})]
			}),
			/* @__PURE__ */ U("table", {
				className: "nf-calendar__grid",
				role: "grid",
				"aria-labelledby": C,
				"aria-multiselectable": x === "range" || void 0,
				children: [/* @__PURE__ */ H("thead", { children: /* @__PURE__ */ H("tr", { children: xe.map((e) => /* @__PURE__ */ H("th", {
					scope: "col",
					abbr: Se.format(e),
					children: Y.format(e)
				}, e.getDay())) }) }), /* @__PURE__ */ H("tbody", {
					"data-animate": te ?? void 0,
					children: Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ H("tr", { children: fe.slice(t * 7, t * 7 + 7).map((e, t) => {
						if (!e) return /* @__PURE__ */ H("td", {}, t);
						let n = uo(e), r = $(e, T) === 0, i = ce(e), a = u?.[n] ?? [], o = !!J && $(e, J.start) >= 0 && $(e, J.end) <= 0, s = !!J && $(e, J.start) === 0, c = !!J && $(e, J.end) === 0, l = !q && o, p = x === "range" && J && $(J.start, J.end) !== 0 && o ? s ? "start" : c ? "end" : "middle" : void 0, m = !!P && $(e, P) === 0, h = {
							today: r,
							selected: l,
							unavailable: i,
							events: a
						}, y = [ye.format(e)];
						if (r && y.push(S.todayMark), x === "range" && l && s && y.push(S.rangeStart), x === "range" && l && c && !s && y.push(S.rangeEnd), m && y.push(S.rangeStart), a.length) {
							let e = a.map((e) => e.label), t = f && a.every((e) => !!f[e.tone ?? "primary"]) ? co.filter((e) => f[e]).map((e) => ({
								name: f[e],
								count: a.filter((t) => (t.tone ?? "primary") === e).length
							})).filter((e) => e.count > 0) : [];
							y.push(t.length ? S.eventsByTone(t, e) : S.events(a.length, e));
						}
						i && y.push(S.unavailable);
						let b = g ? g(e, h) : y.join("、"), C = !!K && $(e, K) === 0;
						return /* @__PURE__ */ H("td", {
							"aria-selected": l || m,
							"aria-current": r ? "date" : void 0,
							"data-band": p,
							"data-pending": q && p || void 0,
							children: /* @__PURE__ */ H("button", {
								type: "button",
								id: v?.(e),
								className: "nf-calendar__day",
								ref: (e) => {
									e ? oe.current.set(n, e) : oe.current.delete(n);
								},
								tabIndex: C ? 0 : -1,
								"aria-label": b,
								title: a.length ? b : void 0,
								"aria-disabled": i || void 0,
								"data-today": r || void 0,
								"data-selected": l && (x === "single" || s || c) || m || void 0,
								"data-preview": q && !m && I && $(e, I) === 0 || void 0,
								"data-out-of-range": W(e) || void 0,
								onClick: () => {
									z(e), ge(e);
								},
								onFocus: () => {
									z(e), P && ne(e), _?.(e);
								},
								onPointerEnter: () => P && !i && ne(e),
								onKeyDown: (t) => _e(t, e),
								children: /* @__PURE__ */ U("span", {
									className: "nf-calendar__mark",
									children: [
										/* @__PURE__ */ H("span", {
											className: "nf-calendar__number",
											"aria-hidden": "true",
											children: be.format(e.getDate())
										}),
										a.length > 0 && d === "dots" && /* @__PURE__ */ H("span", {
											className: "nf-calendar__dots",
											"aria-hidden": "true",
											children: a.slice(0, 3).map((e, t) => /* @__PURE__ */ H("span", {
												className: "nf-calendar__dot",
												"data-tone": e.tone ?? "primary"
											}, t))
										}),
										a.length > 0 && d === "count" && /* @__PURE__ */ H("span", {
											className: "nf-calendar__count",
											"aria-hidden": "true",
											"data-count": be.format(a.length)
										})
									]
								})
							})
						}, t);
					}) }, t))
				}, uo(j))]
			}),
			f && /* @__PURE__ */ H("ul", {
				className: "nf-calendar__legend",
				"aria-label": S.legend,
				children: co.filter((e) => f[e]).map((e) => /* @__PURE__ */ U("li", { children: [/* @__PURE__ */ H("span", {
					className: "nf-calendar__dot",
					"data-tone": e,
					"aria-hidden": "true"
				}), f[e]] }, e))
			}),
			x === "range" && /* @__PURE__ */ H("span", {
				className: "nf-visually-hidden",
				"aria-live": "polite",
				children: P ? S.pickEnd : ""
			})
		]
	});
}
// src/components/ActivityGrid/ActivityGrid.tsx
var xo = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
], So = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, Co = (e) => {
	if (e instanceof Date) return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
};
function wo(e, t = 17, n = 0) {
	let r = Co(e), i = new Date(r);
	i.setDate(i.getDate() - (r.getDay() - n + 7) % 7 - (t - 1) * 7);
	let a = [];
	for (let e = new Date(i); e <= r; e.setDate(e.getDate() + 1)) a.push(new Date(e));
	return {
		first: i,
		last: r,
		days: a
	};
}
var To = (e, t, n) => e <= 0 || t <= 0 ? 0 : Math.min(n, Math.max(1, Math.ceil(e / t * n - 1e-9)));
function Eo({ end: e, weeks: t = 17, weekStart: n = 0, values: r, levels: i = 4, max: a, toLevel: o = To, caption: s, hideCaption: c, summary: l, today: u, monthLabels: d = !0, weekdayLabels: f = !1, legend: p = !0, legendLabels: m, formatValue: h = (e) => e === null ? m?.none ?? "記録なし" : String(e), onPick: g, selected: _, onFocusDay: v, scrollLabel: y, className: b }) {
	let x = B(null), [S, C] = V(!1);
	L(() => {
		let e = x.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = () => C(e.scrollWidth > e.clientWidth + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []);
	let w = Co(e), T = u === void 0 ? void 0 : So(Co(u)), E = Math.max(1, a ?? Math.max(0, ...Object.values(r))), { first: D } = wo(w, t, n), O = So(w), k = Array.from({ length: t * 7 }, (e, t) => {
		let n = new Date(D);
		n.setDate(D.getDate() + t);
		let a = So(n), s = r[a], c = s === void 0 || a > O ? null : s;
		return {
			key: a,
			date: n,
			value: c,
			level: a > O ? "blank" : c === null ? T !== void 0 && a > T ? "future" : "none" : Math.max(0, Math.min(i, Math.round(o(c, E, i))))
		};
	}), A = (e) => `${Math.round(e / Math.max(1, i) * 1e3) / 10}%`, ee = (e) => `${e.date.getMonth() + 1}月${e.date.getDate()}日${e.key === T ? "（今日）" : ""} ${e.level === "future" ? "これからの日" : h(e.value, e.date)}`, j = Array.from({ length: t }, (e, t) => {
		let n = k.slice(t * 7, t * 7 + 7).find((e) => e.date.getDate() === 1 && e.level !== "blank");
		return n ? `${n.date.getMonth() + 1}月` : "";
	}), M = (e) => !!g && k[e] !== void 0 && k[e].value !== null, te = (e) => e === void 0 ? -1 : k.findIndex((t) => t.key === e), N = [te(_), te(T)].find((e) => e >= 0 && M(e)) ?? -1;
	if (N < 0) {
		for (let e = k.length - 1; e >= 0; e--) if (M(e)) {
			N = e;
			break;
		}
	}
	let P = ro(k.length, M, N < 0 ? null : N, (e, n, r) => {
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
	}), F = k.filter((e) => e.value !== null).length, I = `${k[0].date.getFullYear()}年${k[0].date.getMonth() + 1}月${k[0].date.getDate()}日`, ne = `${w.getFullYear()}年${w.getMonth() + 1}月${w.getDate()}日`, re = l === void 0 ? `${I}〜${ne}。記録のある日 ${F} 日。` : l, R = !!g;
	return /* @__PURE__ */ U("div", {
		className: Q("nf-activity-grid", b),
		"data-pickable": R || void 0,
		style: { "--nf-activity-grid-weeks": t },
		children: [/* @__PURE__ */ H("div", {
			ref: x,
			className: "nf-activity-grid__scroll",
			...S && !R ? {
				tabIndex: 0,
				role: "region",
				"aria-label": y ?? `${typeof s == "string" ? s : `${t}週間の記録`}（横にスクロール）`
			} : {},
			children: /* @__PURE__ */ U("table", {
				className: "nf-activity-grid__table",
				role: R ? "grid" : void 0,
				children: [
					/* @__PURE__ */ U("caption", {
						className: c ? "nf-visually-hidden" : "nf-activity-grid__caption",
						children: [s, re !== !1 && /* @__PURE__ */ U("span", {
							className: "nf-visually-hidden",
							children: [" ", re]
						})]
					}),
					d && /* @__PURE__ */ H("thead", {
						"aria-hidden": "true",
						children: /* @__PURE__ */ U("tr", { children: [/* @__PURE__ */ H("td", {
							className: "nf-activity-grid__corner",
							"data-shown": f || void 0
						}), j.map((e, n) => /* @__PURE__ */ H("td", {
							className: "nf-activity-grid__month",
							"data-end": n >= t - 2 || void 0,
							children: e && /* @__PURE__ */ H("span", { children: e })
						}, n))] })
					}),
					/* @__PURE__ */ H("tbody", { children: Array.from({ length: 7 }, (e, r) => /* @__PURE__ */ U("tr", { children: [/* @__PURE__ */ H("th", {
						scope: "row",
						className: f ? "nf-activity-grid__weekday" : "nf-visually-hidden",
						children: f ? /* @__PURE__ */ H("abbr", {
							title: `${xo[(r + n) % 7]}曜日`,
							children: xo[(r + n) % 7]
						}) : `${xo[(r + n) % 7]}曜日`
					}), Array.from({ length: t }, (e, t) => {
						let n = t * 7 + r, i = k[n];
						if (i.level === "blank") return /* @__PURE__ */ H("td", {}, i.key);
						let a = typeof i.level == "number" ? { "--nf-activity-grid-mix": A(i.level) } : void 0, o = ee(i), s = i.key === T ? "date" : void 0;
						return M(n) ? /* @__PURE__ */ H("td", {
							"aria-current": s,
							"aria-selected": i.key === _,
							children: /* @__PURE__ */ H("button", {
								type: "button",
								className: "nf-activity-grid__cell nf-activity-grid__pick",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								"data-selected": i.key === _ || void 0,
								style: a,
								"aria-label": o,
								title: o,
								onClick: () => g?.(i.key, i.value ?? 0),
								...P.cellProps(n)
							})
						}, i.key) : /* @__PURE__ */ U("td", {
							"aria-current": s,
							children: [/* @__PURE__ */ H("span", {
								className: "nf-activity-grid__cell",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								style: a,
								title: o
							}), /* @__PURE__ */ H("span", {
								className: "nf-visually-hidden",
								children: o
							})]
						}, i.key);
					})] }, r)) })
				]
			})
		}), p && /* @__PURE__ */ U("div", {
			className: "nf-activity-grid__legend",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ H("span", { children: m?.less ?? "少ない" }),
				Array.from({ length: i + 1 }, (e, t) => /* @__PURE__ */ H("span", {
					className: "nf-activity-grid__cell",
					"data-level": t,
					style: { "--nf-activity-grid-mix": A(t) }
				}, t)),
				/* @__PURE__ */ H("span", { children: m?.more ?? "多い" }),
				/* @__PURE__ */ H("span", {
					className: "nf-activity-grid__cell nf-activity-grid__legend-none",
					"data-level": "none"
				}),
				/* @__PURE__ */ H("span", { children: m?.none ?? "記録なし" })
			]
		})]
	});
}
// src/components/Chart/BarChart.tsx
function Do({ data: e, label: t, showLabel: n, orientation: r = "vertical", max: i, format: a = (e) => e, height: o = "4rem", edgeLabels: s = !0, className: c }) {
	let l = i ?? Math.max(1, ...e.map((e) => Math.max(e.value, e.secondary ?? 0))), u = (e) => `${Math.max(0, Math.min(1, e / l)) * 100}%`, d = e.some((e) => e.secondary !== void 0);
	return /* @__PURE__ */ U("figure", {
		className: Q("nf-bar-chart", c),
		"data-orientation": r,
		children: [
			n && /* @__PURE__ */ H("figcaption", {
				className: "nf-chart__label",
				"aria-hidden": "true",
				children: t
			}),
			r === "vertical" ? /* @__PURE__ */ U("div", {
				"aria-hidden": "true",
				children: [/* @__PURE__ */ H("div", {
					className: "nf-bar-chart__columns",
					style: { height: o },
					children: e.map((e, t) => /* @__PURE__ */ U("span", {
						className: "nf-bar-chart__column",
						title: `${e.label}：${e.value}`,
						children: [e.secondary !== void 0 && /* @__PURE__ */ H("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { height: u(e.secondary) }
						}), /* @__PURE__ */ H("span", {
							className: "nf-bar-chart__bar",
							style: { height: u(e.value) }
						})]
					}, t))
				}), s && e.length > 1 && /* @__PURE__ */ U("div", {
					className: "nf-bar-chart__edges",
					children: [/* @__PURE__ */ H("span", { children: e[0].label }), /* @__PURE__ */ H("span", { children: e[e.length - 1].label })]
				})]
			}) : /* @__PURE__ */ H("ul", {
				className: "nf-bar-chart__rows",
				"aria-hidden": "true",
				children: e.map((e, t) => /* @__PURE__ */ U("li", { children: [
					/* @__PURE__ */ H("span", {
						className: "nf-bar-chart__row-label",
						title: e.label,
						children: e.label
					}),
					/* @__PURE__ */ U("span", {
						className: "nf-bar-chart__track",
						children: [e.secondary !== void 0 && /* @__PURE__ */ H("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { width: u(e.secondary) }
						}), /* @__PURE__ */ H("span", {
							className: "nf-bar-chart__bar",
							style: { width: u(e.value) }
						})]
					}),
					/* @__PURE__ */ H("span", {
						className: "nf-bar-chart__value",
						children: a(e.value)
					})
				] }, t))
			}),
			/* @__PURE__ */ U("table", {
				className: "nf-visually-hidden",
				children: [/* @__PURE__ */ H("caption", { children: t }), /* @__PURE__ */ H("tbody", { children: e.map((e, t) => /* @__PURE__ */ U("tr", { children: [
					/* @__PURE__ */ H("th", {
						scope: "row",
						children: e.label
					}),
					/* @__PURE__ */ H("td", { children: a(e.value) }),
					d && /* @__PURE__ */ H("td", { children: e.secondary === void 0 ? "" : a(e.secondary) })
				] }, t)) })]
			})
		]
	});
}
// src/components/Chart/Sparkline.tsx
function Oo({ values: e, label: t, description: n, area: r, width: i = 96, height: a = 24, className: o }) {
	let s = e.length, c = Math.min(...e), l = Math.max(...e), u = l - c || 1, d = e.map((e, t) => [s < 2 ? i / 2 : 2 + t * (i - 4) / (s - 1), 2 + (1 - (e - c) / u) * (a - 4)]), f = d.map(([e, t]) => `${e.toFixed(1)},${t.toFixed(1)}`).join(" "), p = n ?? (s ? `最初 ${e[0]}、最後 ${e[s - 1]}、最小 ${c}、最大 ${l}` : "データなし"), m = d[s - 1];
	return /* @__PURE__ */ U("svg", {
		className: Q("nf-sparkline", o),
		viewBox: `0 0 ${i} ${a}`,
		width: i,
		height: a,
		role: "img",
		"aria-label": `${t}：${p}`,
		preserveAspectRatio: "none",
		children: [
			r && s > 1 && /* @__PURE__ */ H("polygon", {
				className: "nf-sparkline__area",
				points: `${d[0][0]},${a} ${f} ${m[0]},${a}`
			}),
			s > 1 && /* @__PURE__ */ H("polyline", {
				className: "nf-sparkline__line",
				points: f,
				vectorEffect: "non-scaling-stroke"
			}),
			m && /* @__PURE__ */ H("circle", {
				className: "nf-sparkline__dot",
				cx: m[0],
				cy: m[1],
				r: "2"
			})
		]
	});
}
// src/components/Stat/Stat.tsx
function ko({ children: e, className: t }) {
	return /* @__PURE__ */ H("dl", {
		className: Q("nf-stat-group", t),
		children: e
	});
}
function Ao({ label: e, value: t, unit: n, note: r, meter: i, size: a = "m", className: o }) {
	return /* @__PURE__ */ U("div", {
		className: Q("nf-stat", o),
		"data-size": a,
		children: [
			/* @__PURE__ */ H("dt", {
				className: "nf-stat__label",
				children: e
			}),
			/* @__PURE__ */ U("dd", {
				className: "nf-stat__value",
				children: [t, n && /* @__PURE__ */ H("span", {
					className: "nf-stat__unit",
					children: n
				})]
			}),
			i !== void 0 && /* @__PURE__ */ H("dd", {
				className: "nf-stat__meter",
				"aria-hidden": "true",
				children: /* @__PURE__ */ H("span", { style: { width: `${Math.max(0, Math.min(1, i)) * 100}%` } })
			}),
			r && /* @__PURE__ */ H("dd", {
				className: "nf-stat__note",
				children: r
			})
		]
	});
}
// src/components/MetaLine/MetaLine.tsx
function jo({ children: e, separator: t = "・", className: n }) {
	let r = N.toArray(e);
	return r.length ? /* @__PURE__ */ H("p", {
		className: Q("nf-meta-line", n),
		children: r.map((e, n) => /* @__PURE__ */ U(P, { children: [n > 0 && /* @__PURE__ */ H("span", {
			className: "nf-meta-line__sep",
			"aria-hidden": "true",
			children: t
		}), e] }, n))
	}) : null;
}
// src/components/Checklist/Checklist.tsx
function Mo({ children: e, className: t }) {
	return /* @__PURE__ */ H("ul", {
		className: Q("nf-checklist", t),
		children: e
	});
}
function No({ done: e, children: t, meta: n, doneLabel: r = "完了", todoLabel: i = "未完了", className: a }) {
	return /* @__PURE__ */ U("li", {
		className: Q("nf-checklist__item", a),
		"data-done": e || void 0,
		children: [
			/* @__PURE__ */ H("span", {
				className: "nf-checklist__mark",
				"aria-hidden": "true",
				children: e ? /* @__PURE__ */ H(wt, { weight: "semibold" }) : /* @__PURE__ */ H("span", { className: "nf-checklist__dot" })
			}),
			/* @__PURE__ */ U("span", {
				className: "nf-visually-hidden",
				children: [e ? r : i, "："]
			}),
			/* @__PURE__ */ H("span", {
				className: "nf-checklist__text",
				children: t
			}),
			n && /* @__PURE__ */ H("span", {
				className: "nf-checklist__meta",
				children: n
			})
		]
	});
}
// src/components/Prose/Prose.tsx
function Po({ children: e, textMediaGap: t, mediaGap: n, measure: r, axis: i, bleed: a, className: o }) {
	return /* @__PURE__ */ H("div", {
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
var Fo = 1e3, Io = (e) => Math.min(1, Math.max(0, e / Fo)), Lo = (e) => e < 250 ? "shallow" : e < 700 ? "mid" : "deep";
function Ro({ id: e, depth: t, to: n, label: r, media: i, labelledBy: a, size: o = "screen", children: s, className: c }) {
	let l = `${e}-depth`, u = {
		"--_depth-from": Io(t),
		"--_depth-to": Io((t + (n ?? t)) / 2),
		"--_depth-next": Io(n ?? t)
	};
	return /* @__PURE__ */ U("section", {
		id: e,
		className: Q("nf-depth-section", c),
		"aria-labelledby": a ?? l,
		style: u,
		"data-zone": Lo(t),
		"data-has-media": i ? !0 : void 0,
		"data-size": o === "content" ? "content" : void 0,
		children: [
			i && /* @__PURE__ */ H("div", {
				className: "nf-depth-section__media",
				"aria-hidden": "true",
				children: i
			}),
			/* @__PURE__ */ H("div", {
				className: "nf-depth-section__head",
				children: /* @__PURE__ */ H("div", {
					className: "nf-container",
					children: /* @__PURE__ */ U("p", {
						id: l,
						className: "nf-depth-section__mark",
						children: [/* @__PURE__ */ H("span", {
							className: "nf-depth-section__label",
							children: r
						}), /* @__PURE__ */ U("span", {
							className: "nf-depth-section__depth",
							children: [t, "m"]
						})]
					})
				})
			}),
			/* @__PURE__ */ H("div", {
				className: "nf-depth-section__body",
				children: s
			})
		]
	});
}
// src/components/DepthGauge/DepthGauge.tsx
var zo = `(min-width: ${_.pc})`, Bo = .4, Vo = .5, Ho = .75;
function Uo({ items: e, label: t = "深さ", floating: n = !0, className: r }) {
	let [i, a] = V({
		current: 0,
		depth: e[0]?.depth ?? 0,
		away: !0
	}), [o, s] = V(!1);
	L(() => {
		let e = window.matchMedia(zo), t = () => s(e.matches);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let c = e.map((e) => `${e.id}:${e.depth}`).join(",");
	return L(() => {
		let t = 0, n = () => {
			t = 0;
			let n = window.innerHeight, r = e.map((e) => document.getElementById(e.id)?.getBoundingClientRect() ?? null), i = 0;
			r.forEach((e, t) => {
				e && e.top <= n * Bo && (i = t);
			});
			let o = e[i]?.depth ?? 0, s = r[r.length - 1], c = window.scrollY < n * Vo || !!s && s.bottom < n * Ho;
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
	}, [c]), /* @__PURE__ */ U("nav", {
		className: Q("nf-depth-gauge", r),
		"aria-label": t,
		"data-floating": n || void 0,
		"data-away": n && i.away || void 0,
		"data-nf-offgrid": n && o ? "" : void 0,
		children: [/* @__PURE__ */ U("p", {
			className: "nf-depth-gauge__now",
			"aria-hidden": "true",
			children: [i.depth, /* @__PURE__ */ H("span", { children: "m" })]
		}), /* @__PURE__ */ H("ol", {
			className: "nf-depth-gauge__list",
			children: e.map((e, t) => /* @__PURE__ */ H("li", {
				className: "nf-depth-gauge__item",
				children: /* @__PURE__ */ U("a", {
					className: "nf-depth-gauge__link",
					href: `#${e.id}`,
					"aria-current": t === i.current ? "location" : void 0,
					children: [/* @__PURE__ */ H("span", {
						className: "nf-depth-gauge__label",
						children: e.label
					}), /* @__PURE__ */ U("span", {
						className: "nf-depth-gauge__depth",
						children: [e.depth, "m"]
					})]
				})
			}, e.id))
		})]
	});
}
export { bn as ANCHOR_SCROLL_ATTRIBUTE, En as ANCHOR_SMOOTH_MAX_VIEWPORTS, Rr as Accordion, zr as AccordionItem, Eo as ActivityGrid, cr as Alert, Zi as AnchorNav, Ca as AppHeader, wa as AppHeaderLink, Da as AppShell, nn as ArrowDownIcon, rn as ArrowLeftIcon, an as ArrowRightIcon, tn as ArrowUpIcon, eo as Badge, fr as Banner, Do as BarChart, Kt as BellIcon, hn as BubblesIcon, zn as Button, bo as Calendar, Gt as CalendarIcon, ya as Card, ba as Carousel, wt as CheckIcon, Hn as Checkbox, Mo as Checklist, No as ChecklistItem, Ot as ChevronDownIcon, At as ChevronLeftIcon, jt as ChevronRightIcon, kt as ChevronUpIcon, Yt as ClockIcon, Et as CloseIcon, pn as CollapseIcon, Jr as ConfirmDialog, cn as CopyIcon, Za as DashboardGrid, oo as DateGrid, Uo as DepthGauge, Ro as DepthSection, Kr as Dialog, Gr as DialogClose, zt as DiceIcon, sn as DownloadIcon, ln as EditIcon, Ua as EmptyState, Ut as ErrorIcon, ur as ErrorSummary, fn as ExpandIcon, Mt as ExternalIcon, Zt as EyeIcon, dn as FilterIcon, Ri as Footer, It as GripIcon, Si as Header, Vi as Hero, Wt as HomeIcon, ke as Icon, Bt as InfoIcon, ha as Kasumi, ga as KasumiLayer, xn as LANDING_ATTRIBUTE, Sn as LANDING_TARGETS, Bn as Link, Nt as LinkIcon, Xt as LockIcon, r as MOTION_ATTRIBUTE, e as MOTION_PAUSED, Ui as Media, Dt as MenuIcon, jo as MetaLine, Tt as MinusIcon, Ia as ModeToggle, Qt as MonitorIcon, en as MoonIcon, Ha as MotionPauseToggle, za as MotionPreference, t as NatureTheme, Oa as NavRail, oi as Navigation, ri as NavigationPlacementContext, Qa as Pager, Ga as Panel, gn as PauseIcon, _n as PlayIcon, on as PlusIcon, Po as Prose, u as RISE_ATTRIBUTE, o as RISE_TARGET_ATTRIBUTE, nr as Radio, tr as RadioGroup, mn as RefreshIcon, Lt as ResetIcon, ta as Reveal, In as STAGGER_MAX_STEPS, Pt as SearchIcon, Gi as Section, Wi as SectionHeading, rr as Select, Jt as SettingsIcon, ni as Sheet, Xr as SheetClose, Rt as ShuffleIcon, Ft as SortIcon, Oo as Sparkline, Ki as Stack, Ao as Stat, ko as StatGroup, ka as StatusBar, Aa as StatusItem, Vt as SuccessIcon, $t as SunIcon, Jn as Switch, Cr as TOAST_ACTION_EXTRA, Zn as TOOLTIP_DELAY, no as Table, Br as Tabs, Ur as TabsList, Wr as TabsPanel, Hr as TabsRoot, to as Tag, Vn as TextField, qn as Textarea, Fr as ToastProvider, _a as ToggleButton, va as ToggleButtonGroup, dr as ToneAction, $n as Tooltip, er as TooltipGroup, un as TrashIcon, qt as UserIcon, la as Utakata, Pn as VIEW_TRANSITION_ATTRIBUTE, Ht as WarningIcon, So as activityDateKey, To as activityLevel, wo as activityRange, ir as alertToneLabels, Dn as anchorScrollSmooth, On as anchorTarget, h as baseTheme, _ as breakpoints, uo as calendarDateKey, C as colorPalettes, ee as colorTones, Mr as createToaster, E as defineTheme, Se as hasFilled, vn as iconList, we as iconSizes, Ce as iconStroke, Te as iconWeights, l as isMotionPaused, jn as landOnAnchor, T as mistTheme, f as modeScript, v as modes, S as mossTheme, yn as motionAllowed, p as motionScript, O as oceanTheme, y as ref, k as resolveMode, c as riseOnView, i as setMotionPaused, Ln as staggerStyle, Mn as startAnchorLanding, Fn as startViewTransition, Ee as strokeWeight, d as subscribeMotionPaused, D as tailwindTokens, A as themeDefinitions, w as themeModes, x as themeNames, b as themeScopeModes, m as themeScopeTokens, j as themeTokens, Nr as toast, Er as toastDuration, wr as toastStays, vr as toastToneDuration, te as tokenAliases, g as tokens, Nn as useAnchorLanding, Ji as useAnchorSpy, Ba as useMotionPaused, Va as useMotionPreference, n as useNatureTheme, ea as useReveal, Rn as useRiseOnView, s as useThemeComponents, a as useThemeVariant, Pr as useToast, M as vars };
