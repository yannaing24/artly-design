/* ===== The two modes of a stage block: Playground and Inspect =====
   Ported to the template from the Artly test (2026-12-07). The two switches sit in the tool row (the head) of EVERY stage block, beside the zoom and the Guide button. Each block has its own mode: turning one on in a block
   changes nothing in the other blocks. In one block only one mode is on at a time. Both off: the block with its numbered pointers. Nothing is saved: every new page starts with both off.
   While a mode is on, the block hides its numbered pointers and the name tags of inner parts (modes.css). The "Tokens on this part" panel and the tables stay.
   PLAYGROUND: the part works for real. The engine changes the options of the page (sel) and draws the part again, so it is the real tokens that change, not an effect.
     How a page says how it plays: the comment at the top of story.js. A block with nothing to play has the switch dimmed ("Nothing to play here").
   INSPECT: like the inspector of a browser. Moving over a piece outlines it and shows a panel with its tokens: for each one its layer (part, role, raw) and what it points to.
     A click keeps the panel (then its token names can be clicked to copy them, engine/copy.js). A click elsewhere or Esc lets go.
     While a piece is kept, moving over another piece shows the distances between the two. An inner real part is one box with its name and a link: it is not opened up.
   No hover state is added to any part: the pointer is only the tool of the inspector.
   A variant block is a frame, so MODE below is the mode of that one block. This file is loaded before story.js: it only uses the things of story.js when something happens, never while it loads. */
let MODE="",PRESS=null,HOV=null,PIN=null;
const SBMODES=[["play","Playground","Press and tap the part: it works for real."],["inspect","Inspect","Move over a piece to see its values. A click keeps them. Esc lets go."]];
/* the two switches of the tool row (drawProps in story.js puts them there) */
function modesHtml(){const can=canPlay(PAGES[cur]);return `<div class="mseg" role="group" aria-label="Mode">${SBMODES.map(([k,l,h])=>{const off=k=="play"&&!can;return `<button type="button" class="gbtn mbtn" role="switch" data-mode="${k}" aria-checked="${MODE==k}"${off?` disabled title="Nothing to play here"`:` title="${h}"`}><i></i><span>${l}</span></button>`}).join("")}</div>`}
const sbFrames=()=>[...document.querySelectorAll("iframe.vfr")];
const sbTell=(msg,but)=>sbFrames().forEach(f=>{if(f.contentWindow!=but)try{f.contentWindow.postMessage(msg,"*")}catch(e){}});
function setSbMode(m){MODE=m||"";PRESS=HOV=PIN=null;if($("stage")){dropPlay();drawProps();drawStage()}}
/* a play may set options that are not in the page's props (the variant of its block, p.press, p.liked). They go when a picker, a table row or the mode changes the options. */
function dropPlay(){const pg=PAGES[cur];for(const k of Object.keys(sel))if(!pg.props.some(p=>p.k==k))delete sel[k]}
/* called at the end of drawStage: the stage takes the mode */
function modeStage(){const st=$("stage");if(!st)return;HOV=PIN=null;insShow(null);
 st.classList.toggle("sbmode",!!MODE);st.classList.toggle("sbplay",MODE=="play");st.classList.toggle("sbinspect",MODE=="inspect");
 st.insertAdjacentHTML("beforeend",`<div class="st-in" id="stin"></div>`+(MODE=="inspect"?`<p class="insnote" id="insnote">${SBMODES[1][2]}</p>`:""))}
const partRoot=()=>{const z=$("stz");return z&&z.querySelector("[data-c]")};
const inPart=t=>{const r=partRoot();return r&&t&&t.nodeType==1&&r.contains(t)?r:null};

/* ---- Playground ---- */
/* states that are a pair: a tap goes from one to the other and stays there */
const TOGGLES=[["on","off"],["checked","unchecked"],["default","selected"],["default","active"]];
const stOpts=pg=>((pg.props||[]).find(p=>p.k=="state")||{opts:[]}).opts;
const curProps=()=>EMBED?{[EMBED.k]:EMBED.v,...sel}:{...sel};
function canPlay(pg){if(pg.play)return !pg.play.when||!EMBED||pg.play.when.includes(EMBED.v);const o=stOpts(pg);return o.includes("pressed")||TOGGLES.some(([a,b])=>o.includes(a)&&o.includes(b))}
const tapOf=(pg,p)=>{const o=stOpts(pg),pair=TOGGLES.find(([a,b])=>o.includes(a)&&o.includes(b));return pair?{state:p.state==pair[1]?pair[0]:pair[1]}:null};
document.addEventListener("pointerdown",e=>{if(MODE!="play"||!inPart(e.target))return;const pg=PAGES[cur];if(!canPlay(pg))return;e.preventDefault();
 const p=curProps(),pr=pg.play&&pg.play.press?pg.play.press(p,e.target):(stOpts(pg).includes("pressed")&&sel.state!="disabled"?{state:"pressed"}:null);
 PRESS={base:{...sel}};if(pr){Object.assign(sel,pr);drawProps();drawStage()}});
const playEnd=(e,tap)=>{if(!PRESS)return;const pg=PAGES[cur];sel={...PRESS.base};PRESS=null;
 const el=tap&&document.elementFromPoint(e.clientX,e.clientY);
 if(el&&inPart(el)&&sel.state!="disabled"){const p=curProps(),tp=pg.play&&pg.play.tap?pg.play.tap(p,el):tapOf(pg,p);if(tp)Object.assign(sel,tp)}
 drawProps();drawStage()};
addEventListener("pointerup",e=>playEnd(e,1));addEventListener("pointercancel",e=>playEnd(e,0));

/* ---- Inspect ---- */
function insPanel(){let p=$("inspanel");if(!p){p=document.createElement("div");p.id="inspanel";p.className="inspanel";p.hidden=true;document.body.appendChild(p)}return p}
/* the piece under the pointer. An icon is one piece. Anything inside an inner real part is that part, as one box. With one piece in focus (data-focus), the quiet rest is not inspected. */
function pieceAt(t){const root=inPart(t);if(!root)return null;const svg=t.closest("svg"),el=svg&&root.contains(svg)?svg:t;
 let c=el.closest("[data-c]");while(c&&c!=root&&c.parentElement.closest("[data-c]")!=root)c=c.parentElement.closest("[data-c]");
 if(c&&c!=root)return inFocus(root)(c)?{el:c,part:c.dataset.c}:null;
 return inFocus(root)(el)?{el,part:null}:null}
/* THE LAYER OF A TOKEN (docs/naming-system.md): part (Component), role (Semantic) or raw (Primitive). "" for a plain value. */
const lyOf=n=>COMP[n]||CSP[n]?"part":T[n]||TYMAP[n]||RADMAP[n]||FONTS[n]||STROKES[n]||SIZES[n]||SHADOWS[n]||GRAD[n]?"role":UPX[n]||FAMILIES[n]||RAW[n]||/^[a-z][\w-]*\.\w+$/.test(n)&&hex(n)?"raw":"";
/* a token name with its layer, and a click copies the name (engine/copy.js) */
const tokLy=n=>{const l=lyOf(n);return l?`<span data-copy>${esc(n)}</span><em class="ly ly-${l}">${l}</em>`:esc(n)};
/* "what it points to": a chain like "surface.scrim at 50% → gray.950" or "unit.4 → 16 px", each token with its layer */
const ptrHtml=txt=>txt.split(" → ").map(p=>{const m=/^(\S+)( at \d+%)$/.exec(p);return m?tokLy(m[1])+m[2]:tokLy(p)}).join(" → ");
const insColors=(el,root)=>{const out=[],i=mode(),add=l=>{const [role,rest]=l.split(": ");if(!rest||/ (hovered|pressed)$/.test(role)||/^Image/.test(l))return;
  const tok=rest.replace(/ at \d+%$/,""),op=(/ at (\d+)%$/.exec(rest)||[])[1],bg=op?`color-mix(in srgb,${swatch(tok,i)} ${op}%,transparent)`:swatch(tok,i);
  out.push(`<div class="ins-r" data-tok="${esc(tok)}"><span>${role}</span><div><i class="ins-sw" style="background:${bg}"></i><code>${tok}</code><em class="ly ly-${lyOf(tok)}">${lyOf(tok)}</em>${op?` at ${op}%`:""}<small>→ ${ptrHtml(chain(tok,i))}</small></div></div>`)};
 (el.dataset.t||"").split("|").filter(Boolean).forEach(add);
 /* words whose color is set on a box around them: the Text token of that box */
 if(ownText(el)&&!/(^|\|)Text: /.test(el.dataset.t||"")){const ts=textSetter(el,root);if(ts)(ts.dataset.t||"").split("|").filter(x=>x.startsWith("Text: ")).forEach(add)}
 return out.join("")};
const insNums=el=>numTok(el).map(([l,d,v])=>`<div class="ins-r" data-tok="${esc(d)}"><span>${l}</span><div><code>${d}</code>${lyOf(d)?`<em class="ly ly-${lyOf(d)}">${lyOf(d)}</em>`:""}<small>${v.includes(" → ")?"→ "+ptrHtml(v):esc(v)}${l=="Text style"?" · weight "+getComputedStyle(el).fontWeight:""}</small></div></div>`).join("");
const insBox=el=>{const cs=getComputedStyle(el),pv=["Top","Right","Bottom","Left"].map(s=>r1(parseFloat(cs["padding"+s])||0)),flex=/flex|grid/.test(cs.display)&&el.children.length>1,g=flex?[parseFloat(cs.rowGap)||0,parseFloat(cs.columnGap)||0]:[0,0];return {cs,pv,g}};
function panelHtml(pc,root){const el=pc.el,b=el.getBoundingClientRect(),size=`${r1(b.width/Z)} × ${r1(b.height/Z)}`,TI=TITLES();
 if(pc.part)return `<h5><i class="ins-dia"></i>${esc(pc.part)}<small>${size}</small></h5><p>A part of its own. Its tokens are on its page.</p>${TI[pc.part]&&TI[pc.part]!=cur?`<button type="button" data-go="${TI[pc.part]}">Open ${esc(pc.part)}</button>`:""}`;
 const {pv,g}=insBox(el),pn=el==root?PAGES[cur].title:partName(el,root,1),name=pn=="inner part"?"Inner box":cap(pn);
 const pad=pv.some(v=>v>0)?`<div class="ins-r"><span>Padding</span><div><b>${pv.every(v=>v==pv[0])?pv[0]:pv[0]==pv[2]&&pv[1]==pv[3]?pv[0]+" · "+pv[1]:pv.join(" · ")} px</b></div></div>`:"";
 const gap=g[0]||g[1]?`<div class="ins-r"><span>Gap</span><div><b>${g[0]==g[1]?r1(g[0]):[g[0],g[1]].filter(Boolean).map(r1).join(" · ")} px</b></div></div>`:"";
 const rows=insColors(el,root)+insNums(el);
 return `<h5>${esc(name)}<small>${size}</small></h5>${rows||`<p>No token of its own on this piece.</p>`}${pad}${gap}`}
/* the distances between the kept piece (a) and the piece under the pointer (b), as red lines with the px between them */
function distHtml(a,b){const out=[],ln=(x,y,w,h,v)=>{if(v>.5)out.push(`<span class="in-dist" style="left:${r1(x)}px;top:${r1(y)}px;width:${r1(Math.max(w,1))}px;height:${r1(Math.max(h,1))}px"><b>${r1(v/Z)}</b></span>`)};
 const ins=(i,o)=>i.x>=o.x-.5&&i.y>=o.y-.5&&i.x+i.w<=o.x+o.w+.5&&i.y+i.h<=o.y+o.h+.5,[i,o]=ins(b,a)?[b,a]:ins(a,b)?[a,b]:[null,null];
 if(i){const cy=i.y+i.h/2,cx=i.x+i.w/2;ln(o.x,cy,i.x-o.x,1,i.x-o.x);ln(i.x+i.w,cy,o.x+o.w-i.x-i.w,1,o.x+o.w-i.x-i.w);ln(cx,o.y,1,i.y-o.y,i.y-o.y);ln(cx,i.y+i.h,1,o.y+o.h-i.y-i.h,o.y+o.h-i.y-i.h)}
 else{const y0=Math.max(a.y,b.y),y1=Math.min(a.y+a.h,b.y+b.h),cy=y1>y0?(y0+y1)/2:b.y+b.h/2,x0=Math.max(a.x,b.x),x1=Math.min(a.x+a.w,b.x+b.w),cx=x1>x0?(x0+x1)/2:b.x+b.w/2;
  if(b.x>=a.x+a.w)ln(a.x+a.w,cy,b.x-a.x-a.w,1,b.x-a.x-a.w);else if(b.x+b.w<=a.x)ln(b.x+b.w,cy,a.x-b.x-b.w,1,a.x-b.x-b.w);
  if(b.y>=a.y+a.h)ln(cx,a.y+a.h,1,b.y-a.y-a.h,b.y-a.y-a.h);else if(b.y+b.h<=a.y)ln(cx,b.y+b.h,1,a.y-b.y-b.h,a.y-b.y-b.h)}
 return out.join("")}
function drawInspect(){const st=$("stage"),lay=$("stin");if(!st||!lay)return;const root=partRoot();
 if(PIN&&!document.contains(PIN.el))PIN=null;if(HOV&&!document.contains(HOV.el))HOV=null;
 const S0=st.getBoundingClientRect(),R=el=>{const r=el.getBoundingClientRect();return {x:r.left-S0.left+st.scrollLeft,y:r.top-S0.top,w:r.width,h:r.height}},main=PIN||HOV;
 if(MODE!="inspect"||!main||!root){lay.innerHTML="";insShow(null);return}
 const el=main.el,r=R(el);let h="";
 /* padding and gaps, drawn on the piece as soft bands with the px in them (an inner part is one box: not opened) */
 if(!main.part&&el.namespaceURI=="http://www.w3.org/1999/xhtml"){const {cs,pv,g}=insBox(el),[t,rt,b,l]=pv.map(v=>v*Z),band=(k,x,y,w,hh,v)=>{if(w>.5&&hh>.5)h+=`<span class="in-band in-${k}" style="left:${r1(x)}px;top:${r1(y)}px;width:${r1(w)}px;height:${r1(hh)}px">${w>=14&&hh>=10?r1(v):""}</span>`};
  band("pad",r.x,r.y,r.w,t,pv[0]);band("pad",r.x+r.w-rt,r.y+t,rt,r.h-t-b,pv[1]);band("pad",r.x,r.y+r.h-b,r.w,b,pv[2]);band("pad",r.x,r.y+t,l,r.h-t-b,pv[3]);
  if(g[0]||g[1]){const col=/column/.test(cs.flexDirection)||cs.display.includes("grid"),ks=[...el.children].map(R).filter(k=>k.w>0&&k.h>0);
   for(let i=0;i<ks.length-1;i++){const a=ks[i],c=ks[i+1],dy=c.y-(a.y+a.h),dx=c.x-(a.x+a.w);
    if(col&&g[0]&&Math.abs(dy/Z-g[0])<1.5)band("gap",r.x+l,a.y+a.h,r.w-l-rt,dy,g[0]);else if(g[1]&&Math.abs(dx/Z-g[1])<1.5)band("gap",a.x+a.w,r.y+t,dx,r.h-t-b,g[1])}}}
 h+=`<span class="in-box${PIN?" in-kept":""}${main.part?" in-part":""}" style="left:${r1(r.x)}px;top:${r1(r.y)}px;width:${r1(r.w)}px;height:${r1(r.h)}px"></span><b class="in-size" style="left:${r1(r.x+r.w/2)}px;top:${r1(r.y+r.h)}px">${r1(r.w/Z)} × ${r1(r.h/Z)}</b>`;
 if(PIN&&HOV&&HOV.el!=PIN.el){const q=R(HOV.el);h+=`<span class="in-box in-hov2" style="left:${r1(q.x)}px;top:${r1(q.y)}px;width:${r1(q.w)}px;height:${r1(q.h)}px"></span>`+distHtml(r,q)}
 lay.innerHTML=h;
 /* the panel: beside the part, so it never covers the piece. Kept, it can be used: the link of an inner part opens its page. */
 const rb=root.getBoundingClientRect(),eb=el.getBoundingClientRect();
 insShow({html:panelHtml(main,root)+(PIN?`<p class="ins-kept">Kept. A click elsewhere or Esc lets go.</p>`:""),kept:!!PIN,r:rb.right,l:rb.left,t:eb.top})}
/* The panel is drawn in the page that holds the blocks, so a block (a frame) never cuts it: a frame sends its panel to the page. off: where that frame sits in the page. */
let PANSRC=null;
function insPlace(d,off){const pan=insPanel();if(!d){pan.hidden=true;return}pan.innerHTML=d.html;pan.classList.toggle("is-kept",!!d.kept);pan.hidden=false;
 const pw=pan.offsetWidth,ph=pan.offsetHeight,W=innerWidth,H=innerHeight;let x=off.x+d.r+20;if(x+pw>W-8)x=off.x+d.l-pw-20;if(x<8)x=Math.max(8,W-pw-8);
 pan.style.left=r1(x)+"px";pan.style.top=r1(Math.max(8,Math.min(H-ph-8,off.y+d.t)))+"px"}
const insShow=d=>{if(EMBED)parent.postMessage({sbPanel:d||0},"*");else insPlace(d,{x:0,y:0})};
document.addEventListener("pointermove",e=>{if(MODE!="inspect")return;const pc=pieceAt(e.target);if((pc&&pc.el)!=(HOV&&HOV.el)){HOV=pc;drawInspect()}});
document.documentElement.addEventListener("mouseleave",()=>{if(MODE=="inspect"&&HOV){HOV=null;drawInspect()}});
const sbUnpin=()=>{if(PIN){PIN=null;drawInspect()}};
document.addEventListener("click",e=>{const t=e.target.closest?e.target:null;if(!t)return;
 const sw=t.closest("#props [data-mode]");if(sw){if(!sw.disabled)setSbMode(MODE==sw.dataset.mode?"":sw.dataset.mode);return}
 if(MODE!="inspect")return;
 const g=t.closest("#inspanel [data-go]");if(g){if(EMBED)parent.postMessage({sbGo:g.dataset.go},"*");else{go(g.dataset.go);try{history.replaceState(null,"","#"+g.dataset.go)}catch(x){}}return}
 if(t.closest("#inspanel"))return;
 const pc=pieceAt(t);if(pc){PIN=pc;HOV=null;drawInspect();if(EMBED)parent.postMessage({sbPinned:1},"*");else sbTell({sbUnpin:1})}else{sbUnpin();if(!EMBED)sbTell({sbUnpin:1})}});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&MODE=="inspect"){sbUnpin();if(EMBED)parent.postMessage({sbEsc:1},"*");else sbTell({sbUnpin:1})}});
/* the page and its frames keep each other in step: one kept piece at a time, and the panel of the kept piece (drawn in the page) */
addEventListener("message",e=>{const d=e.data;if(!d||typeof d!="object")return;
 if(EMBED){if(e.source==parent&&d.sbUnpin)sbUnpin();return}
 if(!sbFrames().some(f=>f.contentWindow==e.source))return;
 if("sbPanel" in d){if(d.sbPanel){const o=sbFrames().find(f=>f.contentWindow==e.source).getBoundingClientRect();PANSRC=e.source;insPlace(d.sbPanel,{x:o.left,y:o.top})}else if(!PANSRC||PANSRC==e.source){PANSRC=null;insPlace(null)}}
 if(d.sbPinned){sbUnpin();sbTell({sbUnpin:1},e.source)}if(d.sbEsc)sbTell({sbUnpin:1})});
