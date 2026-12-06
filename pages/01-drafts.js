/* Helpers for the flow screens, and what is left of the draft layer.
   NO DRAFT PART IS LEFT (2026-12-07): every piece on the screens is a real part, or a UI-level piece marked data-ui (built in the page files).
   Only two plain helpers live here, with no mark: the note line of a Bottom sheet and the phone's keyboard. Their layout: the .dr- classes in engine/app.css.
   A NEW DRAFT, when one is needed again: draw it here with t() and Semantic tokens (allowed for drafts only), and mark its root with data-draft="Name"
   (a look a real part does not have yet: data-look="Part: look"; a new kind of a real part: data-kind="Part: kind"). The panel of a screen lists these marks,
   and a box of draft cards can be made from them (parts:{...}, see the top of pages/00-shared.js). */

/* ---- helpers for the screens (not drafts) ---- */
/* one screen of the sheet. Its drafts and new looks are not written in the notes: the panel of the screen lists them, read from data-draft and data-look. */
const flowScreen=(id,name,notes,html,kind="Page")=>({id,status:"Draft",notes,s:[name,kind+" · surface.default",html]});
/* a plain screen on the page color, with no nav bar */
const screen=inner=>`<div class="sc ui light themed"${t({bg:"surface.default",fg:"text.default"})}>${inner}</div>`;

/* ---- inside a Bottom sheet (the sheet itself and the Toast are real parts now; there is no dialog: confirmations use the Bottom sheet) ---- */
/* A small line under the title of a Bottom sheet. The sheet itself is a real part now (components/73-bottomsheet.js); what is inside stays a draft. DRAFT: not a component yet */
const drSheetNote=s=>`<p class="dr-sheet-note"${t({fg:"text.subtle"})}>${s}</p>`;

/* ---- the phone's keyboard (the Post page and New post) ---- */
/* The phone's own keyboard, drawn as a plain gray block. It only shows how much room is left. DRAFT: not a component, and it will not become one */
const drKeyboard=()=>{const k=(n,c="")=>Array(n).fill(`<i${c}${t({bg:"action.neutral.subtle.pressed"})}></i>`).join("");
 return `<div class="dr-kb"${t({bg:"surface.overlay"})}><div>${k(10)}</div><div>${k(9)}</div><div>${k(1,' class="m"')}${k(7)}${k(1,' class="m"')}</div><div>${k(1,' class="m"')}${k(1,' class="w"')}${k(1,' class="m"')}</div></div>`};
