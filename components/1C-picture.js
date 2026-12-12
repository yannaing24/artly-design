/* Picture (Atoms): one square picture of a post. The designer made it its own part (2026-12-07), because it has its own states.
   One block, three states: default, pressed, and locked (a subscriber-only post, seen by someone who does not subscribe). A locked picture has no pressed look.
   The 3-across grid of Pictures on the profile is not a component: it is UI level (pictureGrid in pages/50-profile.js). */
COMPS.push("picture");
/* picture(k, st). k: a key of IMG, or an address. st: default, pressed or locked. Its width comes from where it sits; it is always square. */
const picture=(k,st="default")=>`<span class="ptile${st=="locked"?" lk":""}" data-c="Picture"${t({bg:"picture.bg"})}><img src="${IMG[k]||k}" alt="">${st=="pressed"?`<i${t({bg:"picture.scrim.pressed"})}></i>`:st=="locked"?`<u${t({bg:"picture.locked.scrim"})}>${ic("lock","picture.locked.icon")}</u>`:""}</span>`;
/* the sample picture of the page, at its width on the profile's Posts tab on a 390 screen */
const picOne=st=>`<div style="width:122px">${picture("art11",st)}</div>`;
KIT.push(["Picture","One square picture of a post, as on the profile's Posts tab. States: default, pressed (a light dark layer), and locked (a subscriber-only post, blurred and dark, with a lock).",()=>`<div style="display:flex;gap:var(--unit-1)">${["default","pressed","locked"].map(picOne).join("")}</div>`]);
PAGES.picture={level:"Atoms",title:"Picture",desc:kitDesc("Picture"),on:()=>null,base:1,
  /* one block: the looks are states, not kinds (designer, 2026-12-07) */
  props:[{k:"state",label:"State",opts:["default","pressed","locked"]}],
  render:p=>picOne(p.state||"default"),states:["default","pressed","locked"],
  /* Playground: a picture shows pressed while the pointer is down. A locked one does not play: what a tap on it does is not decided yet. */
  play:{press:p=>p.state=="locked"?null:{state:"pressed"}},
  notes:{color:"While the picture loads, the tile is picture.bg (surface.overlay). Pressed: a light dark layer over the picture, picture.scrim.pressed (action.neutral.subtle.pressed at 40%). Locked: the picture is blurred, with picture.locked.scrim over it (the page color at 55%, as on a locked Media) and a lock in the middle, picture.locked.icon (icon.onColor).",
   spacing:"Square. Its width comes from where it sits: 122 on the profile's Posts tab on a 390 screen (3 across). The lock is 20 (size.icon.md). The blur (10) is a fixed effect value, not a token. A tap opens its post. A tap on a locked picture: not decided yet.",
   type:"No text.",
   radius:"A corner of 12 (unit.3). No radius role is 12, so the picture takes the unit directly."},
  usage:["Use it for one square picture in a grid of posts, like the Posts tab of a profile.","Pressed: a finger is on it. A tap opens the post.","Locked: a post for subscribers only."],
  gallery:()=>kv("Default, pressed, locked",`<div style="display:flex;gap:var(--unit-1)">${["default","pressed","locked"].map(picOne).join("")}</div>`)};
