/* Progress row (Molecules): a slim row that shows something is being sent, like a new post. */
COMPS.push("progressrow");
/* progressRow(picture, text, how far in percent). picture: a key of IMG or an address. */
const progressRow=(pic,s,value=60)=>`<div class="prow" data-c="Progress row"${t({fg:"progressRow.text"})}><span class="prow-pic"><img src="${IMG[pic]||pic}" alt=""></span><span>${s}</span><i class="prow-track"${t({bg:"progressRow.track"})}><i${t({bg:"progressRow.fill"},`width:${value}%`)}></i></i></div>`;
KIT.push(["Progress row","A slim row on top of the feed while a post is sent: a small picture, a short text, and a line at the bottom that fills. It has no fill of its own. It goes away when the work is done.",()=>`<div style="width:390px">${progressRow("art07","Posting…")}</div>`]);
PAGES.progressrow={level:"Molecules",title:"Progress row",desc:kitDesc("Progress row"),on:()=>null,base:1,
  props:[{k:"progress",label:"How far",opts:["just started","half","almost done"],sample:1}],
  render:p=>`<div style="width:390px">${progressRow("art07","Posting…",{"just started":8,half:50,"almost done":92}[p.progress])}</div>`,states:[],
  notes:{color:"The row has no fill of its own: it sits on the page color and blends with it. The text is progressRow.text. The line is progressRow.track, and its done part is progressRow.fill (plt.violet.strong.1: a part with no states takes no action token).",
   spacing:"8 above and below, 16 at the sides (progressRow.padding). 12 between the picture and the text (progressRow.gap). Height is not a token: 8 + 32 + 8 = 48. The picture is 32 (unit.8). The line is 2 high (stroke.strong) and sits on the bottom edge, from side to side.",
   type:"type.label.md at weight 500, one line.",
   radius:"None for the row. The picture has a small corner of 8 (unit.2)."},
  usage:["Use it on top of the feed while a post is being sent.","The line at the bottom fills as the work goes on.","It goes away by itself when the work is done."],
  gallery:()=>kv("How far",`<div style="width:390px;display:flex;flex-direction:column;gap:var(--unit-3)">${[8,50,92].map(v=>progressRow("art07","Posting…",v)).join("")}</div>`)};
