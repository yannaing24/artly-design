/* Switch (Atoms). */
COMPS.push("switch");
const sw=on=>`<span class="sw ${on?"on":""}" data-c="Switch"${t({bg:on?"switch.on.bg":"switch.off.bg"})}><i${t({bg:on?"switch.on.knob":"switch.off.knob"})}></i></span>`;
KIT.push(["Switch","On or off for one setting.",()=>`<div class="kr">${sw(1)}${sw(0)}</div>`]);
PAGES.switch={level:"Atoms",title:"Switch",desc:kitDesc("Switch"),on:()=>null,
  props:[{k:"state",label:"State",opts:["on","off"]}],
  render:p=>sw(p.state=="on"),states:["on","off"],
  notes:{color:"On takes the brand fill, off the default border color. The knob is white, on and off (icon.onColor).",spacing:"Fixed 44 by 26, not a token.",type:"No text.",radius:"Fully round (radius.full)."},
  usage:["Use it for a setting that works at once, with no Save button.", "On: the setting is active.", "Off: the setting is not active."],
  gallery:()=>kv("States",`<div class="kr">${kl("On",sw(1))}${kl("Off",sw(0))}</div>`)};
