/* ===== How the screen sheet is filled =====
   The sheet shows one gray BOX per feature. In a box, every flow is one ROW of screens, left to right, joined by arrows.
   Each file in pages/ adds a box, or adds screens to a box:

   SHEET.push({id, title, sub,                 one box. title is its name tag, sub a short line under it.
     screens:[...],                            every screen of the box, each ONE time: {id, status, notes, s:[name, "Kind · surface token", html]}
     lines:[{title, from, steps, branches, edges}],
     groups:[{title, sub, screens, from, fromMark, ideas}],   optional: a tinted box for cases that belong to no one flow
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
   - groups: from (optional) draws one real screen again at the start, to compare with; fromMark puts a small mark on it ("Now").
   - IDEAS: a group with ideas:true is an Ideas row: screen variants to compare, not decided ("just brainstorming"). It has a dashed edge and an "Ideas" tag,
       in its own row under the flows. Give its screens status "Idea". Rough new pieces on them (data-draft ...) stay ONLY on those screens:
       no card in "New components", no storybook, no sample needed, until the designer confirms. Then move the screen into a flow and add its card.
   - PAGES: every box is a page of its own in the page list (its own canvas), with the boxes that sit beside it. "All screens" shows every box.
   - CHANGES: a screen is New or Changed when a change note in changes/ names it: CHANGES.push({v, kind:"new"|"changed", screen:"EX-04", what:"one line"}).
       The badge, the Changes switch (rings and list) and the page badge all read that one note.
   - A box "New components for <feature>" (beside:"<feature box id>") has no lines, only
       parts:{from, samples, built, ui, real, questions, none}   (see the end of pages/10-example.js)
       from       the screens it reads: a box id, a screen ID, or the start of an ID ("EX-"). Ideas screens are left out.
       samples    STAGE 1, suggestion: one entry per mark on those screens: data-draft="Name" (a new part), data-changed="Part" (a part we have,
                  drawn changed: its card is tagged "Changed part"), data-kind="Part: kind", data-look="Part: look".
                  {why:"one line", draw:()=>html, suggest:"our suggestion"}. Every card needs a suggestion, one of:
                    "Make a component" · "New variant of Badge" · "Change Button for everyone" · "Keep at UI level"
                  Example: "Top bar":{why:"Notifications needs a text action.",draw:()=>html,suggest:"New variant of Top bar"} (pages/10-example.js).
                  Nothing goes into the storybook before the designer's yes.
       built      STAGE 2, developer notes: once a part is in the storybook, its entry moves here: {"Part name":{notes:["1 to 4 short lines"], screens:["EX-04"], draw}}
                  notes: how it behaves, which tokens and states. screens: 1 or 2 where it is seen best (they must draw it). draw: optional (default: its storybook drawing).
                  The card shows the part at real size, its New or Changed tag (from changes/), the notes, the screens (click moves there) and a storybook link.
       ui         pieces of the feature kept at UI level, not components: [["Name","reason"]]. Shown under the cards.
       real       storybook parts the feature uses as they are (chips that link to the storybook). questions: open questions. none: text when nothing is left.
   - REVIEW page: SHEET.push({id:"review",title:"New components (review)",review:true,sub}) (pages/90-review.js) gathers the cards of every
       "New components" box, with our suggestion per card and a summary grouped by suggestion. "Keep at UI level" cards are hidden there, named in one line.
   - NEW sections: a box with a screen that is not "Ready" (ideas do not count) is blue with a NEW chip; its "New components" box follows it. Gray again when all are Ready.
   Every screen ID is placed once. The build stops if an ID repeats, is placed twice, is placed nowhere, or is not known.
   Developer notes show in the panel when a screen is clicked. Keep them short: 1 to 4 short lines, only what a developer cannot see (what a tap does, a rule, a limit, a state). ===== */
/* The screen shell: status bar and section label. Every part comes from components/. */
const sb=tok=>`<div class="sb"${t({fg:tok})}><span>9:41</span><i></i><span><em></em><b></b></span></div>`;
const seclbl=s=>`<div class="slbl" style="padding:var(--unit-4) var(--page-padding-x) var(--unit-2)"${t({fg:"text.subtle"})}>${s}</div>`;
/* each file in pages/ adds a box here, or screens to a box, in file order */
const SHEET=[];
const sheetScreens=(boxId,list)=>{const b=SHEET.find(p=>p.id==boxId);b?b.screens.push(...list):BAD.add("sheet: no box \""+boxId+"\" for "+list.map(s=>s.id).join(", "))};
