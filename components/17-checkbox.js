/* Checkbox (Atoms). */
COMPS.push("checkbox");
const cbox=on=>`<span class="ckb" data-c="Checkbox"${t(on?{bg:"checkbox.bg.checked",bd:"checkbox.bg.checked"}:{bg:"checkbox.bg.default",bd:"checkbox.border.default"})}>${on?ic("check","checkbox.check","s"):""}</span>`;
KIT.push(["Checkbox","Checked or not. Checked takes the brand fill and a check mark: checkbox.bg.checked with checkbox.check.",()=>`<div class="kr">${cbox(1)}${cbox(0)}</div>`]);
PAGES.checkbox={level:"Atoms",title:"Checkbox",desc:kitDesc("Checkbox"),on:()=>null,
  props:[{k:"state",label:"State",opts:["checked","unchecked"]}],
  render:p=>cbox(p.state=="checked"),states:["checked","unchecked"],
  notes:{color:"Unchecked: checkbox.bg.default with checkbox.border.default. Checked: checkbox.bg.checked, and the mark is checkbox.check.",spacing:"A fixed 22 square, not a token.",type:"No text.",radius:"A small round corner of 6, not a role."},
  gallery:()=>kv("States",`<div class="kr">${kl("Checked",cbox(1))}${kl("Unchecked",cbox(0))}</div>`)};
