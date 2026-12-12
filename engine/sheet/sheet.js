/* ===== Draws the sheet: one box per feature, one flow per line with arrows, tinted groups for edge cases. Also the box list, and drag / zoom.
   The data comes from pages/ (see the top of pages/00-shared.js). The notes of a screen are shown by inspect.js when the screen is clicked. ===== */
const world=$("world"),stage=$("stage");
const page0=s=>(/surface\.[a-z]+/.exec(S[s][1])||[""])[0];
/* a part name -> its page in the storybook (the storybook's own menu file) */
const SBID=Object.fromEntries(NAVS.flatMap(g=>g[1]).map(([n,id])=>[n,id]));
const FR=Object.fromEntries(FRAMES.map(f=>[f.id,f]));
/* sizes on the canvas, the same numbers as in sheet.css: a frame is 406 wide, an arrow 170, the flat part of a bent arrow 110 */
const FW=406,AW=170,EW=110;
/* one screen: a caption (ID, name, status) over the phone. No notes on the canvas: a click on the caption or on the edge of the phone shows them in the panel. */
const frameHtml=(id,mark="")=>{const f=FR[id],name=S[f.s][0];
 return `<div class="frame" id="f-${id}"><div class="fh" title="Click for the notes of ${id}"><code>${id}</code><span class="fn">${name}</span>${mark?`<span class="mk">${mark}</span>`:""}${relBadge(REL.screens[id])}<span class="st">${f.status}</span></div><div class="ph">${S[f.s][2]}</div></div>`};
/* an arrow to the next screen, with a short label over it */
const arrow=(label="")=>`<div class="fl-arw">${label?`<span>${label}</span>`:""}<i></i></div>`;
/* the start of a line that leaves from a screen that lives elsewhere: that screen is shown again, with the mark "shown again".
   It is the same screen, not a second one: it has no ID of its own (data-of names the real screen), it is not in FRAMES, so the count, the search, the Changes switch and list, and the uses data only know the real one.
   A click on it opens the notes of the real screen and offers the jump to where that screen sits (see inspect.js). */
const copyHtml=(id,mark="")=>{const f=FR[id];
 return `<div class="frame copy" data-of="${id}"><div class="fh" title="${id}, shown again. Click for its notes"><code>${id}</code><span class="fn">${S[f.s][0]}</span>${mark?`<span class="mk">${mark}</span>`:""}<span class="again">shown again</span></div><div class="ph">${S[f.s][2]}</div></div>`};
const stepsHtml=(steps,marks={})=>steps.map(stepOf).map(([id,lab],i)=>(i?arrow(lab):"")+frameHtml(id,marks[id])).join("");
/* one flow: a quiet title, the row of screens, and under it one row for each branch, joined by a bent arrow from the screen it starts at */
const lineHtml=l=>{const st=l.steps.map(stepOf),lead=l.from?FW+AW:0;
 return `<div class="fl-line"><h3>${l.title}</h3><div class="fl-row">${l.from?copyHtml(l.from)+arrow(st[0][1]):""}${stepsHtml(l.steps,l.marks)}</div>${(l.branches||[]).map(b=>{const cx=lead+st.findIndex(x=>x[0]==b.at)*(FW+AW)+FW/2;
  return `<div class="fl-row branch" style="padding-left:${cx+EW}px"><i class="fl-elbow" style="left:${cx}px">${b.label?`<span>${b.label}</span>`:""}</i>${stepsHtml(b.steps,l.marks)}</div>`}).join("")}</div>`};
/* a tinted box for edge cases and scenarios: screens side by side, no arrows. from: one screen of the sheet shown again at its start, to compare with (mark: fromMark).
   brainstorm:1: ideas to compare, not decided (a dashed edge; see BRAIN in collect.js). */
const groupHtml=g=>`<div class="fl-grp${g.brainstorm?" fl-brain":""}"${g.id?` id="g-${g.id}"`:""}><h3 class="fl-tag">${g.title}</h3>${g.sub?`<p class="fl-sub">${g.sub}</p>`:""}<div class="fl-row">${g.from?copyHtml(g.from,g.fromMark):""}${g.screens.map(id=>frameHtml(id,(g.marks||{})[id])).join("")}</div></div>`;
/* a box of cards (not a flow): what the screens of a feature still need before it goes into the storybook. The items come from the marks on the screens (PARTCARDS, see collect.js).
   A card: the part drawn on its own at real size on the page color, its name, what kind of item it is, one line of what it is, and the screens that use it (a click moves to the screen). */
const cardHtml=(p,it)=>{const sm=p.parts.samples[it.name],sug=p.parts.suggest?sm[2]||"To decide":sm[2]||"";
 return `<div class="pc" data-card="${it.name}"><div class="pc-draw ui light themed"${t({bg:"surface.default",fg:"text.default"})}>${sm[1]()}</div><div class="pc-cap"><b>${it.name}</b><span class="pc-kind">${it.kind}</span></div><p>${sm[0]}</p>${sm[4]?`<p class="pc-opt"><b>Options:</b> ${sm[4]}</p>`:""}${sug?`<p class="pc-sug"><b>Suggestion:</b> ${sug}</p>`:""}<div class="pc-ids">${it.ids.map(i=>`<button type="button" data-go="${i}" title="Go to ${i}">${i}</button>`).join("")}</div></div>`};
const partsHtml=p=>{const its=PARTCARDS[p.id],row=(title,h)=>h?`<div class="fl-line"><h3>${title}</h3><div class="pc-row">${h}</div></div>`:"";
 return `<div class="fl-lines">${its.length?"":`<p class="pc-none">${p.parts.none||"Nothing left"}</p>`}${row("New parts",its.filter(i=>i.kind=="New part").map(i=>cardHtml(p,i)).join(""))}${row("New kinds and looks of parts we have",its.filter(i=>i.kind!="New part").map(i=>cardHtml(p,i)).join(""))}${row("Already real",(p.parts.real||[]).map(n=>LINKS.storybook&&SBID[n]?`<a class="pc-chip" href="${LINKS.storybook}#${SBID[n]}" target="_blank" rel="noopener" title="Open ${n} in the storybook">${n} ↗</a>`:`<span class="pc-chip">${n}</span>`).join(""))}${(p.parts.questions||[]).length?`<div class="fl-line"><h3>Questions for the designer</h3><ul class="pc-q">${p.parts.questions.map(q=>`<li>${q}</li>`).join("")}</ul></div>`:""}</div>`};
/* a box of REAL components (comps, see COMPCARDS in collect.js): the parts that were new or changed for one feature.
   A card: the part drawn at real size on the page color (its kit drawing, or the telling drawing the box gives), its name with the tag New or Changed, the developer notes,
   one or two screens of the feature where it is seen best (a click moves there), and a link to its storybook page. Under the cards: the pieces of the feature that were kept at UI level. */
/* the tag on a card (designer, 2026-12-07: "If these are not new, you can remove the new tag. Only new ones should have it."): only for a change note in review,
   the same rule as the badges of the storybook (relOf in release-end.js: not released, not baseline). New when one of those notes is new, else Changed (or Fixed). */
const cardRel=id=>{const cs=relOf(REL.version).filter(c=>c.page==id);return cs.length?[cs.some(c=>c.kind=="new"&&!c.token)?"new":cs.some(c=>c.kind!="fixed")?"changed":"fixed",cs[0].what]:null};
const compCard=(p,it)=>{const cd=p.comps.cards[it.name]||{notes:[]},draw=cd.draw||KITOF(it.name)[2];
 return `<div class="pc" data-card="${it.name}" data-part="${it.id}"><div class="pc-draw ui light themed"${t({bg:"surface.default",fg:"text.default"})}>${draw()}</div><div class="pc-cap"><b>${it.name}</b>${relBadge(cardRel(it.id))}</div><div class="pc-dev"><b>Developer notes</b><ul>${cd.notes.map(n=>`<li>${n}</li>`).join("")}</ul></div><div class="pc-ids">${it.ids.map(i=>`<button type="button" data-go="${i}" title="Go to ${i}">${i}</button>`).join("")||`<span class="pc-noid">No screen of this feature draws it now</span>`}${LINKS.storybook?`<a class="pc-open" href="${LINKS.storybook}#${it.id}" target="_blank" rel="noopener" title="Open ${it.name} in the storybook">Storybook ↗</a>`:""}</div></div>`};
/* the two groups say what the part was made or changed for (history), so they do not read as badges: "Made for Home", "Changed for Home" */
const compsHtml=p=>{const its=COMPCARDS[p.id],fe=(SHEET.find(x=>x.id==p.beside)||{title:p.comps.feature}).title,row=(title,h)=>h?`<div class="fl-line"><h3>${title}</h3><div class="pc-row">${h}</div></div>`:"",ids=new Set(p.comps.ids),on=u=>u.screens.some(i=>ids.has(i)),ui=UILEVEL.filter(on).map(u=>u.name),no=UINOPART.filter(on).map(u=>u.name+" ("+u.how.replace(/\.$/,"")+")");
 return `<div class="fl-lines">${its.length?"":`<p class="pc-none">No new or changed component</p>`}${row("Made for "+fe,its.filter(i=>i.kind=="new").map(i=>compCard(p,i)).join(""))}${row("Changed for "+fe,its.filter(i=>i.kind!="new").map(i=>compCard(p,i)).join(""))}${ui.length||no.length?`<div class="fl-line"><h3>Kept at UI level</h3><p class="pc-ui">${ui.length?ui.join(", ")+". The screen draws them from real parts.":""}${no.length?" No new part needed: "+no.join(", ")+".":""}${LINKS.storybook?` <a href="${LINKS.storybook}#uilevel" target="_blank" rel="noopener">Why they are not components ↗</a>`:""}</p></div>`:""}</div>`};
/* one gray box per feature, with its name tag at the top left corner. Lines on the left, tinted groups on the right.
   A box with beside:"id" is not stacked under the others: it sits to the right of the box with that id. */
const boxHtml=p=>`<section class="fl-box${p.parts||p.comps?" fl-cards":""}" id="b-${p.id}" data-page="${p.id}"><h2 class="fl-tag">${p.title}</h2>${p.sub?`<p class="fl-sub">${p.sub}</p>`:""}<div class="fl-in">${p.parts?partsHtml(p):p.comps?compsHtml(p):""}<div class="fl-lines">${(p.lines||[]).map(lineHtml).join("")}</div>${(p.groups||[]).length?`<div class="fl-grps">${p.groups.map(groupHtml).join("")}</div>`:""}</div></section>`;
/* PAGES, like pages in Figma (designer, 2026-12-07: "Pages don't work like filter, they work like canvas"). Every entry of the side menu is a page with a canvas of its own:
   - a feature (Home, Post, ...): only its box and the box of cards beside it are drawn. Nothing of another feature is in the document.
   - "All screens": every box. (The old page "Changes" is now "All screens" with the Changes switch on: see CHANGES further down.)
   pageHtml(k) draws the canvas of one page. setPage(k), further down, switches: it keeps the place and zoom of the page that is left, and gives the new page its own (fitted the first time). */
const pageHtml=k=>SHEET.filter(p=>!p.beside&&(k=="all"||p.id==k)).map(p=>{const side=SHEET.filter(x=>x.beside==p.id);return side.length?`<div class="fl-side">${boxHtml(p)}${side.map(boxHtml).join("")}</div>`:boxHtml(p)}).join("");

$("count").textContent=FRAMES.length+" screens · "+SHEET.filter(p=>!p.parts&&!p.comps).length+" features · "+fmtDate(VERSIONS[0][1]);

/* ---- app theme. DARK ONLY: Artly has one look, so the screens are always drawn dark and the switch is hidden in shell.html. The code stays, for a light theme later. ---- */
const setMode=m=>{document.documentElement.dataset.mode=m;
 world.querySelectorAll(".themed").forEach(e=>{e.classList.remove("light","dark");e.classList.add(m)});
 $("mode").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m?"true":"false"))};
$("mode").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setMode(b.dataset.m)});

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

/* ---- CHANGES (designer, 2026-12-07: "a filter ... to highlight in which screens changes are made"). One setting for the whole sheet while it is open: it stays when the page changes.
   The switch "Changes" sits in the tool bar at the bottom, beside the zoom. On: on the open page, a screen with no badge fades (boxes of cards fade too),
   and a screen with a badge gets a ring in the color of its badge (green New, amber Changed). A "shown again" copy follows its real screen. A card of a real component does the same (cardRel).
   Beside the switch: All, New (only new) or Changed (only changed or fixed). The list in the side menu shows the same screens, with the line of their change note.
   It all reads REL.screens, like the badges and the +N of the menu, so they agree. #changes opens "All screens" with the switch on (it was a page of its own before). ---- */
const CHG={on:false,only:"all",at:""};
const chgKind=id=>(REL.screens[id]||[""])[0];
const chgShown=id=>{const k=chgKind(id);return !!k&&(CHG.only=="all"||(CHG.only=="new")==(k=="new"))};
/* the page a box is drawn on: its own, or the page of the box it sits beside */
const homeOf=boxId=>{const p=SHEET.find(x=>x.id==boxId);return p&&p.beside||boxId};
/* the screens with a badge on page k ("all": every page), in the order of the sheet */
const chgAll=k=>FRAMES.filter(f=>(k=="all"||homeOf(f.page)==k)&&REL.screens[f.id]);

/* ---- the list at the left: "All screens", then one entry per feature. Each entry is a PAGE with its own canvas (see pageHtml above). ---- */
/* a box gets a badge when one of its screens has one: +N for new screens, else the word */
const pageBadge=k=>{const rs=chgAll(k).map(f=>REL.screens[f.id]),n=rs.filter(r=>r[0]=="new").length;return k=="all"||!rs.length?"":relBadge(n?[n,n+" new"]:rs[0])};
const LIST=[["all","All screens",FRAMES.length]].concat(SHEET.filter(p=>!p.parts&&!p.comps).map(p=>[p.id,p.title,FRAMES.filter(f=>f.page==p.id).length]));   /* only the feature boxes: a box of cards beside a feature has no entry of its own (designer: "just home is enough") */
$("pages").innerHTML=`<div class="ss-find"><input type="search" id="find" placeholder="Find a screen   /" aria-label="Find a screen by ID, name, feature or note" autocomplete="off" spellcheck="false"><div class="ss-found" id="found" hidden></div></div><small>Workbench</small>${LINKS.storybook?`<a class="navlink" href="${LINKS.storybook}" target="_blank" rel="noopener">Storybook<span>↗</span></a>`:""}<small class="gap">Features</small>`+LIST.map(([k,title,n])=>`<button type="button" id="p-${k}" data-p="${k}" aria-pressed="false" title="${title}"><span>${title}</span>${pageBadge(k)}<em>${n}</em></button>`).join("")+`<div class="ss-cl" id="chgs" hidden></div>`;
/* PAGE: the page that is open. VIEWS: the place and zoom of every canvas, kept while the sheet is open.
   The address says which page is open (#home), so a link opens a page and a reload stays on it. "All screens" with the Changes switch on is #changes. */
let PAGE=null;const VIEWS={};
const hashOf=()=>PAGE=="all"&&CHG.on?"changes":PAGE;
const syncHash=()=>{try{if(PAGE&&location.hash.slice(1)!=hashOf())history.replaceState(null,"","#"+hashOf())}catch(e){}};
const setPage=k=>{if(!LIST.some(x=>x[0]==k))k="all";
 if(PAGE)VIEWS[PAGE]={X,Y,Z};
 if(PAGE!=k){/* the marks of the inspector (inspect.js: .pick, .hov, .dist) live in the canvas: they are kept when the page is drawn again */
  const keep=[...world.children].filter(e=>e.matches(".pick,.hov,.dist"));if(PAGE)closePart();world.innerHTML=pageHtml(k);world.append(...keep);setMode(document.documentElement.dataset.mode||"dark")}
 PAGE=k;paintChg();
 world.querySelectorAll(".hit").forEach(x=>x.classList.remove("hit"));
 $("pages").querySelectorAll("button[data-p]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p==k?"true":"false"));
 /* its own place and zoom; the first time the whole page is in view */
 const v=VIEWS[k];if(v){X=v.X;Y=v.Y;Z=v.Z;apply()}else fit();
 syncHash()};
/* something points to a screen or a card of the box boxId: when a feature page is open and it is another one, the page of that box opens first. On "All screens" nothing switches. */
const openFor=boxId=>{const home=homeOf(boxId);if(PAGE!="all"&&PAGE!=home)setPage(home)};
$("pages").addEventListener("click",e=>{const b=e.target.closest("button[data-p]");if(b)setPage(b.dataset.p)});

/* ---- CHANGES (see the top of the CHANGES part above): paint the open page, the switch and its choice, and the list in the side menu ---- */
const paintChg=()=>{world.classList.toggle("chg",CHG.on);
 world.querySelectorAll(".frame").forEach(fr=>{const id=fr.dataset.of||fr.id.slice(2),k=CHG.on&&chgShown(id);fr.classList.toggle("off",CHG.on&&!k);if(k)fr.dataset.cg=chgKind(id);else delete fr.dataset.cg});
 /* a card of a real component follows the same rule: a change note in review keeps it sharp with a ring, else it fades (sheet.css) */
 world.querySelectorAll(".pc[data-part]").forEach(c=>{const r=CHG.on&&cardRel(c.dataset.part),k=r&&(CHG.only=="all"||(CHG.only=="new")==(r[0]=="new"));if(k)c.dataset.cg=r[0];else delete c.dataset.cg});
 $("chg-on").setAttribute("aria-checked",String(CHG.on));$("chg-only").hidden=!CHG.on;
 $("chg-only").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.only==CHG.only)));
 toolW();drawChgList()};
/* the hint at the bottom left stops before the tool bar (inspect.css) */
const toolW=()=>stage.style.setProperty("--toolw",$("tools").offsetWidth+36+"px");
/* the list: one row per screen shown (ID, name, tag, the line of its change note). On "All screens", a quiet feature name over each group. */
const drawChgList=()=>{const box=$("chgs");box.hidden=!CHG.on;if(!CHG.on)return;const all=PAGE=="all",fs=chgAll(PAGE).filter(f=>chgShown(f.id));let last="";
 box.innerHTML=`<small class="gap">Changes on ${all?"all pages":"this page"}<em>${fs.length}</em></small>`+(fs.length?fs.map(f=>{const r=REL.screens[f.id],pg=homeOf(f.page),head=all&&pg!=last?`<p class="cl-pg">${SPAGES.find(p=>p[0]==pg)[1]}</p>`:"";last=pg;
  return head+`<button type="button" data-cl="${f.id}" aria-current="${f.id==CHG.at}" title="Go to ${f.id}"><span><code>${f.id}</code><b>${S[f.s][0]}</b>${relBadge(r)}</span><em>${r[1]||""}</em></button>`}).join("")
  :`<p>No ${{all:"changes",new:"new screens",changed:"changed screens"}[CHG.only]} on ${all?"any page":"this page"}.</p>`)};
const setChg=(on,only=CHG.only)=>{CHG.on=on;CHG.only=only;paintChg();syncHash()};
$("chg-on").addEventListener("click",()=>setChg(!CHG.on));
$("chg-only").addEventListener("click",e=>{const b=e.target.closest("[data-only]");if(b)setChg(true,b.dataset.only)});
/* a row: go to the screen (its page opens first if needed, as with search), open its notes and mark it */
$("chgs").addEventListener("click",e=>{const b=e.target.closest("[data-cl]");if(!b)return;CHG.at=b.dataset.cl;goFound(CHG.at);$("chgs").querySelectorAll("[data-cl]").forEach(x=>x.setAttribute("aria-current",String(x.dataset.cl==CHG.at)))});

/* ---- search: type in the field on top of the list ("/" puts the cursor there, Esc clears it). It looks in the screen ID, the screen name, the name of the feature box, the developer notes and the names of the UI-level pieces of the screen (data-ui).
   "new-05" and "new 05" find NEW-05: every word typed must be somewhere in the screen's text, and the letters and numbers typed are also held against the ID. ---- */
const FIND=FRAMES.map(f=>{const name=S[f.s][0],box=SPAGES.find(p=>p[0]==f.page)[1];return {id:f.id,name,box,idn:f.id.toLowerCase().replace(/[^a-z0-9]/g,""),top:(f.id+" "+name+" "+box).toLowerCase(),all:(f.id+" "+name+" "+box+" "+f.notes.join(" ")+" "+[...S[f.s][2].matchAll(/data-ui="([^"]+)"/g)].map(m=>m[1]).join(" ")).toLowerCase()}});
/* the cards of a box of parts can be found by the name of the part */
/* a card of a box of real components can be found by the name of its part; the same part in two boxes gives two hits */
SHEET.filter(p=>p.comps).forEach(p=>COMPCARDS[p.id].forEach(it=>{const cd=p.comps.cards[it.name]||{notes:[]};FIND.push({card:it.name,boxId:p.id,id:"",name:it.name,box:p.title,idn:"",top:(it.name+" component").toLowerCase(),all:(it.name+" "+cd.notes.join(" ")).toLowerCase()})}));
SHEET.filter(p=>p.parts).forEach(p=>PARTCARDS[p.id].forEach(it=>{const what=p.parts.samples[it.name][0];FIND.push({card:it.name,boxId:p.id,id:"",name:it.name,box:p.title+" · "+it.kind,idn:"",top:(it.name+" "+it.kind).toLowerCase(),all:(it.name+" "+it.kind+" "+what).toLowerCase()})}));
const findScreens=q=>{const words=q.toLowerCase().split(/[\s_-]+/).filter(Boolean),qn=q.toLowerCase().replace(/[^a-z0-9]/g,"");if(!words.length)return null;
 return FIND.map(x=>{const inId=qn&&x.idn.includes(qn),inTop=words.every(w=>x.top.includes(w)),inAll=words.every(w=>x.all.includes(w));if(!inId&&!inAll)return null;
  /* best first: the ID itself, the start of an ID, a part of an ID, then the name or the box, then only the notes */
  return [inId?(x.idn==qn?4:x.idn.startsWith(qn)?3:2):inTop?1:0,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0])};
const find=$("find"),found=$("found");let hits=[],pickAt=0;
const drawFound=()=>{const r=findScreens(find.value);hits=r?r.slice(0,8):[];pickAt=0;found.hidden=!r;if(!r)return;
 found.innerHTML=r.length?hits.map(([score,x],i)=>`<button type="button" data-hit="${i}" aria-selected="${i==0}"><span>${x.card?"":`<code>${x.id}</code>`}${x.name}</span><em>${x.box}${score||x.card?"":" · in the notes"}</em></button>`).join("")+(r.length>hits.length?`<p>${r.length-hits.length} more. Type more letters.</p>`:""):`<p>No screen found</p>`};
/* go to a found screen: open its notes, then move and zoom the canvas to it and mark it */
const goFound=id=>{if(!id||!FR[id])return;openFor(FR[id].page);showScreen(id);showFrame(id)};
const goHit=x=>{if(!x)return;if(x.card){if(x.boxId)openFor(x.boxId);closePart();showEl([...(x.boxId?$("b-"+x.boxId):world).querySelectorAll(".pc")].find(c=>c.dataset.card==x.card))}else goFound(x.id)};
/* a screen ID on a card: a click moves to that screen and opens its notes */
world.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)goFound(b.dataset.go)});
find.addEventListener("input",drawFound);
find.addEventListener("keydown",e=>{
 if(e.key=="Escape"){e.stopPropagation();find.value="";drawFound();find.blur()}
 else if(e.key=="Enter"){e.preventDefault();if(hits[pickAt])goHit(hits[pickAt][1])}
 else if((e.key=="ArrowDown"||e.key=="ArrowUp")&&hits.length){e.preventDefault();pickAt=(pickAt+(e.key=="ArrowDown"?1:hits.length-1))%hits.length;found.querySelectorAll("button").forEach((b,i)=>b.setAttribute("aria-selected",String(i==pickAt)))}});
found.addEventListener("click",e=>{const b=e.target.closest("[data-hit]");if(b)goHit(hits[b.dataset.hit][1])});
document.addEventListener("keydown",e=>{if(e.key!="/"||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))return;e.preventDefault();if($("pages").hidden)setSide(true);find.focus();find.select()});

/* The address. #home (a page id) opens that page. #HOME-01 (a screen ID, as the storybook links) opens the page where that screen lives, moves to it and marks it.
   #changes opens "All screens" with the Changes switch on, showing all changes. Nothing, or something unknown: "All screens". */
const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));
 if(h=="changes"){CHG.on=true;CHG.only="all";if(PAGE=="all")paintChg();else setPage("all")}
 else if(LIST.some(x=>x[0]==h)){if(h!=PAGE)setPage(h)}
 else if(FR[h]){if(!PAGE)setPage(FR[h].page);else openFor(FR[h].page);showFrame(h)}
 else if(!PAGE)setPage("all")};
/* the sizes changed (the fonts came in, the side list opened or closed at the start): the screen the address names comes back into view, else the page is fitted again */
const refit=()=>{toolW();const h=decodeURIComponent(location.hash.slice(1));if(!(FR[h]&&showFrame(h)))fit()};
window.addEventListener("hashchange",fromHash);
setMode("dark");fromHash();
window.addEventListener("resize",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(refit);
