/* Media (Molecules): the pictures of a post.
   Rule (designer, 2026-12-07): a picture keeps its own shape. Only its height is limited: 400 at most. A taller picture is cut at 400, centered.
   Two kinds: ONE PICTURE, or MULTIPLE PICTURES (two or more). Multiple pictures always sit in one row across the post, and the row scrolls sideways.
   All pictures of a row have the same height, and the width of each follows its own shape.
   ROW HEIGHT: the height the first picture has when it is as wide as the row minus 48, and never more than 400.
   So the first picture never fills the row: after it come the gap (8) and 40 or more of the next picture.
   Locked (for people who do not subscribe) is a state, and editing (New post) is an option. They are not kinds. */
COMPS.push("media");
/* the shape of a picture: its width divided by its height. It comes with the picture (IMGSHAPE in 01-samples.js). The CSS reads it as --r. */
const mshape=k=>IMGSHAPE[k]||1;
const mpic=(k,inner="")=>`<span class="pic"${t({bg:"media.bg"},"--r:"+mshape(k))}><img src="${IMG[k]||k}" alt="">${inner}</span>`;
/* the glass count on the picture in view: "1/10". Its icon takes the text token. cls "bl": at the bottom left (editing). */
const mcount=(s,cls="")=>`<span class="mcount ${cls}"${t({bg:"media.count.bg",fg:"media.count.text"})}>${ic("image","media.count.text","s")}${s}</span>`;
/* the lock message of a subscriber-only picture */
const LOCKMSG={title:"For subscribers",sub:"Only subscribers can see this post.",cta:"Subscribe · $4/mo",faces:["av5","av6","av3"],proof:"Diego and 212 others subscribe"};
/* media(pictures, lock, total, edit). pictures: keys of IMG. One key is one picture. Two or more are a row (--r1 on the row is the shape of its first picture).
   lock: a lock message like LOCKMSG, or nothing. A locked Media is always one frame: the first picture, blurred and dark, with the message on top.
   total: how many pictures the post has, when not all of them are given (the count then says "1/10").
   edit: 1 while the post is being made (New post). The pictures look the same, and each gets a small glass remove button on its top right corner.
   The count then sits at the bottom left of the first picture and says how many pictures were added. */
const medit=(k,i,n)=>mpic(k,ibtn("close","glass","default","xs")+(i?"":mcount(n+(n==1?" picture":" pictures"),"bl")));
const media=(pics,lock=null,total=0,edit=0)=>{const n=total||pics.length;
 return lock
 ?`<div class="media locked" data-c="Media" style="--r:${mshape(pics[0])}">${mpic(pics[0])}<div class="lock"${t({bg:"media.locked.scrim",fg:"media.locked.text"})}><span class="lkr"${t({bg:"media.locked.ring"})}>${ic("lock","media.locked.text","l")}</span><b>${lock.title}</b><small>${lock.sub}</small>${btn("primary",lock.cta)}<span class="proof">${avstack(lock.faces)}${lock.proof}</span></div></div>`
 :n>1?`<div class="media row" data-c="Media" style="--r1:${mshape(pics[0])}">${pics.map((k,i)=>edit?medit(k,i,n):mpic(k,i?"":mcount("1/"+n))).join("")}</div>`
 :`<div class="media" data-c="Media">${edit?medit(pics[0],0,1):mpic(pics[0])}</div>`};
KIT.push(["Media","The pictures of a post, with round corners. A picture keeps its own shape: only its height is limited, to 400. One picture, or multiple pictures in one row that scrolls sideways, with a count. Locked: blurred and dark, with a lock message and a Subscribe button on top.",()=>`<div style="width:200px">${media(["art02"])}</div>`]);
/* sample pictures of the page, by shape. A row starts with the picked shape, then come the two other shapes. */
const MSHAPES={tall:"art04",square:"art02",wide:"cover01"},MROWS={tall:["art04","art02","cover01"],square:["art02","cover01","art04"],wide:["cover01","art04","art02"]};
/* the widths of the page are those of the app: 316 is the column of a post, 332 is a row in a post (it runs on to the edge of the screen), 358 and 374 are the same two in New post */
const mbox=(w,h,clip=0)=>`<div style="width:${w}px${clip?";overflow:hidden":""}">${h}</div>`;
/* the whole row, not cut at the edge of the screen, so every shape can be seen (only for the examples of this page) */
const mwhole=pics=>mbox(332,media(pics).replace('style="--r1','style="overflow:visible;--r1'));
PAGES.media={level:"Molecules",title:"Media",desc:kitDesc("Media"),on:()=>null,base:1,
  props:[{k:"kind",label:"Kind",opts:["one picture","multiple pictures"]},{k:"shape",label:"First picture",opts:["tall","square","wide"],sample:1},{k:"edit",label:"While making a post",opts:["as posted","editing"]},{k:"state",label:"State",opts:["default","locked"]}],
  render:p=>p.state=="locked"?mbox(316,media([MSHAPES[p.shape]],LOCKMSG)):p.kind=="multiple pictures"?mbox(332,media(MROWS[p.shape],null,0,p.edit=="editing"),1):mbox(316,media([MSHAPES[p.shape]],null,0,p.edit=="editing")),states:[],
  notes:{color:"media.bg (surface.overlay) shows while a picture loads. The count on a row is media.count.bg (the page color at 60%, with a glass blur) and media.count.text; its icon takes the text token. Editing (New post): every picture gets the glass Icon button to remove it, which brings its own tokens, and the count is used as the small label. Locked: the picture is blurred, then media.locked.scrim (the page color at 55%) makes it dark. The message is media.locked.text. The ring behind the lock is media.locked.ring (white at 16%). The lock icon takes the text token. Button and Avatar bring their own tokens.",
   spacing:"A picture keeps its own shape. Only its height is limited: 400 at most. A taller picture is cut at 400, centered. 400 is one fixed size of the part (--media-max-h in the CSS). It has no token, because 400 is not on the unit list. One picture is as wide as the column. Multiple pictures (two or more) are one row with 8 between the pictures (media.row.gap). The row scrolls sideways and, in a post, runs to the right edge of the screen. Row height: the height the first picture has when it is as wide as the row minus 48 (unit.12), and never more than 400. Every picture of the row has this height, and its width follows its own shape. So the first picture never fills the row: after it come the gap (8) and 40 or more of the next picture. The count sits 10 from the top right corner of the picture in view, with 4 and 8 inside. Editing: the remove button (24) sits 8 from the top right corner of every picture, and the count sits 8 from the bottom left corner of the first picture and says how many pictures were added. Locked: always one frame, the first picture, with its shape and the same 400 limit, but never lower than the lock message needs. The lock message has 20 around it. From the top: the ring (48, unit.12), 12, the title, 4, the small line, 16, the button, 12, the row of avatars with 8 before its text. The blur (22) and the glass blur of the ring (10) are fixed effect values, not tokens.",
   type:"Count: type.caption at weight 600, with a 16 icon. Title: type.heading.md at weight 700. Small line: type.label.sm. Avatar row: type.caption at weight 500.",
   radius:"The container corner (radius.container, 20), on one picture and on every picture of a row. The ring is fully round (radius.full)."},
  usage:["One picture: a post with a single picture. It keeps its own shape.","Multiple pictures: a row that scrolls sideways, with a count.","Editing: while making a post, each picture can be removed.","Locked: a post for subscribers only, with a Subscribe button on top."],
  gallery:()=>kv("One picture, by shape",`<div class="kr" style="align-items:flex-start">${[["Tall (3:4), cut at 400","art04"],["Square","art02"],["Wide (3:2)","cover01"],["Wide (16:9)","art09"]].map(([n,k])=>kl(n,mbox(316,media([k])))).join("")}</div>`)
   +kv("A row that starts tall",mwhole(["art01","art02","cover01"]))+kv("A row that starts square",mwhole(["art02","cover01","art01"]))+kv("A row that starts wide",mwhole(["cover01","art01","art02"]))
   +kv("Editing, in New post",`<div class="kr" style="align-items:flex-start">${kl("One picture",mbox(358,media(["art07"],null,0,1)))}${kl("Multiple pictures",mbox(374,media(["art07","art09","art01"],null,0,1),1))}</div>`)
   +kv("Locked",`<div class="kr" style="align-items:flex-start">${kl("A tall picture",mbox(316,media(["art08"],LOCKMSG)))}${kl("A wide picture: the frame is as high as the message needs",mbox(316,media(["art09"],LOCKMSG)))}</div>`)};
