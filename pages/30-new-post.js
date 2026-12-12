/* Box "New post": from the + button on Home until the post shows in the feed. EVERY New post screen has one layout, drawn by newPost() (designer, 2026-12-07: the X style look, "make these are align").
   Every piece is a real part now: Top bar (a word at the start), Button (primary, quiet, danger), Avatar, Text field (area), Media (editing), Icon button, Bottom sheet, List item, Switch, Radio, Media choice.
   Two pieces are UI level (page layout made of real parts, marked data-ui): the typing area with the avatar, and the tool row. Only the phone's keyboard is a plain block (drKeyboard). */
const NEWTEXT="Big wave, small boats. Woodblock print, scanned.",NEWTAGS=["woodblock","ocean"],NEWPICS=["art07","art05"];
/* newPost({text, tags, pics, locked, kb, over}): one New post screen.
   - Top bar: "Cancel" at the start, the small Post button at the end. Post is on when there is text or a picture (text alone is enough), else off.
   - Mina's avatar, and beside it the placeholder or the typed text. Under the text, in line with it, the picked pictures (the real Media part, editing). No Add tile: pictures come from the picture tool.
   - At the bottom, the same on every screen: the who-can-see line (locked: 1 after Subscribers only), then the tool row. kb: 1 the keyboard is open and they sit on it; 0 they sit at the bottom of the screen.
   - over: a Bottom sheet on top. */
/* UI LEVEL (designer, 2026-12-07; not components, marked data-ui; the list: components/90-kept-at-ui-level.js):
   - Typing area with avatar: the real Avatar, and beside it the real Text field in its "area" kind; under the text, in line with it, the picked pictures (the real Media part, editing).
   - Tool row: three plain Icon buttons (picture, camera, tag) under a thin line. end: 1 when the keyboard is closed and the row sits at the bottom of the screen. */
const newCompose=(text,tags,pics,kb)=>`<div class="ul-compose" data-ui="Typing area with avatar">${avatar(PEOPLE[0].av,"md")}<div class="ul-compose-b">${tarea(text?text+(tags.length?" "+tags.map(x=>"#"+x).join(" "):""):"",kb?"focus":text?"filled":"default")}${pics.length?media(pics,null,0,1):""}</div></div>`;
const newTools=end=>`<div class="ul-toolrow${end?" end":""}" data-ui="Tool row"${t({bd:"border.soft"})}>${["image","camera","tag"].map(n=>ibtn(n,"plain","default","sm")).join("")}</div>`;
/* who can see the post: no new part, it is the small quiet Button with a globe, or with a lock after "Subscribers only". A tap opens the post settings (NEW-04). */
const newWho=locked=>`<div class="ul-who-line">${btn("quiet",locked?"Only subscribers can see this":"Everyone can see this","default","","sm",locked?"lock":"globe")}</div>`;
const newPost=(o={})=>{const {text="",tags=[],pics=[],locked=0,kb=0,over=""}=o,can=!!(text||pics.length);
 return screen(`<div class="dr-col">${sb("text.default")}${topbar("",{word:"Cancel"},btn("primary","Post",can?"default":"disabled","","sm"))}<div class="dr-grow">${newCompose(text,tags,pics,kb)}</div>${newWho(locked)}${newTools(!kb)}${kb?drKeyboard():""}</div>${over}`)};
/* the post that is being made on NEW-02: HOME-21 shows the same post in the feed */
const NEWPOST={text:NEWTEXT,tags:NEWTAGS,pics:NEWPICS};
/* Mina's new post, as it shows in the feed */
const MYPOST={who:PEOPLE[0],time:"now",text:NEWTEXT,tags:NEWTAGS,pics:NEWPICS,counts:["","",""]};
/* the sheet "Post settings": who can see the post (two choices), then two switches. One sheet for all settings: picked by the assistant, not confirmed by the designer yet. */
const newSettings=locked=>bottomSheet(drSheetNote("Who can see this")+li("globe","Everyone","Anyone on Artly can see this post",radio(!locked))+li("lock","Subscribers only","Only people who subscribe to you can see it",radio(locked))+li("comment","Allow comments","",sw(1))+li("pencil","Work in progress","Adds a WIP label to the post",sw(0)),"Post settings",1);
SHEET.push({id:"newpost",title:"New post",sub:"From the + button on Home until the post shows in the feed.",
 lines:[{title:"Make a post",from:"HOME-01",steps:[["NEW-01","tap +"],["NEW-08","type"],["NEW-03","tap the picture tool"],["NEW-02","tap Add 2"],["NEW-06","tap Post"],["HOME-21","the post is sent"]],
  branches:[{at:"NEW-02",label:"tap the line with the globe",steps:["NEW-04",["NEW-10","choose Subscribers only"]]}]}],
 groups:[{title:"Edge cases",screens:["NEW-05","NEW-07","NEW-09"]}],
 screens:[
flowScreen("NEW-01","New post, just opened",[
  "Opens from the + button in the nav bar. The keyboard is up at once. Post is off: there is nothing to post yet.",
  "The avatar is back in the typing area on purpose, as on X. The designer picked this look over three other variants on 2026-12-07.",
  "Cancel closes (it asks first when there is something to lose, NEW-05). The line with the globe opens the post settings (NEW-04). The tools: add pictures (NEW-03), camera, add a tag."],
 newPost({kb:1})),
flowScreen("NEW-08","New post, typing",[
  "Tags are typed as #words and turn violet.",
  "Post is on as soon as there is text or a picture. Text alone is enough."],
 newPost({text:NEWTEXT,tags:NEWTAGS,kb:1})),
flowScreen("NEW-03","New post, picking pictures",[
  "Opens from the picture tool. Tap a picture or a video: it is chosen and gets a number. The number is its place in the post. A video shows its length.",
  "The button counts the chosen ones. There is no limit on pictures.",
  "The first time, the phone asks if Artly may see the pictures."],
 newPost({text:NEWTEXT,tags:NEWTAGS,over:bottomSheet(mediaChoices(["art07","art05","art01","art02","art04","art06","art09","art10","art11"].map((k,i)=>mediaChoice(k,{on:i<2,n:i+1,time:i==4?"0:24":""})).join(""))+`<div class="dr-sheet-f">${btn("primary","Add 2","default","","wide")}</div>`,"Your pictures and videos")})),
flowScreen("NEW-02","New post, text and pictures",[
  "Picked pictures show as they will in the feed: two or more are one row that scrolls sideways. The x on a picture takes it away; the small label counts them.",
  "The keyboard is closed after picking. A tap on the text opens it again.",
  "Post sends and returns to Home (NEW-06). Cancel asks first (NEW-05)."],
 newPost(NEWPOST)),
flowScreen("NEW-04","New post, post settings",[
  "Opens from the line with the globe. One sheet holds all settings of the post.",
  "A tap on a choice sets it at once; so do the switches. Everyone is the start value. Tap the dark area: close.",
  "Not decided: can a user with no subscription of their own pick Subscribers only?"],
 newPost({...NEWPOST,over:newSettings(0)})),
flowScreen("NEW-10","New post, for subscribers only",[
  "After Subscribers only is chosen and the sheet is closed, the line says so, with a lock.",
  "The post will be locked in the feed, as on HOME-02."],
 newPost({...NEWPOST,locked:1})),
flowScreen("NEW-05","New post, leaving without posting",[
  "Shown when Cancel is tapped and there is text or a picture. With nothing typed, Cancel just leaves.",
  "Keep editing closes the sheet. Discard throws the post away and returns to Home.",
  "Not decided: a third choice, Save as draft."],
 newPost({...NEWPOST,over:bottomSheet(drSheetNote("Your text and pictures will be lost.")+`<div class="dr-btns">${btn("primary","Keep editing","default","","wide")}${btn("danger","Discard","default","","wide")}</div>`,"Discard this post?")})),
flowScreen("NEW-07","New post, a tall first picture",[
  "Three pictures: the same sideways row as in the feed, each with its own remove button.",
  "The row takes the height of its first picture, 400 at most. The column is narrower than in the feed, so this row is 352 high."],
 newPost({text:"Three new pieces for the spring print set. More soon.",tags:["prints","woodblock"],pics:["art06","art07","art09"]})),
flowScreen("NEW-09","New post, one picture only",[
  "One picture is as wide as the text column and keeps its own shape. This one is tall, so it is cut at 400, the height limit of Media.",
  "No text is needed: a picture alone can be posted, so Post is on."],
 newPost({pics:["art04"]})),
flowScreen("NEW-06","Home, posting",[
  "After Post the user is back on Home at once. The row stays until the post is sent.",
  "If sending fails, the row says so and offers Try again (not designed)."],
 homeScreen(`${homeTop(0)}${progressRow("art07","Posting…")}<div class="feed">${post(POSTS.one)}${post(POSTS.two)}</div>`),"Feed"),
flowScreen("HOME-21","Home, posted",[
  "The new post sits on top of the feed. The toast leaves after a few seconds.",
  "A new post has no counts yet: its pills show only the icon."],
 homeScreen(`${homeTop(0)}<div class="feed">${post(MYPOST)}${post(POSTS.one)}</div>`,atTop(toast("Posted"))),"Feed")]});
