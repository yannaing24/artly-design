/* Box "Analytics", the two screens about posts: All posts (ANL-02) and One post (ANL-03). Free mock screens (drafts), 2026-12-07.
   The box, its map (ANL_LINES: PROF-14 > ANL-01 > ANL-02 > ANL-03) and the pieces (anPeriod, anStat, anHd) are in 70-analytics.js: this file calls them and copies none.
   Real parts: Top bar, Chip, Card, Badge, Button, Stat card, Post stats row (anpMini and anpRow draw them), Chart, Split bar, Source bars. New pieces of this file are drafts with the prefix anp (data-draft). Layout: the .anp- block at the end of engine/app.css. */

/* ---- sample: Kofi Mensah's posts of the last 30 days, best first. spark: views per day since the post, for the small line ---- */
const ANP_POSTS=[
 {pic:"art01",text:"Sunrise over the gorge",date:"Dec 1",views:"18.4K",likes:"2.1K",saves:"342",spark:[3,10,7,5,4,3,3,2]},
 {pic:"art06",text:"The quiet path. Painted over three evenings.",date:"Dec 4",views:"12.4K",likes:"1.2K",saves:"198",spark:[2,8,6,4,3,2]},
 {pic:"cover01",text:"River valley, early morning",date:"Nov 24",views:"9.8K",likes:"860",saves:"154",spark:[4,7,5,4,3,3,2,2]},
 {pic:"art11",text:"Wheat fields at the end of summer",date:"Nov 20",views:"7.6K",likes:"640",saves:"96",spark:[5,6,4,3,3,2,2,2]},
 {pic:"art12",text:"Lily pond study. Layered file inside.",date:"Nov 27",views:"4.2K",likes:"610",saves:"230",lock:1,spark:[3,5,4,3,2,2,2,1]},
 {pic:"art07",text:"The wave, a copy study",date:"Nov 16",views:"3.9K",likes:"410",saves:"88",spark:[4,5,3,2,2,2,1,1]},
 {pic:"art05",text:"Storm under the summit. Brush pack.",date:"Nov 12",views:"2.8K",likes:"380",saves:"140",lock:1,spark:[3,4,3,2,2,1,1,1]}];

/* ---- drafts of this file (not in the storybook) ---- */
/* Post stats row: the real part (components/4G-poststatsrow.js, 2026-12-07; its sparkline is inside it). big: its size lg, the best post */
const anpRow=(p,big=0)=>postStatsRow(p,{size:big?"lg":"md"});
/* the best post of the period: the real Card with a brand Badge and a short line, then the larger row */
const anpBest=p=>`<div class="anp-best">${card(`<div class="anp-bhd">${badge("brand","Best post","starFill")}<small class="anp-up"${t({fg:"plt.green.strong.1"})}>${anArrow(1)}2.3× your usual views</small></div>${anpRow(p,1)}`)}</div>`;
/* the line over the list: how many posts, and the sort choice (the real ghost Button, small, with the sort icon) */
const anpSortRow=(n,by)=>`<div class="anp-sort"><span${t({fg:"text.subtle"})}>${n} posts in 30 days</span>${btn("ghost",by,"default","","sm","sort")}</div>`;

/* the small numbers of one post: the real Stat card (components/4F-statcard.js), size sm (label and number only) */
const anpMini=(label,value)=>statCard(label,value,"",{size:"sm"});

/* Heatmap: "Best time to post". 7 rows (Mon to Sun) by 8 slots of 3 hours (0, 3 ... 21). Each cell has one of 5 steps, from very quiet to deep violet,
   by how many followers are active then. best: [row, slot], drawn with a ring. Under it a legend from Less to More. UI level (data-ui), not a component: components/90-kept-at-ui-level.js */
const ANP_DAYS7=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],ANP_SLOTS=[0,3,6,9,12,15,18,21];
const ANP_STEPS=["text.subtle@14","plt.violet.strong.1@30","plt.violet.strong.1@52","plt.violet.strong.1@76","plt.violet.strong.1"];
const anpHeat=(rows,best)=>{const lab=x=>`<small${t({fg:"text.subtle"})}>${x}</small>`,on=(i,j)=>best[0]==i&&best[1]==j;
 const cells=rows.map((r,i)=>lab(ANP_DAYS7[i])+r.map((v,j)=>`<i class="${on(i,j)?"best":""}"${t({bg:ANP_STEPS[v],bd:on(i,j)?"text.default":null})}></i>`).join("")).join("");
 return `<div class="anp-hm" data-ui="Heatmap"><div class="anp-hgrid">${cells}<span></span>${ANP_SLOTS.map(lab).join("")}</div>`
  +`<div class="anp-hleg"><small${t({fg:"text.subtle"})}>Less</small>${ANP_STEPS.map(k=>`<i${t({bg:k})}></i>`).join("")}<small${t({fg:"text.subtle"})}>More</small></div></div>`};

/* ---- layout pieces (real parts inside) ---- */
/* a page of these screens: status bar, the real Top bar with back, then the content */
const anpScreen=(title,body)=>screen(`<div class="anp-page">${sb("text.default")}${topbar(title,"back")}${body}</div>`);
/* the head of One post: the picture, smaller than in a post, with the caption and the day */
const anpHead=p=>`<div class="anp-head"><span class="anp-pic"${t({bg:"surface.overlay"})}><img src="${IMG[p.pic]}" alt=""></span><span class="anp-htx"><b>${p.text}</b><small${t({fg:"text.subtle"})}>Posted ${p.date} · 9:12 AM</small><small${t({fg:"text.subtle"})}>Free post · 7 days ago</small></span></div>`;
/* the five numbers of one post: two Stat cards with the change against the artist's usual post, then three small ones */
const anpStats=()=>`<div class="anp-stats">${anStat("Views","18.4K","+32%",{on:1})}${anStat("Likes","2.1K","+41%")}${anpMini("Comments","186")}${anpMini("Reposts","94")}${anpMini("Saves","342")}</div>`;
/* views per day since the post (Dec 1 to Dec 7): they add up to 18.4K */
const ANP_DAYS=[6.2,4.1,2.9,2.0,1.4,1.0,0.8];
const anpViews=()=>card(anHd("Views per day","Since Dec 1")+chartLine(ANP_DAYS,{fmt:v=>v?v+"K":"0",x:["Dec 1","Dec 4","Dec 7"],mark:"800 today",h:104}));
/* where the views came from, and under a thin line who saw it (followers or not), in one Card */
const anpReach=()=>card(anHd("Where people came from","18.4K views")+sourceBars([["Home",52],["Profile",21],["Search",15],["Shared",12]])
 +`<div class="anp-who"${t({bd:"border.soft"})}>${splitBar([["Followers",11800],["Not followers",6600]])}</div>`);

/* ANL-07, Audience: when followers are active (step 0 to 4, Mon to Sun, slots 0 to 21), where the fans are, new or returning */
const ANP_ACTIVE=[[0,0,1,1,2,2,3,2],[0,0,1,1,2,2,3,2],[0,0,1,2,2,2,3,3],[0,0,1,1,2,3,3,2],[1,0,1,1,2,2,3,3],[1,0,0,2,3,3,3,3],[1,0,0,2,3,3,4,3]];
const anpWhen=()=>card(`<div class="anp-hhd"><span><b>Best time to post</b><small${t({fg:"text.subtle"})}>Followers online, in your time</small></span>${badge("brand","Best: Sun 18–21","starFill")}</div>${anpHeat(ANP_ACTIVE,[6,6])}`);
const anpWhere=()=>card(anHd("Where your fans are","Top 5 countries")+sourceBars([["United States",28],["United Kingdom",12],["Germany",9],["Brazil",7],["Japan",6]],"long"));
const anpNew=()=>card(anHd("New vs returning","People who saw your posts")+splitBar([["New",21400],["Returning",14900]]));
/* ANL-07 is a branch from ANL-01 in the map of 70-analytics.js. Until that entry is there, this file adds it, so the build passes in any order. */
if(!ANL_LINES.some(l=>JSON.stringify(l).includes('"ANL-07"')))ANL_LINES[0].branches=[...(ANL_LINES[0].branches||[]),{at:"ANL-01",label:"tap Audience",steps:["ANL-07"]}];

sheetScreens("analytics",[
flowScreen("ANL-02","Dashboard, all posts",[
  "Opens from All posts on ANL-01, with the same period. The chips change the list and every number.",
  "The sort button switches Best first (most views) and Newest first. The top card is the best post of the period.",
  "A tap on a row or on the top card opens that post (ANL-03). The lock marks a subscriber-only post."],
 anpScreen("All posts",anPeriod()+anpBest(ANP_POSTS[0])+anpSortRow(14,"Best first")+`<div class="anp-list">${ANP_POSTS.slice(1,6).map(p=>anpRow(p)).join("")}</div>`)),
flowScreen("ANL-03","Dashboard, one post",[
  "Opens from a row of ANL-02. The numbers count from the day of the post; the change compares with the artist's usual post.",
  "A tap on Views or Likes shows it in the chart (the violet edge). A tap on the picture opens the post itself (POST-01).",
  "Shared: views from links outside Artly."],
 anpScreen("Post stats",anpHead(ANP_POSTS[0])+anpStats()+`<div class="anp-cards">${anpViews()}${anpReach()}</div>`)),
flowScreen("ANL-07","Dashboard, audience",[
  "Opens from ANL-01, with the same period. The chips change every number.",
  "Heatmap: 3-hour slots in the artist's own time. The ring and the badge mark the busiest slot.",
  "Countries come from the phone's region; only the top 5 show."],
 anpScreen("Audience",anPeriod()+`<div class="anp-cards">${anpWhen()}${anpWhere()}${anpNew()}</div>`))]);
