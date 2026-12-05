/* Sheet page "Example": two screens that show how screens are built from the parts. Replace them with the project's own. */
SHEET.push({id:"example",title:"Example",sub:"Two sample screens built from the starter parts. Replace them.",screens:[
{id:"EX-01",status:"Draft",notes:[
  "Inner page. It follows the theme: try the Light / Dark switch.",
  "The chips filter the list. All is selected.",
  "A row opens its detail screen (not designed yet).",
  "Nav bar: tab 1 is active."],
 s:["Home","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Home","","bell")}
 <div class="pad stack"><h2 class="h"${t({fg:"text.default"})}>Good morning</h2>${chips(["All","Saved","Recent"])}
 ${card(li("bell","Notifications","Every day at 9",ic("chevron","listItem.icon","s"))+li("heart","Saved","12 items",badge("brand","New"))+li("gear","Settings","",ic("chevron","listItem.icon","s")),0)}
 ${card(`<div class="row"><div style="display:flex;gap:var(--unit-3);align-items:center">${avatar("AK")}<div><b>Weekly summary</b><div${t({fg:"card.text.subtle"})} style="font-size:var(--type-label-sm)">3 new items since Monday</div></div></div>${badge("error","3")}</div>`)}</div>
 <div class="dock">${navbar(0)}</div></div>`]},
{id:"EX-02",status:"Draft",notes:[
  "Inner page. It follows the theme.",
  "A switch saves at once. There is no save button for switches.",
  "Save changes is disabled until something changes.",
  "Sign out asks before it signs out (not designed yet)."],
 s:["Settings","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Settings","back","")}
 ${seclbl("Notifications")}<div class="pad">${card(li("bell","Push notifications","",sw(1))+li("heart","Weekly summary","",sw(0)),0)}</div>
 ${seclbl("Privacy")}<div class="pad">${card(li("","Remember me","",cbox(1))+li("","Share usage data","",cbox(0)),0)}</div>
 <div class="pad stack" style="margin-top:var(--unit-6)">${btn("primary","Save changes","disabled","","wide")}${btn("ghost","Sign out")}</div>
 <div class="dock">${navbar(3)}</div></div>`]}]});
