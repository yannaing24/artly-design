/* Nav item (Atoms): one tab of the Nav bar. Three states: default, pressed, active. Only active is violet: it glows (gradient.glow) and shows the filled icon.
   It became its own atom on 2026-12-07 (the rule: a piece of a bigger part that has its own states is its own atom). Its tokens keep their names (navBar.item.*, navBar.icon.*, navBar.dot*). */
COMPS.push("navitem");
/* a fill with layers (a tint over a fill, a light, a glow) is set in the style, the way the glow look of Icon button sets it. tok: the tokens it uses, with their role, for the inspector. Nav bar uses these two too. */
const navV=n=>`var(${vn(n)})`;
const navSt=(css,tok)=>(tok.forEach(x=>{const n=x.split(": ")[1];if(!COMP[n]&&!GRAD[n])BAD.add(n)}),t({},css).replace('data-t=""',`data-t="${tok.join("|")}"`));
/* the fill of an item: none at rest, navBar.item.bg.pressed when pressed; active, it glows */
const navItSt=st=>st=="active"?navSt(`background:var(--gradient-glow);box-shadow:inset 0 1px 0 ${navV("navBar.item.edge.active")},0 4px 18px ${navV("navBar.item.glow.active")}`,["Fill: gradient.glow","Line: navBar.item.edge.active","Glow: navBar.item.glow.active"]):t({bg:st=="pressed"?"navBar.item.bg.pressed":null});
/* the unread dot: its ring takes the pill color, so it is the same two layers (navBar.tint over navBar.dot.ring) */
const navDot=()=>`<i class="dot"${navSt(`background:${navV("navBar.dot")};box-shadow:0 0 0 var(--stroke-strong) ${navV("navBar.tint")},0 0 0 var(--stroke-strong) ${navV("navBar.dot.ring")}`,["Fill: navBar.dot","Line: navBar.dot.ring","Line: navBar.tint"])}></i>`;
/* navItem(icon, state, dot). icon: home, search, bell, or "me" (the user's own avatar). dot: 1 shows the unread dot. quiet: storybook only, a dimmed item that is context (no data-c, not read). */
const navItem=(k,st="default",dot=0,quiet=0)=>`<span class="it${quiet?" sb-quiet":""}"${quiet?"":` data-c="Nav item"`}${navItSt(st)}>${k=="me"?avatar(PEOPLE[0].av,"sm"):ic(st=="active"?k+"Fill":k,"navBar.icon."+st,"l")}${dot?navDot():""}</span>`;
/* storybook only: the item in its place in the pill; the other items are quiet. pick: the Icon option. */
const NAVIT={"home":"home","search":"search","notifications":"bell","notifications, unread":"bell","profile":"me"};
const navItemDemo=(pick,st)=>{const k=NAVIT[pick];return `<div class="nav"><div class="grp"${navPill()}>${["home","search","bell","me"].map(x=>x==k?navItem(x,st,pick.endsWith("unread")):navItem(x,"default",0,1)).join("")}</div></div>`};
KIT.push(["Nav item","One tab of the Nav bar: an icon, or the user's avatar for the last tab. Three states: default, pressed and active. Only active is violet: it glows (gradient.glow) and shows the filled icon. The bell can carry an unread dot.",()=>navItemDemo("home","active")]);
PAGES.navitem={level:"Atoms",title:"Nav item",desc:kitDesc("Nav item"),on:()=>null,base:1,
  /* one block. Icon only picks the sample tab (and the dot on the bell): it makes no blocks. */
  props:[{k:"state",label:"State",opts:["default","pressed","active"]},{k:"icon",label:"Icon",opts:Object.keys(NAVIT),sample:1}],
  render:p=>`<div style="padding:var(--unit-6)">${navItemDemo(p.icon,p.state)}</div>`,states:["default","pressed","active"],
  notes:{color:"No fill at rest; pressed, its fill is navBar.item.bg.pressed. Active, it glows: the fill gradient.glow, a white top edge navBar.item.edge.active and a soft glow navBar.item.glow.active. A gradient is not a color token, so it is set in the style, like the glow look of Icon button. Every state has its own icon token, all white: navBar.icon.default, navBar.icon.pressed, and navBar.icon.active, which uses the filled drawing. The unread dot is navBar.dot; its ring is navBar.dot.ring with the tint navBar.tint over it, so it takes the pill color.",
   spacing:"Fixed sizes, not tokens: an item is 66 by 46. Icons are 24 (size.icon.lg). The avatar is avatar.sm.size. The dot is 8.",
   type:"No text: an item has no label.",
   radius:"Fully round (radius.control)."},
  usage:["Use it only inside the Nav bar.","Active: the page you are on. Only one item is active.","The last item is the user's own avatar. The bell can show a dot for unread news."],
  gallery:()=>kv("Each icon, active",`<div style="display:flex;flex-direction:column;gap:var(--unit-8);padding:var(--unit-6)">${["home","search","notifications, unread","profile"].map(x=>navItemDemo(x,"active")).join("")}</div>`)};
