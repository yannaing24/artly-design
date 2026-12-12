/* Chart (Molecules): numbers per day on a Card. Two kinds that share the frame, the light grid, the axes and the labels (designer, 2026-12-07, from the "New components for Analytics" box):
   line: one line with a soft area, and today's value in a bubble (ANL-01, ANL-03, ANL-05). States: default, and ghost (no data yet: a quiet dashed line, no labels).
   compare: this period against the last one (a second, dashed line), a legend, and a tooltip on a chosen day (ANL-06). States: default (no day chosen), and chosen.
   The plot is an inline SVG, 324 wide (a Card on a 390 screen). Numbers use tabular figures. Layout: the .cht block in engine/app.css. */
COMPS.push("chart");
let chtN=0;   /* a number for each SVG gradient, so two charts on one page never share an id */
const chtF=v=>Math.round(v*10)/10;
/* a round top for an axis: the first of 1, 2, 2.5, 3, 5, 6, 8, 10 times a power of ten that is at least v */
const chtNice=v=>{const p=Math.pow(10,Math.floor(Math.log10(v||1)));return [1,2,2.5,3,5,6,8,10].map(k=>k*p).find(x=>x>=v)};
/* a smooth line through the points (Catmull-Rom as curves), so the line reads calm */
const chtPath=P=>P.map((c,i)=>{if(!i)return `M${chtF(c[0])} ${chtF(c[1])}`;const a=P[i-2]||P[i-1],b=P[i-1],d=P[i+1]||c,k=1/6;
 return `C${chtF(b[0]+(c[0]-a[0])*k)} ${chtF(b[1]+(c[1]-a[1])*k)} ${chtF(c[0]-(d[0]-b[0])*k)} ${chtF(c[1]-(d[1]-b[1])*k)} ${chtF(c[0])} ${chtF(c[1])}`}).join("");
/* a short number: 86200 -> "86.2K" */
const chtK=v=>v>=1000?(v/1000).toFixed(1).replace(/\.0$/,"")+"K":String(v);
/* t() plus one more token set in the style (the ring of a dot is a stroke or a fill, not a color t() knows) */
const chtT=(o,prop,tok,role)=>(COMP[tok]||BAD.add(tok),t(o,`${prop}:var(${vn(tok)})`).replace(/"$/,`|${role}: ${tok}"`));
/* the color of a gradient (its stops take currentColor): a fill, so it is named Fill */
const chtG=tok=>(COMP[tok]||BAD.add(tok),` style="color:var(${vn(tok)})" data-t="Fill: ${tok}"`);
/* the shape of the ghost line (no data yet): part of the ghost state, not data */
const CHT_GHOST=[20,24,22,30,28,34,31,38,36,44,41,48];
/* chartLine(points, o). o.h: the height in px. o.x: x labels, ["Dec 1","Dec 7"] spread evenly, or [[index,"label"],...]. o.fmt: how an axis value is written (v=>"$"+v).
   o.mark: today's value in the bubble. o.ghost: 1 draws the ghost state (points may be null: the part has its own shape). */
const chartLine=(pts,o)=>{const id="cht"+(++chtN),g=o.ghost;pts=pts||CHT_GHOST;const W=324,H=o.h,L=g?0:32,R=g?0:8,T=g?12:38,B=g?12:24,n=pts.length,
 max=chtNice(Math.max(...pts)),ys=[0,max/2,max],fmt=o.fmt,line=g?"chart.series.ghost":"chart.series.default",
 X=i=>L+(W-L-R)*i/(n-1),Y=v=>T+(H-T-B)*(1-v/max),P=pts.map((v,i)=>[X(i),Y(v)]),d=chtPath(P),e=P[n-1],
 xs=(o.x||[]).map((s,i,a)=>Array.isArray(s)?s:[Math.round((n-1)*i/Math.max(1,a.length-1)),s]);
 const grid=`<g${t({ln:"chart.grid"})}>${ys.map(v=>`<line x1="${L}" x2="${W-R}" y1="${chtF(Y(v))}" y2="${chtF(Y(v))}" stroke="currentColor"${v?' stroke-dasharray="2 4"':""}/>`).join("")}</g>`;
 const labels=g?"":`<g class="cht-ax"${t({fg:"chart.text.subtle"})}>${ys.map(v=>`<text x="0" y="${chtF(Y(v)+4)}">${fmt(v)}</text>`).join("")}${xs.map(([i,s])=>`<text x="${chtF(X(i))}" y="${H-4}" text-anchor="${i==0?"start":i==n-1?"end":"middle"}">${s}</text>`).join("")}</g>`;
 const area=g?"":`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"${chtG("chart.line.area")}><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient><path d="${d}L${chtF(e[0])} ${chtF(Y(0))}L${chtF(L)} ${chtF(Y(0))}Z" fill="url(#${id})"/>`;
 const end=g?"":`<g${chtT({ln:line},"stroke","chart.dot.ring","Border")}><line x1="${chtF(e[0])}" x2="${chtF(e[0])}" y1="${chtF(e[1])}" y2="${chtF(Y(0))}"${t({ln:"chart.line.guide"})} stroke="currentColor" stroke-dasharray="2 3"/><circle cx="${chtF(e[0])}" cy="${chtF(e[1])}" r="5" fill="currentColor" stroke-width="2"/></g>`;
 return `<div class="cht line${g?" ghost":""}" data-c="Chart" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${grid}${labels}${area}<path d="${d}" fill="none"${t({ln:line})} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${g?' stroke-dasharray="5 6"':""}/>${end}</svg>`
  +(g?"":`<span class="cht-bub"${t({bg:"chart.line.bubble.bg",fg:"chart.line.bubble.text"},`left:${chtF(e[0])}px;top:${chtF(e[1])}px`)}>${o.mark}</span>`)+`</div>`};
/* a small line sample for the legend and the tooltip: solid (this period), or dashed (the last period) */
const chtSwl=k=>`<i class="cht-swl${k?" dash":""}"${t(k?{bd:"chart.compare.previous"}:{bg:"chart.series.default"})}></i>`;
/* the change of the chosen day in the tooltip: a soft pill with an arrow, up green, down red (the same look as the change of Stat card). No change (0) shows as up */
const chtArrow=up=>`<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${up?"M6 10V2.5M2.75 5.5 6 2.25 9.25 5.5":"M6 2v7.5M2.75 6.5 6 9.75 9.25 6.5"}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const chtChange=d=>{const k=d<0?"down":"up";return `<span class="cht-chg"${t({bg:`chart.compare.change.${k}.bg`,fg:`chart.compare.change.${k}.text`})}>${chtArrow(d>=0)}${Math.abs(d)}%</span>`};
/* chartCompare(cur, prev, o). o.y: the axis values (the first is the bottom). o.x: x labels, [[index,"label"],...]. o.totals: ["86.2K","91.7K"] in the legend.
   o.sel: the chosen day (an index), with o.date for the tooltip. No o.sel: the default state, no day chosen. The room of the tooltip stays, so the chart does not move when a day is chosen. */
const chartCompare=(cur,prev,o)=>{const id="cht"+(++chtN),W=324,TIP=88,L=34,R=8,T=TIP+14,B=24,H=T+124+B,n=cur.length,
 ys=o.y,lo=ys[0],hi=ys[ys.length-1],fmt=chtK,vf=v=>v.toLocaleString("en-US"),
 s=o.sel,on=s!=null,names=["This period","Last period"],tot=o.totals,
 X=i=>L+(W-L-R)*i/(n-1),Y=v=>T+(H-T-B)*(1-(v-lo)/(hi-lo)),C=cur.map((v,i)=>[X(i),Y(v)]),P=prev.map((v,i)=>[X(i),Y(v)]),dc=chtPath(C),xs=o.x;
 const legend=`<div class="cht-leg">${names.map((nm,k)=>`<span>${chtSwl(k)}<span${t({fg:"chart.text.subtle"})}>${nm}</span><b>${tot[k]}</b></span>`).join("")}</div>`;
 const grid=`<g${t({ln:"chart.grid"})}>${ys.map((v,i)=>`<line x1="${L}" x2="${W-R}" y1="${chtF(Y(v))}" y2="${chtF(Y(v))}" stroke="currentColor"${i?' stroke-dasharray="2 4"':""}/>`).join("")}</g>`;
 const labels=`<g class="cht-ax"${t({fg:"chart.text.subtle"})}>${ys.map(v=>`<text x="0" y="${chtF(Y(v)+4)}">${fmt(v)}</text>`).join("")}${xs.map(([i,q])=>`<text x="${chtF(X(i))}" y="${H-4}" text-anchor="${i==0?"start":i==n-1?"end":"middle"}">${q}</text>`).join("")}</g>`;
 const area=`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"${chtG("chart.compare.area")}><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient><path d="${dc}L${chtF(C[n-1][0])} ${chtF(Y(lo))}L${chtF(L)} ${chtF(Y(lo))}Z" fill="url(#${id})"/>`;
 const lines=`<path d="${chtPath(P)}" fill="none"${t({ln:"chart.compare.previous"})} stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 4" stroke-linecap="round"/><path d="${dc}" fill="none"${t({ln:"chart.series.default"})} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
 let pick="",tip="";
 if(on){const x=X(s),tw=168,tl=Math.max(0,Math.min(W-tw,x-tw/2)),d=Math.round((cur[s]-prev[s])/prev[s]*100);
  pick=`<line x1="${chtF(x)}" x2="${chtF(x)}" y1="${TIP+2}" y2="${chtF(Y(lo))}"${t({ln:"chart.compare.guide"})} stroke="currentColor"/>`
   +`<circle cx="${chtF(x)}" cy="${chtF(P[s][1])}" r="3.5" stroke="currentColor" stroke-width="1.5"${chtT({ln:"chart.compare.previous"},"fill","chart.dot.ring","Fill")}/>`
   +`<circle cx="${chtF(x)}" cy="${chtF(C[s][1])}" r="5" fill="currentColor" stroke-width="2"${chtT({ln:"chart.series.default"},"stroke","chart.dot.ring","Border")}/>`;
  tip=`<div class="cht-tip"${t({bg:"chart.compare.tip.bg",bd:"chart.compare.tip.border"},`left:${chtF(tl)}px;width:${tw}px;height:${TIP}px`)}><div class="cht-tip-hd"><small${t({fg:"chart.text.subtle"})}>${o.date||""}</small>${chtChange(d)}</div>`
   +[0,1].map(k=>`<div class="cht-tip-row">${chtSwl(k)}<span${t({fg:"chart.text.subtle"})}>${names[k]}</span><b>${vf(k?prev[s]:cur[s])}</b></div>`).join("")+`</div>`}
 return `<div class="cht compare" data-c="Chart"${t({fg:"chart.text"})}>${legend}<div class="cht-plot" style="width:${W}px;height:${H}px"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${grid}${labels}${area}${lines}${pick}</svg>${tip}</div></div>`};

/* the sample content of the page: the same numbers as the Analytics screens. Earnings per day, Nov 8 to Dec 7 (ANL-01); views per day since a post (ANL-03);
   views per day, this period and the last (ANL-06). Day 18 is Thu, Nov 26 (+12%); day 5 is Fri, Nov 13 (-7%). */
const CHT_EARN=[35,36,36,40,29,29,34,33,45,46,38,41,33,35,47,45,50,50,38,43,43,45,58,53,51,52,42,49,56,52],CHT_POST=[6.2,4.1,2.9,2.0,1.4,1.0,0.8];
const CHT_NOW=[2948,2970,2960,2910,2770,2580,2490,2550,2670,2840,3020,3060,2960,2820,2680,2560,2630,2890,3412,3190,3170,3050,2870,2730,2660,2670,2820,3030,3140,3150];
const CHT_LAST=[3194,3110,3010,2870,2740,2760,2870,3010,3160,3250,3190,3050,2930,2830,2810,2930,3090,3160,3046,3220,3120,2980,2910,2910,2990,3170,3330,3360,3350,3350];
const CHT_X=[[0,"Nov 8"],[10,"Nov 18"],[20,"Nov 28"],[29,"Dec 7"]];
const CHT_LINES={"earnings":()=>[CHT_EARN,{fmt:v=>"$"+v,x:CHT_X,mark:"$52 today",h:172}],"post views":()=>[CHT_POST,{fmt:v=>v?v+"K":"0",x:["Dec 1","Dec 4","Dec 7"],mark:"800 today",h:104}]},
 CHT_DAYS={"Thu, Nov 26":18,"Fri, Nov 13":5};
const chtOne=(kind,state,data="earnings",day="Thu, Nov 26")=>{const inner=kind=="compare"
  ?chartCompare(CHT_NOW,CHT_LAST,{y:[2400,2800,3200,3600],x:CHT_X,totals:["86.2K","91.7K"],...(state=="chosen"?{sel:CHT_DAYS[day],date:day}:{})})
  :state=="ghost"?chartLine(null,{ghost:1,h:112}):chartLine(...CHT_LINES[data]());
 return `<div style="width:358px">${card(inner)}</div>`};
KIT.push(["Chart","Numbers per day on a Card. Two kinds share the frame, the light grid, the axes and the labels. Line: one line with a soft area and today's value in a bubble; with no data yet it is a quiet dashed ghost. Compare: this period against the last (dashed), with a legend and a tooltip on a chosen day.",()=>chtOne("line","default")]);
PAGES.chart={level:"Molecules",title:"Chart",desc:kitDesc("Chart"),on:()=>null,base:1,
  /* two blocks: the kinds. The states are in the State picker of each block: ghost only for line, chosen only for compare. The sample and the day are picks of the page (sample:1). */
  props:[{k:"kind",label:"Kind",opts:["line","compare"]},
   {k:"state",label:"State",opts:["default","ghost","chosen"],only:{ghost:{kind:["line"]},chosen:{kind:["compare"]}}},
   {k:"data",label:"Sample",opts:Object.keys(CHT_LINES),sample:1,when:["line"]},
   {k:"day",label:"Chosen day",opts:Object.keys(CHT_DAYS),sample:1,when:["compare"]}],
  render:p=>chtOne(p.kind||"line",p.state||"default",p.data,p.day),states:["default","ghost","chosen"],
  /* Playground: a tap on the compare chart chooses a day, a second tap lets it go. The line chart does not play. */
  play:{when:["compare"],tap:p=>({state:p.state=="chosen"?"default":"chosen"})},
  notes:{color:"Both kinds: the grid is chart.grid, the axis labels and the legend names chart.text.subtle, the main line chart.series.default; the ring around a dot is chart.dot.ring (the Card color). Line: the soft area is chart.line.area (fading to nothing), the dashed guide under today's point chart.line.guide, the bubble chart.line.bubble.bg with chart.line.bubble.text. Ghost: the line is chart.series.ghost, dashed, and the whole chart is at 55% (a fixed effect value). Compare: the last period is chart.compare.previous (dashed), its area chart.compare.area, the guide of the chosen day chart.compare.guide, the tooltip chart.compare.tip.bg with chart.compare.tip.border, its change pill up or down (chart.compare.change.*).",
   spacing:"The plot is 324 wide (a Card on a 390 screen); its height is set by the screen (line: 172, 104 or 112 for the ghost). Compare: the legend sits 8 over the plot (chart.gap), and the top 88 of the plot is the room of the tooltip. A tap or a drag on the compare chart moves the chosen day.",
   type:"Axis labels type.caption. Bubble type.caption at 600. Legend type.label.sm, totals at 600. Tooltip: date type.caption, values type.label.sm at 600. Numbers use tabular figures.",
   radius:"The bubble and the change pill are fully round (radius.control). The tooltip has a corner of 12 (unit.3)."},
  usage:["Line: numbers per day, with today's value.","Ghost: there is no data yet.","Compare: this period against the last one.","Chosen: a tap on a day shows its numbers in a tip."],
  gallery:()=>kv("Line: default and ghost",`<div class="kr" style="align-items:flex-start">${kl("default",chtOne("line","default","post views"))}${kl("ghost",chtOne("line","ghost"))}</div>`)
   +kv("Compare: a day chosen, up and down",`<div class="kr" style="align-items:flex-start">${Object.keys(CHT_DAYS).map(d=>kl(d,chtOne("compare","chosen","",d))).join("")}</div>`)};
