/* Empty state (Molecules): what a screen or a list shows when there is nothing to show: empty, no results, an error. */
COMPS.push("emptystate");
/* layout (see addAppCss in 44-toast.js). fill: the block takes the free room between what is above it (status bar, top bar, tabs) and the nav bar, and sits in its middle. */
addAppCss(`
.estate{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;padding:var(--emptyState-padding)}
.es-ring{width:var(--unit-12);height:var(--unit-12);border-radius:var(--radius-full);display:grid;place-items:center;margin-bottom:var(--emptyState-gap)}
.estate svg.ic.l{width:var(--size-icon-lg);height:var(--size-icon-lg)}
.estate>b{font-weight:600;font-size:var(--type-title-md)}
.estate>small{margin-top:var(--unit-1);font-size:var(--type-label-md)}
.estate>.btn{margin-top:var(--unit-5)}
.sc:has(>.estate.fill){display:flex;flex-direction:column}
.sc>.estate.fill{flex:1;min-height:0}
.sc:has(>.estate.fill)>.dock{position:static}
.sc:has(>.estate.fill)>.navwrap{position:static;margin-bottom:var(--unit-4)}
`);
/* emptyState(icon, title, small line, button, fill). The small line and the button are optional; button is a real Button (btn(...)).
   fill=1 on a screen: put it straight inside the screen box (.sc), between the top bar (or tabs) and the nav bar (.dock); it centers itself in the room left between them. */
const emptyState=(icon,title,sub="",button="",fill=0)=>`<div class="estate${fill?" fill":""}" data-c="Empty state"${t({fg:"emptyState.text"})}><span class="es-ring"${t({bg:"emptyState.ring"})}>${ic(icon,"emptyState.icon","l")}</span><b>${title}</b>${sub?`<small${t({fg:"emptyState.text.subtle"})}>${sub}</small>`:""}${button}</div>`;
const ESDEMO={"title, line and button":()=>emptyState("inbox","Nothing here yet","Things you save show up here.",btn("primary","Browse")),
 "title and line":()=>emptyState("search","No results","Try another word."),
 "error with button":()=>emptyState("alert","Something went wrong","Check your connection and try again.",btn("secondary","Try again"))};
KIT.push(["Empty state","An icon in a round ring, a title, a small line and a Button, for an empty list, no results or an error. On a screen it centers itself between the top bar and the nav bar.",()=>ESDEMO["title, line and button"]()]);
PAGES.emptystate={level:"Molecules",title:"Empty state",desc:kitDesc("Empty state"),on:()=>null,base:1,
  props:[{k:"content",label:"Content",opts:Object.keys(ESDEMO),sample:1}],
  render:p=>`<div style="width:360px">${ESDEMO[p.content]()}</div>`,states:[],
  notes:{color:"The ring is emptyState.ring, the icon emptyState.icon. The title is emptyState.text, the small line emptyState.text.subtle. The Button brings its own tokens.",
   spacing:"32 around the block (emptyState.padding), 16 between the ring and the title (emptyState.gap), 4 above the small line, 20 above the Button. The ring is 48 (unit.12). On a screen (fill) it takes the free room between the top bar or tabs and the nav bar and sits in its middle.",
   type:"Title: type.title.md at weight 600. Small line: type.label.md. The icon is 24 (size.icon.lg). Text is centered.",
   radius:"The ring is fully round (radius.full)."},
  gallery:()=>kv("Content",`<div class="kr" style="align-items:flex-start">${Object.keys(ESDEMO).map(k=>kl(cap(k),`<div style="width:320px">${ESDEMO[k]()}</div>`)).join("")}</div>`)};
