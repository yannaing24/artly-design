/* Icon button (Atoms). */
COMPS.push("iconbutton");
const ibtn=(n,state="default")=>`<span class="ibtn" data-c="Icon button"${t({bg:`iconButton.bg.${state}`})}>${ic(n,"iconButton.icon.default")}</span>`;
KIT.push(["Icon button","A quiet square button with one icon: iconButton.bg.default at rest, iconButton.bg.pressed when pressed.",()=>`<div class="kr">${["search","bell","more"].map(n=>ibtn(n)).join("")}</div>`]);
PAGES.iconbutton={level:"Atoms",title:"Icon button",desc:kitDesc("Icon button"),on:()=>null,
  props:[{k:"icon",label:"Icon",opts:["search","bell","back","more"],sample:1},{k:"state",label:"State",opts:["default","pressed"]}],
  render:p=>ibtn(p.icon,p.state),states:["default","pressed"],
  notes:{color:"The fill is iconButton.bg, the icon iconButton.icon.default.",spacing:"A fixed 40 square, not a token. The icon is 20.",type:"No text.",radius:"The control corner (radius.control, 8)."},
  gallery:()=>kv("Icons",states(s=>ibtn("search",s),["default","pressed"]))};
