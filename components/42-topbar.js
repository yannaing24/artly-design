/* Top bar (Molecules). */
COMPS.push("topbar");
const topbar=(title,left,right)=>`<div class="top" data-c="Top bar"${t({bg:"topBar.bg",fg:"topBar.text"})}>${left?ibtn(left):""}<b>${title}</b>${right?ibtn(right):""}</div>`;
KIT.push(["Top bar","The bar at the top of a screen, with a title.",()=>topbar("Settings","back","more")]);
PAGES.topbar={level:"Molecules",title:"Top bar",desc:kitDesc("Top bar"),on:()=>null,base:1,
  props:[{k:"look",label:"Look",opts:["title only","with back","with actions"],sample:1}],
  render:p=>`<div style="width:320px">${topbar("Settings",p.look=="with back"?"back":"",p.look=="with actions"?"more":"")}</div>`,states:[],
  usage:["Title only: a main page.", "With back: an inner page, back goes one step up.", "With actions: one icon button on the right for page actions."],
  gallery:()=>kv("Looks",`<div style="width:320px;display:flex;flex-direction:column;gap:8px">${topbar("Home","","bell")}${topbar("Settings","back","")}</div>`)};
