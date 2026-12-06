/* Toast (Molecules): a short message at the top of the screen for a few seconds, after something happens. Kinds: info, success, error. */
COMPS.push("toast");
/* The layout of a new part, added to the app styles (the storybook reads #appcss to find spacing tokens). Owner of engine/app.css: move these rules there when you like. */
const addAppCss=css=>{if(typeof document=="undefined")return;const a=document.getElementById&&document.getElementById("appcss");if(a)a.appendChild(document.createTextNode(css));else document.head.insertAdjacentHTML("beforeend","<style>"+css+"</style>")};
addAppCss(`
/* toast: a pill with an icon, a short text and one action word at most. 12 + 20 + 12 high, plus the line */
.toast{display:inline-flex;align-items:center;gap:var(--toast-gap);max-width:100%;box-sizing:border-box;padding:var(--toast-padding-y) var(--toast-padding-x);border:var(--stroke-default) solid;border-radius:var(--radius-full);box-shadow:var(--shadow-overlay);font-weight:600;font-size:var(--type-label-md);line-height:var(--unit-5);white-space:nowrap}
.toast>span{overflow:hidden;text-overflow:ellipsis}
.toast>b{font-weight:600}
/* where a toast sits on a screen: at the top, in the middle, 8 under the status bar */
.sc .toast-top,.ui .toast-top{position:absolute;z-index:8;left:0;right:0;top:calc(38px + var(--unit-2));display:flex;justify-content:center;padding:0 var(--page-padding-x)}
`);
const TOASTICON={info:"info",success:"check",error:"alert"};
/* toast(kind, text, action). kind: info, success or error (it sets the icon and its color). action: one word at the end that can be tapped ("Undo"), or nothing. */
const toast=(kind,s,action="")=>`<div class="toast" data-c="Toast"${t({bg:"toast.bg",fg:"toast.text",bd:"toast.border"})}>${ic(TOASTICON[kind],`toast.${kind}.icon`)}<span>${s}</span>${action?`<b${t({fg:"toast.action.text"})}>${action}</b>`:""}</div>`;
/* on a screen: toastTop(toast(...)) places it at the top, in the middle, over everything else */
const toastTop=h=>`<div class="toast-top">${h}</div>`;
const TOASTTXT={info:"New version available",success:"Saved",error:"Could not send"},TOASTACT={info:"Update",success:"Undo",error:"Retry"};
KIT.push(["Toast","A short message at the top of the screen after something happens: info, success or error. A pill with an icon, a short text and one action word at most. It leaves after a few seconds.",()=>`<div class="kr">${toast("success","Saved")}${toast("error","Could not send","Retry")}</div>`]);
PAGES.toast={level:"Molecules",title:"Toast",desc:kitDesc("Toast"),on:()=>null,base:1,
  props:[{k:"kind",label:"Kind",opts:["info","success","error"]},{k:"content",label:"Content",opts:["text only","with action"],sample:1}],
  render:p=>toast(p.kind,TOASTTXT[p.kind],p.content=="with action"?TOASTACT[p.kind]:""),states:[],
  notes:{color:"The pill is toast.bg with a line toast.border and the shadow shadow.overlay. The text is toast.text, the action word toast.action.text. The icon color is the kind: toast.info.icon, toast.success.icon, toast.error.icon.",
   spacing:"12 above and below, 16 at the sides (toast.padding). 8 between the icon, the text and the action word (toast.gap). On a screen it sits at the top, in the middle, 8 under the status bar (toastTop).",
   type:"type.label.md at weight 600, one line. A long text is cut with …",
   radius:"Fully round (radius.full)."},
  gallery:()=>kv("Kinds",`<div class="kr">${["info","success","error"].map(k=>kl(cap(k),toast(k,TOASTTXT[k]))).join("")}</div>`)+kv("With action",`<div class="kr">${["info","success","error"].map(k=>kl(cap(k),toast(k,TOASTTXT[k],TOASTACT[k]))).join("")}</div>`)};
