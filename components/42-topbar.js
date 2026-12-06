/* Top bar (Molecules). */
COMPS.push("topbar");
const topbar=(title,left,right)=>`<div class="top" data-c="Top bar"${t({bg:"topBar.bg",fg:"topBar.text"})}>${left?ibtn(left):""}<b>${title}</b>${right?ibtn(right):""}</div>`;
KIT.push(["Top bar","The bar at the top of a screen: a title, and an icon button at either side when needed. topBar.bg with topBar.text.",()=>topbar("Settings","back","more")]);
PAGES.topbar={level:"Molecules",title:"Top bar",desc:kitDesc("Top bar"),on:()=>null,base:1,
  props:[{k:"look",label:"Look",opts:["title only","with back","with actions"],sample:1}],
  render:p=>`<div style="width:320px">${topbar("Settings",p.look=="with back"?"back":"",p.look=="with actions"?"more":"")}</div>`,states:[],
  notes:{color:"topBar.bg points to surface.base, so the bar sits on the page. The title is topBar.text.",spacing:"16 at the sides (topBar.padding.x). Height 56, fixed.",type:"type.title.md at weight 700.",radius:"None."},
  gallery:()=>kv("Looks",`<div style="width:320px;display:flex;flex-direction:column;gap:8px">${topbar("Home","","bell")}${topbar("Settings","back","")}</div>`)};
