/* Stat card (Molecules): one number of the creator dashboard: its label, the big number, and its change against the last period in a soft pill.
   Made from the draft "Stat card" of the Analytics screens (anStat in pages/70-analytics.js, anpMini in pages/71-analytics-posts.js); approved for the storybook on 2026-12-07.
   ANL-01, ANL-03 and ANL-05 use it. The small card of ANL-03 is its size sm: the same fill and edge, the label and the number only, no change pill. */
COMPS.push("statcard");
/* statCard(label, value, change, o).
   change: "+18%" (up, green) or "-6%" (down, red). The sign picks the color and is not shown: the arrow says it.
   o.size: "md" (default) or "sm" (label and number only). o.state: "default", "pressed", "chosen" (the card the chart shows: a violet edge) or "no data" (a quiet number and a short line).
   o.sub: the short line of "no data" (default "No data yet"). */
const stcArrow=up=>`<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${up?"M6 10V2.5M2.75 5.5 6 2.25 9.25 5.5":"M6 2v7.5M2.75 6.5 6 9.75 9.25 6.5"}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const stcChange=s=>{const k=/^[-−]/.test(s)?"down":"up";return `<span class="stc-chg"${t({bg:`statCard.change.${k}.bg`,fg:`statCard.change.${k}.text`})}>${stcArrow(k=="up")}${s.replace(/^[+\-−]/,"")}</span>`};
const statCard=(label,value,change="",o={})=>{const sm=o.size=="sm",st=o.state||"default",nd=st=="no data";
 return `<div class="stc${sm?" sm":""}" data-c="Stat card"${t({bg:st=="pressed"?"statCard.bg.pressed":"statCard.bg.default",fg:"statCard.text",bd:st=="chosen"?"statCard.border.chosen":"statCard.border.default"})}>`
  +`<small${t({fg:"statCard.text.subtle"})}>${label}</small><b${nd?t({fg:"statCard.text.subtle"}):""}>${value}</b>`
  +(sm?"":nd||!change?`<span class="stc-none"${t({fg:"statCard.text.muted"})}>${o.sub||"No data yet"}</span>`:stcChange(change))+`</div>`};
/* the sample cards of the page, at their width on a 390 screen: md 173 (two across, ANL-01), sm 114 (three across, ANL-03) */
const STCDEMO={up:["Earnings","$1,284","+18%"],down:["Views","86.2K","-6%"],"no data":["Subscribers","0",""],sm:["Saves","342",""]};
const stcOne=(st="default",ch="up",size="md")=>{const [l,v,c]=size=="sm"?STCDEMO.sm:st=="no data"?STCDEMO["no data"]:STCDEMO[ch];
 return `<div style="width:${size=="sm"?114:173}px">${statCard(l,v,c,{size,state:st})}</div>`};
KIT.push(["Stat card","One number of the dashboard: its label, the big number, and its change against the last period in a soft pill (up green, down red). Chosen: a violet edge, the card the chart shows. No data: a quiet number and a short line. Size sm: label and number only.",()=>`<div style="display:flex;gap:var(--unit-3);align-items:flex-start">${stcOne("chosen")}${stcOne("default","down")}${stcOne("default","up","sm")}</div>`]);
PAGES.statcard={level:"Molecules",title:"Stat card",desc:kitDesc("Stat card"),on:()=>null,base:1,
  /* one block: the card has no kinds. Chosen and no data are states. Change (up or down) and Size are plain pickers (sample:1), so they make no blocks.
     The small card has no states: it is not tapped. */
  props:[{k:"state",label:"State",opts:["default","pressed","chosen","no data"],only:{pressed:{size:["md"]},chosen:{size:["md"]},"no data":{size:["md"]}}},
   {k:"change",label:"Change",opts:["up","down"],sample:1,only:{down:{size:["md"]}}},
   {k:"size",label:"Size",opts:["md","sm"],sample:1}],
  render:p=>stcOne(p.state||"default",p.change||"up",p.size||"md"),states:["default","pressed","chosen","no data"],
  /* Playground: a card shows pressed while the pointer is down; a tap chooses it (the chart then shows its number), a second tap lets it go.
     On a screen one card is always chosen. A small card and a card with no data do not play. */
  play:{press:p=>p.size=="sm"||p.state=="no data"?null:{state:"pressed"},
   tap:p=>p.size=="sm"||p.state=="no data"?null:{state:p.state=="chosen"?"default":"chosen"}},
  notes:{color:"The card is statCard.bg.default with the line statCard.border.default. Pressed: statCard.bg.pressed. Chosen: the line is statCard.border.chosen (violet). The label is statCard.text.subtle, the number statCard.text. The change: statCard.change.up (green, plt.green.strong.1) or statCard.change.down (red), the text and the same color at 14% as the fill. No data: the number is statCard.text.subtle, the short line statCard.text.muted. A tap chooses the card: the chart under it shows that number.",
   spacing:"md: 16 at the sides and the bottom (statCard.md.padding), 12 on top (unit.3, the small label sits a little higher), 4 between the lines (statCard.md.gap). sm: 12 and 10 (statCard.sm.padding.x, .y), 2 between the lines (statCard.sm.gap). The pill: 2 above and below, 8 at the right, 6 on the arrow side (statCard.change.padding.x, .y); 2 after the arrow (statCard.change.gap). Its width comes from the grid of the screen.",
   type:"Label type.label.sm at 500. Number md: type.heading.lg at 700, tabular figures. Number sm: type.title.md at 700. Change: type.caption at 600, the arrow 12. No data line: type.caption.",
   radius:"The card has the container corner (radius.container, 20). The pill is fully round (radius.control)."},
  usage:["Use it for one number on a dashboard, like views or new followers.","Md: the number with its change since the last period. Sm: the label and the number only.","Chosen: the card the chart shows. A tap on a card picks it.","No data: there are no numbers yet."],
  gallery:()=>kv("Change up, down, and chosen",`<div class="kr" style="align-items:flex-start">${kl("up",stcOne("default","up"))}${kl("down",stcOne("default","down"))}${kl("chosen",stcOne("chosen","up"))}</div>`)
   +kv("No data, and the short line of a number that has started",`<div class="kr" style="align-items:flex-start">${kl("no data",stcOne("no data"))}${kl("since you joined",`<div style="width:173px">${statCard("Followers","3","",{state:"no data",sub:"Since you joined"})}</div>`)}</div>`)
   +kv("Size sm: three across, under two md cards (ANL-03)",`<div style="width:358px;display:grid;grid-template-columns:repeat(6,1fr);gap:var(--unit-2)"><div style="grid-column:span 3">${statCard("Views","18.4K","+32%",{state:"chosen"})}</div><div style="grid-column:span 3">${statCard("Likes","2.1K","+41%")}</div>${[["Comments","186"],["Reposts","94"],["Saves","342"]].map(([l,v])=>`<div style="grid-column:span 2">${statCard(l,v,"",{size:"sm"})}</div>`).join("")}</div>`)};
