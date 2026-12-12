/* Nav bar (Molecules): the floating pill with four Nav items (components/1D-navitem.js), and the flat round + button next to it. The calm look picked by the designer (2026-12-07, it was variant B). */
COMPS.push("navbar");
const NAVI=["home","search","bell"];
/* the pill: navBar.bg with the violet tint navBar.tint over it (two layers: a mix of two colors cannot be one token), a faint light at its top (navBar.light) and a top edge (navBar.edge). navV and navSt are in 1D-navitem.js. */
const navPill=()=>navSt(`background:linear-gradient(180deg,${navV("navBar.light")},transparent 70%),linear-gradient(${navV("navBar.tint")},${navV("navBar.tint")}),${navV("navBar.bg")};box-shadow:inset 0 1px 0 ${navV("navBar.edge")}`,["Fill: navBar.bg","Fill: navBar.tint","Fill: navBar.light","Line: navBar.edge"]);
/* the + button: flat and round, the same tint as the pill, a white +. No gradient, no glow. st: default or pressed */
const navAdd=st=>`<span class="add"${navSt(`background:linear-gradient(${navV("navBar.tint")},${navV("navBar.tint")}),${navV("navBar.add.bg."+st)}`,["Fill: navBar.add.bg."+st,"Fill: navBar.tint"])}>${ic("plus","navBar.add.icon","l")}</span>`;
/* navbar(active tab 0 to 3, unread, pressed). The fourth tab is the user's own avatar. unread: 1 shows the dot on the bell. press: the tab under the finger (0 to 3), 4 for the + button, -1 for none. Each tab is a Nav item. */
const navbar=(on=0,unread=0,press=-1)=>`<div class="nav" data-c="Nav bar"><div class="grp"${navPill()}>${[...NAVI,"me"].map((n,i)=>navItem(n,i==on?"active":i==press?"pressed":"default",n=="bell"&&unread)).join("")}</div>${navAdd(press==4?"pressed":"default")}</div>`;
KIT.push(["Nav bar","The floating bar at the bottom: four Nav items (home, search, notifications and the user's avatar) in a pill, with a flat round + button next to it. Only the active item is violet: it glows (gradient.glow).",()=>navbar(0,1)]);
const NAVTABS=["home","search","notifications","profile"];
/* which nav item an element belongs to (0 to 3), 4 for the + button, -1 for none. */
const navHit=el=>{if(el.closest(".nav .add"))return 4;const it=el.closest(".nav .it");return !it||it.classList.contains("sb-quiet")?-1:[...it.parentElement.children].indexOf(it)};
PAGES.navbar={level:"Molecules",title:"Nav bar",desc:kitDesc("Nav bar"),on:()=>null,base:1,
  /* one block. "Which tab is active" and the dot on the bell are picks (sample). The states of an item are on the Nav item page. The + button pressed is the one state of the bar (one more token row). */
  props:[{k:"tab",label:"Active tab",opts:NAVTABS,sample:1},{k:"dot",label:"Bell",opts:["unread","no news"],sample:1},{k:"state",label:"+ button",opts:["default","pressed"]}],
  render:p=>`<div style="padding:var(--unit-6)">${navbar(NAVTABS.indexOf(p.tab),p.dot=="unread",p.state=="pressed"?4:p.press==null?-1:p.press)}</div>`,states:["default","pressed"],
  /* Playground: the item under the pointer shows its pressed look (p.press), or the + button its pressed state, and a tap on a tab makes it the active one. */
  play:{press:(p,el)=>{const i=navHit(el);return i<0?null:i==4?{state:"pressed"}:{press:i}},
   tap:(p,el)=>{const i=navHit(el);return i<0||i==4?null:{tab:NAVTABS[i]}}},
  notes:{color:"The pill is two layers: navBar.bg with the violet tint navBar.tint over it. A faint violet light fades down from its top (navBar.light), with a top edge navBar.edge. The four tabs are Nav items: their states, glow, icons and the dot on the bell are on the Nav item page. The + button is flat: navBar.add.bg (default, pressed) with the same tint navBar.tint, and a white + (navBar.add.icon).",
   spacing:"6 inside the pill (navBar.padding), no gap between the tabs, 12 between the pill and the + button. Fixed sizes, not tokens: a tab is 66 by 46, the pill is 58 high, the + button is 58 round. The + is 24 (size.icon.lg).",
   type:"No text: the tabs have no labels.",
   radius:"Fully round (radius.control)."},
  usage:["Use it on the main pages only, not on inner pages or tasks.","The active item shows where you are. A tap on an item opens that page.","The dot on the bell shows there is unread news.","The + button next to the bar starts a new post."],
  gallery:()=>kv("Each tab active",`<div style="display:flex;flex-direction:column;gap:var(--unit-8);padding:var(--unit-6)">${[0,1,2,3].map(i=>navbar(i,i!=2)).join("")}</div>`)+kv("A tab pressed",`<div style="padding:var(--unit-6)">${navbar(0,1,1)}</div>`)+kv("The + button pressed",`<div style="padding:var(--unit-6)">${navbar(0,1,4)}</div>`)};
