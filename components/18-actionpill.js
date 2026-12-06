/* Action pill (Atoms): an icon and a count. The actions under a post. */
COMPS.push("actionpill");
/* apill(kind, count, state). Kinds: comment, repost, like, and the two that are on: reposted and liked. */
const APIC={comment:"comment",repost:"repost",reposted:"repostFill",like:"heart",liked:"heartFill"};
const apill=(kind,n,state="default")=>{const on=kind=="liked"||kind=="reposted"?kind:"";
 return `<span class="apill" data-c="Action pill"${t({bg:on?`actionPill.${on}.bg`:`actionPill.bg.${state}`,fg:on?`actionPill.${on}.text`:"actionPill.text"})}>${ic(APIC[kind],on?`actionPill.${on}.icon`:"actionPill.icon")}${n}</span>`};
KIT.push(["Action pill","An icon and a count in a pill: comment, repost and like. A liked post shows a filled rose heart on a soft rose fill. A reposted post shows the repost pill in soft violet.",()=>`<div class="kr">${apill("comment",24)}${apill("repost",7)}${apill("reposted",8)}${apill("like",318)}${apill("liked",319)}</div>`]);
PAGES.actionpill={level:"Atoms",title:"Action pill",desc:kitDesc("Action pill"),on:()=>null,base:1,
  /* the blocks: the pill, and its two "on" kinds, which have tokens of their own. Comment, repost and like are the same pill with another icon: a pick of the first block, not variants. */
  props:[{k:"kind",label:"Kind",opts:["action pill","reposted","liked"]},{k:"action",label:"Action",opts:["comment","repost","like"],sample:1,when:["action pill"]},{k:"state",label:"State",opts:["default","pressed"]}],
  render:p=>{const k=p.kind=="action pill"?p.action:p.kind;return apill(k,{comment:24,repost:7,reposted:8,like:318,liked:319}[k],p.state)},states:["default","pressed"],
  /* Playground: a tap turns like into liked and repost into reposted, and back. Comment only shows its pressed look. */
  play:{tap:p=>p.kind=="liked"?{kind:"action pill",action:"like"}:p.kind=="reposted"?{kind:"action pill",action:"repost"}:p.action=="like"?{kind:"liked"}:p.action=="repost"?{kind:"reposted"}:null},
  notes:{color:"The fill is actionPill.bg, default or pressed. The count is actionPill.text, the icon actionPill.icon. Liked is its own kind: actionPill.liked.bg is the rose at 16%, and the count and the filled heart are the full rose. Reposted is a kind too: actionPill.reposted.bg is the soft violet, with a light count and a light filled icon (text on a soft fill is light). Liked and reposted have no pressed fill yet.",
   spacing:"8 above and below, 12 at the sides (actionPill.padding). 6 between the icon and the count (actionPill.gap). Height is not a token: 8 + 20 + 8 = 36.",
   type:"type.label.md at weight 600. The icon is 20 (size.icon.md).",
   radius:"Fully round (radius.control)."},
  gallery:()=>["comment","repost","like"].map(k=>kv(cap(k),states(s=>apill(k,24,s),["default","pressed"]))).join("")+kv("On",`<div class="kr">${kl("Reposted",apill("reposted",8))}${kl("Liked",apill("liked",319))}</div>`)};
