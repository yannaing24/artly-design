/* Release code: badges and dates, worked out from CHANGES and VERSIONS. */
for(const v in ADDED)ADDED[v].forEach(id=>{if(!CHANGES.some(c=>c.page==id&&c.kind=="new"&&c.v==v))CHANGES.push({v,kind:"new",page:id,what:"A new part."})});
const fmtDate=d=>{const p=d.split("-");return +p[2]+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][p[1]-1]+" "+p[0]};
/* the badges of the menus are worked out from the list, for one version: a tokens page shows +N, a part or a screen shows its strongest word */
const REL={version:VERSIONS[0][0],sample:false,story:{},screens:{}};
/* Work in review: a change note whose version is not in VERSIONS yet. While you look at the newest version it counts for the badges too,
   so a new or changed part or screen shows "New" or "Changed" before the release (rule 12 in CLAUDE.md). relOf(v): the changes that show for version v. */
const relInReview=c=>!VERSIONS.some(x=>x[0]==c.v);
/* A BASELINE version (kind "baseline" in VERSIONS): what it holds was approved as the starting point. Its notes are history: they stay in the change log, and show no badge. */
const relBase=v=>(VERSIONS.find(x=>x[0]==v)||[])[2]=="baseline";
const relOf=v=>CHANGES.filter(c=>(c.v==v&&!relBase(v))||(v==VERSIONS[0][0]&&relInReview(c)));
const relCompute=v=>{const RANK={new:3,changed:2,fixed:1};REL.version=v;REL.story={};REL.screens={};relOf(v).forEach(c=>{if(c.screen){REL.screens[c.screen]=[c.kind,c.what];return}const o=REL.story[c.page];
 if(c.kind=="new"&&c.token){const n=(o&&typeof o[0]=="number"?o[0]:0)+1;REL.story[c.page]=[n,n+(n==1?" new token.":" new tokens.")]}
 else if(!o||(typeof o[0]!="number"&&RANK[c.kind]>RANK[o[0]]))REL.story[c.page]=[c.kind,c.what]})};
relCompute(VERSIONS[0][0]);
const relWord=r=>typeof r[0]=="number"?"+"+r[0]:r[0].charAt(0).toUpperCase()+r[0].slice(1);
const relBadge=r=>r?`<i class="rb rb-${typeof r[0]=="number"?"new":r[0]}" title="${(REL.sample?"Sample badge. ":"")+(r[1]||"")}">${relWord(r)}</i>`:"";
const LINKS={storybook:"storybook.html",sheet:"screen-sheet.html"};
/* rvOf: the variant or state a part's change note is about: its variant field, else the option of that page named first in the text
   (the longest one when two start at the same place): "New kind: dot" -> dot, "Ghost: no fill until pressed" -> ghost. "" when none. The storybook puts the badge, the blue box and the Show link there. */
const rvOf=c=>{if(c.variant)return c.variant.split(" · ")[0].toLowerCase();let pg=typeof PAGES!="undefined"&&PAGES[c.page];if(pg&&pg.full)pg=pg.full;if(!pg||!pg.props)return "";const w=" "+(c.what||"").toLowerCase().replace(/[^a-z0-9 ]/g," ")+" ";const at=o=>w.indexOf(" "+String(o).toLowerCase()+" ");return pg.props.flatMap(p=>p.opts).filter(o=>at(o)>=0).sort((a,b)=>at(a)-at(b)||String(b).length-String(a).length)[0]||""};
/* chNowhere: change notes whose Show link would point nowhere (build.py prints them as warnings): an unknown page or screen,
   or a change to a part with variants or states that names none of them and no token of its own. A new part needs no variant: it marks them all. */
const chNowhere=(screens)=>CHANGES.map(c=>{const lbl=`change note "${c.what}" (${c.v})`,known=t=>[typeof COMP!="undefined"&&COMP,typeof CSP!="undefined"&&CSP,typeof SIZES!="undefined"&&SIZES,typeof GRAD!="undefined"&&GRAD,typeof SHADOWS!="undefined"&&SHADOWS].some(o=>o&&o[t]);
 if(c.screen)return screens.includes(c.screen)?"":`${lbl} names screen ${c.screen}, which is not on the sheet`;
 const pg=typeof PAGES!="undefined"&&PAGES[c.page];
 /* a page of the menu that the build does not load (the Foundations and "Kept at UI level" pages are drawn by engine/story/docs.js) is there: its Show link works */
 if(!pg)return typeof NAVS!="undefined"&&NAVS.some(g=>g[1].some(x=>x[1]==c.page))?"":`${lbl} names page "${c.page}", which is not in the storybook`;
 if(pg.kind=="doc"||c.kind=="new"||rvOf(c)||(c.token&&known(c.token)))return "";
 const opts=(pg.props||[]).filter(p=>!p.sample).flatMap(p=>p.opts);
 return opts.length?`${lbl} on "${pg.title}" names no variant or state (${opts.join(", ")}). Write it in the text, like "${cap(String(opts[0]))}: ...", so Show goes there`:""}).filter(Boolean);
