/* Chip (Atoms). */
COMPS.push("chip");
const chip=(s,state="default")=>`<span class="chp" data-c="Chip"${t({bg:`chip.bg.${state}`,fg:`chip.text.${state}`,bd:state=="selected"?`chip.bg.selected`:"chip.border.default"})}>${s}</span>`;
const chips=(list,on=0)=>`<div class="chps">${list.map((s,i)=>chip(s,i==on?"selected":"default")).join("")}</div>`;
KIT.push(["Chip","A filter choice in a row of chips.",()=>chips(["All","Saved","Recent"])]);
PAGES.chip={level:"Atoms",title:"Chip",desc:kitDesc("Chip"),on:()=>null,
  props:[{k:"state",label:"State",opts:["default","pressed","selected"]}],
  render:p=>chip("Saved",p.state),states:["default","pressed","selected"],
  notes:{color:"Default is the overlay surface with a border. Selected takes the brand fill; its border takes the same fill.",spacing:"6 above and below, 12 at the sides (chip.padding). Chips sit 8 apart.",type:"type.label.md at weight 500.",radius:"Fully round (radius.control)."},
  usage:["Use a row of chips to filter a list.", "Selected: the filter that is on. One chip at a time.", "Default: a filter that is off.", "Keep the label to one or two words."],
  gallery:()=>kv("States",states(s=>chip("Chip",s),["default","pressed","selected"]))};
