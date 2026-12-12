/* Box "Artist profile", the small flows: follow and unfollow, the more menu, open a picture, and three edge cases. Rough screens (drafts).
   The box, its map (PROF_LINES, PROF_EDGE) and the drawing of the profile are in 50-profile.js: this file calls them (pfScreen, pfTabs, pfGrid, pfCover, pfAvatar, pfStat) and copies none.
   Real parts: Bottom sheet, List item, Button, Toast, Empty state, Card, Nav bar, Icon button, Avatar (xl). UI level in this file: "Subscription invite" (data-ui). Layout: the .pff- classes at the end of engine/app.css. */
/* the page behind most of these screens: Kofi's profile, top of the page, Posts tab */
const pffKofi=(following,over)=>pfScreen({top:1,tab:0,following,body:pfGrid(PROFPICS),over});
/* the head for ANOTHER person than Kofi (pfHead only draws Kofi with Follow): the same pieces and the same layout classes, with the person, the button, the numbers and the glass buttons given.
   When pfHead takes a person, this can go. The big avatar is the real Avatar xl (pfAvatar): it draws two initials for a person with no photo itself. */
const pffHead=o=>`${pfCover(o.cover)}<div class="pf-over">${sb("text.default")}<div class="pf-btns${o.own?" pff-end":""}">${o.own?ibtn("gear","glass"):ibtn("back","glass")+ibtn("more","glass")}</div></div>
 <div class="pf-head">${pfAvatar(o.who)}${o.btn}</div>
 <div class="pf-info"><h1 class="pf-name">${o.who.name}${o.who.verified?vbadge():""}</h1><div class="pf-handle"${t({fg:"text.subtle"})}>${o.who.handle}</div><p class="pf-bio">${o.bio}</p><div class="pf-stats">${o.stats}</div></div>${o.under||""}`;
const pffScreen=o=>screen(`<div class="pf-page">${pffHead(o)}${pfTabs(o.tab||0)}<div class="pf-body">${o.body||""}</div></div>${o.over||""}`);
/* Subscription invite: a calm block on your own profile that asks you to open a subscription. The real Card with a title, one line and a small soft Button. UI LEVEL (designer, 2026-12-07: only your own profile shows it) */
const pffInvite=()=>`<div class="pff-inv" data-ui="Subscription invite">${card(`<b>Earn from your art</b><small${t({fg:"card.text.subtle"})}>Open a subscription. Fans pay each month for your extra posts.</small>${btn("primary","Open a subscription","default","","sm")}`)}</div>`;
/* an empty message in a tab: the real Empty state with 48 of space above it, so it does not sit right under the tabs (designer, 2026-12-07: "for empty stages, we need a little bit more of margin top") */
const pffEmpty=(icon,title,sub)=>`<div class="pff-empty">${emptyState(icon,title,sub)}</div>`;
/* the nav bar at the bottom of your own profile: the avatar tab is the active one */
const pffNav=()=>`<div class="dock" style="padding:var(--unit-10) var(--page-padding-x) var(--unit-8);background:linear-gradient(to bottom,transparent,var(--surface-default) 62%)">${navbar(3)}</div>`;

sheetScreens("profile",[
flowScreen("PROF-11","Profile, after Follow",[
  "Follow turns into Following at once. The toast leaves after a few seconds.",
  "The follower count goes up by one. Tap Following: PROF-12."],
 pffKofi(1,atTop(toast("You follow Kofi Mensah")))),
flowScreen("PROF-12","Profile, unfollow",[
  "Opens from a tap on Following.",
  "Unfollow: the button is Follow again, no toast. Keep following or a tap on the dark area: close."],
 pffKofi(1,bottomSheet(drSheetNote("His posts will leave your Following feed.")+`<div class="dr-btns">${btn("primary","Keep following","default","","wide")}${btn("danger","Unfollow","default","","wide")}</div>`,"Unfollow Kofi Mensah?"))),
flowScreen("PROF-13","Profile, the more menu",[
  "Opens from the three dots.",
  "Share profile opens the share sheet of the phone. Copy link shows a toast (not designed).",
  "Mute and Block ask first (not designed). Report opens the report sheet, as on HOME-16."],
 pffKofi(0,bottomSheet(li("share","Share profile")+li("link","Copy link")+li("mute","Mute @kofidraws")+li("block","Block @kofidraws")+li("flag","Report","","","default","danger"),"",1))),
flowScreen("PROF-14","Your own profile",[
  "Opens from the avatar tab of the nav bar: no back button, a gear for settings (not designed).",
  "Edit profile takes the place of Follow (the edit page is not designed).",
  "The invite shows only while you have no subscription. Open a subscription starts the set-up (not designed).",
  "Dashboard opens your numbers (ANL-01)."],
 pffScreen({who:PEOPLE[0],own:1,cover:"art12",bio:"Ink and gouache. Sketchbook pages most days.",btn:`<span class="an-own">${btn("primary","Dashboard","default","","sm")}${btn("secondary","Edit profile","default","","sm")}</span>`,
  stats:pfStat("user","86","followers")+pfStat("image","24","posts"),under:pffInvite(),body:pfGrid(["art10","art02","art05","art08","art04","art07"]),over:pffNav()})),
flowScreen("PROF-15","Profile, an artist with no subscription",[
  "No rating chip: the rating is the rating of the subscription.",
  "The four tabs stay. Subscribers and Reviews show one short line each (Reviews: not drawn)."],
 pffScreen({who:PEOPLE[5],cover:"art09",bio:"Character sketches and color studies.",btn:btn("primary","Follow","default","","sm"),
  stats:pfStat("user","2,140","followers")+pfStat("image","64","posts"),tab:1,body:pffEmpty("lock","No subscription yet","Amara has not opened a subscription.")})),
flowScreen("PROF-16","Profile, no posts yet",[
  "A new artist: the Posts tab shows this until the first post.",
  "With no photo the avatar shows two initials. What shows with no cover art is not decided: a sample picture stands in."],
 pffScreen({who:PEOPLE[4],cover:"art11",bio:"New here. Learning to paint light.",btn:btn("primary","Follow","default","","sm"),
  stats:pfStat("user","3","followers")+pfStat("image","0","posts"),body:pffEmpty("image","No posts yet","When Diego posts, the pictures show here.")})),
flowScreen("PROF-17","Post, opened from a picture",[
  "The same page as POST-01. It is drawn here only as the end of this line: the sheet can show a screen again at the start of a line, not at the end.",
  "A tap on a picture of the grid opens the post of that picture. Back returns to the grid, at the same place."],
 postPage())]);
