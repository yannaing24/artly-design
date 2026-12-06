/* ===== Draws the sheet: one gray box per feature, one row per flow with arrows, branches under it, edge cases in a tinted area at the end of a row.
   Also the "New components" cards, the list and search at the left, the app theme switch, the set-up banner, and drag / zoom.
   The data comes from pages/ (see the top of pages/00-shared.js). The notes of a screen show in the panel when the screen is clicked (inspect.js). ===== */
const world=$("world"),stage=$("stage");
const page0=s=>(/surface\.[a-z]+/.exec(S[s][1])||[""])[0];
/* a part name -> its page in the storybook (the storybook's own menu file) */
const SBID=Object.fromEntries(NAVS.flatMap(g=>g[1]).map(([n,id])=>[n,id]));
const FR=Object.fromEntries(FRAMES.map(f=>[f.id,f]));
/* sizes on the canvas, the same numbers as in sheet.css: a frame is 300 wide, an arrow 150, the flat part of a bent arrow 110 */
const FW=300,AW=150,EW=110;
/* one screen: a caption (ID, name, status) over the phone. No notes on the canvas: a click on the caption or the edge of the phone shows them in the panel. */
const frameHtml=(id,mark="")=>{const f=FR[id],name=S[f.s][0];
 return `<div class="frame" id="f-${id}"><div class="fh" title="Click for the notes of ${id}"><code>${id}</code><span class="fn">${name}</span>${mark?`<span class="mk">${mark}</span>`:""}${relBadge(REL.screens[id])}<span class="st">${f.status}</span></div><div class="ph">${S[f.s][2]}</div></div>`};
/* an arrow to the next screen, with a short label over it */
const arrow=(label="")=>`<div class="fl-arw">${label?`<span>${label}</span>`:""}<i></i></div>`;
/* the start of a flow that leaves from a screen that lives elsewhere: that real screen is drawn again, with a quiet "shown again" mark.
   It is not a second screen: no ID of its own (data-of names the real one), not in FRAMES, so the count, search and "Changes" only know the real one. */
const copyHtml=id=>{const f=FR[id];
 return `<div class="frame copy" data-of="${id}"><div class="fh" title="${id}, shown again. Click for its notes"><code>${id}</code><span class="fn">${S[f.s][0]}</span><span class="again">shown again</span></div><div class="ph">${S[f.s][2]}</div></div>`};
const stepsHtml=(steps,marks={})=>steps.map(stepOf).map(([id,lab],i)=>(i?arrow(lab):"")+frameHtml(id,marks[id])).join("");
/* edge cases of one flow: a tinted area at the end of its row, screens side by side, no arrows */
const edgeHtml=(ids,marks={},title="Edge cases")=>ids&&ids.length?`<div class="fl-edge"><h4 class="fl-tag">${title}</h4><div class="fl-row">${ids.map(id=>frameHtml(id,marks[id])).join("")}</div></div>`:"";
/* one flow: a quiet title, the row of screens (left to right = step order), then one row per branch, joined by a bent arrow from the screen it starts at */
const lineHtml=l=>{const st=l.steps.map(stepOf),lead=l.from?FW+AW:0;
 return `<div class="fl-line"><h3>${l.title}</h3><div class="fl-row">${l.from?copyHtml(l.from)+arrow(st[0][1]):""}${stepsHtml(l.steps,l.marks)}${edgeHtml(l.edges,l.marks,l.edgeTitle)}</div>${(l.branches||[]).map(b=>{const cx=lead+st.findIndex(x=>x[0]==b.at)*(FW+AW)+FW/2;
  return `<div class="fl-row branch" style="padding-left:${cx+EW}px"><i class="fl-elbow" style="left:${cx}px">${b.label?`<span>${b.label}</span>`:""}</i>${stepsHtml(b.steps,l.marks)}</div>`}).join("")}</div>`};
/* a tinted box for the whole feature (edge cases or scenarios that belong to no one flow): screens side by side, no arrows */
const groupHtml=g=>`<div class="fl-grp"><h3 class="fl-tag">${g.title}</h3>${g.sub?`<p class="fl-sub">${g.sub}</p>`:""}<div class="fl-row">${g.screens.map(id=>frameHtml(id,(g.marks||{})[id])).join("")}</div></div>`;
/* a "New components for <feature>" card: the part drawn on its own on the page color, its name and kind, the suggestion (what to do in the storybook), why, and the screens that use it */
const cardHtml=(p,it)=>{const sm=sampleOf(p.parts.samples[it.name]);
 return `<div class="pc" data-card="${it.name}"><div class="pc-draw ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sm.draw()}</div><div class="pc-cap"><b>${it.name}</b><span class="pc-kind">${it.kind}</span></div><p class="pc-sug">→ ${sm.suggest||"To decide"}</p>${sm.why?`<p>${sm.why}</p>`:""}<div class="pc-ids">${it.ids.map(i=>`<button type="button" data-go="${i}" title="Go to ${i}">${i}</button>`).join("")}</div></div>`};
const partsHtml=p=>{const its=PARTCARDS[p.id],row=(title,h)=>h?`<div class="fl-line"><h3>${title}</h3><div class="pc-row">${h}</div></div>`:"";
 return `<div class="fl-lines">${its.length?"":`<p class="pc-none">${p.parts.none||"Nothing left: every part is in the storybook"}</p>`}${row("New parts",its.filter(i=>i.kind=="New part").map(i=>cardHtml(p,i)).join(""))}${row("New kinds and looks of parts we have",its.filter(i=>i.kind!="New part").map(i=>cardHtml(p,i)).join(""))}${row("Already in the storybook",(p.parts.real||[]).map(n=>LINKS.storybook&&SBID[n]?`<a class="pc-chip" href="${LINKS.storybook}#${SBID[n]}" target="_blank" rel="noopener" title="Open ${n} in the storybook">${n} ↗</a>`:`<span class="pc-chip">${n}</span>`).join(""))}${(p.parts.questions||[]).length?`<div class="fl-line"><h3>Questions for the designer</h3><ul class="pc-q">${p.parts.questions.map(q=>`<li>${q}</li>`).join("")}</ul></div>`:""}</div>`};
/* one gray box per feature, its name tag on the top left edge. Flows on the left, feature-wide groups on the right.
   A box with beside:"id" is not stacked under the others: it sits to the right of the box with that id. */
const boxHtml=p=>`<section class="fl-box" id="b-${p.id}" data-page="${p.id}"><h2 class="fl-tag">${p.title}</h2>${p.sub?`<p class="fl-sub">${p.sub}</p>`:""}<div class="fl-in">${p.parts?partsHtml(p):""}<div class="fl-lines">${(p.lines||[]).map(lineHtml).join("")}</div>${(p.groups||[]).length?`<div class="fl-grps">${p.groups.map(groupHtml).join("")}</div>`:""}</div></section>`;
world.innerHTML=SHEET.filter(p=>!p.beside||!SHEET.some(x=>x.id==p.beside)).map(p=>{const side=SHEET.filter(x=>x.beside==p.id);return side.length?`<div class="fl-side">${boxHtml(p)}${side.map(boxHtml).join("")}</div>`:boxHtml(p)}).join("");

/* a name tag (and the line under it) sits outside the flow of its box: make the box at least as wide as them, so a short box never looks cut */
const fitTags=()=>world.querySelectorAll(".fl-box,.fl-grp,.fl-edge").forEach(b=>{b.style.minWidth="";const w=Math.max(...[...b.children].filter(c=>c.matches(".fl-tag,.fl-sub")).map(c=>c.offsetLeft+c.offsetWidth));if(w>b.offsetWidth)b.style.minWidth=w+48+"px"});
fitTags();
$("count").textContent=FRAMES.length+" screens · "+SHEET.filter(p=>!p.parts).length+" features · "+fmtDate(VERSIONS[0][1]);
/* set-up not done yet (no "setupDone": true in project.json): the tokens are the template's placeholders, so say it.
   PROJ, PROJ_READ and THEMES come from engine/core.js (project.json, as build.py writes it into the page). */
if(PROJ_READ&&PROJ.setupDone!==true)$("setup").hidden=false;

/* ---- app theme: only the inner pages follow it; a color page is always light.
   One theme only (project.json "themes": ["dark"]): the screens are drawn in it and the switch is hidden. ---- */
const setMode=m=>{document.documentElement.dataset.mode=m;
 world.querySelectorAll(".themed").forEach(e=>{e.classList.remove("light","dark");e.classList.add(m)});
 $("mode").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m?"true":"false"))};
$("mode").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setMode(b.dataset.m)});
if(THEMES.length<2)$("mode").closest(".ss-sw").hidden=true;

/* ---- canvas: drag to move, wheel to pan, pinch or Ctrl + wheel to zoom ---- */
let X=0,Y=0,Z=1;
const apply=()=>{world.style.transform=`translate(${X}px,${Y}px) scale(${Z})`;world.style.setProperty("--iz",1/Z);stage.style.backgroundPosition=`${X}px ${Y}px`;stage.style.backgroundSize=`${24*Z}px ${24*Z}px`;$("zv").textContent=Math.round(Z*100)+"%"};
const MINZ=.03;
const zoomAt=(cx,cy,nz)=>{nz=Math.min(2,Math.max(MINZ,nz));X=cx-(cx-X)*nz/Z;Y=cy-(cy-Y)*nz/Z;Z=nz;apply()};
const fit=()=>{const sw=stage.clientWidth,sh=stage.clientHeight,ww=world.offsetWidth,wh=world.offsetHeight;if(!sw||!ww)return;
 Z=Math.max(MINZ,Math.min(1,sw/ww,sh/wh));X=(sw-ww*Z)/2;Y=Math.max(0,(sh-wh*Z)/2);apply()};
/* where an element sits on the canvas, in canvas pixels */
const spot=el=>{const r=el.getBoundingClientRect(),w=world.getBoundingClientRect();return {x:(r.left-w.left)/Z,y:(r.top-w.top)/Z,w:r.width/Z,h:r.height/Z}};
/* move the canvas to a box: as wide as the stage, its top at the top */
const showBox=el=>{const q=spot(el),sw=stage.clientWidth,sh=stage.clientHeight;if(!sw)return;Z=Math.max(MINZ,Math.min(1,(sw-48)/q.w));X=(sw-q.w*Z)/2-q.x*Z;Y=(q.h*Z<sh-96?(sh-q.h*Z)/2:72)-q.y*Z;apply()};
/* move the canvas to one screen (or one card) and mark it */
const showEl=el=>{world.querySelectorAll(".hit").forEach(x=>x.classList.remove("hit"));if(!el)return false;el.classList.add("hit");
 const q=spot(el),sw=stage.clientWidth,sh=stage.clientHeight;Z=Math.max(MINZ,Math.min(1,(sw-32)/q.w,(sh-32)/q.h));X=sw/2-(q.x+q.w/2)*Z;Y=sh/2-(q.y+q.h/2)*Z;apply();return true};
const showFrame=id=>showEl($("f-"+id));
const mid=()=>[stage.clientWidth/2,stage.clientHeight/2];
$("z-in").addEventListener("click",()=>zoomAt(...mid(),Z*1.25));
$("z-out").addEventListener("click",()=>zoomAt(...mid(),Z/1.25));
$("z-fit").addEventListener("click",fit);
const pts=new Map();
stage.addEventListener("pointerdown",e=>{if(e.target.closest("button,a"))return;stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);stage.classList.add("drag")});
stage.addEventListener("pointermove",e=>{const p=pts.get(e.pointerId);if(!p)return;
 if(pts.size==1){X+=e.clientX-p[0];Y+=e.clientY-p[1];apply()}
 else if(pts.size==2){const o=[...pts].find(([k])=>k!=e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]),r=stage.getBoundingClientRect();
  if(d0>0)zoomAt((e.clientX+o[0])/2-r.left,(e.clientY+o[1])/2-r.top,Z*d1/d0)}
 pts.set(e.pointerId,[e.clientX,e.clientY])});
const up=e=>{pts.delete(e.pointerId);if(!pts.size)stage.classList.remove("drag")};
stage.addEventListener("pointerup",up);stage.addEventListener("pointercancel",up);
stage.addEventListener("wheel",e=>{e.preventDefault();const r=stage.getBoundingClientRect();
 if(e.ctrlKey||e.metaKey)zoomAt(e.clientX-r.left,e.clientY-r.top,Z*Math.exp(-e.deltaY*.01));else{X-=e.deltaX;Y-=e.deltaY;apply()}},{passive:false});

/* ---- the list at the left: "Changes", "All screens", then one entry per feature box. A click on a box moves the canvas to it. ---- */
/* a box gets a badge when one of its screens has one: +N for new screens, else the word */
const pageBadge=k=>{const rs=FRAMES.filter(f=>f.page==k&&REL.screens[f.id]).map(f=>REL.screens[f.id]),n=rs.filter(r=>r[0]=="new").length;return k=="all"||k=="changes"||!rs.length?"":relBadge(n?[n,n+" new"]:rs[0])};
const LIST=[["changes","Changes",FRAMES.filter(f=>REL.screens[f.id]).length],["all","All screens",FRAMES.length]].concat(SPAGES.map(([k,title])=>[k,title,PARTCARDS[k]?PARTCARDS[k].length:FRAMES.filter(f=>f.page==k).length]));
$("pages").innerHTML=`<div class="ss-find"><input type="search" id="find" placeholder="Find a screen   /" aria-label="Find a screen by ID, name or note" autocomplete="off" spellcheck="false"><div class="ss-found" id="found" hidden></div></div><small>Workbench</small>${LINKS.storybook?`<a class="navlink" href="${LINKS.storybook}" target="_blank" rel="noopener">Storybook<span>↗</span></a>`:""}<small class="gap">Features</small>`+LIST.map(([k,title,n])=>`<button type="button" id="p-${k}" data-p="${k}" aria-pressed="false"><span>${title}</span>${pageBadge(k)}<em>${n}</em></button>`).join("");
/* "Changes" keeps every screen in its place, so the flows stay whole, and fades the screens with no badge */
const setPage=k=>{world.querySelectorAll(".frame").forEach(fr=>{fr.classList.toggle("off",k=="changes"&&!REL.screens[fr.dataset.of||fr.id.slice(2)])});
 world.querySelectorAll(".hit").forEach(x=>x.classList.remove("hit"));
 $("pages").querySelectorAll("button[data-p]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p==k?"true":"false"));
 const box=$("b-"+k);box?showBox(box):fit()};
$("pages").addEventListener("click",e=>{const b=e.target.closest("button[data-p]");if(b)setPage(b.dataset.p)});

/* ---- search: the field on top of the list ("/" puts the cursor there, Esc clears it). It looks in the screen ID, the name, the feature and the developer notes.
   "ex-01" and "ex 01" find EX-01: every word typed must be in the screen's text, and the letters and numbers typed are also held against the ID. ---- */
const FIND=FRAMES.map(f=>{const name=S[f.s][0],box=SPAGES.find(p=>p[0]==f.page)[1];return {id:f.id,name,box,idn:f.id.toLowerCase().replace(/[^a-z0-9]/g,""),top:(f.id+" "+name+" "+box).toLowerCase(),all:(f.id+" "+name+" "+box+" "+f.notes.join(" ")).toLowerCase()}});
/* the cards of a "New components" box are found by the name of the part */
SHEET.filter(p=>p.parts).forEach(p=>PARTCARDS[p.id].forEach(it=>{const sm=sampleOf(p.parts.samples[it.name]);FIND.push({card:it.name,id:"",name:it.name,box:p.title+" · "+it.kind,idn:"",top:(it.name+" "+it.kind).toLowerCase(),all:(it.name+" "+it.kind+" "+(sm.why||"")+" "+(sm.suggest||"")).toLowerCase()})}));
const findScreens=q=>{const words=q.toLowerCase().split(/[\s_-]+/).filter(Boolean),qn=q.toLowerCase().replace(/[^a-z0-9]/g,"");if(!words.length)return null;
 return FIND.map(x=>{const inId=qn&&x.idn.includes(qn),inTop=words.every(w=>x.top.includes(w)),inAll=words.every(w=>x.all.includes(w));if(!inId&&!inAll)return null;
  /* best first: the ID itself, the start of an ID, a part of an ID, then the name or the feature, then only the notes */
  return [inId?(x.idn==qn?4:x.idn.startsWith(qn)?3:2):inTop?1:0,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0])};
const find=$("find"),found=$("found");let hits=[],pickAt=0;
const drawFound=()=>{const r=findScreens(find.value);hits=r?r.slice(0,8):[];pickAt=0;found.hidden=!r;if(!r)return;
 found.innerHTML=r.length?hits.map(([score,x],i)=>`<button type="button" data-hit="${i}" aria-selected="${i==0}"><span>${x.card?"":`<code>${x.id}</code>`}${x.name}</span><em>${x.box}${score||x.card?"":" · in the notes"}</em></button>`).join("")+(r.length>hits.length?`<p>${r.length-hits.length} more. Type more letters.</p>`:""):`<p>No screen found</p>`};
/* go to a found screen: open its notes, then move and zoom the canvas to it and mark it */
const goFound=id=>{if(!id)return;showScreen(id);showFrame(id)};
const goHit=x=>{if(!x)return;if(x.card){closePart();showEl([...world.querySelectorAll(".pc")].find(c=>c.dataset.card==x.card))}else goFound(x.id)};
/* a screen ID on a card: a click moves to that screen and opens its notes */
world.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)goFound(b.dataset.go)});
find.addEventListener("input",drawFound);
find.addEventListener("keydown",e=>{
 if(e.key=="Escape"){e.stopPropagation();find.value="";drawFound();find.blur()}
 else if(e.key=="Enter"){e.preventDefault();if(hits[pickAt])goHit(hits[pickAt][1])}
 else if((e.key=="ArrowDown"||e.key=="ArrowUp")&&hits.length){e.preventDefault();pickAt=(pickAt+(e.key=="ArrowDown"?1:hits.length-1))%hits.length;found.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-selected",String(i==pickAt)))}});
found.addEventListener("click",e=>{const b=e.target.closest("[data-hit]");if(b)goHit(hits[b.dataset.hit][1])});
document.addEventListener("keydown",e=>{if(e.key!="/"||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))return;e.preventDefault();if($("pages").hidden)setSide(true);find.focus();find.select()});

/* a link like #EX-01 opens the sheet at that screen */
const focusFrame=()=>showFrame(location.hash.slice(1));
window.addEventListener("hashchange",focusFrame);
setMode(THEMES[0]);setPage("all");focusFrame();
window.addEventListener("resize",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fitTags();if(!focusFrame())fit()});
