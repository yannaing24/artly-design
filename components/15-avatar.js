/* Avatar (Atoms). */
COMPS.push("avatar");
/* avatar(text, size, photo). text: the person's initials ("AK") or full name ("Ann Kim": the first letters of the first two words are shown).
   size: "" (medium) or "l" (large). photo: a picture address; with no photo the avatar shows the initials.
   photo:true draws the stand-in picture below (a neutral silhouette), for samples. The template ships no face photos: put your own, free-to-use pictures in the repo and pass their address. */
const AV_STANDIN="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#d4d4d8"/><circle cx="32" cy="25" r="12" fill="#a1a1aa"/><path d="M8 64c2-14 12-22 24-22s22 8 24 22z" fill="#a1a1aa"/></svg>');
const avInitials=s=>{const w=String(s).trim().split(/\s+/);return (w.length>1?w[0][0]+w[1][0]:w[0].slice(0,2)).toUpperCase()};
const avatar=(s,size="",photo=null)=>{const src=photo===true?AV_STANDIN:photo;
 return src?`<span class="av ${size} pic" data-c="Avatar"${t({bg:"avatar.bg"})}><img src="${src}" alt=""></span>`:`<span class="av ${size}" data-c="Avatar"${t({bg:"avatar.bg",fg:"avatar.text"})}>${avInitials(s)}</span>`};
KIT.push(["Avatar","A person's photo in a circle, in two sizes. A person with no photo shows two initials: avatar.bg with avatar.text.",()=>`<div class="kr">${avatar("AK","",true)}${avatar("AK")}${avatar("AK","l",true)}${avatar("AK","l")}</div>`]);
PAGES.avatar={level:"Atoms",title:"Avatar",desc:kitDesc("Avatar"),on:()=>null,
  props:[{k:"content",label:"Content",opts:["photo","initials"]},{k:"size",label:"Size",opts:["medium","large"]}],
  render:p=>avatar("AK",p.size=="large"?"l":"",p.content=="photo"),states:[],
  notes:{color:"avatar.bg points to action.brand.subtle: it is the fill behind the initials, and it shows while a photo loads. avatar.text (text.brand) is the color of the initials. A photo has no text.",spacing:"Fixed sizes, not tokens: 40 and 64.",type:"Initials: two letters at weight 600, type.label.md for medium, type.heading.md for large. A photo has no text.",radius:"Fully round (radius.full)."},
  gallery:()=>kv("Photo",`<div class="kr">${kl("Medium",avatar("AK","",true))}${kl("Large",avatar("AK","l",true))}</div>`)+kv("Initials",`<div class="kr">${kl("Medium",avatar("AK"))}${kl("Large",avatar("AK","l"))}</div>`)};
