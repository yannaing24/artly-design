/* ===== Foundations, first page: the whole token structure in one place, so everyone can check names and values. Every row comes from the same token maps the parts use. ===== */
PAGES.structure={kind:"doc",level:"Foundations",title:"Token structure",desc:"How every token is built, from the raw value to the part that uses it. Open a part at the bottom to check its names and values.",body:()=>{
 const code=s=>`<code>${s}</code>`,ex="button.primary.bg.default",sem=semOf(ex),raw=T[sem][0],link=(id,s)=>`<a class="navto" href="#${id}">${s}</a>`;
 const ty=TYPES.find(r=>r[0]=="type.display.md"),rad=RADII.find(r=>r[0]=="radius.container"),sp=CSP["button.padding.x"];
 const groups={};Object.keys(COMP).concat(Object.keys(CSP)).forEach(k=>(groups[k.split(".")[0]]=groups[k.split(".")[0]]||[]).push(k));
 const part=g=>{const c=groups[g].filter(k=>COMP[k]),s=groups[g].filter(k=>CSP[k]);
  return D_grp(COMPINFO[g]?COMPINFO[g][0]:g=="page"?"Screen":g,groups[g].length+(groups[g].length==1?" token":" tokens"),
   (c.length?D_tbl(["Color token","Points to","Light","Dark"],c.map(k=>[code(k),code(compTxt(k)),D_sw(T[semOf(k)][0],opOf(k)),D_sw(T[semOf(k)][1],opOf(k))])):"")
   +(s.length?D_tbl(["Spacing token","Points to","Size"],s.map(k=>[code(k),code(CSP[k]),UPX[CSP[k]].replace("px"," px")])):""),g=="button")};
 return `<h2 id="chain">How a token gets its value</h2><p class="sub">A part uses its own token. That token points to a shared one, and the shared one points to the raw value.</p>
 ${D_tbl(["","Token you use","Points to","Raw value"],[
  ["Color",code(ex),code(sem),D_sw(raw)+" "+hex(raw)],
  ["Spacing",code("button.padding.x"),code(sp),UPX[sp].replace("px"," px")],
  ["Text style",code(ty[0]),code(ty[2]),ty[1]+" px · "+famName(ty[2])],
  ["Corner",code(rad[0]),code(rad[1]),UPX[rad[1]].replace("px"," px")]])}
 <h2 id="names">How a name is made</h2><p class="sub">Read it from left to right: from the part to the detail. Small parts skip the pieces they do not need.</p>
 ${D_tbl(["Piece",code(ex),"What it says"],[["Part",code("button"),"which part it belongs to"],["Look",code("primary"),"which version of the part"],["Place",code("bg"),"what it colors: bg, text, icon or border"],["State",code("default"),"when it is used: default, pressed or disabled"]])}
 <h2 id="groups">What is in the system</h2>
 <p class="sub">Developers get all of it in one file: <a class="navto" href="tokens.json" target="_blank" rel="noopener">tokens.json ↗</a></p>
 ${D_tbl(["Group","Tokens","Check them on"],[
  ["Primitive colors",Object.keys(RAW).length,link("colors","Colors")],["Semantic colors",Object.keys(T).length,link("colors","Colors")],
  ["Text styles and fonts",TYPES.length+Object.keys(FONTS).length,link("typography","Typography")],["Spacing steps",UNITS.length,link("spacing","Spacing")],["Corners",RADII.length,link("radius","Radius")],
  ["Component colors",Object.keys(COMP).length,"the list below"],["Component and screen spacing",Object.keys(CSP).length,"the list below"]])}
 <h2 id="parts">Tokens of every part</h2><p class="sub">Open a part to check it.</p>${Object.keys(groups).map(part).join("")}`}};
