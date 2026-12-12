/* KEPT AT UI LEVEL: pieces on the screens that look like a part, but the designer decided NOT to make them a component, and why.
   This is the one list. The storybook page "Kept at UI level" (menu group "Not components", engine/story/docs.js) and the line on a part page (near) read it.
   Add one entry per decision. Fields:
     name    the name of the piece (also data-ui="Name" on its root in the screen, if you mark it)
     date    the day it was decided (YYYY-MM-DD)
     what    one line: what it is
     why     the reason it is not a component, one or two short lines
     screens the screen IDs that draw it today (they link to the screen sheet)
     later   when it could become a component after all ("" when that is not planned)
     near    optional: the menu id of the part page that shows a line pointing here (for example "card")
     draw    ()=> the piece, drawn from real parts (the same markup the screen uses), so the page shows it. Colors only through t() and part tokens. */
const KEPT=[
 {name:"Summary row",date:"2026-12-07",what:"Inside a Card on the Home screen: an Avatar, a title with a small line under it, and a Badge at the end.",
  why:"It is a few parts in a row, on one screen only. The Avatar, the Badge and the Card are components; the row is not.",
  screens:["EX-01"],later:"When a second real screen needs the same row, for example a list of summaries.",near:"card",
  draw:()=>card(`<div class="row"><div style="display:flex;gap:var(--unit-3);align-items:center">${avatar("AK")}<div><b>Weekly summary</b><div${t({fg:"card.text.subtle"})} style="font-size:var(--type-label-sm)">3 new items since Monday</div></div></div>${badge("error","3")}</div>`)},
 {name:"Saved heart",date:"2026-12-12",what:"A brand-color heart at the end of a List item on the Saved screen. The screen marks it with data-ui=\"Saved heart\", so the sync check skips it.",
  why:"The List item has no saved state; the heart is screen content placed in its end slot, on one screen only.",
  screens:["EX-04"],later:"When a second screen shows saved items, add a saved option to the List item.",near:"listitem",
  draw:()=>card(li("heart","Morning walk","Saved today",`<span data-ui="Saved heart">${ic("heart","icon.brand","s")}</span>`),0)}];
