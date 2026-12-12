/* Box "Artist profile": the home of one artist, after rough/05-profile.html. Rough screens: Kofi Mensah's profile, seen by Mina.
   Real parts where they exist: Icon button (glass, plain), Top bar, Button, Verified badge, Chip, Card, Avatar, Header tabs (line kind), Picture. The picture grid is UI level.
   What does not exist yet is a DRAFT, drawn here and marked data-draft (a new part) or data-kind (a new kind of a part we have). Drafts are not in the storybook.
   Layout: the .pf- classes at the end of engine/app.css. The small flows are in another file: it adds its screens with sheetScreens("profile",[...]). */

/* ---- THE MAP OF THE BOX. Another file may add to these two lists with a small exact edit: one new line per entry. ---- */
/* the lines (flows) of the box, in order. One entry per line: {title, from, steps:[["ID","label on the arrow"],...], branches}. See pages/00-shared.js. */
const PROF_LINES=[
 {title:"Look at an artist",from:"HOME-01",steps:[["PROF-01","tap a name or an avatar"],["PROF-02","scroll down"]]},
 {title:"Tabs",from:"PROF-01",steps:[["PROF-05","tap About"],["PROF-06","tap Reviews"]]},
 {title:"Subscribe from the profile",from:"PROF-01",steps:[["PROF-03","tap Subscribers"],["PROF-04","tap Subscribe, then pay (SUB-01)"]]},
 {title:"Follow",from:"PROF-01",steps:[["PROF-11","tap Follow"],["PROF-12","tap Following"]]},   /* the screens of these three lines: 51-profile-flows.js */
 {title:"More menu",from:"PROF-01",steps:[["PROF-13","tap the three dots"]]},
 {title:"Open a picture",from:"PROF-01",steps:[["PROF-17","tap a picture"]]},
];
/* the screen IDs of the edge cases. They show in a tinted group "Edge cases". Empty: no group is drawn. */
const PROF_EDGE=[
 "PROF-14","PROF-15","PROF-16",   /* your own profile, no subscription, no posts: 51-profile-flows.js */
];

/* ---- sample content ---- */
const PROF=PEOPLE[1];   /* Kofi Mensah */
const PROFBIO="Painting quiet places that do not exist. Brush packs and process videos for subscribers.";
const PROFPICS=["art01","art11","art06","art12","art09","art07","art04","cover01","art10","art02","art05","art08","art01","art11","art06"];
/* the subscriber-only posts, and the long text of About */
const PROFSUBPICS=["art08","art10","art05","art02","art12","art04","art07","art09","art11"];
const PROFABOUT="I paint places I would like to walk through: forests, coasts and towers that do not exist. I work digitally, mostly at night. Subscribers get my brush packs, layered files and one process video a week.";
/* an artist can have several plans. The profile shows the popular one (pop) and a way to browse the others. */
const PROFPLANS=[{name:"Sketch",price:3,line:"Subscriber-only posts",perks:["Subscriber-only posts"]},
 {name:"Studio",price:5,pop:1,line:"Posts, brush packs, process videos",perks:["Subscriber-only posts","Brush packs","Process videos"]},
 {name:"Atelier",price:12,line:"All of Studio, a monthly critique, a print discount",perks:["All of Studio","A monthly critique","A print discount"]}];
const PROFPOP=PROFPLANS.find(p=>p.pop);

/* ---- drafts of this feature (not in the storybook) ---- */
/* Cover: the big art at the top. It fades into the page at its bottom edge, and has a soft shade at the top for the status bar. UI LEVEL (designer, 2026-12-07: only the profile has a cover) */
const pfCover=pic=>`<div class="pf-cover" data-ui="Cover"><img src="${IMG[pic]||pic}" alt=""></div>`;
/* the big avatar of a profile: the real Avatar, size xl (92, with a ring in the page color). It draws two initials for a person with no photo. */
const pfAvatar=p=>avatar(p,"xl");
/* Number chips: followers, posts, and the rating of the subscription with a star. Each is the real Chip with an icon and a number inside. */
const pfStat=(icon,n,word="",tok="icon.subtle")=>chip(`<span class="pf-stat">${ic(icon,tok,"s")}<b>${n}</b>${word?`<span${t({fg:"text.subtle"})}>${word}</span>`:""}</span>`);
const pfStats=()=>`<div class="pf-stats">${pfStat("user","12.4K","followers")}${pfStat("image","318","posts")}${pfStat("starFill","4.8","","plt.amber.strong.1")}</div>`;
/* The tabs: the real Header tabs, line kind (2026-12-07). Subscribers has a small lock. on: the open tab, 0 to 3. pin: 1 when they are pinned under the top bar. Not pinned, they sit 16 under the name block (.pf-tabs). */
const PROFTABS=["Posts","Subscribers","About","Reviews"];
const pfTabs=(on=0,pin=0)=>{const h=headerTabs(PROFTABS,on,pin,{kind:"line",lock:1});return pin?h:`<div class="pf-tabs">${h}</div>`};
/* Picture grid: square Pictures in three columns (.pgrid in engine/app.css). UI LEVEL (designer, 2026-12-07: a layout of Pictures made on the screen, not one part). Each tile is the real Picture.
   pictureGrid(pictures, o). pictures: keys of IMG, or addresses. o.lock: 1 draws every tile locked. o.press: the place of a tile that is pressed. o.states: one state per tile, when they differ. */
const pictureGrid=(pics,o={})=>`<div class="pgrid" data-ui="Picture grid">${pics.map((k,i)=>picture(k,o.states?o.states[i]||"default":o.lock?"locked":i==o.press?"pressed":"default")).join("")}</div>`;
/* The grid of the profile. lock: 1 draws every tile locked (subscriber-only posts, seen by someone who does not subscribe). */
const pfGrid=(pics,lock=0)=>pictureGrid(pics,{lock});

/* Subscription line: one quiet line for a subscriber, with the day it renews and a Manage action (the real ghost Button). UI LEVEL (designer, 2026-12-07: only the Subscribers tab, for now) */
const pfSubLine=()=>`<div class="pf-subline" data-ui="Subscription line"${t({bd:"border.soft"})}>${ic("check","icon.brand")}<span${t({fg:"text.subtle"})}><b${t({fg:"text.default"})}>You subscribe</b> · renews 4 Jan</span>${btn("ghost","Manage","default","","sm")}</div>`;
/* a small label over a block of a tab */
const pfLabel=s=>`<div class="pf-label"${t({fg:"text.subtle"})}>${s}</div>`;
/* Info line: an icon and one line of text (a link, the day the artist joined). UI LEVEL (designer, 2026-12-07: only the About tab) */
const pfLine=(icon,s,tok="text.default")=>`<div class="pf-line" data-ui="Info line">${ic(icon,"icon.subtle")}<span${t({fg:tok})}>${s}</span></div>`;
/* the About tab: the long text, the style labels and the tools as real Chips, then the link and the day the artist joined */
const pfAbout=()=>`<div class="pf-about"><p class="pf-text">${PROFABOUT}</p>${pfLabel("Style")}<div class="pf-chips">${["Fantasy","Digital","Landscape"].map(s=>chip(s)).join("")}</div>${pfLabel("Tools")}<div class="pf-chips">${["Procreate","Photoshop"].map(s=>chip(s)).join("")}</div>${pfLabel("More")}${pfLine("link","kofimensah.art","text.brand")}${pfLine("user","Joined March 2023")}</div>`;

/* ---- the plan card of the Subscribers tab (PROF-03). Chosen by the designer on 2026-12-07 (it was variant A). Real parts since 2026-12-07: Plan card and Button glow (components/4C-plancard.js, 11-button.js). ---- */
/* the card of the popular plan with the row to all plans under it: the real Plan card, with Most popular and All plans row on */
const pfPlanCard=()=>`<div class="pf-pitch">${planCard(PROFPOP,PROFPLANS)}</div>`;

/* ---- the pieces of the page ---- */
/* the head of the profile, at the top of the page: cover, glass buttons, avatar and Follow, name, handle, bio, numbers. following: 1 draws the quiet "Following" button. */
const pfHead=(following=0)=>`${pfCover("cover01")}<div class="pf-over">${sb("text.default")}<div class="pf-btns">${ibtn("back","glass")}${ibtn("more","glass")}</div></div>
 <div class="pf-head">${pfAvatar(PROF)}${following?btn("secondary","Following","default","","sm"):btn("primary","Follow","default","","sm")}</div>
 <div class="pf-info"><h1 class="pf-name">${PROF.name}${vbadge()}</h1><div class="pf-handle"${t({fg:"text.subtle"})}>${PROF.handle}</div><p class="pf-bio">${PROFBIO}</p>${pfStats()}</div>`;
/* the page scrolled down: the status bar, the real Top bar with the name, and the tabs pinned under it */
const pfPinned=(tab=0)=>`${sb("text.default")}${topbar(PROF.name,"back","more")}${pfTabs(tab,1)}`;
/* one profile screen. o.tab: the open tab (0 Posts, 1 Subscribers, 2 About, 3 Reviews). o.top: 1 shows the top of the page with the cover (else the page is scrolled: tabs pinned).
   o.body: what the open tab shows. o.following: the Follow button is "Following". o.over: a sheet or a toast on top. */
const pfScreen=o=>screen(`<div class="pf-page">${o.top?pfHead(o.following)+pfTabs(o.tab||0):pfPinned(o.tab||0)}<div class="pf-body">${o.body||""}</div></div>${o.over||""}`);

SHEET.push({id:"profile",title:"Artist profile",sub:"The home of one artist: who they are, what they make, and their subscription. Rough screens.",
 lines:PROF_LINES,
 groups:[...(PROF_EDGE.length?[{title:"Edge cases",screens:PROF_EDGE}]:[])],
 screens:[
flowScreen("PROF-01","Profile, Posts tab",[
  "Opens from a tap on an artist's name or avatar. Back returns to where the user came from.",
  "Follow turns into Following. A tap on a picture opens its post (POST-01).",
  "No bar at the bottom: Subscribe lives under the Subscribers tab."],
 pfScreen({top:1,tab:0,body:pfGrid(PROFPICS.slice(0,9))})),
flowScreen("PROF-02","Profile, scrolled",[
  "When the cover has scrolled away, a slim top bar with the name comes in and the tabs stay pinned under it.",
  "The grid loads more pictures as the user scrolls."],
 pfScreen({tab:0,body:pfGrid(PROFPICS)})),
flowScreen("PROF-03","Profile, Subscribers tab",[
  "Seen by someone who does not subscribe. The card shows the popular plan; Subscribe opens the subscribe sheet for it (SUB-01).",
  "\"See all 3 plans\" opens the other plans (not designed yet).",
  "The subscriber-only posts show blurred with a lock. A tap on one opens the same sheet."],
 pfScreen({tab:1,body:pfPlanCard()+pfGrid(PROFSUBPICS,1)})),
flowScreen("PROF-04","Profile, Subscribers tab, subscribed",[
  "After paying, the block with the price is gone and the pictures are sharp. A tap on one opens its post.",
  "Manage opens the subscription settings (not designed)."],
 pfScreen({tab:1,body:pfSubLine()+pfGrid(PROFSUBPICS)})),
flowScreen("PROF-05","Profile, About tab",[
  "The long text, the style labels and the tools. A tap on a label opens posts with that label (not designed).",
  "The link opens in the phone's browser."],
 pfScreen({tab:2,body:pfAbout()}))
/* PROF-06, the Reviews tab, is drawn in pages/53-profile-reviews.js (after reference 04). That file adds the screen to this box with sheetScreens. */
]});
