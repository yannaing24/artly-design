/* Button (Atoms): how it is drawn, its kit entry and its storybook page. */
COMPS.push("button");
const btn=(kind,label,state="default",x="",cls="")=>`<span class="btn ${cls}" data-c="Button"${t({bg:kind=="ghost"&&state!="pressed"?null:`button.${kind}.bg.${state}`,fg:`button.${kind}.text.${state}`},x)}>${label}</span>`;
KIT.push(["Button","The main action. Primary is the brand fill, secondary a soft gray, ghost has no fill. Each look and state has its own tokens, like button.primary.bg.default.",()=>`<div class="kr">${btn("primary","Continue")}${btn("secondary","Cancel")}${btn("ghost","Learn more")}</div>`]);
PAGES.button={level:"Atoms",title:"Button",desc:kitDesc("Button"),on:()=>null,
  props:[{k:"kind",label:"Kind",opts:["primary","secondary","ghost"]},{k:"state",label:"State",opts:STS}],
  render:p=>btn(p.kind,{primary:"Continue",secondary:"Cancel",ghost:"Learn more"}[p.kind],p.state),
  states:STS,
  notes:{color:"Primary points to action.brand.strong, secondary to action.neutral.subtle. Ghost has no fill until it is pressed. Disabled text is text.muted.",
   spacing:"12 above and below, 20 at the sides (button.padding). Height is not a token: 12 + text + 12.",
   type:"type.body.lg at weight 600.",
   radius:"The control corner (radius.control, 8)."},
  gallery:()=>["primary","secondary","ghost"].map(k=>kv(cap(k),states(s=>btn(k,"Button",s)))).join("")};
