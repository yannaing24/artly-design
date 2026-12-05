/* ===== Draws the sheet: sections and frames on the canvas, the page list, the app theme switch, and drag / zoom. ===== */
const world=$("world"),stage=$("stage");
const page0=s=>(/surface\.[a-z]+/.exec(S[s][1])||[""])[0];
/* a part name -> its page in the storybook (the storybook's own menu file) */
const SBID=Object.fromEntries(NAVS.flatMap(g=>g[1]).map(([n,id])=>[n,id]));
const frameHtml=f=>{const [name,kind,html]=S[f.s];
 return `<div class="frame" id="f-${f.id}"><div class="fh"><code>${f.id}</code>${name}${relBadge(REL.screens[f.id])}<span class="st">${f.status}</span></div>
 <div class="fb"><div class="ph">${html}</div>
 <div class="note">${REL.screens[f.id]?`<h3>This release</h3><div class="kv">${REL.sample?"Sample badge · ":""}${REL.screens[f.id][1]||""}${LINKS.storybook?` <a class="chg" href="${LINKS.storybook}#changes" target="_blank" rel="noopener">All changes ↗</a>`:""}</div>`:""}<h3>Developer notes · draft</h3><ul>${f.notes.map(n=>`<li>${n}</li>`).join("")}</ul>
 <h3>Page</h3><div class="kv">${kind.split(" · ")[0]}${page0(f.s)?` · <code>${page0(f.s)}</code>`:""}</div>
 <h3>Made of</h3><div class="made" data-made></div></div></div></div>`};
world.innerHTML=SPAGES.map(([k,title,sub])=>`<section class="sec" data-page="${k}"><h2>${title}<small>${sub}</small></h2><div class="frames">${FRAMES.filter(f=>f.page==k).map(frameHtml).join("")}</div></section>`).join("");
/* "Made of" is read from the screen itself: every storybook part marks its root with data-c */
world.querySelectorAll(".frame").forEach(fr=>{const names=[...new Set([...fr.querySelectorAll(".ph [data-c]")].map(e=>e.dataset.c))];
 fr.querySelector("[data-made]").innerHTML=names.map(n=>LINKS.storybook&&SBID[n]?`<a href="${LINKS.storybook}#${SBID[n]}" target="_blank" rel="noopener" title="Open ${n} in the storybook">${n}${relBadge(REL.story[SBID[n]])}</a>`:`<span>${n}</span>`).join("")});

$("count").textContent=FRAMES.length+" screens · "+SPAGES.length+" pages · "+fmtDate(VERSIONS[0][1]);

/* ---- app theme: only the inner pages follow it; a color page is always light ---- */
const setMode=m=>{document.documentElement.dataset.mode=m;
 world.querySelectorAll(".themed").forEach(e=>{e.classList.remove("light","dark");e.classList.add(m)});
 $("mode").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m?"true":"false"))};
$("mode").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setMode(b.dataset.m)});

/* ---- canvas: drag to move, wheel to pan, pinch or Ctrl + wheel to zoom ---- */
let X=0,Y=0,Z=1;
const apply=()=>{world.style.transform=`translate(${X}px,${Y}px) scale(${Z})`;world.style.setProperty("--iz",1/Z);stage.style.backgroundPosition=`${X}px ${Y}px`;stage.style.backgroundSize=`${24*Z}px ${24*Z}px`;$("zv").textContent=Math.round(Z*100)+"%"};
const zoomAt=(cx,cy,nz)=>{nz=Math.min(2,Math.max(.08,nz));X=cx-(cx-X)*nz/Z;Y=cy-(cy-Y)*nz/Z;Z=nz;apply()};
const fit=()=>{const sw=stage.clientWidth,sh=stage.clientHeight,ww=world.offsetWidth,wh=world.offsetHeight;if(!sw||!ww)return;
 Z=Math.max(.08,Math.min(1,sw/ww,sh/wh));X=(sw-ww*Z)/2;Y=Math.max(0,(sh-wh*Z)/2);apply()};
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

/* ---- pages: "All screens" first, then one page per feature ---- */
/* a page gets a badge when one of its screens has one: +N for new screens, else the word */
const pageBadge=k=>{const rs=FRAMES.filter(f=>f.page==k&&REL.screens[f.id]).map(f=>REL.screens[f.id]),n=rs.filter(r=>r[0]=="new").length;return k=="all"||k=="changes"||!rs.length?"":relBadge(n?[n,n+" new"]:rs[0])};
const LIST=[["changes","Changes",FRAMES.filter(f=>REL.screens[f.id]).length],["all","All screens",FRAMES.length]].concat(SPAGES.map(([k,title])=>[k,title,FRAMES.filter(f=>f.page==k).length]));
$("pages").innerHTML=`<small>Workbench</small>${LINKS.storybook?`<a class="navlink" href="${LINKS.storybook}" target="_blank" rel="noopener">Storybook<span>↗</span></a>`:""}<small class="gap">Pages</small>`+LIST.map(([k,title,n])=>`<button type="button" id="p-${k}" data-p="${k}" aria-pressed="false"><span>${title}</span>${pageBadge(k)}<em>${n}</em></button>`).join("");
/* "Changes" shows only the screens with a badge, on the same canvas */
const setPage=k=>{world.querySelectorAll(".frame").forEach(fr=>fr.hidden=k=="changes"&&!REL.screens[fr.id.slice(2)]);
 world.querySelectorAll(".sec").forEach(s=>s.hidden=k=="changes"?!s.querySelector(".frame:not([hidden])"):k!="all"&&s.dataset.page!=k);
 $("pages").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p==k?"true":"false"));fit()};
$("pages").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setPage(b.dataset.p)});

/* a link like #HOME-01 opens the sheet at that screen */
const focusFrame=()=>{const id=location.hash.slice(1),f=FRAMES.find(x=>x.id==id),el=f&&$("f-"+id);world.querySelectorAll(".frame.hit").forEach(x=>x.classList.remove("hit"));if(!el)return false;
 setPage(f.page);el.classList.add("hit");const sw=stage.clientWidth,sh=stage.clientHeight;Z=Math.max(.08,Math.min(1,(sw-32)/el.offsetWidth,(sh-32)/el.offsetHeight));
 X=sw/2-(el.offsetLeft+el.offsetWidth/2)*Z;Y=sh/2-(el.offsetTop+el.offsetHeight/2)*Z;apply();return true};
window.addEventListener("hashchange",focusFrame);
setMode("light");setPage("all");focusFrame();
window.addEventListener("resize",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(!focusFrame())fit()});
