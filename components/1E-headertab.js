/* Header tab (Atoms): one tab of Header tabs. The designer (2026-12-07): a piece of a bigger part that has its own states is its own atom. Two kinds, the kinds of Header tabs:
   BIG: a big word, like For you on Home. Default or active.
   LINE: a small word that shares the row, with a line under it when it is open, like Posts on the Artist profile. Default, pressed or active. It may carry a small lock (Subscribers).
   Its tokens came with Header tabs, so they are named headerTabs.* (headerTabs.text.*, headerTabs.line.text.*, headerTabs.line.icon.*, headerTabs.line.underline.active). */
COMPS.push("headertab");
/* headerTab(word, state, o). o.kind:"line" the line kind, big is the default. o.lock: 1 shows the small lock (line kind). Only the active line tab has the line under it.
   It is drawn only inside a Header tabs row: the row's CSS gives it its size and spacing.
   o.a (storybook only): more attributes, like class sb-quiet. o.part: 0 leaves out data-c, for the quiet tabs around the one tab on its own page. */
const headerTab=(s,st,o={})=>{const a=(o.a||"")+(o.part===0?"":' data-c="Header tab"');return o.kind=="line"
 ?`<span${a}${t({fg:"headerTabs.line.text."+st,bd:st=="active"?"headerTabs.line.underline.active":""})}>${o.lock?ic("lock","headerTabs.line.icon."+st,"s"):""}${s}</span>`
 :`<b${a}${t({fg:"headerTabs.text."+st})}>${s}</b>`};
/* storybook only: one tab in one state, shown in its row. Only that tab is the part (data-c); the row and the other tabs are quiet context, with no data-c.
   Big: For you is open. The active look is For you, the default look is Following.
   Line: with the lock, the tab is Subscribers; without it, Posts. Active: that tab is open. Default and pressed: another tab is open. */
const htOne=(kind,st,lock=1)=>{if(kind!="line")return headerTabs(HTBIG,0,0,{focus:st=="active"?0:1,solo:1});
 const f=lock?1:0;return headerTabs(HTLINE,st=="active"?f:1-f,0,{kind:"line",lock:1,press:st=="pressed"?f:-1,focus:f,solo:1})};
KIT.push(["Header tab","One tab of Header tabs. Two kinds. Big: a big word, default or active. Line: a small word that shares the row, default, pressed or active, with a line under it when it is open; it may carry a small lock.",()=>`<div style="width:390px">${htOne("line","active")}</div>`]);
PAGES.headertab={level:"Atoms",title:"Header tab",desc:kitDesc("Header tab"),on:()=>null,base:1,
  /* two blocks, the two kinds. The states are rows of each block. Lock only picks the tab (Subscribers has the lock, Posts has not): no blocks, no rows. */
  props:[{k:"kind",label:"Kind",opts:["big","line"]},{k:"state",label:"State",opts:["default","pressed","active"]},{k:"lock",label:"Lock",opts:["on","off"],sample:1,when:["line"]}],
  render:p=>`<div style="width:390px">${htOne(p.kind,p.state||"default",p.lock!="off")}</div>`,states:[],
  /* Playground: a tap opens the tab, and a second tap closes it, so it can be tried again. Line: the tab shows its pressed look while the finger is on it (not when it is open). */
  play:{press:p=>p.kind=="line"&&p.state!="active"?{state:"pressed"}:null,tap:p=>({state:p.state=="active"?"default":"active"})},
  notes:{color:"Big: headerTabs.text.active (text.default) when open, else headerTabs.text.default (text.muted). Line: each state has its own word and lock token: headerTabs.line.text.default (text.muted), .pressed (text.subtle), .active (text.default), and headerTabs.line.icon.* for the lock. The open line tab has a line under it, headerTabs.line.underline.active (text.default).",
   spacing:"Big: no spacing of its own; the row sets the gap. Line: 12 above and below the word (headerTabs.line.tab.padding.y), 4 between the lock and the word (headerTabs.line.tab.gap). It is as wide as its word plus an equal share of the row. The line under it is 2 (stroke.strong). The lock is 16 (size.icon.sm). A tap opens its page.",
   type:"Big: type.heading.md at weight 700. Line: type.label.md at weight 500, 20 high. One line.",
   radius:"None."},
  usage:["Use it only inside Header tabs.","Big: a main tab at the top of Home, like For you. Line: a small tab of a profile, like Posts.","Active: the open tab. Only one tab is active.","Lock: a line tab with posts for subscribers only."],
  gallery:()=>kv("Big: default and active",`<div style="width:390px">${htOne("big","default")}${htOne("big","active")}</div>`)
   +kv("Line: default, pressed and active, with the lock",`<div style="width:390px;display:flex;flex-direction:column;gap:var(--unit-4)">${["default","pressed","active"].map(s=>htOne("line",s)).join("")}</div>`)};
