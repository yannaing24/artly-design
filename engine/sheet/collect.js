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
  (p.groups||[]).forEach(g=>{g.screens.forEach(id=>put(id,`group "${g.title}"`));if(g.from&&!known.has(g.from))BAD.add(`sheet: group "${g.title}" shows ${g.from} again, which is not a screen`)});
  if(p.beside&&!SHEET.some(x=>x.id==p.beside))BAD.add(`sheet: the box "${p.title}" sits beside "${p.beside}", which is not a box`)});
 placed.filter((x,i)=>placed.indexOf(x)!=i).forEach(id=>BAD.add(`sheet: ${id} is placed twice`));
 FRAMES.forEach(f=>{if(!placed.includes(f.id))BAD.add(`sheet: ${f.id} is in no line and no group`)})}
/* IDEAS: a group with ideas:true holds screen variants to compare ("just brainstorming"). Its rough new pieces live only on its own screens:
   their marks (data-draft, data-kind, data-look) make no card in a "New components" box and need no sample. IDEAS = the screen IDs of every ideas group. */
const IDEAS=new Set(SHEET.flatMap(p=>(p.groups||[]).filter(g=>g.ideas).flatMap(g=>g.screens)));
/* A "New components for <feature>" box is not a flow: it has parts:{from, samples, built, ui, real, questions, none} and no lines (data shape: top of pages/00-shared.js).
   Two stages, card by card:
   1. Suggestion: the cards are read from marks on the screens named in parts.from (a box id, an ID, or the start of an ID like "EX-"), ideas screens left out:
      data-draft="Name" a new part, data-kind="Part: kind" a new kind of a part we have, data-look="Part: look" a new look or state.
      A sample says how the card shows it: {why, draw:()=>html, suggest}. (The short form [why, draw, suggest] works too.)
      PARTCARDS[box id] = [{name, kind, ids}], in the order the marks first show up. A mark with no sample stops the build.
   2. Developer notes: once the part is in the storybook, its card moves from samples to built:{"Part name":{notes, screens, draw}}.
      BUILTCARDS[box id] = [{name, id, notes, ids, draw}]. The name must be a storybook part (its menu name). notes: 1 to 4 short lines (needed).
      screens: 1 or 2 screens of the feature where it is seen best (they must draw the part: data-c="Part name"); none given: the first two that draw it.
      draw: optional; else the part's own storybook drawing (KIT). Its New or Changed tag comes from the change notes (changes/), like the storybook's badges. */
const sampleOf=x=>Array.isArray(x)?{why:x[0],draw:x[1],suggest:x[2]}:x;
const MARKS=[["data-draft","New part"],["data-kind","New kind"],["data-look","New look"]],PARTCARDS={},BUILTCARDS={};
const SBNAME=Object.fromEntries(NAVS.flatMap(g=>g[1]).map(([n,id])=>[n,id]));
SHEET.filter(p=>p.parts).forEach(p=>{const fs=FRAMES.filter(f=>!IDEAS.has(f.id)&&p.parts.from.some(e=>e==f.page||e==f.id||(e.endsWith("-")&&f.id.startsWith(e)))),items=[],built=p.parts.built||{};
 MARKS.forEach(([attr,kind])=>fs.forEach(f=>[...S[f.s][2].matchAll(new RegExp(attr+'="([^"]+)"',"g"))].forEach(m=>{let it=items.find(x=>x.name==m[1]);if(!it)items.push(it={name:m[1],kind,ids:[]});if(!it.ids.includes(f.id))it.ids.push(f.id)})));
 /* every mark needs a sample; drawing each one here also checks its tokens and icons at build time */
 items.forEach(it=>{const sm=p.parts.samples&&p.parts.samples[it.name];if(!sm)BAD.add(`sheet: "${it.name}" is marked on ${it.ids.join(", ")} but has no sample in the box "${p.title}"`);else sampleOf(sm).draw()});
 PARTCARDS[p.id]=items;
 BUILTCARDS[p.id]=Object.entries(built).map(([name,cd])=>{const id=SBNAME[name],all=fs.filter(f=>S[f.s][2].includes(`data-c="${name}"`)).map(f=>f.id);
  if(!id)BAD.add(`sheet: "${name}" has developer notes in the box "${p.title}" but is not a part in the storybook`);
  if(!(cd.notes||[]).length)BAD.add(`sheet: "${name}" in the box "${p.title}" has no developer notes`);
  (cd.screens||[]).forEach(s=>{if(!all.includes(s))BAD.add(`sheet: the card "${name}" in "${p.title}" names ${s}, but that screen (of this feature, not an idea) does not draw it`)});
  const draw=cd.draw||KITOF(name)[2];draw();return {name,id,notes:cd.notes||[],ids:(cd.screens||all).slice(0,2),draw}})});
