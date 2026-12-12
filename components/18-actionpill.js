/* Action pill (Atoms): an icon and a count. The actions under a post. */
COMPS.push("actionpill");
/* apill(kind, count, state). Kinds: comment, repost, like. "reposted" and "liked" draw the on state of repost and like (the screens pass them so). */
const APIC={comment:"comment",repost:"repost",reposted:"repostFill",like:"heart",liked:"heartFill"};
const apill=(kind,n,state="default")=>{const on=kind=="liked"||kind=="reposted"?kind:"";
 return `<span class="apill" data-c="Action pill"${t({bg:on?`actionPill.${on}.bg`:`actionPill.bg.${state}`,fg:on?`actionPill.${on}.text`:"actionPill.text"})}>${ic(APIC[kind],on?`actionPill.${on}.icon`:"actionPill.icon")}${n}</span>`};
KIT.push(["Action pill","An icon and a count in a pill: comment, repost and like. A liked post shows a filled rose heart on a soft rose fill. A reposted post shows the repost pill in soft violet.",()=>`<div class="kr">${apill("comment",24)}${apill("repost",7)}${apill("reposted",8)}${apill("like",318)}${apill("liked",319)}</div>`]);
PAGES.actionpill={level:"Atoms",title:"Action pill",desc:kitDesc("Action pill"),on:()=>null,base:1,
  /* one block. Comment, repost and like are the same pill with another icon: a pick, not variants. Reposted and liked are the on state of repost and like: comment has no on. */
  props:[{k:"action",label:"Action",opts:["comment","repost","like"],sample:1},{k:"state",label:"State",opts:["default","pressed","on"],only:{on:{action:["repost","like"]}}}],
  render:p=>{const k=p.state=="on"?{repost:"reposted",like:"liked"}[p.action]||p.action:p.action;return apill(k,{comment:24,repost:7,reposted:8,like:318,liked:319}[k],p.state)},states:["default","pressed","on"],
  /* Playground: a press shows pressed (an on pill has no pressed fill yet, so it stays on). A tap turns repost and like on, and off again. Comment only shows its pressed look. */
  play:{press:p=>p.state=="on"?null:{state:"pressed"},tap:p=>p.action=="comment"?null:{state:p.state=="on"?"default":"on"}},
  notes:{color:"The fill is actionPill.bg, default or pressed. The count is actionPill.text, the icon actionPill.icon. On, for like (liked): actionPill.liked.bg is the rose at 16%, and the count and the filled heart are the full rose. On, for repost (reposted): actionPill.reposted.bg is the soft violet, with a light count and a light filled icon (text on a soft fill is light). The on state has no pressed fill yet. Comment has no on state.",
   spacing:"8 above and below, 12 at the sides (actionPill.padding). 6 between the icon and the count (actionPill.gap). Height is not a token: 8 + 20 + 8 = 36.",
   type:"type.label.md at weight 600. The icon is 20 (size.icon.md).",
   radius:"Fully round (radius.control)."},
  usage:["Use it in the row of actions under a post: comment, repost and like.","It shows the icon and the count.","On: the user liked or reposted the post. Comment has no on state."],
  gallery:()=>["comment","repost","like"].map(k=>kv(cap(k),states(s=>apill(k,24,s),["default","pressed"]))).join("")+kv("On",`<div class="kr">${kl("Reposted",apill("reposted",8))}${kl("Liked",apill("liked",319))}</div>`)};
