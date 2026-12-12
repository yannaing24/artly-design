/* Box "Home": the feed and everything the user can do on it. This file holds the map of the box (its lines and groups) and the screens of browsing: HOME-01 to HOME-08.
   More screens of this box: 11-home-react.js (HOME-11 to HOME-17) and 12-home-many-pictures.js (HOME-44).
   All screens of this file are built from real parts. */
/* The soft violet light in the top right corner of Home. A page decoration: not a part and not a token (the token engine only holds straight gradients).
   The same four layers as .glowtop in rough/shared.css: core, top spread, right tail, soft blend. The colors follow the tokens: V is plt.violet.strong.1, B is action.brand.strong.default. */
const homeGlow=()=>{const V=n=>`color-mix(in srgb,var(--plt-violet-strong-1) ${n}%,transparent)`,B=n=>`color-mix(in srgb,var(--action-brand-strong-default) ${n}%,transparent)`,
 at="radial-gradient(100% 100% at 100% 0%,",spread=`${at}${V(50)} 0%,${B(26)} 40%,${B(8)} 72%,transparent 100%)`;
 return `<div aria-hidden="true" style="position:absolute;left:0;right:0;top:0;height:250px;pointer-events:none;opacity:.92;background:${at}${V(90)} 0%,${V(50)} 30%,${B(18)} 60%,transparent 100%) top right/170px 120px no-repeat,${spread} top right/262px 80px no-repeat,${spread} top right/72px 172px no-repeat,${at}${B(14)} 0%,${B(6)} 55%,transparent 100%) top right/300px 200px no-repeat"></div>`};
/* the nav bar floats over the feed. Behind it the feed fades into the page color. */
const homeNav=()=>`<div class="dock" style="padding:var(--unit-10) var(--page-padding-x) var(--unit-8);background:linear-gradient(to bottom,transparent,var(--surface-default) 62%)">${navbar(0,1)}</div>`;
/* over: what lies on top of the screen and the nav bar (a sheet, a toast) */
const homeScreen=(inner,over="")=>`<div class="sc ui light themed"${t({bg:"surface.default",fg:"text.default"})}>${inner}${homeNav()}${over}</div>`;
/* the top of Home: corner light, status bar and the tabs. tab: 0 is For you, 1 is Following.
   Rule (designer, 2026-12-06): the corner light shows only while the feed is at the top. A scrolled Home screen has no light: do not use homeTop() or homeGlow() there. */
const homeTop=(tab=0)=>`${homeGlow()}${sb("text.default")}${headerTabs(["For you","Following"],tab)}`;
/* a scrolled feed. Rules (designer, 2026-12-06): the status bar and the tabs stay pinned at the top, on a band in the page color, and the posts scroll under them; and there is no corner light.
   px: how far the feed has moved up. after: what follows the feed. */
const homeScrolled=(px,inner,after="")=>`${sb("text.default")}${headerTabs(["For you","Following"],0,1)}<div class="dr-clip"><div class="feed" style="margin-top:-${px}px">${inner}</div>${after}</div>`;
/* how far the feed of HOME-02 has moved up (SUB-01 and HOME-31 show the same feed). It was 42 while two pictures sat side by side and the locked picture was a square.
   Now the two pictures are a row (284 high) and the locked picture is cut at 400, so the feed sits further up. */
const HOME02PX=212;
/* sample posts of the Following tab. Amara's picture is tall (3:4): at the width of the column it would be 421 high, so Media cuts it at 400. */
const FOLLOWING={
 amara:{who:PEOPLE[5],time:"5h",text:"Portrait with spring flowers. Pastel on paper.",tags:["portrait","pastel"],pics:["art04"],counts:[9,2,87]}};
SHEET.push({id:"home",title:"Home",sub:"The feed, its two tabs, and what the user can do on a post.",
 lines:[
  {title:"Browse",steps:["HOME-01",["HOME-02","scroll down"],["HOME-08","scroll to the end"]]},
  {title:"Following",steps:["HOME-03"]},
  {title:"Repost",from:"HOME-01",steps:[["HOME-12","tap the repost pill"],["HOME-13","tap Repost"]]},
  {title:"Save",from:"HOME-01",steps:[["HOME-14","tap the bookmark"]]},
  {title:"More menu",from:"HOME-01",steps:[["HOME-15","tap the three dots"],["HOME-16","tap Report post"]]},
  {title:"Open a picture",from:"HOME-01",steps:[["HOME-17","tap a picture"]]}],
 groups:[
  {title:"Edge cases",screens:["HOME-04","HOME-05","HOME-06","HOME-07","HOME-11","HOME-44"]}],
 screens:[
{id:"HOME-01",status:"Draft",notes:[
  "Tap a post: the Post page (POST-01). Tap an avatar or a name: the Artist profile. Tap Following: HOME-03.",
  "The + button opens New post (NEW-01). The dot on the bell means unread notifications.",
  "The corner light shows only while the feed is at the top. Once the feed is scrolled, the light is gone (HOME-02). It is a page decoration: not a part and not a token."],
 s:["Home, top of the feed","Feed · surface.default",homeScreen(`${homeGlow()}${sb("text.default")}
 ${headerTabs(["For you","Following"],0)}
 <div class="feed">${post(POSTS.one)}${post(POSTS.two)}</div>`)]},
{id:"HOME-02",status:"Draft",notes:[
  "The feed is scrolled: the status bar and the tabs stay pinned, and the posts scroll under them. No corner light (rule on HOME-01).",
  "Tap a picture: full screen (HOME-17). Tap Subscribe: the subscribe sheet (SUB-01)."],
 /* the feed has moved up by HOME02PX: the top of the first post is under the pinned tabs, and the whole lock message shows above the nav bar */
 s:["Home, scrolled down","Feed · surface.default",homeScreen(homeScrolled(HOME02PX,post(POSTS.two)+post({...POSTS.locked,last:1})))]},
flowScreen("HOME-03","Home, Following",[
  "Only posts from artists the user follows, newest first.",
  "Tap a tag: tag results (not designed)."],
 homeScreen(`${homeTop(1)}<div class="feed">${post(POSTS.text)}${post(FOLLOWING.amara)}</div>`),"Feed"),
flowScreen("HOME-04","Home, Following is empty",[
  "Shown when the user follows nobody.",
  "Find artists opens Search (not designed)."],
 homeScreen(`${homeTop(1)}${inMiddle(emptyState("userAdd","Follow artists to see their art here","",btn("primary","Find artists")))}`),"Feed"),
flowScreen("HOME-05","Home, loading",[
  "First load of the feed. The tabs and the nav bar already work."],
 homeScreen(`${homeTop(0)}<div class="feed">${post({loading:1})}${post({loading:1})}</div>`),"Feed"),
flowScreen("HOME-06","Home, no connection",[
  "Shown when the feed cannot load. Try again loads it once more."],
 homeScreen(`${homeTop(0)}${inMiddle(emptyState("wifiOff","No connection","Check your internet and try again.",btn("secondary","Try again")))}`),"Feed"),
flowScreen("HOME-07","Home, new posts are ready",[
  "Shows when new posts come in while the user reads further down.",
  "Tap the button: go to the top and show the new posts. Then the button goes away."],
 homeScreen(homeScrolled(150,post(POSTS.one)+post(POSTS.two))+atTop(btn("primary","New posts","default","","sm","",avstack(["av3","av4","av6"])),"tabs")),"Feed"),
/* margin-top is the scroll position: the post before it is scrolled away, and the last post shows whole, with its row of two pictures */
flowScreen("HOME-08","Home, the end of the feed",[
  "The last thing in the feed, after every new post is seen.",
  "Not decided: do older posts follow under it?"],
 homeScreen(homeScrolled(590,post(POSTS.one)+post(POSTS.two),emptyState("check","You are all caught up","You have seen all the new posts."))),"Feed")]});
