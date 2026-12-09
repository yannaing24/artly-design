/* Icon button (Atoms). */
COMPS.push("iconbutton");
const ibtn=(n,state="default")=>`<span class="ibtn" data-c="Icon button"${t({bg:`iconButton.bg.${state}`})}>${ic(n,"iconButton.icon.default")}</span>`;
KIT.push(["Icon button","A small square button with one icon and no text.",()=>`<div class="kr">${["search","bell","more"].map(n=>ibtn(n)).join("")}</div>`]);
PAGES.iconbutton={level:"Atoms",title:"Icon button",desc:kitDesc("Icon button"),on:()=>null,
  props:[{k:"icon",label:"Icon",opts:["search","bell","back","more"],sample:1},{k:"state",label:"State",opts:["default","pressed"]}],
  render:p=>ibtn(p.icon,p.state),states:["default","pressed"],
  usage:["Use it in a bar for a known action: back, search, more.", "Pick an icon that people know without a label.", "Pressed shows a soft fill under the icon."],
  gallery:()=>kv("Icons",states(s=>ibtn("search",s),["default","pressed"]))};
