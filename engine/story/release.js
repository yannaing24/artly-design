/* ===== Versions, release marks, the Changes page and the links, added on top of the storybook engine (94-story.js is not changed).
   - a version menu sits beside the Light / Dark switch: number and date. DEMO: the versions are sample data and the page switches in place;
     an older version shows only the parts it had. In real use each version is a frozen copy of the page.
   - the menu shows a badge next to what is new, changed or fixed in the version you look at (32-release.js);
   - a page with a change lists "What changed" under its title; on a part page a click opens the tab where it happened;
   - the tab (Color, Spacing, Typography, Radius) that holds a change has a badge, and the token's row is marked, with its old value;
   - the Changes page lists only the changes, version by version; a click goes to the place;
   - a part page lists the screens that use it (USES, read from the screen sheet at build time);
   - the side menu starts with the two pages of the workbench: this storybook, and a link to the screen sheet. ===== */
let VIEW=VERSIONS[0][0];
const sheetHref=id=>LINKS.sheet+(id?"#"+id:"");
const AREA={color:"Color",spacing:"Spacing",type:"Typography",radius:"Radius"};
const vi=v=>VERSIONS.findIndex(x=>x[0]==v),ADDV={};for(const v in ADDED)ADDED[v].forEach(id=>ADDV[id]=v);
const inView=id=>!ADDV[id]||vi(ADDV[id])>=vi(VIEW),partsIn=v=>Object.keys(ADDV).filter(id=>vi(ADDV[id])>=vi(v)).length;
const vTag=(x,i)=>x[2]=="baseline"?"Baseline":i==0?"Latest":x[2]=="hand-off"?"Hand-off":"";
const chOf=id=>relOf(VIEW).filter(c=>c.page==id);
/* the change log of one page: every version in which it changed, newest first. Its version number is the newest released one in that list.
   A version that is not in VERSIONS yet is work in review: it shows only when you look at the newest version. */
const vCmp=(a,b)=>{const x=a.split(".").map(Number),y=b.split(".").map(Number);return y[0]-x[0]||y[1]-x[1]||y[2]-x[2]};
const logOf=id=>[...new Set(CHANGES.filter(c=>c.page==id).map(c=>c.v))].filter(v=>vi(v)<0?VIEW==VERSIONS[0][0]:vi(v)>=vi(VIEW)).sort(vCmp).map(v=>[v,CHANGES.filter(c=>c.page==id&&c.v==v)]);
const verOf=id=>{const l=logOf(id).filter(g=>vi(g[0])>=0);return l.length?l[0][0]:""};
const chBA=c=>c.before?`<span class="ba"><s>${c.before}</s> → <b>${c.after}</b></span>`:c.after?`<span class="ba">= <b>${c.after}</b></span>`:"";
/* one line of a log: the badge, then what happened, then a small row of facts (variant, area, token, before and after) */
window.rvOf=rvOf;  /* variant frames ask the page around them */
const chLine=c=>{const m=`${c.variant?`<span class="vr" title="The variant this change is about">${c.variant}</span>`:""}${c.area?`<span class="ar">${AREA[c.area]}</span>`:""}${c.token?`<code>${c.token}</code>`:""}${chBA(c)}`;
 return `${relBadge([c.kind,c.what])}<span class="cb"><span class="wh">${c.what||""}</span>${m?`<span class="cm">${m}</span>`:""}</span>`};
/* mark the row of a changed token. On a tokens page the token is the first cell; on a part page it can be any cell. */
const markRows=(root,list,first)=>root.querySelectorAll("tbody tr").forEach(tr=>{const codes=[...tr.querySelectorAll("code")].slice(0,first?1:99);
 list.forEach(c=>{const cd=c.token&&codes.find(x=>x.textContent==c.token);if(!cd||tr.classList.contains("relrow"))return;
  cd.insertAdjacentHTML("afterend"," "+relBadge([c.kind,c.what])+(c.before?`<span class="was">was ${c.before}</span>`:""));tr.classList.add("relrow","relrow-"+c.kind);const d=tr.closest("details");if(d)d.open=true})});

/* the Changes page: the routing layer. The version you look at comes first, then the versions before it. */
PAGES.changes={kind:"doc",level:"Release",title:"Changes",get desc(){return "Only what is new, changed or fixed, version by version. A click opens the place where it happened."+(REL.sample?" This is sample data: nothing here really changed.":"")},body:()=>{
 const ord=c=>c.screen?2:PAGES[c.page].kind=="doc"?0:1;
 const row=c=>c.screen?(LINKS.sheet?`<a href="${sheetHref(c.screen)}" target="_blank" rel="noopener"><b class="nm">${c.screen}</b>${chLine(c)}<span class="goto">Open on the sheet ↗</span></a>`:`<div class="rl"><b class="nm">${c.screen}</b>${chLine(c)}</div>`)
  :`<button type="button" data-rg="${c.page}"${c.area?` data-area="${c.area}"`:""} data-rv="${rvOf(c)}"${c.token?` data-rt="${c.token}"`:""}><b class="nm">${PAGES[c.page].title}</b>${chLine(c)}<span class="goto">Open →</span></button>`;
 /* work in review comes first: the notes of versions that are not released yet (only while you look at the newest version) */
 const rev=VIEW==VERSIONS[0][0]?[...new Set(CHANGES.filter(relInReview).map(c=>c.v))].sort(vCmp).map(v=>{const list=CHANGES.filter(c=>c.v==v).sort((a,b)=>ord(a)-ord(b));
  return `<h2 id="v${v.replace(/\./g,"")}">${v} <small class="vtag">In review</small></h2><p class="sub">${list.length} ${list.length==1?"change":"changes"} · not released yet</p><div class="relbox">${list.map(row).join("")}</div>`}).join(""):"";
 return rev+VERSIONS.slice(vi(VIEW)).map(x=>{const i=vi(x[0]),list=CHANGES.filter(c=>c.v==x[0]).sort((a,b)=>ord(a)-ord(b));
  return `<h2 id="v${x[0].replace(/\./g,"")}">${fmtDate(x[1])}${vTag(x,i)?` <small class="vtag">${vTag(x,i)}</small>`:""}</h2><p class="sub">${list.length} ${list.length==1?"change":"changes"}${x[0]==VIEW?" · the version you are looking at":""}${relBase(x[0])?" · approved: these show no badge":""}</p><div class="relbox">${list.map(row).join("")}</div>`}).join("")}};
NAVS.unshift(["Release",[["Changes","changes"]]]);
const NAVS_ALL=NAVS.map(([h,items])=>[h,items.slice()]);

const _drawNav=drawNav;
drawNav=function(){_drawNav();$("nav").querySelectorAll("button[data-go]").forEach(b=>b.insertAdjacentHTML("beforeend",b.dataset.go=="changes"?`<i class="rb rb-count">${relOf(VIEW).length}</i>`:relBadge(REL.story[b.dataset.go])));
 $("nav").insertAdjacentHTML("afterbegin",`<div class="ng"><h4>Workbench</h4>${LINKS.sheet?`<a class="navlink" href="${sheetHref()}" target="_blank" rel="noopener">Screen sheet<span>↗</span></a>`:""}</div>`)};
const _annotate=annotate;
annotate=function(){_annotate();const list=chOf(cur).filter(c=>c.area==insp);if(list.length&&$("ttable"))markRows($("ttable"),list,false)};
const _drawPage=drawPage;
drawPage=function(){if(!inView(cur)){cur="changes";drawNav()}
 _drawPage();const pg=PAGES[cur],list=chOf(cur),lede=$("main").querySelector(".lede");
 if(VIEW!=VERSIONS[0][0]){const x=VERSIONS[vi(VIEW)];$("main").insertAdjacentHTML("afterbegin",`<div class="oldbar"><span>You are looking at <b>${fmtDate(x[1])}</b>, an old version with ${partsIn(VIEW)} parts.</span><button type="button" data-v="${VERSIONS[0][0]}">Go to the newest</button></div>`)}
 if(cur=="changes"){$("main").querySelector(".crumb").textContent="Release";return}
 /* the badge of the page (New or Changed) also sits beside its title */
 {const h1=$("main").querySelector("h1");if(h1&&REL.story[cur])h1.insertAdjacentHTML("beforeend"," "+relBadge(REL.story[cur]))}
 /* the change log of the page: what is in review or released. The notes of a baseline version are history: a closed "History" under it, in quiet words, with no badge. */
 const all=logOf(cur),log=all.filter(g=>!relBase(g[0])),past=all.filter(g=>relBase(g[0])),ver=verOf(cur);
 if(past.length&&lede&&!EMBED){const n=past.reduce((a,g)=>a+g[1].length,0),q=c=>`<div class="rl"><i class="rbq">${c.kind}</i><span class="cb"><span class="wh">${c.what||""}</span>${c.token?`<span class="cm"><code>${c.token}</code>${chBA(c)}</span>`:""}</span></div>`;
  lede.insertAdjacentHTML("afterend",`<details class="relbox relpast" id="relpast"><summary>History · ${n} approved ${n==1?"change":"changes"} · ${fmtDate(VERSIONS[vi(past[0][0])][1])}</summary>${past.map(g=>g[1].map(q).join("")).join("")}</details>`)}
 if(log.length&&lede)lede.insertAdjacentHTML("afterend",`<div class="relbox" id="relbox"><h4>Change log${ver?" · version "+ver:""}</h4>${log.map(([v,l])=>`<h5>${v}${vi(v)<0?` <small>In review · not released yet</small>`:` <small>${fmtDate(VERSIONS[vi(v)][1])}</small>`}</h5>`+l.map(c=>pg.kind!="doc"?`<button type="button"${c.area?` data-ra="${c.area}"`:""} data-rv="${rvOf(c)}"${c.token?` data-rt="${c.token}"`:""}>${chLine(c)}<span class="goto">Show ↓</span></button>`:`<div class="rl">${chLine(c)}</div>`).join("")).join("")}</div>`);
 /* badges on the variant blocks (every part page): a new part marks each block; a change marks the block it names ("New kind: dot" -> Dot) */
 if(pg.kind!="doc")list.forEach(c=>{const rv=rvOf(c),bs=[...$("main").querySelectorAll(".vblock")],one=c.kind!="new"&&rv?bs.filter(b=>b.dataset.v==cap(rv)):[],hit=c.kind=="new"?bs:one.length?one:rv?bs:[];hit.forEach(b=>{const h=b.querySelector("h2");if(h&&!h.querySelector(".rb"))h.insertAdjacentHTML("beforeend"," "+relBadge([c.kind,c.what]))})});
 if(pg.kind=="doc"){markRows($("main"),list,true);return}

 if($("mtabs"))$("mtabs").querySelectorAll("button").forEach(b=>{const l=list.filter(c=>c.area==b.dataset.k);if(l.length)b.insertAdjacentHTML("beforeend",relBadge([l[0].kind,l[0].what]))});
 /* inside the frame of one variant there is only the stage block */
 if(EMBED)return;
 const ids=USES[pg.title]||[];
 $("main").insertAdjacentHTML("beforeend",`<h2 id="used">Used in screens</h2><p class="sub">${ids.length?"The screens that use this part. A click opens the screen sheet at that screen.":"No screen uses this part yet."}</p><div class="made">${ids.map(id=>LINKS.sheet?`<a href="${sheetHref(id)}" target="_blank" rel="noopener">${id}${relBadge(REL.screens[id])}</a>`:`<span>${id}</span>`).join("")}</div>`)};

/* the version menu: beside the Light / Dark switch */
$("mode").insertAdjacentHTML("beforebegin",`<div class="vdd" id="vdd"></div>`);
const drawVer=()=>{const x=VERSIONS[vi(VIEW)];$("vdd").innerHTML=`<button type="button" class="vddb" id="vddb" aria-haspopup="listbox" aria-expanded="false" title="Version"><b>${fmtDate(x[1])}</b>${SVG_CHEV}</button>
 <div class="vddm" id="vddm" role="listbox" aria-label="Version" hidden>${VERSIONS.map((y,i)=>`<button type="button" role="option" data-v="${y[0]}" aria-selected="${y[0]==VIEW}"><b>${fmtDate(y[1])}</b><em>${vTag(y,i)}</em><small>${partsIn(y[0])} parts · ${CHANGES.filter(c=>c.v==y[0]).length} changes</small></button>`).join("")}</div>`};
const setVersion=v=>{if(vi(v)<0)return;VIEW=v;relCompute(v);NAVS.length=0;NAVS_ALL.forEach(([h,items])=>{const it=items.filter(([n,id])=>inView(id));if(it.length)NAVS.push([h,it])});
 if(!inView(cur))cur="changes";drawVer();drawNav();drawPage();scrollTo(0,0)};
document.addEventListener("click",e=>{const pick=e.target.closest("[data-v]");if(pick&&pick.closest("#vddm,.oldbar")){setVersion(pick.dataset.v);return}
 const m=$("vddm"),open=e.target.closest("#vddb")&&m.hidden;m.hidden=!open;$("vddb").setAttribute("aria-expanded",String(!!open))});
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&$("vddm")){$("vddm").hidden=true;$("vddb").setAttribute("aria-expanded","false")}});
/* SHOW: go to the exact place of a change and light it up for a moment (class relhit, chrome-extra.css).
   Order: the row of its token (in the variant block it names first, else anywhere), else the variant block it names ("New kind: dot" -> block Dot;
   the first block whose name starts with it also counts), else the state rows it names in the token tables ("New state: disabled" -> every Disabled row),
   else on a page of variant blocks the block whose name the line says, else the preview (the variant set in the pickers, the tab of its area opened). */
const showChange=(rv,ra,rt,txt="")=>{const M=$("main"),bl=[...M.querySelectorAll(".vblock")],lv=x=>x.dataset.v.toLowerCase(),hit=els=>{els=els.filter(Boolean);if(!els.length)return false;els[0].scrollIntoView({behavior:"smooth",block:"center"});
  els.forEach(x=>{x.classList.remove("relhit");void x.offsetWidth;x.classList.add("relhit");setTimeout(()=>x.classList.remove("relhit"),2600)});return true};
 const vb=rv?bl.find(x=>lv(x)==rv)||bl.find(x=>lv(x).startsWith(rv)):null,rowIn=r=>[...r.querySelectorAll("tbody tr")].filter(tr=>[...tr.querySelectorAll("code")].some(c=>c.textContent==rt)).slice(0,1);
 if(rt&&(hit(vb?rowIn(vb):[])||hit(rowIn(M))))return;
 if(vb&&hit([vb]))return;
 if(rv&&hit([...M.querySelectorAll(".vtok tr[data-pick] td.w")].filter(td=>td.textContent.trim().toLowerCase()==rv).map(td=>td.parentNode)))return;
 if(!$("mtabs")&&txt&&hit([bl.find(x=>txt.includes(lv(x)))]))return;
 const pr=rv&&(PAGES[cur].props||[]).find(x=>x.opts.includes(rv));if(pr&&$("props")){sel[pr.k]=rv;drawProps();drawStage()}
 const tb=ra&&$("mtabs")&&$("mtabs").querySelector(`[data-k="${ra}"]`);if(tb)tb.click();hit([$("inspect")||$("stage")||M.querySelector(".vblock")])};
/* routing: a row of the Changes page opens its page and shows the place; a Show line of a change log shows the place on this page */
$("main").addEventListener("click",e=>{const g=e.target.closest("[data-rg]");if(g){if(g.dataset.area&&PAGES[g.dataset.rg].kind!="doc")insp=g.dataset.area;const d={...g.dataset},wh=((g.querySelector(".wh")||g).textContent||"").toLowerCase();go(d.rg);if(PAGES[d.rg].kind!="doc")setTimeout(()=>showChange(d.rv,d.area,d.rt,wh),80);try{history.replaceState(null,"","#"+d.rg)}catch(x){}return}
 const a=e.target.closest("#relbox [data-ra],#relbox [data-rv]");if(a)showChange(a.dataset.rv,a.dataset.ra,a.dataset.rt,((a.querySelector(".wh")||a).textContent||"").toLowerCase())});
if(location.hash.slice(1).split("-")[0]=="changes")cur="changes";
drawVer();drawNav();drawPage();
