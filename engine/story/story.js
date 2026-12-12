/* ===== Storybook: the menu, the page, and the inspector that draws token marks on the real part. Nothing is drawn by hand: every mark is read from the part itself. ===== */
/* This is the engine of the Parla storybook (parla/src/94-story.js), fitted to this design system. What is different:
   - a stage can sit on a color page (pg.on): it takes that page color, and its parts use fixed tokens, and the gallery of a page part sits on the page surface (pg.base);
   - a color with opacity keeps its percent, in the legend, the table and the states table; a part with two fills shows both in the states table;
   - a text color set on a box is marked on the texts inside that take it;
   - a text style holds only a size, so the weight is read from the part; the same style in many places is one pin and one row;
   - a corner can be CUT (clip-path): the dashed outline follows the cut and a thick line sits on each cut edge; a round corner keeps its arc;
   - margins with a token are drawn as spacing; a gap is drawn only where the space really is the gap;
   - a spacing label that does not fit on its band goes outside with a line; the pin of a fill stays on the shape.
   The app is a phone app: no part has a hovered state. */
/* HOW A PART PAGE SAYS WHAT ITS VARIANT BLOCKS ARE (PAGES.id.props, in components/*.js). The engine reads it in variantsOf(), below.
   A variant is a different kind of the same part (like Primary and Secondary button). One stage block (with its token tables) is drawn per variant.
   A state (default, pressed, active, on, loading) is never a variant: it goes in k:"state". An on / off option is a plain picker, not a block.
   A piece of a bigger part that has its own states becomes its own atom.
   - THE VARIANT is the first option in props that (1) is not k:"state", (2) is not marked sample:1, and (3) changes the part's own color tokens.
     So: put the real kind first, for example {k:"kind",label:"Kind",opts:["primary","secondary","ghost"]}. Its opts are the block titles.
   - k:"state" is never the variant: its opts are the states inside each block (the State picker, and one table row per state).
   - sample:1 on an option: it only picks an item or changes the sample content (which tab is active, with a button, how many pictures).
     It stays a picker in the block. It never makes blocks, and never makes rows in the token tables.
   - when:[...] on an option: it belongs to those variants only (the values are opts of the variant). The other blocks do not show its picker.
   - only:{value:{option:[...]}} on an option: that value goes only with those values of the other option, for example a state "on" that only repost and like have:
     {k:"state",opts:["default","pressed","on"],only:{on:{action:["repost","like"]}}}. The other combinations do not exist: no row, no pick (the picker hides the value).
   - data-focus on one element inside the part (written by the page's render): only that piece is read and marked, the rest of the part is quiet context.
     Give the quiet pieces the class sb-quiet (dimmed). Use it to show one piece of a part as a block, for example one nav item in its bar.
   - A page with no such option has one block.
   HOW A PART PLAYS IN PLAYGROUND MODE (modes.js; the Playground and Inspect switches are in the tool row of every block, and each block has its own mode). The engine changes the options of the page and draws the part again, so the real tokens change.
   With no hook, the State option says it all: a state "pressed" shows while the pointer is down and goes when it is let go;
   a pair of states (on / off, checked / unchecked, default / selected, default / active) changes at a tap and stays. A page with neither does not play: the Playground switch of its block is dimmed ("Nothing to play here").
   A page that needs more says it with play:{...} in its page data:
   - tap:(p,el)=>({option:value}) what a tap changes for good. p: the options now (the variant too). el: the element that was tapped (to tell which item of a bar it was). Nothing returned: nothing changes.
   - press:(p,el)=>({option:value}) what shows only while the pointer is down. It may set an option that is not in props (render then reads it, for example p.press).
   - when:[...] the variants that play; in the other blocks the Playground switch is dimmed.
   INNER PARTS: a real part inside the part (an element with its own data-c) is one outline with its name, and is on the "Uses" list. Only the part's own tokens are marked and listed. */
const MODES=[["color","Color","--pin"],["spacing","Spacing","--pad"],["type","Typography","--typ"],["radius","Radius","--rad"]];
let cur="button",insp="color",sel={},Z=1;
/* A VARIANT IS SHOWN LIKE A PART OF ITS OWN (designer, 2026-12-06). A part page with more than one variant is a stack of full stage blocks, one per variant:
   each has its own tabs, pickers, zoom, Guide, preview with pointers, and "Tokens on this part" panel, and works on its own.
   A block is this same page again, loaded in a frame in "embed" mode with the variant fixed: so every block has its own state, and no pointer can cross into the next block.
   The frame address carries ?embed={page, k, v, states, i}: the page, the option that is the variant, its value, the states that variant has, and the number of the block.
   A frame is loaded when it comes near the screen (loading="lazy"), so a page with many blocks stays light. A part with one look keeps the one block, drawn in place.
   ONE VARIANT IS THE STAGE BLOCK PLUS ITS TOKEN TABLES: directly under each block sit the tokens of that variant, one full row per state, and under them its other tokens
   (spacing, size, gradient, shadow). So a variant shows all of its tokens in one place, with nothing to pick. A click on a row sets the State picker of the block above it. */
const EMBED=(()=>{try{const q=new URLSearchParams(location.search).get("embed");return q?JSON.parse(q):null}catch(e){return null}})();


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
/* the smaller real parts a part draws: the elements with their own data-c that sit straight inside it (not inside another inner part) */
let NTAGS=[];
/* ONE PIECE IN FOCUS: a page may draw the part with one piece marked data-focus (one nav item, in its bar). Then only that piece is read and marked; the rest is quiet context. */
const inFocus=root=>{const fo=root.querySelector("[data-focus]");return e=>!fo||fo.closest("[data-c]")!=root||fo.contains(e)};
const innerParts=root=>{const f=inFocus(root);return [...root.querySelectorAll("[data-c]")].filter(e=>e.parentElement.closest("[data-c]")==root&&f(e))};
/* the pieces near this part that were kept at UI level (keptList(): UILEVEL or KEPT, components/90-kept-at-ui-level.js, field near): one line on the part page that points to their page */
const keptHtml=id=>{const l=keptList().filter(u=>u.near==id);return l.length?`<p class="keptline" id="keptline"><span>Kept at UI level</span>${l.map(u=>esc(u.name)).join(", ")}: drawn by the screen, ${l.length>1?"not components":"not a component"}.<button type="button" data-go="uilevel">See why</button></p>`:""};
/* "Uses": those parts by name, read from what is drawn. Each name opens that part's page. */
const usesHtml=(names,blk)=>{const TI=TITLES();return names.length?`<p class="uses"${blk?"":' id="uses"'}><span>Uses</span>${names.map(n=>TI[n]&&TI[n]!=cur?`<button type="button" data-go="${TI[n]}">${esc(n)}</button>`:`<b>${esc(n)}</b>`).join("")}</p>`:blk?`<p class="uses"><span>Uses</span><em>no other part</em></p>`:""};

/* ---- menu and page ---- */
function drawNav(){$("nav").innerHTML=NAVS.map(([h,items])=>`<div class="ng"><h4>${h}</h4>${items.map(([n,id])=>id?`<button type="button" data-go="${id}" aria-current="${id==cur}">${n}</button>`:`<span class="soon">${n}<i>soon</i></span>`).join("")}</div>`).join("")}
const TITLES=()=>Object.fromEntries(Object.entries(PAGES).filter(([id,p])=>p.kind!="doc").map(([id,p])=>[p.title,id]));
let WIDE=true,BIG=false,NEED={T:0,B:0},AVOID=[],RK=[],GUIDE=true,ZOOM=1;
/* a small part on screen: its marks go just outside it, with thin lines; a big part carries its marks on itself */
const SMALL=rr=>rr.h<48||(Z<1.6&&rr.w<420);
/* A note: a string or a list of short lines. Token-like names show as code. A lead word before a colon is bold ("Primary: ..."). */
const noteHtml=n=>{if(!n)return "";const esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;"),code=x=>esc(x).replace(/\b([a-z][a-zA-Z0-9]*(?:\.[a-zA-Z0-9<>*]+)+)\b/g,m=>/^\d/.test(m)?m:`<code>${m}</code>`);
 const lead=x=>x.replace(/^([A-Z][^:.<]{0,28}):/,"<b>$1:</b>");
 return Array.isArray(n)?`<ul>${n.map(l=>`<li>${lead(code(l))}</li>`).join("")}</ul>`:`<p>${lead(code(n))}</p>`};
/* Under the preview, two boxes only:
   - "What changed" in the badge color (New, Changed or Fixed): the change notes of this part while they are in review. In a variant frame only the notes of that variant
     (a note that names a state shows in every block; a new part shows in every block). Gone by itself after the release.
   - gray "Usage" (pg.usage): 2 to 5 short lines on when and how to use the part. No token names, colors or px: the token tables show those. */
const notesBoxes=pg=>{let ch=[];try{ch=chOf(cur).filter(c=>relInReview(c))}catch(e){}  /* release.js loads later: on the first draw there are no changes yet */
 /* in a variant frame: a change that names this kind of block shows only in its own block; one that names a state, or a new part, shows in every block */
 const full=pg.full||pg,kp=EMBED&&(full.props||[]).find(p=>p.k==EMBED.k);
 const mine=ch.filter(c=>{if(c.kind=="new"||!kp)return true;const rv=rvOf(c);return !rv||!kp.opts.map(String).includes(rv)||String(EMBED.v)==rv});
 /* the box takes the badge color of its biggest change (New > Changed > Fixed); each line has its own badge, the same as in the change log */
 const top=["new","changed","fixed"].find(k=>mine.some(c=>c.kind==k))||"changed",rb=c=>typeof relBadge=="function"?relBadge([c.kind,c.what])+" ":"";
 const chg=mine.length?`<div class="mnote mnote-${top}"><h4>What changed</h4><ul class="mn-ch">${mine.map(c=>`<li>${rb(c)}<span>${noteHtml(c.what).replace(/^<p>|<\/p>$/g,"")}</span></li>`).join("")}</ul></div>`:"";
 const use=pg.usage&&pg.usage.length?`<div class="mnote"><h4>Usage</h4>${noteHtml(pg.usage)}</div>`:"";return chg+use};
function drawPage(){const pg=PAGES[cur];document.body.classList.toggle("sb-org",pg.kind!="doc");
 if(!EMBED){MODE="";PANSRC=null;insPlace(null)}   /* a new page starts with both modes off, and the panel of Inspect mode (modes.js) goes */
 if(pg.kind=="doc"){$("main").innerHTML=`<p class="crumb">${pg.level||"Foundations"}</p><h1>${pg.title}</h1><p class="lede">${pg.desc}</p>${pg.body()}`;
  $("main").querySelectorAll(".themed").forEach(e=>{e.classList.remove("light","dark");e.classList.add(mode()?"dark":"light")});
  $("toc").innerHTML=`<h4>On this page</h4>`+[...$("main").querySelectorAll("h2[id]")].map(h=>`<button type="button" data-to="${h.id}">${h.textContent}</button>`).join("");
  window.__sb={page:cur,doc:1,sections:$("main").querySelectorAll("h2").length,rows:$("main").querySelectorAll("tbody tr").length,bad:[...BAD]};return}
 sel=Object.fromEntries(pg.props.map(p=>[p.k,p.opts.includes(sel[p.k])?sel[p.k]:(p.def||p.opts[0])]));fitSel(pg);
 const STAGE=`<div class="mtabs" id="mtabs" role="group" aria-label="What to show">${MODES.map(([k,l,c])=>`<button type="button" data-k="${k}" aria-pressed="${k==insp}"><i style="background:var(${c})"></i>${l}</button>`).join("")}</div>
 <div class="inspect" id="inspect"><div class="props" id="props"></div><div class="stwrap"><div class="stage" id="stage"></div><aside class="legend" id="legend" hidden></aside></div></div>
 <div class="sub mnotes" id="modenote"></div>
 <div class="ttw" id="ttable" hidden></div>`;
 /* inside a frame: only the stage block of one variant */
 if(EMBED){$("main").innerHTML=STAGE;$("toc").innerHTML="";drawProps();drawStage();return}
 const V=variantsOf(pg),many=!!V.k&&V.list.length>1,src=x=>location.pathname.split("/").pop()+"?embed="+encodeURIComponent(JSON.stringify(x))+"#"+cur;
 $("main").innerHTML=`<p class="crumb">Components · ${pg.level}</p><h1>${pg.title}</h1><p class="lede">${pg.desc}</p>${usesHtml(V.uses)}${keptHtml(cur)}
 ${many?V.list.map((x,i)=>`<section class="vblock" id="v-${i}" data-v="${esc(cap(x.v))}"><h2>${esc(cap(x.v))}</h2>${V.usesDiffer?usesHtml(x.uses,1):""}<iframe class="vfr" loading="lazy" title="${esc(pg.title+": "+x.v)}" src="${esc(src({page:cur,k:V.k,v:x.v,states:x.states,i,m:mode()?"dark":"light"}))}"></iframe>${tokTables(V,x)}</section>`).join(""):STAGE+tokTables(V,V.list[0])}
 ${V.miss.length?`<p class="sub" id="allmiss">No option of this page shows: ${V.miss.map(k=>`<code>${k}</code>`).join(", ")}.</p>`:""}
 <details class="grp more" id="variants"><summary><span>More examples</span><small>sizes and mixes, as the part's file draws them</small></summary><div class="gal ui themed ${mode()?"dark":"light"}${pg.base?" base":""}" id="gal">${pg.gallery()}</div></details>`;
 /* in "More examples" a part whose fill is the color behind it gets a thin edge, so it can be seen */
 {const g=$("gal"),gb=g?getComputedStyle(g).backgroundColor:"";if(g)g.querySelectorAll("[data-c]").forEach(e=>{if(e.parentElement.closest("#gal [data-c]"))return;const c=getComputedStyle(e);if(c.backgroundColor==gb&&c.backgroundImage=="none"&&!parseFloat(c.borderTopWidth))e.classList.add("st-edge")})}
 if(!many){drawProps();drawStage()}
 $("toc").innerHTML=`<h4>On this page</h4>`+[...(many?V.list.map((x,i)=>["v-"+i,cap(x.v)]):[["inspect","The part, marked"]]),["variants","More examples"]].map(([id,l])=>`<button type="button" data-to="${id}">${l}</button>`).join("")}
/* the control bar: one quiet line. Each choice is a small menu; size is a stepper; the guide is one switch. */
const SVG_CHEV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',SVG_CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SVG_EYE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',SVG_EYEOFF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s3.5-6 9-6c1.7 0 3.2.6 4.5 1.4M21 12s-3.5 6-9 6c-1.7 0-3.2-.6-4.5-1.4M4 4l16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const ZOOMS=[1,2,4];
function drawProps(){if(!$("props"))return;const pg=PAGES[cur],zi=ZOOMS.indexOf(ZOOM);
 $("props").innerHTML=`<div class="pl">${pg.props.map(p=>`<div class="dd"><button type="button" class="ddb" aria-haspopup="listbox" aria-expanded="false"><span>${p.label}</span><b>${cap(sel[p.k])}</b>${SVG_CHEV}</button><div class="ddm" role="listbox" aria-label="${p.label}" hidden>${p.opts.filter(o=>!p.only||!noCombo(pg,{...sel,[p.k]:o})).map(o=>`<button type="button" role="option" data-p="${p.k}" data-v="${o}" aria-selected="${sel[p.k]==o}">${cap(o)}${SVG_CHECK}</button>`).join("")}</div></div>`).join("")}</div>
 <div class="pr" id="stbar">${modesHtml()}<div class="zoom" role="group" aria-label="Zoom" title="Zoom: 100% is the real size"><svg class="zi" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-4.5-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><button type="button" data-zs="-1" aria-label="Zoom out"${zi<=0?" disabled":""}>−</button><span title="${ZOOM==1?"Real size":"Zoomed in"}">${ZOOM*100}%</span><button type="button" data-zs="1" aria-label="Zoom in"${zi>=ZOOMS.length-1?" disabled":""}>+</button></div><button type="button" class="gbtn" data-gt aria-pressed="${GUIDE}" title="${GUIDE?"Hide the numbers and marks":"Show the numbers and marks"}">${GUIDE?SVG_EYE:SVG_EYEOFF}<span>Guide</span></button></div>`}
const closeMenus=()=>document.querySelectorAll("#props .ddm").forEach(m=>{m.hidden=true;m.previousElementSibling.setAttribute("aria-expanded","false")});
document.addEventListener("click",e=>{if(!e.target.closest("#props .dd"))closeMenus()});
document.addEventListener("keydown",e=>{if(e.key=="Escape")closeMenus()});

/* ---- the stage ---- */
function drawStage(){const pg=PAGES[cur];if(pg.kind=="doc"||!$("stage"))return;const st=$("stage"),th=mode()?"dark":"light";
 const on=onPage0();
 st.innerHTML=`<div class="st-ui ui ${on?th+" onpage":th}${pg.base?" base":""}" id="stui"${on?` style="--tile:var(${vn(on)})"`:""}><div class="st-z" id="stz">${pg.render(sel)}</div></div><svg class="st-ln" id="stln" aria-hidden="true"></svg><div class="st-ov" id="stov"></div>${on?`<span class="st-on">On <code>${on}</code> · fixed tokens</span>`:""}`;
 $("legend").hidden=false;$("legend").innerHTML="";st.classList.toggle("noguide",!GUIDE);
 const z0=$("stz"),root=z0.querySelector("[data-c]");
 /* THE CANVAS. The stage is a quiet gray canvas with a dot grid (storybook chrome, not an Artly token), so every part shows its edges.
    A part is drawn on a tile in the real page color (surface.default, or the color the page names with "on"): that is where it lives in the app.
    Only a part whose own fill is the full page color (a bar that belongs to the page: Top bar, the pinned Header tabs) sits straight on the canvas, as a band: on a page tile it could not be seen. */
 {const f=((root.dataset.t||"").split("|").find(x=>x.startsWith("Fill: "))||"").slice(6);$("stui").classList.toggle("st-bare",!on&&!!f&&!/ at \d+%$/.test(f)&&!opOf(f)&&semOf(f)=="surface.default")}
 const band=$("stui").classList.contains("st-bare"),box=(root.parentElement==z0?root:z0.firstElementChild).getBoundingClientRect(),W=st.clientWidth;
 /* a strip (much wider than tall) or a big part gets its labels in rows above and below, so no line runs through its text. A small part gets two columns, left and right. */
 const big=box.width>W*.42,strip=box.width>box.height*3.2;BIG=big;$("stui").classList.add("wide");
 Z=Math.min(ZOOM,(W-48-(band?0:56))/box.width);z0.style.zoom=Z;
 $("modenote").innerHTML=notesBoxes(pg);NEED={T:0,B:0};annotate();
  /* with a mode on (Playground, Inspect) the pointers are hidden: the room around the part stays the same, so the part does not move while it is played */
  {$("stui").style.paddingTop=(MODE?64:Math.max(64,NEED.T+12))+"px";$("stui").style.paddingBottom=(MODE?64:Math.max(64,NEED.B+12))+"px";annotate()}
 modeStage();
}
/* One style for every part: a numbered pin on each place, and the legend under the part. The same token in several places has one row and one number. */
const place=(items,rr,W,under,over="")=>{const ov=$("stov");items.forEach(it=>{if(!it.tg)it.tg=[it]});ov.innerHTML=under+over;
 $("legend").innerHTML=`<h4>Tokens on this part</h4>`+items.map((it,n)=>`<div class="lg" data-ks="${it.k}"><em class="pn">${n+1}</em>${it.html}</div>`).join("");
 items.forEach(it=>it.tg.forEach(t=>{if(t.box)ov.insertAdjacentHTML("beforeend",`<span class="hlbox" data-k="${it.k}" style="left:${r1(t.box.x-2)}px;top:${r1(t.box.y-2)}px;width:${r1(t.box.w+4)}px;height:${r1(t.box.h+4)}px"></span>`)}));
 const outside=SMALL(rr),used=NTAGS.flatMap(r=>{const a=[];for(let x=r.x+8;x<r.x+r.w+8;x+=16)a.push([x,r.y+r.h/2]);return a}),hit=(x,y)=>AVOID.some(r=>x+8>r.x&&x-8<r.x+r.w&&y+8>r.y&&y-8<r.y+r.h)||used.some(u=>Math.abs(u[0]-x)<15&&Math.abs(u[1]-y)<15);let ln="";
 /* one pin per token, on its first place; hovering its legend row lights every place it is used */
 items.forEach((it,n)=>it.tg.slice(0,1).forEach(t=>{let px,py;
  if(outside){const b=t.box||{x:t.tx,y:t.top,w:0,h:t.bot-t.top},ds=[["T",b.y-rr.y],["B",rr.y+rr.h-(b.y+b.h)],["L",b.x-rr.x],["R",rr.x+rr.w-(b.x+b.w)]].sort((a,c)=>a[1]-c[1]),sd=ds[0][0];let dx,dy;
   if(sd=="T"||sd=="B"){dx=b.x+b.w/2;dy=sd=="T"?b.y:b.y+b.h;py=sd=="T"?rr.y-18:rr.y+rr.h+18;px=Math.max(10,Math.min(W-10,dx));for(let g=0;g<30&&used.some(u=>Math.abs(u[0]-px)<22&&Math.abs(u[1]-py)<22);g++)px+=(g%2?-1:1)*22*(g+1)}
   else{dy=b.y+b.h/2;dx=sd=="L"?b.x:b.x+b.w;px=sd=="L"?rr.x-18:rr.x+rr.w+18;py=dy;for(let g=0;g<30&&used.some(u=>Math.abs(u[0]-px)<22&&Math.abs(u[1]-py)<22);g++)py+=(g%2?-1:1)*22*(g+1)}
   NEED[sd=="B"?"B":"T"]=Math.max(NEED[sd=="B"?"B":"T"],30);const ex=sd=="L"?px+7:sd=="R"?px-7:px,ey=sd=="T"?py+7:sd=="B"?py-7:py;ln+=`<path data-k="${it.k}" d="M${r1(ex)} ${r1(ey)}L${r1(dx)} ${r1(dy)}"/><circle data-k="${it.k}" cx="${r1(dx)}" cy="${r1(dy)}" r="2"/>`}
  else{const base=[t.px!=null?t.px:t.tx,t.py!=null?t.py:t.top],cs=[base,...(t.alt||[])];[px,py]=cs.find(([x,y])=>!hit(x,y))||base}
  used.push([px,py]);ov.insertAdjacentHTML("beforeend",`<span class="pin" data-k="${it.k}" style="left:${r1(px-7)}px;top:${r1(py-7)}px">${n+1}</span>`)}));
 return ln};
function annotate(){const st=$("stage"),root=st&&st.querySelector(".st-z [data-c]");if(!root)return;const S0=st.getBoundingClientRect(),W=st.clientWidth,pg=PAGES[cur],onp=onPage0(),m=mode();
 const R=r=>({x:r.left-S0.left+st.scrollLeft,y:r.top-S0.top,w:r.width,h:r.height}),RB=el=>R(el.getBoundingClientRect());
 /* THIS PART ONLY. The pointers, the panel and the tables show the part's own tokens: those on the elements that are not inside a smaller real part.
    A real part inside it (an element with its own data-c) is one thing: a dashed outline and a tag with its name, and no numbered pointer. Its tokens are on its own page; a click opens it.
    The same part several times in a row (three Action pills, a stack of avatars) is one outline, with the count. A draft piece (no data-c) is the part's own content. */
 const all=[root,...root.querySelectorAll("*")],FO=inFocus(root),els=all.filter(e=>e.closest("[data-c]")==root&&FO(e)),TI=TITLES(),inner=innerParts(root).filter(e=>{const b=e.getBoundingClientRect();return b.width>1&&b.height>1}),NT=[];
 const rr=RB(root);let ln="",head=[],rows=[];RK=[];
 const txtRect=el=>{const tn=ownText(el);if(!tn)return null;const g=document.createRange();g.selectNodeContents(tn);return R(g.getBoundingClientRect())};
 AVOID=all.map(e=>e.namespaceURI=="http://www.w3.org/1999/xhtml"?txtRect(e):null).filter(Boolean);
 const runs=[];inner.forEach(e=>{const l=runs[runs.length-1];if(l&&l.nm==e.dataset.c&&l.els[l.els.length-1].nextElementSibling==e)l.els.push(e);else runs.push({nm:e.dataset.c,els:[e]})});
 runs.forEach(u=>{const bs=u.els.map(RB),x=Math.min(...bs.map(b=>b.x)),y=Math.min(...bs.map(b=>b.y));u.b={x,y,w:Math.max(...bs.map(b=>b.x+b.w))-x,h:Math.max(...bs.map(b=>b.y+b.h))-y}});
 const hitR=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h,tagged=new Set();
 const nests=runs.map(u=>{const b=u.b,nm=u.nm,n=u.els.length,link=TI[nm]&&TI[nm]!=cur,w=nm.length*6.2+(n>1?38:22),h=16;let tag="";
  /* the name tag sits above the outline. When words, another part or another tag are in the way: at the other end, under it, or inside a big part.
     Every kind of part has a tag once; the same kind again, somewhere else, gets one only when there is free room and it is not tiny (32 wide or more). */
  let cs=[["",b.x-1,b.y-1-h],["r",b.x+b.w+1-w,b.y-1-h],["u",b.x-1,b.y+b.h+1],["u r",b.x+b.w+1-w,b.y+b.h+1],["in",b.x-1,b.y-1]];if(b.x+w>rr.x+rr.w+2)cs=[cs[1],cs[0],cs[3],cs[2],cs[4]];
  const free=([c,x,y])=>{const t={x,y,w,h};return x>=2&&x+w<=W-2&&!AVOID.some(a=>hitR(t,a))&&!NT.some(a=>hitR(t,a))&&!runs.some(o=>o!=u&&hitR(t,o.b))&&(c!="in"||(b.w>w+24&&b.h>44))},at=cs.find(free);
  if(!tagged.has(nm)||(at&&b.w>=32)){const [c,x,y]=at||cs[0];tagged.add(nm);NT.push({x,y,w,h});tag=`<b${c?` class="${c}"`:""}>${esc(nm)}${n>1?`<i>×${n}</i>`:""}</b>`}
  return `<span class="nest${link?" go":""}"${link?` data-go="${TI[nm]}"`:""} data-part="${esc(nm)}" title="${esc(nm)}${n>1?" ×"+n:""}${link?": open its page":""}" style="left:${r1(b.x-1)}px;top:${r1(b.y-1)}px;width:${r1(b.w+2)}px;height:${r1(b.h+2)}px">${tag}</span>`}).join("");
 AVOID=AVOID.concat(NT);NTAGS=NT;
 const edge=(b,dy=.5)=>sd=>[sd=="L"?b.x:b.x+b.w,b.y+b.h*dy],boxed=(it,b)=>Object.assign(it,{tx:it.tx==null?b.x+b.w/2:it.tx,top:b.y,bot:b.y+b.h});
 const bside=el=>{const cs=getComputedStyle(el);for(const s of ["Bottom","Top","Left","Right"])if(parseFloat(cs["border"+s+"Width"])>0)return s;return "Top"};
 if(insp=="color"){const G=new Map();head=["Part","What","Token",...THI.map(thCol)];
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
   const key=role+"|"+rest;if(!G.has(key))G.set(key,{k:G.size,vs,tg:[],parts:[],html:`<i style="background:${sw(m)}"></i><span><small>${role}${op?` · at ${op}% opacity`:""}</small><b>${tok}</b></span>`,row:[role,`<code>${tok}</code>${op?` at ${op}%`:""}`,...THI.map(i=>`<i class="sw" style="background:${sw(i)}"></i>${chain(tok,i)}`)]});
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
  else {$("stov").innerHTML=boxes+nests+L.map(({s,k})=>`<span class="chip sp in" data-k="${k}" style="visibility:hidden">${chipHtml(s)}</span>`).join("");const placed=NT.map(t=>({...t}));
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
 
 if(!$("legend").querySelector(".lg"))$("legend").innerHTML=`<h4>Tokens on this part</h4><p class="lgempty">${inner.length?"This part has no "+({color:"colors",spacing:"spacing",type:"text styles",radius:"corners"}[insp])+" of its own here. The parts inside have their own pages.":"This view has no tokens on this part."}</p>`;
 $("stln").innerHTML=ln;
 $("ttable").innerHTML=rows.length?`<table class="tt"><thead><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r,k)=>`<tr data-ks="${(RK[k]||[k]).join(" ")}">${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`:`<div class="empty">This part uses no ${insp=="type"?"text style":insp} tokens of its own.</div>`;
 const sr=st.getBoundingClientRect(),cut=[...$("stov").querySelectorAll(".chip")].filter(c=>{const b=c.getBoundingClientRect();return b.left<sr.left-1||b.right>sr.right+1||b.top<sr.top-1||b.bottom>sr.bottom+1}).length;
 const cr=[...$("stov").querySelectorAll(".chip")].map(c=>c.getBoundingClientRect());let olap=0;for(let i=0;i<cr.length;i++)for(let j=i+1;j<cr.length;j++){const a=cr[i],b=cr[j];if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)olap++}
 window.__sb={page:cur,insp,wide:WIDE,big:BIG,overlaps:olap,z:r1(Z),marks:$("stov").querySelectorAll(".band,.mark,.chip").length,nests:$("stov").querySelectorAll(".nest").length,rows:rows.length,cutLabels:cut,bad:[...BAD]}}
/* ---- the variants of a part and their tokens, read from the part itself ----
   Every combination of the options of the page (pg.props) is drawn off screen, and the part's own tokens are read from what is drawn: colors from data-t, the same way the panel reads them,
   and spacing and size tokens from the styles (numTok). Only the part's own tokens count, not those of smaller parts inside it.
   A VARIANT IS A DIFFERENT KIND OF THE SAME PART, NEVER A STATE. It is the first option of the page (not "state") that changes the color tokens. A part where no option does so has one look.
   An option that only picks an item (which tab is active) or changes the sample content (with a button, two pictures) is marked sample:1 in the page: it stays a picker,
   and never makes blocks or rows. An option with when:[...] belongs to those variants only: the other blocks do not show its picker.
   For every variant: the states it has (a state is left out when the part draws nothing else for it than for the first state), one full row of color tokens per state,
   one more row for another option that changes a token ("Look stacked"), and the other tokens the variant uses in any of its states and sizes.
   miss: the part's own color tokens that no option of the page shows (used only in the CSS, or by a state the page has no option for). */
/* a combination that does not exist (only:{...} on an option, see the top of this file): the comment pill with the on state */
const noCombo=(pg,c)=>(pg.props||[]).some(p=>{const o=p.only&&p.only[c[p.k]];return !!o&&Object.keys(o).some(k=>c[k]!=null&&!o[k].includes(c[k]))});
/* after a pick: if the options make a combination that does not exist, an option that was not picked moves to its first value that fits */
function fitSel(pg,keep=[]){if(!noCombo(pg,sel))return;for(const p of pg.props){if(keep.includes(p.k))continue;const o=p.opts.find(v=>!noCombo(pg,{...sel,[p.k]:v}));if(o){sel[p.k]=o;return}}}
const TOKROLES=["Fill","Border","Line","Focus ring","Text","Icon","Glow"]; /* Glow: the color of a soft glow around a fill (the active tab of the Nav bar) */
function variantsOf(pg){const props=pg.props||[],pre=Object.keys(COMPINFO).find(k=>COMPINFO[k][0]==pg.title),own=k=>!!pre&&k.startsWith(pre+".");
 let combos=[{}];props.forEach(p=>{combos=combos.flatMap(c=>p.opts.map(o=>({...c,[p.k]:o})))});combos=combos.filter(c=>!noCombo(pg,c)).slice(0,800);
 const html=c=>{try{return pg.render(c)}catch(e){return ""}};
 const read=c=>{const d=document.createElement("div");d.className="ui";d.innerHTML=html(c);
  let roots=[...d.querySelectorAll("[data-c]")].filter(r=>r.dataset.c==pg.title);if(!roots.length)roots=[d.querySelector("[data-c]")].filter(Boolean);const got={},num=[],uses=[];
  roots.forEach(root=>innerParts(root).forEach(e=>{if(!uses.includes(e.dataset.c))uses.push(e.dataset.c)}));
  roots.forEach(root=>{const f=inFocus(root);[root,...root.querySelectorAll("*")].filter(x=>x.closest("[data-c]")==root&&f(x)).forEach(el=>{(el.dataset&&el.dataset.t||"").split("|").filter(Boolean).forEach(l=>{const [role,rest]=l.split(": ");if(/^Image/.test(l)||!rest)return;const g=got[role]=got[role]||[];if(!g.includes(rest))g.push(rest)});
   numTok(el).forEach(r=>{if((CSP[r[1]]||SIZES[r[1]])&&own(r[1])&&!num.includes(r[1]))num.push(r[1])});
   ((el.getAttribute("style")||"").match(/var\(--(?:gradient|shadow)-[\w-]+\)/g)||[]).forEach(v=>{const n=dotn(v.slice(6,-1));if(!num.includes(n))num.push(n)})})});
  /* inn: the tokens drawn by the inner parts (a Nav item in the Nav bar). A token of this part's name that only an inner part draws is not "missing" here: it is on that part's page. */
  const inn=roots.flatMap(root=>innerParts(root).flatMap(e=>[e,...e.querySelectorAll("[data-t]")].flatMap(x=>(x.dataset.t||"").split("|").map(l=>(l.split(": ")[1]||"").replace(/ at \d+%$/,"")))));
  return {got,num,uses,inn,sig:[...new Set(Object.values(got).flat())].sort().join(" ")}};
 const data=combos.map(c=>[c,read(c)]);
 const rel=props.filter(p=>{const m=new Map();return data.some(([c,r])=>{const k=props.filter(q=>q!=p).map(q=>c[q.k]).join("|");if(!m.has(k)){m.set(k,r.sig);return false}return m.get(k)!=r.sig})});
 const stP=props.find(p=>p.k=="state")||null,vaP=rel.find(p=>p!=stP&&!p.sample)||null,others=rel.filter(p=>p!=stP&&p!=vaP&&!p.sample),first=Object.fromEntries(props.map(p=>[p.k,p.opts[0]])),st0=stP?{[stP.k]:stP.opts[0]}:{};
 /* the tokens of one row: every place where a combination with these options puts a token (the options that change nothing are all taken together) */
 const rowOf=fix=>{const got={};data.forEach(([c,r])=>{if(Object.keys(fix).every(k=>c[k]==fix[k]))for(const role in r.got)r.got[role].forEach(x=>{const a=got[role]=got[role]||[];if(!a.includes(x))a.push(x)})});return {got,sig:[...new Set(Object.values(got).flat())].sort().join(" ")}};
 const list=(vaP?vaP.opts:[null]).map(v=>{const base={...Object.fromEntries(others.map(p=>[p.k,p.opts[0]])),...(vaP?{[vaP.k]:v}:{})},x={v:vaP?v:pg.title,states:null,rows:[],gap:[],other:[],uses:[]},add=(name,pick)=>x.rows.push({name,pick,got:rowOf(pick).got});
  if(stP){const h0=html({...first,...base,...st0});x.states=[];stP.opts.forEach((s,i)=>{const pick={...base,[stP.k]:s};let c={...first,...pick},h=h0;
   /* a combination that does not exist: the state is read on the first one that does (and this variant has no such state when none does) */
   if(noCombo(pg,c)){const d=data.find(([d])=>Object.keys(pick).every(k=>d[k]==pick[k]));if(!d)return;c=d[0];h=html({...c,...st0})}
   if(i==0||html(c)!=h){x.states.push(s);add(cap(s),pick)}else x.gap.push(s)})}
  else add(cap(x.v),base);
  others.forEach(p=>p.opts.slice(1).forEach(o=>{const pick={...base,[p.k]:o,...st0};if(rowOf(pick).sig!=rowOf({...base,...st0}).sig)add(p.label+" "+o,pick)}));
  data.forEach(([c,r])=>{if(!vaP||c[vaP.k]==v){r.num.forEach(n=>{if(!x.other.includes(n))x.other.push(n)});r.uses.forEach(n=>{if(!x.uses.includes(n))x.uses.push(n)})}});return x});
 /* safety net: a token that only shows in a combination no row has drawn gets one more row in its variant */
 {const have=new Set(list.flatMap(x=>x.rows.flatMap(r=>Object.values(r.got).flat())));
  data.forEach(([c,r])=>{const t=Object.values(r.got).flat();if(t.some(k=>!have.has(k))){t.forEach(k=>have.add(k));const x=list[vaP?vaP.opts.indexOf(c[vaP.k]):0];x.rows.push({name:rel.filter(p=>p!=vaP).map(p=>c[p.k]).join(" · "),pick:Object.fromEntries(rel.map(p=>[p.k,c[p.k]])),got:r.got})}})}
 const shown=new Set(list.flatMap(x=>x.rows.flatMap(r=>Object.values(r.got).flat().map(k=>k.replace(/ at \d+%$/,"")))));
 const uses=[...new Set(list.flatMap(x=>x.uses))],usesDiffer=list.some(x=>[...x.uses].sort().join("|")!=[...uses].sort().join("|"));
 /* the tokens the inner parts draw, here or in any option of their own page (a pressed Nav item shows only on the Nav item page) */
 const innTok=new Set(data.flatMap(([c,r])=>r.inn));uses.map(n=>Object.values(PAGES).find(q=>q.title==n&&q.render)).filter(Boolean).forEach(q=>{let cs=[{}];(q.props||[]).forEach(p=>{cs=cs.flatMap(c=>p.opts.map(o=>({...c,[p.k]:o})))});
  cs.slice(0,800).forEach(c=>{let h="";try{h=q.render(c)}catch(e){}for(const m of h.matchAll(/data-t="([^"]*)"/g))m[1].split("|").forEach(l=>innTok.add((l.split(": ")[1]||"").replace(/ at \d+%$/,"")))})});
 return {uses,usesDiffer,k:vaP?vaP.k:null,stLabel:stP?stP.label:"Look",list,use:TOKROLES.filter(r=>list.some(x=>x.rows.some(w=>w.got[r]))),miss:Object.keys(COMP).filter(k=>own(k)&&!shown.has(k)&&!innTok.has(k))}}
/* the token tables of one variant: its color tokens, one full row per state, and under them its other tokens */
function tokTables(V,x){const cell=k=>{const tok=k.replace(/ at \d+%$/,""),op=(/ at (\d+)%$/.exec(k)||[])[1];
 /* one swatch (it follows the Light / Dark switch) and the role (Semantic) token it points to. The role token holds the light and dark values, so they are not repeated here.
    With one theme (THEMES in core.js) the whole chain is shown, down to the raw value (chain). */
 const sw=op?`color-mix(in srgb,var(${vn(tok)}) ${op}%,transparent)`:`var(${vn(tok)})`,to=ONE_THEME?chain(tok,THI[0]):GRAD[tok]?gradTxt(tok):COMP[tok]?compTxt(tok):"";
 return `<div class="at"><i class="sw themed ${mode()?"dark":"light"}" style="background:${sw}"></i><code>${tok}</code>${op?` at ${op}%`:""}${to?`<small>${ONE_THEME?"":"→ "}${to}</small>`:""}</div>`};
 const px=r=>(UPX[r]||r).replace("px"," px"),other=x.other.map(n=>CSP[n]?["Spacing",n,CSP[n],px(CSP[n])]:SIZES[n]?["Size",n,SIZES[n],px(SIZES[n])]:GRAD[n]?["Gradient",n,gradTxt(n),`<i class="sw" style="background:${gradHex(n,mode())}"></i>${GRAD[n].angle}°, from top to bottom`]:SHADOWS[n]?["Shadow",n,"a fixed value",SHADOWS[n].split(/,(?![^(]*\))/).length+" layers"]:null).filter(Boolean);
 return `<div class="vtok">${V.use.length?`<div class="ttw"><table class="tt all"><thead><tr><th>${V.stLabel}</th>${V.use.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${x.rows.map(r=>`<tr data-pick="${encodeURIComponent(JSON.stringify(r.pick))}"><td class="w"><b>${esc(r.name)}</b></td>${V.use.map(c=>`<td>${r.got[c]?r.got[c].map(cell).join(""):`<span class="no">–</span>`}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:`<p class="sub">No color tokens of its own.</p>`}
 ${x.gap.length?`<p class="sub vgap">No ${esc(x.gap.join(" or "))} look yet.</p>`:""}
 ${other.length?`<div class="ttw"><table class="tt other"><thead><tr><th>Other tokens</th><th>Token</th><th>Points to</th><th>Value</th></tr></thead><tbody>${other.map(r=>`<tr><td>${r[0]}</td><td><code>${r[1]}</code></td><td><code>${r[2]}</code></td><td>${r[3]}</td></tr>`).join("")}</tbody></table></div>`:""}</div>`}

/* ---- events ---- */
/* a row of a token table: the State picker of the stage block above it takes that state (only that block) */
$("main").addEventListener("click",e=>{const tr=e.target.closest(".vtok tr[data-pick]");if(!tr)return;const pick=JSON.parse(decodeURIComponent(tr.dataset.pick)),blk=tr.closest(".vblock"),f=blk&&blk.querySelector("iframe");
 if(f)f.contentWindow.postMessage({sbPick:pick},"*");else{dropPlay();Object.assign(sel,pick);fitSel(PAGES[cur],Object.keys(pick));drawProps();drawStage()}});
if(EMBED)addEventListener("message",e=>{const d=e.data;if(d&&d.sbPick&&e.source==parent){dropPlay();for(const k in d.sbPick)if(k in sel)sel[k]=d.sbPick[k];fitSel(PAGES[cur],Object.keys(d.sbPick));drawProps();drawStage()}});
/* a frame of a variant says how high its block is: the frame takes that height */
addEventListener("message",e=>{const d=e.data;if(d&&d.sbGo&&PAGES[d.sbGo]&&[...document.querySelectorAll("iframe.vfr")].some(f=>f.contentWindow==e.source)){go(d.sbGo);try{history.replaceState(null,"","#"+d.sbGo)}catch(x){}return}if(!d||d.sbFrame==null)return;const f=document.querySelector("#v-"+d.sbFrame+" iframe");if(f&&e.source==f.contentWindow)f.style.height=d.h+"px"});
const setMode=m=>{const r=document.documentElement;r.dataset.mode=m;r.dataset.theme=m;document.querySelectorAll("#mode button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m==m))};
const go=id=>{if(!PAGES[id])return;cur=id;sel={};drawNav();drawPage();scrollTo(0,0)};
/* Light / Dark changes colors only (designer, 2026-12-09): variant frames are not reloaded; each frame gets the new mode and redraws itself with its own picks (properties, tab). */
$("mode").addEventListener("click",e=>{const b=e.target.closest("button[data-m]");if(!b)return;setMode(b.dataset.m);
 const frs=[...document.querySelectorAll("iframe.vfr")];
 if(!frs.length){drawPage();return}
 const y=scrollY;$("main").querySelectorAll(".themed").forEach(x=>{x.classList.remove("light","dark");x.classList.add(b.dataset.m)});
 frs.forEach(f=>{try{f.contentWindow.postMessage({sbMode:b.dataset.m},"*")}catch(x){}});scrollTo(0,y)});
addEventListener("message",e=>{if(EMBED&&e.data&&e.data.sbMode&&e.source==parent){setMode(e.data.sbMode);drawPage()}});
$("nav").addEventListener("click",e=>{const b=e.target.closest("button[data-go]");if(b){go(b.dataset.go);try{history.replaceState(null,"","#"+b.dataset.go)}catch(x){}}});
$("toc").addEventListener("click",e=>{const b=e.target.closest("button[data-to]");if(b){const t=$(b.dataset.to);if(t)t.scrollIntoView({behavior:"smooth",block:"start"})}});
$("main").addEventListener("click",e=>{const gb=e.target.closest("[data-go]");if(gb){if(EMBED){parent.postMessage({sbGo:gb.dataset.go},"*");return}go(gb.dataset.go);try{history.replaceState(null,"","#"+gb.dataset.go)}catch(x){}return}const mt=e.target.closest("#mtabs button");if(mt){insp=mt.dataset.k;document.querySelectorAll("#mtabs button").forEach(b=>b.setAttribute("aria-pressed",b==mt));drawStage();return}
 const db=e.target.closest("#props .ddb");if(db){const m=db.nextElementSibling,open=m.hidden;closeMenus();m.hidden=!open;db.setAttribute("aria-expanded",String(open));if(open){const c=m.querySelector('[aria-selected="true"]');if(c)c.focus()}return}
 const zb=e.target.closest("#stbar button[data-zs]");if(zb){const i=Math.max(0,Math.min(ZOOMS.length-1,ZOOMS.indexOf(ZOOM)+ +zb.dataset.zs));ZOOM=ZOOMS[i];drawProps();drawStage();return}
 const gd=e.target.closest("#stbar button[data-gt]");if(gd){GUIDE=!GUIDE;drawProps();$("stage").classList.toggle("noguide",!GUIDE);return}
 const pb=e.target.closest("#props button[data-v]");if(pb){dropPlay();sel[pb.dataset.p]=pb.dataset.v;fitSel(PAGES[cur],[pb.dataset.p]);drawProps();drawStage()}});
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
/* only a change of width draws the stage again: a variant frame that only grows taller (a mode was turned on) keeps its Inspect piece */
let rsz,RW=innerWidth;addEventListener("resize",()=>{if(innerWidth==RW)return;RW=innerWidth;clearTimeout(rsz);rsz=setTimeout(drawStage,120)});
addEventListener("hashchange",()=>{const id=location.hash.slice(1).split("-")[0];if(PAGES[id]&&id!=cur)go(id)});
/* start: dark, like the reference. A plain #name opens that page. Extra words (a mode, light, an option) are for pictures and tests. */
/* THEMES (core.js, from project.json "themes"): with one theme the page always starts in it, the Light / Dark switch is hidden, and every color table has one value column.
   With both (the default) the page starts dark; "light" in the address starts it light. A variant frame takes the theme of the page around it. */
if(ONE_THEME)$("mode").hidden=true;
/* SET-UP NOT DONE: project.json without "setupDone": true means the tokens are still the template's placeholders. A slim note sits at the top. */
if(PROJ_READ&&PROJ.setupDone!==true&&!EMBED)document.body.insertAdjacentHTML("afterbegin",'<div class="sb-setup" role="note">Placeholder tokens · set-up not done yet</div>');
/* every menu item has a page, and every kit part has a menu item. This runs here, after every page file (it was in docs.js, before structure.js had made its page: "Token structure" was reported by mistake). */
NAVS.forEach(([h,items])=>items.forEach(([n,id])=>{if(!id||!PAGES[id])BAD.add("menu item without a page: "+n);else if(PAGES[id].title!=n)BAD.add("menu name is not the page title: "+n)}));
KIT.forEach(k=>{if(!NAVS.some(g=>g[1].some(it=>it[0]==k[0])))BAD.add("kit part without a page: "+k[0])});
{const HW=location.hash.slice(1).split("-");setMode(ONE_THEME?THEMES[0]:EMBED&&EMBED.m?((()=>{try{return parent.document.documentElement.dataset.mode}catch(x){}})()||EMBED.m):HW.includes("light")?"light":"dark");if(PAGES[HW[0]])cur=HW[0];const mo=MODES.find(x=>HW.includes(x[0]));if(mo)insp=mo[0];
 if(HW.includes("noguide"))GUIDE=false;{const zz=HW.find(x=>/^z[124]$/.test(x));if(zz)ZOOM=+zz.slice(1)}
 /* inside a frame: the page is the one variant. Its option is fixed and leaves the pickers, and State lists only the states this variant has. */
 if(EMBED&&PAGES[EMBED.page]){cur=EMBED.page;const pg=PAGES[cur];PAGES[cur]={...pg,full:pg,props:pg.props.filter(p=>p.k!=EMBED.k&&(!p.when||p.when.includes(EMBED.v))).map(p=>p.k=="state"&&EMBED.states?{...p,opts:EMBED.states}:p),render:p=>pg.render({[EMBED.k]:EMBED.v,...p})};   /* the variant is fixed; only a play (modes.js) may change it, inside its own block */
  document.documentElement.classList.add("sb-embed");new ResizeObserver(()=>parent.postMessage({sbFrame:EMBED.i,h:Math.ceil($("main").getBoundingClientRect().bottom)+2},"*")).observe($("main"))}
 (PAGES[cur].props||[]).forEach(p=>{const o=p.opts.find(x=>HW.includes(x.replace(/ /g,"_")));if(o)sel[p.k]=o});drawNav();drawPage();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(drawStage);
 {const hk=HW.find(x=>/^hk\d+$/.test(x));if(hk)setTimeout(()=>{const r=document.querySelectorAll("#legend [data-ks]")[+hk.slice(2)-1];if(r)focusKeys(r.dataset.ks.split(" "))},300)}
 if(HW.includes("menu1"))setTimeout(()=>{const b=document.querySelector("#props .ddb");if(b)b.click()},350);
 if(HW.includes("pickoutline"))setTimeout(()=>{document.querySelector("#props .ddb").click();const o=document.querySelector('#props [data-v="outline"]');if(o)o.click()},350);
 if(HW.includes("check"))setTimeout(()=>{const pre=document.createElement("pre");pre.id="chk";pre.hidden=true;pre.textContent=JSON.stringify(window.__sb);document.body.appendChild(pre)},400)}
/* Shortcut D: switch Light / Dark (not while typing). Cmd + N cannot be used: the browser takes it first. A variant frame passes the key to the page. */
document.addEventListener("keydown",e=>{if(e.key.toLowerCase()!="d"||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)||ONE_THEME)return;e.preventDefault();
 if(EMBED){parent.postMessage({sbToggleMode:1},"*");return}
 const nb=document.querySelector(`#mode button[data-m="${document.documentElement.dataset.mode=="dark"?"light":"dark"}"]`);if(nb)nb.click()});
addEventListener("message",e=>{if(!EMBED&&e.data&&e.data.sbToggleMode){const nb=document.querySelector(`#mode button[data-m="${document.documentElement.dataset.mode=="dark"?"light":"dark"}"]`);if(nb)nb.click()}});
document.querySelectorAll("#mode button").forEach(b=>b.title=b.textContent.trim()+" (press D to switch)");
