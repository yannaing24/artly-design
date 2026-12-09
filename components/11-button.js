/* Button (Atoms): how it is drawn, its kit entry and its storybook page. */
COMPS.push("button");
const btn=(kind,label,state="default",x="",cls="")=>`<span class="btn ${cls}" data-c="Button"${t({bg:kind=="ghost"&&state!="pressed"?null:`button.${kind}.bg.${state}`,fg:`button.${kind}.text.${state}`},x)}>${label}</span>`;
KIT.push(["Button","The main action on a screen, in three kinds and three states.",()=>`<div class="kr">${btn("primary","Continue")}${btn("secondary","Cancel")}${btn("ghost","Learn more")}</div>`]);
PAGES.button={level:"Atoms",title:"Button",desc:kitDesc("Button"),on:()=>null,
  props:[{k:"kind",label:"Kind",opts:["primary","secondary","ghost"]},{k:"state",label:"State",opts:STS}],
  render:p=>btn(p.kind,{primary:"Continue",secondary:"Cancel",ghost:"Learn more"}[p.kind],p.state),
  states:STS,
  usage:["Primary: the one main action on a screen.", "Secondary: a second action next to primary.", "Ghost: a quiet action, like Cancel or Sign out.", "Disabled: shows the action is not ready yet, like Save before any change.", "Keep the label short: one or two words."],
  gallery:()=>["primary","secondary","ghost"].map(k=>kv(cap(k),states(s=>btn(k,"Button",s)))).join("")};
