/* ===== Tokens of Artly. Layers 1 and 2 (the foundations) hold real values, approved by the designer on 2026-12-06. Dark only: light and dark are the same.
   Layer 3 (components): the parts of the Home screen are built (2026-12-06). Chip, Switch, Checkbox, List item, Top bar and Card are still the template's starter set.
   Layer 1 Primitive: raw color scales, the unit list, font families.
   Layer 2 Semantic: meaning. The only place where light and dark switch.
   Layer 3 Component: color tokens for every part, named Object.Element.Modifier (button.primary.bg.default), spacing tokens for parts that repeat. A component color token points to a Semantic token, never to a raw color.
   Phone app: no hovered state. States are default, pressed, selected or on, disabled. */
/* The neutral scale: its name is set here once (Artly: zinc). To rename it, change only this line. */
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
/* growth: a number that went up (analytics). Green 400 reads well on the dark page. The designer asked for it 2026-12-07. */
add("plt.green.strong.1","green.400");
/* the fill of a glowing button (the "add post" button; later Subscribe). Straight gradient, top to bottom. Use it together with shadow.glow. */
const GRAD={"gradient.glow":{angle:180,stops:[["plt.violet.strong.1",0],["action.brand.strong.default",100]]},
 /* pressed: the same fill one step deeper (the rule for a gradient you can tap). Used by Button glow (2026-12-07). */
 "gradient.glow.pressed":{angle:180,stops:[["action.brand.strong.default",0],["action.brand.strong.pressed",100]]}};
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
/* glow: Subscribe on the Plan card. Its fill is gradient.glow (pressed: gradient.glow.pressed) with shadow.glow, set in the part like the glow Icon button. Disabled is a flat gray fill with no glow. 2026-12-07. */
"button.glow.bg.disabled":"action.brand.strong.disabled","button.glow.text.default":"text.onColor","button.glow.text.pressed":"text.onColor","button.glow.text.disabled":"text.muted",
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
/* plan card: one plan on a violet card (PROF-03). The fill is three layers, because a mix of colors cannot be one token: bg, then tint fading down from the top, then light from the top right corner.
   The card is a soft (subtle) fill, so its text and checks are the onSubtle colors. mark is "Most popular". 2026-12-07. */
"planCard.bg":"action.brand.subtle.default","planCard.tint":"action.brand.strong.default@36","planCard.light":"plt.violet.strong.1@46","planCard.border":"plt.violet.strong.1@34",
"planCard.text":"text.onSubtle","planCard.icon":"icon.onSubtle","planCard.mark.bg":"text.onSubtle@16","planCard.mark.text":"text.onSubtle",
"headerTabs.text.default":"text.muted","headerTabs.text.active":"text.default","headerTabs.bg":"surface.default", /* bg: the band behind the tabs when they are pinned over a scrolled feed */
/* header tabs, the line kind (Artist profile, approved by the designer 2026-12-07): small tabs that share the row, a line under the open one (underline.active), a thin line under the row (divider). A tab can carry a small lock icon. bg: the band when pinned. */
"headerTabs.line.text.default":"text.muted","headerTabs.line.text.pressed":"text.subtle","headerTabs.line.text.active":"text.default","headerTabs.line.icon.default":"icon.muted","headerTabs.line.icon.pressed":"icon.subtle","headerTabs.line.icon.active":"icon.default","headerTabs.line.underline.active":"text.default","headerTabs.line.divider":"border.soft","headerTabs.line.bg":"surface.default",
"media.count.bg":"surface.default@60","media.count.text":"text.onColor", /* the glass count on a row of multiple pictures */
"media.bg":"surface.overlay","media.locked.text":"text.onColor","media.locked.scrim":"surface.default@55","media.locked.ring":"text.onColor@16",
/* picture: one square picture of a post, its own atom (2026-12-07; these were pictureGrid.tile.*). bg shows while a picture loads. scrim.pressed: a light dark layer while a finger is on it. locked (subscriber-only post): the dark layer of a locked Media, with a lock. */
"picture.bg":"surface.overlay","picture.scrim.pressed":"action.neutral.subtle.pressed@40","picture.locked.scrim":"surface.default@55","picture.locked.icon":"icon.onColor",
/* nav bar, the calm look picked by the designer (2026-12-07, it was variant B): the pill is near the surface color, with a small violet tint and a faint violet light at its top. Only the active tab is violet: it glows (gradient.glow, set in the part).
   bg and tint are two layers: a mix of two colors cannot be one token. The + button is flat: its own fill with the same tint over it. The ring of the dot takes the pill color the same way. */
"navBar.bg":"surface.overlay","navBar.tint":"action.brand.subtle.default@12","navBar.light":"plt.violet.strong.1@5","navBar.edge":"plt.violet.strong.1@14",
"navBar.item.bg.pressed":"action.neutral.subtle.pressed","navBar.item.edge.active":"icon.onColor@36","navBar.item.glow.active":"action.brand.strong.default@55",
"navBar.icon.default":"icon.default","navBar.icon.pressed":"icon.default","navBar.icon.active":"icon.onColor","navBar.dot":"icon.brand","navBar.dot.ring":"surface.overlay",
"navBar.add.bg.default":"action.neutral.subtle.default","navBar.add.bg.pressed":"action.neutral.subtle.pressed","navBar.add.icon":"icon.default",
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
/* rating stars: five stars, filled ones amber, empty ones quiet. No states. Rating summary: the big score between two laurels. Review card: one review of a subscription. 2026-12-07. */
"ratingStars.filled.icon":"plt.amber.strong.1","ratingStars.empty.icon":"icon.muted",
"ratingSummary.text":"text.default","ratingSummary.text.subtle":"text.subtle","ratingSummary.laurel":"icon.muted",
"reviewCard.text":"text.default","reviewCard.text.subtle":"text.subtle",
/* stat card: one number of the dashboard (Analytics, approved for the storybook 2026-12-07). chosen: the card the chart shows, a violet edge. no data: the number is quiet, with a short muted line.
   The change pill: up green (plt.green.strong.1), down red, each on the same color at 14%. */
"statCard.bg.default":"surface.overlay","statCard.bg.pressed":"action.neutral.subtle.pressed","statCard.border.default":"border.soft","statCard.border.chosen":"action.brand.strong.default",
"statCard.text":"text.default","statCard.text.subtle":"text.subtle","statCard.text.muted":"text.muted",
"statCard.change.up.bg":"plt.green.strong.1@14","statCard.change.up.text":"plt.green.strong.1","statCard.change.down.bg":"text.error@14","statCard.change.down.text":"text.error",
/* post stats row: one post with its numbers (ANL-02, 2026-12-07). No fill at rest; pressed: a soft gray fill behind the row. lock: the small dark disc with a lock on a subscriber-only post. divider: the line between two rows. */
"postStatsRow.bg.pressed":"action.neutral.subtle.pressed","postStatsRow.thumb.bg":"surface.overlay","postStatsRow.lock.bg":"surface.default@60","postStatsRow.lock.icon":"icon.onColor",
"postStatsRow.text":"text.default","postStatsRow.text.subtle":"text.subtle","postStatsRow.icon":"icon.subtle","postStatsRow.sparkline":"text.brand","postStatsRow.divider":"border.soft",
/* chart: two kinds, line and compare (Analytics, approved for the storybook 2026-12-07). Shared: text, grid, the main line (series: default; ghost when there is no data yet) and the ring of a dot (the Card color).
   line: the soft area under the line, the dashed guide under today's point, today's value in a bubble. compare: its own softer area, the last period (dashed), the guide of the chosen day, the tooltip and its change pill. */
"chart.text":"text.default","chart.text.subtle":"text.subtle","chart.grid":"border.default","chart.series.default":"text.brand","chart.series.ghost":"text.muted","chart.dot.ring":"surface.overlay",
"chart.line.area":"text.brand@30","chart.line.guide":"text.brand@45","chart.line.bubble.bg":"action.brand.strong.default","chart.line.bubble.text":"text.onColor",
"chart.compare.area":"text.brand@26","chart.compare.previous":"text.subtle","chart.compare.guide":"text.subtle@60","chart.compare.tip.bg":"surface.default","chart.compare.tip.border":"border.default",
"chart.compare.change.up.bg":"plt.green.strong.1@14","chart.compare.change.up.text":"plt.green.strong.1","chart.compare.change.down.bg":"text.error@14","chart.compare.change.down.text":"text.error",
/* split bar: one bar cut in 2 or 3 parts, three violets from dark to light. The light one is two layers (a mix of two colors cannot be one token): part.3.base, with part.3.tint over it. */
"splitBar.text":"text.default","splitBar.text.subtle":"text.subtle","splitBar.part.1":"action.brand.strong.default","splitBar.part.2":"text.brand","splitBar.part.3.base":"text.onColor","splitBar.part.3.tint":"text.brand@40",
/* source bars: shares as rows. track: the quiet bar behind; fill: the share. */
"sourceBars.text":"text.default","sourceBars.track":"text.subtle@22","sourceBars.fill":"plt.violet.strong.1",
"card.bg":"surface.overlay","card.border":"border.soft","card.text":"text.default","card.text.subtle":"text.subtle"};
const COMPINFO={button:["Button"],iconButton:["Icon button"],verifiedBadge:["Verified badge"],textField:["Text field"],actionPill:["Action pill"],badge:["Badge"],chip:["Chip"],avatar:["Avatar"],headerTabs:["Header tabs"],"headerTabs.line.tab":["Header tab"],media:["Media"],picture:["Picture"],toast:["Toast"],emptyState:["Empty state"],progressRow:["Progress row"],post:["Post"],bottomSheet:["Bottom sheet"],mediaChoice:["Media choice"],switch:["Switch"],checkbox:["Checkbox"],radio:["Radio"],listItem:["List item"],topBar:["Top bar"],comment:["Comment"],subscribeTeaser:["Subscribe teaser"],planCard:["Plan card"],navBar:["Nav bar"],card:["Card"],ratingStars:["Rating stars"],ratingSummary:["Rating summary"],reviewCard:["Review card"],statCard:["Stat card"],postStatsRow:["Post stats row"],chart:["Chart"],splitBar:["Split bar"],sourceBars:["Source bars"],page:["Page"]};

/* ---- numbers ---- */
const UNITS=[["0",0],["0.5",2],["1",4],["1.5",6],["2",8],["2.5",10],["3",12],["3.5",14],["4",16],["5",20],["6",24],["8",32],["10",40],["12",48]];
const FAMILIES={"family.inter":'"Inter",system-ui,-apple-system,sans-serif'};
const FONTS={"font.display":"family.inter","font.body":"family.inter"};
/* text styles: one token holds the size (px); the font comes with the role. Weight is set by the part. */
/* text styles, approved 2026-12-06: Inter for everything, 8 sizes from the rough screens.
   type.display.lg (60): the big score of Rating summary (2026-12-07). The naming rules give display to "hero headline, big score". */
const TYPES=[["type.display.lg",60,"font.display"],["type.heading.lg",24,"font.display"],["type.heading.md",22,"font.display"],
 ["type.title.md",17,"font.body"],["type.body.lg",16,"font.body"],["type.body.md",15,"font.body"],
 ["type.label.md",14,"font.body"],["type.label.sm",13,"font.body"],["type.caption",12,"font.body"]];
/* radius roles: named by what the part is, not by the size */
/* corners, approved 2026-12-06 */
const RADII=[["radius.control","999px","Things you press are fully round: button, chip, pill, the comment field."],
 ["radius.container","unit.5","Boxes that hold content: pictures in a post, cards."],
 ["radius.overlay","unit.6","Things that cover the page: sheets and dialogs."],
 ["radius.full","999px","Always round: avatar, switch, badge."]];
/* line widths, sizes and shadows. Every kind here must have an export rule in engine/tokens-json.js (build.py stops if not). */
/* line width, icon sizes and the glow, approved 2026-12-06 */
const STROKES={"stroke.default":"1px","stroke.strong":"2px"},
 /* avatar sizes (component size tokens, pattern [part].[size].size): sm in the nav and in stacks, md in the feed, lg for later screens, xl on the profile (on the edge of the cover).
    xl is 92 with its ring: a number that is not on the unit list, so it is written in px (like radius.full). The designer's size from the profile draft, approved 2026-12-07. */
 SIZES={"size.icon.sm":"unit.4","size.icon.md":"unit.5","size.icon.lg":"unit.6","avatar.sm.size":"unit.6","avatar.md.size":"unit.8","avatar.lg.size":"unit.10","avatar.xl.size":"92px","ratingSummary.laurel.size":"unit.8"}, /* laurel: its width; the height follows the drawing (32 × 53) */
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
 "planCard.padding":"unit.4","planCard.gap":"unit.2","planCard.list.gap":"unit.2","planCard.mark.padding.x":"unit.2","planCard.mark.padding.y":"unit.1","planCard.mark.gap":"unit.1", /* gap: the card to the row under it */
 "headerTabs.gap":"unit.4","media.row.gap":"unit.2",
 "headerTabs.line.padding.x":"unit.1.5","headerTabs.line.tab.padding.y":"unit.3","headerTabs.line.tab.gap":"unit.1", /* the line kind: 6 at the row sides, 12 above and below the word of a tab, 4 between the lock and the word */
 "emptyState.gap":"unit.4","progressRow.padding.x":"unit.4","progressRow.padding.y":"unit.2","progressRow.gap":"unit.3","navBar.padding":"unit.1.5",
 "toast.padding.x":"unit.4","toast.padding.y":"unit.3","toast.gap":"unit.2",
 "post.padding.x":"unit.4","post.padding.y":"unit.4","post.gap":"unit.2.5",
 "bottomSheet.padding.x":"unit.4","bottomSheet.padding.y":"unit.4",
 "ratingStars.gap":"unit.0.5","ratingSummary.padding.x":"unit.4","ratingSummary.padding.y":"unit.6","ratingSummary.gap":"unit.3", /* gap: between the score and each laurel */
 "reviewCard.padding":"unit.4","reviewCard.gap":"unit.2",
 /* stat card: md 16 at the sides and the bottom (12 on top is unit.3 in the part), sm 12 by 10; the change pill 8 by 2 (6 on the arrow side, in the part) */
 "statCard.md.padding":"unit.4","statCard.md.gap":"unit.1","statCard.sm.padding.x":"unit.3","statCard.sm.padding.y":"unit.2.5","statCard.sm.gap":"unit.0.5",
 "statCard.change.padding.x":"unit.2","statCard.change.padding.y":"unit.0.5","statCard.change.gap":"unit.0.5",
 /* post stats row: md 12 above and below (lg has none: its Card gives it), 12 between the thumbnail, the text and the sparkline, 12 between the numbers */
 "postStatsRow.md.padding.y":"unit.3","postStatsRow.gap":"unit.3","postStatsRow.nums.gap":"unit.3",
 /* chart: 8 between the legend and the plot (compare). split bar: 12 between the bar and the legend, 2 between the parts. source bars: 6 between the rows, 12 between the name, the bar and the percent */
 "chart.gap":"unit.2","splitBar.gap":"unit.3","splitBar.bar.gap":"unit.0.5","sourceBars.gap":"unit.1.5","sourceBars.row.gap":"unit.3"}; /* review card: its own padding inside the Card; gap: between the avatar and the name, and the least space between the stars and the date */

/* ---- t(): one place that sets a color AND records which token it is. bg fill · fg text · bd border color · ln a line drawn with the text color ---- */
const BAD=new Set();
const vn=n=>"--"+n.replace(/\./g,"-");
const PROP={bg:"background",fg:"color",bd:"border-color",ln:"color"},LAB={bg:"Fill",fg:"Text",bd:"Border",ln:"Line",ic:"Icon"};
const cv=val=>{const m=/^(.*)@(\d+)$/.exec(val),n=m?m[1]:val;if(!T[n]&&!COMP[n])BAD.add(n);const v=`var(${vn(n)})`;return [m?`color-mix(in srgb,${v} ${m[2]}%,transparent)`:v,n+(m?` at ${m[2]}%`:"")]};
const t=(o,extra="")=>{let c=extra,d=[];for(const k in o){if(!o[k])continue;const [v,l]=cv(o[k]);c+=`;${PROP[k]}:${v}`;d.push(LAB[k]+": "+l)}return ` style="${c.replace(/^;/,"")}" data-t="${d.join("|")}"`};
const I={};
const ic=(n,tok,cls="")=>`<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="color:${cv(tok)[0]}" data-t="Icon: ${tok}">${I[n]||(BAD.add("icon:"+n),"")}</svg>`;
const KIT=[];  /* [name, description, draw function] */
