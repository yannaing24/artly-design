/* Verified badge (Atoms): the small violet badge with a light check. It sits right after the name of a verified artist. */
COMPS.push("verifiedbadge");
/* vbadge(size). Sizes: "s" is 16 (size.icon.sm); with nothing it is 20 (size.icon.md). No states: it is a mark, not a button.
   The check is a hole in the violet shape, so a small disc behind the shape gives the check its color. */
const vbadge=(size="")=>`<svg class="ic vbadge${size=="s"?" s":""}" viewBox="0 0 24 24" aria-hidden="true" data-c="Verified badge" style="color:${cv("verifiedBadge.bg")[0]}" data-t="Fill: verifiedBadge.bg|Icon: verifiedBadge.check"><circle cx="12" cy="12" r="6" style="fill:${cv("verifiedBadge.check")[0]}"/>${I.badge||(BAD.add("icon:badge"),"")}</svg>`;
KIT.push(["Verified badge","A small violet badge with a light check. It sits right after the name of a verified artist. Two sizes: 16 and 20.",()=>`<div class="kr">${vbadge("s")}${vbadge()}</div>`]);
PAGES.verifiedbadge={level:"Atoms",title:"Verified badge",desc:kitDesc("Verified badge"),on:()=>null,base:1,
  props:[{k:"size",label:"Size",opts:["md","sm"]}],
  render:p=>vbadge(p.size=="sm"?"s":""),states:[],
  notes:{color:"The shape is verifiedBadge.bg, the violet of brand icons. The check is verifiedBadge.check, light. No states: it is a mark, nothing happens on a tap.",
   spacing:"No padding. The size is an icon size: sm is 16 (size.icon.sm), md is 20 (size.icon.md). The space to the name is set by the part that holds the badge (6 in Post).",
   type:"No text.",
   radius:"None. The shape is a drawing."},
  usage:["Put it right after the name of a verified artist, nowhere else.","Sm: next to a small name, like in a comment or a row. Md: next to a bigger name."],
  gallery:()=>kv("Sizes",`<div class="kr">${kl("Sm",vbadge("s"))}${kl("Md",vbadge())}</div>`)
   +kv("After a name",`<div class="kr"><span style="display:inline-flex;align-items:center;gap:var(--unit-1-5);font-weight:600;font-size:var(--type-body-md)">${PEOPLE[1].name}${vbadge("s")}</span></div>`)};
