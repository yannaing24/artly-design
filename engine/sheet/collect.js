/* Turns SHEET (pages/) into the lists the sheet draws: S (screens), FRAMES (screen ID, status, notes, box) and SPAGES (the boxes).
   Then it checks the map of every box (its lines, branches, edge cases and groups): a mistake goes to BAD with the word "sheet:", and the build stops.
   The data shape is explained at the top of pages/00-shared.js. Last, it makes the cards of a "New components" box (see the end of this file). */
const S=[],FRAMES=[],SPAGES=SHEET.map(p=>[p.id,p.title,p.sub]);
SHEET.forEach(p=>(p.screens||[]).forEach(sc=>{FRAMES.push({id:sc.id,s:S.length,page:p.id,status:sc.status,notes:sc.notes});S.push(sc.s)}));
/* a step of a line is "ID" or ["ID","label on the arrow that leads to it"] */
const stepOf=x=>Array.isArray(x)?x:[x,""];
{const known=new Set(FRAMES.map(f=>f.id)),placed=[];
 SHEET.forEach(p=>{const own=new Set((p.screens||[]).map(s=>s.id)),put=(id,where)=>{if(!own.has(id))BAD.add(`sheet: ${id} (${where}) is not a screen of the box "${p.title}"`);placed.push(id)};
  (p.lines||[]).forEach(l=>{const ids=l.steps.map(x=>stepOf(x)[0]);ids.forEach(id=>put(id,`line "${l.title}"`));
   if(l.from&&!known.has(l.from))BAD.add(`sheet: line "${l.title}" starts from ${l.from}, which is not a screen`);
   (l.branches||[]).forEach(b=>{if(!ids.includes(b.at))BAD.add(`sheet: a branch of line "${l.title}" starts at ${b.at}, which is not in that line`);b.steps.forEach(x=>put(stepOf(x)[0],`branch of "${l.title}"`))});
   (l.edges||[]).forEach(id=>put(id,`edge cases of "${l.title}"`))});
  (p.groups||[]).forEach(g=>g.screens.forEach(id=>put(id,`group "${g.title}"`)));
  if(p.beside&&!SHEET.some(x=>x.id==p.beside))BAD.add(`sheet: the box "${p.title}" sits beside "${p.beside}", which is not a box`)});
 placed.filter((x,i)=>placed.indexOf(x)!=i).forEach(id=>BAD.add(`sheet: ${id} is placed twice`));
 FRAMES.forEach(f=>{if(!placed.includes(f.id))BAD.add(`sheet: ${f.id} is in no line and no group`)})}
/* A "New components for <feature>" box is not a flow: it has parts:{from, samples, real, questions, none} and no lines.
   Its cards are read from marks on the screens named in parts.from (a box id, an ID, or the start of an ID like "EX-"):
   data-draft="Name" a new part, data-kind="Part: kind" a new kind of a part we have, data-look="Part: look" a new look or state.
   A sample says how the card shows it: {why, draw:()=>html, suggest}. (The short form [why, draw, suggest] works too.)
   PARTCARDS[box id] = [{name, kind, ids}], in the order the marks first show up. A mark with no sample stops the build. */
const sampleOf=x=>Array.isArray(x)?{why:x[0],draw:x[1],suggest:x[2]}:x;
const MARKS=[["data-draft","New part"],["data-kind","New kind"],["data-look","New look"]],PARTCARDS={};
SHEET.filter(p=>p.parts).forEach(p=>{const fs=FRAMES.filter(f=>p.parts.from.some(e=>e==f.page||e==f.id||(e.endsWith("-")&&f.id.startsWith(e)))),items=[];
 MARKS.forEach(([attr,kind])=>fs.forEach(f=>[...S[f.s][2].matchAll(new RegExp(attr+'="([^"]+)"',"g"))].forEach(m=>{let it=items.find(x=>x.name==m[1]);if(!it)items.push(it={name:m[1],kind,ids:[]});if(!it.ids.includes(f.id))it.ids.push(f.id)})));
 /* every mark needs a sample; drawing each one here also checks its tokens and icons at build time */
 items.forEach(it=>{const sm=p.parts.samples&&p.parts.samples[it.name];if(!sm)BAD.add(`sheet: "${it.name}" is marked on ${it.ids.join(", ")} but has no sample in the box "${p.title}"`);else sampleOf(sm).draw()});
 PARTCARDS[p.id]=items});
