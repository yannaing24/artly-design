/* Turns SHEET (pages/) into the lists the sheet draws: S (screens), FRAMES (screen ID, status, notes) and SPAGES. */
const S=[],FRAMES=[],SPAGES=SHEET.map(p=>[p.id,p.title,p.sub]);
SHEET.forEach(p=>p.screens.forEach(sc=>{FRAMES.push({id:sc.id,s:S.length,page:p.id,status:sc.status,notes:sc.notes});S.push(sc.s)}));
