/* Header tabs (Molecules): text tabs at the top of a screen. Two kinds:
   BIG: big text tabs, like For you and Following on Home. A tab is default or active.
   LINE (designer, 2026-12-07, it was the draft "Line tabs" of the Artist profile): small tabs that share the row, with a line under the open one. A tab is default, pressed or active, and one tab may carry a small lock.
   Each tab is its own part, Header tab (components/1E-headertab.js): its states and tokens are on its page. */
COMPS.push("headertabs");
/* headerTabs(list of names, the active one, pinned, o). pinned: 1 when the page under the tabs is scrolled. The tabs then stay at the top, on a band in the page color, and the page scrolls under them.
   o.kind: "line" draws the line kind; big is the default. Line kind only: o.lock is the place of the tab with the small lock (Subscribers on the profile), o.press the place of a tab that is pressed.
   o.focus (storybook only): the place of one tab; the other tabs are quiet (sb-quiet). o.solo (storybook only, the Header tab page): only that tab is a part (data-c), the row and the other tabs are context. */
const headerTabs=(list,on=0,pinned=0,o={})=>{const c=o.solo?"":' data-c="Header tabs"',x=i=>({a:o.focus==null||i==o.focus?"":' class="sb-quiet"',part:o.solo&&i!=o.focus?0:1});
 return o.kind=="line"
 ?`<div class="htabs line"${c}${t({bg:pinned?"headerTabs.line.bg":"",bd:"headerTabs.line.divider"})}>${list.map((s,i)=>headerTab(s,i==on?"active":i==o.press?"pressed":"default",{kind:"line",lock:i==o.lock,...x(i)})).join("")}</div>`
 :`<div class="htabs"${c}${pinned?t({bg:"headerTabs.bg"}):""}>${list.map((s,i)=>headerTab(s,i==on?"active":"default",x(i))).join("")}</div>`};
/* the sample tabs of the page: the two of Home, and the four of the Artist profile (Subscribers has the lock) */
const HTBIG=["For you","Following"],HTLINE=["Posts","Subscribers","About","Reviews"];
/* which tab an element belongs to, or null. Quiet tabs count too: a tap on any tab opens it. */
const htHit=el=>el.closest(".htabs>b,.htabs.line>span");
KIT.push(["Header tabs","Text tabs at the top of a screen. Two kinds. Big: big text tabs, like For you and Following on Home; a tab is default or active. Line: small tabs that share the row, with a line under the open one, like Posts, Subscribers, About and Reviews on the Artist profile; a tab is default, pressed or active, and one tab may carry a small lock. Both stay pinned at the top while the page scrolls.",()=>headerTabs(HTBIG,0)]);
PAGES.headertabs={level:"Molecules",title:"Header tabs",desc:kitDesc("Header tabs"),on:()=>null,base:1,
  /* two blocks, the two kinds (designer, 2026-12-07; it was 9 blocks). State: one tab in that state, the other tabs quiet. Active: the open tab. Default and pressed: a tab that is not open (Line: Subscribers when it can be, so its lock shows).
     The open tab and Pinned are picks, not variants: no blocks, no rows. p.at (Playground only): the place of the tab under the finger. */
  props:[{k:"kind",label:"Kind",opts:["big tabs","line tabs"]},{k:"state",label:"State",opts:["default","pressed","active"]},
   {k:"tab",label:"Active tab",opts:HTBIG,sample:1,when:["big tabs"]},{k:"ltab",label:"Open tab",opts:HTLINE,sample:1,when:["line tabs"]},
   {k:"pin",label:"Pinned",opts:["off","on"],sample:1}],
  render:p=>{const line=p.kind=="line tabs",L=line?HTLINE:HTBIG,on=Math.max(0,L.indexOf(line?p.ltab:p.tab)),st=p.state||"default",f=st=="active"?on:p.at!=null?p.at:line?(on==1?0:1):1-on;
   return `<div style="width:390px">${headerTabs(L,on,p.pin=="on"?1:0,line?{kind:"line",lock:1,press:st=="pressed"?f:-1,focus:f}:{focus:f})}</div>`},states:[],
  /* Playground: a tap on any tab opens it, and it becomes the tab in focus (State active). Line: the tab under the finger shows its pressed look while the finger is on it. */
  play:{press:(p,el)=>{const b=htHit(el);if(!b||p.kind!="line tabs")return null;const i=[...b.parentElement.children].indexOf(b);return i==Math.max(0,HTLINE.indexOf(p.ltab))?null:{state:"pressed",at:i}},
   tap:(p,el)=>{const b=htHit(el);return b?{[p.kind=="line tabs"?"ltab":"tab"]:b.textContent,state:"active"}:null}},
  notes:{color:"Each tab is its own part, Header tab: its tokens are listed on its page. Big: the active tab is headerTabs.text.active (text.default), the others headerTabs.text.default (text.muted). Line: every state has its own text and icon token: headerTabs.line.text.default (text.muted), .pressed (text.subtle), .active (text.default), and the same for the lock icon (headerTabs.line.icon.*). The open tab has a line under it, headerTabs.line.underline.active (text.default). A thin line runs under the whole row, headerTabs.line.divider (border.soft). Pinned: when the page is scrolled the tabs stay at the top, on a band in the page color (headerTabs.bg, headerTabs.line.bg), so the page does not show through. At the top of Home there is no band: the corner light shows behind the tabs.",
   spacing:"Big: 16 between the tabs (headerTabs.gap). The row keeps the page edge at the sides (page.padding.x), 8 above and 14 below. Height is not a token: 8 + 24 + 14 = 46. Line: the tabs share the width of the row, each as wide as its word plus an equal share of the rest. 6 at the row sides (headerTabs.line.padding.x), 12 above and below the word (headerTabs.line.tab.padding.y), 4 between the lock and the word (headerTabs.line.tab.gap). The line under the open tab is 2 (stroke.strong) and covers the thin line of the row (1, stroke.default). Height: 12 + 20 + 12 + 2 = 46. The lock is 16 (size.icon.sm). A tap on a tab opens it. On the Artist profile the tabs sit under the name, and pin under the Top bar when the page scrolls.",
   type:"Big: type.heading.md at weight 700, one line. Line: type.label.md at weight 500, one line, 20 high.",
   radius:"None."},
  usage:["Big tabs: the main views of a page, like For you and Following on Home.","Line tabs: the parts of a profile, like Posts, Subscribers, About and Reviews.","Active: the open tab. Only one tab is open at a time.","Pinned: the tabs stay at the top while the page scrolls."],
  gallery:()=>kv("Big tabs",`<div style="width:390px">${headerTabs(HTBIG,0)}${headerTabs(HTBIG,1)}</div>`)+kv("Big tabs, pinned, page scrolled",`<div style="width:390px">${headerTabs(HTBIG,0,1)}</div>`)
   +kv("Line tabs, each tab open",`<div style="width:390px;display:flex;flex-direction:column;gap:var(--unit-4)">${HTLINE.map((s,i)=>headerTabs(HTLINE,i,0,{kind:"line",lock:1})).join("")}</div>`)
   +kv("Line tabs, a tab pressed",`<div style="width:390px">${headerTabs(HTLINE,0,0,{kind:"line",lock:1,press:2})}</div>`)};
