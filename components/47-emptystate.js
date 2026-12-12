/* Empty state (Molecules): what a screen or a list shows when it has nothing to show: empty, an error, the end. */
COMPS.push("emptystate");
/* emptyState(icon, title, small line, button). The small line and the button are optional. button: a real Button (btn(...)). */
const emptyState=(icon,title,sub="",button="")=>`<div class="estate" data-c="Empty state"${t({fg:"emptyState.text"})}><span class="es-ring"${t({bg:"emptyState.ring"})}>${ic(icon,"emptyState.icon","l")}</span><b>${title}</b>${sub?`<small${t({fg:"emptyState.text.subtle"})}>${sub}</small>`:""}${button}</div>`;
KIT.push(["Empty state","An icon in a round ring, a title, a small line and a Button. For an empty list, an error, or the end of a list. The small line and the Button are optional.",()=>emptyState("userAdd","Follow artists to see their art here","",btn("primary","Find artists"))]);
const ESDEMO={"title and button":()=>emptyState("userAdd","Follow artists to see their art here","",btn("primary","Find artists")),
 "title, line and button":()=>emptyState("wifiOff","No connection","Check your internet and try again.",btn("secondary","Try again")),
 "title and line":()=>emptyState("check","You are all caught up","You have seen all the new posts."),
 "title only":()=>emptyState("search","No results")};
PAGES.emptystate={level:"Molecules",title:"Empty state",desc:kitDesc("Empty state"),on:()=>null,base:1,
  props:[{k:"content",label:"Content",opts:Object.keys(ESDEMO),sample:1}],
  render:p=>`<div style="width:390px">${ESDEMO[p.content]()}</div>`,states:[],
  notes:{color:"The ring is emptyState.ring, the icon emptyState.icon. The title is emptyState.text, the small line emptyState.text.subtle. The Button brings its own tokens.",
   spacing:"16 between the ring and the title (emptyState.gap). 4 above the small line, 20 above the Button, 32 around the block. The ring is 48 (unit.12). Where it sits is up to the page: when it is the only content of a screen, the page puts it in the middle of the free area, between the tabs and the nav bar. At the end of a list it stays under the last row.",
   type:"Title: type.title.md at weight 600. Small line: type.label.md. The icon is 24 (size.icon.lg). Text is centered.",
   radius:"The ring is fully round (radius.full)."},
  usage:["Use it when a list is empty, when something went wrong, or at the end of a list.","Title only: when the reason is clear.","Add the small line to say what happens next, and a Button only when there is one clear next step."],
  gallery:()=>kv("Content",`<div class="kr" style="align-items:flex-start">${Object.keys(ESDEMO).map(k=>kl(cap(k),`<div style="width:390px">${ESDEMO[k]()}</div>`)).join("")}</div>`)};
