"use client";
import { a as e, c as t, l as n, n as r, o as i, r as a, s as o, t as s, u as c } from "./motionPause-By6LwIr_.js";
import { r as l, t as u } from "./motionScript-b70wfvHK.js";
import { _ as d, a as f, c as p, d as m, f as h, g, h as _, i as v, l as y, m as b, n as x, o as S, p as C, r as w, s as T, t as E, u as ee, v as D } from "./registry-DpzPSRzh.js";
import { Children as O, Fragment as k, cloneElement as A, createContext as te, useCallback as ne, useContext as j, useEffect as M, useId as N, useLayoutEffect as P, useMemo as re, useRef as F, useState as I, useSyncExternalStore as ie } from "react";
import { Fragment as L, jsx as R, jsxs as z } from "react/jsx-runtime";
import { Button as ae } from "@base-ui/react/button";
import { useRender as oe } from "@base-ui/react/use-render";
import { mergeProps as se } from "@base-ui/react/merge-props";
import { Field as B } from "@base-ui/react/field";
import { Input as ce } from "@base-ui/react/input";
import { Checkbox as V } from "@base-ui/react/checkbox";
import { Switch as le } from "@base-ui/react/switch";
import { Tooltip as H } from "@base-ui/react/tooltip";
import { RadioGroup as ue } from "@base-ui/react/radio-group";
import { Radio as de } from "@base-ui/react/radio";
import { Select as U } from "@base-ui/react/select";
import { Toast as W } from "@base-ui/react/toast";
import { Accordion as fe } from "@base-ui/react/accordion";
import { Tabs as G } from "@base-ui/react/tabs";
import { Dialog as K } from "@base-ui/react/dialog";
import { AlertDialog as pe } from "@base-ui/react/alert-dialog";
import { Drawer as q } from "@base-ui/react/drawer";
import { NavigationMenu as me } from "@base-ui/react/navigation-menu";
import { Toggle as he } from "@base-ui/react/toggle";
import { ToggleGroup as J } from "@base-ui/react/toggle-group";
// src/icons/glyph.ts
var Y = (e) => e, ge = (e) => e.parts.some((e) => e.fill === "filled"), X = (e, t, n) => `M${e + n} ${t}a${n} ${n} 0 1 1-${2 * n} 0 ${n} ${n} 0 0 1 ${2 * n} 0Z`, _e = {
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
}, ve = [
	16,
	20,
	24
], ye = ["regular", "semibold"], be = (e, t, n) => e.dense && t === 16 ? "regular" : n, xe = { transition: "fill-opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing), opacity var(--nf-motion-shimmer-duration) var(--nf-motion-shimmer-easing)" };
function Se({ glyph: e, size: t = 16, weight: n = "regular", filled: r = !1, label: i, ...a }) {
	let o = r && ge(e), s = e.parts.filter((e) => e.cut), c = "nf-icon-cut-" + N().replace(/[^\w-]/g, "");
	return /* @__PURE__ */ z("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: _e[t][be(e, t, n)],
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
		children: [s.length > 0 && /* @__PURE__ */ z("mask", {
			id: c,
			maskUnits: "userSpaceOnUse",
			x: "0",
			y: "0",
			width: "24",
			height: "24",
			children: [/* @__PURE__ */ R("rect", {
				width: "24",
				height: "24",
				fill: "#fff",
				stroke: "none"
			}), s.map((e, t) => /* @__PURE__ */ R("path", {
				d: e.d,
				stroke: "#000",
				fill: e.fill === "always" ? "#000" : "none",
				vectorEffect: "non-scaling-stroke"
			}, t))]
		}), e.parts.map((e, t) => /* @__PURE__ */ R("path", {
			d: e.d,
			fill: e.fill ? "currentColor" : void 0,
			fillOpacity: e.fill === "filled" && !o ? 0 : void 0,
			opacity: e.cut && o ? 0 : void 0,
			mask: s.length > 0 && e.fill === "filled" ? `url(#${c})` : void 0,
			vectorEffect: "non-scaling-stroke",
			style: e.fill === "filled" || e.cut ? xe : void 0
		}, t))]
	});
}
var Z = (e) => {
	let t = (t) => /* @__PURE__ */ R(Se, {
		glyph: e,
		...t
	});
	return t.displayName = e.name.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase()) + "Icon", t.glyph = e, t;
}, Ce = Y({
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
}), we = Y({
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
}), Te = Y({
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
}), Ee = Y({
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
}), De = Y({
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
}), Oe = Y({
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
}), ke = Y({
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
}), Ae = Y({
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
}), je = Y({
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
}), Me = Y({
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
}), Ne = Y({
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
}), Pe = Y({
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
}), Fe = Y({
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
}), Ie = Y({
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
}), Le = Y({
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
}), Re = Y({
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
}), ze = Y({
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
}), Be = Y({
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
}), Ve = Y({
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
}), He = Y({
	name: "minus",
	meaning: "一部だけ選択（Checkbox の indeterminate）",
	aliases: [
		"マイナス",
		"indeterminate",
		"dash"
	],
	keyline: "landscape",
	parts: [{ d: "M5 12h14" }]
}), Ue = Y({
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
}), We = Y({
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
}), Ge = Y({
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
}), Ke = Y({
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
}), qe = (e, t) => {
	let n = (t - 90) * Math.PI / 180;
	return `${+(12 + e * Math.cos(n)).toFixed(2)} ${+(12 + e * Math.sin(n)).toFixed(2)}`;
}, Je = Y({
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
			return `${t ? "L" : "M"}${qe(6.8, n - 15)}L${qe(9, n - 9)}L${qe(9, n + 9)}L${qe(6.8, n + 15)}A6.8 6.8 0 0 1 ${qe(6.8, n + 30)}`;
		}).join("") + "Z",
		fill: "filled"
	}, {
		d: X(12, 12, 3),
		cut: !0
	}]
}), Ye = Y({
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
}), Xe = Y({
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
}), Ze = Y({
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
}), Qe = Y({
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
}), $e = Y({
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
}), et = Y({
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
}), tt = Y({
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
}), nt = Y({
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
}), rt = Y({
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
}), it = Y({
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
}), at = Y({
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
}), ot = Y({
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
}), st = Y({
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
}), ct = Y({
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
}), lt = Y({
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
}), ut = Y({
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
}), dt = Y({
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
}), ft = Y({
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
}), pt = Y({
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
}), mt = Z(Te), ht = Z(He), gt = Z(je), _t = Z(Ve), vt = Z(Ee), yt = Z(ke), bt = Z(De), xt = Z(Oe), St = Z(Pe), Ct = Z(ze), wt = Z(Ke), Tt = Z(Xe), Et = Z(Ie), Dt = Z(Ge), Ot = Z(Ye), kt = Z(Me), At = Z(Re), jt = Z(Ze), Mt = Z(et), Nt = Z(Ne), Pt = Z(Le), Ft = Z(we), It = Z(Ce), Lt = Z($e), Rt = Z(Je), zt = Z(Ae), Bt = Z(Be), Vt = Z(Fe), Ht = Z(Ue), Ut = Z(Qe), Wt = Z(We), Gt = Z(tt), Kt = Z(nt), qt = Z(rt), Jt = Z(it), Yt = Z(at), Xt = Z(ot), Zt = Z(st), Qt = Z(ct), $t = Z(lt), en = Z(ut), tn = Z(dt), nn = Z(ft), rn = Z(pt), an = [
	mt,
	ht,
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
	en,
	tn,
	nn,
	rn
];
// src/motion/motionAllowed.ts
function on() {
	return typeof window > "u" || a() ? !1 : !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
// src/motion/anchorLanding.ts
var sn = "data-nf-anchor-scroll", cn = "data-nf-landing", ln = "h1, h2, h3, h4, h5, h6, [data-nf-landing-target]", un = 120, dn = 1500, fn = /* @__PURE__ */ new WeakMap();
function pn(e) {
	if (typeof document > "u") return null;
	let t = e.replace(/^#/, "");
	if (!t) return null;
	try {
		t = decodeURIComponent(t);
	} catch {}
	return document.getElementById(t);
}
var mn = "section, article, aside";
function hn(e, t) {
	if (!t || e.matches(t)) return e;
	if (!e.matches(mn)) return null;
	let n = e.getAttribute("aria-labelledby")?.trim().split(/\s+/)[0], r = n ? document.getElementById(n) : null;
	return r && e.contains(r) && r.matches(t) ? r : e.querySelector(t);
}
function gn(e, t = ln) {
	if (typeof window > "u" || !e) return;
	let n = typeof e == "string" ? pn(e) : e, r = n && hn(n, t);
	if (!r || !on()) return;
	fn.get(r)?.();
	let i = 0, a = 0, o = () => {
		window.removeEventListener("scroll", c, !0), clearTimeout(i), clearTimeout(a), fn.delete(r);
	}, s = () => {
		o(), r.removeAttribute(cn), r.offsetWidth, r.setAttribute(cn, "");
		let e = (t) => {
			t.target === r && (r.removeAttribute(cn), r.removeEventListener("animationend", e), r.removeEventListener("animationcancel", e));
		};
		r.addEventListener("animationend", e), r.addEventListener("animationcancel", e);
	}, c = () => {
		clearTimeout(i), i = window.setTimeout(s, un);
	};
	window.addEventListener("scroll", c, {
		capture: !0,
		passive: !0
	}), i = window.setTimeout(s, un), a = window.setTimeout(s, dn), fn.set(r, o);
}
function _n({ smooth: e = !0, highlight: t = !0, selector: n = ln } = {}) {
	if (typeof document > "u") return () => {};
	let r = document.documentElement;
	if (e && r.setAttribute(sn, ""), !t) return () => e && r.removeAttribute("data-nf-anchor-scroll");
	let i = (e) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let t = e.target?.closest?.("a[href]");
		if (!t || t.target && t.target !== "_self") return;
		let r = new URL(t.href, window.location.href), i = window.location;
		r.hash && r.origin === i.origin && r.pathname === i.pathname && r.search === i.search && setTimeout(() => gn(r.hash, n), 0);
	}, a = () => gn(window.location.hash, n);
	return document.addEventListener("click", i), window.addEventListener("hashchange", a), () => {
		document.removeEventListener("click", i), window.removeEventListener("hashchange", a), e && r.removeAttribute(sn);
	};
}
// src/motion/useAnchorLanding.ts
function vn({ smooth: e = !0, highlight: t = !0, selector: n } = {}) {
	M(() => _n({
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
var yn = "data-nf-view-transition";
async function bn(e) {
	let t = typeof document > "u" ? void 0 : document;
	if (!t?.startViewTransition || !on()) {
		await e();
		return;
	}
	let n = t.documentElement, r = n.hasAttribute(yn);
	n.setAttribute(yn, "");
	try {
		await t.startViewTransition(e).finished;
	} catch {} finally {
		r || n.removeAttribute(yn);
	}
}
// src/components/_shared/cx.ts
var Q = (...e) => e.filter(Boolean).join(" ") || void 0;
// src/components/Button/Button.tsx
function xn({ variant: e = "primary", size: t, className: n, ...r }) {
	let i = c("Button", t, "m");
	return /* @__PURE__ */ R(ae, {
		...r,
		className: Q("nf-button", n),
		"data-variant": e,
		"data-size": i
	});
}
// src/components/Link/Link.tsx
function Sn({ render: e, external: t, className: n, children: r, ...i }) {
	return oe({
		defaultTagName: "a",
		render: e,
		props: se({
			className: Q("nf-link", n),
			...t ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			children: /* @__PURE__ */ z(L, { children: [r, t && /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R(St, { className: "nf-link__external" }), /* @__PURE__ */ R("span", {
				className: "nf-visually-hidden",
				children: "（新しいタブで開く）"
			})] })] })
		}, i)
	});
}
// src/components/TextField/TextField.tsx
function Cn({ label: e, description: t, error: n, className: r, required: i, disabled: a, ...o }) {
	return /* @__PURE__ */ z(B.Root, {
		className: Q("nf-field", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ z(B.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ R("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ R(ce, {
				className: "nf-control",
				required: i,
				...o
			}),
			t && /* @__PURE__ */ R(B.Description, {
				className: "nf-field__description",
				children: t
			}),
			n ? /* @__PURE__ */ R(B.Error, {
				className: "nf-field__error",
				match: !0,
				children: n
			}) : /* @__PURE__ */ z(L, { children: [
				i && /* @__PURE__ */ R(B.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "入力してください"
				}),
				/* @__PURE__ */ R(B.Error, {
					className: "nf-field__error",
					match: "typeMismatch",
					children: "形式を確認してください"
				}),
				/* @__PURE__ */ R(B.Error, {
					className: "nf-field__error",
					match: "rangeUnderflow",
					children: o.min === void 0 ? "値が小さすぎます" : `${o.min}以上で入力してください`
				}),
				/* @__PURE__ */ R(B.Error, {
					className: "nf-field__error",
					match: "rangeOverflow",
					children: o.max === void 0 ? "値が大きすぎます" : `${o.max}以下で入力してください`
				})
			] })
		]
	});
}
// src/components/Checkbox/Checkbox.tsx
function wn(e) {
	let { children: t, description: n, error: r, className: i, fieldClassName: a, ...o } = e, s = n !== void 0 || "error" in e, c = /* @__PURE__ */ z("label", {
		className: Q("nf-checkbox", i),
		children: [/* @__PURE__ */ R(V.Root, {
			className: "nf-checkbox__box",
			...o,
			children: /* @__PURE__ */ z(V.Indicator, {
				className: "nf-checkbox__indicator",
				children: [/* @__PURE__ */ R(mt, {
					className: "nf-checkbox__check",
					weight: "semibold"
				}), /* @__PURE__ */ R(ht, {
					className: "nf-checkbox__minus",
					weight: "semibold"
				})]
			})
		}), s && o.required ? /* @__PURE__ */ z("span", { children: [t, /* @__PURE__ */ R("span", {
			className: "nf-field__required",
			"aria-hidden": "true",
			children: "*"
		})] }) : t]
	});
	return s ? /* @__PURE__ */ z(B.Root, {
		className: Q("nf-field", "nf-checkbox-field", a),
		invalid: r ? !0 : void 0,
		disabled: o.disabled,
		children: [
			c,
			n && /* @__PURE__ */ R(B.Description, {
				className: "nf-field__description nf-checkbox-field__text",
				children: n
			}),
			r && /* @__PURE__ */ R(B.Error, {
				className: "nf-field__error nf-checkbox-field__text",
				match: !0,
				children: r
			})
		]
	}) : c;
}
// src/components/Textarea/Textarea.tsx
var Tn = typeof window > "u" ? () => {} : P;
function En({ label: e, description: t, error: n, className: r, required: i, disabled: a, rows: o = 3, autoResize: s, maxRows: c, showCount: l, maxLength: u, value: d, defaultValue: f, onChange: p, style: m, ...h }) {
	let g = F(null), [_, v] = I(() => (f ?? "").length), y = d === void 0 ? _ : d.length, b = ne(() => {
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
	Tn(b, [b, d]);
	let x = (e) => {
		v(e.currentTarget.value.length), b(), p?.(e);
	}, S = l ? u === void 0 ? `${y}文字` : `${y} / ${u}` : null;
	return /* @__PURE__ */ z(B.Root, {
		className: Q("nf-field", "nf-textarea", r),
		invalid: n ? !0 : void 0,
		disabled: a,
		children: [
			/* @__PURE__ */ z(B.Label, {
				className: "nf-field__label",
				children: [e, i && /* @__PURE__ */ R("span", {
					className: "nf-field__required",
					"aria-hidden": "true",
					children: "*"
				})]
			}),
			/* @__PURE__ */ R(B.Control, {
				className: "nf-control nf-textarea__control",
				"data-auto-resize": s || void 0,
				render: /* @__PURE__ */ R("textarea", {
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
			/* @__PURE__ */ z("div", {
				className: "nf-textarea__footer",
				children: [/* @__PURE__ */ z("div", {
					className: "nf-textarea__messages",
					children: [t && /* @__PURE__ */ R(B.Description, {
						className: "nf-field__description",
						children: t
					}), n ? /* @__PURE__ */ R(B.Error, {
						className: "nf-field__error",
						match: !0,
						children: n
					}) : i && /* @__PURE__ */ R(B.Error, {
						className: "nf-field__error",
						match: "valueMissing",
						children: "入力してください"
					})]
				}), S && /* @__PURE__ */ R(B.Description, {
					className: "nf-field__description nf-textarea__count",
					children: S
				})]
			})
		]
	});
}
// src/components/Switch/Switch.tsx
function Dn({ children: e, description: t, placement: n = "start", className: r, ...i }) {
	let a = N(), o = `${a}-label`, s = t ? `${a}-description` : void 0;
	return /* @__PURE__ */ z("label", {
		className: Q("nf-switch", r),
		"data-placement": n,
		children: [/* @__PURE__ */ R(le.Root, {
			className: "nf-switch__track",
			"aria-labelledby": o,
			"aria-describedby": s,
			...i,
			children: /* @__PURE__ */ R(le.Thumb, { className: "nf-switch__thumb" })
		}), /* @__PURE__ */ z("span", {
			className: "nf-switch__text",
			children: [/* @__PURE__ */ R("span", {
				className: "nf-switch__label",
				id: o,
				children: e
			}), t && /* @__PURE__ */ R("span", {
				className: "nf-switch__description",
				id: s,
				children: t
			})]
		})]
	});
}
// src/components/_shared/usePortalScope.tsx
var On = typeof document > "u" ? () => {} : P;
function kn(e) {
	let t = F(null), [n, r] = I({}), i = ne(() => {
		let e = t.current;
		if (!e) return;
		let n = e.closest("[data-theme]")?.getAttribute("data-theme") ?? void 0, i = e.closest("[data-mode=\"light\"],[data-mode=\"dark\"]")?.getAttribute("data-mode") ?? void 0;
		r((e) => e.theme === n && e.mode === i ? e : {
			theme: n,
			mode: i
		});
	}, []);
	return On(i, [i, e]), {
		anchor: /* @__PURE__ */ R("span", {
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
var An = 500, jn = te(!1);
function Mn({ content: e, children: t, side: n = "top", align: r = "center", sideOffset: i = 8, delay: a, closeDelay: o, open: s, defaultOpen: c, onOpenChange: l, disabled: u, className: d }) {
	let f = j(jn), { anchor: p, read: m, portalProps: h } = kn(s);
	return /* @__PURE__ */ z(H.Root, {
		open: s,
		defaultOpen: c,
		onOpenChange: (e) => {
			e && m(), l?.(e);
		},
		disabled: u,
		children: [
			/* @__PURE__ */ R(H.Trigger, {
				render: t,
				delay: a ?? (f ? void 0 : 500),
				closeDelay: o
			}),
			p,
			/* @__PURE__ */ R(H.Portal, {
				...h,
				children: /* @__PURE__ */ R(H.Positioner, {
					className: "nf-tooltip__positioner",
					side: n,
					align: r,
					sideOffset: i,
					collisionPadding: 8,
					children: /* @__PURE__ */ R(H.Popup, {
						className: Q("nf-tooltip", d),
						children: e
					})
				})
			})
		]
	});
}
function Nn({ children: e, delay: t = 500, closeDelay: n, timeout: r }) {
	return /* @__PURE__ */ R(H.Provider, {
		delay: t,
		closeDelay: n,
		timeout: r,
		children: /* @__PURE__ */ R(jn.Provider, {
			value: !0,
			children: e
		})
	});
}
// src/components/Radio/Radio.tsx
function Pn({ label: e, className: t, children: n, ...r }) {
	let i = N();
	return /* @__PURE__ */ z("div", {
		className: Q("nf-field", "nf-radio-group", t),
		children: [/* @__PURE__ */ R("div", {
			id: i,
			className: "nf-field__label",
			children: e
		}), /* @__PURE__ */ R(ue, {
			"aria-labelledby": i,
			className: "nf-radio-group__items",
			...r,
			children: n
		})]
	});
}
function Fn({ children: e, className: t, ...n }) {
	return /* @__PURE__ */ z("label", {
		className: Q("nf-radio", t),
		children: [/* @__PURE__ */ R(de.Root, {
			className: "nf-radio__circle",
			...n,
			children: /* @__PURE__ */ R(de.Indicator, { className: "nf-radio__dot" })
		}), e]
	});
}
// src/components/Select/Select.tsx
function In({ label: e, items: t, placeholder: n = "選択してください", description: r, id: i, error: a, onValueChange: o, className: s, ...c }) {
	let { anchor: l, read: u, portalProps: d } = kn();
	return /* @__PURE__ */ R(B.Root, {
		className: Q("nf-field", "nf-select", s),
		invalid: a ? !0 : void 0,
		disabled: c.disabled,
		children: /* @__PURE__ */ z(U.Root, {
			items: t,
			onValueChange: (e) => o?.(e),
			onOpenChange: (e) => {
				e && u();
			},
			...c,
			children: [
				/* @__PURE__ */ z(U.Label, {
					className: "nf-field__label",
					children: [e, c.required && /* @__PURE__ */ R("span", {
						className: "nf-field__required",
						"aria-hidden": "true",
						children: "*"
					})]
				}),
				/* @__PURE__ */ z(U.Trigger, {
					id: i,
					className: "nf-control nf-select__trigger",
					children: [/* @__PURE__ */ R(U.Value, {
						className: "nf-select__value",
						placeholder: n
					}), /* @__PURE__ */ R(U.Icon, {
						className: "nf-select__icon",
						children: /* @__PURE__ */ R(vt, {})
					})]
				}),
				r && /* @__PURE__ */ R(B.Description, {
					className: "nf-field__description",
					children: r
				}),
				a ? /* @__PURE__ */ R(B.Error, {
					className: "nf-field__error",
					match: !0,
					children: a
				}) : c.required && /* @__PURE__ */ R(B.Error, {
					className: "nf-field__error",
					match: "valueMissing",
					children: "選択してください"
				}),
				l,
				/* @__PURE__ */ R(U.Portal, {
					...d,
					children: /* @__PURE__ */ R(U.Positioner, {
						className: "nf-select__positioner",
						sideOffset: 4,
						alignItemWithTrigger: !1,
						children: /* @__PURE__ */ R(U.Popup, {
							className: "nf-select__popup",
							children: /* @__PURE__ */ R(U.List, {
								className: "nf-select__list",
								children: t.map((e) => /* @__PURE__ */ z(U.Item, {
									value: e.value,
									disabled: e.disabled,
									className: "nf-select__item",
									children: [/* @__PURE__ */ R(U.ItemIndicator, {
										className: "nf-select__item-indicator",
										children: /* @__PURE__ */ R(mt, {})
									}), /* @__PURE__ */ R(U.ItemText, { children: e.label })]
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
var Ln = {
	info: "お知らせ",
	success: "完了",
	warning: "注意",
	error: "エラー"
}, Rn = {
	info: At,
	success: jt,
	warning: Mt,
	error: Nt
};
function zn({ tone: e, label: t, className: n }) {
	let r = Rn[e];
	return /* @__PURE__ */ R(r, {
		size: 20,
		filled: !0,
		className: n,
		label: t ?? Ln[e]
	});
}
var Bn = (e) => e === "off" ? void 0 : e;
// src/components/Alert/Alert.tsx
function Vn({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, id: o, className: s }) {
	return /* @__PURE__ */ z("div", {
		id: o,
		className: Q("nf-alert", s),
		"data-tone": e,
		role: Bn(i),
		children: [/* @__PURE__ */ R(zn, {
			tone: e,
			label: a,
			className: "nf-alert__icon"
		}), /* @__PURE__ */ z("div", {
			className: "nf-alert__content",
			children: [
				t && /* @__PURE__ */ R("p", {
					className: "nf-alert__title",
					children: t
				}),
				n && /* @__PURE__ */ R("div", {
					className: "nf-alert__body",
					children: n
				}),
				r && /* @__PURE__ */ R("div", {
					className: "nf-alert__action",
					children: r
				})
			]
		})]
	});
}
// src/components/Alert/ErrorSummary.tsx
function Hn(e) {
	let t = document.getElementById(e);
	if (!t) return !1;
	if (t.getAttribute("aria-hidden") === "true") {
		let e = t.parentElement?.querySelector("[role=\"checkbox\"], [role=\"switch\"], [role=\"radio\"]");
		e && (t = e);
	}
	return t.focus({ preventScroll: !0 }), (t.closest(".nf-field, .nf-checkbox") ?? t).scrollIntoView({ block: "center" }), !0;
}
function Un({ title: e, errors: t, focusKey: n, autoFocus: r = !0, className: i }) {
	let a = F(null), o = N();
	if (M(() => {
		let e = a.current;
		r && t.length !== 0 && e && (e.focus({ preventScroll: !0 }), e.scrollIntoView({ block: "nearest" }));
	}, [
		r,
		n,
		t.length > 0
	]), t.length === 0) return null;
	let s = (e, t) => {
		Hn(t) && e.preventDefault();
	};
	return /* @__PURE__ */ z("div", {
		ref: a,
		className: Q("nf-alert", "nf-error-summary", i),
		"data-tone": "error",
		tabIndex: -1,
		role: "group",
		"aria-labelledby": o,
		children: [/* @__PURE__ */ R(zn, {
			tone: "error",
			label: "",
			className: "nf-alert__icon"
		}), /* @__PURE__ */ z("div", {
			className: "nf-alert__content",
			children: [/* @__PURE__ */ z("p", {
				className: "nf-alert__title",
				id: o,
				children: [/* @__PURE__ */ z("span", {
					className: "nf-visually-hidden",
					children: [Ln.error, "："]
				}), e ?? `入力内容を確認してください（${t.length}件）`]
			}), /* @__PURE__ */ R("ul", {
				className: "nf-error-summary__list",
				role: "list",
				children: t.map((e) => /* @__PURE__ */ R("li", { children: /* @__PURE__ */ R("a", {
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
function Wn({ className: e, ...t }) {
	return /* @__PURE__ */ R(ae, {
		...t,
		className: Q("nf-tone-action", e)
	});
}
// src/components/Banner/Banner.tsx
function Gn({ tone: e = "info", title: t, children: n, action: r, live: i = "off", toneLabel: a, closable: o = !0, closeLabel: s = "閉じる", open: c, defaultOpen: l = !0, onOpenChange: u, finalFocus: d, className: f }) {
	let p = F(null), [m, h] = I(l), [g, _] = I(!1), v = c ?? m, y = F(v), b = v && !y.current;
	return v ? /* @__PURE__ */ R("div", {
		ref: p,
		className: Q("nf-banner", f),
		"data-tone": e,
		"data-entering": b || void 0,
		"data-ending-style": g || void 0,
		role: Bn(i),
		children: /* @__PURE__ */ R("div", {
			className: "nf-banner__clip",
			children: /* @__PURE__ */ z("div", {
				className: "nf-banner__inner",
				children: [
					/* @__PURE__ */ R(zn, {
						tone: e,
						label: a,
						className: "nf-banner__icon"
					}),
					/* @__PURE__ */ z("div", {
						className: "nf-banner__content",
						children: [/* @__PURE__ */ z("div", {
							className: "nf-banner__message",
							children: [t && /* @__PURE__ */ R("strong", {
								className: "nf-banner__title",
								children: t
							}), n]
						}), r && /* @__PURE__ */ R("div", {
							className: "nf-banner__action",
							children: r
						})]
					}),
					o && /* @__PURE__ */ R("button", {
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
						children: /* @__PURE__ */ R(gt, { size: 20 })
					})
				]
			})
		})
	}) : (y.current = !1, null);
}
// src/components/Toast/toastAvoid.ts
var Kn = "data-nf-toast-avoid", qn = (e) => parseFloat(e) || 0;
function Jn(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n) return {
		bottom: 0,
		right: 0
	};
	let r = t.documentElement.clientWidth, i = n.innerHeight, a = n.getComputedStyle(e), o = qn(a.getPropertyValue("--_edge")), s = qn(a.getPropertyValue("--nf-toast-width")), c = qn(a.getPropertyValue("--nf-toast-beside-min-width")), l = a.getPropertyValue("--_centred").trim() === "1", u = [...t.querySelectorAll(`[${Kn}]`)].filter((e) => !e.closest("[data-ending-style]")), d = 0;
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
var Yn = `[${Kn}]`;
function Xn(e) {
	let t = e.ownerDocument, n = t.defaultView;
	if (!n || typeof MutationObserver > "u") return () => {};
	let r = "", i = 0, a = ({ bottom: t, right: n }) => {
		let i = `${t}/${n}`;
		i !== r && (r = i, e.style.setProperty("--nf-toast-inset-bottom", `${t}px`), e.style.setProperty("--nf-toast-inset-right", `${n}px`));
	}, o = () => {
		a(Jn(e)), i = n.requestAnimationFrame(o);
	}, s = () => {
		let e = t.querySelector(Yn) !== null;
		e && !i && o(), !e && i && (n.cancelAnimationFrame(i), i = 0, a({
			bottom: 0,
			right: 0
		}));
	}, c = new MutationObserver(s);
	return c.observe(t.body, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: [Kn]
	}), s(), () => {
		c.disconnect(), n.cancelAnimationFrame(i), i = 0;
	};
}
// src/components/Toast/Toast.tsx
var Zn = {
	success: 4e3,
	info: 5e3,
	warning: 7e3,
	error: 1e4
}, Qn = 20, $n = 80, er = 15e3, tr = 40, nr = 6e3, rr = ({ tone: e = "info", live: t, action: n }) => t === "alert" || e === "error" && !!n, ir = (e) => e == null || e === !1 ? 0 : typeof e == "string" || typeof e == "number" ? String(e).length : tr;
function ar({ tone: e = "info", title: t, description: n, action: r, live: i }) {
	if (rr({
		tone: e,
		live: i,
		action: r
	})) return 0;
	let a = ir(t) + ir(n);
	return Math.min(er, Zn[e] + Math.max(0, a - Qn) * $n) + (r ? nr : 0);
}
function or(e, t, n, r) {
	let i = t.tone ?? r?.data?.tone ?? "info", a = { type: i };
	"title" in t && (a.title = t.title), "description" in t && (a.description = t.description), "live" in t && (a.priority = t.live === "alert" ? "high" : "low"), "onClose" in t && (a.onClose = t.onClose);
	let { action: o } = t;
	"action" in t && (a.actionProps = o ? {
		children: o.label,
		onClick: () => {
			o.onClick(), o.close !== !1 && n(e);
		}
	} : void 0);
	let s = t.live ?? r?.data?.live ?? "status", c = "action" in t ? !!o : r?.data?.hasAction ?? !1, l = c ? {} : void 0, u = rr({
		tone: i,
		live: s,
		action: l
	});
	return u ? a.timeout = 0 : t.timeout === void 0 ? (!r || "title" in t || "description" in t || "tone" in t || "action" in t || "live" in t) && (a.timeout = ar({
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
var sr = 0, cr = /* @__PURE__ */ new Map();
function lr(e) {
	let t = (t) => e().close(t), n = (e, t) => {
		let n = {
			...cr.get(e),
			...t,
			id: e
		}, r = () => cr.delete(e);
		return cr.set(e, n), {
			...t,
			onRemove: r
		};
	}, r = ((r) => {
		sr += 1;
		let i = r.id ?? `nf-toast-${sr}`;
		cr.delete(i);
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
			...n(i, or(i, a, t))
		}), i;
	});
	return r.close = t, r.update = (r, i) => e().update(r, n(r, or(r, i, t, cr.get(r)))), r;
}
var ur = /* @__PURE__ */ new WeakMap();
function dr() {
	let e = W.createToastManager(), t = lr(() => e);
	return ur.set(t, e), t;
}
var fr = dr();
function pr() {
	let e = W.useToastManager(), t = re(() => ({ current: e }), []);
	return t.current = e, re(() => lr(() => t.current), [t]);
}
function mr({ children: e, limit: t = 3, toaster: n = fr, label: r = "通知", closeLabel: i = "閉じる", className: a }) {
	return /* @__PURE__ */ z(W.Provider, {
		limit: t,
		toastManager: ur.get(n),
		children: [e, /* @__PURE__ */ R(hr, {
			label: r,
			closeLabel: i,
			className: a
		})]
	});
}
function hr({ label: e, closeLabel: t, className: n }) {
	let { toasts: r, close: i } = W.useToastManager(), { anchor: a, read: o, portalProps: s } = kn(r.length > 0);
	M(o, [o, r.length]), M(() => {
		for (let e of r) e.limited && !e.data?.sticky && e.transitionStatus !== "ending" && i(e.id);
	}, [r, i]);
	let [c, l] = I(null), u = r.length > 0;
	return M(() => c && u ? Xn(c) : void 0, [c, u]), /* @__PURE__ */ z(L, { children: [a, /* @__PURE__ */ R(W.Portal, {
		...s,
		children: /* @__PURE__ */ R(W.Viewport, {
			ref: l,
			className: Q("nf-toast-viewport", n),
			"aria-label": e,
			children: r.map((e) => /* @__PURE__ */ R(gr, {
				toast: e,
				closeLabel: t
			}, e.id))
		})
	})] });
}
function gr({ toast: e, closeLabel: t }) {
	let n = e.data?.tone ?? "info";
	return /* @__PURE__ */ R(W.Root, {
		toast: e,
		className: "nf-toast",
		"data-tone": n,
		swipeDirection: ["down", "right"],
		children: /* @__PURE__ */ z(W.Content, {
			className: "nf-toast__content",
			children: [
				/* @__PURE__ */ R(zn, {
					tone: n,
					label: e.data?.toneLabel,
					className: "nf-toast__icon"
				}),
				/* @__PURE__ */ z("div", {
					className: "nf-toast__text",
					children: [
						e.title != null && /* @__PURE__ */ R(W.Title, { className: "nf-toast__title" }),
						e.description != null && /* @__PURE__ */ R(W.Description, { className: "nf-toast__description" }),
						e.actionProps && /* @__PURE__ */ R("div", {
							className: "nf-toast__actions",
							children: /* @__PURE__ */ R(W.Action, { className: "nf-tone-action nf-toast__action" })
						})
					]
				}),
				/* @__PURE__ */ R(W.Close, {
					className: "nf-toast__close",
					"aria-label": t,
					children: /* @__PURE__ */ R(gt, {})
				})
			]
		})
	});
}
// src/components/Accordion/Accordion.tsx
function _r({ className: e, ...t }) {
	return /* @__PURE__ */ R(fe.Root, {
		className: Q("nf-accordion", e),
		...t
	});
}
function vr({ title: e, children: t, className: n, headingLevel: r = 3, ...i }) {
	let a = `h${r}`;
	return /* @__PURE__ */ z(fe.Item, {
		className: Q("nf-accordion__item", n),
		...i,
		children: [/* @__PURE__ */ R(fe.Header, {
			className: "nf-accordion__header",
			render: /* @__PURE__ */ R(a, {}),
			children: /* @__PURE__ */ z(fe.Trigger, {
				className: "nf-accordion__trigger",
				children: [/* @__PURE__ */ R("span", { children: e }), /* @__PURE__ */ R(vt, { className: "nf-accordion__icon" })]
			})
		}), /* @__PURE__ */ R(fe.Panel, {
			className: "nf-accordion__panel",
			children: /* @__PURE__ */ R("div", {
				className: "nf-accordion__content",
				children: t
			})
		})]
	});
}
// src/components/Tabs/Tabs.tsx
function yr({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, className: i, ...a }) {
	return /* @__PURE__ */ z(G.Root, {
		className: Q("nf-tabs", i),
		value: t,
		defaultValue: n,
		onValueChange: (e) => r?.(e),
		children: [/* @__PURE__ */ z(G.List, {
			className: "nf-tabs__list",
			"aria-label": a["aria-label"],
			children: [e.map((e) => /* @__PURE__ */ R(G.Tab, {
				value: e.value,
				disabled: e.disabled,
				className: "nf-tabs__tab",
				children: e.label
			}, e.value)), /* @__PURE__ */ R(G.Indicator, { className: "nf-tabs__indicator" })]
		}), e.map((e) => /* @__PURE__ */ R(G.Panel, {
			value: e.value,
			className: "nf-tabs__panel",
			children: e.content
		}, e.value))]
	});
}
var br = te(!1);
function xr({ value: e, defaultValue: t, onValueChange: n, className: r, children: i }) {
	return /* @__PURE__ */ R(G.Root, {
		className: Q("nf-tabs", r),
		value: e,
		defaultValue: t,
		onValueChange: (e) => n?.(e),
		children: /* @__PURE__ */ R(br.Provider, {
			value: !0,
			children: i
		})
	});
}
function Sr({ items: e, value: t, defaultValue: n = e[0]?.value, onValueChange: r, controls: i, className: a, ...o }) {
	let s = j(br), c = /* @__PURE__ */ z(G.List, {
		className: Q("nf-tabs__list", a),
		...o,
		children: [e.map((e) => /* @__PURE__ */ R(G.Tab, {
			value: e.value,
			disabled: e.disabled,
			className: "nf-tabs__tab",
			...!s && i ? { "aria-controls": i } : null,
			children: e.label
		}, e.value)), /* @__PURE__ */ R(G.Indicator, { className: "nf-tabs__indicator" })]
	});
	return s ? c : /* @__PURE__ */ R(G.Root, {
		className: "nf-tabs",
		"data-standalone": "",
		value: t,
		defaultValue: t === void 0 ? n : void 0,
		onValueChange: (e) => r?.(e),
		children: c
	});
}
function Cr({ value: e, keepMounted: t, inset: n = !0, className: r, children: i }) {
	return /* @__PURE__ */ R(G.Panel, {
		value: e,
		keepMounted: t,
		className: Q("nf-tabs__panel", r),
		"data-inset": n ? void 0 : "false",
		children: i
	});
}
// src/components/Dialog/Dialog.tsx
var wr = K.Close;
function Tr({ trigger: e, title: t, description: n, children: r, footer: i, size: a = "m", open: o, defaultOpen: s, onOpenChange: c, onOpenChangeComplete: l }) {
	let { anchor: u, read: d, portalProps: f } = kn(o);
	return /* @__PURE__ */ z(K.Root, {
		open: o,
		defaultOpen: s,
		onOpenChange: (e) => {
			e && d(), c?.(e);
		},
		onOpenChangeComplete: l,
		children: [
			e && /* @__PURE__ */ R(K.Trigger, { render: e }),
			u,
			/* @__PURE__ */ z(K.Portal, {
				...f,
				children: [/* @__PURE__ */ R(K.Backdrop, {
					className: "nf-dialog__backdrop",
					"data-size": a
				}), /* @__PURE__ */ z(K.Popup, {
					className: "nf-dialog__popup",
					"data-size": a,
					children: [
						/* @__PURE__ */ R(K.Title, {
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ R(K.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ R("div", {
							className: "nf-dialog__body",
							children: r
						}),
						/* @__PURE__ */ R("div", {
							className: "nf-dialog__footer",
							[Kn]: "band",
							children: i ?? /* @__PURE__ */ R(K.Close, {
								render: /* @__PURE__ */ R(xn, { variant: "secondary" }),
								children: "閉じる"
							})
						}),
						/* @__PURE__ */ R(K.Close, {
							className: "nf-dialog__close",
							"aria-label": "閉じる",
							children: /* @__PURE__ */ R(gt, {})
						})
					]
				})]
			})
		]
	});
}
// src/components/Dialog/ConfirmDialog.tsx
function Er({ trigger: e, title: t, description: n, children: r, confirmLabel: i, cancelLabel: a = "キャンセル", onConfirm: o, tone: s = "destructive", size: c = "s", open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f }) {
	let p = F(null), { anchor: m, read: h, portalProps: g } = kn(l);
	return /* @__PURE__ */ z(pe.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e && h(), d?.(e);
		},
		onOpenChangeComplete: f,
		children: [
			e && /* @__PURE__ */ R(pe.Trigger, { render: e }),
			m,
			/* @__PURE__ */ z(pe.Portal, {
				...g,
				children: [/* @__PURE__ */ R(pe.Backdrop, {
					className: "nf-dialog__backdrop",
					"data-size": c
				}), /* @__PURE__ */ z(pe.Popup, {
					className: "nf-dialog__popup nf-confirm-dialog",
					"data-size": c,
					"data-tone": s,
					initialFocus: p,
					children: [
						/* @__PURE__ */ R(pe.Title, {
							className: "nf-dialog__title",
							children: t
						}),
						n && /* @__PURE__ */ R(pe.Description, {
							className: "nf-dialog__description",
							children: n
						}),
						r && /* @__PURE__ */ R("div", {
							className: "nf-dialog__body",
							children: r
						}),
						/* @__PURE__ */ z("div", {
							className: "nf-dialog__footer",
							[Kn]: "band",
							children: [/* @__PURE__ */ R(pe.Close, {
								ref: p,
								render: /* @__PURE__ */ R(xn, { variant: "secondary" }),
								children: a
							}), /* @__PURE__ */ R(pe.Close, {
								render: /* @__PURE__ */ R(xn, { className: "nf-confirm-dialog__confirm" }),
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
// src/components/Sheet/Sheet.tsx
var Dr = q.Close, Or = `(min-width: ${T.tablet})`, kr = {
	half: .5,
	full: 1
}, Ar = [kr.half, kr.full], jr = (e) => {
	let t = window.matchMedia(Or);
	return t.addEventListener("change", e), () => t.removeEventListener("change", e);
}, Mr = () => ie(jr, () => window.matchMedia(Or).matches, () => !1);
function Nr({ trigger: e, title: t, description: n, children: r, footer: i, side: a = "auto", detent: o, defaultDetent: s = "half", onDetentChange: c, open: l, defaultOpen: u, onOpenChange: d, onOpenChangeComplete: f, closeLabel: p = "閉じる", expandLabel: m = "全体に広げる", collapseLabel: h = "半分に戻す", className: g }) {
	let { anchor: _, read: v, portalProps: y } = kn(l), b = Mr(), x = a === "auto" ? b ? "right" : "bottom" : a, S = x === "bottom", [C, w] = I(s), T = o ?? C, E = ne((e) => {
		o === void 0 && w(e), c?.(e);
	}, [o, c]), [ee, D] = I(!1), O = N(), [k, A] = I(null), [te, j] = I(!1);
	return M(() => {
		if (!k) return;
		let e = () => j(k.scrollHeight > k.clientHeight + 1);
		e();
		let t = new ResizeObserver(e);
		t.observe(k);
		for (let e of k.children) t.observe(e);
		return () => t.disconnect();
	}, [
		k,
		r,
		n
	]), /* @__PURE__ */ z(q.Root, {
		open: l,
		defaultOpen: u,
		onOpenChange: (e) => {
			e ? (v(), o === void 0 && w(s)) : D(!1), d?.(e);
		},
		onOpenChangeComplete: (e) => {
			D(e), f?.(e);
		},
		swipeDirection: S ? "down" : "right",
		snapPoints: S ? Ar : void 0,
		snapPoint: kr[T],
		onSnapPointChange: (e) => {
			e === kr.half ? E("half") : e === kr.full && E("full");
		},
		children: [
			e && /* @__PURE__ */ R(q.Trigger, { render: e }),
			_,
			/* @__PURE__ */ z(q.Portal, {
				...y,
				children: [/* @__PURE__ */ R(q.Backdrop, { className: "nf-sheet__backdrop" }), /* @__PURE__ */ R(q.Viewport, {
					className: "nf-sheet__viewport",
					"data-side": x,
					children: /* @__PURE__ */ z(q.Popup, {
						className: g ? `nf-sheet ${g}` : "nf-sheet",
						"data-side": x,
						"data-detent": S ? T : void 0,
						"data-entered": ee || void 0,
						[Kn]: S ? void 0 : "side",
						children: [
							S && /* @__PURE__ */ R("div", {
								className: "nf-sheet__grabber",
								"aria-hidden": "true",
								children: /* @__PURE__ */ R("span", { className: "nf-sheet__grabber-bar" })
							}),
							/* @__PURE__ */ z("div", {
								className: "nf-sheet__header",
								children: [/* @__PURE__ */ R(q.Title, {
									id: O,
									className: "nf-sheet__title",
									children: t
								}), /* @__PURE__ */ z("div", {
									className: "nf-sheet__tools",
									children: [S && /* @__PURE__ */ R("button", {
										type: "button",
										className: "nf-sheet__tool",
										"aria-label": T === "half" ? m : h,
										onClick: () => E(T === "half" ? "full" : "half"),
										children: R(T === "half" ? tn : nn, {})
									}), /* @__PURE__ */ R(q.Close, {
										className: "nf-sheet__tool",
										"aria-label": p,
										children: /* @__PURE__ */ R(gt, {})
									})]
								})]
							}),
							/* @__PURE__ */ z(q.Content, {
								ref: A,
								className: "nf-sheet__content",
								tabIndex: te ? 0 : void 0,
								role: te ? "region" : void 0,
								"aria-labelledby": te ? O : void 0,
								children: [n && /* @__PURE__ */ R(q.Description, {
									className: "nf-sheet__description",
									children: n
								}), r && /* @__PURE__ */ R("div", {
									className: "nf-sheet__body",
									children: r
								})]
							}),
							i && /* @__PURE__ */ R("div", {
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
var Pr = te({ placement: "bar" });
function Fr({ items: e, className: t, "aria-label": n = "メイン" }) {
	let { placement: r, onNavigate: i } = j(Pr);
	return /* @__PURE__ */ R(me.Root, {
		className: Q("nf-navigation", t),
		"data-placement": r,
		orientation: r === "drawer" ? "vertical" : "horizontal",
		"aria-label": n,
		children: /* @__PURE__ */ R(me.List, {
			className: "nf-navigation__list",
			children: e.map((e) => /* @__PURE__ */ R(me.Item, {
				className: "nf-navigation__item",
				children: /* @__PURE__ */ R(me.Link, {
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
// src/components/Header/Header.tsx
var Ir = `(min-width: ${T.pc})`;
function Lr({ variant: e, material: t, logo: n, navigation: r, menu: i = "responsive", actions: a, drawerActions: o, skipTo: s, skipLabel: l = "本文へスキップ", menuLabel: u = "メニュー", closeLabel: d = "閉じる", className: f }) {
	let p = c("Header", e, "standard"), m = i === "always", [h, g] = I(!1), { anchor: _, read: v, portalProps: y } = kn(h), b = F(null), [x, S] = I(null), C = () => {
		let e = b.current?.getBoundingClientRect(), t = !!e && e.width > 0 && e.top >= 0 && e.left >= 0 && e.bottom <= window.innerHeight && e.right <= document.documentElement.clientWidth;
		S(t ? {
			top: e.top,
			left: e.left
		} : null);
	}, w = (e) => {
		e && (v(), m && (window.scrollTo({
			top: window.scrollY,
			left: window.scrollX,
			behavior: "instant"
		}), C())), g(e);
	};
	M(() => {
		if (h && m) return window.addEventListener("resize", C), () => window.removeEventListener("resize", C);
	}, [h, m]), M(() => {
		if (!h || m) return;
		let e = window.matchMedia(Ir), t = () => e.matches && g(!1);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [h, m]);
	let T = {
		placement: "drawer",
		onNavigate: () => g(!1)
	}, E = o && /* @__PURE__ */ R("div", {
		className: m ? "nf-header__menu-actions" : "nf-header__drawer-actions",
		onClick: () => g(!1),
		children: o
	});
	return /* @__PURE__ */ z("header", {
		className: Q("nf-header", f),
		"data-variant": p,
		"data-material": t || void 0,
		"data-menu": m ? "always" : void 0,
		children: [s && /* @__PURE__ */ R("a", {
			className: "nf-header__skip",
			href: s,
			children: l
		}), /* @__PURE__ */ z("div", {
			className: "nf-container nf-header__inner",
			children: [
				/* @__PURE__ */ R("div", {
					className: "nf-header__logo",
					children: n
				}),
				r && !m && /* @__PURE__ */ R(Pr.Provider, {
					value: { placement: "bar" },
					children: /* @__PURE__ */ R("div", {
						className: "nf-header__nav",
						children: r
					})
				}),
				a && /* @__PURE__ */ R("div", {
					className: "nf-header__actions",
					children: a
				}),
				r && /* @__PURE__ */ z(K.Root, {
					open: h,
					onOpenChange: w,
					children: [
						/* @__PURE__ */ z(K.Trigger, {
							ref: b,
							className: "nf-header__menu-button",
							children: [/* @__PURE__ */ R(_t, { size: 20 }), /* @__PURE__ */ R("span", { children: u })]
						}),
						_,
						/* @__PURE__ */ R(K.Portal, {
							...y,
							children: m ? /* @__PURE__ */ z(K.Popup, {
								className: "nf-header__menu",
								"data-variant": p,
								children: [/* @__PURE__ */ z("div", {
									className: "nf-container nf-header__menu-head",
									children: [/* @__PURE__ */ R(K.Title, {
										className: "nf-header__menu-title",
										children: u
									}), /* @__PURE__ */ z(K.Close, {
										className: "nf-header__menu-button",
										"data-spot": x ? "" : void 0,
										style: x ? {
											"--_spot-top": `${x.top}px`,
											"--_spot-left": `${x.left}px`
										} : void 0,
										children: [/* @__PURE__ */ R(gt, { size: 20 }), /* @__PURE__ */ R("span", { children: d })]
									})]
								}), /* @__PURE__ */ z("div", {
									className: "nf-container nf-header__menu-body",
									children: [/* @__PURE__ */ R(Pr.Provider, {
										value: T,
										children: r
									}), E]
								})]
							}) : /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R(K.Backdrop, { className: "nf-header__backdrop" }), /* @__PURE__ */ z(K.Popup, {
								className: "nf-header__drawer",
								"data-variant": p,
								children: [
									/* @__PURE__ */ z("div", {
										className: "nf-header__drawer-head",
										children: [/* @__PURE__ */ R(K.Title, {
											className: "nf-header__drawer-title",
											children: u
										}), /* @__PURE__ */ z(K.Close, {
											className: "nf-header__close",
											children: [/* @__PURE__ */ R(gt, { size: 20 }), /* @__PURE__ */ R("span", { children: d })]
										})]
									}),
									/* @__PURE__ */ R(Pr.Provider, {
										value: T,
										children: r
									}),
									E
								]
							})] })
						})
					]
				})
			]
		})]
	});
}
// src/components/Footer/Footer.tsx
var Rr = ({ link: e }) => {
	let { render: t, label: n, href: r } = e;
	if (t) {
		let e = t;
		return A(e, {
			className: Q("nf-footer__link", e.props.className),
			children: n
		});
	}
	return /* @__PURE__ */ R("a", {
		className: "nf-footer__link",
		href: r,
		children: n
	});
};
function zr({ variant: e, logo: t, description: n, groups: r, navigationLabel: i = "フッター", copyright: a, className: o }) {
	let s = c("Footer", e, "standard");
	return /* @__PURE__ */ z("footer", {
		className: Q("nf-footer", o),
		"data-variant": s,
		children: [s === "ocean" && /* @__PURE__ */ R("svg", {
			className: "nf-footer__wave",
			viewBox: "0 0 1440 48",
			preserveAspectRatio: "none",
			"aria-hidden": "true",
			focusable: "false",
			children: /* @__PURE__ */ R("path", {
				d: "M0 24C180 4 360 4 540 22S900 44 1080 26 1350 6 1440 18",
				vectorEffect: "non-scaling-stroke"
			})
		}), /* @__PURE__ */ z("div", {
			className: "nf-container nf-footer__inner",
			children: [
				(t || n) && /* @__PURE__ */ z("div", {
					className: "nf-footer__brand",
					children: [t && /* @__PURE__ */ R("div", {
						className: "nf-footer__logo",
						children: t
					}), n && /* @__PURE__ */ R("p", {
						className: "nf-footer__description",
						children: n
					})]
				}),
				r && r.length > 0 && /* @__PURE__ */ R("nav", {
					className: "nf-footer__nav",
					"aria-label": i,
					children: r.map((e, t) => /* @__PURE__ */ z("div", {
						className: "nf-footer__group",
						children: [/* @__PURE__ */ R("p", {
							className: "nf-footer__group-title",
							children: e.title
						}), /* @__PURE__ */ R("ul", {
							className: "nf-footer__links",
							children: e.links.map((e) => /* @__PURE__ */ R("li", { children: /* @__PURE__ */ R(Rr, { link: e }) }, e.href))
						})]
					}, t))
				}),
				a && /* @__PURE__ */ R("p", {
					className: "nf-footer__copyright",
					children: a
				})
			]
		})]
	});
}
// src/components/Hero/Hero.tsx
function Br({ variant: e, title: t, lead: n, actions: r, eyebrow: i, background: a, effect: o, media: s, headingLevel: l = 1, className: u }) {
	let d = c("Hero", e, "standard"), f = l === 1 ? "h1" : "h2", p = F(null), m = F(null);
	return P(() => {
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
	]), /* @__PURE__ */ z("section", {
		ref: p,
		className: Q("nf-hero", u),
		"data-variant": d,
		"data-has-background": a ? !0 : void 0,
		children: [
			/* @__PURE__ */ R("div", {
				className: "nf-hero__background",
				"aria-hidden": "true",
				children: a
			}),
			o && /* @__PURE__ */ R("div", {
				className: "nf-hero__effect",
				"aria-hidden": "true",
				children: o
			}),
			/* @__PURE__ */ z("div", {
				ref: m,
				className: "nf-container nf-hero__content",
				children: [
					i && /* @__PURE__ */ R("p", {
						className: "nf-hero__eyebrow",
						children: i
					}),
					/* @__PURE__ */ R(f, {
						className: "nf-hero__title",
						children: t
					}),
					n && /* @__PURE__ */ R("p", {
						className: "nf-hero__lead",
						children: n
					}),
					r && /* @__PURE__ */ R("div", {
						className: "nf-hero__actions",
						children: r
					})
				]
			}),
			d === "split" && s && /* @__PURE__ */ R("div", {
				className: "nf-hero__media",
				children: s
			})
		]
	});
}
// src/components/Media/Media.tsx
function Vr({ src: e, alt: t = "", children: n, placeholder: r, ratio: i, fit: a = "cover", position: o, caption: s, captionPlacement: c = "below", captionPosition: l = "bottom-end", fill: u, label: d, decorative: f, rounded: p, loading: m = "lazy", className: h, style: g }) {
	let _ = i ?? (!e && !n ? "4 / 3" : void 0);
	return /* @__PURE__ */ z(s ? "figure" : "div", {
		className: Q("nf-media", h),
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
		children: [/* @__PURE__ */ R("div", {
			className: "nf-media__frame",
			...d && !f ? {
				role: "img",
				"aria-label": d
			} : {},
			children: e ? /* @__PURE__ */ R("img", {
				src: e,
				alt: t,
				loading: m
			}) : n ?? /* @__PURE__ */ R("div", {
				className: "nf-media__placeholder",
				children: r
			})
		}), s && /* @__PURE__ */ R("figcaption", {
			className: "nf-media__caption",
			children: s
		})]
	});
}
// src/components/SectionHeading/SectionHeading.tsx
function Hr({ title: e, eyebrow: t, lead: n, actions: r, level: i = 2, id: a, className: o }) {
	let s = `h${i}`;
	return /* @__PURE__ */ z("div", {
		className: Q("nf-section-heading", o),
		"data-has-actions": r ? !0 : void 0,
		children: [
			t && /* @__PURE__ */ R("p", {
				className: "nf-section-heading__eyebrow",
				children: t
			}),
			/* @__PURE__ */ R(s, {
				id: a,
				className: "nf-section-heading__title",
				children: e
			}),
			n && /* @__PURE__ */ R("p", {
				className: "nf-section-heading__lead",
				children: n
			}),
			r && /* @__PURE__ */ R("div", {
				className: "nf-section-heading__actions",
				children: r
			})
		]
	});
}
// src/components/Section/Section.tsx
function Ur({ id: e, number: t, spacing: n = "xl", rule: r = !0, children: i, className: a, ...o }) {
	let s = `${e}-title`;
	return /* @__PURE__ */ z("section", {
		id: e,
		className: Q("nf-section", a),
		"aria-labelledby": s,
		"data-spacing": n,
		children: [
			(t || r) && /* @__PURE__ */ R("div", {
				className: "nf-section__mark",
				"aria-hidden": "true",
				"data-rule": r || void 0,
				children: t && /* @__PURE__ */ R("span", {
					className: "nf-section__number",
					children: t
				})
			}),
			/* @__PURE__ */ R(Hr, {
				...o,
				id: s,
				className: "nf-section__heading"
			}),
			i && /* @__PURE__ */ R("div", {
				className: "nf-section__body",
				children: i
			})
		]
	});
}
// src/components/AnchorNav/useAnchorSpy.ts
var Wr = 120;
function Gr(e, { line: t = .25, before: n = "none", lastAtEnd: r = !0 } = {}) {
	let [i, a] = I(), o = e.join("\n");
	return M(() => {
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
			clearTimeout(c), c = window.setTimeout(i, Wr);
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
var Kr = 1500, qr = (e) => e.matches("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ? e : e.querySelector("h1, h2, h3, h4, h5, h6, [data-nf-landing-target]") ?? e;
function Jr({ items: e, label: t = "このページの目次", title: n, orientation: r = "auto", sticky: i = !0, line: a, onCurrentChange: o, className: s }) {
	let c = F(null), l = F(null), u = Gr(e.map((e) => e.id), { line: a }), [d, f] = I(), p = d ?? u, m = F(o);
	m.current = o, M(() => m.current?.(p), [p]), M(() => {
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
	}, [e]), M(() => {
		let e = l.current;
		if (!e || !p || e.scrollWidth <= e.clientWidth) return;
		let t = e.querySelector("[aria-current]");
		if (!t) return;
		let n = t.offsetLeft - e.offsetLeft, r = n + t.offsetWidth;
		n >= e.scrollLeft && r <= e.scrollLeft + e.clientWidth || e.scrollTo({
			left: n - (e.clientWidth - t.offsetWidth) / 2,
			behavior: on() ? "smooth" : "auto"
		});
	}, [p]);
	let h = (e, t) => {
		if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
		let n = document.getElementById(t), r = c.current, i = l.current;
		if (!n || !r || !i) return;
		e.preventDefault();
		let a = getComputedStyle(r), o = getComputedStyle(i).display === "flex", s = a.position === "sticky" ? (parseFloat(a.top) || 0) + (o ? r.offsetHeight : 0) : 0, u = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, d = parseFloat(getComputedStyle(n).scrollMarginTop) || 0, p = n.getBoundingClientRect().top + window.scrollY - Math.max(s, u) - d, m = on();
		window.scrollTo({
			top: p,
			behavior: m ? "smooth" : "auto"
		}), history.replaceState(history.state, "", `#${encodeURIComponent(t)}`);
		let h = qr(n);
		if (h.hasAttribute("tabindex") || h.setAttribute("tabindex", "-1"), h.focus({ preventScroll: !0 }), gn(h), m) {
			f(t);
			let e = 0, n = () => {
				clearTimeout(e), window.removeEventListener("scrollend", n), f(void 0);
			};
			window.addEventListener("scrollend", n, { once: !0 }), e = window.setTimeout(n, Kr);
		}
	};
	return /* @__PURE__ */ z("nav", {
		ref: c,
		className: Q("nf-anchor-nav", s),
		"aria-label": t,
		"data-orientation": r,
		"data-sticky": i || void 0,
		children: [n && /* @__PURE__ */ R("p", {
			className: "nf-anchor-nav__title",
			children: n
		}), /* @__PURE__ */ R("ul", {
			ref: l,
			className: "nf-anchor-nav__list",
			children: e.map((e) => /* @__PURE__ */ R("li", {
				className: "nf-anchor-nav__item",
				"data-level": e.level ?? 2,
				children: /* @__PURE__ */ R("a", {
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
var Yr = typeof document > "u" ? M : P;
function Xr(e) {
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
function Zr() {
	let e = F(null);
	return Yr(() => {
		let t = e.current;
		if (t) {
			if (typeof IntersectionObserver < "u") return Xr(t);
			[t, ...t.querySelectorAll(".nf-reveal")].forEach((e) => e.dataset.shown = "");
		}
	}, []), e;
}
function Qr({ as: e, className: t, ...n }) {
	let r = Zr();
	return /* @__PURE__ */ R(e ?? "div", {
		ref: r,
		className: Q("nf-reveal", t),
		...n
	});
}
// src/components/ToggleButton/ToggleButton.tsx
function $r({ size: e, className: t, ...n }) {
	let r = c("Button", e, "m");
	return /* @__PURE__ */ R(he, {
		...n,
		className: Q("nf-button nf-toggle-button", t),
		"data-variant": "secondary",
		"data-size": r
	});
}
function ei({ className: e, ...t }) {
	return /* @__PURE__ */ R(J, {
		...t,
		className: Q("nf-toggle-button-group", e)
	});
}
// src/components/Card/Card.tsx
function ti({ variant: e, title: t, href: n, linkRender: r, media: i, meta: a, children: o, headingLevel: s = 3, className: l }) {
	let u = c("Card", e, "standard"), d = `h${s}`, f = !!(n || r), p = f ? r ? A(r, {
		className: "nf-card__link",
		children: t
	}) : /* @__PURE__ */ R("a", {
		className: "nf-card__link",
		href: n,
		children: t
	}) : t;
	return /* @__PURE__ */ z("article", {
		className: Q("nf-card", l),
		"data-variant": u,
		"data-linked": f || void 0,
		children: [/* @__PURE__ */ z("div", {
			className: "nf-card__body",
			children: [
				/* @__PURE__ */ R(d, {
					className: "nf-card__title",
					children: p
				}),
				a && /* @__PURE__ */ R("p", {
					className: "nf-card__meta",
					children: a
				}),
				o && /* @__PURE__ */ R("div", {
					className: "nf-card__text",
					children: o
				})
			]
		}), i && /* @__PURE__ */ R("div", {
			className: "nf-card__media",
			children: i
		})]
	});
}
// src/components/Carousel/Carousel.tsx
function ni({ variant: e, label: t, children: n, index: r, defaultIndex: i = 0, onIndexChange: a, prevLabel: o = "前のスライド", nextLabel: s = "次のスライド", className: l }) {
	let u = c("Carousel", e, "standard"), d = O.toArray(n), f = d.length, [p, m] = I(i), h = Math.min(Math.max(r ?? p, 0), Math.max(f - 1, 0)), g = N(), _ = F(null), [v, y] = I(h);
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
	return /* @__PURE__ */ z("section", {
		className: Q("nf-carousel", l),
		"data-variant": u,
		"aria-roledescription": "carousel",
		"aria-label": t,
		children: [f > 1 && /* @__PURE__ */ z("div", {
			className: "nf-carousel__controls",
			children: [
				/* @__PURE__ */ R(ae, {
					className: "nf-carousel__button",
					"aria-label": o,
					"aria-controls": g,
					onClick: () => b(h - 1),
					children: /* @__PURE__ */ R(bt, { size: 20 })
				}),
				/* @__PURE__ */ z("p", {
					className: "nf-carousel__position",
					"aria-live": "polite",
					"aria-atomic": "true",
					children: [
						v + 1,
						" / ",
						f
					]
				}),
				/* @__PURE__ */ R(ae, {
					className: "nf-carousel__button",
					"aria-label": s,
					"aria-controls": g,
					onClick: () => b(h + 1),
					children: /* @__PURE__ */ R(xt, { size: 20 })
				})
			]
		}), /* @__PURE__ */ R("div", {
			className: "nf-carousel__viewport",
			children: /* @__PURE__ */ R("div", {
				ref: _,
				id: g,
				className: "nf-carousel__track",
				style: { "--nf-carousel-index": h },
				children: d.map((e, t) => /* @__PURE__ */ R("div", {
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
var ri = [], ii = "--nf-app-header-height";
function ai({ title: e, subtitle: t, headingLevel: n = 1, nav: r, navLabel: i = "メイン", tools: a, sticky: o, material: s, className: c }) {
	let l = `h${n}`, u = F(null);
	return M(() => {
		let e = u.current;
		if (!o || !e) return;
		let t = document.documentElement, n = {
			el: e,
			write: () => t.style.setProperty(ii, `${e.offsetHeight}px`)
		};
		ri.push(n);
		let r = () => ri[0] === n && n.write();
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => {
			i.disconnect();
			let e = ri[0] === n;
			ri.splice(ri.indexOf(n), 1), e && (ri.length ? ri[0].write() : t.style.removeProperty(ii));
		};
	}, [o]), /* @__PURE__ */ R("header", {
		ref: u,
		className: Q("nf-app-header", c),
		"data-sticky": o || void 0,
		"data-material": o && s || void 0,
		children: /* @__PURE__ */ z("div", {
			className: "nf-app-header__inner",
			children: [
				/* @__PURE__ */ z("div", {
					className: "nf-app-header__titles",
					children: [/* @__PURE__ */ R(l, {
						className: "nf-app-header__title",
						children: e
					}), t && /* @__PURE__ */ R("p", {
						className: "nf-app-header__subtitle",
						children: t
					})]
				}),
				r && /* @__PURE__ */ R("nav", {
					className: "nf-app-header__nav",
					"aria-label": i,
					children: r
				}),
				a && /* @__PURE__ */ R("div", {
					className: "nf-app-header__tools",
					children: a
				})
			]
		})
	});
}
function oi({ href: e, render: t, current: n, children: r }) {
	let i = {
		className: "nf-app-header__link",
		"aria-current": n === !0 ? "page" : n || void 0,
		children: r
	};
	return t ? A(t, i) : /* @__PURE__ */ R("a", {
		href: e,
		...i
	});
}
// src/components/_shared/storage.ts
var si = /* @__PURE__ */ new Map(), ci = /* @__PURE__ */ new Set(), li = {
	get(e) {
		try {
			return localStorage.getItem(e);
		} catch {
			return si.get(e) ?? null;
		}
	},
	set(e, t) {
		try {
			t === null ? localStorage.removeItem(e) : localStorage.setItem(e, t);
		} catch {
			si.set(e, t);
		}
		ci.forEach((e) => e());
	},
	subscribe(e) {
		return ci.add(e), window.addEventListener("storage", e), () => {
			ci.delete(e), window.removeEventListener("storage", e);
		};
	}
}, ui = (e) => e === "light" || e === "dark", di = () => {
	let e = document.documentElement.getAttribute("data-mode");
	return ui(e) ? e : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
function fi({ storageKey: e = "nf-mode", legacyStorageKey: t, darkLabel: n = "ダーク", lightLabel: r = "ライト", onModeChange: i, variant: a = "secondary", className: o, ...s }) {
	M(() => {
		if (!t || t === e) return;
		let n = li.get(t);
		ui(n) && !ui(li.get(e)) && li.set(e, n), n !== null && li.set(t, null);
	}, [e, t]);
	let c = () => {
		let t = di() === "dark" ? "light" : "dark";
		document.documentElement.setAttribute("data-mode", t), li.set(e, t), i?.(t);
	};
	return /* @__PURE__ */ z(xn, {
		...s,
		variant: a,
		className: Q("nf-mode-toggle", o),
		onClick: c,
		children: [/* @__PURE__ */ z("span", {
			className: "nf-mode-toggle__to-dark",
			children: [/* @__PURE__ */ R(Wt, {}), /* @__PURE__ */ R("span", {
				className: "nf-tool-label",
				children: n
			})]
		}), /* @__PURE__ */ z("span", {
			className: "nf-mode-toggle__to-light",
			children: [/* @__PURE__ */ R(Ut, {}), /* @__PURE__ */ R("span", {
				className: "nf-tool-label",
				children: r
			})]
		})]
	});
}
// src/components/MotionPreference/MotionPreference.tsx
var pi = "nf-motion", mi = te(pi);
function hi({ storageKey: t = pi, children: n }) {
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
	}, [t]), /* @__PURE__ */ R(mi.Provider, {
		value: t,
		children: n
	});
}
function gi() {
	return ie(i, a, () => !1);
}
function _i(t) {
	let n = j(mi), r = t ?? n;
	return {
		paused: gi(),
		setPaused: (t) => e(t, r),
		toggle: () => e(!a(), r)
	};
}
function vi({ storageKey: t, pauseLabel: n = "動きを止める", playLabel: r = "動かす", onPausedChange: i, variant: o = "secondary", className: s, ...c }) {
	let l = j(mi), u = t ?? l, d = () => {
		let t = !a();
		e(t, u), i?.(t);
	};
	return /* @__PURE__ */ z(xn, {
		...c,
		variant: o,
		className: Q("nf-motion-toggle", s),
		onClick: d,
		children: [/* @__PURE__ */ R("span", {
			className: "nf-motion-toggle__pause",
			children: n
		}), /* @__PURE__ */ R("span", {
			className: "nf-motion-toggle__play",
			children: r
		})]
	});
}
// src/components/EmptyState/EmptyState.tsx
function yi({ size: e = "inline", tone: t = "neutral", children: n, description: r, action: i, onRetry: a, retryLabel: o = "再読み込み", live: s = "off", className: c }) {
	let l = t === "error", u = a ? /* @__PURE__ */ z(xn, {
		variant: "secondary",
		size: "s",
		onClick: a,
		children: [/* @__PURE__ */ R(rn, { size: 16 }), o]
	}) : i, d = u && (e === "block" || l);
	return /* @__PURE__ */ z("div", {
		className: Q("nf-empty-state", c),
		"data-size": e,
		"data-tone": l ? "error" : void 0,
		role: Bn(s),
		children: [
			/* @__PURE__ */ z("p", {
				className: "nf-empty-state__message",
				children: [l && /* @__PURE__ */ R(zn, {
					tone: "error",
					className: "nf-empty-state__icon"
				}), n]
			}),
			e === "block" && r && /* @__PURE__ */ R("p", {
				className: "nf-empty-state__description",
				children: r
			}),
			d && /* @__PURE__ */ R("div", {
				className: "nf-empty-state__action",
				children: u
			})
		]
	});
}
// src/components/Panel/Panel.tsx
var bi = (e) => O.toArray(e).length === 0;
function xi({ title: e, headingLevel: t = 2, meta: n, actions: r, emphasis: i = "default", empty: a, emptyLayout: o = "inline", footer: s, children: c, id: l, className: u }) {
	let d = N(), f = `h${t}`, p = a !== void 0 && bi(c), m = p && o === "inline", h = typeof a != "string" && typeof a != "number";
	return /* @__PURE__ */ z("section", {
		id: l,
		className: Q("nf-panel", u),
		"aria-labelledby": d,
		"data-emphasis": i,
		"data-empty": p ? o : void 0,
		children: [
			/* @__PURE__ */ z("div", {
				className: "nf-panel__header",
				children: [
					/* @__PURE__ */ R(f, {
						id: d,
						className: "nf-panel__title",
						children: e
					}),
					n && /* @__PURE__ */ R("span", {
						className: "nf-panel__meta",
						children: n
					}),
					m && R(h ? "div" : yi, {
						className: "nf-panel__empty",
						children: a
					}),
					r && /* @__PURE__ */ R("div", {
						className: "nf-panel__actions",
						children: r
					})
				]
			}),
			!m && /* @__PURE__ */ R("div", {
				className: "nf-panel__body",
				children: p ? h ? a : /* @__PURE__ */ R(yi, {
					size: "block",
					children: a
				}) : c
			}),
			s && /* @__PURE__ */ R("div", {
				className: "nf-panel__footer",
				children: s
			})
		]
	});
}
// src/components/DashboardGrid/DashboardGrid.tsx
var Si = () => () => {}, Ci = (e) => {
	if (!e) return null;
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? [...new Set(t.filter((e) => typeof e == "string"))] : null;
	} catch {
		return null;
	}
}, wi = (e, t) => {
	if (!t) return e;
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.map((e) => n.get(e)).filter((e) => !!e), ...e.filter((e) => !t.includes(e.id))];
}, Ti = 4;
function Ei({ items: e, storageKey: t, reorderable: n = !0, editing: r, dense: i = !0, fillColumns: a = !1, handleLabel: o = (e) => `「${e}」を移動（矢印キー）`, resetLabel: s = "並び順を元に戻す", editingHint: c = "ドラッグ、矢印キー、または「前へ」「後ろへ」で移動", prevLabel: l = (e) => `「${e}」を前へ`, nextLabel: u = (e) => `「${e}」を後ろへ`, onOrderChange: d, className: f }) {
	let p = r ?? !1, m = n && (r === void 0 || p), [h, g] = I(null), _ = ie(t ? li.subscribe : Si, () => t ? li.get(t) : h, () => null), v = re(() => wi(e, Ci(_)), [e, _]), y = v.map((e) => e.id), b = y.some((t, n) => t !== e[n]?.id), x = (e) => t ? li.set(t, e) : g(e), [S, C] = I(""), w = F(/* @__PURE__ */ new Map()), [T, E] = I(null);
	M(() => {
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
	}, [O, k] = I({}), [A, te] = I({}), j = F(/* @__PURE__ */ new Map()), N = F(null), P = i && y.length > 0 && y.every((e) => O[e] !== void 0), L = P && a, ae = ne((e) => (t) => {
		t ? j.current.set(e, t) : j.current.delete(e);
	}, []);
	M(() => {
		if (!i || !N.current) return;
		let e = N.current, t = (e, t) => Object.keys(e).length === Object.keys(t).length && Object.keys(e).every((n) => e[n] === t[n]), n = () => {
			let n = parseFloat(getComputedStyle(e).columnGap) || 0;
			e.dataset.measuring = "";
			let r = {};
			for (let [e, t] of j.current) r[e] = Math.ceil((t.getBoundingClientRect().height + n) / Ti);
			let i = {};
			if (a && j.current.size) {
				let e = [];
				for (let [t, n] of j.current) {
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
						bottom: e.top + r[t.id] * Ti
					});
				}
				for (let t of e) t.item.style.gridRowEnd = t.prev;
				let t = Math.max(...e.map((e) => e.bottom));
				for (let n of e) {
					let r = e.filter((e) => e !== n && e.top >= n.bottom - 1 && e.left < n.right - 1 && e.right > n.left + 1), a = r.length ? Math.min(...r.map((e) => e.top)) : t, o = Math.max(0, Math.round((a - n.bottom) / Ti));
					i[n.id] = o;
				}
			}
			delete e.dataset.measuring, k((e) => t(e, r) ? e : r), te((e) => t(e, i) ? e : i);
		};
		n();
		let r = new ResizeObserver(n);
		r.observe(e);
		for (let e of j.current.values()) r.observe(e);
		let o = a ? new MutationObserver(n) : null;
		for (let e of j.current.values()) o?.observe(e, {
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
		v
	]);
	let [oe, se] = I(!1);
	M(() => {
		let e = N.current;
		if (!e) return;
		let t = () => se(getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length === 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []);
	let [B, ce] = I(null), [V, le] = I(null), [H, ue] = I(null), de = () => {
		ce(null), le(null), ue(null);
	};
	return /* @__PURE__ */ z("div", {
		className: Q("nf-dashboard-grid", f),
		"data-editing": n && p || void 0,
		children: [
			n && (p || b) && /* @__PURE__ */ z("div", {
				className: "nf-dashboard-grid__toolbar",
				children: [p && /* @__PURE__ */ R("p", {
					className: "nf-dashboard-grid__hint",
					children: c
				}), b && /* @__PURE__ */ R(xn, {
					size: "s",
					variant: "secondary",
					onClick: () => {
						x(null), d?.(e.map((e) => e.id)), C("並び順を元に戻しました"), n && e[0] && E(e[0].id);
					},
					children: s
				})]
			}),
			/* @__PURE__ */ R("div", {
				ref: N,
				className: "nf-dashboard-grid__items",
				"data-packed": P || void 0,
				"data-fill-columns": L || void 0,
				style: P ? { gridAutoRows: `${Ti}px` } : void 0,
				children: v.map((e, t) => /* @__PURE__ */ R("div", {
					className: "nf-dashboard-grid__item",
					"data-span": e.span,
					"data-dragging": V === e.id || void 0,
					"data-over": H === e.id || void 0,
					"data-fill": L && A[e.id] !== void 0 || void 0,
					style: {
						"--nf-dashboard-span": e.span,
						gridRowEnd: P ? `span ${O[e.id] + (L ? A[e.id] ?? 0 : 0)}` : void 0
					},
					draggable: n && B === e.id,
					onDragStart: (t) => {
						t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", e.id), le(e.id);
					},
					onDragOver: (t) => {
						V && V !== e.id && (t.preventDefault(), t.dataTransfer.dropEffect = "move", H !== e.id && ue(e.id));
					},
					onDrop: (e) => {
						e.preventDefault(), V && D(y.indexOf(V), t), de();
					},
					onDragEnd: de,
					children: /* @__PURE__ */ z("div", {
						ref: ae(e.id),
						className: "nf-dashboard-grid__content",
						children: [m && /* @__PURE__ */ z("div", {
							className: "nf-dashboard-grid__bar",
							children: [
								p && /* @__PURE__ */ R(xn, {
									ref: ee(`${e.id}:prev`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": l(e.label),
									disabled: t === 0,
									focusableWhenDisabled: !0,
									onClick: () => D(t, t - 1, "prev"),
									children: R(oe ? yt : bt, {})
								}),
								/* @__PURE__ */ R("button", {
									type: "button",
									ref: ee(e.id),
									className: "nf-dashboard-grid__handle",
									"aria-label": o(e.label),
									title: "ドラッグ・矢印キーで並び替え",
									onPointerDown: () => ce(e.id),
									onPointerUp: () => ce(null),
									onBlur: () => E((t) => t === e.id ? null : t),
									onKeyDown: (e) => {
										let n = !!N.current && getComputedStyle(N.current).gridTemplateColumns.trim().split(/\s+/).length === 1, r = e.key === "ArrowLeft" || n && e.key === "ArrowUp", i = e.key === "ArrowRight" || n && e.key === "ArrowDown";
										r ? (e.preventDefault(), D(t, t - 1)) : i ? (e.preventDefault(), D(t, t + 1)) : e.key === "Home" ? (e.preventDefault(), D(t, 0)) : e.key === "End" && (e.preventDefault(), D(t, y.length - 1));
									},
									children: /* @__PURE__ */ R(Et, {})
								}),
								p && /* @__PURE__ */ R(xn, {
									ref: ee(`${e.id}:next`),
									size: "s",
									variant: "secondary",
									className: "nf-dashboard-grid__step",
									"aria-label": u(e.label),
									disabled: t === v.length - 1,
									focusableWhenDisabled: !0,
									onClick: () => D(t, t + 1, "next"),
									children: R(oe ? vt : xt, {})
								})
							]
						}), e.node]
					})
				}, e.id))
			}),
			/* @__PURE__ */ R("p", {
				className: "nf-visually-hidden",
				role: "status",
				children: S
			})
		]
	});
}
// src/components/Pager/Pager.tsx
function Di({ labels: e, index: t, onIndexChange: n, order: r = "timeline", unit: i = "ページ", resetTo: a = 0, resetLabel: o, children: s, className: c }) {
	let l = N(), u = F(null);
	if (e.length < 2) return s ? /* @__PURE__ */ R("div", {
		className: Q("nf-pager", c),
		children: /* @__PURE__ */ R("span", {
			className: "nf-pager__extra",
			children: s
		})
	}) : null;
	let d = e.length - 1, f = r === "timeline", p = f ? t + 1 : t - 1, m = f ? t - 1 : t + 1, h = (e) => e >= 0 && e <= d, g = f && !!o, _ = t === a;
	return /* @__PURE__ */ z("div", {
		className: Q("nf-pager", c),
		role: "group",
		"aria-label": `${i}の切り替え`,
		"data-order": r,
		children: [
			/* @__PURE__ */ R("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `前の${i}`,
				"aria-disabled": !h(p) || void 0,
				onClick: () => h(p) && n(p),
				children: /* @__PURE__ */ R(bt, {})
			}),
			/* @__PURE__ */ z("span", {
				className: "nf-pager__select",
				children: [/* @__PURE__ */ R("select", {
					ref: u,
					id: l,
					"aria-label": `${i}を選ぶ`,
					value: t,
					onChange: (e) => n(Number(e.target.value)),
					children: e.map((e, t) => /* @__PURE__ */ R("option", {
						value: t,
						children: e
					}, t))
				}), /* @__PURE__ */ R(vt, {})]
			}),
			/* @__PURE__ */ R("button", {
				type: "button",
				className: "nf-pager__step",
				"aria-label": `次の${i}`,
				"aria-disabled": !h(m) || void 0,
				onClick: () => h(m) && n(m),
				children: /* @__PURE__ */ R(xt, {})
			}),
			g && /* @__PURE__ */ R("button", {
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
			s && /* @__PURE__ */ R("span", {
				className: "nf-pager__extra",
				children: s
			})
		]
	});
}
// src/components/Badge/Badge.tsx
function Oi({ tone: e = "neutral", variant: t = "soft", children: n, className: r }) {
	return /* @__PURE__ */ R("span", {
		className: Q("nf-badge", r),
		"data-tone": e,
		"data-variant": t,
		children: n
	});
}
function ki({ label: e, children: t, className: n }) {
	return /* @__PURE__ */ z("span", {
		className: Q("nf-tag", n),
		children: [e && /* @__PURE__ */ R("span", {
			className: "nf-tag__label",
			children: e
		}), /* @__PURE__ */ R("span", {
			className: "nf-tag__value",
			children: t
		})]
	});
}
// src/components/Table/Table.tsx
function Ai({ caption: e, hideCaption: t, stickyHeader: n, maxHeight: r, zebra: i, fullWidth: a = !0, children: o, className: s }) {
	let c = F(null), [l, u] = I(!1);
	return M(() => {
		let e = c.current;
		if (!e) return;
		let t = () => u(e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []), /* @__PURE__ */ R("div", {
		ref: c,
		className: Q("nf-table", s),
		style: r ? { maxHeight: r } : void 0,
		"data-sticky": n || void 0,
		"data-zebra": i || void 0,
		tabIndex: l ? 0 : void 0,
		role: l ? "region" : void 0,
		"aria-label": l && typeof e == "string" ? e : void 0,
		children: /* @__PURE__ */ z("table", {
			className: "nf-table__table",
			"data-full": a || void 0,
			children: [/* @__PURE__ */ R("caption", {
				className: t ? "nf-visually-hidden" : "nf-table__caption",
				children: e
			}), o]
		})
	});
}
// src/components/_shared/useRovingGrid.ts
function ji(e, t, n, r, i) {
	let [a, o] = I(null), s = F(/* @__PURE__ */ new Map()), c = a !== null && a < e && t(a) ? a : n, l = (n, r) => {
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
var Mi = {
	full: "できた",
	part: "一部",
	zero: "できなかった",
	none: "記録なし",
	future: "これからの日"
}, Ni = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
];
function Pi({ year: e, month: t, values: n, caption: r, hideCaption: i, weekStart: a = 0, today: o, levelLabels: s, legend: c = !0, onPickDay: l, selectedDay: u, onFocusDay: d, dayLabel: f, className: p }) {
	let m = {
		...Mi,
		...s
	}, h = (e, n) => f ? f(e, n) : `${t}月${e}日${e === o ? "（今日）" : ""} ${m[n]}`, g = new Date(e, t - 1, 1).getDay(), _ = new Date(e, t, 0).getDate(), v = (g - a + 7) % 7, y = [...Array(v).fill(null), ...Array.from({ length: _ }, (e, t) => t + 1)];
	for (; y.length % 7;) y.push(null);
	let b = Array.from({ length: y.length / 7 }, (e, t) => y.slice(t * 7, t * 7 + 7)), x = Array.from({ length: 7 }, (e, t) => Ni[(t + a) % 7]), S = (e) => !!l && y[e] !== null && y[e] !== void 0 && n[y[e]] !== void 0, C = (e) => e === void 0 ? -1 : v + e - 1, w = [C(u), C(o)].find((e) => e >= 0 && S(e)) ?? y.findIndex((e, t) => S(t)), T = ji(y.length, S, w < 0 ? null : w, (e, t, n) => {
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
	return /* @__PURE__ */ z("div", {
		className: Q("nf-date-grid", p),
		children: [/* @__PURE__ */ z("table", {
			className: "nf-date-grid__table",
			role: E ? "grid" : void 0,
			children: [
				/* @__PURE__ */ R("caption", {
					className: i ? "nf-visually-hidden" : "nf-date-grid__caption",
					children: r
				}),
				/* @__PURE__ */ R("thead", { children: /* @__PURE__ */ R("tr", { children: x.map((e) => /* @__PURE__ */ R("th", {
					scope: "col",
					abbr: `${e}曜日`,
					children: e
				}, e)) }) }),
				/* @__PURE__ */ R("tbody", { children: b.map((e, t) => /* @__PURE__ */ R("tr", { children: e.map((e, r) => {
					let i = t * 7 + r;
					if (e === null) return /* @__PURE__ */ R("td", {}, i);
					let a = n[e] ?? (o !== void 0 && e > o ? "future" : "none");
					if (l && a !== "none" && a !== "future") {
						let t = h(e, a);
						return /* @__PURE__ */ R("td", {
							"aria-current": e === o ? "date" : void 0,
							"aria-selected": e === u,
							children: /* @__PURE__ */ R("button", {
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
					return /* @__PURE__ */ z("td", {
						"aria-current": e === o ? "date" : void 0,
						children: [/* @__PURE__ */ R("span", {
							className: "nf-date-grid__mark",
							"data-level": a,
							"data-today": e === o || void 0,
							children: e
						}), /* @__PURE__ */ R("span", {
							className: "nf-visually-hidden",
							children: e === o ? `今日・${m[a]}` : m[a]
						})]
					}, i);
				}) }, t)) })
			]
		}), c && /* @__PURE__ */ R("ul", {
			className: "nf-date-grid__legend",
			"aria-label": "凡例",
			children: [
				"full",
				"part",
				"zero",
				"none",
				"future"
			].filter((e) => e !== "future" || o !== void 0 && o < _).map((e) => /* @__PURE__ */ R("li", { children: e === "future" ? `数字だけ＝${m[e]}` : /* @__PURE__ */ z(L, { children: [/* @__PURE__ */ R("span", {
				className: "nf-date-grid__swatch",
				"data-level": e,
				"aria-hidden": "true"
			}), m[e]] }) }, e))
		})]
	});
}
// src/components/Calendar/Calendar.tsx
var Fi = {
	previousMonth: "前の月",
	nextMonth: "次の月",
	today: "今日",
	todayMark: "今日",
	unavailable: "選べない日",
	events: (e, t) => `予定${e}件：${t.join("、")}`,
	rangeStart: "開始日",
	rangeEnd: "終了日",
	pickEnd: "終了日を選ぶ（Esc で取り消し）"
}, Ii = (e) => String(e).padStart(2, "0"), Li = (e) => `${e.getFullYear()}-${Ii(e.getMonth() + 1)}-${Ii(e.getDate())}`, Ri = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), zi = (e, t) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + t), Bi = (e, t) => new Date(e, t + 1, 0).getDate(), Vi = (e, t) => {
	let n = e.getFullYear(), r = e.getMonth() + t;
	return new Date(n, r, Math.min(e.getDate(), Bi(n, r)));
}, Hi = (e) => new Date(e.getFullYear(), e.getMonth(), 1), Ui = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth(), $ = (e, t) => Ri(e).getTime() - Ri(t).getTime(), Wi = (e, t, n) => t && $(e, t) < 0 ? Ri(t) : n && $(e, n) > 0 ? Ri(n) : e, Gi = (e, t) => t ? e === "single" ? t instanceof Date ? {
	start: Ri(t),
	end: Ri(t)
} : null : t instanceof Date ? null : {
	start: Ri(t.start),
	end: Ri(t.end)
} : null;
function Ki(e) {
	let { month: t, defaultMonth: n, onMonthChange: r, today: i, min: a, max: o, disabledDates: s, weekStart: c = 0, locale: l = "ja", events: u, eventDisplay: d = "dots", todayButton: f = !0, header: p = !0, labels: m, dayLabel: h, onFocusDate: g, "aria-label": _, className: v } = e, y = e.mode ?? "single", b = {
		...Fi,
		...m
	}, x = N(), [S] = I(() => /* @__PURE__ */ new Date()), C = Ri(i ?? S), w = e.value !== void 0, [T, E] = I(() => Gi(y, e.defaultValue)), ee = w ? Gi(y, e.value) : T, [D, O] = I(() => Hi(Wi(n ?? ee?.start ?? C, a, o))), k = t ? Hi(t) : D, A = (e) => {
		let n = Hi(e);
		Ui(n, k) || (t || O(n), r?.(n), ne(!0));
	}, [te, ne] = I(!1), [j, P] = I(null), [ie, L] = I(null), [ae, oe] = I(null), se = F(!1), B = F(/* @__PURE__ */ new Map()), ce = re(() => Array.isArray(s) ? new Set(s.map(Li)) : null, [s]), V = (e) => !!a && $(e, a) < 0 || !!o && $(e, o) > 0, le = (e) => V(e) || (ce ? ce.has(Li(e)) : typeof s == "function" && s(e)), H = k.getFullYear(), ue = k.getMonth(), de = Bi(H, ue), U = (k.getDay() - c + 7) % 7, W = Array.from({ length: 42 }, (e, t) => t >= U && t < U + de ? new Date(H, ue, t - U + 1) : null), fe = (e) => !!e && Ui(e, k) && !V(e), G = W.find((e) => e && !V(e)) ?? null, K = [
		ae,
		j,
		ee?.start,
		C
	].find(fe) ?? G;
	M(() => {
		se.current && K && (se.current = !1, B.current.get(Li(K))?.focus());
	});
	let pe = (e) => {
		let t = Wi(e, a, o);
		Ui(t, k) || A(t), oe(t), j && L(t), se.current = !0;
	}, q = (t) => {
		if (le(t)) return;
		if (y === "single") {
			w || E({
				start: t,
				end: t
			}), e.onValueChange?.(t);
			return;
		}
		if (!j) {
			P(t), L(t);
			return;
		}
		let n = $(j, t) <= 0 ? {
			start: j,
			end: t
		} : {
			start: t,
			end: j
		};
		P(null), L(null), w || E(n), e.onValueChange?.(n);
	}, me = (e, t) => {
		let n = zi(t, -((t.getDay() - c + 7) % 7)), r = null;
		switch (e.key) {
			case "ArrowLeft":
				r = zi(t, -1);
				break;
			case "ArrowRight":
				r = zi(t, 1);
				break;
			case "ArrowUp":
				r = zi(t, -7);
				break;
			case "ArrowDown":
				r = zi(t, 7);
				break;
			case "PageUp":
				r = Vi(t, e.shiftKey ? -12 : -1);
				break;
			case "PageDown":
				r = Vi(t, e.shiftKey ? 12 : 1);
				break;
			case "Home":
				r = n;
				break;
			case "End":
				r = zi(n, 6);
				break;
			case "Escape":
				if (!j) return;
				P(null), L(null), e.preventDefault(), e.stopPropagation();
				return;
			default: return;
		}
		e.preventDefault(), pe(r);
	}, he = j ? $(j, ie ?? j) <= 0 ? {
		start: j,
		end: ie ?? j
	} : {
		start: ie,
		end: j
	} : null, J = he ?? ee, Y = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long"
	}).format(k), ge = new Intl.DateTimeFormat(l, {
		year: "numeric",
		month: "long",
		day: "numeric",
		weekday: "long"
	}), X = new Intl.NumberFormat(l), _e = Array.from({ length: 7 }, (e, t) => new Date(2026, 10, 1 + (t + c) % 7)), ve = new Intl.DateTimeFormat(l, { weekday: "narrow" }), ye = new Intl.DateTimeFormat(l, { weekday: "long" }), be = Vi(k, -1), xe = Vi(k, 1), Se = !!a && $(new Date(H, ue, 0), a) < 0, Z = !!o && $(new Date(H, ue + 1, 1), o) > 0, Ce = V(C);
	return /* @__PURE__ */ z("div", {
		className: Q("nf-calendar", v),
		role: "group",
		"aria-label": _,
		"data-mode": y,
		"data-event-display": d,
		children: [
			!p && /* @__PURE__ */ R("div", {
				className: "nf-visually-hidden",
				id: x,
				children: Y
			}),
			p && /* @__PURE__ */ z("div", {
				className: "nf-calendar__header",
				children: [/* @__PURE__ */ R("div", {
					className: "nf-calendar__title",
					id: x,
					"aria-live": "polite",
					children: Y
				}), /* @__PURE__ */ z("div", {
					className: "nf-calendar__nav",
					children: [
						/* @__PURE__ */ R("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": b.previousMonth,
							"aria-disabled": Se || void 0,
							onClick: () => !Se && A(be),
							children: /* @__PURE__ */ R(bt, {})
						}),
						f && /* @__PURE__ */ R("button", {
							type: "button",
							className: "nf-calendar__today",
							"aria-disabled": Ce || void 0,
							onClick: () => {
								Ce || (A(C), oe(C));
							},
							children: b.today
						}),
						/* @__PURE__ */ R("button", {
							type: "button",
							className: "nf-calendar__step",
							"aria-label": b.nextMonth,
							"aria-disabled": Z || void 0,
							onClick: () => !Z && A(xe),
							children: /* @__PURE__ */ R(xt, {})
						})
					]
				})]
			}),
			/* @__PURE__ */ z("table", {
				className: "nf-calendar__grid",
				role: "grid",
				"aria-labelledby": x,
				"aria-multiselectable": y === "range" || void 0,
				children: [/* @__PURE__ */ R("thead", { children: /* @__PURE__ */ R("tr", { children: _e.map((e) => /* @__PURE__ */ R("th", {
					scope: "col",
					abbr: ye.format(e),
					children: ve.format(e)
				}, e.getDay())) }) }), /* @__PURE__ */ R("tbody", {
					"data-animate": te || void 0,
					children: Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ R("tr", { children: W.slice(t * 7, t * 7 + 7).map((e, t) => {
						if (!e) return /* @__PURE__ */ R("td", {}, t);
						let n = Li(e), r = $(e, C) === 0, i = le(e), a = u?.[n] ?? [], o = !!J && $(e, J.start) >= 0 && $(e, J.end) <= 0, s = !!J && $(e, J.start) === 0, c = !!J && $(e, J.end) === 0, l = !he && o, f = y === "range" && J && $(J.start, J.end) !== 0 && o ? s ? "start" : c ? "end" : "middle" : void 0, p = !!j && $(e, j) === 0, m = {
							today: r,
							selected: l,
							unavailable: i,
							events: a
						}, _ = [ge.format(e)];
						r && _.push(b.todayMark), y === "range" && l && s && _.push(b.rangeStart), y === "range" && l && c && !s && _.push(b.rangeEnd), p && _.push(b.rangeStart), a.length && _.push(b.events(a.length, a.map((e) => e.label))), i && _.push(b.unavailable);
						let v = h ? h(e, m) : _.join("、"), x = !!K && $(e, K) === 0;
						return /* @__PURE__ */ R("td", {
							"aria-selected": l || p,
							"aria-current": r ? "date" : void 0,
							"data-band": f,
							"data-pending": he && f || void 0,
							children: /* @__PURE__ */ R("button", {
								type: "button",
								className: "nf-calendar__day",
								ref: (e) => {
									e ? B.current.set(n, e) : B.current.delete(n);
								},
								tabIndex: x ? 0 : -1,
								"aria-label": v,
								title: a.length ? v : void 0,
								"aria-disabled": i || void 0,
								"data-today": r || void 0,
								"data-selected": l && (y === "single" || s || c) || p || void 0,
								"data-preview": he && !p && ie && $(e, ie) === 0 || void 0,
								"data-out-of-range": V(e) || void 0,
								onClick: () => {
									oe(e), q(e);
								},
								onFocus: () => {
									oe(e), j && L(e), g?.(e);
								},
								onPointerEnter: () => j && !i && L(e),
								onKeyDown: (t) => me(t, e),
								children: /* @__PURE__ */ z("span", {
									className: "nf-calendar__mark",
									children: [
										/* @__PURE__ */ R("span", {
											className: "nf-calendar__number",
											"aria-hidden": "true",
											children: X.format(e.getDate())
										}),
										a.length > 0 && d === "dots" && /* @__PURE__ */ R("span", {
											className: "nf-calendar__dots",
											"aria-hidden": "true",
											children: a.slice(0, 3).map((e, t) => /* @__PURE__ */ R("span", {
												className: "nf-calendar__dot",
												"data-tone": e.tone ?? "primary"
											}, t))
										}),
										a.length > 0 && d === "count" && /* @__PURE__ */ R("span", {
											className: "nf-calendar__count",
											"aria-hidden": "true",
											"data-count": X.format(a.length)
										})
									]
								})
							})
						}, t);
					}) }, t))
				}, Li(k))]
			}),
			y === "range" && /* @__PURE__ */ R("span", {
				className: "nf-visually-hidden",
				"aria-live": "polite",
				children: j ? b.pickEnd : ""
			})
		]
	});
}
// src/components/ActivityGrid/ActivityGrid.tsx
var qi = [
	"日",
	"月",
	"火",
	"水",
	"木",
	"金",
	"土"
], Ji = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, Yi = (e) => {
	if (e instanceof Date) return new Date(e.getFullYear(), e.getMonth(), e.getDate());
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r);
};
function Xi(e, t = 17, n = 0) {
	let r = Yi(e), i = new Date(r);
	i.setDate(i.getDate() - (r.getDay() - n + 7) % 7 - (t - 1) * 7);
	let a = [];
	for (let e = new Date(i); e <= r; e.setDate(e.getDate() + 1)) a.push(new Date(e));
	return {
		first: i,
		last: r,
		days: a
	};
}
var Zi = (e, t, n) => e <= 0 || t <= 0 ? 0 : Math.min(n, Math.max(1, Math.ceil(e / t * n - 1e-9)));
function Qi({ end: e, weeks: t = 17, weekStart: n = 0, values: r, levels: i = 4, max: a, toLevel: o = Zi, caption: s, hideCaption: c, summary: l, today: u, monthLabels: d = !0, weekdayLabels: f = !1, legend: p = !0, legendLabels: m, formatValue: h = (e) => e === null ? m?.none ?? "記録なし" : String(e), onPick: g, selected: _, onFocusDay: v, scrollLabel: y, className: b }) {
	let x = F(null), [S, C] = I(!1);
	M(() => {
		let e = x.current;
		if (!e || typeof ResizeObserver > "u") return;
		let t = () => C(e.scrollWidth > e.clientWidth + 1);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), e.firstElementChild && n.observe(e.firstElementChild), () => n.disconnect();
	}, []);
	let w = Yi(e), T = u === void 0 ? void 0 : Ji(Yi(u)), E = Math.max(1, a ?? Math.max(0, ...Object.values(r))), { first: ee } = Xi(w, t, n), D = Ji(w), O = Array.from({ length: t * 7 }, (e, t) => {
		let n = new Date(ee);
		n.setDate(ee.getDate() + t);
		let a = Ji(n), s = r[a], c = s === void 0 || a > D ? null : s;
		return {
			key: a,
			date: n,
			value: c,
			level: a > D ? "blank" : c === null ? T !== void 0 && a > T ? "future" : "none" : Math.max(0, Math.min(i, Math.round(o(c, E, i))))
		};
	}), k = (e) => `${Math.round(e / Math.max(1, i) * 1e3) / 10}%`, A = (e) => `${e.date.getMonth() + 1}月${e.date.getDate()}日${e.key === T ? "（今日）" : ""} ${e.level === "future" ? "これからの日" : h(e.value, e.date)}`, te = Array.from({ length: t }, (e, t) => {
		let n = O.slice(t * 7, t * 7 + 7).find((e) => e.date.getDate() === 1 && e.level !== "blank");
		return n ? `${n.date.getMonth() + 1}月` : "";
	}), ne = (e) => !!g && O[e] !== void 0 && O[e].value !== null, j = (e) => e === void 0 ? -1 : O.findIndex((t) => t.key === e), N = [j(_), j(T)].find((e) => e >= 0 && ne(e)) ?? -1;
	if (N < 0) {
		for (let e = O.length - 1; e >= 0; e--) if (ne(e)) {
			N = e;
			break;
		}
	}
	let P = ji(O.length, ne, N < 0 ? null : N, (e, n, r) => {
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
	}), re = O.filter((e) => e.value !== null).length, ie = `${O[0].date.getFullYear()}年${O[0].date.getMonth() + 1}月${O[0].date.getDate()}日`, L = `${w.getFullYear()}年${w.getMonth() + 1}月${w.getDate()}日`, ae = l === void 0 ? `${ie}〜${L}。記録のある日 ${re} 日。` : l, oe = !!g;
	return /* @__PURE__ */ z("div", {
		className: Q("nf-activity-grid", b),
		"data-pickable": oe || void 0,
		style: { "--nf-activity-grid-weeks": t },
		children: [/* @__PURE__ */ R("div", {
			ref: x,
			className: "nf-activity-grid__scroll",
			...S && !oe ? {
				tabIndex: 0,
				role: "region",
				"aria-label": y ?? `${typeof s == "string" ? s : `${t}週間の記録`}（横にスクロール）`
			} : {},
			children: /* @__PURE__ */ z("table", {
				className: "nf-activity-grid__table",
				role: oe ? "grid" : void 0,
				children: [
					/* @__PURE__ */ z("caption", {
						className: c ? "nf-visually-hidden" : "nf-activity-grid__caption",
						children: [s, ae !== !1 && /* @__PURE__ */ z("span", {
							className: "nf-visually-hidden",
							children: [" ", ae]
						})]
					}),
					d && /* @__PURE__ */ R("thead", {
						"aria-hidden": "true",
						children: /* @__PURE__ */ z("tr", { children: [/* @__PURE__ */ R("td", {
							className: "nf-activity-grid__corner",
							"data-shown": f || void 0
						}), te.map((e, n) => /* @__PURE__ */ R("td", {
							className: "nf-activity-grid__month",
							"data-end": n >= t - 2 || void 0,
							children: e && /* @__PURE__ */ R("span", { children: e })
						}, n))] })
					}),
					/* @__PURE__ */ R("tbody", { children: Array.from({ length: 7 }, (e, r) => /* @__PURE__ */ z("tr", { children: [/* @__PURE__ */ R("th", {
						scope: "row",
						className: f ? "nf-activity-grid__weekday" : "nf-visually-hidden",
						children: f ? /* @__PURE__ */ R("abbr", {
							title: `${qi[(r + n) % 7]}曜日`,
							children: qi[(r + n) % 7]
						}) : `${qi[(r + n) % 7]}曜日`
					}), Array.from({ length: t }, (e, t) => {
						let n = t * 7 + r, i = O[n];
						if (i.level === "blank") return /* @__PURE__ */ R("td", {}, i.key);
						let a = typeof i.level == "number" ? { "--nf-activity-grid-mix": k(i.level) } : void 0, o = A(i), s = i.key === T ? "date" : void 0;
						return ne(n) ? /* @__PURE__ */ R("td", {
							"aria-current": s,
							"aria-selected": i.key === _,
							children: /* @__PURE__ */ R("button", {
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
						}, i.key) : /* @__PURE__ */ z("td", {
							"aria-current": s,
							children: [/* @__PURE__ */ R("span", {
								className: "nf-activity-grid__cell",
								"data-level": i.level,
								"data-today": s ? "" : void 0,
								style: a,
								title: o
							}), /* @__PURE__ */ R("span", {
								className: "nf-visually-hidden",
								children: o
							})]
						}, i.key);
					})] }, r)) })
				]
			})
		}), p && /* @__PURE__ */ z("div", {
			className: "nf-activity-grid__legend",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ R("span", { children: m?.less ?? "少ない" }),
				Array.from({ length: i + 1 }, (e, t) => /* @__PURE__ */ R("span", {
					className: "nf-activity-grid__cell",
					"data-level": t,
					style: { "--nf-activity-grid-mix": k(t) }
				}, t)),
				/* @__PURE__ */ R("span", { children: m?.more ?? "多い" }),
				/* @__PURE__ */ R("span", {
					className: "nf-activity-grid__cell nf-activity-grid__legend-none",
					"data-level": "none"
				}),
				/* @__PURE__ */ R("span", { children: m?.none ?? "記録なし" })
			]
		})]
	});
}
// src/components/Chart/BarChart.tsx
function $i({ data: e, label: t, showLabel: n, orientation: r = "vertical", max: i, format: a = (e) => e, height: o = "4rem", edgeLabels: s = !0, className: c }) {
	let l = i ?? Math.max(1, ...e.map((e) => Math.max(e.value, e.secondary ?? 0))), u = (e) => `${Math.max(0, Math.min(1, e / l)) * 100}%`, d = e.some((e) => e.secondary !== void 0);
	return /* @__PURE__ */ z("figure", {
		className: Q("nf-bar-chart", c),
		"data-orientation": r,
		children: [
			n && /* @__PURE__ */ R("figcaption", {
				className: "nf-chart__label",
				"aria-hidden": "true",
				children: t
			}),
			r === "vertical" ? /* @__PURE__ */ z("div", {
				"aria-hidden": "true",
				children: [/* @__PURE__ */ R("div", {
					className: "nf-bar-chart__columns",
					style: { height: o },
					children: e.map((e, t) => /* @__PURE__ */ z("span", {
						className: "nf-bar-chart__column",
						title: `${e.label}：${e.value}`,
						children: [e.secondary !== void 0 && /* @__PURE__ */ R("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { height: u(e.secondary) }
						}), /* @__PURE__ */ R("span", {
							className: "nf-bar-chart__bar",
							style: { height: u(e.value) }
						})]
					}, t))
				}), s && e.length > 1 && /* @__PURE__ */ z("div", {
					className: "nf-bar-chart__edges",
					children: [/* @__PURE__ */ R("span", { children: e[0].label }), /* @__PURE__ */ R("span", { children: e[e.length - 1].label })]
				})]
			}) : /* @__PURE__ */ R("ul", {
				className: "nf-bar-chart__rows",
				"aria-hidden": "true",
				children: e.map((e, t) => /* @__PURE__ */ z("li", { children: [
					/* @__PURE__ */ R("span", {
						className: "nf-bar-chart__row-label",
						children: e.label
					}),
					/* @__PURE__ */ z("span", {
						className: "nf-bar-chart__track",
						children: [e.secondary !== void 0 && /* @__PURE__ */ R("span", {
							className: "nf-bar-chart__bar",
							"data-secondary": !0,
							style: { width: u(e.secondary) }
						}), /* @__PURE__ */ R("span", {
							className: "nf-bar-chart__bar",
							style: { width: u(e.value) }
						})]
					}),
					/* @__PURE__ */ R("span", {
						className: "nf-bar-chart__value",
						children: a(e.value)
					})
				] }, t))
			}),
			/* @__PURE__ */ z("table", {
				className: "nf-visually-hidden",
				children: [/* @__PURE__ */ R("caption", { children: t }), /* @__PURE__ */ R("tbody", { children: e.map((e, t) => /* @__PURE__ */ z("tr", { children: [
					/* @__PURE__ */ R("th", {
						scope: "row",
						children: e.label
					}),
					/* @__PURE__ */ R("td", { children: a(e.value) }),
					d && /* @__PURE__ */ R("td", { children: e.secondary === void 0 ? "" : a(e.secondary) })
				] }, t)) })]
			})
		]
	});
}
// src/components/Chart/Sparkline.tsx
function ea({ values: e, label: t, description: n, area: r, width: i = 96, height: a = 24, className: o }) {
	let s = e.length, c = Math.min(...e), l = Math.max(...e), u = l - c || 1, d = e.map((e, t) => [s < 2 ? i / 2 : 2 + t * (i - 4) / (s - 1), 2 + (1 - (e - c) / u) * (a - 4)]), f = d.map(([e, t]) => `${e.toFixed(1)},${t.toFixed(1)}`).join(" "), p = n ?? (s ? `最初 ${e[0]}、最後 ${e[s - 1]}、最小 ${c}、最大 ${l}` : "データなし"), m = d[s - 1];
	return /* @__PURE__ */ z("svg", {
		className: Q("nf-sparkline", o),
		viewBox: `0 0 ${i} ${a}`,
		width: i,
		height: a,
		role: "img",
		"aria-label": `${t}：${p}`,
		preserveAspectRatio: "none",
		children: [
			r && s > 1 && /* @__PURE__ */ R("polygon", {
				className: "nf-sparkline__area",
				points: `${d[0][0]},${a} ${f} ${m[0]},${a}`
			}),
			s > 1 && /* @__PURE__ */ R("polyline", {
				className: "nf-sparkline__line",
				points: f,
				vectorEffect: "non-scaling-stroke"
			}),
			m && /* @__PURE__ */ R("circle", {
				className: "nf-sparkline__dot",
				cx: m[0],
				cy: m[1],
				r: "2"
			})
		]
	});
}
// src/components/Stat/Stat.tsx
function ta({ children: e, className: t }) {
	return /* @__PURE__ */ R("dl", {
		className: Q("nf-stat-group", t),
		children: e
	});
}
function na({ label: e, value: t, unit: n, note: r, meter: i, size: a = "m", className: o }) {
	return /* @__PURE__ */ z("div", {
		className: Q("nf-stat", o),
		"data-size": a,
		children: [
			/* @__PURE__ */ R("dt", {
				className: "nf-stat__label",
				children: e
			}),
			/* @__PURE__ */ z("dd", {
				className: "nf-stat__value",
				children: [t, n && /* @__PURE__ */ R("span", {
					className: "nf-stat__unit",
					children: n
				})]
			}),
			i !== void 0 && /* @__PURE__ */ R("dd", {
				className: "nf-stat__meter",
				"aria-hidden": "true",
				children: /* @__PURE__ */ R("span", { style: { width: `${Math.max(0, Math.min(1, i)) * 100}%` } })
			}),
			r && /* @__PURE__ */ R("dd", {
				className: "nf-stat__note",
				children: r
			})
		]
	});
}
// src/components/MetaLine/MetaLine.tsx
function ra({ children: e, separator: t = "・", className: n }) {
	let r = O.toArray(e);
	return r.length ? /* @__PURE__ */ R("p", {
		className: Q("nf-meta-line", n),
		children: r.map((e, n) => /* @__PURE__ */ z(k, { children: [n > 0 && /* @__PURE__ */ R("span", {
			className: "nf-meta-line__sep",
			"aria-hidden": "true",
			children: t
		}), e] }, n))
	}) : null;
}
// src/components/Checklist/Checklist.tsx
function ia({ children: e, className: t }) {
	return /* @__PURE__ */ R("ul", {
		className: Q("nf-checklist", t),
		children: e
	});
}
function aa({ done: e, children: t, meta: n, doneLabel: r = "完了", todoLabel: i = "未完了", className: a }) {
	return /* @__PURE__ */ z("li", {
		className: Q("nf-checklist__item", a),
		"data-done": e || void 0,
		children: [
			/* @__PURE__ */ R("span", {
				className: "nf-checklist__mark",
				"aria-hidden": "true",
				children: e ? /* @__PURE__ */ R(mt, { weight: "semibold" }) : /* @__PURE__ */ R("span", { className: "nf-checklist__dot" })
			}),
			/* @__PURE__ */ z("span", {
				className: "nf-visually-hidden",
				children: [e ? r : i, "："]
			}),
			/* @__PURE__ */ R("span", {
				className: "nf-checklist__text",
				children: t
			}),
			n && /* @__PURE__ */ R("span", {
				className: "nf-checklist__meta",
				children: n
			})
		]
	});
}
// src/components/Prose/Prose.tsx
function oa({ children: e, className: t }) {
	return /* @__PURE__ */ R("div", {
		className: Q("nf-prose", t),
		children: e
	});
}
export { sn as ANCHOR_SCROLL_ATTRIBUTE, _r as Accordion, vr as AccordionItem, Qi as ActivityGrid, Vn as Alert, Jr as AnchorNav, ai as AppHeader, oi as AppHeaderLink, Kt as ArrowDownIcon, qt as ArrowLeftIcon, Jt as ArrowRightIcon, Gt as ArrowUpIcon, Oi as Badge, Gn as Banner, $i as BarChart, It as BellIcon, xn as Button, Ki as Calendar, Ft as CalendarIcon, ti as Card, ni as Carousel, mt as CheckIcon, wn as Checkbox, ia as Checklist, aa as ChecklistItem, vt as ChevronDownIcon, bt as ChevronLeftIcon, xt as ChevronRightIcon, yt as ChevronUpIcon, zt as ClockIcon, gt as CloseIcon, nn as CollapseIcon, Er as ConfirmDialog, Zt as CopyIcon, Ei as DashboardGrid, Pi as DateGrid, Tr as Dialog, wr as DialogClose, kt as DiceIcon, Xt as DownloadIcon, Qt as EditIcon, yi as EmptyState, Nt as ErrorIcon, Un as ErrorSummary, tn as ExpandIcon, St as ExternalIcon, Vt as EyeIcon, en as FilterIcon, zr as Footer, Et as GripIcon, Lr as Header, Br as Hero, Pt as HomeIcon, Se as Icon, At as InfoIcon, cn as LANDING_ATTRIBUTE, ln as LANDING_TARGETS, Sn as Link, Ct as LinkIcon, Bt as LockIcon, s as MOTION_ATTRIBUTE, r as MOTION_PAUSED, Vr as Media, _t as MenuIcon, ra as MetaLine, ht as MinusIcon, fi as ModeToggle, Ht as MonitorIcon, Wt as MoonIcon, vi as MotionPauseToggle, hi as MotionPreference, o as NatureTheme, Fr as Navigation, Pr as NavigationPlacementContext, Di as Pager, xi as Panel, Yt as PlusIcon, oa as Prose, Fn as Radio, Pn as RadioGroup, rn as RefreshIcon, Dt as ResetIcon, Qr as Reveal, wt as SearchIcon, Ur as Section, Hr as SectionHeading, In as Select, Rt as SettingsIcon, Nr as Sheet, Dr as SheetClose, Ot as ShuffleIcon, Tt as SortIcon, ea as Sparkline, na as Stat, ta as StatGroup, jt as SuccessIcon, Ut as SunIcon, Dn as Switch, nr as TOAST_ACTION_EXTRA, An as TOOLTIP_DELAY, Ai as Table, yr as Tabs, Sr as TabsList, Cr as TabsPanel, xr as TabsRoot, ki as Tag, Cn as TextField, En as Textarea, mr as ToastProvider, $r as ToggleButton, ei as ToggleButtonGroup, Wn as ToneAction, Mn as Tooltip, Nn as TooltipGroup, $t as TrashIcon, Lt as UserIcon, yn as VIEW_TRANSITION_ATTRIBUTE, Mt as WarningIcon, Ji as activityDateKey, Zi as activityLevel, Xi as activityRange, Ln as alertToneLabels, pn as anchorTarget, v as baseTheme, T as breakpoints, Li as calendarDateKey, p as colorPalettes, y as colorTones, dr as createToaster, f as defineTheme, ge as hasFilled, an as iconList, ve as iconSizes, _e as iconStroke, ye as iconWeights, a as isMotionPaused, gn as landOnAnchor, l as modeScript, ee as modes, w as mossTheme, on as motionAllowed, u as motionScript, x as oceanTheme, m as ref, S as resolveMode, e as setMotionPaused, _n as startAnchorLanding, bn as startViewTransition, be as strokeWeight, i as subscribeMotionPaused, h as tailwindTokens, E as themeDefinitions, C as themeModes, b as themeNames, _ as themeTokens, fr as toast, ar as toastDuration, rr as toastStays, Zn as toastToneDuration, g as tokenAliases, d as tokens, vn as useAnchorLanding, Gr as useAnchorSpy, gi as useMotionPaused, _i as useMotionPreference, t as useNatureTheme, Zr as useReveal, n as useThemeComponents, c as useThemeVariant, pr as useToast, D as vars };
