/* Box "Analytics": the creator dashboard. An artist with a subscription looks at the numbers of all their posts. Free mock screens (drafts), 2026-12-07.
   This file draws ANL-01 (Overview), ANL-04 (Subscribers and earnings) and ANL-05 (No data yet). ANL-02 and ANL-03 (the posts) are drawn in pages/71-analytics-posts.js:
   that file adds its screens to this box with sheetScreens("analytics",[...]) and may call the chart pieces below.
   Real parts: Top bar, Chip, Card, List item, Button, Empty state, Rating summary, Stat card, Chart, Split bar. New pieces are DRAFTS (data-draft), not in the storybook.
   Layout: the .an- block at the end of engine/app.css. Sample numbers: Kofi Mensah (12.4K followers, 4.8 from 212 ratings). */

/* ===== CHART PIECES (drafts). Both analytics files call them. Numbers use tabular figures. Colors are Semantic tokens; soft fills are the same token mixed with transparent.
   Each piece has only the options the ANL screens use (designer, 2026-12-07: "remove unused optional variants"). The box of their cards: pages/72-analytics-components.js. =====
   anPeriod()                     the period choice: the real Chips "7 days", "30 days", "90 days", with 30 days chosen.
   anStat(label, value, change, o) the real Stat card (components/4F-statcard.js): a label, a big number, and the change in a soft pill. change: "+18%" (up, green), "-6%" (down, red), "" (none: o.sub or "No data yet").
                                  o.on: 1 marks the card the chart shows (violet edge). o.ghost: 1 draws the number quiet (no data).
   chartLine(points, o)           the real Chart, kind line (components/4H-chart.js). o.ghost: 1 is its ghost state (no data yet).
   anBars(values, labels, o)      Bar chart: vertical bars from one baseline, rounded tops, every value over its bar. The last bar (now) is violet, the others quiet gray.
                                  o.fmt: how a value is written. o.h: the plot height in px.
   splitBar(parts)                the real Split bar (components/4I-splitbar.js). parts: [["Sketch",74],["Studio",152],["Atelier",42]].
   chartCompare(cur, prev, o)     the real Chart, kind compare (components/4H-chart.js). o.sel: the chosen day, with its tooltip.
   anFunnel(steps)                Funnel: one row per step, a bar that gets shorter and a deeper violet, the number at its end, and the rate between two steps.
                                  steps: [["Views",86200],["Profile visits",9800,"visit the profile"],...]: name, number, and the words after the rate. One line under it: the overall rate of the views.
                                  The bar lengths only show the order of the steps; the numbers and the rates are the data (the real sizes differ too much to draw). */
/* a small arrow, up or down, in the color of the text around it */
const anArrow=up=>`<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${up?"M6 10V2.5M2.75 5.5 6 2.25 9.25 5.5":"M6 2v7.5M2.75 6.5 6 9.75 9.25 6.5"}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
/* the change: a soft pill with an arrow. Up is green (plt.green.strong.1, designer 2026-12-07), down is red, no sign is gray */
const ANUP="plt.green.strong.1";
const anChange=s=>{const up=/^\+/.test(s),down=/^[-−]/.test(s),tok=up?ANUP:down?"text.error":"text.subtle";
 return `<span class="an-chg"${t({bg:tok+"@14",fg:tok})}>${up||down?anArrow(up):""}${s.replace(/^[+\-−]/,"")}</span>`};
const anPeriod=()=>`<div class="an-period">${chips(["7 days","30 days","90 days"],1)}</div>`;
/* the real Stat card (components/4F-statcard.js, 2026-12-07): o.on is its state chosen, o.ghost its state no data */
const anStat=(label,value,change="",o={})=>statCard(label,value,change,{state:o.ghost?"no data":o.on?"chosen":"default",sub:o.sub});
const anBars=(vals,labels,o)=>{const H=o.h,on=vals.length-1,max=Math.max(...vals),fmt=o.fmt;
 return `<div class="an-bars" data-ui="Bar chart"><div class="an-bplot" style="height:${H}px"${t({bd:"border.default"})}>${vals.map((v,i)=>`<span><small${t({fg:i==on?"text.default":"text.subtle"})}>${fmt(v)}</small><i${t({bg:i==on?"plt.violet.strong.1":"text.subtle@22"},`height:${Math.max(2,Math.round((H-22)*v/max))}px`)}></i></span>`).join("")}</div>`
  +`<div class="an-bx">${labels.map((s,i)=>`<small${t({fg:i==on?"text.default":"text.subtle"})}>${s}</small>`).join("")}</div></div>`};
/* violets of the Funnel: brand 600, brand 400, and brand 400 mixed with white (no token of its own: drawn as a mix). The Split bar was drawn with them; it is a real part now (components/4I-splitbar.js) */
const ANSW=["action.brand.strong.default","text.brand"];
const anSw=(i,tok,x="")=>tok||ANSW[i]?t({bg:tok||ANSW[i]},x):` style="${x}background:color-mix(in srgb,var(--text-brand) 40%,var(--text-onColor))" data-t="Fill: text.brand 40% in text.onColor"`;

/* ---- the detailed pieces (ANL-06) ---- */
/* a short number: 86200 -> "86.2K", 41 -> "41" */
const anK=v=>v>=1000?(v/1000).toFixed(1).replace(/\.0$/,"")+"K":String(v);
/* the four violets of the Funnel, light to deep: brand 400 mixed with white (no token of its own), brand 400, brand 600, brand 700 (checked for steps and contrast on the Card) */
const ANFUN=["","text.brand","action.brand.strong.default","action.brand.strong.pressed"];
const anElbow=()=>`<svg viewBox="0 0 12 12" aria-hidden="true"${t({fg:"text.subtle"})}><path d="M3 1.5v4.25a2 2 0 0 0 2 2h5M7.75 5.5 10 7.75 7.75 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const anFunnel=steps=>{const n=steps.length,fmt=anK,a=steps[0][1],z=steps[n-1][1],r=z/a*100,
 k=i=>(1-i*.7/Math.max(1,n-1)).toFixed(3),one=Number((a/z).toPrecision(2)).toLocaleString("en-US");
 return `<div class="an-fun" data-ui="Funnel">${steps.map((p,i)=>(i?`<div class="an-frate">${anElbow()}<b>${(p[1]/steps[i-1][1]*100).toFixed(1)}%</b><span${t({fg:"text.subtle"})}>${p[2]||""}</span></div>`:"")
  +`<div class="an-frow"><span class="an-flbl">${p[0]}</span><span class="an-ftrack"><i${anSw(2,ANFUN[i]||"",`width:calc((100% - 52px) * ${k(i)});`)}></i><b>${fmt(p[1])}</b></span></div>`).join("")}`
  +`<div class="an-fall"${t({bd:"border.default"})}><small${t({fg:"text.subtle"})}>Overall</small><span><b>${(r<.1?r.toFixed(2):r.toFixed(1))}%</b><span${t({fg:"text.subtle"})}> · 1 in ${one} views</span></span></div></div>`};

/* ===== THE MAP OF THE BOX. pages/71-analytics-posts.js may add to these lists with a small exact edit. ===== */
const ANL_LINES=[
 {title:"Look at my numbers",from:"PROF-14",steps:[["ANL-01","tap Dashboard"],["ANL-02","tap All posts"],["ANL-03","tap a post"]],
  branches:[{at:"ANL-01",label:"tap Growth",steps:["ANL-06"]},{at:"ANL-01",label:"tap Audience",steps:["ANL-07"]},{at:"ANL-01",label:"tap Subscribers",steps:["ANL-04"]}]},
];
const ANL_EDGE=["ANL-05"];   /* a new artist, no data yet */
/* ANL-07 (Audience) is drawn in pages/71-analytics-posts.js and is ALREADY in this map: do not add it again. While no file has drawn it, the map leaves it out, so the build passes in any order. */
const ANL_LATER=["ANL-07"];
const anMap=box=>{const have=new Set(box.screens.map(s=>s.id)),keep=x=>{const id=Array.isArray(x)?x[0]:x;return have.has(id)||!ANL_LATER.includes(id)};
 return ANL_LINES.map(l=>({...l,steps:l.steps.filter(keep),branches:(l.branches||[]).map(b=>({...b,steps:b.steps.filter(keep)})).filter(b=>b.steps.length)}))};

/* ===== sample content ===== */
/* earnings per day, the last 30 days (Nov 8 to Dec 7): they add up to $1,284 */
const ANDAILY=[35,36,36,40,29,29,34,33,45,46,38,41,33,35,47,45,50,50,38,43,43,45,58,53,51,52,42,49,56,52];

/* ===== the pieces of the screens (layout only, real parts inside) ===== */
/* a screen of the dashboard: status bar, the real Top bar with back, the period chips, then the content */
const anScreen=(title,body)=>screen(`<div class="an-page">${sb("text.default")}${topbar(title,"back")}${anPeriod()}<div class="an-body">${body}</div></div>`);
/* the head of a chart card: a title and a small line */
const anHd=(title,sub)=>`<div class="an-hd"><b>${title}</b><small${t({fg:"text.subtle"})}>${sub}</small></div>`;
/* the head of a card with one big number: a label, the number and its change. right: something small at the right */
const anKpi=(label,value,change,right="")=>`<div class="an-kpi"><span><small${t({fg:"text.subtle"})}>${label}</small><span class="an-big"><b>${value}</b>${anChange(change)}</span></span>${right}</div>`;
const anChev=()=>ic("chevron","listItem.icon","s");
/* ANL-01: the four numbers, the chart of the chosen one, and the two ways on */
const anStats=()=>`<div class="an-stats">${anStat("Earnings","$1,284","+18%",{on:1})}${anStat("Subscribers","268","+24")}${anStat("Followers","12.4K","+3.1%")}${anStat("Views","86.2K","-6%")}</div>`;
const anTrend=()=>card(anHd("Earnings per day","Nov 8 – Dec 7")+chartLine(ANDAILY,{fmt:v=>"$"+v,x:[[0,"Nov 8"],[10,"Nov 18"],[20,"Nov 28"],[29,"Dec 7"]],mark:"$52 today",h:172}));
/* the ways on: four tiles, two by two. Each is the real List item in a Card */
const anLinks=()=>`<div class="an-tiles">${[["image","All posts","318 posts"],["eye","Growth","vs last period"],["globe","Audience","Who and when"],["lock","Subscribers","268 · $1,284"]].map(([i,a,b])=>card(li(i,a,b),0)).join("")}</div>`;
/* ANL-04: subscribers per plan, earnings by week with the next payout, the rating */
const anMove=(up,n,word)=>`<span${t({fg:up?ANUP:"text.error"})}>${anArrow(up)}<b>${n}</b><em${t({fg:"text.subtle"})}>${word}</em></span>`;
const anSubs=()=>card(anKpi("Subscribers","268","+24",`<span class="an-moves">${anMove(1,41,"new")}${anMove(0,17,"cancelled")}</span>`)+splitBar([["Sketch",74],["Studio",152],["Atelier",42]]));
const anEarn=()=>card(`<div class="an-in">${anKpi("Earnings","$1,284","+18%")}${anBars([286,307,331,360],["Nov 10","Nov 17","Nov 24","This week"],{fmt:v=>"$"+v,h:84})}</div>${li("","Next payout · Dec 15","November earnings, to your bank ··4021",`<b class="an-amt">$1,212</b>`)}`,0);
const anRating=()=>card(rsummary("Subscription rating","4.8","Your subscription","212 ratings"),0);
/* ANL-05: quiet numbers, a ghost of the chart in a Card, and the real Empty state under it */
const anNoStats=()=>`<div class="an-stats">${anStat("Earnings","$0","",{ghost:1})}${anStat("Subscribers","0","",{ghost:1})}${anStat("Followers","3","",{ghost:1,sub:"Since you joined"})}${anStat("Views","0","",{ghost:1})}</div>`;
const anGhost=()=>`<div class="an-ghost">${card(chartLine(null,{ghost:1,h:112}))}${emptyState("image","Your numbers start here","Views, followers and earnings show a day after your first post.",btn("primary","New post","default","","sm"))}</div>`;

/* views per day: this period (Nov 8 to Dec 7, 86.2K in all) and the last period (Oct 9 to Nov 7, 91.7K). Day 18 is Thu, Nov 26: 3,412 against 3,046 (+12%) */
const ANVIEWS=[2948,2970,2960,2910,2770,2580,2490,2550,2670,2840,3020,3060,2960,2820,2680,2560,2630,2890,3412,3190,3170,3050,2870,2730,2660,2670,2820,3030,3140,3150];
const ANVIEWSB=[3194,3110,3010,2870,2740,2760,2870,3010,3160,3250,3190,3050,2930,2830,2810,2930,3090,3160,3046,3220,3120,2980,2910,2910,2990,3170,3330,3360,3350,3350];
/* ANL-06: the comparison of views (a choice of views or followers, the real Chips) and the funnel from views to subscribers */
const anGrowth=()=>card(`<div class="an-hdc"><b>Views per day</b>${chips(["Views","Followers"],0)}</div>`+chartCompare(ANVIEWS,ANVIEWSB,{y:[2400,2800,3200,3600],x:[[0,"Nov 8"],[10,"Nov 18"],[20,"Nov 28"],[29,"Dec 7"]],sel:18,date:"Thu, Nov 26",totals:["86.2K","91.7K"]}));
const anFunCard=()=>card(anHd("From views to subscribers","Last 30 days")+anFunnel([["Views",86200],["Profile visits",9800,"visit the profile"],["Follows",1200,"follow"],["Subscribed",41,"subscribe"]]));

SHEET.push({id:"analytics",title:"Analytics",sub:"The creator dashboard: an artist looks at the numbers of all their posts, subscribers and earnings. Free mock screens.",
 get lines(){return anMap(this)},   /* ANL-02, ANL-03 and ANL-07 are drawn in pages/71-analytics-posts.js */
 groups:[...(ANL_EDGE.length?[{title:"Edge cases",screens:ANL_EDGE}]:[])],
 screens:[
flowScreen("ANL-01","Dashboard, overview",[
  "Opens from Dashboard on your own profile. The period chips change every number and the chart.",
  "A tap on a stat card shows it in the chart; that card gets the violet edge.",
  "The tiles open All posts (ANL-02), Growth (ANL-06), Audience (ANL-07) and Subscribers (ANL-04)."],
 anScreen("Dashboard",anStats()+anTrend()+anLinks())),
flowScreen("ANL-04","Dashboard, subscribers and earnings",[
  "Opens from ANL-01, with the same period. Earnings are after Artly's fee (not decided).",
  "Next payout opens the payout settings (not designed). The rating opens the Reviews tab (PROF-06)."],
 anScreen("Subscribers and earnings",anSubs()+anEarn()+anRating())),
flowScreen("ANL-05","Dashboard, no data yet",[
  "A new artist with no posts. Numbers show from the day after the first post.",
  "New post opens the composer (NEW-01)."],
 anScreen("Dashboard",anNoStats()+anGhost())),
flowScreen("ANL-06","Dashboard, growth",[
  "Opens from Growth on ANL-01. The chips in the card switch the chart between views and new followers.",
  "A tap or a drag on the chart moves the chosen day and its tooltip.",
  "Funnel: the bar lengths only show the order; the numbers and rates are the data."],
 anScreen("Growth",anGrowth()+anFunCard()))
]});
