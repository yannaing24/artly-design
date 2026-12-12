/* Subscribe teaser (Molecules): the subscribe line under a post. It shows that there is more for subscribers. Built with the real Button. */
COMPS.push("subscribeteaser");
/* subTeaser(pics, line, cta, state).
   pics: two or three pictures of the newest subscriber posts (keys of IMG, or addresses). They are blurred, and the last one gets the lock.
   line: one short line of text. cta: the label of the Button. state: the state of the Button (default, pressed), passed on to it. */
const subTeaser=(pics,line,cta="Subscribe",state="default")=>`<div class="subt" data-c="Subscribe teaser"${t({fg:"subscribeTeaser.text",bd:"subscribeTeaser.border"})}><span class="subt-pics">${pics.map((k,i)=>`<i${t({bd:"subscribeTeaser.thumb.ring"})}><img src="${IMG[k]||k}" alt="">${i==pics.length-1?`<u${t({bg:"subscribeTeaser.lock.bg"})}>${ic("lock","subscribeTeaser.lock.icon","s")}</u>`:""}</i>`).join("")}</span><span class="subt-tx">${line}</span>${btn("soft",cta,state,"","sm")}</div>`;
KIT.push(["Subscribe teaser","The subscribe line under a post: two or three small blurred pictures that overlap, the last with a lock, one short line of text, and a small soft violet Button. A line above and below.",()=>`<div style="width:390px">${subTeaser(["art05","art09","art08"],"3 new posts for subscribers this week")}</div>`]);
/* how many pictures it shows is the sample content of the page, not a kind of the teaser */
const SUBTPICS={"three pictures":[["art05","art09","art08"],"3 new posts for subscribers this week"],"two pictures":[["art09","art08"],"2 new posts for subscribers this week"]};
PAGES.subscribeteaser={level:"Molecules",title:"Subscribe teaser",desc:kitDesc("Subscribe teaser"),on:()=>null,base:1,
  props:[{k:"pics",label:"Pictures",opts:Object.keys(SUBTPICS),sample:1}],
  render:p=>`<div style="width:390px">${subTeaser(...SUBTPICS[p.pics],"Subscribe",p.press?"pressed":"default")}</div>`,states:[],
  /* Playground: the Button shows its pressed look while the pointer is down on it. A tap opens the subscribe sheet in the app: nothing changes here. */
  play:{press:(p,el)=>el.closest(".subt .btn")?{press:1}:null},
  notes:{color:"The text is subscribeTeaser.text. The lines above and below are subscribeTeaser.border. Each picture has an edge in the page color (subscribeTeaser.thumb.ring), so the pictures look cut where they overlap. The last picture has a dark layer (subscribeTeaser.lock.bg, the page color at 55%) with the lock on it (subscribeTeaser.lock.icon). The Button brings its own tokens. A tap on the Button opens the subscribe sheet (SUB-01).",
   spacing:"16 at the sides (subscribeTeaser.padding.x), 8 above and below (subscribeTeaser.padding.y). 12 between the pictures, the text and the Button (subscribeTeaser.gap). A picture is 40 (unit.10) and the next one lies 12 over it (unit.3). The edge is 2 wide (stroke.strong) and is part of the 40. Height is not a token: 8 + 40 + 8, plus the two lines. The text takes the room that is left. The Button keeps its size.",
   type:"type.label.sm. One short line: it wraps to a second line when the room is small. The lock is 16 (size.icon.sm). The Button is the small size (sm).",
   radius:"A picture has a corner of 12 (unit.3). The pictures are blurred by 3: a fixed effect, not a token."},
  usage:["Use it under a post to show that the artist has posts for subscribers only.","The small pictures are blurred: they show there is more, not what it is.","Keep the text to one short line."],
  gallery:()=>kv("Pictures",`<div class="kr" style="align-items:flex-start">${Object.keys(SUBTPICS).map(k=>kl(cap(k),`<div style="width:390px">${subTeaser(...SUBTPICS[k])}</div>`)).join("")}</div>`)
   +kv("Button pressed",`<div style="width:390px">${subTeaser(...SUBTPICS["three pictures"],"Subscribe","pressed")}</div>`)};
