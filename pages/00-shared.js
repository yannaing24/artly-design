/* ===== How the screen sheet is filled =====
   PAGES: every feature box is a PAGE of the sheet, with a canvas of its own (like pages in Figma): on its page only the feature box and the box of cards beside it are drawn.
   "All screens" is one page with every box; "Changes" is that same canvas with the screens that have no badge faded. The address names the page (#home). See setPage in engine/sheet/sheet.js.
   The sheet shows one BOX per feature. In a box, every flow is one LINE of screens, joined by arrows. Edge cases sit in a tinted GROUP.
   Each file in pages/ adds a box, or adds screens to a box:

   SHEET.push({id, title, sub,          one box. title is its name tag, sub a short line under it.
     lines:[{title, from, steps, branches}],
     groups:[{title, sub, screens, marks}],
     screens:[...]});
   sheetScreens(boxId,[...]);           more screens for a box that another file made (a big feature in small files).

   - screens: every screen of the box, each ONE time: {id, status, notes, s:[name, "Kind · surface token", html]}. flowScreen() in 01-drafts.js makes one.
     A screen ID is on the sheet only once. The build stops if an ID repeats, is placed twice, is placed nowhere, or is not known.
   - lines: the map of the box. One line is one flow, left to right, in the order the user goes through it.
       title     a short name over the start of the line ("Browse").
       steps     screen IDs in order. A step is "HOME-02", or ["HOME-02","scroll down"] to write a short label on the arrow that leads to it.
       from      optional. The flow starts on a screen that lives somewhere else: the line starts with that screen SHOWN AGAIN (the same phone, with the mark "shown again").
                 It is not a second screen: it has no ID of its own and does not count. Search, "All screens", "Changes" and the uses data only know the real screen.
                 A click on it opens the notes of the real screen and offers the jump to it. The label of the first step is written on the arrow after it.
       branches  optional: [{at, label, steps}]. A side way that starts at the screen "at": its steps sit on a new line under it, joined by a bent arrow.
       marks     optional {id: "Variant A"}: a small mark next to the name of a screen of this line.
   - groups: tinted boxes for edge cases and scenarios. Their screens are not joined by arrows.
       title     the small tag of the tinted box ("Edge cases").   sub: optional, one short line.
       screens   screen IDs.   marks: optional {id: "Variant A"}, a small mark next to the name of a screen.
       brainstorm optional, 1: the screens are IDEAS to compare, not decided. They count as screens, but the boxes of new components, the draft lists and the storybook's "Used in screens" leave them out.
       from, fromMark  optional: one screen of the sheet shown again at the start of the group, to compare with ("NEW-01", "Now"). id: optional, a name for the group.
   - UI LEVEL: a piece the designer decided NOT to make a component (the list and the reasons: components/90-kept-at-ui-level.js) is marked data-ui="Name" on its root. It is not a draft:
     the panel of the screen lists it under "UI level (not components)", the "new components" boxes ignore it, and the search finds it. It is built from real parts.
   A box of REAL COMPONENTS (comps:{feature, from, cards}) sits beside a feature box and shows the parts that were new or changed for that feature, each with developer notes.
   Its list is read from the change notes (for:"feature"); see pages/13-home-components.js. It adds no screens. A foundation page (Typography) gets a card only when the box names it: page:"typography" on the card.
   A box can also be a box of DRAFT cards: it has parts:{from, real, samples} and no lines. It adds no screens. The profile drafts became real parts, the onboarding drafts were kept at UI level; Analytics has such a box (pages/72-analytics-components.js). To make one:
     SHEET.push({id, title, sub, screens:[], beside:"box id" (optional: it sits to the right of that box),
       parts:{from:["home","HOME-","NEW-06"]  which screens are read: a box id, the start of an ID, or one screen ID
              real:["Toast"]                   drafts that became real parts: shown as small chips
              none:"Nothing left"              the line that shows when no card is left
              suggest:1, questions:[...]       optional: a line "Suggestion: ..." on every card (third entry of its sample, or "To decide"), and short lines under the cards
              samples:{"Name of the mark":["what it is, one line",()=>how it is drawn on its own,"the suggestion",["PROF-01"] the 1 or 2 screens where it is seen best (optional: else the first two),"the options it has" (optional: a line "Options: ...")]}}});
   The cards are NOT typed: the sheet reads the marks on the screens named in "from": data-draft (a new part), data-kind (a new kind of a part we have), data-look (a new look or state).
   A mark with no sample stops the build. A sample that no screen uses is simply not shown.
   The notes of a screen are not drawn on the canvas. They show in the panel at the right when the screen is clicked, with the parts it is made of and its drafts.
   Notes are short (rule 11 in CLAUDE.md): one line each, and only what a developer cannot see on the screen: what a tap does, where it leads, a rule, a limit, a state. ===== */
/* The screen shell: status bar and section label. Every part comes from components/. */
/* the status bar of the phone: the time, then signal, wifi and battery. The same drawing as the rough screens. */
const SBSYS='<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg>'
+'<svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1.5 4.5a10 10 0 0 1 14 0M4 7.3a6.3 6.3 0 0 1 9 0"/><circle cx="8.5" cy="10.4" r="1.1" fill="currentColor" stroke="none"/></svg>'
+'<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor"/><rect x="25" y="4" width="2" height="5" rx="1" fill="currentColor" opacity=".4"/></svg>';
const sb=tok=>`<div class="sb"${t({fg:tok})}><span>9:41</span><span class="sys">${SBSYS}</span></div>`;
const seclbl=s=>`<div class="slbl" style="padding:var(--unit-4) var(--page-padding-x) var(--unit-2)"${t({fg:"text.subtle"})}>${s}</div>`;
/* each file in pages/ adds a box here, or screens to a box, in file order */
const SHEET=[];
/* where a Toast sits on a screen: at the top, in the middle, just under the status bar. With "tabs": just under the pinned tabs (the New posts button). */
const atTop=(inner,cls="")=>`<div class="attop ${cls}">${inner}</div>`;
/* a block that is the only content of a screen sits in the middle of the free area, between the tabs and the nav bar */
const inMiddle=inner=>`<div class="midfree">${inner}</div>`;
const sheetScreens=(boxId,list)=>{const b=SHEET.find(p=>p.id==boxId);b?b.screens.push(...list):BAD.add("sheet: no box \""+boxId+"\" for "+list.map(s=>s.id).join(", "))};
