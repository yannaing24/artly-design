/* KEPT AT UI LEVEL: things on the screens that look like a part, but were decided NOT to become a component, and why.
   This is the one list. The storybook page "Kept at UI level" (engine/story/docs.js), the line on a part page (near) and the cards on the screen sheet all read it.
   More decisions will come: add one entry per decision. A second, short list at the end (UINOPART) holds what needs no new part: it is drawn with a part we have.
     name    the name of the mark on the screens (data-ui="Name" on the piece's root), so the card on the sheet finds it
     date    the day it was decided
     what    one line: what it is
     why     the reason, one or two short lines
     short   the reason in a few words, for the card on the screen sheet
     screens the screens that draw it today
     later   when it can become a component after all ("" when that is not planned)
     near    the menu id of the part page that points to this list
     draw    optional: ()=> the piece, drawn by the screen's own function (in pages/). It is called at build time (build.py) and shown on the storybook page. */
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
  screens:["SUB-01"],later:"When the profile's Subscribers tab shows the same list.",near:""},
 {name:"Cover",date:"2026-12-07",what:"The big art at the top of a profile. It fades into the page at its bottom edge. The glass Icon buttons sit on it.",
  why:"Only the profile has a cover.",short:"Only the profile has a cover.",
  screens:["PROF-01","PROF-11","PROF-12","PROF-13","PROF-14","PROF-15","PROF-16"],later:"",near:"",draw:()=>pfCover("cover01")},
 {name:"Subscription line",date:"2026-12-07",what:"One quiet line for a subscriber: \"You subscribe · renews 4 Jan\", with a Manage button.",
  why:"Only the Subscribers tab shows it, for now.",short:"Only the Subscribers tab, for now.",
  screens:["PROF-04"],later:"When another page shows the same line, for example the subscription settings.",near:"",draw:()=>pfSubLine()},
 {name:"Info line",date:"2026-12-07",what:"An icon and one line of text in the About tab: a link, the day the artist joined.",
  why:"Only the About tab uses it.",short:"Only the About tab.",
  screens:["PROF-05"],later:"",near:"",draw:()=>`<div style="padding:var(--unit-2) var(--unit-4)">${pfLine("link","kofimensah.art","text.brand")}${pfLine("user","Joined March 2023")}</div>`},
 {name:"Subscription invite",date:"2026-12-07",what:"A card on your own profile that invites you to open a subscription: a title, one line and a small Button.",
  why:"Only your own profile shows it, and only while you have no subscription.",short:"Only your own profile.",
  screens:["PROF-14"],later:"",near:"",draw:()=>`<div style="padding-bottom:var(--unit-4)">${pffInvite()}</div>`},
 {name:"Picture grid",date:"2026-12-07",what:"Square Pictures, 3 across, with 8 at the sides and 4 between them. Each tile is the real Picture.",
  why:"A layout of Pictures, 3 across, made on the screen. Not reused as one part.",short:"A layout of Pictures, made on the screen.",
  screens:["PROF-01","PROF-02","PROF-03","PROF-04","PROF-11","PROF-12","PROF-13","PROF-14"],later:"",near:"picture",draw:()=>`<div style="width:390px">${pictureGrid(PROFPICS.slice(0,6))}</div>`},
 {name:"Review filter row",date:"2026-12-07",what:"The row over the reviews: \"All plans\" with the count, then a sort button and a filter button.",
  why:"Only the Reviews tab uses it, for now.",short:"Only the Reviews tab, for now.",
  screens:["PROF-06"],later:"When another list of reviews needs the same row.",near:"",draw:()=>pfrBar()},
 /* one grouped entry: the 13 pieces keep their own data-ui names on the screens (pages/63-onboarding-c.js) */
 {name:"Onboarding pieces",date:"2026-12-07",what:"Color field, Shape, Sticker, Wordmark (placeholder), Card fan, Highlight headline, Pill progress, Round next button, Arch picture, Artist bubble, Artist chip, Comment bubble, Crowd chip.",
  why:"Only the onboarding slides use them. The designer kept them at UI level on 2026-12-07.",short:"Only the onboarding slides.",
  screens:["ONB-01","ONB-02","ONB-03","ONB-04"],later:"",near:""},
 /* Analytics (designer, 2026-12-07: yes to all suggestions of the box "New components for Analytics"). Drawn by pages/70-analytics.js and 71-analytics-posts.js */
 {name:"Bar chart",date:"2026-12-07",what:"Bars by week from one baseline, with the value over each bar. This week is violet.",
  why:"Only ANL-04 uses it, and it has no grid or axis like the Chart.",short:"Only ANL-04, and no grid or axis.",
  screens:["ANL-04"],later:"When a second screen needs bars: then it becomes a kind of Chart.",near:"chart",
  draw:()=>`<div style="padding:var(--unit-4)">${card(anBars([286,307,331,360],["Nov 10","Nov 17","Nov 24","This week"],{fmt:v=>"$"+v,h:84}))}</div>`},
 {name:"Funnel",date:"2026-12-07",what:"Steps from views to subscribers: a shorter, deeper violet bar per step, the rate between steps, and the overall rate.",
  why:"Only ANL-06 uses it.",short:"Only ANL-06.",
  screens:["ANL-06"],later:"",near:"chart",
  draw:()=>`<div style="padding:var(--unit-4)">${card(anFunnel([["Views",86200],["Profile visits",9800,"visit the profile"],["Follows",1200,"follow"],["Subscribed",41,"subscribe"]]))}</div>`},
 {name:"Heatmap",date:"2026-12-07",what:"When followers are online: 7 days by 3-hour slots in 5 steps of violet, a ring on the best slot, and a Less to More legend.",
  why:"Only ANL-07 uses it.",short:"Only ANL-07.",
  screens:["ANL-07"],later:"",near:"chart",draw:()=>`<div style="padding:var(--unit-4)">${card(anpHeat(ANP_ACTIVE,[6,6]))}</div>`}];
/* NO NEW PART NEEDED: things that looked like a new part, but are drawn with a part we have. name, date, what, how (the part that does it), screens. */
const UINOPART=[
 {name:"Who can see line",date:"2026-12-07",what:"On New post: one quiet line with a small globe or lock, \"Everyone can see this\". A tap opens the post settings.",
  how:"The small quiet Button with an icon: a globe, or a lock.",screens:["NEW-01","NEW-08","NEW-03","NEW-02","NEW-04","NEW-10","NEW-05","NEW-07","NEW-09"]}];
