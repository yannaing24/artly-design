/* ===== Click anything on a screen (text, icon, picture, box, part): a panel shows its tokens and opens the storybook.
   Click the caption of a screen (its ID and name) or the edge of the phone: the panel shows the screen's notes, what it is made of, and its draft parts.
   When the canvas is zoomed out (under 40%), a click anywhere on a screen shows its notes: the parts are too small to pick. Also the page list toggle. =====
   Everything is read from the element itself: data-c is a part's name, data-t its colors, numTok() (storybook core) the rest. */
const insp=$("insp"),pick=document.createElement("div");pick.className="pick";pick.hidden=true;world.append(pick);
let part=null;
const FARZ=.4;
const closePart=()=>{part=null;clearHover();insp.hidden=true;pick.hidden=true;world.querySelectorAll(".frame.sel").forEach(x=>x.classList.remove("sel"))};
const hasText=el=>[...el.childNodes].some(n=>n.nodeType==3&&n.textContent.trim());
const colorsOf=x=>(x.dataset.t||"").split("|").map(s=>/^(\w+): ([\w.]+)( at (\d+)%)?$/.exec(s)).filter(Boolean).map(m=>({lab:m[1],tok:m[2],pct:m[4],col:getComputedStyle(x).getPropertyValue(vn(m[2])).trim()}));
const uniq=a=>[...new Map(a.map(t=>[t.lab+t.tok+t.pct,t])).values()];
/* a part's own colors: not those of a smaller part inside it */
const partColors=el=>uniq([el,...el.querySelectorAll("[data-t]")].filter(x=>x.closest("[data-c]")==el).flatMap(colorsOf));
/* one element's colors. A text with no color of its own takes the one of the box around it */
const elColors=el=>{const c=colorsOf(el);if(hasText(el)&&!c.some(t=>t.lab=="Text"))for(let a=el.parentElement;a&&a.closest(".ph");a=a.parentElement){const f=colorsOf(a).find(t=>t.lab=="Text");if(f){c.push(f);break}}return uniq(c)};
/* what was clicked: an icon is one thing, and a box that only does layout passes the click to the box around it */
const target=hit=>{let el=hit&&hit.closest(".ph .sc, .ph .sc *");if(!el)return null;const svg=el.closest("svg");if(svg)el=svg;
 while(!el.matches(".sc")&&!(el.dataset.c||el.dataset.t||hasText(el)||el.matches("svg,img")||numTok(el).length))el=el.parentElement;return el};
const kindOf=el=>el.matches(".sc")?"Screen":el.matches("svg.ic")?"Icon":el.matches("svg,img")||/^Image/.test(el.dataset.t||"")?"Picture":hasText(el)?"Text":"Box";
const escT=s=>s.replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
/* a token name is a button with data-copy: a click copies it (engine/copy.js). EVERY token name shown in this panel goes through tok(), so each one can be copied. */
const tok=(n,x="")=>`<button type="button" class="ins-tok" data-copy="${n}" title="Copy ${n}">${n}${x}</button>`;
const rowsC=a=>a.map(t=>`<div class="itk"><i style="background:${t.pct?`color-mix(in srgb,${t.col} ${t.pct}%,transparent)`:t.col}"></i><span>${tok(t.tok,t.pct?` at ${t.pct}%`:"")}<small>${t.lab}</small></span></div>`).join("");
const rowsN=a=>a.map(([l,d,v])=>`<div class="ins-row"><span>${l}</span><div>${tok(d)}<small>${escT(String(v))}</small></div></div>`).join("");
/* typography: the text style is the thing to use, so its name is the main line. Font and size are only extra info. */
const isType=r=>r[0]=="Text style"||r[0]=="Font";
const stylesOf=els=>{const m=new Map();els.forEach(e=>{const n=numTok(e),s=n.find(r=>r[0]=="Text style"),f=n.find(r=>r[0]=="Font");if(s&&!m.has(s[1]))m.set(s[1],`<div class="ins-type">${tok(s[1])}<small>${f?escT(f[2].split("→ ").pop())+" · ":""}${s[2]}</small></div>`)});return [...m.values()].join("")};
const sec=(t,h)=>h?`<h3>${t}</h3>${h}`:"";
/* the frame of an element. A text with no box of its own is as wide as its words, not as the line it sits on */
const rectOf=el=>{const r=el.getBoundingClientRect();let L=r.left,R=r.right;
 if(!el.dataset.c&&kindOf(el)=="Text"&&!colorsOf(el).some(t=>t.lab!="Text")){const g=document.createRange();g.selectNodeContents(el);const q=g.getBoundingClientRect();L=q.left;R=q.right}
 const w=world.getBoundingClientRect();return {l:(L-w.left)/Z,t:(r.top-w.top)/Z,r:(R-w.left)/Z,b:(r.bottom-w.top)/Z}};
const place=(d,q)=>{d.hidden=false;Object.assign(d.style,{left:q.l+"px",top:q.t+"px",width:q.r-q.l+"px",height:q.b-q.t+"px"})};
const px=n=>Math.round(n*10)/10;
const openBtn=id=>id?`<a class="ins-open" href="${LINKS.storybook}#${id}" target="_blank" rel="noopener">Open in storybook ↗</a>`:"";
const showPart=el=>{world.querySelectorAll(".frame.sel").forEach(x=>x.classList.remove("sel"));part=el;clearHover();const frEl=el.closest(".frame"),fid=frEl.dataset.of||frEl.id.slice(2),isPart=!!el.dataset.c,own=el.closest(".ph [data-c]"),id=own&&SBID[own.dataset.c],kind=kindOf(el),txt=kind=="Text"&&!isPart?el.innerText.trim().replace(/\s+/g," "):"",q=rectOf(el),jump=[];
 const inPart=isPart?[el,...el.querySelectorAll("*")].filter(x=>x.closest("[data-c]")==el&&hasText(x)&&!x.closest("svg")):[];
 const type=sec("Text style",isPart?stylesOf(inPart):txt?stylesOf([el]):"");
 const layout=sec("Layout",`<div class="ins-row"><span>Size</span><div>${px(q.r-q.l)} × ${px(q.b-q.t)} px</div></div>`+rowsN(numTok(el).filter(r=>!isType(r))));
 const cols=sec("Colors",rowsC(isPart?partColors(el):elColors(el))||`<p>${kind=="Picture"?"A picture. It has no color token.":"No colors of its own."}</p>`);
 let h=`<header><h2>${isPart?el.dataset.c+(id?relBadge(REL.story[id]):""):kind}</h2><button type="button" class="ins-x" id="insp-x" aria-label="Close">×</button></header>${txt?`<p class="ins-q">“${escT(txt.length>60?txt.slice(0,60)+"…":txt)}”</p>`:""}`;
 if(isPart)h+=openBtn(id)||`<p>This part has no storybook page.</p>`;
 h+=txt?type+layout+cols:layout+type+cols;
 if(isPart){for(let p=el.parentElement.closest(".ph [data-c]");p;p=p.parentElement.closest(".ph [data-c]"))jump.push(["↑ ",p]);
  new Map([...el.querySelectorAll("[data-c]")].map(k=>[k.dataset.c,k])).forEach(k=>jump.push(["",k]));
  h+=sec("Nearby components",jump.length?`<div class="ins-near">${jump.map(([w,p],i)=>`<button type="button" data-j="${i}">${w}${p.dataset.c}</button>`).join("")}</div>`:"")}
 else if(own)h+=sec("Component",`<button type="button" class="ins-own" id="insp-own">${own.dataset.c}</button>`+openBtn(id));
 else h+=sec("Component","<p>None. It belongs to this screen.</p>"+openBtn(SBID[txt?"Typography":"Colors"]));
 {const ui=el.closest(".ph [data-ui]");if(ui)h+=sec("UI level (not a component)",`<p>${ui.dataset.ui}: the screen draws it from real parts.</p>`)}
 h+=sec("Screen",`<button type="button" class="ins-own" id="insp-scr">${fid} · notes</button>`);
 insp.innerHTML=h;insp.hidden=false;insp.scrollTop=0;$("insp-x").addEventListener("click",closePart);$("insp-scr").addEventListener("click",()=>showScreen(fid,frEl.dataset.of?frEl:null));
 if($("insp-own"))$("insp-own").addEventListener("click",()=>showPart(own));
 insp.querySelectorAll("[data-j]").forEach(b=>b.addEventListener("click",()=>showPart(jump[b.dataset.j][1])));
 place(pick,q);pick.innerHTML=`<b>${px(q.r-q.l)} × ${px(q.b-q.t)}</b>`;
 /* the panel takes room from the canvas: keep the element in sight */
 const r=el.getBoundingClientRect(),s=stage.getBoundingClientRect(),dx=Math.max(0,r.right+24-s.right),dy=Math.max(0,r.bottom+36-s.bottom);if(dx||dy){X-=dx;Y-=dy;apply()}};
/* ---- the notes of one screen. The canvas shows only the caption: the notes, the "made of" list and the draft parts are here. ---- */
/* at: the copy that was clicked, when the screen is shown again at the start of another line. The notes are those of the real screen; the panel then offers the jump to it. */
/* on a feature page a screen of another feature may be there only as a copy ("shown again"): then the copy stands for it */
const showScreen=(id,at=null)=>{const f=FRAMES.find(x=>x.id==id),fr=$("f-"+id)||at;if(!f||!fr)return;closePart();(at||fr).classList.add("sel");
 const [name,kind]=S[f.s],box=SHEET.find(p=>p.id==f.page),names=a=>[...new Set([...fr.querySelectorAll(".ph ["+a+"]")].map(e=>e.getAttribute(a)))];
 const line=(box.lines||[]).find(l=>l.steps.concat(...(l.branches||[]).map(b=>b.steps)).some(x=>stepOf(x)[0]==id)),edge=(box.lines||[]).find(l=>(l.edges||[]).includes(id)),grp=(box.groups||[]).find(g=>g.screens.includes(id));
 const made=names("data-c"),drafts=names("data-draft"),uis=names("data-ui"),kinds=names("data-kind"),looks=names("data-look"),rel=REL.screens[id];
 let h=`<header><h2>${id}${relBadge(rel)}</h2><button type="button" class="ins-x" id="insp-x" aria-label="Close">×</button></header><p class="ins-q">${name} · ${f.status}</p>`;
 if(at)h+=`<p>Shown again here, as the start of this line. The screen itself sits in another place.</p><button type="button" class="ins-own" id="insp-go">Go to ${id}</button>`;
 if(rel)h+=sec("This release",`<p>${REL.sample?"Sample badge · ":""}${rel[1]||""}${LINKS.storybook?` <a class="chg" href="${LINKS.storybook}#changes" target="_blank" rel="noopener">All changes ↗</a>`:""}</p>`);
 h+=sec("Developer notes · draft",`<ul class="ins-notes">${f.notes.map(n=>`<li>${n}</li>`).join("")}</ul>`);
 h+=sec("Where",`<p>${box.title} · ${line?"flow “"+line.title+"”"+(line.from?", from "+line.from:""):edge?"edge case of “"+edge.title+"”":grp?(grp.ideas?"Ideas “"+grp.title+"”, not decided":grp.brainstorm?"brainstorm “"+grp.title+"”, not decided":"group “"+grp.title+"”"):""}</p>`);
 h+=sec("Page",`<p>${kind.split(" · ")[0]}</p>`+(page0(f.s)?tok(page0(f.s)):""));
 h+=sec("Made of",made.length?`<div class="ins-near">${made.map((n,i)=>`<button type="button" data-m="${i}" title="Show ${n} on this screen">${n}${SBID[n]?relBadge(REL.story[SBID[n]]):""}</button>`).join("")}</div>`:"<p>No storybook parts.</p>");
 /* UI level: pieces the designer decided NOT to make components (data-ui). The screen draws them from real parts. They are not drafts, and the "new components" boxes do not list them. */
 h+=sec("UI level (not components)",uis.length?`<div class="ins-near">${uis.map(n=>`<span>${n}</span>`).join("")}</div>${LINKS.storybook?`<p><a class="chg" href="${LINKS.storybook}#uilevel" target="_blank" rel="noopener">Why they are not components ↗</a></p>`:""}`:"");
 /* a brainstorm screen (brainstorm:1 on its group, Artly): an idea to compare. Its drafts and looks are not listed: they do not go to the boxes of new components.
    An Ideas screen (ideas:true) lists its rough pieces, as pieces that live only on that idea. Both are in IDEAS (collect.js). */
 const brain=!!(grp&&grp.brainstorm);if(brain)h+=sec("Brainstorm",`<p>An idea to compare, not decided. Its draft pieces are not listed as new components.</p>`);
 if(!brain)h+=sec(IDEAS.has(id)?"Rough pieces · only on this idea":"Draft parts · not components yet",drafts.length?`<div class="ins-near">${drafts.map(n=>`<span>${n}</span>`).join("")}</div>`:"");
 if(!brain)h+=sec("New kinds needed",kinds.length?`<ul class="ins-notes">${kinds.map(n=>`<li>${n}</li>`).join("")}</ul>`:"");
 if(!brain)h+=sec("New looks needed",looks.length?`<ul class="ins-notes">${looks.map(n=>`<li>${n}</li>`).join("")}</ul>`:"");
 insp.innerHTML=h;insp.hidden=false;insp.scrollTop=0;$("insp-x").addEventListener("click",closePart);
 insp.querySelectorAll("[data-m]").forEach(b=>b.addEventListener("click",()=>showPart((at||fr).querySelector(`.ph [data-c="${made[b.dataset.m]}"]`))));
 if($("insp-go"))$("insp-go").addEventListener("click",()=>goFound(id));   /* goFound (sheet.js) opens the page where the screen lives, when another feature page is open */
 /* the panel takes room from the canvas: keep the screen in sight */
 const r=(at||fr).getBoundingClientRect(),s=stage.getBoundingClientRect(),dx=Math.max(0,r.right+24-s.right);if(dx){X-=dx;apply()}};
/* a click on a token name copies it: engine/copy.js does it for every [data-copy] (tok() above gives each token name one), and shows "Copied" */

/* ---- hover: a thin frame. With something selected: the distance to what is under the pointer ---- */
const hov=document.createElement("div"),dist=document.createElement("div");hov.className="hov";dist.className="dist";hov.hidden=true;world.append(hov,dist);
let over=null;
function clearHover(){over=null;hov.hidden=true;dist.innerHTML=""}
const inside=(a,b)=>a.l>=b.l-.5&&a.r<=b.r+.5&&a.t>=b.t-.5&&a.b<=b.b+.5;
const hLine=(x1,x2,y)=>x2-x1<.5?"":`<i class="dh" style="left:${x1}px;top:${y}px;width:${x2-x1}px"><b>${px(x2-x1)}</b></i>`;
const vLine=(y1,y2,x)=>y2-y1<.5?"":`<i class="dv" style="left:${x}px;top:${y1}px;height:${y2-y1}px"><b>${px(y2-y1)}</b></i>`;
const measure=(a,b)=>{const i=inside(a,b)?a:inside(b,a)?b:null,cx=(a.l+a.r)/2,cy=(a.t+a.b)/2;
 if(i){const o=i==a?b:a,x=(i.l+i.r)/2,y=(i.t+i.b)/2;return hLine(o.l,i.l,y)+hLine(i.r,o.r,y)+vLine(o.t,i.t,x)+vLine(i.b,o.b,x)}
 return (b.l>=a.r?hLine(a.r,b.l,cy):b.r<=a.l?hLine(b.r,a.l,cy):"")+(b.t>=a.b?vLine(a.b,b.t,cx):b.b<=a.t?vLine(b.b,a.t,cx):"")};
const hover=el=>{if(el==over)return;clearHover();over=el;if(!el||el==part)return;const q=rectOf(el);place(hov,q);
 if(part&&part.closest(".ph")==el.closest(".ph"))dist.innerHTML=measure(rectOf(part),q)};
stage.addEventListener("pointermove",e=>{if(e.pointerType!="mouse")return;if(pts.size){if(over)clearHover();return}hover(Z>=FARZ?target(e.target):null)});
stage.addEventListener("pointerleave",clearHover);

/* a press that did not move is a click; a press that moved is a drag */
let down=null;
stage.addEventListener("pointerdown",e=>{down=e.isPrimary&&e.button==0&&!e.target.closest("button,a")?[e.clientX,e.clientY]:null});
stage.addEventListener("pointerup",e=>{if(!down||!e.isPrimary)return;const moved=Math.hypot(e.clientX-down[0],e.clientY-down[1])>5;down=null;if(moved)return;
 /* inside a screen: the part under the pointer. On the caption or the edge of the phone, or anywhere on a screen when zoomed far out: the notes of the screen. */
 const hit=document.elementFromPoint(e.clientX,e.clientY),el=target(hit),fr=hit&&hit.closest&&hit.closest(".frame");
 el&&Z>=FARZ?showPart(el):fr?showScreen(fr.dataset.of||fr.id.slice(2),fr.dataset.of?fr:null):closePart()});
document.addEventListener("keydown",e=>{if(e.key=="Escape")closePart()});
$("pages").addEventListener("click",e=>{if(e.target.closest("button[data-p]"))closePart()});
$("mode").addEventListener("click",()=>{if(part)showPart(part)});
window.addEventListener("hashchange",closePart);

/* ---- the page list opens and closes; the choice is remembered in this browser ---- */
const setSide=open=>{$("pages").hidden=!open;$("side").setAttribute("aria-expanded",String(open));$("side").title=(open?"Close":"Open")+" the page list"};
$("side").addEventListener("click",()=>{const open=$("pages").hidden;setSide(open);try{localStorage.setItem("sheet-side",open?"open":"closed")}catch(e){}});
let side=null;try{side=localStorage.getItem("sheet-side")}catch(e){}
setSide(side!="closed");if(side=="closed")refit();
