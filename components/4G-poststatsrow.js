/* Post stats row (Molecules): one post with its numbers: the thumbnail, the caption, the day, views, likes and saves, and a small sparkline of views per day.
   Made from the draft "Post stats row" of the Analytics screens (anpRow in pages/71-analytics-posts.js); approved for the storybook on 2026-12-07.
   ANL-02 uses it once per post: md in the list, lg for the best post (in a Card). The sparkline stays inside it: it is not a part of its own. */
COMPS.push("poststatsrow");
/* postStatsRow(p, o). p: {pic, text, date, views, likes, saves, spark:[views per day], lock}. pic: a key of IMG, or an address. lock: 1 for a subscriber-only post (a small lock).
   o.size: "md" (default) or "lg" (a larger thumbnail and sparkline, no padding: it sits in a Card). o.state: "default" or "pressed". A tap opens the numbers of that post (ANL-03).
   In a list, two rows have a thin line between them (postStatsRow.divider). */
/* the sparkline: views per day since the post, no axis, 24 high. w: 48 (md) or 60 (lg) */
const psrSpark=(pts,w)=>{const h=24,mx=Math.max(...pts),st=w/(pts.length-1),xy=pts.map((v,i)=>[+(i*st).toFixed(1),+(h-2-(v/mx)*(h-4)).toFixed(1)]);
 return `<svg class="psr-spark" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" aria-hidden="true"${t({ln:"postStatsRow.sparkline"})}><polyline points="${xy.map(p=>p.join(",")).join(" ")}" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"/></svg>`};
const psrNum=(icon,n)=>`<span class="psr-num">${ic(icon,"postStatsRow.icon","s")}${n}</span>`;
const postStatsRow=(p,o={})=>{const lg=o.size=="lg";
 return `<div class="psr${lg?" lg":""}" data-c="Post stats row"${t({bd:"postStatsRow.divider"})}>${o.state=="pressed"?`<i class="psr-press"${t({bg:"postStatsRow.bg.pressed"})}></i>`:""}`
  +`<span class="psr-th"${t({bg:"postStatsRow.thumb.bg"})}><img src="${IMG[p.pic]||p.pic}" alt="">${p.lock?`<u${t({bg:"postStatsRow.lock.bg"})}>${ic("lock","postStatsRow.lock.icon","s")}</u>`:""}</span>`
  +`<span class="psr-tx"><b${t({fg:"postStatsRow.text"})}>${p.text}</b><small${t({fg:"postStatsRow.text.subtle"})}>${p.date}${p.lock?" · Subscribers only":""}</small>`
  +`<span class="psr-nums"${t({fg:"postStatsRow.text.subtle"})}>${psrNum("eye",p.views)}${psrNum("heart",p.likes)}${psrNum("bookmark",p.saves)}</span></span>${psrSpark(p.spark,lg?60:48)}</div>`};
/* the sample posts of the page (the same as on ANL-02). Width on a 390 screen: md 358 (the list), lg 326 (in the Card of the best post). */
const PSRDEMO=[{pic:"art01",text:"Sunrise over the gorge",date:"Dec 1",views:"18.4K",likes:"2.1K",saves:"342",spark:[3,10,7,5,4,3,3,2]},
 {pic:"art06",text:"The quiet path. Painted over three evenings.",date:"Dec 4",views:"12.4K",likes:"1.2K",saves:"198",spark:[2,8,6,4,3,2]},
 {pic:"art12",text:"Lily pond study. Layered file inside.",date:"Nov 27",views:"4.2K",likes:"610",saves:"230",lock:1,spark:[3,5,4,3,2,2,2,1]}];
const psrOne=(size="md",st="default",lock=0)=>`<div style="width:${size=="lg"?326:358}px">${postStatsRow({...PSRDEMO[size=="lg"?0:1],lock},{size,state:st})}</div>`;
KIT.push(["Post stats row","One post with its numbers: the thumbnail, the caption, the day, views, likes and saves, and a small sparkline of views per day. A subscriber-only post has a small lock. md in the list, lg for the best post. A tap opens the numbers of the post.",()=>`<div style="width:358px">${PSRDEMO.slice(1).map(p=>postStatsRow(p)).join("")}</div>`]);
PAGES.poststatsrow={level:"Molecules",title:"Post stats row",desc:kitDesc("Post stats row"),on:()=>null,base:1,
  /* one block: the row has no kinds. Size is a plain picker; Subscribers only is an on / off option of the content (sample:1). */
  props:[{k:"state",label:"State",opts:["default","pressed"]},{k:"size",label:"Size",opts:["md","lg"]},{k:"lock",label:"Subscribers only",opts:["off","on"],sample:1}],
  render:p=>psrOne(p.size||"md",p.state||"default",p.lock=="on"?1:0),states:["default","pressed"],
  /* Playground: the State option has "pressed", so the row shows it while the pointer is down (no hook needed) */
  notes:{color:"No fill at rest: the row sits on the page or in a Card. Pressed: a soft fill behind the row, postStatsRow.bg.pressed. While the picture loads, the thumbnail is postStatsRow.thumb.bg. The caption is postStatsRow.text; the day and the numbers postStatsRow.text.subtle, their icons postStatsRow.icon. The sparkline is postStatsRow.sparkline (violet). A subscriber-only post: a small disc postStatsRow.lock.bg with the lock postStatsRow.lock.icon. Two rows in a list have a thin line between them, postStatsRow.divider. A tap opens the numbers of the post (ANL-03).",
   spacing:"md: 12 above and below (postStatsRow.md.padding.y). lg: no padding, the Card around it gives it. 12 between the thumbnail, the text and the sparkline (postStatsRow.gap). 2 between the lines of text, 4 above the numbers, 12 between the numbers (postStatsRow.nums.gap), 4 between an icon and its number. The pressed fill reaches 8 past the sides. Thumbnail 52 (md) or 64 (lg); sparkline 48 or 60 wide, 24 high; the lock disc 20 with a 12 lock, 4 from the corner.",
   type:"Caption type.body.md at 600, one line, cut with … Day: type.label.sm. Numbers: type.label.sm at 500, tabular figures. The icons are 16 (size.icon.sm).",
   radius:"The thumbnail and the pressed fill have a corner of 12 (unit.3, as the Picture). The lock disc is fully round (radius.full)."},
  usage:["Use it for one post in a list of post numbers.","Md: a row in the list. Lg: the best post, on its own Card.","A tap opens the numbers of that post.","A lock shows a post for subscribers only."],
  gallery:()=>kv("In a list: a thin line between two rows",`<div style="width:358px">${PSRDEMO.slice(1).map(p=>postStatsRow(p)).join("")}</div>`)
   +kv("lg: the best post, in a Card",`<div style="width:358px">${card(postStatsRow(PSRDEMO[0],{size:"lg"}))}</div>`)};
