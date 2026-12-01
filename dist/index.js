"use client";
import { a as e, c as t, l as n, n as r, o as i, r as a, s as o, t as s, u as c } from "./motionPause-VnYGxHu1.js";
import { r as l, t as u } from "./motionScript--FvetkYc.js";
import { _ as d, a as f, c as p, d as m, f as h, g, h as _, i as v, l as y, m as b, n as x, o as S, p as C, r as w, s as T, t as E, u as D, v as ee } from "./registry-C7lKl2_1.js";
import { Children as O, Fragment as te, cloneElement as k, createContext as A, useCallback as ne, useContext as j, useEffect as M, useId as N, useLayoutEffect as re, useMemo as ie, useRef as P, useState as F, useSyncExternalStore as ae } from "react";
import { Fragment as I, jsx as L, jsxs as R } from "react/jsx-runtime";
import { Button as z } from "@base-ui/react/button";
import { useRender as B } from "@base-ui/react/use-render";
import { mergeProps as oe } from "@base-ui/react/merge-props";
import { Field as V } from "@base-ui/react/field";
import { Input as se } from "@base-ui/react/input";
import { Checkbox as ce } from "@base-ui/react/checkbox";
import { RadioGroup as le } from "@base-ui/react/radio-group";
import { Radio as ue } from "@base-ui/react/radio";
import { Select as H } from "@base-ui/react/select";
import { Accordion as U } from "@base-ui/react/accordion";
import { Tabs as W } from "@base-ui/react/tabs";
import { Dialog as G } from "@base-ui/react/dialog";
import { NavigationMenu as de } from "@base-ui/react/navigation-menu";
import { Toggle as fe } from "@base-ui/react/toggle";
import { ToggleGroup as pe } from "@base-ui/react/toggle-group";
// src/icons/glyph.ts
var K = (e) => e, me = (e) => e.parts.some((e) => e.fill === "filled"), q = (e, t, n) => `M${e + n} ${t}a${n} ${n} 0 1 1-${2 * n} 0 ${n} ${n} 0 0 1 ${2 * n} 0Z`, he = {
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
}, ge = [
	16,
	20,
	24
], _e = ["regular", "semibold"], ve = (e, t, n) => e.dense && t === 16 ? "regular" : n, ye = { transition: "fill-opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing), opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing)" };
function be({ glyph: e, size: t = 16, weight: n = "regular", filled: r = !1, label: i, ...a }) {
	let o = r && me(e), s = e.parts.filter((e) => e.cut), c = "nf-icon-cut-" + N().replace(/[^\w-]/g, "");
	return /* @__PURE__ */ R("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: he[t][ve(e, t, n)],
		strokeLinecap: "round",
		strokeLinejoin: "round",
		focusable: "false",
		"data-icon": e.name,
		"data-filled": o || void 0,
		...i ? {
			role: "img",
			"aria-label": i
		} : { "aria-hidden": !0 },
		...a,
		children: [s.length > 0 && /* @__PURE__ */ R("mask", {
			id: c,
			maskUnits: "userSpaceOnUse",
			x: "0",
			y: "0",
			width: "24",
			height: "24",
			children: [/* @__PURE__ */ L("rect", {
				width: "24",
				height: "24",
				fill: "#fff",
				stroke: "none"
			}), s.map((e, t) => /* @__PURE__ */ L("path", {
				d: e.d,
				stroke: "#000",
				fill: e.fill === "always" ? "#000" : "none",
				vectorEffect: "non-scaling-stroke"
			}, t))]
		}), e.parts.map((e, t) => /* @__PURE__ */ L("path", {
			d: e.d,
			fill: e.fill ? "currentColor" : void 0,
			fillOpacity: e.fill === "filled" && !o ? 0 : void 0,
			opacity: e.cut && o ? 0 : void 0,
			mask: s.length > 0 && e.fill === "filled" ? `url(#${c})` : void 0,
			vectorEffect: "non-scaling-stroke",
			style: e.fill === "filled" || e.cut ? ye : void 0
		}, t))]
	});
}
var J = (e) => {
	let t = (t) => /* @__PURE__ */ L(be, {
		glyph: e,
		...t
	});
	return t.displayName = e.name.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase()) + "Icon", t.glyph = e, t;
}, xe = K({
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
}), Se = K({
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
}), Ce = K({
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
}), we = K({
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
}), Te = K({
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
}), Ee = K({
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
}), De = K({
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
}), Oe = K({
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
	parts: [{ d: q(12, 12, 9) }, { d: "M12 7v5l3.5 2" }]
}), ke = K({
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
}), Ae = K({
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
		d: [8, 16].flatMap((e) => [8, 16].map((t) => q(e, t, .75))).join(""),
		fill: "always"
	}]
}), je = K({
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
			d: q(12, 16.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), Me = K({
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
}), Ne = K({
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
	parts: [{ d: "M2.5 12C4.5 7.5 8 5.5 12 5.5s7.5 2 9.5 6.5c-2 4.5-5.5 6.5-9.5 6.5S4.5 16.5 2.5 12Z" }, { d: q(12, 12, 3) }]
}), Pe = K({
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
		].map((t) => q(e, t, .75))).join(""),
		fill: "always"
	}]
}), Fe = K({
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
}), Ie = K({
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
			d: q(12, 12, 9),
			fill: "filled"
		},
		{
			d: "M12 11v5.5",
			cut: !0
		},
		{
			d: q(12, 7.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), Le = K({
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
}), Re = K({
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
}), ze = K({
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
}), Be = K({
	name: "minus",
	meaning: "一部だけ選択（Checkbox の indeterminate）",
	aliases: [
		"マイナス",
		"indeterminate",
		"dash"
	],
	keyline: "landscape",
	parts: [{ d: "M5 12h14" }]
}), Ve = K({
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
}), He = K({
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
}), Ue = K({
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
}), We = K({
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
	parts: [{ d: q(10, 10, 7) }, { d: "M15 15l6 6" }]
}), Ge = (e, t) => {
	let n = (t - 90) * Math.PI / 180;
	return `${+(12 + e * Math.cos(n)).toFixed(2)} ${+(12 + e * Math.sin(n)).toFixed(2)}`;
}, Ke = K({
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
			return `${t ? "L" : "M"}${Ge(6.8, n - 15)}L${Ge(9, n - 9)}L${Ge(9, n + 9)}L${Ge(6.8, n + 15)}A6.8 6.8 0 0 1 ${Ge(6.8, n + 30)}`;
		}).join("") + "Z",
		fill: "filled"
	}, {
		d: q(12, 12, 3),
		cut: !0
	}]
}), qe = K({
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
}), Je = K({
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
}), Ye = K({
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
		d: q(12, 12, 9),
		fill: "filled"
	}, {
		d: "M8 12.5l2.75 2.75L16 10",
		cut: !0
	}]
}), Xe = K({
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
}), Ze = K({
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
		d: q(12, 8, 4),
		fill: "filled"
	}, {
		d: "M4.5 20c0-3.3 3.4-5.5 7.5-5.5s7.5 2.2 7.5 5.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1Z",
		fill: "filled"
	}]
}), Qe = K({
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
			d: q(12, 17.25, .75),
			fill: "always",
			cut: !0
		}
	]
}), $e = K({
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
}), et = K({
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
}), tt = K({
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
}), nt = K({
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
}), rt = K({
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
}), it = K({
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
}), at = K({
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
}), ot = K({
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
}), st = K({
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
}), ct = K({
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
}), lt = K({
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
}), ut = K({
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
}), dt = K({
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
}), ft = J(Ce), pt = J(Be), mt = J(ke), ht = J(ze), Y = J(we), gt = J(De), _t = J(Te), vt = J(Ee), yt = J(Me), bt = J(Le), xt = J(We), St = J(Je), Ct = J(Pe), wt = J(Ue), Tt = J(qe), Et = J(Ae), Dt = J(Ie), Ot = J(Ye), kt = J(Qe), At = J(je), jt = J(Fe), Mt = J(Se), Nt = J(xe), Pt = J(Ze), Ft = J(Ke), It = J(Oe), Lt = J(Re), Rt = J(Ne), zt = J(Ve), Bt = J(Xe), Vt = J(He), Ht = J($e), Ut = J(et), Wt = J(tt), Gt = J(nt), Kt = J(rt), qt = J(it), Jt = J(at), Yt = J(ot), Xt = J(st), Zt = J(ct), Qt = J(lt), $t = J(ut), en = J(dt), tn = [
	ft,
	pt,
	mt,
	ht,
	Y,
	gt,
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
	en
];
// src/motion/motionAllowed.ts
function nn() {
	return typeof window > "u" || a() ? !1 : !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
// src/motion/anchorLanding.ts
var rn = "data-nf-anchor-scroll", an = "data-nf-landing", on = "h1, h2, h3, h4, h5, h6, [data-nf-landing-target]", sn = 120, cn = 1500, ln = /* @__PURE__ */ new WeakMap();
function un(e) {
	if (typeof document > "u") return null;
	let t = e.replace(/^#/, "");
	if (!t) return null;
	try {
		t = decodeURIComponent(t);
	} catch {}
	return document.getElementById(t);
}
function dn(e, t = on) {
	if (typeof window > "u" || !e) return;
	let n = typeof e == "string" ? un(e) : e;
	if (!n || t && !n.matches(t) || !nn()) return;
	ln.get(n)?.();
	let r = 0, i = 0, a = () => {
		window.removeEventListener("scroll", s, !0), clearTimeout(r), clearTimeout(i), ln.delete(n);
	}, o = () => {
		a(), n.removeAttribute(an), n.offsetWidth, n.setAttribute(an, "");
		let e = (t) => {
			t.target === n && (n.removeAttribute(an), n.removeEventListener("animationend", e), n.removeEventListener("animationcancel", e));
		};
		n.addEventListener("animationend", e), n.addEventListener("animationcancel", e);
	}, s = () => {
		clearTimeout(r), r = window.setTimeout(o, sn);
	};
	window.addEventListener("scroll", s, {
		capture: !0,
		passive: !0
	}), r = window.setTimeout(o, sn), i = window.setTimeout(o, cn), ln.set(n, a);
}
function fn({ smooth: e = !0, highlight: t = !0, selector: n = on } = {}) {
	if (typeof document > "u") return () => {};
	let r = document.documentElement;
	if (e && r.setAttribute(rn, ""), !t) return () => e && r.removeAttribute("data-nf-anchor-scroll");
	let i = (e) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let t = e.target?.closest?.("a[href]");
		if (!t || t.target && t.target !== "_self") return;
		let r = new URL(t.href, window.location.href), i = window.location;
		r.hash && r.origin === i.origin && r.pathname === i.pathname && r.search === i.search && setTimeout(() => dn(r.hash, n), 0);
	}, a = () => dn(window.location.hash, n);
	return document.addEventListener("click", i), window.addEventListener("hashchange", a), () => {
		document.removeEventListener("click", i), window.removeEventListener("hashchange", a), e && r.removeAttribute(rn);
	};
}
// src/motion/useAnchorLanding.ts
function pn({ smooth: e = !0, highlight: t = !0, selector: n } = {}) {
	M(() => fn({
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
var mn = "data-nf-view-transition";
async function hn(e) {
	let t = typeof document > "u" ? void 0 : document;
	if (!t?.startViewTransition || !nn()) {
		await e();
		return;
	}
	let n = t.documentElement, r = n.hasAttribute(mn);
	n.setAttribute(mn, "");
	try {
		await t.startViewTransition(e).finished;
	} catch {} finally {
		r || n.removeAttribute(mn);
	}
}
// src/components/_shared/cx.ts
var X = (...e) => e.filter(Boolean).join(" ") || void 0;
// src/components/Button/Button.tsx
function Z({ variant: e = "primary", size: t, className: n, ...r }) {
	let i = c("Button", t, "m");
	return /* @__PURE__ */ L(z, {
		...r,
		className: X("nf-button", n),
		"data-variant": e,
		"data-size": i
	});
}
// src/components/Link/Link.tsx
function gn({ render: e, external: t, className: n, children: r, ...i }) {
	return B({
		defaultTagName: "a",
		render: e,
		props: oe({
			className: X("nf-link", n),
			...t ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			children: /* @__PURE__ */ R(I, { children: [r, t && /* @__PURE__ */ R(I, { children: [/* @__PURE__ */ L(yt, { className: "nf-link__external" }), /* @__PURE__ */ L("span", {
				className: "nf-visually-hidden",
				children: "（新しいタブで開く）"
			})] })] })
		}, i)
	});
}
// src/components/TextField/TextField.tsx
function _n({ label: e, description: t, error: n, className: r, required: i, disabled: a, ...o }) {
	return /* @__PURE__ */ R(V.Root, {
		className: X("nf-field", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ R(V.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ L("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ L(se, {
				className: "nf-control",
				required: i,
				...o
			}),
			t && /* @__PURE__ */ L(V.Description, {
				className: "nf-field__description",
				children: t
			}),
			n ? /* @__PURE__ */ L(V.Error, {
				className: "nf-field__error",
				match: !0,
				children: n
			}) : /* @__PURE__ */ R(I, { children: [
				i && /* @__PURE__ */ L(V.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "入力してください"
				}),
				/* @__PURE__ */ L(V.Error, {
					className: "nf-field__error",
					match: "typeMismatch",
					children: "形式を確認してください"
				}),
				/* @__PURE__ */ L(V.Error, {
					className: "nf-field__error",
					match: "rangeUnderflow",
					children: o.min === void 0 ? "値が小さすぎます" : `${o.min}以上で入力してください`
				}),
				/* @__PURE__ */ L(V.Error, {
					className: "nf-field__error",
					match: "rangeOverflow",
					children: o.max === void 0 ? "値が大きすぎます" : `${o.max}以下で入力してください`
				})
			] })
		]
	});
}
// src/components/Checkbox/Checkbox.tsx
function vn({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ R("label", {
		className: X("nf-checkbox", t),
		children: [/* @__PURE__ */ L(ce.Root, {
			className: "nf-checkbox__box",
			...n,
			children: /* @__PURE__ */ R(ce.Indicator, {
				className: "nf-checkbox__indicator",
				children: [/* @__PURE__ */ L(ft, {
					className: "nf-checkbox__check",
					weight: "semibold"
				}), /* @__PURE__ */ L(pt, {
					className: "nf-checkbox__minus",
					weight: "semibold"
				})]
			})
		}), e]
	});
}
// src/components/Radio/Radio.tsx
function yn({ label: e, className: t, children: n, ...r }) {
	let i = N();
	return /* @__PURE__ */ R("div", {
		className: X("nf-field", "nf-radio-group", t),
		children: [/* @__PURE__ */ L("div", {
			id: i,
			className: "nf-field__label",
			children: e
		}), /* @__PURE__ */ L(le, {
			"aria-labelledby": i,
			className: "nf-radio-group__items",
			...r,
			children: n
		})]
	});
}
function bn({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ R("label", {
		className: X("nf-radio", t),
		children: [/* @__PURE__ */ L(ue.Root, {
			className: "nf-radio__circle",
			...n,
			children: /* @__PURE__ */ L(ue.Indicator, { className: "nf-radio__dot" })
		}), e]
	});
}
// src/components/Select/Select.tsx
function xn({ label: e, items: t, placeholder: n = "選択してください", error: r, onValueChange: i, className: a, ...o }) {
	return /* @__PURE__ */ L(V.Root, {
		className: X("nf-field", "nf-select", a),
		invalid: r ? !0 : void 0,
		disabled: o.disabled,
		children: /* @__PURE__ */ R(H.Root, {
			items: t,
			onValueChange: (e) => i?.(e),
			...o,
			children: [
				/* @__PURE__ */ R(H.Label, {
					className: "nf-field__label",
					children: [e, o.required && /* @__PURE__ */ L("span", {
						className: "nf-field__required",
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				/* @__PURE__ */ R(H.Trigger, {
					className: "nf-control nf-select__trigger",
					children: [/* @__PURE__ */ L(H.Value, {
						className: "nf-select__value",
						placeholder: n
					}), /* @__PURE__ */ L(H.Icon, {
						className: "nf-select__icon",
						children: /* @__PURE__ */ L(Y, {})
					})]
				}),
				r ? /* @__PURE__ */ L(V.Error, {
					className: "nf-field__error",
					match: !0,
					children: r
				}) : o.required && /* @__PURE__ */ L(V.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "選択してください"
				}),
				/* @__PURE__ */ L(H.Portal, { children: /* @__PURE__ */ L(H.Positioner, {
					className: "nf-select__positioner",
					sideOffset: 4,
					alignItemWithTrigger: !1,
					children: /* @__PURE__ */ L(H.Popup, {
						className: "nf-select__popup",
						children: /* @__PURE__ */ L(H.List, {
							className: "nf-select__list",
							children: t.map((e) => /* @__PURE__ */ R(H.Item, {
								value: e.value,
								disabled: e.disabled,
								className: "nf-select__item",
								children: [/* @__PURE__ */ L(H.ItemIndicator, {
									className: "nf-select__item-indicator",
									children: /* @__PURE__ */ L(ft, {})
								}), /* @__PURE__ */ L(H.ItemText, { children: e.label })]
							}, e.value))
						})
					})
				}) })
			]
		})
	});
}
// src/components/Accordion/Accordion.tsx
function Sn({ className: e, ...t }) {
	return /* @__PURE__ */ L(U.Root, {
		className: X("nf-accordion", e),
		...t
	});
}
function Cn({ title: e, children: t, className: n, ...r }) {
	return /* @__PURE__ */ R(U.Item, {
		className: X("nf-accordion__item", n),
		...r,
		children: [/* @__PURE__ */ L(U.Header, {
			className: "nf-accordion__header",
			children: /* @__PURE__ */ R(U.Trigger, {
				className: "nf-accordion__trigger",
				children: [/* @__PURE__ */ L("span", { children: e }), /* @__PURE__ */ L(Y, { className: "nf-accordion__icon" })]
			})
		}), /* @__PURE__ */ L(U.Panel, {
			className: "nf-accordion__panel",
			children: /* @__PURE__ */ L("div", {
				className: "nf-accordion__content",
				children: t
			})
		})]
	});
}
// src/components/Tabs/Tabs.tsx
function wn({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, className: i, ...a }) {
	return /* @__PURE__ */ R(W.Root, {
		className: X("nf-tabs", i),
		value: t,
		defaultValue: n,
		onValueChange: (e) => r?.(e),
		children: [/* @__PURE__ */ R(W.List, {
			className: "nf-tabs__list",
			"aria-label": a["aria-label"],
			children: [e.map((e) => /* @__PURE__ */ L(W.Tab, {
				value: e.value,
				disabled: e.disabled,
				className: "nf-tabs__tab",
				children: e.label
			}, e.value)), /* @__PURE__ */ L(W.Indicator, { className: "nf-tabs__indicator" })]
		}), e.map((e) => /* @__PURE__ */ L(W.Panel, {
			value: e.value,
			className: "nf-tabs__panel",
			children: e.content
		}, e.value))]
	});
}
// src/components/Dialog/Dialog.tsx
var Tn = G.Close;
function En({ trigger: e, title: t, description: n, children: r, footer: i, open: a, defaultOpen: o, onOpenChange: s, onOpenChangeComplete: c }) {
	return /* @__PURE__ */ R(G.Root, {
		open: a,
		defaultOpen: o,
		onOpenChange: (e) => s?.(e),
		onOpenChangeComplete: c,
		children: [e && /* @__PURE__ */ L(G.Trigger, { render: e }), /* @__PURE__ */ R(G.Portal, { children: [/* @__PURE__ */ L(G.Backdrop, { className: "nf-dialog__backdrop" }), /* @__PURE__ */ R(G.Popup, {
			className: "nf-dialog__popup",
			children: [
				/* @__PURE__ */ L(G.Title, {
					className: "nf-dialog__title",
					children: t
				}),
				n && /* @__PURE__ */ L(G.Description, {
					className: "nf-dialog__description",
					children: n
				}),
				r && /* @__PURE__ */ L("div", {
					className: "nf-dialog__body",
					children: r
				}),
				/* @__PURE__ */ L("div", {
					className: "nf-dialog__footer",
					children: i ?? /* @__PURE__ */ L(G.Close, {
						render: /* @__PURE__ */ L(Z, { variant: "secondary" }),
						children: "閉じる"
					})
				}),
				/* @__PURE__ */ L(G.Close, {
					className: "nf-dialog__close",
					"aria-label": "閉じる",
					children: /* @__PURE__ */ L(mt, {})
				})
			]
		})] })]
	});
}
// src/components/Navigation/Navigation.tsx
var Dn = A({ placement: "bar" });
function On({ items: e, className: t, "aria-label": n = "メイン" }) {
	let { placement: r, onNavigate: i } = j(Dn);
	return /* @__PURE__ */ L(de.Root, {
		className: X("nf-navigation", t),
		"data-placement": r,
		orientation: r === "drawer" ? "vertical" : "horizontal",
		"aria-label": n,
		children: /* @__PURE__ */ L(de.List, {
			className: "nf-navigation__list",
			children: e.map((e) => /* @__PURE__ */ L(de.Item, {
				className: "nf-navigation__item",
				children: /* @__PURE__ */ L(de.Link, {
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
var kn = `(min-width: ${T.pc})`;
function An({ variant: e, material: t, logo: n, navigation: r, actions: i, drawerActions: a, skipTo: o, skipLabel: s = "本文へスキップ", menuLabel: l = "メニュー", className: u }) {
	let d = c("Header", e, "standard"), [f, p] = F(!1);
	return M(() => {
		if (!f) return;
		let e = window.matchMedia(kn), t = () => e.matches && p(!1);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [f]), /* @__PURE__ */ R("header", {
		className: X("nf-header", u),
		"data-variant": d,
		"data-material": t || void 0,
		children: [o && /* @__PURE__ */ L("a", {
			className: "nf-header__skip",
			href: o,
			children: s
		}), /* @__PURE__ */ R("div", {
			className: "nf-container nf-header__inner",
			children: [
				/* @__PURE__ */ L("div", {
					className: "nf-header__logo",
					children: n
				}),
				r && /* @__PURE__ */ L(Dn.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ L("div", {
						className: "nf-header__nav",
						children: r
					})
				}),
				i && /* @__PURE__ */ L("div", {
					className: "nf-header__actions",
					children: i
				}),
				r && /* @__PURE__ */ R(G.Root, {
					open: f,
					onOpenChange: p,
					children: [/* @__PURE__ */ R(G.Trigger, {
						className: "nf-header__menu-button",
						children: [/* @__PURE__ */ L(ht, { size: 20 }), /* @__PURE__ */ L("span", { children: l })]
					}), /* @__PURE__ */ R(G.Portal, { children: [/* @__PURE__ */ L(G.Backdrop, { className: "nf-header__backdrop" }), /* @__PURE__ */ R(G.Popup, {
						className: "nf-header__drawer",
						"data-variant": d,
						children: [
							/* @__PURE__ */ R("div", {
								className: "nf-header__drawer-head",
								children: [/* @__PURE__ */ L(G.Title, {
									className: "nf-header__drawer-title",
									children: l
								}), /* @__PURE__ */ L(G.Close, {
									className: "nf-header__close",
									"aria-label": "閉じる",
									children: /* @__PURE__ */ L(mt, { size: 20 })
								})]
							}),
							/* @__PURE__ */ L(Dn.Provider, {
								value: {
									placement: "drawer",
									onNavigate: () => p(!1)
								},
								children: r
							}),
							a && /* @__PURE__ */ L("div", {
								className: "nf-header__drawer-actions",
								onClick: () => p(!1),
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
var jn = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return k(e, {
			className: X("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ L("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function Mn({ variant: e, logo: t, description: n, groups: r, navigationLabel: i = "フッター", copyright: a, className: o }) {
	let s = c("Footer", e, "standard");
	return /* @__PURE__ */ R("footer", {
		className: X("nf-footer", o),
		"data-variant": s,
		children: [s === "ocean" && /* @__PURE__ */ L("svg", {
			className: "nf-footer__wave",
			viewBox: "0 0 1440 48",
			preserveAspectRatio: "none",
			"aria-hidden": "true",
			focusable: "false",
			children: /* @__PURE__ */ L("path", {
				d: "M0 24C180 4 360 4 540 22S900 44 1080 26 1350 6 1440 18",
				vectorEffect: "non-scaling-stroke"
			})
		}), /* @__PURE__ */ R("div", {
			className: "nf-container nf-footer__inner",
			children: [
				(t || n) && /* @__PURE__ */ R("div", {
					className: "nf-footer__brand",
					children: [t && /* @__PURE__ */ L("div", {
						className: "nf-footer__logo",
						children: t
					}), n && /* @__PURE__ */ L("p", {
						className: "nf-footer__description",
						children: n
					})]
				}),
				r && r.length > 0 && /* @__PURE__ */ L("nav", {
					className: "nf-footer__nav",
					"aria-label": i,
					children: r.map((e, t) => /* @__PURE__ */ R("div", {
						className: "nf-footer__group",
						children: [/* @__PURE__ */ L("p", {
							className: "nf-footer__group-title",
							children: e.title
						}), /* @__PURE__ */ L("ul", {
							className: "nf-footer__links",
							children: e.links.map((e) => /* @__PURE__ */ L("li", { children: /* @__PURE__ */ L(jn, { link: e }) }, e.href))
						})]
					}, t))
				}),
				a && /* @__PURE__ */ L("p", {
					className: "nf-footer__copyright",
					children: a
				})
			]
		})]
	});
}
// src/components/Hero/Hero.tsx
function Nn({ variant: e, title: t, lead: n, actions: r, eyebrow: i, background: a, effect: o, media: s, headingLevel: l = 1, className: u }) {
	let d = c("Hero", e, "standard"), f = l === 1 ? "h1" : "h2", p = P(null), m = P(null);
	return re(() => {
		let e = p.current, t = m.current;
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
	]), /* @__PURE__ */ R("section", {
		ref: p,
		className: X("nf-hero", u),
		"data-variant": d,
		"data-has-background": a ? !0 : void 0,
		children: [
			/* @__PURE__ */ L("div", {
				className: "nf-hero__background",
				"aria-hidden": "true",
				children: a
			}),
			o && /* @__PURE__ */ L("div", {
				className: "nf-hero__effect",
				"aria-hidden": "true",
				children: o
			}),
			/* @__PURE__ */ R("div", {
				ref: m,
				className: "nf-container nf-hero__content",
				children: [
					i && /* @__PURE__ */ L("p", {
						className: "nf-hero__eyebrow",
						children: i
					}),
					/* @__PURE__ */ L(f, {
						className: "nf-hero__title",
						children: t
					}),
					n && /* @__PURE__ */ L("p", {
						className: "nf-hero__lead",
						children: n
					}),
					r && /* @__PURE__ */ L("div", {
						className: "nf-hero__actions",
						children: r
					})
				]
			}),
			d === "split" && s && /* @__PURE__ */ L("div", {
				className: "nf-hero__media",
				children: s
			})
		]
	});
}
// src/components/Media/Media.tsx
function Pn({ src: e, alt: t = "", children: n, placeholder: r, ratio: i, fit: a = "cover", position: o, caption: s, captionPlacement: c = "below", captionPosition: l = "bottom-end", fill: u, label: d, decorative: f, rounded: p, loading: m = "lazy", className: h, style: g }) {
	let _ = i ?? (!e && !n ? "4 / 3" : void 0);
	return /* @__PURE__ */ R(s ? "figure" : "div", {
		className: X("nf-media", h),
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
		children: [/* @__PURE__ */ L("div", {
			className: "nf-media__frame",
			...d && !f ? {
				role: "img",
				"aria-label": d
			} : {},
			children: e ? /* @__PURE__ */ L("img", {
				src: e,
				alt: t,
				loading: m
			}) : n ?? /* @__PURE__ */ L("div", {
				className: "nf-media__placeholder",
				children: r
			})
		}), s && /* @__PURE__ */ L("figcaption", {
			className: "nf-media__caption",
			children: s
		})]
	});
}
// src/components/SectionHeading/SectionHeading.tsx
function Fn({ title: e, eyebrow: t, lead: n, actions: r, level: i = 2, id: a, className: o }) {
	let s = `h${i}`;
	return /* @__PURE__ */ R("div", {
		className: X("nf-section-heading", o),
		"data-has-actions": r ? !0 : void 0,
		children: [
			t && /* @__PURE__ */ L("p", {
				className: "nf-section-heading__eyebrow",
				children: t
			}),
			/* @__PURE__ */ L(s, {
				id: a,
				className: "nf-section-heading__title",
				children: e
			}),
			n && /* @__PURE__ */ L("p", {
				className: "nf-section-heading__lead",
				children: n
			}),
			r && /* @__PURE__ */ L("div", {
				className: "nf-section-heading__actions",
				children: r
			})
		]
	});
}
// src/components/Reveal/Reveal.tsx
var In = typeof document > "u" ? M : re;
function Ln(e) {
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
function Rn() {
	let e = P(null);
	return In(() => {
		let t = e.current;
		if (t) {
			if (typeof IntersectionObserver < "u") return Ln(t);
			[t, ...t.querySelectorAll(".nf-reveal")].forEach((e) => e.dataset.shown = "");
		}
	}, []), e;
}
function zn({ as: e, className: t, ...n }) {
	let r = Rn();
	return /* @__PURE__ */ L(e ?? "div", {
		ref: r,
		className: X("nf-reveal", t),
		...n
	});
}
// src/components/ToggleButton/ToggleButton.tsx
function Bn({ size: e, className: t, ...n }) {
	let r = c("Button", e, "m");
	return /* @__PURE__ */ L(fe, {
		...n,
		className: X("nf-button nf-toggle-button", t),
		"data-variant": "secondary",
		"data-size": r
	});
}
function Vn({ className: e, ...t }) {
	return /* @__PURE__ */ L(pe, {
		...t,
		className: X("nf-toggle-button-group", e)
	});
}
// src/components/Card/Card.tsx
function Hn({ variant: e, title: t, href: n, linkRender: r, media: i, meta: a, children: o, headingLevel: s = 3, className: l }) {
	let u = c("Card", e, "standard"), d = `h${s}`, f = !!(n || r), p = f ? r ? k(r, {
		className: "nf-card__link",
		children: t
	}) : /* @__PURE__ */ L("a", {
		className: "nf-card__link",
		href: n,
		children: t
	}) : t;
	return /* @__PURE__ */ R("article", {
		className: X("nf-card", l),
		"data-variant": u,
		"data-linked": f || void 0,
		children: [/* @__PURE__ */ R("div", {
			className: "nf-card__body",
			children: [
				/* @__PURE__ */ L(d, {
					className: "nf-card__title",
					children: p
				}),
				a && /* @__PURE__ */ L("p", {
					className: "nf-card__meta",
					children: a
				}),
				o && /* @__PURE__ */ L("div", {
					className: "nf-card__text",
					children: o
				})
			]
		}), i && /* @__PURE__ */ L("div", {
			className: "nf-card__media",
			children: i
		})]
	});
}
// src/components/Carousel/Carousel.tsx
function Un({ variant: e, label: t, children: n, index: r, defaultIndex: i = 0, onIndexChange: a, prevLabel: o = "前のスライド", nextLabel: s = "次のスライド", className: l }) {
	let u = c("Carousel", e, "standard"), d = O.toArray(n), f = d.length, [p, m] = F(i), h = Math.min(Math.max(r ?? p, 0), Math.max(f - 1, 0)), g = N(), _ = P(null), [v, y] = F(h);
	M(() => {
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
	return /* @__PURE__ */ R("section", {
		className: X("nf-carousel", l),
		"data-variant": u,
		"aria-roledescription": "carousel",
		"aria-label": t,
		children: [f > 1 && /* @__PURE__ */ R("div", {
			className: "nf-carousel__controls",
			children: [
				/* @__PURE__ */ L(z, {
					className: "nf-carousel__button",
					"aria-label": o,
					"aria-controls": g,
					onClick: () => b(h - 1),
					children: /* @__PURE__ */ L(_t, { size: 20 })
				}),
				/* @__PURE__ */ R("p", {
					className: "nf-carousel__position",
					"aria-live": "polite",
					"aria-atomic": "true",
					children: [
						v + 1,
						" / ",
						f
					]
				}),
				/* @__PURE__ */ L(z, {
					className: "nf-carousel__button",
					"aria-label": s,
					"aria-controls": g,
					onClick: () => b(h + 1),
					children: /* @__PURE__ */ L(vt, { size: 20 })
				})
			]
		}), /* @__PURE__ */ L("div", {
			className: "nf-carousel__viewport",
			children: /* @__PURE__ */ L("div", {
				ref: _,
				id: g,
				className: "nf-carousel__track",
				style: { "--nf-carousel-index": h },
				children: d.map((e, t) => /* @__PURE__ */ L("div", {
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
var Q = [], Wn = "--nf-app-header-height";
function Gn({ title: e, subtitle: t, headingLevel: n = 1, nav: r, navLabel: i = "メイン", tools: a, sticky: o, material: s, className: c }) {
	let l = `h${n}`, u = P(null);
	return M(() => {
		let e = u.current;
		if (!o || !e) return;
		let t = document.documentElement, n = {
			el: e,
			write: () => t.style.setProperty(Wn, `${e.offsetHeight}px`)
		};
		Q.push(n);
		let r = () => Q[0] === n && n.write();
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => {
			i.disconnect();
			let e = Q[0] === n;
			Q.splice(Q.indexOf(n), 1), e && (Q.length ? Q[0].write() : t.style.removeProperty(Wn));
		};
	}, [o]), /* @__PURE__ */ L("header", {
		ref: u,
		className: X("nf-app-header", c),
		"data-sticky": o || void 0,
		"data-material": o && s || void 0,
		children: /* @__PURE__ */ R("div", {
			className: "nf-app-header__inner",
			children: [
				/* @__PURE__ */ R("div", {
					className: "nf-app-header__titles",
					children: [/* @__PURE__ */ L(l, {
						className: "nf-app-header__title",
						children: e
					}), t && /* @__PURE__ */ L("p", {
						className: "nf-app-header__subtitle",
						children: t
					})]
				}),
				r && /* @__PURE__ */ L("nav", {
					className: "nf-app-header__nav",
					"aria-label": i,
					children: r
				}),
				a && /* @__PURE__ */ L("div", {
					className: "nf-app-header__tools",
					children: a
				})
			]
		})
	});
}
function Kn({ href: e, render: t, current: n, children: r }) {
	let i = {
		className: "nf-app-header__link",
		"aria-current": n === !0 ? "page" : n || void 0,
		children: r
	};
	return t ? k(t, i) : /* @__PURE__ */ L("a", {
		href: e,
		...i
	});
}
// src/components/_shared/storage.ts
var qn = /* @__PURE__ */ new Map(), Jn = /* @__PURE__ */ new Set(), $ = {
	get(e) {
		try {
			return localStorage.getItem(e);
		} catch {
			return qn.get(e) ?? null;
		}
	},
	set(e, t) {
		try {
			t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
		} catch {
			qn.set(e, t);
		}
		Jn.forEach((e) => e());
	},
	subscribe(e) {
		return Jn.add(e), window.addEventListener("storage", e), () => {
			Jn.delete(e), window.removeEventListener("storage", e);
		};
	}
}, Yn = (e) => e === "light" || e === "dark", Xn = () => {
	let e = document.documentElement.getAttribute("data-mode");
	return Yn(e) ? e : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
function Zn({ storageKey: e = "nf-mode", legacyStorageKey: t, darkLabel: n = "ダーク", lightLabel: r = "ライト", onModeChange: i, variant: a = "secondary", className: o, ...s }) {
	M(() => {
		if (!t || t === e) return;
		let n = $.get(t);
		Yn(n) && !Yn($.get(e)) && $.set(e, n), n !== null && $.set(t, null);
	}, [e, t]);
	let c = () => {
		let t = Xn() === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-mode", t), $.set(e, t), i?.(t);
	};
	return /* @__PURE__ */ R(Z, {
		...s,
		variant: a,
		className: X("nf-mode-toggle", o),
		onClick: c,
		children: [/* @__PURE__ */ R("span", {
			className: "nf-mode-toggle__to-dark",
			children: [/* @__PURE__ */ L(Vt, {}), /* @__PURE__ */ L("span", {
				className: "nf-tool-label",
				children: n
			})]
		}), /* @__PURE__ */ R("span", {
			className: "nf-mode-toggle__to-light",
			children: [/* @__PURE__ */ L(Bt, {}), /* @__PURE__ */ L("span", {
				className: "nf-tool-label",
				children: r
			})]
		})]
	});
}
// src/components/MotionPreference/MotionPreference.tsx
var Qn = "nf-motion", $n = A(Qn);
function er({ storageKey: t = Qn, children: n }) {
	return M(() => {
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
	}, [t]), /* @__PURE__ */ L($n.Provider, {
		value: t,
		children: n
	});
}
function tr() {
	return ae(i, a, () => !1);
}
function nr(t) {
	let n = j($n), r = t ?? n;
	return {
		paused: tr(),
		setPaused: (t) => e(t, r),
		toggle: () => e(!a(), r)
	};
}
function rr({ storageKey: t, pauseLabel: n = "動きを止める", playLabel: r = "動かす", onPausedChange: i, variant: o = "secondary", className: s, ...c }) {
	let l = j($n), u = t ?? l, d = () => {
		let t = !a();
		e(t, u), i?.(t);
	};
	return /* @__PURE__ */ R(Z, {
		...c,
		variant: o,
		className: X("nf-motion-toggle", s),
		onClick: d,
		children: [/* @__PURE__ */ L("span", {
			className: "nf-motion-toggle__pause",
			children: n
		}), /* @__PURE__ */ L("span", {
			className: "nf-motion-toggle__play",
			children: r
		})]
	});
}
// src/components/EmptyState/EmptyState.tsx
function ir({ size: e = "inline", children: t, description: n, action: r, className: i }) {
	return /* @__PURE__ */ R("div", {
		className: X("nf-empty-state", i),
		"data-size": e,
		children: [
			/* @__PURE__ */ L("p", {
				className: "nf-empty-state__message",
				children: t
			}),
			e === "block" && n && /* @__PURE__ */ L("p", {
				className: "nf-empty-state__description",
				children: n
			}),
			e === "block" && r && /* @__PURE__ */ L("div", {
				className: "nf-empty-state__action",
				children: r
			})
		]
	});
}
// src/components/Panel/Panel.tsx
var ar = (e) => O.toArray(e).length === 0;
function or({ title: e, headingLevel: t = 2, meta: n, actions: r, emphasis: i = "default", empty: a, emptyLayout: o = "inline", footer: s, children: c, id: l, className: u }) {
	let d = N(), f = `h${t}`, p = a !== void 0 && ar(c), m = p && o === "inline", h = typeof a != "string" && typeof a != "number";
	return /* @__PURE__ */ R("section", {
		id: l,
		className: X("nf-panel", u),
		"aria-labelledby": d,
		"data-emphasis": i,
		"data-empty": p ? o : void 0,
		children: [
			/* @__PURE__ */ R("div", {
				className: "nf-panel__header",
				children: [
					/* @__PURE__ */ L(f, {
						id: d,
						className: "nf-panel__title",
						children: e
					}),
					n && /* @__PURE__ */ L("span", {
						className: "nf-panel__meta",
						children: n
					}),
					m && L(h ? "div" : ir, {
						className: "nf-panel__empty",
						children: a
					}),
					r && /* @__PURE__ */ L("div", {
						className: "nf-panel__actions",
						children: r
					})
				]
			}),
			!m && /* @__PURE__ */ L("div", {
				className: "nf-panel__body",
				children: p ? h ? a : /* @__PURE__ */ L(ir, {
					size: "block",
					children: a
				}) : c
			}),
			s && /* @__PURE__ */ L("div", {
				className: "nf-panel__footer",
				children: s
			})
		]
	});
}
// src/components/DashboardGrid/DashboardGrid.tsx
var sr = () => () => {}, cr = (e) => {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string"))] : null;
	} catch {
		return null;
	}
}, lr = (e, t) => {
	if (!t) return e;
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.map((e) => n.get(e)).filter((e) => !!e), ...e.filter((e) => !t.includes(e.id))];
}, ur = 4;
function dr({ items: e, storageKey: t, reorderable: n = !0, editing: r = !1, dense: i = !0, fillColumns: a = !1, handleLabel: o = (e) => `「${e}」を移動（矢印キー）`, resetLabel: s = "並び順を元に戻す", editingHint: c = "ドラッグ、矢印キー、または「前へ」「後ろへ」で移動", prevLabel: l = (e) => `「${e}」を前へ`, nextLabel: u = (e) => `「${e}」を後ろへ`, onOrderChange: d, className: f }) {
	let [p, m] = F(null), h = ae(t ? $.subscribe : sr, () => t ? $.get(t) : p, () => null), g = ie(() => lr(e, cr(h)), [e, h]), _ = g.map((e) => e.id), v = _.some((t, n) => t !== e[n]?.id), y = (e) => t ? $.set(t, e) : m(e), [b, x] = F(""), S = P(/* @__PURE__ */ new Map()), [C, w] = F(null);
	M(() => {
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
	}, [D, ee] = F({}), [O, te] = F({}), k = P(/* @__PURE__ */ new Map()), A = P(null), j = i && _.length > 0 && _.every((e) => D[e] !== void 0), N = j && a, re = ne((e) => (t) => {
		t ? k.current.set(e, t) : k.current.delete(e);
	}, []);
	M(() => {
		if (!i || !A.current) return;
		let e = A.current, t = (e, t) => Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => e[n] === t[n]), n = () => {
			let n = parseFloat(getComputedStyle(e).columnGap) || 0;
			e.dataset.measuring = "";
			let r = {};
			for (let [e, t] of k.current) r[e] = Math.ceil((t.getBoundingClientRect().height + n) / ur);
			let i = {};
			if (a && k.current.size) {
				let e = [];
				for (let [t, n] of k.current) {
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
						bottom: e.top + r[t.id] * ur
					});
				}
				for (let t of e) t.item.style.gridRowEnd = t.prev;
				let t = Math.max(...e.map((e) => e.bottom));
				for (let n of e) {
					let r = e.filter((e) => e !== n && e.top >= n.bottom - 1 && e.left < n.right - 1 && e.right > n.left + 1), a = r.length ? Math.min(...r.map((e) => e.top)) : t, o = Math.max(0, Math.round((a - n.bottom) / ur));
					i[n.id] = o;
				}
			}
			delete e.dataset.measuring, ee((e) => t(e, r) ? e : r), te((e) => t(e, i) ? e : i);
		};
		n();
		let r = new ResizeObserver(n);
		r.observe(e);
		for (let e of k.current.values()) r.observe(e);
		let o = a ? new MutationObserver(n) : null;
		for (let e of k.current.values()) o?.observe(e, {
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
	let [I, z] = F(!1);
	M(() => {
		let e = A.current;
		if (!e) return;
		let t = () => z(getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length === 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []);
	let [B, oe] = F(null), [V, se] = F(null), [ce, le] = F(null), ue = () => {
		oe(null), se(null), le(null);
	};
	return /* @__PURE__ */ R("div", {
		className: X("nf-dashboard-grid", f),
		"data-editing": n && r || void 0,
		children: [
			n && (r || v) && /* @__PURE__ */ R("div", {
				className: "nf-dashboard-grid__toolbar",
				children: [r && /* @__PURE__ */ L("p", {
					className: "nf-dashboard-grid__hint",
					children: c
				}), v && /* @__PURE__ */ L(Z, {
					size: "s",
					variant: "secondary",
					onClick: () => {
						y(null), d?.(e.map((e) => e.id)), x("並び順を元に戻しました"), n && e[0] && w(e[0].id);
					},
					children: s
				})]
			}),
			/* @__PURE__ */ L("div", {
				ref: A,
				className: "nf-dashboard-grid__items",
				"data-packed": j || void 0,
				"data-fill-columns": N || void 0,
				style: j ? { gridAutoRows: `${ur}px` } : void 0,
				children: g.map((e, t) => /* @__PURE__ */ R("div", {
					className: "nf-dashboard-grid__item",
					"data-span": e.span,
					"data-dragging": V === e.id || void 0,
					"data-over": ce === e.id || void 0,
					"data-fill": N && O[e.id] !== void 0 || void 0,
					style: {
						"--nf-dashboard-span": e.span,
						gridRowEnd: j ? `span ${D[e.id] + (N ? O[e.id] ?? 0 : 0)}` : void 0
					},
					draggable: n && B === e.id,
					onDragStart: (t) => {
						t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.id), se(e.id);
					},
					onDragOver: (t) => {
						V && V !== e.id && (t.preventDefault(), t.dataTransfer.dropEffect = "move", ce !== e.id && le(e.id));
					},
					onDrop: (e) => {
						e.preventDefault(), V && E(_.indexOf(V), t), ue();
					},
					onDragEnd: ue,
					children: [n && /* @__PURE__ */ R("div", {
						className: "nf-dashboard-grid__bar",
						children: [
							r && /* @__PURE__ */ L(Z, {
								ref: T(`${e.id}:prev`),
								size: "s",
								variant: "secondary",
								className: "nf-dashboard-grid__step",
								"aria-label": l(e.label),
								disabled: t === 0,
								focusableWhenDisabled: !0,
								onClick: () => E(t, t - 1, "prev"),
								children: L(I ? gt : _t, {})
							}),
							/* @__PURE__ */ L("button", {
								type: "button",
								ref: T(e.id),
								className: "nf-dashboard-grid__handle",
								"aria-label": o(e.label),
								title: "ドラッグ・矢印キーで並び替え",
								onPointerDown: () => oe(e.id),
								onPointerUp: () => oe(null),
								onBlur: () => w((t) => t === e.id ? null : t),
								onKeyDown: (e) => {
									let n = !!A.current && getComputedStyle(A.current).gridTemplateColumns.trim().split(/\s+/).length === 1, r = e.key === "ArrowLeft" || n && e.key === "ArrowUp", i = e.key === "ArrowRight" || n && e.key === "ArrowDown";
									r ? (e.preventDefault(), E(t, t - 1)) : i ? (e.preventDefault(), E(t, t + 1)) : e.key === "Home" ? (e.preventDefault(), E(t, 0)) : e.key === "End" && (e.preventDefault(), E(t, _.length - 1));
								},
								children: /* @__PURE__ */ L(Ct, {})
							}),
							r && /* @__PURE__ */ L(Z, {
								ref: T(`${e.id}:next`),
								size: "s",
								variant: "secondary",
								className: "nf-dashboard-grid__step",
								"aria-label": u(e.label),
								disabled: t === g.length - 1,
								focusableWhenDisabled: !0,
								onClick: () => E(t, t + 1, "next"),
								children: L(I ? Y : vt, {})
							})
						]
					}), /* @__PURE__ */ L("div", {
						ref: re(e.id),
						className: "nf-dashboard-grid__content",
						children: e.node
					})]
				}, e.id))
			}),
			/* @__PURE__ */ L("p", {
				className: "nf-visually-hidden",
				role: "status",
				children: b
			})
		]
	});
}
// src/components/Pager/Pager.tsx
function fr({ labels: e, index: t, onIndexChange: n, order: r = "timeline", unit: i = "ページ", resetTo: a = 0, resetLabel: o, children: s, className: c }) {
	let l = N(), u = P(null);
	if (e.length < 2) return s ? /* @__PURE__ */ L("div", {
		className: X("nf-pager", c),
		children: /* @__PURE__ */ L("span", {
			className: "nf-pager__extra",
			children: s
		})
	}) : null;
	let d = e.length - 1, f = r === "timeline", p = f ? t + 1 : t - 1, m = f ? t - 1 : t + 1, h = (e) => e >= 0 && e <= d, g = f && !!o, _ = t === a;
	return /* @__PURE__ */ R("div", {
		className: X("nf-pager", c),
		role: "group",
		"aria-label": `${i}の切り替え`,
		"data-order": r,
		children: [
			/* @__PURE__ */ L("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `前の${i}`,
				"aria-disabled": !h(p) || void 0,
				onClick: () => h(p) && n(p),
				children: /* @__PURE__ */ L(_t, {})
			}),
			/* @__PURE__ */ R("span", {
				className: "nf-pager__select",
				children: [/* @__PURE__ */ L("select", {
					ref: u,
					id: l,
					"aria-label": `${i}を選ぶ`,
					value: t,
					onChange: (e) => n(Number(e.target.value)),
					children: e.map((e, t) => /* @__PURE__ */ L("option", {
						value: t,
						children: e
					}, t))
				}), /* @__PURE__ */ L(Y, {})]
			}),
			/* @__PURE__ */ L("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `次の${i}`,
				"aria-disabled": !h(m) || void 0,
				onClick: () => h(m) && n(m),
				children: /* @__PURE__ */ L(vt, {})
			}),
			g && /* @__PURE__ */ L("button", {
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
			s && /* @__PURE__ */ L("span", {
				className: "nf-pager__extra",
				children: s
			})
		]
	});
}
// src/components/Badge/Badge.tsx
function pr({ tone: e = "neutral", variant: t = "soft", children: n, className: r }) {
	return /* @__PURE__ */ L("span", {
		className: X("nf-badge", r),
		"data-tone": e,
		"data-variant": t,
		children: n
	});
}
function mr({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ R("span", {
		className: X("nf-tag", n),
		children: [e && /* @__PURE__ */ L("span", {
			className: "nf-tag__label",
			children: e
		}), /* @__PURE__ */ L("span", {
			className: "nf-tag__value",
			children: t
		})]
	});
}
// src/components/Table/Table.tsx
function hr({ caption: e, hideCaption: t, stickyHeader: n, maxHeight: r, zebra: i, fullWidth: a = !0, children: o, className: s }) {
	let c = P(null), [l, u] = F(!1);
	return M(() => {
		let e = c.current;
		if (!e) return;
		let t = () => u(e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []), /* @__PURE__ */ L("div", {
		ref: c,
		className: X("nf-table", s),
		style: r ? { maxHeight: r } : void 0,
		"data-sticky": n || void 0,
		"data-zebra": i || void 0,
		tabIndex: l ? 0 : void 0,
		role: l ? "region" : void 0,
		"aria-label": l && typeof e == "string" ? e : void 0,
		children: /* @__PURE__ */ R("table", {
			className: "nf-table__table",
			"data-full": a || void 0,
			children: [/* @__PURE__ */ L("caption", {
				className: t ? "nf-visually-hidden" : "nf-table__caption",
				children: e
			}), o]
		})
	});
}
// src/components/_shared/useRovingGrid.ts
function gr(e, t, n, r, i) {
	let [a, o] = F(null), s = P(/* @__PURE__ */ new Map()), c = a !== null && a < e && t(a) ? a : n, l = (n, r) => {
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
var _r = {
	full: "できた",
	part: "一部",
	zero: "できなかった",
	none: "記録なし",
	future: "これからの日"
}, vr = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
];
function yr({ year: e, month: t, values: n, caption: r, hideCaption: i, weekStart: a = 0, today: o, levelLabels: s, legend: c = !0, onPickDay: l, selectedDay: u, onFocusDay: d, dayLabel: f, className: p }) {
	let m = {
		..._r,
		...s
	}, h = (e, n) => f ? f(e, n) : `${t}月${e}日${e === o ? "（今日）" : ""} ${m[n]}`, g = new Date(e, t - 1, 1).getDay(), _ = new Date(e, t, 0).getDate(), v = (g - a + 7) % 7, y = [...Array(v).fill(null), ...Array.from({ length: _ }, (e, t) => t + 1)];
	for (; y.length % 7;) y.push(null);
	let b = Array.from({ length: y.length / 7 }, (e, t) => y.slice(t * 7, t * 7 + 7)), x = Array.from({ length: 7 }, (e, t) => vr[(t + a) % 7]), S = (e) => !!l && y[e] !== null && y[e] !== void 0 && n[y[e]] !== void 0, C = (e) => e === void 0 ? -1 : v + e - 1, w = [C(u), C(o)].find((e) => e >= 0 && S(e)) ?? y.findIndex((e, t) => S(t)), T = gr(y.length, S, w < 0 ? null : w, (e, t, n) => {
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
	return /* @__PURE__ */ R("div", {
		className: X("nf-date-grid", p),
		children: [/* @__PURE__ */ R("table", {
			className: "nf-date-grid__table",
			role: E ? "grid" : void 0,
			children: [
				/* @__PURE__ */ L("caption", {
					className: i ? "nf-visually-hidden" : "nf-date-grid__caption",
					children: r
				}),
				/* @__PURE__ */ L("thead", { children: /* @__PURE__ */ L("tr", { children: x.map((e) => /* @__PURE__ */ L("th", {
					scope: "col",
					abbr: `${e}曜日`,
					children: e
				}, e)) }) }),
				/* @__PURE__ */ L("tbody", { children: b.map((e, t) => /* @__PURE__ */ L("tr", { children: e.map((e, r) => {
					let i = t * 7 + r;
					if (e === null) return /* @__PURE__ */ L("td", {}, i);
					let a = n[e] ?? (o !== void 0 && e > o ? "future" : "none");
					if (l && a !== "none" && a !== "future") {
						let t = h(e, a);
						return /* @__PURE__ */ L("td", {
							"aria-current": e === o ? "date" : void 0,
							"aria-selected": e === u,
							children: /* @__PURE__ */ L("button", {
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
					return /* @__PURE__ */ R("td", {
						"aria-current": e === o ? "date" : void 0,
						children: [/* @__PURE__ */ L("span", {
							className: "nf-date-grid__mark",
							"data-level": a,
							"data-today": e === o || void 0,
							children: e
						}), /* @__PURE__ */ L("span", {
							className: "nf-visually-hidden",
							children: e === o ? `今日・${m[a]}` : m[a]
						})]
					}, i);
				}) }, t)) })
			]
		}), c && /* @__PURE__ */ L("ul", {
			className: "nf-date-grid__legend",
			"aria-label": "凡例",
			children: [
				"full",
				"part",
				"zero",
				"none",
				"future"
			].filter((e) => e !== "future" || o !== void 0 && o < _).map((e) => /* @__PURE__ */ R("li", { children: [/* @__PURE__ */ L("span", {
				className: "nf-date-grid__swatch",
				"data-level": e,
				"aria-hidden": "true",
				children: e === "future" ? "1" : null
			}), m[e]] }, e))
		})]
	});
}
// src/components/ActivityGrid/ActivityGrid.tsx
var br = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
], xr = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, Sr = (e) => {
	if (e instanceof Date) return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
};
function Cr(e, t = 17, n = 0) {
	let r = Sr(e), i = new Date(r);
	i.setDate(i.getDate() - (r.getDay() - n + 7) % 7 - (t - 1) * 7);
	let a = [];
	for (let e = new Date(i); e <= r; e.setDate(e.getDate() + 1)) a.push(new Date(e));
	return {
		first: i,
		last: r,
		days: a
	};
}
var wr = (e, t, n) => e <= 0 || t <= 0 ? 0 : Math.min(n, Math.max(1, Math.ceil(e / t * n - 1e-9)));
function Tr({ end: e, weeks: t = 17, weekStart: n = 0, values: r, levels: i = 4, max: a, toLevel: o = wr, caption: s, hideCaption: c, summary: l, today: u, monthLabels: d = !0, weekdayLabels: f = !1, legend: p = !0, legendLabels: m, formatValue: h = (e) => e === null ? m?.none ?? "記録なし" : String(e), onPick: g, selected: _, onFocusDay: v, scrollLabel: y, className: b }) {
	let x = P(null), [S, C] = F(!1);
	M(() => {
		let e = x.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = () => C(e.scrollWidth > e.clientWidth + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []);
	let w = Sr(e), T = u === void 0 ? void 0 : xr(Sr(u)), E = Math.max(1, a ?? Math.max(0, ...Object.values(r))), { first: D } = Cr(w, t, n), ee = xr(w), O = Array.from({ length: t * 7 }, (e, t) => {
		let n = new Date(D);
		n.setDate(D.getDate() + t);
		let a = xr(n), s = r[a], c = s === void 0 || a > ee ? null : s;
		return {
			key: a,
			date: n,
			value: c,
			level: a > ee ? "blank" : c === null ? T !== void 0 && a > T ? "future" : "none" : Math.max(0, Math.min(i, Math.round(o(c, E, i))))
		};
	}), te = (e) => `${Math.round(e / Math.max(1, i) * 1e3) / 10}%`, k = (e) => `${e.date.getMonth() + 1}月${e.date.getDate()}日${e.key === T ? "（今日）" : ""} ${e.level === "future" ? "これからの日" : h(e.value, e.date)}`, A = Array.from({ length: t }, (e, t) => {
		let n = O.slice(t * 7, t * 7 + 7).find((e) => e.date.getDate() === 1 && e.level !== "blank");
		return n ? `${n.date.getMonth() + 1}月` : "";
	}), ne = (e) => !!g && O[e] !== void 0 && O[e].value !== null, j = (e) => e === void 0 ? -1 : O.findIndex((t) => t.key === e), N = [j(_), j(T)].find((e) => e >= 0 && ne(e)) ?? -1;
	if (N < 0) {
		for (let e = O.length - 1; e >= 0; e--) if (ne(e)) {
			N = e;
			break;
		}
	}
	let re = gr(O.length, ne, N < 0 ? null : N, (e, n, r) => {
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
	}), ie = O.filter((e) => e.value !== null).length, ae = `${O[0].date.getFullYear()}年${O[0].date.getMonth() + 1}月${O[0].date.getDate()}日`, I = `${w.getFullYear()}年${w.getMonth() + 1}月${w.getDate()}日`, z = l === void 0 ? `${ae}〜${I}。記録のある日 ${ie} 日。` : l, B = !!g;
	return /* @__PURE__ */ R("div", {
		className: X("nf-activity-grid", b),
		"data-pickable": B || void 0,
		style: { "--nf-activity-grid-weeks": t },
		children: [/* @__PURE__ */ L("div", {
			ref: x,
			className: "nf-activity-grid__scroll",
			...S && !B ? {
				tabIndex: 0,
				role: "region",
				"aria-label": y ?? `${typeof s == "string" ? s : `${t}週間の記録`}（横にスクロール）`
			} : {},
			children: /* @__PURE__ */ R("table", {
				className: "nf-activity-grid__table",
				role: B ? "grid" : void 0,
				children: [
					/* @__PURE__ */ R("caption", {
						className: c ? "nf-visually-hidden" : "nf-activity-grid__caption",
						children: [s, z !== !1 && /* @__PURE__ */ R("span", {
							className: "nf-visually-hidden",
							children: [" ", z]
						})]
					}),
					d && /* @__PURE__ */ L("thead", {
						"aria-hidden": "true",
						children: /* @__PURE__ */ R("tr", { children: [/* @__PURE__ */ L("td", {
							className: "nf-activity-grid__corner",
							"data-shown": f || void 0
						}), A.map((e, n) => /* @__PURE__ */ L("td", {
							className: "nf-activity-grid__month",
							"data-end": n >= t - 2 || void 0,
							children: e && /* @__PURE__ */ L("span", { children: e })
						}, n))] })
					}),
					/* @__PURE__ */ L("tbody", { children: Array.from({ length: 7 }, (e, r) => /* @__PURE__ */ R("tr", { children: [/* @__PURE__ */ L("th", {
						scope: "row",
						className: f ? "nf-activity-grid__weekday" : "nf-visually-hidden",
						children: f ? /* @__PURE__ */ L("abbr", {
							title: `${br[(r + n) % 7]}曜日`,
							children: br[(r + n) % 7]
						}) : `${br[(r + n) % 7]}曜日`
					}), Array.from({ length: t }, (e, t) => {
						let n = t * 7 + r, i = O[n];
						if (i.level === "blank") return /* @__PURE__ */ L("td", {}, i.key);
						let a = typeof i.level == "number" ? { "--nf-activity-grid-mix": te(i.level) } : void 0, o = k(i), s = i.key === T ? "date" : void 0;
						return ne(n) ? /* @__PURE__ */ L("td", {
							"aria-current": s,
							"aria-selected": i.key === _,
							children: /* @__PURE__ */ L("button", {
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
						}, i.key) : /* @__PURE__ */ R("td", {
							"aria-current": s,
							children: [/* @__PURE__ */ L("span", {
								className: "nf-activity-grid__cell",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								style: a,
								title: o
							}), /* @__PURE__ */ L("span", {
								className: "nf-visually-hidden",
								children: o
							})]
						}, i.key);
					})] }, r)) })
				]
			})
		}), p && /* @__PURE__ */ R("div", {
			className: "nf-activity-grid__legend",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ L("span", { children: m?.less ?? "少ない" }),
				Array.from({ length: i + 1 }, (e, t) => /* @__PURE__ */ L("span", {
					className: "nf-activity-grid__cell",
					"data-level": t,
					style: { "--nf-activity-grid-mix": te(t) }
				}, t)),
				/* @__PURE__ */ L("span", { children: m?.more ?? "多い" }),
				/* @__PURE__ */ L("span", {
					className: "nf-activity-grid__cell nf-activity-grid__legend-none",
					"data-level": "none"
				}),
				/* @__PURE__ */ L("span", { children: m?.none ?? "記録なし" })
			]
		})]
	});
}
// src/components/Chart/BarChart.tsx
function Er({ data: e, label: t, showLabel: n, orientation: r = "vertical", max: i, format: a = (e) => e, height: o = "4rem", edgeLabels: s = !0, className: c }) {
	let l = i ?? Math.max(1, ...e.map((e) => Math.max(e.value, e.secondary ?? 0))), u = (e) => `${Math.max(0, Math.min(1, e / l)) * 100}%`, d = e.some((e) => e.secondary !== void 0);
	return /* @__PURE__ */ R("figure", {
		className: X("nf-bar-chart", c),
		"data-orientation": r,
		children: [
			n && /* @__PURE__ */ L("figcaption", {
				className: "nf-chart__label",
				"aria-hidden": "true",
				children: t
			}),
			r === "vertical" ? /* @__PURE__ */ R("div", {
				"aria-hidden": "true",
				children: [/* @__PURE__ */ L("div", {
					className: "nf-bar-chart__columns",
					style: { height: o },
					children: e.map((e, t) => /* @__PURE__ */ R("span", {
						className: "nf-bar-chart__column",
						title: `${e.label}：${e.value}`,
						children: [e.secondary !== void 0 && /* @__PURE__ */ L("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { height: u(e.secondary) }
						}), /* @__PURE__ */ L("span", {
							className: "nf-bar-chart__bar",
							style: { height: u(e.value) }
						})]
					}, t))
				}), s && e.length > 1 && /* @__PURE__ */ R("div", {
					className: "nf-bar-chart__edges",
					children: [/* @__PURE__ */ L("span", { children: e[0].label }), /* @__PURE__ */ L("span", { children: e[e.length - 1].label })]
				})]
			}) : /* @__PURE__ */ L("ul", {
				className: "nf-bar-chart__rows",
				"aria-hidden": "true",
				children: e.map((e, t) => /* @__PURE__ */ R("li", { children: [
					/* @__PURE__ */ L("span", {
						className: "nf-bar-chart__row-label",
						children: e.label
					}),
					/* @__PURE__ */ R("span", {
						className: "nf-bar-chart__track",
						children: [e.secondary !== void 0 && /* @__PURE__ */ L("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { width: u(e.secondary) }
						}), /* @__PURE__ */ L("span", {
							className: "nf-bar-chart__bar",
							style: { width: u(e.value) }
						})]
					}),
					/* @__PURE__ */ L("span", {
						className: "nf-bar-chart__value",
						children: a(e.value)
					})
				] }, t))
			}),
			/* @__PURE__ */ R("table", {
				className: "nf-visually-hidden",
				children: [/* @__PURE__ */ L("caption", { children: t }), /* @__PURE__ */ L("tbody", { children: e.map((e, t) => /* @__PURE__ */ R("tr", { children: [
					/* @__PURE__ */ L("th", {
						scope: "row",
						children: e.label
					}),
					/* @__PURE__ */ L("td", { children: a(e.value) }),
					d && /* @__PURE__ */ L("td", { children: e.secondary === void 0 ? "" : a(e.secondary) })
				] }, t)) })]
			})
		]
	});
}
// src/components/Chart/Sparkline.tsx
function Dr({ values: e, label: t, description: n, area: r, width: i = 96, height: a = 24, className: o }) {
	let s = e.length, c = Math.min(...e), l = Math.max(...e), u = l - c || 1, d = e.map((e, t) => [s < 2 ? i / 2 : 2 + t * (i - 4) / (s - 1), 2 + (1 - (e - c) / u) * (a - 4)]), f = d.map(([e, t]) => `${e.toFixed(1)},${t.toFixed(1)}`).join(" "), p = n ?? (s ? `最初 ${e[0]}、最後 ${e[s - 1]}、最小 ${c}、最大 ${l}` : "データなし"), m = d[s - 1];
	return /* @__PURE__ */ R("svg", {
		className: X("nf-sparkline", o),
		viewBox: `0 0 ${i} ${a}`,
		width: i,
		height: a,
		role: "img",
		"aria-label": `${t}：${p}`,
		preserveAspectRatio: "none",
		children: [
			r && s > 1 && /* @__PURE__ */ L("polygon", {
				className: "nf-sparkline__area",
				points: `${d[0][0]},${a} ${f} ${m[0]},${a}`
			}),
			s > 1 && /* @__PURE__ */ L("polyline", {
				className: "nf-sparkline__line",
				points: f,
				vectorEffect: "non-scaling-stroke"
			}),
			m && /* @__PURE__ */ L("circle", {
				className: "nf-sparkline__dot",
				cx: m[0],
				cy: m[1],
				r: "2"
			})
		]
	});
}
// src/components/Stat/Stat.tsx
function Or({ children: e, className: t }) {
	return /* @__PURE__ */ L("dl", {
		className: X("nf-stat-group", t),
		children: e
	});
}
function kr({ label: e, value: t, unit: n, note: r, meter: i, size: a = "m", className: o }) {
	return /* @__PURE__ */ R("div", {
		className: X("nf-stat", o),
		"data-size": a,
		children: [
			/* @__PURE__ */ L("dt", {
				className: "nf-stat__label",
				children: e
			}),
			/* @__PURE__ */ R("dd", {
				className: "nf-stat__value",
				children: [t, n && /* @__PURE__ */ L("span", {
					className: "nf-stat__unit",
					children: n
				})]
			}),
			i !== void 0 && /* @__PURE__ */ L("dd", {
				className: "nf-stat__meter",
				"aria-hidden": "true",
				children: /* @__PURE__ */ L("span", { style: { width: `${Math.max(0, Math.min(1, i)) * 100}%` } })
			}),
			r && /* @__PURE__ */ L("dd", {
				className: "nf-stat__note",
				children: r
			})
		]
	});
}
// src/components/MetaLine/MetaLine.tsx
function Ar({ children: e, separator: t = "・", className: n }) {
	let r = O.toArray(e);
	return r.length ? /* @__PURE__ */ L("p", {
		className: X("nf-meta-line", n),
		children: r.map((e, n) => /* @__PURE__ */ R(te, { children: [n > 0 && /* @__PURE__ */ L("span", {
			className: "nf-meta-line__sep",
			"aria-hidden": "true",
			children: t
		}), e] }, n))
	}) : null;
}
// src/components/Checklist/Checklist.tsx
function jr({ children: e, className: t }) {
	return /* @__PURE__ */ L("ul", {
		className: X("nf-checklist", t),
		children: e
	});
}
function Mr({ done: e, children: t, meta: n, doneLabel: r = "完了", todoLabel: i = "未完了", className: a }) {
	return /* @__PURE__ */ R("li", {
		className: X("nf-checklist__item", a),
		"data-done": e || void 0,
		children: [
			/* @__PURE__ */ L("span", {
				className: "nf-checklist__mark",
				"aria-hidden": "true",
				children: e ? /* @__PURE__ */ L(ft, { weight: "semibold" }) : /* @__PURE__ */ L("span", { className: "nf-checklist__dot" })
			}),
			/* @__PURE__ */ R("span", {
				className: "nf-visually-hidden",
				children: [e ? r : i, "："]
			}),
			/* @__PURE__ */ L("span", {
				className: "nf-checklist__text",
				children: t
			}),
			n && /* @__PURE__ */ L("span", {
				className: "nf-checklist__meta",
				children: n
			})
		]
	});
}
// src/components/Prose/Prose.tsx
function Nr({ children: e, className: t }) {
	return /* @__PURE__ */ L("div", {
		className: X("nf-prose", t),
		children: e
	});
}
export { rn as ANCHOR_SCROLL_ATTRIBUTE, Sn as Accordion, Cn as AccordionItem, Tr as ActivityGrid, Gn as AppHeader, Kn as AppHeaderLink, Ut as ArrowDownIcon, Wt as ArrowLeftIcon, Gt as ArrowRightIcon, Ht as ArrowUpIcon, pr as Badge, Er as BarChart, Nt as BellIcon, Z as Button, Mt as CalendarIcon, Hn as Card, Un as Carousel, ft as CheckIcon, vn as Checkbox, jr as Checklist, Mr as ChecklistItem, Y as ChevronDownIcon, _t as ChevronLeftIcon, vt as ChevronRightIcon, gt as ChevronUpIcon, It as ClockIcon, mt as CloseIcon, $t as CollapseIcon, Jt as CopyIcon, dr as DashboardGrid, yr as DateGrid, En as Dialog, Tn as DialogClose, Et as DiceIcon, qt as DownloadIcon, Yt as EditIcon, ir as EmptyState, At as ErrorIcon, Qt as ExpandIcon, yt as ExternalIcon, Rt as EyeIcon, Zt as FilterIcon, Mn as Footer, Ct as GripIcon, An as Header, Nn as Hero, jt as HomeIcon, be as Icon, Dt as InfoIcon, an as LANDING_ATTRIBUTE, on as LANDING_TARGETS, gn as Link, bt as LinkIcon, Lt as LockIcon, s as MOTION_ATTRIBUTE, r as MOTION_PAUSED, Pn as Media, ht as MenuIcon, Ar as MetaLine, pt as MinusIcon, Zn as ModeToggle, zt as MonitorIcon, Vt as MoonIcon, rr as MotionPauseToggle, er as MotionPreference, o as NatureTheme, On as Navigation, Dn as NavigationPlacementContext, fr as Pager, or as Panel, Kt as PlusIcon, Nr as Prose, bn as Radio, yn as RadioGroup, en as RefreshIcon, wt as ResetIcon, zn as Reveal, xt as SearchIcon, Fn as SectionHeading, xn as Select, Ft as SettingsIcon, Tt as ShuffleIcon, St as SortIcon, Dr as Sparkline, kr as Stat, Or as StatGroup, Ot as SuccessIcon, Bt as SunIcon, hr as Table, wn as Tabs, mr as Tag, _n as TextField, Bn as ToggleButton, Vn as ToggleButtonGroup, Xt as TrashIcon, Pt as UserIcon, mn as VIEW_TRANSITION_ATTRIBUTE, kt as WarningIcon, xr as activityDateKey, wr as activityLevel, Cr as activityRange, un as anchorTarget, v as baseTheme, T as breakpoints, p as colorPalettes, y as colorTones, f as defineTheme, me as hasFilled, tn as iconList, ge as iconSizes, he as iconStroke, _e as iconWeights, a as isMotionPaused, dn as landOnAnchor, l as modeScript, D as modes, w as mossTheme, nn as motionAllowed, u as motionScript, x as oceanTheme, m as ref, S as resolveMode, e as setMotionPaused, fn as startAnchorLanding, hn as startViewTransition, ve as strokeWeight, i as subscribeMotionPaused, h as tailwindTokens, E as themeDefinitions, C as themeModes, b as themeNames, _ as themeTokens, g as tokenAliases, d as tokens, pn as useAnchorLanding, tr as useMotionPaused, nr as useMotionPreference, t as useNatureTheme, Rn as useReveal, n as useThemeComponents, c as useThemeVariant, ee as vars };
