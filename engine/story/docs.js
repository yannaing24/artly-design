/* ===== Foundations pages: the core values. Every table and sample is made from the same token maps the parts use. ===== */
const D_sw=(ref,o)=>`<i class="sw" style="background:${o?`color-mix(in srgb,${hex(ref)} ${o}%,transparent)`:hex(ref)}"></i>${ref}${o?` at ${o}%`:""}`;
const D_tbl=(head,rows,cls="")=>`<div class="ttw"><table class="tt ${cls}"><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const D_grp=(title,note,inner,open)=>`<details class="grp"${open?" open":""}><summary><span>${title}</span><small>${note}</small></summary>${inner}</details>`;
const D_sem=keys=>D_tbl(["Token","Light","Dark"],keys.map(k=>[`<code>${k}</code>`,D_sw(T[k][0]),D_sw(T[k][1])]));
const D_pre=p=>Object.keys(T).filter(k=>k.startsWith(p));
const D_TYS={"type.display.md":"Good morning","type.heading.lg":"Your week","type.heading.md":"Saved items","type.title.md":"Settings","type.body.lg":"Continue","type.body.md":"Notifications","type.label.md":"All · Saved · Recent","type.label.sm":"Every day at 9","type.caption":"Home · Search · Inbox"};
const D_TYW=n=>/display|heading|title/.test(n)?700:/label|body\.lg/.test(n)?600:500;
const D_sample=()=>`<div class="stack" style="width:300px">${chips(["All","Saved","Recent"])}${card(li("bell","Notifications","Every day at 9",sw(1))+li("heart","Saved","12 items",badge("brand","New")),0)}<div class="kr">${btn("primary","Continue")}${btn("secondary","Cancel")}</div></div>`;
Object.assign(PAGES,{
 colors:{kind:"doc",level:"Foundations",title:"Colors",desc:"Color tokens come in three layers. A part never takes a raw color: it takes a name with a meaning, and that name knows its light and its dark value.",body:()=>{
  const act=[...new Set(D_pre("action.").map(k=>k.split(".").slice(0,3).join(".")))];
  return `<h2 id="layers">Three layers</h2><div class="lay3"><div><i>1 · Primitive</i><b>Raw values</b><span>The only place a real color lives: the gray, the brand scale and the feedback scales. No light or dark here.</span></div><div><i>2 · Semantic</i><b>Meaning, and light / dark</b><span>surface, action, text, icon, border, palette. Each name points to one raw value per theme. The theme switch lives only here.</span></div><div><i>3 · Component</i><b>Every part</b><span>Each part has its own color tokens, like button.primary.bg.default. Each points to a Semantic token. You find them on the page of each part.</span></div></div>
  <h2 id="primitive">Primitive</h2><p class="sub">Placeholder values until set-up. The brand scale is built around one brand color.</p>
  <div>${Object.keys(R).map(sc=>`<div class="scale"><b>${sc}</b>${STEPS.map(st=>`<span><i style="background:${RAW[sc+"."+st]}"></i>${st}</span>`).join("")}</div>`).join("")}</div>
  ${D_tbl(["Named palette","Points to"],Object.entries(NAMED).map(([k,v])=>[`<code>${k}</code>`,`<code>${v}</code>`]))}
  <h2 id="semantic">Semantic</h2><p class="sub">The light and the dark value of every name.</p>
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
  <h2 id="rules">Rules</h2><ul class="rules"><li><b>A brand choice,</b> set once. No light or dark value.</li><li><b>Named by role:</b> control, container, overlay, full.</li></ul>`},
 themes:{kind:"doc",level:"Foundations",title:"Themes",desc:"Two themes, light and dark. A token keeps its name; only its value changes. So a part is drawn once and works in both.",body:()=>`
  <h2 id="side">The same parts, both themes</h2><div class="two"><div class="ui light"><small>Light</small>${D_sample()}</div><div class="ui dark"><small>Dark</small>${D_sample()}</div></div>
  <h2 id="values">One name, two values</h2>${D_tbl(["Token","Light","Dark"],["surface.base","surface.overlay","text.default","text.subtle","border.soft","action.brand.strong.default","action.neutral.subtle.default"].filter(k=>T[k]).map(k=>[`<code>${k}</code>`,D_sw(T[k][0]),D_sw(T[k][1])]))}
  <h2 id="rules">How dark mode is made</h2><ul class="rules"><li><b>The switch lives only in the Semantic layer.</b> Primitive values and components do not know about themes.</li><li><b>Dark mode is a neutral charcoal,</b> with no glowing colored fills.</li></ul>`}});
/* every menu item has a page, and every kit part has a menu item */
NAVS.forEach(([h,items])=>items.forEach(([n,id])=>{if(!id||!PAGES[id])BAD.add("menu item without a page: "+n);else if(PAGES[id].title!=n)BAD.add("menu name is not the page title: "+n)}));
KIT.forEach(k=>{if(!NAVS.some(g=>g[1].some(it=>it[0]==k[0])))BAD.add("kit part without a page: "+k[0])});
