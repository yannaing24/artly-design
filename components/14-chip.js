/* Chip (Atoms). */
COMPS.push("chip");
const chip=(s,state="default")=>`<span class="chp" data-c="Chip"${t({bg:state=="default"?null:`chip.bg.${state}`,fg:`chip.text.${state}`,bd:state=="selected"?`chip.bg.selected`:"chip.border.default"})}>${s}</span>`;
const chips=(list,on=0)=>`<div class="chps">${list.map((s,i)=>chip(s,i==on?"selected":"default")).join("")}</div>`;
KIT.push(["Chip","A choice in a row of filters. Default has no fill, only the border; pressed uses the neutral action color. One chip is selected: chip.bg.selected with chip.text.selected.",()=>chips(["All","Saved","Recent"])]);
PAGES.chip={level:"Atoms",title:"Chip",desc:kitDesc("Chip"),on:()=>null,
  props:[{k:"state",label:"State",opts:["default","pressed","selected"]}],
  render:p=>chip("Saved",p.state),states:["default","pressed","selected"],
  notes:{color:"Default has no fill, only the border. Pressed uses the neutral action color. Selected takes the brand fill; its border takes the same fill.",spacing:"6 above and below, 12 at the sides (chip.padding). Chips sit 8 apart.",type:"type.label.md at weight 500.",radius:"The control corner (radius.control, 8)."},
  gallery:()=>kv("States",states(s=>chip("Chip",s),["default","pressed","selected"]))};
