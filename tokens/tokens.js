/* ===== Tokens of Artly. Layers 1 and 2 (the foundations) hold real values, approved by the designer on 2026-12-06. Dark only: light and dark are the same.
   Layer 3 (components): the parts of the Home screen are built (2026-12-06). Chip, Switch, Checkbox, List item, Top bar and Card are still the template's starter set.
   Layer 1 Primitive: raw color scales, the unit list, font families.
   Layer 2 Semantic: meaning. The only place where light and dark switch.
   Layer 3 Component: color tokens for every part, named Object.Element.Modifier (button.primary.bg.default), spacing tokens for parts that repeat. A component color token points to a Semantic token, never to a raw color.
   Phone app: no hovered state. States are default, pressed, selected or on, disabled. */
/* The neutral scale: its name is set here once. Artly uses zinc (picked by the designer 2026-12-06). To rename the scale, change only this line. */
const NEUTRAL="zinc",nt=step=>NEUTRAL+"."+step;
const STEPS=[50,100,200,300,400,500,600,700,800,900,950];
/* zinc: the neutral gray (Tailwind zinc), picked by the designer 2026-12-06 */
const R={[NEUTRAL]:"fafafa f4f4f5 e4e4e7 d4d4d8 a1a1aa 71717a 52525b 3f3f46 27272a 18181b 09090b",
/* brand: custom violet scale, built from the designer's reference. 600 is the brand color (button fill). Approved 2026-12-06. */
brand:"f4f1ff e9e3ff d5cbff bcadfd 8c7bff 715ffc 5947f4 4635d1 3729a3 2a2178 171144",
red:"fef2f2 fee2e2 fecaca fca5a5 f87171 ef4444 dc2626 b91c1c 991b1b 7f1d1d 450a0a",
green:"f0fdf4 dcfce7 bbf7d0 86efac 4ade80 22c55e 16a34a 15803d 166534 14532d 052e16",
amber:"fffbeb fef3c7 fde68a fcd34d fbbf24 f59e0b d97706 b45309 92400e 78350f 451a03",
blue:"eff6ff dbeafe bfdbfe 93c5fd 60a5fa 3b82f6 2563eb 1d4ed8 1e40af 1e3a8a 172554",
/* rose: for the like heart (Tailwind rose). The designer picked rose.500 on 2026-12-06. */
rose:"fff1f2 ffe4e6 fecdd3 fda4af fb7185 f43f5e e11d48 be123c 9f1239 881337 4c0519"};
const PAGECOLORS=[];
/* single custom colors. page.night: the page background, a near-black with a little violet (measured from the picked look) */
const RAW={white:"#ffffff","page.night":"#04020d"};
for(const h in R)R[h].split(" ").forEach((x,i)=>RAW[h+"."+STEPS[i]]="#"+x);
/* Named palettes: each points to one raw scale. */
const NAMED={"feedback.success":"green","feedback.error":"red","feedback.warning":"amber","feedback.info":"blue"};
const hex=ref=>{if(RAW[ref])return RAW[ref];const p=ref.split("."),st=p.pop();return RAW[NAMED[p.join(".")]+"."+st]};

/* ---- Layer 2: Semantic. name -> [light ref, dark ref] ---- */
const T={},add=(n,l,d)=>T[n]=[l,d||l];
/* surface.default is the page. It was surface.base in the template: renamed by the designer 2026-12-06. Dark only: one value for both modes. */
add("surface.default","page.night");add("surface.overlay",nt(900));add("surface.inverse",nt(50));
const addStates=(role,src,a,b,c,da,db,dc)=>[["default",a,da],["pressed",c,dc],["active",b,db],["focus",a,da]].forEach(([s,l,d])=>add(`action.${role}.${s}`,src+"."+l,src+"."+(d||l)));
/* actions, approved 2026-12-06. Phone only: no hovered. addStates(role, scale, default, active, pressed). Pressed is one step deeper.
   Text on a strong fill is text.onColor. Text on a subtle fill is text.onSubtle (the designer chose to follow the rule: violet text on the soft violet fill fails when pressed). */
addStates("brand.strong","brand",600,600,700);add("action.brand.strong.disabled",nt(800));
addStates("brand.subtle","brand",950,900,900);
addStates("neutral.subtle",NEUTRAL,900,800,800);add("action.neutral.subtle.disabled",nt(900));
/* the white button (Follow on a post, the chosen filter chip). Its label is text.inverse. */
add("action.neutral.strong.default","white");add("action.neutral.strong.pressed",nt(200));
/* text and icon, approved 2026-12-06. muted (zinc.500) is 4.3 to 1 on the page: for hints, placeholders and idle labels only, never for text people must read. */
for(const g of ["text","icon"]){add(g+".default","white");add(g+".subtle",nt(400));add(g+".muted",nt(500));add(g+".inverse",nt(950));add(g+".onColor","white");add(g+".onSubtle",nt(50));add(g+".brand","brand.400");add(g+".error","feedback.error.400")}
add("border.soft",nt(900));add("border.default",nt(800));add("border.strong",nt(500));
/* Palette Semantic: extra colors for colorful parts. subtle changes with the theme; the number is only an order. Add only the steps in use. */
add("plt.red.subtle.1","red.900");
/* the like heart: plt.rose.strong.1. Its soft fill is the same token at 16%, set in the part. The rating stars: plt.amber.strong.1. Approved 2026-12-06. */
add("plt.rose.strong.1","rose.500");add("plt.amber.strong.1","amber.400");
/* the lighter top of the glowing fill. A new color role, approved by the designer 2026-12-06. */
add("plt.violet.strong.1","brand.500");
/* the fill of a glowing button (the "add post" button; later Subscribe). Straight gradient, top to bottom. Use it together with shadow.glow. */
const GRAD={"gradient.glow":{angle:180,stops:[["plt.violet.strong.1",0],["action.brand.strong.default",100]]}};
/* ---- Layer 3: Component color tokens, part.look.place.state. Each points to a Semantic token. ---- */
const COMP={
"button.primary.bg.default":"action.brand.strong.default","button.primary.bg.pressed":"action.brand.strong.pressed","button.primary.bg.disabled":"action.brand.strong.disabled",
"button.primary.text.default":"text.onColor","button.primary.text.pressed":"text.onColor","button.primary.text.disabled":"text.muted",
"button.secondary.bg.default":"action.neutral.subtle.default","button.secondary.bg.pressed":"action.neutral.subtle.pressed","button.secondary.bg.disabled":"action.neutral.subtle.disabled",
"button.secondary.text.default":"text.onSubtle","button.secondary.text.pressed":"text.onSubtle","button.secondary.text.disabled":"text.muted",
"button.ghost.bg.pressed":"action.neutral.subtle.default","button.ghost.text.default":"text.brand","button.ghost.text.pressed":"text.brand","button.ghost.text.disabled":"text.muted",
/* white: the Follow button on the Post page, dark label. soft: the small violet Subscribe of the subscribe teaser, light label. Approved by the designer 2026-12-07. */
"button.white.bg.default":"action.neutral.strong.default","button.white.bg.pressed":"action.neutral.strong.pressed","button.white.bg.disabled":"action.neutral.subtle.disabled",
"button.white.text.default":"text.inverse","button.white.text.pressed":"text.inverse","button.white.text.disabled":"text.muted",
"button.soft.bg.default":"action.brand.subtle.default","button.soft.bg.pressed":"action.brand.subtle.pressed","button.soft.bg.disabled":"action.neutral.subtle.disabled",
"button.soft.text.default":"text.onSubtle","button.soft.text.pressed":"text.onSubtle","button.soft.text.disabled":"text.muted",
/* danger: red text and no fill at rest, for Discard and other careful actions. quiet: gray text and no fill at rest, for a small line you can tap (the "Who can see" line of New post). 2026-12-07. */
"button.danger.bg.pressed":"action.neutral.subtle.pressed","button.danger.text.default":"text.error","button.danger.text.pressed":"text.error","button.danger.text.disabled":"text.muted",
"button.quiet.bg.pressed":"action.neutral.subtle.pressed","button.quiet.text.default":"text.subtle","button.quiet.text.pressed":"text.subtle","button.quiet.text.disabled":"text.muted",
/* icon button: three looks. plain has no fill at rest. The glow look takes gradient.glow and shadow.glow, which are not color tokens: only its icon is here. */
"iconButton.plain.bg.pressed":"action.neutral.subtle.pressed","iconButton.plain.icon":"icon.muted",
"iconButton.soft.bg.default":"action.neutral.subtle.default","iconButton.soft.bg.pressed":"action.neutral.subtle.pressed","iconButton.soft.bg.active":"action.neutral.subtle.default","iconButton.soft.icon":"icon.default", /* active (on, like a saved post): the same fill, the icon is the filled drawing */
"iconButton.glow.icon":"icon.onColor",
/* glass: a small quiet button on a picture (remove a picked picture). A button on a picture takes action.neutral.subtle.default, here at 55% with a blur behind it. */
"iconButton.glass.bg.default":"action.neutral.subtle.default@55","iconButton.glass.icon":"icon.onColor",
/* brand: the violet fill, for the send button when there is text to send. Approved by the designer 2026-12-07. */
"iconButton.brand.bg.default":"action.brand.strong.default","iconButton.brand.bg.pressed":"action.brand.strong.pressed","iconButton.brand.icon":"icon.onColor",
/* verified badge: the small violet badge with a light check, next to a name. No states. Approved by the designer 2026-12-07. */
"verifiedBadge.bg":"icon.brand","verifiedBadge.check":"icon.onColor",
/* text field: one line of text in a pill ("Add a comment…"). focus: the cursor is in it. caret is the cursor line. Approved by the designer 2026-12-07. */
"textField.bg.default":"action.neutral.subtle.default","textField.bg.focus":"action.neutral.subtle.active","textField.text":"text.default","textField.placeholder":"text.muted","textField.caret":"icon.brand",
/* text field, the area kind: plain text for writing a post, no fill and no border. tag: a word that starts with #. It shares textField.caret. 2026-12-07. */
"textField.area.text":"text.default","textField.area.placeholder":"text.muted","textField.area.tag":"text.brand",
/* radio: the round mark for one choice out of a few. default is a ring; active (chosen) is a filled disc with a light check. 2026-12-07. */
"radio.border.default":"border.strong","radio.bg.active":"action.brand.strong.default","radio.mark":"icon.onColor",
/* action pill: comment, repost, like. liked is a kind: the heart and the count turn rose on a soft rose fill (the same rose at 16%). */
"actionPill.bg.default":"action.neutral.subtle.default","actionPill.bg.pressed":"action.neutral.subtle.pressed","actionPill.text":"text.onSubtle","actionPill.icon":"icon.onSubtle",
"actionPill.liked.bg":"plt.rose.strong.1@16","actionPill.liked.text":"plt.rose.strong.1","actionPill.liked.icon":"plt.rose.strong.1",
/* reposted is a kind too: soft violet, with light text and icon (the rule for a soft fill). Approved by the designer 2026-12-06. */
"actionPill.reposted.bg":"action.brand.subtle.default","actionPill.reposted.text":"text.onSubtle","actionPill.reposted.icon":"icon.onSubtle",
"badge.neutral.bg":"action.neutral.subtle.default","badge.neutral.text":"text.onSubtle","badge.brand.bg":"action.brand.subtle.default","badge.brand.text":"text.onSubtle", /* text on a soft fill is light (approved rule) */
"badge.error.bg":"plt.red.subtle.1","badge.error.text":"text.error",
"chip.bg.default":"surface.overlay","chip.bg.pressed":"action.neutral.subtle.default","chip.bg.selected":"action.brand.strong.default",
"chip.text.default":"text.default","chip.text.pressed":"text.default","chip.text.selected":"text.onColor","chip.border.default":"border.default",
"avatar.bg":"action.brand.subtle.default","avatar.text":"text.onSubtle","avatar.ring":"surface.default", /* bg shows while the photo loads and behind initials; text is the initials of a person with no photo; ring is the line around stacked avatars */
"switch.on.bg":"action.brand.strong.default","switch.on.knob":"icon.onColor","switch.off.bg":"border.default","switch.off.knob":"icon.onColor", /* knob is white, on and off (designer, 2026-12-06) */
"checkbox.bg.default":"surface.overlay","checkbox.bg.checked":"action.brand.strong.default","checkbox.border.default":"border.strong","checkbox.check":"icon.onColor",
"listItem.bg.default":"surface.overlay","listItem.bg.pressed":"action.neutral.subtle.default","listItem.text":"text.default","listItem.text.subtle":"text.subtle","listItem.icon":"icon.subtle","listItem.divider":"border.soft","listItem.danger.text":"text.error","listItem.danger.icon":"icon.error",
"topBar.bg":"surface.default","topBar.text":"text.default",
"topBar.action.text.default":"text.default","topBar.action.text.pressed":"text.subtle", /* the word at the start of the bar (Cancel): a text action with no fill. Its state is on the text */
/* comment: one comment under a post. like.default is the heart and its count when the like is off, like.liked when the user likes the comment (the rose of the like heart).
   subscribe teaser: the subscribe line under a post. thumb.ring is the edge between the pictures that overlap (the page color); lock.bg is the dark layer under the lock, on the last picture. */
"comment.text":"text.default","comment.text.subtle":"text.subtle","comment.like.default":"text.subtle","comment.like.liked":"plt.rose.strong.1","comment.divider":"border.soft",
"subscribeTeaser.text":"text.subtle","subscribeTeaser.border":"border.soft","subscribeTeaser.thumb.ring":"surface.default","subscribeTeaser.lock.bg":"surface.default@55","subscribeTeaser.lock.icon":"icon.onColor",
"headerTabs.text.default":"text.muted","headerTabs.text.active":"text.default","headerTabs.bg":"surface.default", /* bg: the band behind the tabs when they are pinned over a scrolled feed */
"media.count.bg":"surface.default@60","media.count.text":"text.onColor", /* the glass count on a row of multiple pictures */
"media.bg":"surface.overlay","media.locked.text":"text.onColor","media.locked.scrim":"surface.default@55","media.locked.ring":"text.onColor@16",
/* nav bar: only the active tab is purple, the bar stays neutral (designer, 2026-12-06) */
"navBar.bg":"surface.overlay","navBar.border":"border.default","navBar.item.bg.pressed":"action.neutral.subtle.pressed","navBar.item.bg.active":"action.brand.subtle.active","navBar.icon.default":"icon.muted","navBar.icon.pressed":"icon.muted","navBar.icon.active":"icon.default","navBar.dot":"icon.brand",
/* toast: a short message at the top of the screen. bottom sheet: only the container; scrim is the dark layer over the page behind it. */
"toast.bg":"surface.overlay","toast.border":"border.default","toast.text":"text.default","toast.icon":"icon.brand","toast.action.text":"text.brand",
"bottomSheet.bg":"surface.overlay","bottomSheet.handle":"border.strong","bottomSheet.scrim":"surface.default@60","bottomSheet.text":"text.default",
/* media choice: one tile of a picker grid. bg shows while the picture loads. active is chosen: a violet line around the tile, and the empty ring (mark.border) turns into a violet disc with its number. time: the glass label with the length of a video. */
"mediaChoice.bg":"surface.overlay","mediaChoice.border.active":"action.brand.strong.default","mediaChoice.mark.border":"icon.onColor","mediaChoice.mark.bg.active":"action.brand.strong.default","mediaChoice.mark.text":"text.onColor","mediaChoice.time.bg":"surface.default@60","mediaChoice.time.text":"text.onColor",
/* empty state: an icon in a ring, a title, a small line. progress row: it has no fill of its own, it sits on the page color (designer, 2026-12-06). fill is the part of the line that is done; it is a palette color, because a part with no states takes no action token. */
"emptyState.ring":"surface.overlay","emptyState.icon":"icon.subtle","emptyState.text":"text.default","emptyState.text.subtle":"text.subtle",
"progressRow.text":"text.default","progressRow.track":"border.default","progressRow.fill":"plt.violet.strong.1",
"post.placeholder":"surface.overlay", /* the gray shapes of a post that is loading */
"post.text":"text.default","post.text.subtle":"text.subtle","post.text.tag":"text.brand","post.divider":"border.soft",
"card.bg":"surface.overlay","card.border":"border.soft","card.text":"text.default","card.text.subtle":"text.subtle"};
const COMPINFO={button:["Button"],iconButton:["Icon button"],verifiedBadge:["Verified badge"],textField:["Text field"],actionPill:["Action pill"],badge:["Badge"],chip:["Chip"],avatar:["Avatar"],headerTabs:["Header tabs"],media:["Media"],toast:["Toast"],emptyState:["Empty state"],progressRow:["Progress row"],post:["Post"],bottomSheet:["Bottom sheet"],mediaChoice:["Media choice"],switch:["Switch"],checkbox:["Checkbox"],radio:["Radio"],listItem:["List item"],topBar:["Top bar"],comment:["Comment"],subscribeTeaser:["Subscribe teaser"],navBar:["Nav bar"],card:["Card"],page:["Page"]};

/* ---- numbers ---- */
const UNITS=[["0",0],["0.5",2],["1",4],["1.5",6],["2",8],["2.5",10],["3",12],["3.5",14],["4",16],["5",20],["6",24],["8",32],["10",40],["12",48]];
const FAMILIES={"family.inter":'"Inter",system-ui,-apple-system,sans-serif'};
const FONTS={"font.display":"family.inter","font.body":"family.inter"};
/* text styles: one token holds the size (px); the font comes with the role. Weight is set by the part. */
/* text styles, approved 2026-12-06: Inter for everything, 8 sizes from the rough screens. No display style: no screen uses one. */
const TYPES=[["type.heading.lg",24,"font.display"],["type.heading.md",22,"font.display"],
 ["type.title.md",17,"font.body"],["type.body.lg",16,"font.body"],["type.body.md",15,"font.body"],
 ["type.label.md",14,"font.body"],["type.label.sm",13,"font.body"],["type.caption",12,"font.body"]];
/* radius roles: named by what the part is, not by the size */
/* corners, approved 2026-12-06 */
const RADII=[["radius.control","999px","Things you press are fully round: button, chip, pill, the comment field."],
 ["radius.container","unit.5","Boxes that hold content: pictures in a post, cards."],
 ["radius.overlay","unit.6","Things that cover the page: sheets and dialogs."],
 ["radius.full","999px","Always round: avatar, switch, badge."]];
/* line width, icon sizes and the glow, approved 2026-12-06. Every kind here must have an export rule in engine/tokens-json.js (build.py stops if not). */
const STROKES={"stroke.default":"1px","stroke.strong":"2px"},
 /* avatar sizes (component size tokens, pattern [part].[size].size): sm in the nav and in stacks, md in the feed, lg for later screens */
 SIZES={"size.icon.sm":"unit.4","size.icon.md":"unit.5","size.icon.lg":"unit.6","avatar.sm.size":"unit.6","avatar.md.size":"unit.8","avatar.lg.size":"unit.10"},
 /* shadow.glow: light edge (brand.200), bright bottom (brand.100), violet glow around (brand.500 and brand.600). The only shadow in the app. */
 SHADOWS={"shadow.glow":"inset 0 0 0 1.5px rgba(213,203,255,.95),inset 0 -14px 16px -8px rgba(233,227,255,.75),0 0 0 1px rgba(113,95,252,.55),0 4px 20px rgba(113,95,252,.9),0 0 44px rgba(89,71,244,.6)"};
/* Screen spacing: the only tokens that change with the screen size. */
const SCREENS={"page.padding.x":["unit.4","the screen edge"],"page.gap":["unit.3","between stacked blocks"]};
/* Component spacing: only parts that repeat. Each points to the unit list. */
const CSP={"page.padding.x":"unit.4","page.gap":"unit.3",
 "button.md.padding.x":"unit.5","button.md.padding.y":"unit.3","button.sm.padding.x":"unit.4","button.sm.padding.y":"unit.2",
 "textField.padding.x":"unit.4","textField.padding.y":"unit.3",
 "actionPill.padding.x":"unit.3","actionPill.padding.y":"unit.2","actionPill.gap":"unit.1.5",
 "badge.padding.x":"unit.2","badge.padding.y":"unit.1","badge.gap":"unit.1",
 "chip.padding.x":"unit.3","chip.padding.y":"unit.1.5",
 "listItem.padding.x":"unit.4","listItem.padding.y":"unit.3","listItem.gap":"unit.3",
 "card.padding":"unit.4","topBar.padding.x":"unit.3", /* 12: a plain Icon button is 44 wide, so its icon sits 22 from the edge */
 "comment.padding.x":"unit.4","comment.padding.y":"unit.3","comment.gap":"unit.2.5",
 "subscribeTeaser.padding.x":"unit.4","subscribeTeaser.padding.y":"unit.2","subscribeTeaser.gap":"unit.3",
 "headerTabs.gap":"unit.4","media.row.gap":"unit.2",
 "emptyState.gap":"unit.4","progressRow.padding.x":"unit.4","progressRow.padding.y":"unit.2","progressRow.gap":"unit.3","navBar.padding":"unit.1.5","navBar.gap":"unit.1",
 "toast.padding.x":"unit.4","toast.padding.y":"unit.3","toast.gap":"unit.2",
 "post.padding.x":"unit.4","post.padding.y":"unit.4","post.gap":"unit.2.5",
 "bottomSheet.padding.x":"unit.4","bottomSheet.padding.y":"unit.4"};

/* ---- t(): one place that sets a color AND records which token it is. bg fill · fg text · bd border color · ln a line drawn with the text color ---- */
const BAD=new Set();
const vn=n=>"--"+n.replace(/\./g,"-");
const PROP={bg:"background",fg:"color",bd:"border-color",ln:"color"},LAB={bg:"Fill",fg:"Text",bd:"Border",ln:"Line",ic:"Icon"};
const cv=val=>{const m=/^(.*)@(\d+)$/.exec(val),n=m?m[1]:val;if(!T[n]&&!COMP[n])BAD.add(n);const v=`var(${vn(n)})`;return [m?`color-mix(in srgb,${v} ${m[2]}%,transparent)`:v,n+(m?` at ${m[2]}%`:"")]};
const t=(o,extra="")=>{let c=extra,d=[];for(const k in o){if(!o[k])continue;const [v,l]=cv(o[k]);c+=`;${PROP[k]}:${v}`;d.push(LAB[k]+": "+l)}return ` style="${c.replace(/^;/,"")}" data-t="${d.join("|")}"`};
const I={};
const ic=(n,tok,cls="")=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="color:${cv(tok)[0]}" data-t="Icon: ${tok}">${I[n]||(BAD.add("icon:"+n),"")}</svg>`;
const KIT=[];  /* [name, description, draw function] */
