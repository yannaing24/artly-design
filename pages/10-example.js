/* Box "Example": sample screens built from the starter parts, laid out as flows. Replace them with the project's own.
   It shows every way to place a screen: two flows (rows with arrows), a flow that starts from a screen of another row (drawn again),
   a branch (a bent arrow down to a side way) and an edge case (the tinted area at the end of the row). The data shape is at the top of pages/00-shared.js. */
/* a draft part: not in the storybook yet. data-draft names it; the box "New components for Example" at the end of this file makes its card. */
const unreadDot=()=>`<i data-draft="Unread dot"${t({bg:"badge.brand.bg"},"display:block;flex:none;width:8px;height:8px;border-radius:50%")}></i>`;
SHEET.push({id:"example",title:"Example",sub:"Sample screens built from the starter parts. Replace them.",
 lines:[
  {title:"Browse",steps:["EX-01",["EX-03","tap Notifications"]],
   branches:[{at:"EX-01",label:"tap Saved",steps:["EX-04"]}],
   edges:["EX-05"]},
  {title:"Change settings",from:"EX-01",steps:[["EX-02","tap the Settings tab"]]}],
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
  "Opening a row marks it read.",
  "With no notifications: EX-05."],
 s:["Notifications","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Notifications","back","")}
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
  "Sorted by the day saved, newest first."],
 s:["Saved","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Saved","back","")}
 <div class="pad stack">${chips(["All","This week"])}
 ${card(li("heart","Morning walk","Saved today",ic("heart","icon.brand","s"))+li("heart","Reading list","Saved Monday",ic("heart","icon.brand","s"))+li("heart","Weekend plan","Saved last week",ic("heart","icon.brand","s")),0)}</div>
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
 <div class="dock">${navbar(3)}</div></div>`]}]});

/* Box "New components for Example": not a flow, it adds no screens. One card for every draft part, new kind or new look that the Example screens use
   and the storybook does not have yet. The list is NOT typed here: the sheet reads the marks on the screens named in "from"
   (data-draft = a new part, data-kind = a new kind of a part we have, data-look = a new look or state). This file says, for each mark:
   why it is needed (one line), how it is drawn on its own, and the suggestion: what to do in the storybook (new variant of which part, merge, new component, keep as page, drop).
   The suggestions are advice: nothing goes into the storybook before the designer says yes. A mark with no sample here stops the build. */
SHEET.push({id:"example-parts",title:"New components for Example",sub:"Drafts on the Example screens. Not in the storybook yet.",beside:"example",
 parts:{from:["example"],real:[],
  none:"Nothing left: every Example part is in the storybook",
  samples:{
   "Unread dot":{why:"Marks an unread row on Notifications. Badge already has the color.",draw:()=>`<div style="width:260px;padding:var(--unit-4) 0">${card(li("bell","New reply","2 min ago",unreadDot()),0)}</div>`,suggest:"Badge variant (dot, no text)"}}}});
