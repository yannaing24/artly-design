/* ===== Storybook: the menu, the page, and the inspector that draws token marks on the real part. Nothing is drawn by hand: every mark is read from the part itself. ===== */
/* This is the engine of the Parla storybook (parla/src/94-story.js), fitted to this design system. What is different:
   - a stage can sit on a color page (pg.on): it takes that page color, and its parts use fixed tokens, so it looks the same in both themes; and the gallery of a page part sits on the page surface (pg.base);
   - a color with opacity keeps its percent, in the legend, the table and the states table; a part with two fills shows both in the states table;
   - a text color set on a box is marked on the texts inside that take it;
   - a text style holds only a size, so the weight is read from the part; the same style in many places is one pin and one row;
   - a corner can be CUT (clip-path): the dashed outline follows the cut and a thick line sits on each cut edge; a round corner keeps its arc;
   - margins with a token are drawn as spacing; a gap is drawn only where the space really is the gap;
   - a spacing label that does not fit on its band goes outside with a line; the pin of a fill stays on the shape.
   The app is a phone app: no part has a hovered state. */
const MODES=[["color","Color","--pin"],["spacing","Spacing","--pad"],["type","Typography","--typ"],["radius","Radius","--rad"]];
let cur="button",insp="color",sel={},Z=1;


/* ---- reading a part ---- */
const APPR=()=>[...$("appcss").sheet.cssRules].filter(r=>r.style);
const parseDecl=txt=>{const o={};for(const part of txt.split(";")){const k=part.indexOf(":");if(k<0)continue;o[part.slice(0,k).trim()]=part.slice(k+1).trim()}return o};
const cascade=(el,prop)=>{let v=null;for(const r of APPR()){let ok=false;try{ok=el.matches(r.selectorText)}catch(e){}if(ok){const d=parseDecl(r.style.cssText);if(d[prop]!=null)v=d[prop]}}const inl=parseDecl(el.getAttribute("style")||"");return inl[prop]!=null?inl[prop]:v};
const pieces=v=>{const out=[];let d=0,c="";for(const ch of v){if(ch=="(")d++;if(ch==")")d--;if(ch==" "&&d==0){if(c)out.push(c);c=""}else c+=ch}if(c)out.push(c);return out};
const tokOf=p=>{const m=/var\(--([\w-]+)\)/.exec(p||"");return m?dotn(m[1]):null};
const padTok=el=>{const sh=cascade(el,"padding");let t=[null,null,null,null];if(sh){const p=pieces(sh).map(tokOf);t=p.length==1?[p[0],p[0],p[0],p[0]]:p.length==2?[p[0],p[1],p[0],p[1]]:p.length==3?[p[0],p[1],p[2],p[1]]:[p[0],p[1],p[2],p[3]]}
 ["top","right","bottom","left"].forEach((s,i)=>{const v=cascade(el,"padding-"+s);if(v)t[i]=tokOf(v)});return t};
const mgTok=el=>{const sh=cascade(el,"margin");let t=[null,null,null,null];if(sh){const p=pieces(sh).map(tokOf);t=p.length==1?[p[0],p[0],p[0],p[0]]:p.length==2?[p[0],p[1],p[0],p[1]]:p.length==3?[p[0],p[1],p[2],p[1]]:[p[0],p[1],p[2],p[3]]}
 ["top","right","bottom","left"].forEach((s,i)=>{const v=cascade(el,"margin-"+s);if(v)t[i]=tokOf(v)});return t};
const tokPx=tok=>parseFloat(UPX[CSP[tok]||tok]);
/* a cut corner: the points of the clip-path polygon of an element, in stage pixels. null when the element is not cut. */
const cutLen=(v,full,z)=>{let n=0,m;const re=/([+-])?\s*([\d.]+)(px|%)/g;while((m=re.exec(v)))n+=(m[1]=="-"?-1:1)*(m[3]=="%"?full*m[2]/100:m[2]*z);return n};
const cutPts=(cp,r,z)=>{const m=/^polygon\((.*)\)$/.exec(cp||"");if(!m)return null;const out=[];let d=0,c="";for(const ch of m[1]+","){if(ch=="(")d++;if(ch==")")d--;if(ch==","&&d==0){const p=pieces(c.trim());if(p.length==2)out.push([r.x+cutLen(p[0],r.w,z),r.y+cutLen(p[1],r.h,z)]);c=""}else c+=ch}return out.length>2?out:null};
const inPoly=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!=(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
/* the element that sets the text color of k: the nearest one, from k up to the part, that records a Text token */
const textSetter=(k,root)=>{for(let a=k;a;a=a.parentElement){if((a.dataset.t||"").split("|").some(x=>x.startsWith("Text: ")))return a;if(a==root)return null}return null};
const spWhere=s=>s.mg?"margin "+s.side:s.kind=="pad"?"padding "+s.side:"gap "+s.side;
const onPage0=()=>{const pg=PAGES[cur];return pg&&pg.on?pg.on(sel):null};
const ownText=el=>[...el.childNodes].find(n=>n.nodeType==3&&n.textContent.trim());
/* a part by its name; for a text or a color, by the words it shows */
const partName=(el,root,byText)=>{const tn=ownText(el),own=tn?tn.textContent.trim():"";if(el.matches("svg"))return "icon";if(byText&&own)return `“${own.length>22?own.slice(0,20)+"…":own}”`;if(el==root)return "the "+root.dataset.c.toLowerCase();if(el.dataset.c)return el.dataset.c.toLowerCase();return own?`“${own.length>22?own.slice(0,20)+"…":own}”`:"inner part"};
const swatch=(tok,i)=>GRAD[tok]?gradHex(tok,i):semOf(tok)?(opOf(tok)?`color-mix(in srgb,${hx(tok,i)} ${opOf(tok)}%,transparent)`:hx(tok,i)):"transparent";
const chain=(tok,i)=>GRAD[tok]?gradTxt(tok):semOf(tok)?(COMP[tok]?compTxt(tok)+" → ":"")+T[semOf(tok)][i]:"";
const r1=v=>Math.round(v*10)/10;

/* ---- menu and page ---- */
function drawNav(){$("nav").innerHTML=NAVS.map(([h,items])=>`<div class="ng"><h4>${h}</h4>${items.map(([n,id])=>id?`<button type="button" data-go="${id}" aria-current="${id==cur}">${n}</button>`:`<span class="soon">${n}<i>soon</i></span>`).join("")}</div>`).join("")}
const TITLES=()=>Object.fromEntries(Object.entries(PAGES).filter(([id,p])=>p.kind!="doc").map(([id,p])=>[p.title,id]));
let WIDE=true,BIG=false,NEED={T:0,B:0},AVOID=[],RK=[],GUIDE=true,ZOOM=1;
/* a small part on screen: its marks go just outside it, with thin lines; a big part carries its marks on itself */
const SMALL=rr=>rr.h<48||(Z<1.6&&rr.w<420);
function drawPage(){const pg=PAGES[cur];document.body.classList.toggle("sb-org",pg.kind!="doc");
 if(pg.kind=="doc"){$("main").innerHTML=`<p class="crumb">Foundations</p><h1>${pg.title}</h1><p class="lede">${pg.desc}</p>${pg.body()}`;
  $("main").querySelectorAll(".themed").forEach(e=>{e.classList.remove("light","dark");e.classList.add(mode()?"dark":"light")});
  $("toc").innerHTML=`<h4>On this page</h4>`+[...$("main").querySelectorAll("h2[id]")].map(h=>`<button type="button" data-to="${h.id}">${h.textContent}</button>`).join("");
  window.__sb={page:cur,doc:1,sections:$("main").querySelectorAll("h2").length,rows:$("main").querySelectorAll("tbody tr").length,bad:[...BAD]};return}
 sel=Object.fromEntries(pg.props.map(p=>[p.k,p.opts.includes(sel[p.k])?sel[p.k]:(p.def||p.opts[0])]));
 $("main").innerHTML=`<p class="crumb">Components · ${pg.level}</p><h1>${pg.title}</h1><p class="lede">${pg.desc}</p>
 <div class="mtabs" id="mtabs" role="group" aria-label="What to show">${MODES.map(([k,l,c])=>`<button type="button" data-k="${k}" aria-pressed="${k==insp}"><i style="background:var(${c})"></i>${l}</button>`).join("")}</div>
 <div class="inspect" id="inspect"><div class="props" id="props"></div><div class="stwrap"><div class="stage" id="stage"></div><aside class="legend" id="legend" hidden></aside></div></div>
 <p class="sub" id="modenote"></p>
 <h2 id="tokens">Tokens in this view</h2><div class="ttw" id="ttable"></div>
 ${pg.states?`<h2 id="states">Colors by state</h2><p class="sub">The same part in every state. Only the tokens change.</p><div class="ttw" id="stable"></div>`:""}
 <h2 id="variants">All variants</h2><div class="gal ui themed ${mode()?"dark":"light"}${pg.base?" base":""}" id="gal">${pg.gallery()}</div>
 <h2 id="made">Made of</h2><p class="sub" id="madenote"></p><div class="made" id="madeof"></div>`;
 drawProps();drawStage();drawStates();
 $("toc").innerHTML=`<h4>On this page</h4>`+[["inspect","The part, marked"],["tokens","Tokens in this view"],pg.states&&["states","Colors by state"],["variants","All variants"],!$("made").hidden&&["made","Made of"]].filter(Boolean).map(([id,l])=>`<button type="button" data-to="${id}">${l}</button>`).join("")}
/* the control bar: one quiet line. Each choice is a small menu; size is a stepper; the guide is one switch. */
const SVG_CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',SVG_CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SVG_EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',SVG_EYEOFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s3.5-6 9-6c1.7 0 3.2.6 4.5 1.4M21 12s-3.5 6-9 6c-1.7 0-3.2-.6-4.5-1.4M4 4l16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const ZOOMS=[1,2,4];
function drawProps(){const pg=PAGES[cur],zi=ZOOMS.indexOf(ZOOM);
 $("props").innerHTML=`<div class="pl">${pg.props.map(p=>`<div class="dd"><button type="button" class="ddb" aria-haspopup="listbox" aria-expanded="false"><span>${p.label}</span><b>${cap(sel[p.k])}</b>${SVG_CHEV}</button><div class="ddm" role="listbox" aria-label="${p.label}" hidden>${p.opts.map(o=>`<button type="button" role="option" data-p="${p.k}" data-v="${o}" aria-selected="${sel[p.k]==o}">${cap(o)}${SVG_CHECK}</button>`).join("")}</div></div>`).join("")}</div>
 <div class="pr" id="stbar"><div class="zoom" role="group" aria-label="Zoom" title="Zoom: 100% is the real size"><svg class="zi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><button type="button" data-zs="-1" aria-label="Zoom out"${zi<=0?" disabled":""}>−</button><span title="${ZOOM==1?"Real size":"Zoomed in"}">${ZOOM*100}%</span><button type="button" data-zs="1" aria-label="Zoom in"${zi>=ZOOMS.length-1?" disabled":""}>+</button></div><button type="button" class="gbtn" data-gt aria-pressed="${GUIDE}" title="${GUIDE?"Hide the numbers and marks":"Show the numbers and marks"}">${GUIDE?SVG_EYE:SVG_EYEOFF}<span>Guide</span></button></div>`}
const closeMenus=()=>document.querySelectorAll("#props .ddm").forEach(m=>{m.hidden=true;m.previousElementSibling.setAttribute("aria-expanded","false")});
document.addEventListener("click",e=>{if(!e.target.closest("#props .dd"))closeMenus()});
document.addEventListener("keydown",e=>{if(e.key=="Escape")closeMenus()});

/* ---- the stage ---- */
function drawStage(){const pg=PAGES[cur];if(pg.kind=="doc")return;const st=$("stage"),th=mode()?"dark":"light";
 const on=onPage0();
 st.innerHTML=`<div class="st-ui ui ${on?th+" onpage":th}${pg.base?" base":""}" id="stui"${on?` style="background:var(${vn(on)})"`:""}><div class="st-z" id="stz">${pg.render(sel)}</div></div><svg class="st-ln" id="stln" aria-hidden="true"></svg><div class="st-ov" id="stov"></div>${on?`<span class="st-on">On <code>${on}</code> · fixed tokens, the same in both themes</span>`:""}`;
 $("legend").hidden=false;$("legend").innerHTML="";st.classList.toggle("noguide",!GUIDE);
 const z0=$("stz"),root=z0.querySelector("[data-c]"),box=(root.parentElement==z0?root:z0.firstElementChild).getBoundingClientRect(),W=st.clientWidth;
 /* a strip (much wider than tall) or a big part gets its labels in rows above and below, so no line runs through its text. A small part gets two columns, left and right. */
 const big=box.width>W*.42,strip=box.width>box.height*3.2;BIG=big;$("stui").classList.add("wide");
 Z=Math.min(ZOOM,(W-48)/box.width);z0.style.zoom=Z;
 $("modenote").textContent=pg.notes[insp]||"";NEED={T:0,B:0};annotate();
 {$("stui").style.paddingTop=Math.max(64,NEED.T+12)+"px";$("stui").style.paddingBottom=Math.max(64,NEED.B+12)+"px";annotate()}
 const names=[...new Set([...root.querySelectorAll("[data-c]")].map(e=>e.dataset.c))],TI=TITLES();$("made").hidden=$("madeof").hidden=$("madenote").hidden=!names.length;
 $("madenote").textContent=names.length?"The parts inside this one. Each has its own page with its own tokens.":"";
 $("madeof").innerHTML=names.map(n=>TI[n]&&TI[n]!=cur?`<button type="button" data-go="${TI[n]}">${n}</button>`:`<span>${n}</span>`).join("")}
/* One style for every part: a numbered pin on each place, and the legend under the part. The same token in several places has one row and one number. */
const place=(items,rr,W,under,over="")=>{const ov=$("stov");items.forEach(it=>{if(!it.tg)it.tg=[it]});ov.innerHTML=under+over;
 $("legend").innerHTML=`<h4>Tokens on this part</h4>`+items.map((it,n)=>`<div class="lg" data-ks="${it.k}"><em class="pn">${n+1}</em>${it.html}</div>`).join("");
 items.forEach(it=>it.tg.forEach(t=>{if(t.box)ov.insertAdjacentHTML("beforeend",`<span class="hlbox" data-k="${it.k}" style="left:${r1(t.box.x-2)}px;top:${r1(t.box.y-2)}px;width:${r1(t.box.w+4)}px;height:${r1(t.box.h+4)}px"></span>`)}));
 const outside=SMALL(rr),used=[],hit=(x,y)=>AVOID.some(r=>x+8>r.x&&x-8<r.x+r.w&&y+8>r.y&&y-8<r.y+r.h)||used.some(u=>Math.abs(u[0]-x)<15&&Math.abs(u[1]-y)<15);let ln="";
 /* one pin per token, on its first place; hovering its legend row lights every place it is used */
 items.forEach((it,n)=>it.tg.slice(0,1).forEach(t=>{let px,py;
  if(outside){const b=t.box||{x:t.tx,y:t.top,w:0,h:t.bot-t.top},ds=[["T",b.y-rr.y],["B",rr.y+rr.h-(b.y+b.h)],["L",b.x-rr.x],["R",rr.x+rr.w-(b.x+b.w)]].sort((a,c)=>a[1]-c[1]),sd=ds[0][0];let dx,dy;
   if(sd=="T"||sd=="B"){dx=b.x+b.w/2;dy=sd=="T"?b.y:b.y+b.h;py=sd=="T"?rr.y-18:rr.y+rr.h+18;px=Math.max(10,Math.min(W-10,dx));for(let g=0;g<30&&used.some(u=>Math.abs(u[0]-px)<22&&Math.abs(u[1]-py)<22);g++)px+=(g%2?-1:1)*22*(g+1)}
   else{dy=b.y+b.h/2;dx=sd=="L"?b.x:b.x+b.w;px=sd=="L"?rr.x-18:rr.x+rr.w+18;py=dy;for(let g=0;g<30&&used.some(u=>Math.abs(u[0]-px)<22&&Math.abs(u[1]-py)<22);g++)py+=(g%2?-1:1)*22*(g+1)}
   NEED[sd=="B"?"B":"T"]=Math.max(NEED[sd=="B"?"B":"T"],30);const ex=sd=="L"?px+7:sd=="R"?px-7:px,ey=sd=="T"?py+7:sd=="B"?py-7:py;ln+=`<path data-k="${it.k}" d="M${r1(ex)} ${r1(ey)}L${r1(dx)} ${r1(dy)}"/><circle data-k="${it.k}" cx="${r1(dx)}" cy="${r1(dy)}" r="2"/>`}
  else{const base=[t.px!=null?t.px:t.tx,t.py!=null?t.py:t.top],cs=[base,...(t.alt||[])];[px,py]=cs.find(([x,y])=>!hit(x,y))||base}
  used.push([px,py]);ov.insertAdjacentHTML("beforeend",`<span class="pin" data-k="${it.k}" style="left:${r1(px-7)}px;top:${r1(py-7)}px">${n+1}</span>`)}));
 return ln};
function annotate(){const st=$("stage"),root=st.querySelector(".st-z [data-c]");if(!root)return;const S0=st.getBoundingClientRect(),W=st.clientWidth,pg=PAGES[cur],onp=onPage0(),m=mode();
 const R=r=>({x:r.left-S0.left+st.scrollLeft,y:r.top-S0.top,w:r.width,h:r.height}),RB=el=>R(el.getBoundingClientRect());
 /* "this part only": marks for the part's own level. A part inside it is a named box you can open; its tokens are on its own page. */
 const deep=!pg.props.some(p=>p.k=="depth")||sel.depth=="with inner parts",all=[root,...root.querySelectorAll("*")],els=deep?all:all.filter(e=>e.closest("[data-c]")==root),TI=TITLES();
 const rr0=RB(root),nests=deep?"":all.filter(e=>e!=root&&e.dataset.c&&e.parentElement.closest("[data-c]")==root).map(e=>{const b=RB(e),nm=e.dataset.c,link=TI[nm]&&TI[nm]!=cur,fits=!(rr0.h<48||(Z<1.6&&rr0.w<420))&&b.w>=Math.max(60,nm.length*5.6+12)&&b.h>=16;return `<span class="nest${link?" go":""}"${link?` data-go="${TI[nm]}"`:""} title="${nm}${link?": open its page":""}" style="left:${b.x-1}px;top:${b.y-1}px;width:${b.w+2}px;height:${b.h+2}px">${fits?`<b>${nm}</b>`:""}</span>`}).join("");
 const rr=RB(root);let ln="",head=[],rows=[];RK=[];
 const txtRect=el=>{const tn=ownText(el);if(!tn)return null;const g=document.createRange();g.selectNodeContents(tn);return R(g.getBoundingClientRect())};
 AVOID=all.map(e=>e.namespaceURI=="http://www.w3.org/1999/xhtml"?txtRect(e):null).filter(Boolean);
 const edge=(b,dy=.5)=>sd=>[sd=="L"?b.x:b.x+b.w,b.y+b.h*dy],boxed=(it,b)=>Object.assign(it,{tx:it.tx==null?b.x+b.w/2:it.tx,top:b.y,bot:b.y+b.h});
 const bside=el=>{const cs=getComputedStyle(el);for(const s of ["Bottom","Top","Left","Right"])if(parseFloat(cs["border"+s+"Width"])>0)return s;return "Top"};
 if(insp=="color"){const G=new Map();head=["Part","What","Token","Light","Dark"];
  for(const el of els)for(const l of (el.dataset.t||"").split("|").filter(Boolean)){const [role,rest]=l.split(": ");if(/ (hovered|pressed)$/.test(role)||/^Image/.test(l))continue;const tok=rest.replace(/ at \d+%$/,""),op=(/ at (\d+)%$/.exec(rest)||[])[1],sw=i=>op?`color-mix(in srgb,${swatch(tok,i)} ${op}%,transparent)`:swatch(tok,i),r=RB(el);let t,vs,more=[],nameEl=el;
   if(role=="Text"){const mk=tr=>({cx:tr.x+tr.w/2,cy:tr.y+tr.h/2,tx:tr.x+tr.w/2,top:tr.y-1,bot:tr.y+tr.h+1,box:{x:tr.x-3,y:tr.y-2,w:tr.w+6,h:tr.h+4},px:tr.x-13,py:tr.y+tr.h/2,alt:[[tr.x+7,tr.y-10],[tr.x+tr.w+11,tr.y+tr.h/2],[tr.x+7,tr.y+tr.h+10]],pt:edge({x:tr.x-3,y:tr.y,w:tr.w+6,h:tr.h})});
    /* no words of its own: the color is passed down, so the mark goes on the texts inside that take it */
    const own=txtRect(el),inh=own?[]:els.filter(k=>k!=el&&el.contains(k)&&k.namespaceURI=="http://www.w3.org/1999/xhtml"&&ownText(k)&&textSetter(k,root)==el);if(!own&&!inh.length)continue;t=mk(own||txtRect(inh[0]));if(!own){nameEl=inh[0];more=inh.slice(1)}vs="T"}
   else if(role=="Icon"||role=="Line"){t=boxed({box:r,cx:r.x+r.w/2,cy:r.y+r.h/2,px:r.x+r.w/2,py:r.y-9,alt:[[r.x-9,r.y+r.h/2],[r.x+r.w+9,r.y+r.h/2],[r.x+r.w/2,r.y+r.h+9]],pt:edge({x:r.x-2,y:r.y,w:r.w+4,h:r.h})},r);vs="T"}
   else if(role=="Border"){const sd=bside(el),y=sd=="Bottom"?r.y+r.h-.5:r.y+.5,tx=sd=="Left"?r.x+.5:r.w>200?r.x+r.w*.86:r.x+r.w/2,ty=sd=="Left"?r.y+r.h/2:y;
    t={box:r,cx:tx,cy:ty,tx,top:ty,bot:ty,px:tx,py:ty,pt:side=>sd=="Left"?[r.x+.5,r.y+r.h/2]:[side=="L"?r.x+Math.min(14*Z,r.w*.2):r.x+r.w-Math.min(14*Z,r.w*.2),y]};vs=sd=="Bottom"?"B":"T"}
   else if(role=="Focus ring"){t=boxed({cx:r.x+r.w/2,cy:r.y+r.h*.3,px:r.x-3*Z,py:r.y+r.h*.3,pt:side=>[side=="L"?r.x-3*Z:r.x+r.w+3*Z,r.y+r.h*.3]},{x:r.x-3*Z,y:r.y-3*Z,w:r.w+6*Z,h:r.h+6*Z});vs="T"}
   else{t={box:r,cx:r.x+r.w/2,cy:r.y+r.h+1,tx:r.x+Math.min(r.w*.14,60),top:r.y+3,bot:r.y+r.h-3,px:r.x+Math.min(12,r.w/2),py:r.y+r.h-Math.min(10,r.h/2),alt:[[r.x+r.w-Math.min(12,r.w/2),r.y+r.h-Math.min(10,r.h/2)],[r.x+Math.min(12,r.w/2),r.y+Math.min(10,r.h/2)]],pt:side=>[side=="L"?r.x+Math.min(5*Z,r.w*.25):r.x+r.w-Math.min(5*Z,r.w*.25),r.y+r.h-Math.min(4*Z,r.h*.3)]};vs="B"
    const cq=cutPts(getComputedStyle(el).clipPath,r,Z);if(cq){const fits=([x,y])=>[[0,0],[8,0],[-8,0],[0,8],[0,-8]].every(([dx,dy])=>inPoly(cq,x+dx,y+dy)),cc=[[t.px,t.py],...t.alt].filter(fits);if(cc.length){[t.px,t.py]=cc[0];t.alt=cc.slice(1)}}}
   /* the same token in the same job: one label, a line to each place it is used */
   const key=role+"|"+rest;if(!G.has(key))G.set(key,{k:G.size,vs,tg:[],parts:[],html:`<i style="background:${sw(m)}"></i><span><small>${role}${op?` · at ${op}% opacity`:""}</small><b>${tok}</b></span>`,row:[role,`<code>${tok}</code>${op?` at ${op}%`:""}`,`<i class="sw" style="background:${sw(0)}"></i>${chain(tok,0)}`,`<i class="sw" style="background:${sw(1)}"></i>${chain(tok,1)}`]});
   const gi=G.get(key);if(gi.tg.length<5)gi.tg.push(t);const pn=partName(nameEl,root,1);if(!gi.parts.includes(pn))gi.parts.push(pn);
   more.forEach(k=>{const tr=txtRect(k);if(gi.tg.length<5)gi.tg.push({cx:tr.x+tr.w/2,cy:tr.y+tr.h/2,tx:tr.x+tr.w/2,top:tr.y-1,bot:tr.y+tr.h+1,box:{x:tr.x-3,y:tr.y-2,w:tr.w+6,h:tr.h+4},px:tr.x-13,py:tr.y+tr.h/2,pt:edge({x:tr.x-3,y:tr.y,w:tr.w+6,h:tr.h})});const p2=partName(k,root,1);if(!gi.parts.includes(p2))gi.parts.push(p2)})}
  const items=[...G.values()];items.forEach(gi=>rows.push([gi.parts.slice(0,4).join(", ")+(gi.parts.length>4?` and ${gi.parts.length-4} more`:""),...gi.row]));
  ln=place(items,rr,W,"",nests)}
 else if(insp=="type"){const G=new Map();head=["Part","Text style","Size","Weight, set by the part","Font"];let marks="";
  for(const el of els){if(el.namespaceURI!="http://www.w3.org/1999/xhtml")continue;const tr=txtRect(el);if(!tr)continue;const nt=numTok(el),ts=nt.find(x=>x[0]=="Text style"),ft=nt.find(x=>x[0]=="Font");if(!ts)continue;const fw=getComputedStyle(el).fontWeight,key=ts[1]+"|"+fw+"|"+(ft?ft[1]:""),b={x:tr.x-4,y:tr.y-3,w:tr.w+8,h:tr.h+6};
   /* the same style at the same weight in several places: one pin and one row, a mark on every place */
   if(!G.has(key))G.set(key,{k:G.size,tg:[],parts:[],html:`<span><small>Text style · ${ts[2]} · weight ${fw}</small><b>${ts[1]}</b></span>`,row:[`<code>${ts[1]}</code>`,ts[2],fw,ft?`<code>${ft[1]}</code> → ${ft[2].split(" → ")[1]}`:""]});const gi=G.get(key);
   marks+=`<span class="mark" data-k="${gi.k}" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px"></span>`;
   gi.tg.push(boxed({box:b,cx:tr.x+tr.w/2,cy:tr.y+tr.h/2,px:b.x-11,py:b.y+b.h/2,alt:[[b.x+10,b.y-11],[b.x+b.w+11,b.y+b.h/2],[b.x+10,b.y+b.h+11]],pt:edge(b)},b));const pn=partName(el,root,1);if(!gi.parts.includes(pn))gi.parts.push(pn)}
  const items=[...G.values()];items.forEach(gi=>rows.push([gi.parts.slice(0,4).join(", ")+(gi.parts.length>4?` and ${gi.parts.length-4} more`:""),...gi.row]));
  ln=place(items,rr,W,marks,nests)}
 else if(insp=="radius"){const items=[];head=["Part","Radius role","Points to","Value","Shape"];let marks="";
  for(const el of els){if(el.namespaceURI!="http://www.w3.org/1999/xhtml")continue;const co=numTok(el).find(x=>x[0]=="Corner");if(!co)continue;const r=RB(el),cpts=cutPts(getComputedStyle(el).clipPath,r,Z);
   if(cpts){const k=rows.length,cpx=tokPx(RADMAP[co[1]])||0,cuts=[];cpts.forEach((p,i)=>{const q=cpts[(i+1)%cpts.length];if(Math.abs(p[0]-q[0])>.5&&Math.abs(p[1]-q[1])>.5)cuts.push([p,q])});
    const mid=([p,q])=>[(p[0]+q[0])/2,(p[1]+q[1])/2],c0=cuts.length?mid(cuts[0]):[r.x+r.w,r.y],where=cuts.map(c=>{const [x,y]=mid(c);return (y<r.y+r.h/2?"top":"bottom")+" "+(x<r.x+r.w/2?"left":"right")});
    marks+=`<span class="mark rad poly" data-k="${k}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"></span>`;
    ln+=`<path class="cutline" data-k="${k}" d="M${cpts.map(p=>r1(p[0])+" "+r1(p[1])).join("L")}Z"/>`+cuts.map(([p,q])=>`<path class="arc" data-k="${k}" d="M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}"/>`).join("");
    items.push(boxed({box:r,cx:r.x+r.w/2,cy:r.y,k,tx:c0[0],px:c0[0],py:c0[1],vs:"T",pt:sd=>c0,html:`<span><small>Corner · cut, ${cpx} px</small><b>${co[1]}</b></span>`},r));
    rows.push([partName(el,root),`<code>${co[1]}</code>`,`<code>${RADMAP[co[1]]||""}</code>`,cpx+" px","Cut: "+(where.join(", ")||"no corner")]);continue}
   const px=parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,rad=Math.min(px*Z,r.h/2,r.w/2),k=rows.length,q=rad*.293;
   marks+=`<span class="mark rad" data-k="${k}" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;border-radius:${rad}px"></span>`;
   ln+=`<path class="arc" data-k="${k}" d="M${r1(r.x)} ${r1(r.y+rad)}A${r1(rad)} ${r1(rad)} 0 0 1 ${r1(r.x+rad)} ${r1(r.y)}"/><path class="arc" data-k="${k}" d="M${r1(r.x+r.w-rad)} ${r1(r.y)}A${r1(rad)} ${r1(rad)} 0 0 1 ${r1(r.x+r.w)} ${r1(r.y+rad)}"/><path class="arc" data-k="${k}" d="M${r1(r.x+r.w)} ${r1(r.y+r.h-rad)}A${r1(rad)} ${r1(rad)} 0 0 1 ${r1(r.x+r.w-rad)} ${r1(r.y+r.h)}"/><path class="arc" data-k="${k}" d="M${r1(r.x+rad)} ${r1(r.y+r.h)}A${r1(rad)} ${r1(rad)} 0 0 1 ${r1(r.x)} ${r1(r.y+r.h-rad)}"/>`;
   items.push(boxed({box:r,cx:r.x+r.w/2,cy:r.y,k,tx:r.x+q,px:r.x+q,py:r.y+q,vs:"T",pt:sd=>[sd=="L"?r.x+q:r.x+r.w-q,r.y+q],html:`<span><small>Corner · ${px>=999?"fully round":px+" px"}</small><b>${co[1]}</b></span>`},{x:r.x,y:r.y+q,w:r.w,h:r.h}));
   rows.push([partName(el,root),`<code>${co[1]}</code>`,`<code>${RADMAP[co[1]]||""}</code>`,px>=999?"fully round":px+" px","Round"])}
  ln+=place(items,rr,W,marks,nests)}
 else{head=["Mark","Where","Token","Points to","Value"];const SP=[],seen=new Set();let boxes="";
  for(const el of els){if(el.namespaceURI!="http://www.w3.org/1999/xhtml")continue;const cs=getComputedStyle(el),r=RB(el),pt=padTok(el),pv=["Top","Right","Bottom","Left"].map(s=>parseFloat(cs["padding"+s])||0),[t,rt,b,l]=pv.map(v=>v*Z),n0=SP.length;
   [[r.x,r.y,r.w,t,"top"],[r.x+r.w-rt,r.y+t,rt,r.h-t-b,"right"],[r.x,r.y+r.h-b,r.w,b,"bottom"],[r.x,r.y+t,l,r.h-t-b,"left"]].forEach((bb,i)=>{if(pv[i]>0&&pt[i]){const same=pt.every(x=>x==pt[0])&&pv.every(x=>x==pv[0]),key=el!=root?"pad|"+(i%2?"x":"y")+"|"+pt[i]:same?"pad|all|"+pt[i]:"pad|"+bb[4]+"|"+pt[i];SP.push({kind:"pad",x:bb[0],y:bb[1],w:bb[2],h:bb[3],side:bb[4],tok:pt[i],px:pv[i],el,key,again:seen.has(key)});seen.add(key)}});
   const g=cascade(el,"gap");if(g&&/flex|grid/.test(cs.display)){const gp=pieces(g).map(tokOf),col=/column/.test(cs.flexDirection)||cs.display.includes("grid"),tok=col?gp[0]:(gp[1]||gp[0]),kids=[...el.childNodes].map(k=>{if(k.nodeType==3){if(!k.textContent.trim())return null;const rg=document.createRange();rg.selectNodeContents(k);const tb=R(rg.getBoundingClientRect()),lh=parseFloat(cs.lineHeight)*Z;if(lh&&tb.h>lh&&tb.h<lh*1.6){tb.y+=(tb.h-lh)/2;tb.h=lh}return tb}if(k.nodeType!=1)return null;const kc=getComputedStyle(k),kb=k.getBoundingClientRect();return kc.position=="absolute"||kc.display=="none"||!kb.width?null:R(kb)}).filter(Boolean);
    for(let i=0;i<kids.length-1;i++){const a=kids[i],c=kids[i+1];let s=null;if(col){const h=c.y-(a.y+a.h);if(h>.5&&tok&&h/Z-tokPx(tok)<1.5)s={kind:"gap",x:r.x+l,y:a.y+a.h,w:r.w-l-rt,h,side:"between rows",tok,px:h/Z,el}}else{const w=c.x-(a.x+a.w);if(w>.5&&tok&&w/Z-tokPx(tok)<1.5)s={kind:"gap",x:a.x+a.w,y:r.y+t,w,h:r.h-t-b,side:"between parts",tok,px:w/Z,el}}
     /* the same gap again in the same part: the band is drawn, the label is not repeated */
     if(s){const key="gap|"+s.side+"|"+s.tok;s.key=key;s.again=seen.has(key);seen.add(key);SP.push(s)}}}
   if(SP.length>n0){const rad=Math.min((parseFloat(cs.borderTopLeftRadius)||0)*Z,r.h/2,r.w/2);boxes+=`<span class="bandbox" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;border-radius:${rad}px">`+SP.slice(n0).map((s,q)=>`<span class="band ${s.kind}" data-k="${n0+q}" style="left:${s.x-r.x}px;top:${s.y-r.y}px;width:${s.w}px;height:${s.h}px"></span>`).join("")+`</span>`}
   /* a margin with a token: the space a part keeps outside itself. The margin of the part itself belongs to the place it sits in, so it is not drawn. */
   if(el!=root){const mt=mgTok(el),mv=["Top","Right","Bottom","Left"].map(s=>parseFloat(cs["margin"+s])||0),[m0,m1,m2,m3]=mv.map(v=>v*Z);
    [[r.x,r.y-m0,r.w,m0,"top"],[r.x+r.w,r.y,m1,r.h,"right"],[r.x,r.y+r.h,r.w,m2,"bottom"],[r.x-m3,r.y,m3,r.h,"left"]].forEach((bb,i)=>{if(mv[i]>0&&mt[i]&&isNum(mt[i])){const key="mg|"+bb[4]+"|"+mt[i];boxes+=`<span class="band gap" data-k="${SP.length}" style="left:${bb[0]}px;top:${bb[1]}px;width:${bb[2]}px;height:${bb[3]}px"></span>`;SP.push({kind:"gap",mg:1,x:bb[0],y:bb[1],w:bb[2],h:bb[3],side:bb[4],tok:mt[i],px:mv[i],el,key,again:seen.has(key)});seen.add(key)}})}}
  const flex=els.filter(e=>e!=root&&e.classList&&e.classList.contains("grow")&&!e.children.length&&e.getBoundingClientRect().width>24).map(e=>{const b=RB(e),pb=RB(e.parentElement);return `<span class="flexmark" style="left:${b.x}px;top:${pb.y}px;width:${b.w}px;height:${pb.h}px"><b>${b.w>70?"fills the rest":""}</b></span>`}).join("");boxes+=flex;
  SP.forEach(s=>{if(!s.again)RK[rows.length]=SP.map((x,i)=>x.key==s.key?i:-1).filter(i=>i>=0);if(!s.again)rows.push([`<i class="hb band ${s.kind}" style="position:static"></i>`,spWhere(s)+" · "+partName(s.el,root),`<code>${s.tok}</code>`,CSP[s.tok]?`<code>${CSP[s.tok]}</code>`:"the unit list",r1(s.px)+" px"]);s.row=s.again?-1:rows.length-1});
  const chipHtml=s=>`<i class="band ${s.kind}"></i><b>${s.tok}</b><em>${r1(s.px)}</em>`,colOf=s=>s.kind=="pad"?"var(--pad)":"var(--gap)",L=SP.map((s,k)=>({s,k})).filter(o=>!o.s.again);
  /* a big part: like Figma Dev Mode, each label sits on its own band, so no line has to cross the part */
  if(SMALL(rr)){const g=new Map();SP.forEach((x,k)=>{const key=x.kind+"|"+x.tok;if(!g.has(key))g.set(key,{x,k,tg:[],wh:new Set()});const e=g.get(key);e.wh.add(spWhere(x));e.tg.push({box:{x:x.x,y:x.y,w:x.w,h:x.h},cx:x.x+x.w/2,cy:x.y+x.h/2,tx:x.x+x.w/2,top:x.y,bot:x.y+x.h})});
   ln=place([...g.values()].map(e=>({k:e.k,html:`<i class="band ${e.x.kind}"></i><span><small>${[...e.wh].join(", ")}</small><b>${e.x.tok}</b></span><em>${r1(e.x.px)} px</em>`,tg:e.tg})),rr,W,boxes,nests);
   $("stov").querySelectorAll(".pin").forEach(p=>{const e=[...g.values()].find(v=>String(v.k)==p.dataset.k);if(e){const ks=SP.map((x,i)=>x.kind+"|"+x.tok==e.x.kind+"|"+e.x.tok?i:-1).filter(i=>i>=0);p.dataset.k=e.k}});
   $("legend").querySelectorAll(".lg").forEach(r=>{const e=[...g.values()].find(v=>String(v.k)==r.dataset.ks);if(e)r.dataset.ks=SP.map((x,i)=>x.kind+"|"+x.tok==e.x.kind+"|"+e.x.tok?i:-1).filter(i=>i>=0).join(" ")})}
  else {$("stov").innerHTML=boxes+nests+L.map(({s,k})=>`<span class="chip sp in" data-k="${k}" style="visibility:hidden">${chipHtml(s)}</span>`).join("");const placed=[];
   /* the words of the part: a label may sit on its band, but not on top of text */
   const TR=all.map(e=>e.namespaceURI=="http://www.w3.org/1999/xhtml"?txtRect(e):null).filter(Boolean);
   L.forEach(({s,k})=>{const c=$("stov").querySelector(`.chip[data-k="${k}"]`),cw=c.offsetWidth,ch=c.offsetHeight,hz=s.w>=s.h&&s.w>=cw-2,cx=s.x+s.w/2,cands=[];
    const clampX=x=>Math.max(4,Math.min(W-cw-4,x));
    const near=s.y+s.h/2>rr.y+rr.h/2?["B","T"]:["T","B"],outY=(o,r)=>o=="T"?rr.y-ch-10-r*(ch+6):rr.y+rr.h+10+r*(ch+6),outs=[];for(const o of near)for(let r=0;r<3;r++)for(const d of [0,1,-1,2,-2])outs.push({x:clampX(cx-cw/2+d*(cw+8)),y:outY(o,r),out:o});
    if(hz&&s.h<ch-2&&s.el==root&&(s.side=="top"||s.side=="bottom"))cands.push(...outs.filter(q=>q.out==(s.side=="top"?"T":"B")));
    if(hz){for(const d of [0,1,-1,2,-2,3,-3,4,-4]){const x=clampX(cx-cw/2+d*(cw+24));if(d==0||(x>=s.x-2&&x+cw<=s.x+s.w+2))cands.push({x,y:s.y+s.h/2-ch/2})}cands.push(...outs);for(const d of [1,-1])cands.push({x:clampX(cx-cw/2),y:s.y+s.h/2-ch/2+d*(ch+6)})}
    else{if(s.w>=cw-2)cands.push({x:cx-cw/2,y:s.y+s.h/2-ch/2});cands.push(...outs);cands.push({x:clampX(cx-cw/2),y:s.y+s.h/2-ch/2})}
    const free=q=>!placed.some(p=>q.x<p.x+p.w+8&&p.x<q.x+cw+8&&q.y<p.y+p.h+5&&p.y<q.y+ch+5),noText=q=>!TR.some(t=>q.x<t.x+t.w&&t.x<q.x+cw&&q.y<t.y+t.h&&t.y<q.y+ch);
    const lineOK=q=>{if(!q.out)return true;const y1=q.out=="T"?q.y+ch:q.y,y0=q.out=="T"?s.y:s.y+s.h;return !placed.some(p=>cx>p.x-3&&cx<p.x+p.w+3&&Math.min(y0,y1)<p.y+p.h&&Math.max(y0,y1)>p.y)};
    const at=cands.find(q=>free(q)&&noText(q)&&lineOK(q))||cands.find(q=>free(q)&&lineOK(q))||cands.find(free)||cands[0];c.style.left=at.x+"px";c.style.top=at.y+"px";c.style.visibility="visible";placed.push({x:at.x,y:at.y,w:cw,h:ch});
    if(at.out){const col=colOf(s),by=at.out=="T"?s.y+1:s.y+s.h-1,cy=at.y+ch/2;ln+=cx>=at.x+4&&cx<=at.x+cw-4?`<path data-k="${k}" style="stroke:${col}" d="M${r1(cx)} ${r1(by)}V${r1(at.out=="T"?at.y+ch:at.y)}"/>`:`<path data-k="${k}" style="stroke:${col}" d="M${r1(cx)} ${r1(by)}V${r1(cy)}H${r1(cx<at.x?at.x:at.x+cw)}"/>`;NEED[at.out]=Math.max(NEED[at.out],Math.abs((at.out=="T"?rr.y-at.y:at.y+ch-rr.y-rr.h))+14)}})}
  if(!SMALL(rr)){const g=new Map();SP.forEach((x,k)=>{const key=x.kind+"|"+x.tok;if(!g.has(key))g.set(key,{x,ks:[],wh:new Set()});const e=g.get(key);e.ks.push(k);e.wh.add(spWhere(x))});
  $("legend").innerHTML=`<h4>Spacing on this part</h4>`+[...g.values()].map(e=>`<div class="lg" data-ks="${e.ks.join(" ")}"><i class="band ${e.x.kind}"></i><span><small>${[...e.wh].join(", ")}</small><b>${e.x.tok}</b></span><em>${r1(e.x.px)} px</em></div>`).join("")}}
 
 if(!$("legend").querySelector(".lg"))$("legend").innerHTML=`<h4>Tokens on this part</h4><p class="lgempty">${deep?"This view has no tokens on this part.":"This part has no "+({color:"colors",spacing:"spacing",type:"text styles",radius:"corners"}[insp])+" of its own: they belong to the parts inside. Choose “Show: With inner parts” to see them."}</p>`;
 $("stln").innerHTML=ln;
 $("ttable").innerHTML=rows.length?`<table class="tt"><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r,k)=>`<tr data-ks="${(RK[k]||[k]).join(" ")}">${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`:`<div class="empty">${deep?"This variant":"This part, at its own level,"} uses no ${insp=="type"?"text style":insp} tokens.${deep?"":" Choose “with inner parts” to see the parts inside."}</div>`;
 const sr=st.getBoundingClientRect(),cut=[...$("stov").querySelectorAll(".chip")].filter(c=>{const b=c.getBoundingClientRect();return b.left<sr.left-1||b.right>sr.right+1||b.top<sr.top-1||b.bottom>sr.bottom+1}).length;
 const cr=[...$("stov").querySelectorAll(".chip")].map(c=>c.getBoundingClientRect());let olap=0;for(let i=0;i<cr.length;i++)for(let j=i+1;j<cr.length;j++){const a=cr[i],b=cr[j];if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)olap++}
 window.__sb={page:cur,insp,wide:WIDE,big:BIG,overlaps:olap,z:r1(Z),marks:$("stov").querySelectorAll(".band,.mark,.chip").length,nests:$("stov").querySelectorAll(".nest").length,rows:rows.length,cutLabels:cut,bad:[...BAD]}}
function drawStates(){const pg=PAGES[cur];if(!pg.states)return;const pick=st=>{const d=document.createElement("div");d.innerHTML=pg.render({...sel,state:st});const got={};d.querySelectorAll("[data-t]").forEach(el=>el.dataset.t.split("|").filter(Boolean).forEach(l=>{const [role,rest]=l.split(": ");if(/^Image/.test(l))return;const g=got[role]=got[role]||[];if(!g.includes(rest)&&g.length<3)g.push(rest)}));return got};
 const cols=["Fill","Border","Focus ring","Text","Icon"],data=pg.states.map(s=>[s,pick(s)]),use=cols.filter(c=>data.some(d=>d[1][c])),m=mode(),cell=x=>{const tok=x.replace(/ at \d+%$/,""),op=(/ at (\d+)%$/.exec(x)||[])[1],bg=op?`color-mix(in srgb,${swatch(tok,m)} ${op}%,transparent)`:swatch(tok,m);return `<i class="sw" style="background:${bg}"></i><code>${tok}</code>${op?` at ${op}%`:""}`};
 $("stable").innerHTML=`<table class="tt"><thead><tr><th>State</th>${use.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${data.map(([s,g])=>`<tr><td>${s}</td>${use.map(c=>g[c]?`<td>${g[c].map(cell).join("<br>")}</td>`:`<td>none</td>`).join("")}</tr>`).join("")}</tbody></table>`}

/* ---- events ---- */
const setMode=m=>{const r=document.documentElement;r.dataset.mode=m;r.dataset.theme=m;document.querySelectorAll("#mode button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m))};
const go=id=>{if(!PAGES[id])return;cur=id;sel={};drawNav();drawPage();scrollTo(0,0)};
$("mode").addEventListener("click",e=>{const b=e.target.closest("button[data-m]");if(!b)return;setMode(b.dataset.m);drawPage()});
$("nav").addEventListener("click",e=>{const b=e.target.closest("button[data-go]");if(b){go(b.dataset.go);try{history.replaceState(null,"","#"+b.dataset.go)}catch(x){}}});
$("toc").addEventListener("click",e=>{const b=e.target.closest("button[data-to]");if(b){const t=$(b.dataset.to);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})}});
$("main").addEventListener("click",e=>{const gb=e.target.closest("[data-go]");if(gb){go(gb.dataset.go);try{history.replaceState(null,"","#"+gb.dataset.go)}catch(x){}return}const mt=e.target.closest("#mtabs button");if(mt){insp=mt.dataset.k;document.querySelectorAll("#mtabs button").forEach(b=>b.setAttribute("aria-pressed",b==mt));drawStage();return}
 const db=e.target.closest("#props .ddb");if(db){const m=db.nextElementSibling,open=m.hidden;closeMenus();m.hidden=!open;db.setAttribute("aria-expanded",String(open));if(open){const c=m.querySelector('[aria-selected="true"]');if(c)c.focus()}return}
 const zb=e.target.closest("#stbar button[data-zs]");if(zb){const i=Math.max(0,Math.min(ZOOMS.length-1,ZOOMS.indexOf(ZOOM)+ +zb.dataset.zs));ZOOM=ZOOMS[i];drawProps();drawStage();return}
 const gd=e.target.closest("#stbar button[data-gt]");if(gd){GUIDE=!GUIDE;drawProps();$("stage").classList.toggle("noguide",!GUIDE);return}
 const pb=e.target.closest("#props button[data-v]");if(pb){sel[pb.dataset.p]=pb.dataset.v;drawProps();drawStage();drawStates()}});
const unfocus=()=>{document.querySelectorAll(".lit").forEach(x=>x.classList.remove("lit"));document.querySelectorAll(".focus").forEach(x=>x.classList.remove("focus"));document.querySelectorAll("#stov .spot").forEach(x=>x.remove())};
const spot=()=>{const st=$("stage"),ov=$("stov"),ui=$("stui");if(!st||!ov||!ui)return;const S0=st.getBoundingClientRect();
 const holes=[...ov.querySelectorAll(".hlbox.lit,.band.lit,.mark.lit")].map(e=>{const b=e.getBoundingClientRect();return [b.left-S0.left+st.scrollLeft,b.top-S0.top,b.width,b.height]}).filter(h=>h[2]>0&&h[3]>0);if(!holes.length)return;
 const bg=getComputedStyle(ui).backgroundColor,W=Math.max(st.scrollWidth,st.clientWidth),H=st.clientHeight;
 ov.insertAdjacentHTML("afterbegin",`<svg class="spot" width="${W}" height="${H}" aria-hidden="true"><defs><mask id="spotmask"><rect width="${W}" height="${H}" fill="white"/>${holes.map(([x,y,w,h])=>`<rect x="${r1(x-5)}" y="${r1(y-5)}" width="${r1(w+10)}" height="${r1(h+10)}" rx="7" fill="black"/>`).join("")}</mask></defs><rect width="${W}" height="${H}" fill="${bg}" fill-opacity=".86" mask="url(#spotmask)"/></svg>`)};
const focusKeys=keys=>{unfocus();if(!keys||!keys.length)return;const K=new Set(keys.map(String));
 document.querySelectorAll("#stov [data-k],#stln [data-k]").forEach(x=>{if(K.has(x.dataset.k))x.classList.add("lit")});
 document.querySelectorAll("#legend [data-ks],#ttable [data-ks]").forEach(x=>{if(x.dataset.ks.split(" ").some(k=>K.has(k)))x.classList.add("lit")});
 ["stage","legend","ttable"].forEach(id=>{const el=$(id);if(el)el.classList.add("focus")});spot()};
$("main").addEventListener("mouseleave",unfocus);
$("main").addEventListener("mouseover",e=>{const row=e.target.closest("#ttable [data-ks],#legend [data-ks]");if(row)return focusKeys(row.dataset.ks.split(" "));
 const mk=e.target.closest("#stov [data-k]");if(mk){const r=[...document.querySelectorAll("#legend [data-ks]")].find(x=>x.dataset.ks.split(" ").includes(mk.dataset.k));return focusKeys(r?r.dataset.ks.split(" "):[mk.dataset.k])}
 unfocus()});
let rsz;addEventListener("resize",()=>{clearTimeout(rsz);rsz=setTimeout(drawStage,120)});
addEventListener("hashchange",()=>{const id=location.hash.slice(1).split("-")[0];if(PAGES[id]&&id!=cur)go(id)});
/* start: dark, like the reference. A plain #name opens that page. Extra words (a mode, light, an option) are for pictures and tests. */
{const HW=location.hash.slice(1).split("-");setMode(HW.includes("light")?"light":"dark");if(PAGES[HW[0]])cur=HW[0];const mo=MODES.find(x=>HW.includes(x[0]));if(mo)insp=mo[0];
 if(HW.includes("noguide"))GUIDE=false;{const zz=HW.find(x=>/^z[124]$/.test(x));if(zz)ZOOM=+zz.slice(1)}
 (PAGES[cur].props||[]).forEach(p=>{const o=p.opts.find(x=>HW.includes(x.replace(/ /g,"_")));if(o)sel[p.k]=o});drawNav();drawPage();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawStage);
 {const hk=HW.find(x=>/^hk\d+$/.test(x));if(hk)setTimeout(()=>{const r=document.querySelectorAll("#legend [data-ks]")[+hk.slice(2)-1];if(r)focusKeys(r.dataset.ks.split(" "))},300)}
 if(HW.includes("menu1"))setTimeout(()=>{const b=document.querySelector("#props .ddb");if(b)b.click()},350);
 if(HW.includes("pickoutline"))setTimeout(()=>{document.querySelector("#props .ddb").click();const o=document.querySelector('#props [data-v="outline"]');if(o)o.click()},350);
 if(HW.includes("check"))setTimeout(()=>{const pre=document.createElement("pre");pre.id="chk";pre.hidden=true;pre.textContent=JSON.stringify(window.__sb);document.body.appendChild(pre)},400)}
