/* Checkbox (Atoms). */
COMPS.push("checkbox");
const cbox=on=>`<span class="ckb" data-c="Checkbox"${t(on?{bg:"checkbox.bg.checked",bd:"checkbox.bg.checked"}:{bg:"checkbox.bg.default",bd:"checkbox.border.default"})}>${on?ic("check","checkbox.check","s"):""}</span>`;
KIT.push(["Checkbox","Checked or not, for a choice in a list.",()=>`<div class="kr">${cbox(1)}${cbox(0)}</div>`]);
PAGES.checkbox={level:"Atoms",title:"Checkbox",desc:kitDesc("Checkbox"),on:()=>null,
  props:[{k:"state",label:"State",opts:["checked","unchecked"]}],
  render:p=>cbox(p.state=="checked"),states:["checked","unchecked"],
  usage:["Use it when people can pick more than one item.", "Checked: the item is picked.", "Unchecked: the item is not picked.", "For one setting that works at once, use a Switch."],
  gallery:()=>kv("States",`<div class="kr">${kl("Checked",cbox(1))}${kl("Unchecked",cbox(0))}</div>`)};
