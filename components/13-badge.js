/* Badge (Atoms). */
COMPS.push("badge");
const badge=(kind,s)=>`<span class="bdg" data-c="Badge"${t({bg:`badge.${kind}.bg`,fg:`badge.${kind}.text`})}>${s}</span>`;
KIT.push(["Badge","A small label for a count or a status: neutral, brand or error. Each has its own pair, like badge.error.bg with badge.error.text.",()=>`<div class="kr">${badge("neutral","Draft")}${badge("brand","New")}${badge("error","3")}</div>`]);
PAGES.badge={level:"Atoms",title:"Badge",desc:kitDesc("Badge"),on:()=>null,
  props:[{k:"kind",label:"Kind",opts:["neutral","brand","error"]}],
  render:p=>badge(p.kind,{neutral:"Draft",brand:"New",error:"3"}[p.kind]),states:[],
  notes:{color:"Each kind has a fill and a text token: badge.neutral, badge.brand, badge.error.",spacing:"2 above and below, 8 at the sides (badge.padding).",type:"type.caption at weight 600.",radius:"Fully round (radius.full)."},
  gallery:()=>kv("Kinds",`<div class="kr">${["neutral","brand","error"].map(k=>kl(cap(k),badge(k,k=="error"?"3":cap(k)))).join("")}</div>`)};
