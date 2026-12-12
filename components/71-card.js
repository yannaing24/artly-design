/* Card (Organisms). */
COMPS.push("card");
const card=(inner,pad=1,x="")=>`<div class="card${pad?" pd":""}" data-c="Card"${t({bg:"card.bg",fg:"card.text",bd:"card.border"},x)}>${inner}</div>`;
KIT.push(["Card","A box that holds content on the page.",()=>card(`<b>Weekly summary</b><p style="margin:6px 0 0"${t({fg:"card.text.subtle"})}>3 new items since Monday.</p>`,1,"width:260px")]);
PAGES.card={level:"Organisms",title:"Card",desc:kitDesc("Card"),on:()=>null,base:1,
  props:[{k:"content",label:"Content",opts:["text","list"],sample:1}],
  render:p=>p.content=="list"?card(li("bell","Notifications","Every day at 9",ic("chevron","listItem.icon","s"))+li("heart","Saved","12 items",badge("brand","New")),0,"width:300px"):card(`<b>Weekly summary</b><p style="margin:6px 0 0"${t({fg:"card.text.subtle"})}>3 new items since Monday.</p>`,1,"width:260px"),
  states:[],
  notes:{color:"card.bg points to surface.overlay, so it stands out from the page (surface.default). The line is card.border.",spacing:"16 inside (card.padding) for text. A list inside has no padding: the rows have their own.",type:"Its content brings its own styles.",radius:"The container corner (radius.container, 20)."},
  usage:["Text: a short block of content, like a summary.", "List: a group of rows that belong together.", "Do not put a card inside a card."],
  gallery:()=>kv("Content",`<div class="kr">${PAGES.card.render({content:"text"})}${PAGES.card.render({content:"list"})}</div>`)};
