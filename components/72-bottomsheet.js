/* Bottom sheet (Organisms): a panel that comes up from the bottom over a dim layer: a handle, a title if needed, and a list or actions. */
COMPS.push("bottomsheet");
/* layout (see addAppCss in 44-toast.js). The root is the dim layer: it fills the screen (or any box with position:relative) and holds the sheet at its bottom.
   The last 16 under the content are room for the phone's home indicator. flush: rows with their own side padding (List item) run from edge to edge. */
addAppCss(`
.bsheet,.sc>.bsheet{position:absolute;inset:0;z-index:7;display:flex;flex-direction:column;justify-content:flex-end}
.bs-panel{border-radius:var(--radius-overlay) var(--radius-overlay) 0 0;padding:var(--unit-2) 0 var(--unit-4)}
.bs-handle{display:block;width:var(--unit-10);height:var(--unit-1);border-radius:var(--radius-full);margin:0 auto var(--unit-2)}
.bs-title{display:block;padding:var(--unit-2) var(--bottomSheet-padding-x) var(--unit-3);font-weight:600;font-size:var(--type-title-md)}
.bs-body{padding:0 var(--bottomSheet-padding-x) var(--bottomSheet-padding-y)}
.bs-body.flush{padding-left:0;padding-right:0}
.bs-acts{display:flex;flex-direction:column;gap:var(--unit-2)}
`);
/* bottomSheet(content, title, flush). content: any HTML (a list of rows, or bsActions(...)). title: optional. */
const bottomSheet=(content,title="",flush=0)=>`<div class="bsheet" data-c="Bottom sheet"${t({bg:"bottomSheet.scrim"})}><div class="bs-panel"${t({bg:"bottomSheet.bg",fg:"bottomSheet.text"})}><i class="bs-handle"${t({bg:"bottomSheet.handle"})}></i>${title?`<b class="bs-title">${title}</b>`:""}<div class="bs-body${flush?" flush":""}">${content}</div></div></div>`;
/* actions: full-width Buttons in a column, the main one first */
const bsActions=(...b)=>`<div class="bs-acts">${b.join("")}</div>`;
const BSDEMO={
 "list with title":["Save to",1,()=>li("heart","Favorites","12 items",ic("check","listItem.icon"))+li("bell","Read later","3 items")+li("plus","New list","")],
 "list, no title":["",1,()=>li("bell","Turn on alerts","")+li("gear","Settings","")+li("close","Hide this","")],
 "actions":["Delete this item?",0,()=>bsActions(btn("primary","Delete","default","","wide"),btn("secondary","Cancel","default","","wide"))]};
/* storybook only: the dim layer and the sheet, with NO fake screen under it (the rule for overlay parts). A small tag on the dim layer says how much it darkens
   (read from bottomSheet.scrim, so it follows the token). The tag is storybook chrome (.sb-dim, engine/story/modes.css), outside the part: it is never inspected or copied. */
const dimPct=tok=>opOf(tok)||100;
const bsDemo=k=>`<div style="position:relative;width:360px;height:380px;overflow:hidden">${bottomSheet(BSDEMO[k][2](),BSDEMO[k][0],BSDEMO[k][1])}<span class="sb-dim">dim ${dimPct("bottomSheet.scrim")}%</span></div>`;
KIT.push(["Bottom sheet","A panel that comes up from the bottom over a dim layer: a handle, a title if needed, and a list of rows or a few actions.",()=>bsDemo("list with title")]);
PAGES.bottomsheet={level:"Organisms",title:"Bottom sheet",desc:kitDesc("Bottom sheet"),on:()=>null,base:1,
  props:[{k:"content",label:"Content",opts:Object.keys(BSDEMO),sample:1}],
  render:p=>bsDemo(p.content),states:[],
  notes:{color:"The dim layer is bottomSheet.scrim (surface.scrim at 50%). The sheet is bottomSheet.bg, the handle bottomSheet.handle, the title bottomSheet.text. The rows and Buttons inside bring their own tokens.",
   spacing:"16 at the sides of the title and the content (bottomSheet.padding.x) and 16 under the content (bottomSheet.padding.y). A list runs from edge to edge: List item has its own side padding. Actions sit 8 apart. The handle is 40 by 4, with 8 above and below. 16 more stay free under the sheet for the home indicator.",
   type:"Title: type.title.md at weight 600. The content brings its own styles.",
   radius:"The top corners are radius.overlay. The handle is fully round (radius.full)."},
  gallery:()=>kv("Content",`<div class="kr" style="align-items:flex-start">${Object.keys(BSDEMO).map(k=>kl(cap(k),bsDemo(k))).join("")}</div>`)};
