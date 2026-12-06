/* ===== Tokens of this project. PLACEHOLDER VALUES: during set-up the agent asks the designer for the real ones (docs/naming-system.md, docs/setup.md).
   Layer 1 Primitive: raw color scales, the unit list, font families.
   Layer 2 Semantic: meaning. The only place where light and dark switch.
   Layer 3 Component: color tokens for every part, named Object.Element.Modifier (button.primary.bg.default), spacing tokens for parts that repeat. A component color token points to a Semantic token, never to a raw color.
   Phone app: no hovered state. States are default, pressed, selected or on, disabled. */
/* The neutral scale: its name is set here once. To rename it (gray -> zinc), change only this line. */
const NEUTRAL="gray",nt=step=>NEUTRAL+"."+step;
const STEPS=[50,100,200,300,400,500,600,700,800,900,950];
const R={[NEUTRAL]:"fafafa f4f4f5 e4e4e7 d4d4d8 a1a1aa 71717a 52525b 3f3f46 27272a 18181b 09090b",
brand:"eef2ff e0e7ff c7d2fe a5b4fc 818cf8 6366f1 4f46e5 4338ca 3730a3 312e81 1e1b4b",
red:"fef2f2 fee2e2 fecaca fca5a5 f87171 ef4444 dc2626 b91c1c 991b1b 7f1d1d 450a0a",
green:"f0fdf4 dcfce7 bbf7d0 86efac 4ade80 22c55e 16a34a 15803d 166534 14532d 052e16",
amber:"fffbeb fef3c7 fde68a fcd34d fbbf24 f59e0b d97706 b45309 92400e 78350f 451a03",
blue:"eff6ff dbeafe bfdbfe 93c5fd 60a5fa 3b82f6 2563eb 1d4ed8 1e40af 1e3a8a 172554"};
const PAGECOLORS=[];
const RAW={white:"#ffffff"};
for(const h in R)R[h].split(" ").forEach((x,i)=>RAW[h+"."+STEPS[i]]="#"+x);
/* Named palettes: each points to one raw scale. */
const NAMED={"feedback.success":"green","feedback.error":"red","feedback.warning":"amber","feedback.info":"blue"};
const hex=ref=>{if(RAW[ref])return RAW[ref];const p=ref.split("."),st=p.pop();return RAW[NAMED[p.join(".")]+"."+st]};

/* ---- Layer 2: Semantic. name -> [light ref, dark ref] ---- */
const T={},add=(n,l,d)=>T[n]=[l,d||l];
add("surface.base",nt(50),nt(950));add("surface.overlay","white",nt(900));add("surface.inverse",nt(900),nt(50));
/* the dim layer under a sheet or a dialog: dark in both modes (used at an opacity by the part) */
add("surface.scrim",nt(950));
const addStates=(role,src,a,b,c,da,db,dc)=>[["default",a,da],["pressed",c,dc],["active",b,db],["focus",a,da]].forEach(([s,l,d])=>add(`action.${role}.${s}`,src+"."+l,src+"."+(d||l)));
addStates("brand.strong","brand",600,700,800,600,500,500);add("action.brand.strong.disabled",nt(200),nt(800));
addStates("brand.subtle","brand",100,200,200,900,800,800);
addStates("neutral.subtle",NEUTRAL,100,200,200,800,700,700);add("action.neutral.subtle.disabled",nt(100),nt(900));
for(const g of ["text","icon"]){add(g+".default",nt(950),nt(50));add(g+".subtle",nt(600),nt(400));add(g+".muted",nt(400),nt(600));add(g+".inverse",nt(50),nt(950));add(g+".onColor","white");add(g+".onSubtle",nt(900),nt(50));add(g+".brand","brand.700","brand.300");add(g+".error","feedback.error.600","feedback.error.400");add(g+".success","feedback.success.600","feedback.success.400");add(g+".info","feedback.info.600","feedback.info.400")}
add("border.soft",nt(200),nt(800));add("border.default",nt(300),nt(700));add("border.strong",nt(500),nt(500));
/* Palette Semantic: extra colors for colorful parts. subtle changes with the theme; the number is only an order. Add only the steps in use. */
add("plt.red.subtle.1","red.100","red.900");
const GRAD={};
/* ---- Layer 3: Component color tokens, part.look.place.state. Each points to a Semantic token. ---- */
const COMP={
"button.primary.bg.default":"action.brand.strong.default","button.primary.bg.pressed":"action.brand.strong.pressed","button.primary.bg.disabled":"action.brand.strong.disabled",
"button.primary.text.default":"text.onColor","button.primary.text.pressed":"text.onColor","button.primary.text.disabled":"text.muted",
"button.secondary.bg.default":"action.neutral.subtle.default","button.secondary.bg.pressed":"action.neutral.subtle.pressed","button.secondary.bg.disabled":"action.neutral.subtle.disabled",
"button.secondary.text.default":"text.onSubtle","button.secondary.text.pressed":"text.onSubtle","button.secondary.text.disabled":"text.muted",
"button.ghost.bg.pressed":"action.neutral.subtle.default","button.ghost.text.default":"text.brand","button.ghost.text.pressed":"text.brand","button.ghost.text.disabled":"text.muted",
"iconButton.bg.default":"action.neutral.subtle.default","iconButton.bg.pressed":"action.neutral.subtle.pressed","iconButton.icon.default":"icon.default",
"badge.neutral.bg":"action.neutral.subtle.default","badge.neutral.text":"text.onSubtle","badge.brand.bg":"action.brand.subtle.default","badge.brand.text":"text.brand",
"badge.error.bg":"plt.red.subtle.1","badge.error.text":"text.error",
"chip.bg.pressed":"action.neutral.subtle.pressed", /* default has no fill (no token), only the border; pressed is the neutral action color */
"chip.bg.selected":"action.brand.strong.default",
"chip.text.default":"text.default","chip.text.pressed":"text.default","chip.text.selected":"text.onColor","chip.border.default":"border.default",
"avatar.bg":"action.brand.subtle.default","avatar.text":"text.brand",
"switch.on.bg":"action.brand.strong.default","switch.on.knob":"icon.onColor","switch.off.bg":"border.default","switch.off.knob":"icon.onColor", /* the knob stays white in both modes: surface.overlay went dark in dark mode */

"checkbox.bg.default":"surface.overlay","checkbox.bg.checked":"action.brand.strong.default","checkbox.border.default":"border.strong","checkbox.check":"icon.onColor",
"listItem.bg.default":"surface.overlay","listItem.bg.pressed":"action.neutral.subtle.default","listItem.text":"text.default","listItem.text.subtle":"text.subtle","listItem.icon":"icon.subtle","listItem.divider":"border.soft",
"topBar.bg":"surface.base","topBar.text":"text.default",
"navBar.bg":"surface.overlay","navBar.border":"border.soft","navBar.icon.default":"icon.subtle","navBar.icon.active":"icon.brand","navBar.text.default":"text.subtle","navBar.text.active":"text.brand",
"card.bg":"surface.overlay","card.border":"border.soft","card.text":"text.default","card.text.subtle":"text.subtle",
"toast.bg":"surface.overlay","toast.border":"border.soft","toast.text":"text.default","toast.action.text":"text.brand",
"toast.info.icon":"icon.info","toast.success.icon":"icon.success","toast.error.icon":"icon.error",
"bottomSheet.scrim":"surface.scrim@50","bottomSheet.bg":"surface.overlay","bottomSheet.handle":"border.default","bottomSheet.text":"text.default",
"emptyState.ring":"action.neutral.subtle.default","emptyState.icon":"icon.subtle","emptyState.text":"text.default","emptyState.text.subtle":"text.subtle"};
const COMPINFO={button:["Button"],iconButton:["Icon button"],badge:["Badge"],chip:["Chip"],avatar:["Avatar"],switch:["Switch"],checkbox:["Checkbox"],listItem:["List item"],topBar:["Top bar"],navBar:["Nav bar"],card:["Card"],toast:["Toast"],bottomSheet:["Bottom sheet"],emptyState:["Empty state"],page:["Page"]};

/* ---- numbers ---- */
const UNITS=[["0",0],["0.5",2],["1",4],["1.5",6],["2",8],["2.5",10],["3",12],["3.5",14],["4",16],["5",20],["6",24],["8",32],["10",40],["12",48]];
const FAMILIES={"family.inter":'"Inter",system-ui,-apple-system,sans-serif'};
const FONTS={"font.display":"family.inter","font.body":"family.inter"};
/* text styles: one token holds the size (px); the font comes with the role. Weight is set by the part. */
const TYPES=[["type.display.md",32,"font.display"],["type.heading.lg",24,"font.display"],["type.heading.md",20,"font.display"],
 ["type.title.md",17,"font.body"],["type.body.lg",16,"font.body"],["type.body.md",15,"font.body"],
 ["type.label.md",14,"font.body"],["type.label.sm",13,"font.body"],["type.caption",12,"font.body"]];
/* radius roles: named by what the part is, not by the size */
const RADII=[["radius.control","unit.2","Things you press: button, icon button, chip, checkbox."],
 ["radius.container","unit.4","Boxes that hold content: cards, list groups."],
 ["radius.overlay","unit.6","Things that cover the page: sheets and dialogs."],
 ["radius.full","999px","Always round: avatar, switch, badge."]];
/* line widths, sizes and shadows. Every kind here must have an export rule in engine/tokens-json.js (build.py stops if not). */
const STROKES={"stroke.default":"1px"},SIZES={"size.icon.lg":"unit.6"},SHADOWS={"shadow.overlay":"0 4px 16px rgba(0,0,0,.12)"};
/* Screen spacing: the only tokens that change with the screen size. */
const SCREENS={"page.padding.x":["unit.4","the screen edge"],"page.gap":["unit.3","between stacked blocks"]};
/* Component spacing: only parts that repeat. Each points to the unit list. */
const CSP={"page.padding.x":"unit.4","page.gap":"unit.3",
 "button.padding.x":"unit.5","button.padding.y":"unit.3",
 "badge.padding.x":"unit.2","badge.padding.y":"unit.0.5",
 "chip.padding.x":"unit.3","chip.padding.y":"unit.1.5",
 "listItem.padding.x":"unit.4","listItem.padding.y":"unit.3","listItem.gap":"unit.3",
 "card.padding":"unit.4",
 "toast.padding.x":"unit.4","toast.padding.y":"unit.3","toast.gap":"unit.2",
 "bottomSheet.padding.x":"unit.4","bottomSheet.padding.y":"unit.4",
 "emptyState.padding":"unit.8","emptyState.gap":"unit.4",
 "topBar.padding.x":"unit.4","navBar.padding.x":"unit.2"};

/* ---- t(): one place that sets a color AND records which token it is. bg fill · fg text · bd border color · ln a line drawn with the text color ---- */
const BAD=new Set();
const vn=n=>"--"+n.replace(/\./g,"-");
const PROP={bg:"background",fg:"color",bd:"border-color",ln:"color"},LAB={bg:"Fill",fg:"Text",bd:"Border",ln:"Line",ic:"Icon"};
const cv=val=>{const m=/^(.*)@(\d+)$/.exec(val),n=m?m[1]:val;if(!T[n]&&!COMP[n])BAD.add(n);const v=`var(${vn(n)})`;return [m?`color-mix(in srgb,${v} ${m[2]}%,transparent)`:v,n+(m?` at ${m[2]}%`:"")]};
const t=(o,extra="")=>{let c=extra,d=[];for(const k in o){if(!o[k])continue;const [v,l]=cv(o[k]);c+=`;${PROP[k]}:${v}`;d.push(LAB[k]+": "+l)}return ` style="${c.replace(/^;/,"")}" data-t="${d.join("|")}"`};
const I={};
const ic=(n,tok,cls="")=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="color:${cv(tok)[0]}" data-t="Icon: ${tok}">${I[n]||(BAD.add("icon:"+n),"")}</svg>`;
const KIT=[];  /* [name, description, draw function] */
