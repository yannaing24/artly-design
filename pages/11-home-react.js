/* Box "Home", more screens: what happens when the user likes, reposts, saves, opens the more menu, reports, or opens a picture.
   Where they sit (lines Repost, Save, More menu, Open a picture; group Edge cases) is written in the map in 10-home.js. */
/* the top of Home with one post on top; over: a sheet or a toast */
/* HOME-17 is a page, not a part (designer, 2026-12-06): one picture on the whole screen. It is built from real parts: the soft Icon button to close, the count of Media, the Action pills, the save button. */
const viewerPage=(pic,count,actions)=>`<div class="dr-col">${sb("text.default")}<div class="dr-vtop">${ibtn("close","soft")}${mcount(count)}<span class="dr-sp"></span></div><div class="dr-vpic"><img src="${IMG[pic]}" alt=""></div><div class="dr-actions dr-vbot">${actions}</div></div>`;
const reactScreen=(first,over="")=>homeScreen(`${homeTop(0)}<div class="feed">${first}${post(POSTS.two)}</div>`,over);
sheetScreens("home",[
flowScreen("HOME-11","Home, a post that is not liked",[
  "Tap like: it turns on as on HOME-01 and the count goes up by one. Tap again: off.",
  "Tap the comment pill: the Post page (POST-01)."],
 reactScreen(post({...POSTS.one,liked:0,counts:[24,7,317]})),"Feed"),
flowScreen("HOME-12","Home, repost menu",[
  "Opens from the repost pill.",
  "Repost shares at once (HOME-13). Quote opens New post with this post attached (not designed).",
  "Tap the dark area: close."],
 reactScreen(post(POSTS.one),bottomSheet(li("repost","Repost","Share it with your followers")+li("pencil","Quote","Add your own words"),"",1)),"Feed"),
flowScreen("HOME-13","Home, after a repost",[
  "The count goes up by one. The toast leaves after a few seconds.",
  "Tap the pill again: undo the repost (not designed)."],
 reactScreen(post({...POSTS.one,reposted:1,counts:[24,8,318]}),atTop(toast("Reposted"))),"Feed"),
flowScreen("HOME-14","Home, after save",[
  "Tap the bookmark: saved. Tap again: not saved.",
  "View opens the saved posts (not designed)."],
 reactScreen(post({...POSTS.one,saved:1}),atTop(toast("Saved","View"))),"Feed"),
flowScreen("HOME-15","Home, the more menu",[
  "Opens from the three dots of a post.",
  "Not interested, Mute and Block hide posts and show a toast with Undo (not designed).",
  "Report post opens HOME-16. Share opens the share sheet of the phone."],
 reactScreen(post(POSTS.one),bottomSheet(li("eyeOff","Not interested")+li("userAdd","Follow @kofidraws")+li("mute","Mute @kofidraws")+li("block","Block @kofidraws")+li("flag","Report post","","","default","danger")+li("link","Copy link")+li("share","Share"),"",1)),"Feed"),
flowScreen("HOME-16","Home, report a post",[
  "Tap a reason: the report is sent, with a thank you toast (not designed).",
  "Something else opens a text field (not designed)."],
 reactScreen(post(POSTS.one),bottomSheet(drSheetNote("Why do you report it? The artist will not know it was you.")+["Spam","Stolen art","Harmful or hateful","Something else"].map(s=>li("",s,"",ic("chevron","listItem.icon","s"))).join(""),"Report this post",1)),"Feed"),
flowScreen("HOME-17","A picture on the whole screen",[
  "Opens from a tap on a picture. Swipe sideways: the next picture. Close or swipe down: back to the feed.",
  "The count shows the place and the total, like 1/10. It is the count of the Media part.",
  "The page is surface.default: there is no pure black token."],
 screen(viewerPage("art02","1/2",`${apill("comment",61)}${apill("repost",4)}${apill("like",142)}<span class="dr-end"></span>${ibtn("bookmark","soft","default","sm")}`)))]);
