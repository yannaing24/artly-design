/* Nav bar (Molecules). */
COMPS.push("navbar");
const NAVI=[["home","Home"],["search","Search"],["bell","Inbox"],["user","Profile"]];
const navbar=on=>`<div class="nav" data-c="Nav bar"${t({bg:"navBar.bg",bd:"navBar.border"})}>${NAVI.map(([n,s],i)=>`<span${t({fg:i==on?"navBar.text.active":"navBar.text.default"})}>${ic(n,i==on?"navBar.icon.active":"navBar.icon.default")}${s}</span>`).join("")}</div>`;
KIT.push(["Nav bar","The bottom bar with four tabs. The active tab takes the brand color: navBar.icon.active with navBar.text.active.",()=>navbar(0)]);
PAGES.navbar={level:"Molecules",title:"Nav bar",desc:kitDesc("Nav bar"),on:()=>null,base:1,
  props:[{k:"tab",label:"Active tab",opts:["1","2","3","4"],sample:1}],
  render:p=>`<div style="width:320px">${navbar(+p.tab-1)}</div>`,states:[],
  notes:{color:"The bar is navBar.bg with a top line navBar.border. Tabs are navBar.icon and navBar.text, default or active.",spacing:"8 at the sides (navBar.padding.x), 8 above, 20 below for the home indicator.",type:"type.caption at weight 500.",radius:"None: it runs edge to edge."},
  gallery:()=>kv("Tabs",`<div style="width:320px">${navbar(0)}</div>`)};
