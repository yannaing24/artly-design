/* ===== Foundations pages: the core values. Every table and sample is made from the same token maps the parts use. ===== */
const D_sw=(ref,o)=>`<i class="sw" style="background:${o?`color-mix(in srgb,${hex(ref)} ${o}%,transparent)`:hex(ref)}"></i>${ref}${o?` at ${o}%`:""}`;
const D_tbl=(head,rows,cls="")=>`<div class="ttw"><table class="tt ${cls}"><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const D_grp=(title,note,inner,open)=>`<details class="grp"${open?" open":""}><summary><span>${title}</span><small>${note}</small></summary>${inner}</details>`;
/* one value column per theme (THEMES in core.js): one column, "Value", when the product has one theme */
const D_sem=keys=>D_tbl(["Token",...THI.map(thCol)],keys.map(k=>[`<code>${k}</code>`,...THI.map(i=>D_sw(T[k][i]))]));
/* a few real parts, for the Themes page (shown only with two themes) */
const D_sample=()=>`<div class="stack" style="width:300px">${chips(["All","Saved","Recent"])}${card(li("bell","Notifications","Every day at 9",sw(1))+li("heart","Saved","12 items",badge("brand","New")),0)}<div class="kr">${btn("primary","Continue")}${btn("secondary","Cancel")}</div></div>`;
const D_pre=p=>Object.keys(T).filter(k=>k.startsWith(p));
const D_TYS={"type.display.md":"Good morning","type.heading.lg":"Your week","type.heading.md":"Saved items","type.title.md":"Settings","type.body.lg":"Continue","type.body.md":"Notifications","type.label.md":"All · Saved · Recent","type.label.sm":"Every day at 9","type.caption":"Home · Search · Inbox"};
const D_TYW=n=>/display|heading|title/.test(n)?700:/label|body\.lg/.test(n)?600:500;
Object.assign(PAGES,{
 colors:{kind:"doc",level:"Foundations",title:"Colors",desc:`Color tokens come in three layers. A part never takes a raw color: it takes a name with a meaning${ONE_THEME?"":", and that name knows its light and its dark value"}.`,body:()=>{
  const act=[...new Set(D_pre("action.").map(k=>k.split(".").slice(0,3).join(".")))];
  return `<h2 id="layers">Three layers</h2><div class="lay3"><div><i>1 · Primitive</i><b>Raw values</b><span>The only place a real color lives: the gray, the brand scale and the feedback scales.${ONE_THEME?"":" No light or dark here."}</span></div><div><i>2 · Semantic</i><b>Meaning${ONE_THEME?"":", and light / dark"}</b><span>surface, action, text, icon, border, palette. ${ONE_THEME?"Each name points to one raw value.":"Each name points to one raw value per theme. The theme switch lives only here."}</span></div><div><i>3 · Component</i><b>Every part</b><span>Each part has its own color tokens, like button.primary.bg.default. Each points to a Semantic token. You find them on the page of each part.</span></div></div>
  <h2 id="primitive">Primitive</h2><p class="sub">Placeholder values until set-up. The brand scale is built around one brand color.</p>
  <div>${Object.keys(R).map(sc=>`<div class="scale"><b>${sc}</b>${STEPS.map(st=>`<span><i style="background:${RAW[sc+"."+st]}"></i>${st}</span>`).join("")}</div>`).join("")}</div>
  ${D_tbl(["Named palette","Points to"],Object.entries(NAMED).map(([k,v])=>[`<code>${k}</code>`,`<code>${v}</code>`]))}
  <h2 id="semantic">Semantic</h2><p class="sub">${ONE_THEME?"The value":"The light and the dark value"} of every name.</p>
  ${D_grp("Surface","backgrounds, no states",D_sem(D_pre("surface.")),1)}
  ${act.map(a=>D_grp(a,"things you press, and their states",D_sem(D_pre(a+".")))).join("")}
  ${D_grp("Text","",D_sem(D_pre("text.")),1)}${D_grp("Icon","same names as text",D_sem(D_pre("icon.")))}${D_grp("Border","lines",D_sem(D_pre("border.")))}
  ${D_pre("plt.").length?D_grp("Palette","extra colors for colorful parts",D_sem(D_pre("plt."))):""}`}},
 typography:{kind:"doc",level:"Foundations",title:"Typography",desc:"Two kinds of token: fonts, and text styles. Use the text style token: it is the thing to apply. The font comes with the role of the style, and the weight belongs to the part.",body:()=>`
  <h2 id="fonts">Fonts</h2>${D_tbl(["Token","Points to","Font"],Object.keys(FONTS).map(f=>[`<code>${f}</code>`,`<code>${FONTS[f]}</code>`,`<span style="font:600 17px ${FAMILIES[FONTS[f]].replace(/"/g,"&quot;")}">${famName(f)}</span>`]))}
  <h2 id="styles">Text styles</h2><p class="sub">Each row is drawn at its real size.</p>
  <div class="spec ui themed">${TYPES.map(r=>`<div><span><code>${r[0]}</code><small>${r[1]} px · ${famName(r[2])}</small></span><span style="font-family:var(${vn(r[2])});font-size:var(${vn(r[0])});font-weight:${D_TYW(r[0])}">${D_TYS[r[0]]||"Text"}</span><small></small></div>`).join("")}</div>
  <h2 id="rules">Rules</h2><ul class="rules"><li><b>Named by role, not by size:</b> display, heading, title, body, label, caption.</li><li><b>Use the text style token,</b> not a raw font or size.</li><li><b>The weight belongs to the part.</b></li><li><b>Only sizes from the list.</b></li></ul>`},
 spacing:{kind:"doc",level:"Foundations",title:"Spacing",desc:"One list of numbers. Every padding, gap and margin picks a step from it. A part that repeats gets its own spacing tokens, shown on its page; a one-time space uses the list directly.",body:()=>`
  <h2 id="units">The unit list</h2><p class="sub">One unit is 4 px. <code>unit.4</code> is 16 px.</p>
  <div class="units">${UNITS.filter(u=>u[1]>0).map(u=>`<div><code>unit.${u[0]}</code><span>${u[1]} px</span><i style="width:${u[1]*2}px;max-width:100%"></i></div>`).join("")}</div>
  <h2 id="screens">Screen spacing</h2><p class="sub">The only tokens that change with the screen size.</p>
  ${D_tbl(["Token","Points to","Value","What it is"],Object.entries(SCREENS).map(([k,v])=>[`<code>${k}</code>`,`<code>${v[0]}</code>`,pxOf(v[0]),v[1]]))}
  <h2 id="rules">Rules</h2><ul class="rules"><li><b>Only numbers from the list.</b></li><li><b>A part that repeats gets its own tokens.</b> A one-time space uses the list directly.</li><li><b>Height is not a token.</b> A button is its padding plus its text.</li><li><b>Fixed sizes are not tokens:</b> the icon button square, the switch, the avatar.</li></ul>`},
 radius:{kind:"doc",level:"Foundations",title:"Radius",desc:"Corners are named by what the part is, not by how big the corner is. Change these values and the whole product changes shape, without opening a component.",body:()=>`
  <h2 id="roles">The roles</h2><p class="sub">Each box is drawn at twice the real corner size.</p><div class="rads">${RADII.map(r=>{const px=UPX[r[1]]?parseFloat(UPX[r[1]]):999;return `<div><div class="rbox"><i class="sq" style="border-radius:${Math.min(px*2,999)}px"></i></div><code>${r[0]}</code><small>${UPX[r[1]]?`<code>${r[1]}</code> → ${pxOf(r[1])}`:"999 px → fully round"}</small><small>${r[2]}</small></div>`}).join("")}</div>
  <h2 id="rules">Rules</h2><ul class="rules"><li><b>A brand choice,</b> set once.${ONE_THEME?"":" No light or dark value."}</li><li><b>Named by role:</b> control, container, overlay, full.</li></ul>`},
 themes:{kind:"doc",level:"Foundations",title:"Themes",desc:"Two themes, light and dark. A token keeps its name; only its value changes. So a part is drawn once and works in both.",body:()=>`
  <h2 id="side">The same parts, both themes</h2><div class="two"><div class="ui light"><small>Light</small>${D_sample()}</div><div class="ui dark"><small>Dark</small>${D_sample()}</div></div>
  <h2 id="values">One name, two values</h2>${D_tbl(["Token","Light","Dark"],["surface.base","surface.overlay","text.default","text.subtle","border.soft","action.brand.strong.default","action.neutral.subtle.default"].filter(k=>T[k]).map(k=>[`<code>${k}</code>`,D_sw(T[k][0]),D_sw(T[k][1])]))}
  <h2 id="rules">How dark mode is made</h2><ul class="rules"><li><b>The switch lives only in the Semantic layer.</b> Primitive values and components do not know about themes.</li><li><b>Dark mode is a neutral charcoal,</b> with no glowing colored fills.</li></ul>`}});
/* the check "every menu item has a page" is at the end of story.js: it must run after every page file, and structure.js comes after this file */
/* "Not components → Kept at UI level": pieces on the screens that did NOT become a component, each with the reason and a small drawn preview.
   Made from keptList(): UILEVEL (this project) or KEPT (the template), in components/90-kept-at-ui-level.js. Add an entry there for a new decision.
   The preview: UIDRAW[name] when build.py drew it from the screen's own function (pages/ is not in the storybook), else the entry's draw(), in the current theme.
   UINOPART (optional): pieces that looked like a new part, but a part we have does the job. */
const keptList=()=>typeof UILEVEL!="undefined"?UILEVEL:typeof KEPT!="undefined"?KEPT:[];
const fmtDay=d=>{const p=d.split("-");return +p[2]+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][p[1]-1]+" "+p[0]};
PAGES.uilevel={kind:"doc",level:"Not components",title:"Kept at UI level",desc:"Pieces on the screens that look like a part, but were decided not to be a component. The screen draws them from parts we have. Each one has the reason, the day it was decided, and a preview.",body:()=>{const L=keptList(),NP=typeof UINOPART!="undefined"?UINOPART:[];
 return `<h2 id="list">What stays at UI level</h2><p class="sub">${L.length} ${L.length==1?"decision":"decisions"}. Each one is still drawn on its screens; it has no page of its own here and no tokens of its own.</p>
 ${L.length?`<div class="kept">${L.map(u=>{let pic="";const pre=typeof UIDRAW!="undefined"&&UIDRAW[u.name];if(pre)pic=pre.replace(/data-img="(\w+)"/g,(m,k)=>`src="${IMG[k]}"`);else try{pic=u.draw?u.draw():""}catch(e){}
  return `<section class="keptc" id="kept-${u.name.toLowerCase().replace(/[^a-z]+/g,"-")}"><header><h3>${esc(u.name)}</h3><small>Decided ${fmtDay(u.date)}</small></header>
  <p class="kw">${u.what}</p>${pic?`<div class="keptpic ui themed ${mode()?"dark":"light"}">${pic}</div>`:""}
  <dl><dt>Why not a component</dt><dd>${u.why}</dd>
  <dt>Later</dt><dd>${u.later?"It can become a component when a second real place needs it. "+u.later:"Not planned."}</dd>
  ${u.screens&&u.screens.length?`<dt>On screens</dt><dd>${u.screens.map(id=>`<a href="${LINKS.sheet}#${id}" target="_blank" rel="noopener">${id} ↗</a>`).join(" ")}</dd>`:""}</dl></section>`}).join("")}</div>`:`<p class="sub">Nothing yet. Add an entry to <code>components/90-kept-at-ui-level.js</code>.</p>`}
 ${NP.length?`<h2 id="nopart">No new part needed</h2><p class="sub">These looked like a new part, but a part we have does the job.</p>
 <div class="kept">${NP.map(u=>`<section class="keptc"><header><h3>${esc(u.name)}</h3><small>Decided ${fmtDay(u.date)}</small></header><p class="kw">${u.what}</p><dl><dt>Drawn with</dt><dd>${u.how}</dd>
  <dt>On screens</dt><dd>${u.screens.map(id=>`<a href="${LINKS.sheet}#${id}" target="_blank" rel="noopener">${id} ↗</a>`).join(" ")}</dd></dl></section>`).join("")}</div>`:""}
 <h2 id="rule">The rule</h2><ul class="rules"><li><b>A component</b> is used on its own in more than one real place.</li><li><b>UI level</b> is one piece of a bigger thing, the body of one page, or a few parts in a row on one page. The screen draws it from parts we have.</li><li><b>It can change:</b> when a second real place needs it, it becomes a component then.</li></ul>`}};
