/* Box "Example": sample screens built from the starter parts, laid out as flows. Replace them with the project's own.
   It shows every way to place a screen: two flows (rows with arrows), a flow that starts from a screen of another row (drawn again),
   a branch (a bent arrow down to a side way), an edge case (the tinted area at the end of the row) and an Ideas row (a variant to compare, not decided).
   The data shape is at the top of pages/00-shared.js. */
/* a changed part: Top bar with a text action on the right (today it takes only icons). data-changed names the part we have;
   its card in "New components for Example" says what we suggest: a new variant, a change for everyone, or keep it at UI level. */
const topbarText=(title,left,action)=>`<div class="top" data-c="Top bar" data-changed="Top bar"${t({bg:"topBar.bg",fg:"topBar.text"})}>${left?ibtn(left):""}<b>${title}</b><span${t({fg:"text.brand"})} style="flex:none;font-size:var(--type-label-sm);font-weight:600">${action}</span></div>`;
/* a draft part: not in the storybook yet. data-draft names it; the box "New components for Example" at the end of this file makes its card. */
const unreadDot=()=>`<i data-draft="Unread dot"${t({bg:"badge.brand.bg"},"display:block;flex:none;width:8px;height:8px;border-radius:50%")}></i>`;
SHEET.push({id:"example",title:"Example",sub:"Sample screens built from the starter parts. Replace them.",
 lines:[
  {title:"Browse",steps:["EX-01",["EX-03","tap Notifications"]],
   branches:[{at:"EX-01",label:"tap Saved",steps:["EX-04"]}],
   edges:["EX-05"]},
  {title:"Change settings",from:"EX-01",steps:[["EX-02","tap the Settings tab"]]}],
 /* an Ideas row: a variant of Saved to compare with the screen we have (shown again at its start, marked "Now"). Not decided.
    Its rough "Saved tile" stays only on EX-06: it makes no card in "New components for Example" until the designer confirms. */
 groups:[{title:"Saved as a grid",sub:"Brainstorm: a variant to compare. Not decided.",ideas:true,from:"EX-04",fromMark:"Now",screens:["EX-06"],marks:{"EX-06":"Variant A"}}],
 screens:[
{id:"EX-01",status:"Draft",notes:[
  "Chips filter the list below. All is on at the start.",
  "Notifications opens EX-03; Saved opens EX-04."],
 s:["Home","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Home","","bell")}
 <div class="pad stack"><h2 class="h"${t({fg:"text.default"})}>Good morning</h2>${chips(["All","Saved","Recent"])}
 ${card(li("bell","Notifications","Every day at 9",ic("chevron","listItem.icon","s"))+li("heart","Saved","12 items",badge("brand","New"))+li("gear","Settings","",ic("chevron","listItem.icon","s")),0)}
 ${card(`<div class="row"><div style="display:flex;gap:var(--unit-3);align-items:center">${avatar("AK")}<div><b>Weekly summary</b><div${t({fg:"card.text.subtle"})} style="font-size:var(--type-label-sm)">3 new items since Monday</div></div></div>${badge("error","3")}</div>`)}</div>
 <div class="dock">${navbar(0)}</div></div>`]},
{id:"EX-03",status:"Draft",notes:[
  "Newest first. A dot marks an unread row.",
  "Opening a row marks it read. Mark all read clears every dot.",
  "With no notifications: EX-05."],
 s:["Notifications","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbarText("Notifications","back","Mark all read")}
 ${seclbl("Today")}<div class="pad">${card(li("bell","New reply","2 min ago",unreadDot())+li("heart","Someone saved your item","1 h ago",unreadDot()),0)}</div>
 ${seclbl("Earlier")}<div class="pad">${card(li("user","New follower","Yesterday")+li("gear","Settings changed","Mon"),0)}</div>
 <div class="dock">${navbar(0)}</div></div>`]},
{id:"EX-05",status:"Draft",notes:[
  "Shown when the list is empty.",
  "Back to Home goes to EX-01."],
 s:["No notifications","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Notifications","back","")}
 <div class="pad stack" style="margin-top:var(--unit-12);text-align:center;align-items:center">${ic("bell","icon.subtle")}<h2 class="h"${t({fg:"text.default"})}>All caught up</h2><p${t({fg:"text.subtle"})} style="margin:0">New notifications show here.</p>${btn("ghost","Back to Home")}</div>
 <div class="dock">${navbar(0)}</div></div>`]},
{id:"EX-04",status:"Draft",notes:[
  "A tap on the heart removes the item at once, with no question.",
  "Then a Toast says so, with Undo, for a few seconds.",
  "Sorted by the day saved, newest first."],
 s:["Saved","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Saved","back","")}
 <div class="pad stack">${chips(["All","This week"])}
 ${card(li("heart","Morning walk","Saved today",`<span data-ui="Saved heart">${ic("heart","icon.brand","s")}</span>`)+li("heart","Weekend plan","Saved last week",`<span data-ui="Saved heart">${ic("heart","icon.brand","s")}</span>`),0)}</div>
 ${toastTop(toast("success","Removed from Saved","Undo"))}
 <div class="dock">${navbar(0)}</div></div>`]},
{id:"EX-02",status:"Draft",notes:[
  "A switch saves at once.",
  "Save changes stays off until something changes.",
  "Sign out asks first (not designed yet)."],
 s:["Settings","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Settings","back","")}
 ${seclbl("Notifications")}<div class="pad">${card(li("bell","Push notifications","",sw(1))+li("heart","Weekly summary","",sw(0)),0)}</div>
 ${seclbl("Privacy")}<div class="pad">${card(li("","Remember me","",cbox(1))+li("","Share usage data","",cbox(0)),0)}</div>
 <div class="pad stack" style="margin-top:var(--unit-6)">${btn("primary","Save changes","disabled","","wide")}${btn("ghost","Sign out")}</div>
 <div class="dock">${navbar(3)}</div></div>`]},
{id:"EX-06",status:"Idea",notes:[
  "Idea only: the saved items as a grid of tiles.",
  "The tile is a rough piece. It is not a part until the designer picks this variant."],
 s:["Saved · grid","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Saved","back","")}
 <div class="pad stack">${chips(["All","This week"])}
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--unit-3)">${[["Morning walk","art01"],["Reading list","art02"],["Weekend plan","art05"],["Recipes","art12"]].map(([n,k])=>`<div data-draft="Saved tile"${t({bg:"card.bg",fg:"card.text",bd:"card.border"},"border:var(--stroke-default) solid;border-radius:var(--radius-container);padding:var(--unit-3);display:flex;flex-direction:column;gap:var(--unit-2)")}><img src="${IMG[k]}" alt="" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--radius-container)">${ic("heart","icon.brand","s")}<b style="font-size:var(--type-label-md)">${n}</b></div>`).join("")}</div></div>
 <div class="dock">${navbar(0)}</div></div>`]}]});

/* Box "New components for Example": not a flow, it adds no screens. It sits beside the Example box, on its page. It shows both stages:
   - samples (stage 1, suggestion): one card for every draft part, changed part, new kind or new look that the Example screens use and the storybook does not have yet.
     The list is NOT typed here: the sheet reads the marks on the screens named in "from" (data-draft = a new part, data-kind = a new kind of a part we have,
     data-look = a new look or state; screens of an Ideas row are left out). This file says, for each mark: why (one line), how it is drawn on its own,
     and the suggestion: what to do in the storybook. Nothing goes into the storybook before the designer says yes. A mark with no sample stops the build.
   - built (stage 2, developer notes): a part that is in the storybook now. Toast is the example: short developer notes, 1 or 2 screens, a storybook link.
   - ui: pieces kept at UI level (not components), with the reason. */
SHEET.push({id:"example-parts",title:"New components for Example",sub:"Toast is in the storybook. Unread dot and the Top bar change are still drafts.",beside:"example",
 parts:{from:["example"],real:[],
  none:"Nothing left: every Example part is in the storybook",
  built:{
   "Toast":{screens:["EX-04"],notes:["Sits at the top, 8 under the status bar (toastTop). Leaves by itself after a few seconds.","Kinds info, success, error set the icon and its color (toast.info.icon, toast.success.icon, toast.error.icon). One action word at most (toast.action.text)."]}},
  samples:{
   "Unread dot":{why:"Marks an unread row. Badge already has the color, so a dot kind of Badge is enough.",draw:()=>`<div style="width:260px;padding:var(--unit-4) 0">${card(li("bell","New reply","2 min ago",unreadDot()),0)}</div>`,suggest:"New variant of Badge"},
   "Top bar":{why:"Notifications needs a text action on the right, like Mark all read.",draw:()=>`<div style="width:290px">${topbarText("Notifications","back","Mark all read")}</div>`,suggest:"New variant of Top bar"}},
  ui:[["Section label","Plain text over a list (seclbl in pages/00-shared.js). One text style, no states."]]}});
