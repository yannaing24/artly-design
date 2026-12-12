/* Turns SHEET (pages/) into the lists the sheet draws: S (screens), FRAMES (screen ID, status, notes, box) and SPAGES (the boxes).
   Then it checks the map of every box (its lines and groups): a mistake goes to BAD with the word "sheet:", and the build stops. The data shape is explained in pages/00-shared.js.
   Last, it makes the list of cards for a box of parts (see the end of this file). */
const S=[],FRAMES=[],SPAGES=SHEET.map(p=>[p.id,p.title,p.sub]);
SHEET.forEach(p=>p.screens.forEach(sc=>{FRAMES.push({id:sc.id,s:S.length,page:p.id,status:sc.status,notes:sc.notes});S.push(sc.s)}));
/* a step of a line is "ID" or ["ID","label on the arrow that leads to it"] */
const stepOf=x=>Array.isArray(x)?x:[x,""];
{const known=new Set(FRAMES.map(f=>f.id)),placed=[];
 SHEET.forEach(p=>{const own=new Set(p.screens.map(s=>s.id)),put=(id,where)=>{if(!own.has(id))BAD.add(`sheet: ${id} (${where}) is not a screen of the box "${p.title}"`);placed.push(id)};
  (p.lines||[]).forEach(l=>{const ids=l.steps.map(x=>stepOf(x)[0]);ids.forEach(id=>put(id,`line "${l.title}"`));
   if(l.from&&!known.has(l.from))BAD.add(`sheet: line "${l.title}" starts from ${l.from}, which is not a screen`);
   (l.branches||[]).forEach(b=>{if(!ids.includes(b.at))BAD.add(`sheet: a branch of line "${l.title}" starts at ${b.at}, which is not in that line`);b.steps.forEach(x=>put(stepOf(x)[0],`branch of "${l.title}"`))})});
  (p.groups||[]).forEach(g=>g.screens.forEach(id=>put(id,`group "${g.title}"`)))});
 placed.filter((x,i)=>placed.indexOf(x)!=i).forEach(id=>BAD.add(`sheet: ${id} is placed twice`));
 FRAMES.forEach(f=>{if(!placed.includes(f.id))BAD.add(`sheet: ${f.id} is in no line and no group`)})}
/* A BRAINSTORM group (brainstorm:1 on a group): its screens are ideas to compare, not decided. BRAIN holds their IDs.
   They count as screens and can be searched, but they are kept OUT of the boxes of cards ("New components for ..."), out of the draft lists of the screen panel,
   and out of the "Used in screens" lists of the storybook (build.py). A group may also show one screen of the box again at its start (from, with the mark fromMark), to compare with. */
const BRAIN=new Set(SHEET.flatMap(p=>(p.groups||[]).filter(g=>g.brainstorm).flatMap(g=>g.screens)));
SHEET.forEach(p=>(p.groups||[]).forEach(g=>{if(g.from&&!FRAMES.some(f=>f.id==g.from))BAD.add(`sheet: group "${g.title}" shows ${g.from} again, which is not a screen`)}));
/* A box with "parts" is not a flow. It lists what the screens named in parts.from still need: one item per mark found in those screens.
   data-draft is a new part, data-kind a new kind of a part we have, data-look a new look or state. PARTCARDS[box id] = [{name, kind, ids}], in the order the marks first show up. */
const MARKS=[["data-draft","New part"],["data-kind","New kind"],["data-look","New look"]],PARTCARDS={};
SHEET.filter(p=>p.parts).forEach(p=>{const fs=FRAMES.filter(f=>!BRAIN.has(f.id)&&p.parts.from.some(e=>e==f.page||e==f.id||(e.endsWith("-")&&f.id.startsWith(e)))),items=[];
 MARKS.forEach(([attr,kind])=>fs.forEach(f=>[...S[f.s][2].matchAll(new RegExp(attr+'="([^"]+)"',"g"))].forEach(m=>{let it=items.find(x=>x.name==m[1]);if(!it)items.push(it={name:m[1],kind,ids:[]});if(!it.ids.includes(f.id))it.ids.push(f.id)})));
 /* every mark needs a sample; drawing each one here also checks its tokens and icons at build time */
/* (a box with beside:"id" must name a box that is there) */
 if(p.beside&&!SHEET.some(x=>x.id==p.beside))BAD.add(`sheet: the box "${p.title}" sits beside "${p.beside}", which is not a box`);
 items.forEach(it=>{const sm=p.parts.samples[it.name];if(!sm)BAD.add(`sheet: "${it.name}" is marked on ${it.ids.join(", ")} but has no sample in the box "${p.title}"`);else{sm[1]();
  /* a card shows one or two screens: the fourth entry of its sample (where the piece is seen best), else the first two that draw it */
  (sm[3]||[]).forEach(id=>{if(!it.ids.includes(id))BAD.add(`sheet: the card "${it.name}" in "${p.title}" names ${id}, but that screen does not draw it`)});it.ids=(sm[3]||it.ids).slice(0,2)}});
 PARTCARDS[p.id]=items});
/* A box with "comps" is a box of cards too, but of REAL components: the parts that were new or changed for one feature (designer, 2026-12-07).
   The list is NOT typed: it is read from the change notes (changes/). A part note with for:"feature" puts the part in the box of that feature: "new" when one of its notes there is new, else "changed".
   The screens on a card are one or two screens of the feature (comps.from, read like parts.from) that draw the part. The box only adds, per part, the developer notes and, if needed, a telling drawing.
   COMPCARDS[box id] = [{id, name, kind, what, ids}], new parts first. A part with no developer notes stops the build, and so does a note for a part that is not in the data. */
const COMPCARDS={};
SHEET.filter(p=>p.comps).forEach(p=>{const fs=FRAMES.filter(f=>!BRAIN.has(f.id)&&p.comps.from.some(e=>e==f.page||e==f.id||(e.endsWith("-")&&f.id.startsWith(e)))),items=[];p.comps.ids=fs.map(f=>f.id);
 /* a foundation page (like Typography) is not in the PAGES of the sheet: it gets a card only when the box names it (page:"typography" on the card). No screen marks it with data-c, so any screen of the feature may be named */
 const fnd=id=>Object.keys(p.comps.cards).find(n=>p.comps.cards[n].page==id);
 CHANGES.filter(c=>c.page&&c.for==p.comps.feature&&(PAGES[c.page]?PAGES[c.page].kind!="doc":fnd(c.page))).forEach(c=>{let it=items.find(x=>x.id==c.page);if(!it)items.push(it={id:c.page,name:PAGES[c.page]?PAGES[c.page].title:fnd(c.page),kind:"changed",what:[],ids:[]});if(c.kind=="new"&&!c.token)it.kind="new";if(!c.token)it.what.push(c.what)});
 /* a card shows at most TWO screens (designer, 2026-12-07: "just 1 or 2 screen refer is enough"): the ones the box names (screens: where the part is seen best), else the first two that draw it */
 items.forEach(it=>{it.all=fs.filter(f=>!PAGES[it.id]||S[f.s][2].includes(`data-c="${it.name}"`)).map(f=>f.id);const cd=p.comps.cards[it.name];
  (cd&&cd.screens||[]).forEach(id=>{if(!it.all.includes(id))BAD.add(`sheet: the card "${it.name}" in "${p.title}" names ${id}, but that screen does not draw the part`)});it.ids=(cd&&cd.screens||it.all).slice(0,2);
  if(!cd||!(cd.notes||[]).length)BAD.add(`sheet: "${it.name}" is ${it.kind} for "${p.comps.feature}" but has no developer notes in the box "${p.title}"`);else if(cd.draw)cd.draw()});
 Object.keys(p.comps.cards).forEach(n=>{if(!items.some(i=>i.name==n))BAD.add(`sheet: the box "${p.title}" has notes for "${n}", but no change note says it is new or changed for "${p.comps.feature}"`)});
 if(p.beside&&!SHEET.some(x=>x.id==p.beside))BAD.add(`sheet: the box "${p.title}" sits beside "${p.beside}", which is not a box`);
 COMPCARDS[p.id]=items.filter(i=>i.kind=="new").concat(items.filter(i=>i.kind!="new"))});
