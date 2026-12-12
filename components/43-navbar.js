/* Nav bar (Molecules): the floating pill with four icon tabs, and the glowing + button next to it. */
COMPS.push("navbar");
const NAVI=["home","search","bell"];
/* navbar(active tab 0 to 3, unread, pressed tab). The fourth tab is the user's own avatar. unread: 1 shows the dot on the bell. press: the tab under the finger, -1 for none. */
const navItemBg=(i,on,press)=>t({bg:i==on?"navBar.item.bg.active":i==press?"navBar.item.bg.pressed":null});
const navIconTok=(i,on,press)=>"navBar.icon."+(i==on?"active":i==press?"pressed":"default");
const navbar=(on=0,unread=0,press=-1)=>`<div class="nav" data-c="Nav bar"><div class="grp"${t({bg:"navBar.bg",bd:"navBar.border"})}>${NAVI.map((n,i)=>`<span class="it"${navItemBg(i,on,press)}>${ic(i==on?n+"Fill":n,navIconTok(i,on,press),"l")}${n=="bell"&&unread?`<i class="dot"${t({bg:"navBar.dot"})}></i>`:""}</span>`).join("")}<span class="it"${navItemBg(3,on,press)}>${avatar(PEOPLE[0].av,"sm")}</span></div>${ibtn("plus","glow","default","lg")}</div>`;
/* storybook only: one nav item in one state (default, pressed, active), shown in its place. The item is in focus (data-focus): only its tokens are marked. The rest of the bar is quiet. */
const navItem=st=>`<div class="nav" data-c="Nav bar"><div class="grp"${t({bg:"navBar.bg",bd:"navBar.border"})}><span class="it" data-focus${navItemBg(0,st=="active"?0:-1,st=="pressed"?0:-1)}>${ic(st=="active"?"homeFill":"home","navBar.icon."+st,"l")}</span>${["search","bell"].map(n=>`<span class="it sb-quiet">${ic(n,"navBar.icon.default","l")}</span>`).join("")}<span class="it sb-quiet">${avatar(PEOPLE[0].av,"sm")}</span></div></div>`;
KIT.push(["Nav bar","The floating bar at the bottom: home, search, notifications and the user's avatar, with the glowing + button next to it. A nav item has three states: default, pressed and active. Only the active one is purple: navBar.item.bg.active.",()=>navbar(0,1)]);
const NAVTABS=["home","search","notifications","profile"];
/* which nav item an element belongs to (0 to 3), -1 for none. The quiet items of a "nav item" block do not count. */
const navHit=el=>{const it=el.closest(".nav .it");return !it||it.classList.contains("sb-quiet")?-1:[...it.parentElement.children].indexOf(it)};
PAGES.navbar={level:"Molecules",title:"Nav bar",desc:kitDesc("Nav bar"),on:()=>null,base:1,
  /* the blocks: the whole bar, then the three states of one nav item. "Which tab is active" and the dot on the bell are picks of the bar block, not variants. */
  props:[{k:"show",label:"Show",opts:["nav bar","nav item, default","nav item, pressed","nav item, active"]},{k:"tab",label:"Active tab",opts:NAVTABS,sample:1,when:["nav bar"]},{k:"dot",label:"Bell",opts:["unread","no news"],sample:1,when:["nav bar"]}],
  render:p=>`<div style="padding:var(--unit-6)">${p.show=="nav bar"?navbar(NAVTABS.indexOf(p.tab),p.dot=="unread",p.press==null?-1:p.press):navItem(p.show.split(", ")[1])}</div>`,states:[],
  /* Playground: in the bar, the item under the pointer shows its pressed look (p.press), and a tap makes it the active one. In the blocks of one nav item, that item is pressed, and a tap turns it active and back. */
  play:{press:(p,el)=>{const i=navHit(el);return i<0?null:p.show=="nav bar"?{press:i}:{show:"nav item, pressed"}},
   tap:(p,el)=>{const i=navHit(el);return i<0?null:p.show=="nav bar"?{tab:NAVTABS[i]}:{show:p.show=="nav item, active"?"nav item, default":"nav item, active"}}},
  notes:{color:"The pill is navBar.bg with a line navBar.border. A nav item has no fill at rest. Pressed, its fill is navBar.item.bg.pressed. Active, it is navBar.item.bg.active. Every state has its own icon token: navBar.icon.default and navBar.icon.pressed (both icon.muted), and navBar.icon.active, which uses the filled drawing. The dot on the bell is navBar.dot, with a ring in navBar.bg. The + button is the Icon button in its glow look.",
   spacing:"6 inside the pill (navBar.padding), 4 between the tabs (navBar.gap), 12 between the pill and the + button. A tab is a fixed 54 by 44, not a token. Icons are 24 (size.icon.lg). The avatar is avatar.sm.size. The dot is 8.",
   type:"No text: the tabs have no labels.",
   radius:"Fully round (radius.control)."},
  usage:["Use it on the main pages. It floats at the bottom, with the new post button next to it.", "Active: the tab of the page you are on. One at a time.", "Pressed: the tab under the finger.", "The dot on the bell shows there is something new.", "The last tab is the person's own photo."],
  gallery:()=>kv("Each tab active",`<div style="display:flex;flex-direction:column;gap:var(--unit-8);padding:var(--unit-6)">${[0,1,2,3].map(i=>navbar(i,i!=2)).join("")}</div>`)+kv("A tab pressed",`<div style="padding:var(--unit-6)">${navbar(0,1,1)}</div>`)};
