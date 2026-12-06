/* Header tabs (Molecules): big text tabs at the top of a screen. */
COMPS.push("headertabs");
/* headerTabs(list of names, the active one, pinned). pinned: 1 when the feed under the tabs is scrolled. The tabs then stay at the top, on a band in the page color, and the posts scroll under them. */
const headerTabs=(list,on=0,pinned=0)=>`<div class="htabs" data-c="Header tabs"${pinned?t({bg:"headerTabs.bg"}):""}>${list.map((s,i)=>`<b${t({fg:i==on?"headerTabs.text.active":"headerTabs.text.default"})}>${s}</b>`).join("")}</div>`;
/* storybook only: one tab in one state (default, active), shown in its row. The tab is in focus (data-focus): only its tokens are marked. The other tab is quiet.
   The row is always "For you" active and "Following" default: the active block marks the first tab, the default block the second. */
const headerTab=st=>`<div class="htabs" data-c="Header tabs">${["For you","Following"].map((s,i)=>`<b${(st=="active")==(i==0)?" data-focus":` class="sb-quiet"`}${t({fg:i==0?"headerTabs.text.active":"headerTabs.text.default"})}>${s}</b>`).join("")}</div>`;
KIT.push(["Header tabs","Big text tabs at the top of a screen, like For you and Following. A tab has two states: default and active. The active tab is headerTabs.text.active, the others headerTabs.text.default. They stay pinned at the top while the feed scrolls.",()=>headerTabs(["For you","Following"],0)]);
PAGES.headertabs={level:"Molecules",title:"Header tabs",desc:kitDesc("Header tabs"),on:()=>null,base:1,
  /* the blocks: the whole row, the row when it is pinned, then the two states of one tab. "Which tab is active" is a pick of the row blocks, not a variant. */
  props:[{k:"show",label:"Show",opts:["header tabs","header tabs, pinned","tab, default","tab, active"]},{k:"tab",label:"Active tab",opts:["For you","Following"],sample:1,when:["header tabs","header tabs, pinned"]}],
  render:p=>`<div style="width:390px">${/^tab/.test(p.show)?headerTab(p.show.split(", ")[1]):headerTabs(["For you","Following"],p.tab=="Following"?1:0,p.show=="header tabs, pinned"?1:0)}</div>`,states:[],
  /* Playground: a tap on a tab makes it the active one. The blocks of one tab do not play. */
  play:{when:["header tabs","header tabs, pinned"],tap:(p,el)=>{const b=el.closest(".htabs>b");return b?{tab:b.textContent}:null}},
  notes:{color:"The active tab is headerTabs.text.active (text.default). The other tabs are headerTabs.text.default (text.muted). The tabs are pinned: when the feed is scrolled they stay under the status bar, on a band in the page color (headerTabs.bg), so the posts do not show through. At the top of the feed there is no band: the corner light shows behind the tabs.",
   spacing:"16 between the tabs (headerTabs.gap). The row keeps the page edge at the sides (page.padding.x), 8 above and 14 below. Height is not a token: 8 + 24 + 14 = 46.",
   type:"type.heading.md at weight 700, one line.",
   radius:"None."},
  gallery:()=>kv("Tabs",`<div style="width:390px">${headerTabs(["For you","Following"],0)}${headerTabs(["For you","Following"],1)}</div>`)+kv("Pinned, feed scrolled",`<div style="width:390px">${headerTabs(["For you","Following"],0,1)}</div>`)};
