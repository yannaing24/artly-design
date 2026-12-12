/* Badge (Atoms). */
COMPS.push("badge");
/* badge(kind, text, icon). icon: an icon name, drawn before the text in the text's color. */
const badge=(kind,s,icon="")=>`<span class="bdg" data-c="Badge"${t({bg:`badge.${kind}.bg`,fg:`badge.${kind}.text`})}>${icon?ic(icon,`badge.${kind}.text`,"s"):""}${s}</span>`;
KIT.push(["Badge","A small label for a count or a status: neutral, brand or error. It can show an icon before the text, like a lock. Each kind has its own pair, like badge.error.bg with badge.error.text.",()=>`<div class="kr">${badge("neutral","Draft")}${badge("brand","Subscribers only","lock")}${badge("error","3")}</div>`]);
PAGES.badge={level:"Atoms",title:"Badge",desc:kitDesc("Badge"),on:()=>null,base:1,
  props:[{k:"kind",label:"Kind",opts:["brand","neutral","error"]},{k:"icon",label:"Icon",opts:["no icon","with icon"],sample:1}],
  render:p=>badge(p.kind,{neutral:"Draft",brand:"Subscribers only",error:"3"}[p.kind],p.icon=="with icon"?"lock":""),states:[],
  notes:{color:"Each kind has a fill and a text token: badge.neutral, badge.brand, badge.error. The text on the soft brand fill is light (text.onSubtle). An icon takes the color of the text: it uses the text token.",
   spacing:"4 above and below, 8 at the sides (badge.padding). 4 between the icon and the text (badge.gap). Height is not a token: 4 + 16 + 4 = 24.",
   type:"type.caption at weight 600. The icon is 16 (size.icon.sm).",
   radius:"Fully round (radius.full)."},
  usage:["Brand: a label to stand out, like Subscribers only.", "Neutral: a plain status, like Draft.", "Error: a count that needs attention, like 3.", "An icon can sit before the text, like a lock. Keep it to a few words or a number."],
  gallery:()=>kv("Kinds",`<div class="kr">${["neutral","brand","error"].map(k=>kl(cap(k),badge(k,k=="error"?"3":cap(k)))).join("")}</div>`)+kv("With icon",`<div class="kr">${badge("brand","Subscribers only","lock")}${badge("neutral","Draft","pencil")}</div>`)};
