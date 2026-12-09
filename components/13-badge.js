/* Badge (Atoms). */
COMPS.push("badge");
const badge=(kind,s)=>`<span class="bdg" data-c="Badge"${t({bg:`badge.${kind}.bg`,fg:`badge.${kind}.text`})}>${s}</span>`;
KIT.push(["Badge","A small label for a count or a status.",()=>`<div class="kr">${badge("neutral","Draft")}${badge("brand","New")}${badge("error","3")}</div>`]);
PAGES.badge={level:"Atoms",title:"Badge",desc:kitDesc("Badge"),on:()=>null,
  props:[{k:"kind",label:"Kind",opts:["neutral","brand","error"]}],
  render:p=>badge(p.kind,{neutral:"Draft",brand:"New",error:"3"}[p.kind]),states:[],
  usage:["Neutral: a plain status, like Draft.", "Brand: something new, like New.", "Error: a count that needs attention, like 3 unread.", "Keep it to one short word or a number."],
  gallery:()=>kv("Kinds",`<div class="kr">${["neutral","brand","error"].map(k=>kl(cap(k),badge(k,k=="error"?"3":cap(k)))).join("")}</div>`)};
