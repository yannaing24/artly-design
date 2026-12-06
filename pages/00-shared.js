/* ===== How the screen sheet is filled =====
   The sheet shows one gray BOX per feature. In a box, every flow is one ROW of screens, left to right, joined by arrows.
   Each file in pages/ adds a box, or adds screens to a box:

   SHEET.push({id, title, sub,                 one box. title is its name tag, sub a short line under it.
     screens:[...],                            every screen of the box, each ONE time: {id, status, notes, s:[name, "Kind · surface token", html]}
     lines:[{title, from, steps, branches, edges}],
     groups:[{title, sub, screens}],           optional: a tinted box for cases that belong to no one flow
     beside:"box id"});                        optional: the box sits to the right of that box, not under it
   sheetScreens(boxId,[...]);                  more screens for a box that another file made (a big feature in small files)

   - lines: one line is one flow, in the order the user goes through it.
       title     a short name over the start of the row ("Browse").
       steps     screen IDs in order. A step is "EX-03", or ["EX-03","tap Notifications"] to write a short label on the arrow that leads to it.
       from      optional. The flow starts on a screen that lives in another row: the row starts with that real screen drawn again (marked "shown again").
                 It has no ID of its own and does not count; search, "All screens" and "Changes" only know the real screen.
       branches  optional [{at, label, steps}]. A side way from the screen "at": its steps sit on a new row under it, joined by a bent arrow.
       edges     optional screen IDs: the edge cases of this flow, in a tinted "Edge cases" area at the end of its row (edgeTitle renames the tag).
       marks     optional {id: "Variant A"}: a small mark next to the name of a screen of this line.
   - A box "New components for <feature>" has parts:{from, samples, real, questions, none} and no lines: see the end of pages/10-example.js.
   Every screen ID is placed once. The build stops if an ID repeats, is placed twice, is placed nowhere, or is not known.
   Developer notes show in the panel when a screen is clicked. Keep them short: 1 to 4 short lines, only what a developer cannot see (what a tap does, a rule, a limit, a state). ===== */
/* The screen shell: status bar and section label. Every part comes from components/. */
const sb=tok=>`<div class="sb"${t({fg:tok})}><span>9:41</span><i></i><span><em></em><b></b></span></div>`;
const seclbl=s=>`<div class="slbl" style="padding:var(--unit-4) var(--page-padding-x) var(--unit-2)"${t({fg:"text.subtle"})}>${s}</div>`;
/* each file in pages/ adds a box here, or screens to a box, in file order */
const SHEET=[];
const sheetScreens=(boxId,list)=>{const b=SHEET.find(p=>p.id==boxId);b?b.screens.push(...list):BAD.add("sheet: no box \""+boxId+"\" for "+list.map(s=>s.id).join(", "))};
