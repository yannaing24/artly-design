/* Bottom sheet (Organisms): a container that comes up from the bottom, over a dark layer on the page. Only the container: what is inside can be replaced. */
COMPS.push("bottomsheet");
/* bottomSheet(content, title, flush). content: any HTML. title: optional. flush: 1 lets the content run from edge to edge (for rows that bring their own side padding, like List item).
   The root is the dark layer: it fills the screen (or any box with position:relative) and holds the sheet at its bottom. */
const bottomSheet=(content,title="",flush=0)=>`<div class="bsheet" data-c="Bottom sheet"${t({bg:"bottomSheet.scrim"})}><div class="bs-panel"${t({bg:"bottomSheet.bg",fg:"bottomSheet.text"})}><i class="bs-handle"${t({bg:"bottomSheet.handle"})}></i>${title?`<b class="bs-title">${title}</b>`:""}<div class="bs-body${flush?" flush":""}">${content}</div></div></div>`;
/* sample contents for the storybook page, to show that the inside is free: a menu, two choices, a short message with a button, and the media picker.
   Each: [title, flush, the content (it gets the options of the page), the height of the sample box when it needs more than 400].
   The media picker is the group the designer means: a sheet whose content is a grid of Media choice tiles and a wide Button (components/74-mediachoice.js draws it). */
const BSDEMO={
 "a menu":["",1,()=>li("repost","Repost","Share it with your followers")+li("pencil","Quote","Add your own words")],
 "two choices":["Who can see this",1,()=>li("globe","Everyone","Anyone on Artly can see this post",ic("check","listItem.icon"))+li("lock","Subscribers only","Only people who subscribe to you can see it")],
 "a message":["Post saved as a draft",0,()=>`<p style="margin:0 0 var(--unit-4);font-size:var(--type-body-md)">You can find it again under your profile.</p>${btn("primary","Got it","default","box-sizing:border-box","wide")}`],
 "media picker":["Your pictures and videos",0,p=>mediaPickerDemo(p.picked),520]}; /* border-box: screens have it on everything, the storybook does not, and a wide Button would run past the sheet */
/* storybook only: the sheet over the plain page color. No screen is drawn behind it (designer, 2026-12-07): only the dark layer and the sheet.
   One quiet line of text lies on the page, under the dark layer, so the strength of the layer can be seen. */
const bsDemo=(k,p={})=>`<div style="position:relative;width:390px;height:${BSDEMO[k][3]||400}px;overflow:hidden">${bottomSheet(BSDEMO[k][2](p),BSDEMO[k][0],BSDEMO[k][1])}<p style="position:absolute;left:0;right:0;top:var(--unit-12);margin:0;text-align:center;font-size:var(--type-body-md)">Text on the page, under the dark layer</p></div>`;
KIT.push(["Bottom sheet","A container that comes up from the bottom over a dark layer: a handle, a title if needed, and a content area. The content can be anything: a menu, a few choices, a message, or a grid of Media choice tiles (the media picker).",()=>bsDemo("a menu")]);
PAGES.bottomsheet={level:"Organisms",title:"Bottom sheet",desc:kitDesc("Bottom sheet"),on:()=>null,base:1,
  props:[{k:"content",label:"Content",opts:Object.keys(BSDEMO),sample:1}],
  render:p=>bsDemo(p.content,p),states:[],
  /* Playground, for the media picker only: a tap on a tile chooses it or takes it out. The numbers follow the order of the taps, and the Button counts the chosen tiles (p.picked). */
  play:{tap:(p,el)=>{const tile=p.content=="media picker"&&el.closest(".mchoice");if(!tile)return null;const i=[...tile.parentElement.children].indexOf(tile),on=String(p.picked??"0,1").split(",").filter(x=>x!=="").map(Number);
   return {picked:(on.includes(i)?on.filter(x=>x!=i):[...on,i]).join(",")}}},
  notes:{color:"The dark layer over the page is bottomSheet.scrim (the page color at 60%). The sheet is bottomSheet.bg, the handle bottomSheet.handle, the title bottomSheet.text. The content brings its own tokens.",
   spacing:"16 at the sides of the title and the content (bottomSheet.padding.x) and 16 under the content (bottomSheet.padding.y). A list of rows runs from edge to edge: the rows have their own side padding. The handle is 40 by 4, with 8 above and below. Under the sheet 16 more stay free for the home indicator of the phone. Media picker: a grid of Media choice tiles, then 16, then a wide Button that counts the chosen tiles.",
   type:"Title: type.title.md at weight 600. The content brings its own styles.",
   radius:"The overlay corner at the top (radius.overlay, 24). The handle is fully round (radius.full)."},
  usage:["Use it for a short task or a list of choices over the page, like a menu or the media picker.","Give it a title when the content needs one.","Keep it short: for a long task, open a new page."],
  gallery:()=>kv("Same sheet, other content",`<div class="kr" style="align-items:flex-start">${Object.keys(BSDEMO).map(k=>kl(cap(k),bsDemo(k))).join("")}</div>`)};
