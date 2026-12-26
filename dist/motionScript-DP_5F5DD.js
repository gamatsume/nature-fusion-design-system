import { m as e } from "./registry-BeJTQhTZ.js";
// src/themes/modeScriptCore.ts
function t(e, { storageKey: t = "nf-mode", legacyStorageKey: n, resolveSystem: r = !0, theme: i, themeStorageKey: a } = {}) {
	let o = Object.keys(e), s = Object.fromEntries(o.filter((t) => e[t].length === 1).map((t) => [t, e[t][0]])), c = (e) => JSON.stringify(e ?? null);
	return `(function(){var d=document.documentElement,s=null,ok=function(m){return m==="light"||m==="dark"};try{s=localStorage}catch(e){}var g=function(k){try{return k&&s?s.getItem(k):null}catch(e){return null}};var themes=${c(o)},fixed=${c(s)},t=g(${c(a)})||${c(i)};if(themes.indexOf(t)<0)t="base";if(t!=="base")d.setAttribute("data-theme",t);var m=g(${c(t)});if(!ok(m))m=g(${c(n)});if(fixed[t])m=fixed[t];if(!ok(m)&&${r ? "true" : "false"})m=window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(ok(m))d.setAttribute("data-mode",m)})()`;
}
// src/themes/modeScript.ts
var n = (n = {}) => t(e, n);
// src/components/MotionPreference/motionScriptCore.ts
function r({ storageKey: e = "nf-motion" } = {}) {
	return `(function(){var d=document.documentElement;function f(b){try{if(localStorage.getItem(${JSON.stringify(e)})==="paused")d.setAttribute("data-motion","paused");else if(b)d.removeAttribute("data-motion")}catch(e){}}f();addEventListener("pageshow",function(e){if(e.persisted&&!d.hasAttribute("data-motion-unsaved"))f(1)})})()`;
}
// src/components/MotionPreference/motionScript.ts
var i = (e = {}) => r(e);
export { t as i, r as n, n as r, i as t };
