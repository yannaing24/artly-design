/* List item (Molecules). */
COMPS.push("listitem");
const li=(icon,title,sub,trail="",state="default")=>`<div class="li" data-c="List item"${t({bg:`listItem.bg.${state}`,fg:"listItem.text"})}>${icon?ic(icon,"listItem.icon"):""}<span class="tx"><b>${title}</b>${sub?`<small${t({fg:"listItem.text.subtle"})}>${sub}</small>`:""}</span>${trail}</div>`;
KIT.push(["List item","One row in a list: an icon, a title, a line under it, and something at the end (a chevron, a badge or a switch).",()=>`<div class="card" ${t({bd:"card.border"}).trim()}>${li("bell","Notifications","Every day at 9",ic("chevron","listItem.icon","s"))}${li("heart","Saved","12 items",badge("brand","New"))}</div>`]);
PAGES.listitem={level:"Molecules",title:"List item",desc:kitDesc("List item"),on:()=>null,base:1,
  props:[{k:"end",label:"At the end",opts:["chevron","badge","switch"],sample:1},{k:"state",label:"State",opts:["default","pressed"]}],
  render:p=>`<div class="card" style="width:300px"${t({bg:"card.bg",bd:"card.border"})}>${li("bell","Notifications","Every day at 9",{chevron:ic("chevron","listItem.icon","s"),badge:badge("brand","New"),switch:sw(1)}[p.end],p.state)}</div>`,
  states:["default","pressed"],
  notes:{color:"The row is listItem.bg, the title listItem.text, the second line listItem.text.subtle, the icon listItem.icon. Rows are split by listItem.divider.",spacing:"12 above and below, 16 at the sides, 12 between the icon, the text and the end (listItem tokens).",type:"Title type.body.md at weight 600, second line type.label.sm.",radius:"None of its own: the card around the list has the corner."},
  gallery:()=>kv("Ends",`<div class="card" style="width:300px"${t({bd:"card.border"})}>${li("bell","Chevron","",ic("chevron","listItem.icon","s"))}${li("heart","Badge","",badge("brand","New"))}${li("gear","Switch","",sw(1))}</div>`)};
