/* Avatar (Atoms). */
COMPS.push("avatar");
/* avatar(who, size, ring). who: a person of PEOPLE, or the person's key ("av1"). A person with photo:false has no photo: the avatar shows two initials.
   size: sm, md, lg or xl. ring: 1 draws the line around a stacked avatar. xl (the profile, on the edge of the cover) always has its ring. */
const AVSZ={sm:"s",md:"",lg:"l",xl:"xl"};
const avWho=k=>typeof k=="string"?PEOPLE.find(p=>p.av==k):k;
const avInitials=p=>p.name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
const avatar=(k,size="md",ring=0)=>{const p=avWho(k),ini=!!p&&!p.photo;if(p&&p.photo&&!IMG[p.av])BAD.add("picture: no photo "+p.av+" for "+p.name);
 /* the ring is drawn by the CSS with avatar.ring; it is written into data-t by hand, so the inspectors list it */
 const st=t(ini?{bg:"avatar.bg",fg:"avatar.text"}:{bg:"avatar.bg"}).replace('data-t="',ring||size=="xl"?'data-t="Line: avatar.ring|':'data-t="');
 return `<span class="av ${AVSZ[size]}${ini?" ini":""}${ring?" ring":""}" data-c="Avatar"${st}>${ini?avInitials(p):`<img src="${IMG[p?p.av:k]||k}" alt="">`}</span>`};
/* a row of small avatars that overlap: each has a ring in the page color */
const avstack=keys=>`<span class="avs">${keys.map(k=>avatar(k,"sm",1)).join("")}</span>`;
KIT.push(["Avatar","A person's photo in a circle, in four sizes. A person with no photo shows two initials: avatar.bg with avatar.text. Stacked avatars overlap and get a ring: avatar.ring. The xl size is the big avatar of a profile, with a ring in the page color.",()=>`<div class="kr">${avatar("av2","sm")}${avatar("av2")}${avatar("av5")}${avatar("av2","lg")}${avatar("av2","xl")}${avstack(["av1","av5","av6"])}</div>`]);
PAGES.avatar={level:"Atoms",title:"Avatar",desc:kitDesc("Avatar"),on:()=>null,base:1,
  props:[{k:"content",label:"Content",opts:["photo","initials"]},{k:"size",label:"Size",opts:["md","sm","lg","xl"]},{k:"look",label:"Look",opts:["one","stacked"]}],
  render:p=>p.look=="stacked"?avstack(p.content=="initials"?["av5","av3","av6"]:["av1","av5","av6"]):avatar(p.content=="initials"?"av5":"av2",p.size),states:[],
  notes:{color:"avatar.bg (action.brand.subtle) shows while the photo loads, and it is the fill behind initials. avatar.text (text.onSubtle) is the color of the initials. avatar.ring (surface.default) is the line around a stacked avatar, and the ring of the xl avatar.",
   spacing:"Sizes are tokens: avatar.sm.size is 24 (nav bar, stacks), avatar.md.size is 32 (feed), avatar.lg.size is 40, avatar.xl.size is 92 (the profile, on the edge of the cover). Stacked avatars overlap by 8 (unit.2). After an avatar with initials the overlap is 4 (unit.1), so both letters show. The stacked ring is 2 wide (stroke.strong) and sits outside the picture. The xl ring is 4 wide (unit.1) and sits inside the 92, so the picture is 84.",
   type:"Initials: two letters, the first of each name, at weight 600. sm is type.caption, md is type.label.sm, lg is type.label.md, xl is type.heading.lg. A photo has no text.",
   radius:"Fully round (radius.full)."},
  usage:["Photo: when the person has one. Initials: two letters when there is no photo.","Sm: in the nav bar and in stacks. Md: in the feed and in lists.","Lg and xl: a person on their own page. Xl sits on the edge of the profile cover.","Stacked: a few people at once, like who posted new work."],
  gallery:()=>kv("Photo",`<div class="kr">${["sm","md","lg","xl"].map(z=>kl(cap(z),avatar("av2",z))).join("")}</div>`)+kv("Initials",`<div class="kr">${["sm","md","lg","xl"].map(z=>kl(cap(z),avatar("av5",z))).join("")}</div>`)+kv("Stacked",`<div class="kr">${avstack(["av1","av5","av6"])}${avstack(["av5","av3","av6"])}</div>`)};
