/* Avatar (Atoms). */
COMPS.push("avatar");
const avatar=(s,size="")=>`<span class="av ${size}" data-c="Avatar"${t({bg:"avatar.bg",fg:"avatar.text"})}>${s}</span>`;
KIT.push(["Avatar","A person's initials in a circle, in two sizes. avatar.bg with avatar.text.",()=>`<div class="kr">${avatar("AK")}${avatar("AK","l")}</div>`]);
PAGES.avatar={level:"Atoms",title:"Avatar",desc:kitDesc("Avatar"),on:()=>null,
  props:[{k:"size",label:"Size",opts:["medium","large"]}],
  render:p=>avatar("AK",p.size=="large"?"l":""),states:[],
  notes:{color:"avatar.bg points to action.brand.subtle, avatar.text to text.brand.",spacing:"Fixed sizes, not tokens: 40 and 64.",type:"type.label.md for medium, type.heading.md for large.",radius:"Fully round (radius.full)."},
  gallery:()=>kv("Sizes",`<div class="kr">${kl("Medium",avatar("AK"))}${kl("Large",avatar("AK","l"))}</div>`)};
