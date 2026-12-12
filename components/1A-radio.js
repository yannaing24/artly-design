/* Radio (Atoms): the round mark for one choice out of a few. */
COMPS.push("radio");
/* radio(on). on: 1 is the chosen one (state active): a filled violet disc with a light check. 0 is a ring (state default).
   It is 24, fixed. The row that holds it (a List item) takes the tap and gives it the tap area of 44. */
const radio=on=>`<span class="radio${on?" on":""}" data-c="Radio"${t(on?{bg:"radio.bg.active"}:{bd:"radio.border.default"})}>${on?ic("check","radio.mark","s"):""}</span>`;
KIT.push(["Radio","The round mark for one choice out of a few. Not chosen, it is a ring. Chosen, it is a violet disc with a light check. Only one of a group is chosen.",()=>`<div class="kr">${radio(1)}${radio(0)}</div>`]);
PAGES.radio={level:"Atoms",title:"Radio",desc:kitDesc("Radio"),on:()=>null,base:1,
  props:[{k:"state",label:"State",opts:["default","active"]}],
  render:p=>radio(p.state=="active"),states:["default","active"],
  /* Playground: a tap chooses it. A second tap lets go, so it can be tried again; in the app a tap on another choice does that. */
  play:{tap:p=>({state:p.state=="active"?"default":"active"})},
  notes:{color:"Default: a ring in radio.border.default, no fill. Active (chosen): the fill is radio.bg.active and the check is radio.mark. A tap on its row chooses it, and the one chosen before lets go.",
   spacing:"A fixed 24 round mark (unit.6), not a token of its own. The ring is 2 wide (stroke.strong). The check is 16 (size.icon.sm). The row gives it the tap area of 44.",
   type:"No text.",
   radius:"Always round (radius.full)."},
  usage:["Use it when people pick one choice out of a few, like who can see a post.","Active: the chosen one. Only one in a group is active.","For more than one choice, use a Checkbox."],
  gallery:()=>kv("States",`<div class="kr">${kl("Default",radio(0))}${kl("Active",radio(1))}</div>`)
   +kv("One choice out of two",`<div style="width:358px">${li("globe","Everyone","Anyone on Artly can see this post",radio(1))}${li("lock","Subscribers only","Only people who subscribe to you can see it",radio(0))}</div>`)};
