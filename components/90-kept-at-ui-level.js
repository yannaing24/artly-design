/* KEPT AT UI LEVEL: things on the screens that look like a part, but were decided NOT to become a component, and why.
   This is the one list. The storybook page "Kept at UI level" (engine/story/docs.js), the line on a part page (near) and the cards on the screen sheet all read it.
   More decisions will come: add one entry per decision. A second, short list at the end (UINOPART) holds what needs no new part: it is drawn with a part we have.
     name    the name of the draft mark on the screens (data-draft in pages/01-drafts.js), so the card on the sheet finds it
     date    the day it was decided
     what    one line: what it is
     why     the reason, one or two short lines
     short   the reason in a few words, for the card on the screen sheet
     screens the screens that draw it today
     later   when it can become a component after all ("" when that is not planned)
     near    the menu id of the part page that points to this list
     draw    optional: ()=> the piece, drawn from real parts (the same markup the screen uses), so the storybook page shows a small preview. Colors only through t() and part tokens. */
const UILEVEL=[
 {name:"Artist row",date:"2026-12-07",what:"Avatar, name, verified badge, handle, and a button at the end.",
  why:"It is only one piece of a bigger thing. Today it shows in two places, and both times inside something bigger: the opened post and the subscribe sheet.",short:"One piece of a bigger thing, both times.",
  screens:["POST-01","SUB-01"],later:"When a second real place needs the same row on its own, for example search or a followers list.",near:"post"},
 {name:"Section header",date:"2026-12-07",what:"A title with a count, and a sort choice at the end (\"Comments 48\", \"Top\").",
  why:"Only the Post page uses it today.",short:"Only the Post page uses it.",
  screens:["POST-01","POST-02"],later:"When a second real place needs a title row like this.",near:"post"},
 {name:"Opened post",date:"2026-12-07",what:"The post on its own page: the artist row, the art, the caption with tags, a line with time and views, the actions.",
  why:"It is the body of one page. It is made of parts we have, and nothing else uses it.",short:"The body of one page.",
  screens:["POST-01"],later:"",near:"post"},
 {name:"Reply bar",date:"2026-12-07",what:"The bar fixed at the bottom of the Post page: the user's avatar, a text field, a send button.",
  why:"It is three parts in a row, used on one page. The parts are components; the row is not.",short:"Three parts in a row, on one page.",
  screens:["POST-01","POST-02"],later:"",near:"post"},
 {name:"Typing area with avatar",date:"2026-12-07",what:"On New post: the user's avatar, and beside it the text that is typed, with the picked pictures under it.",
  why:"It is the real Avatar beside a text area, on this page only. The text area itself becomes a kind of Text field.",short:"The Avatar beside a text area, on this page only.",
  screens:["NEW-01","NEW-08","NEW-03","NEW-02","NEW-04","NEW-10","NEW-05","NEW-07","NEW-09"],later:"",near:"textfield"},
 {name:"Tool row",date:"2026-12-07",what:"On New post: the row of tools at the bottom, under a thin line: picture, camera, tag.",
  why:"It is Icon buttons in a row, on this page only.",short:"Icon buttons in a row, on this page only.",
  screens:["NEW-01","NEW-08","NEW-03","NEW-02","NEW-04","NEW-10","NEW-05","NEW-07","NEW-09"],later:"",near:"iconbutton"},
 {name:"Check list",date:"2026-12-07",what:"Short lines with a check icon that say what a subscriber gets.",
  why:"It is on the subscribe sheet only.",short:"On the subscribe sheet only.",
  screens:["SUB-01"],later:"When the profile's Subscribers tab shows the same list.",near:""}];
/* NO NEW PART NEEDED: things that looked like a new part, but are drawn with a part we have. name, date, what, how (the part that does it), screens. */
const UINOPART=[
 {name:"Who can see line",date:"2026-12-07",what:"On New post: one quiet line with a small globe or lock, \"Everyone can see this\". A tap opens the post settings.",
  how:"The small quiet Button with an icon: a globe, or a lock.",screens:["NEW-01","NEW-08","NEW-03","NEW-02","NEW-04","NEW-10","NEW-05","NEW-07","NEW-09"]}];
