/* Box "New components for Home": the REAL components that were new or changed for Home. It sits beside the "Home" box. Not a flow: it adds no screens.
   The cards are not typed here: the list is read from the change notes (a part note with for:"home" in changes/), see COMPCARDS in engine/sheet/collect.js.
   This file only gives, per part, the developer notes (1 to 3 short lines: kinds and states, the one rule that matters, what it is built from; only what cannot be seen in the picture)
   if the kit drawing does not show it well, a telling drawing (draw), and the one or two screens where the part is seen best (screens; a card never shows more than two).
   A part with no notes here stops the build. */
SHEET.push({id:"homeparts",title:"New components for Home",sub:"The parts that were made or changed for Home. They are in the storybook.",screens:[],beside:"home",
 /* from: the screens that count as Home: its box, every HOME- screen that lives in another box, and NEW-06 (its Progress row sits on the Home feed) */
 comps:{feature:"home",from:["home","HOME-","NEW-06"],cards:{
  "Action pill":{screens:["HOME-01","HOME-13"],notes:["One pill, three actions: comment, repost, like.","States: default, pressed and on. Only repost and like have on: reposted and liked. A pill can have no count."]},
  "Header tabs":{screens:["HOME-01","HOME-02"],notes:["A tab has two states: default and active.","The row stays pinned at the top while the feed scrolls. Pinned, it gets a band in the page color."]},
  "Media":{screens:["HOME-01","HOME-44"],draw:()=>`<div style="width:330px">${media(["art02","art10"])}</div>`,notes:["Two kinds: one picture, and multiple pictures in one row that scrolls sideways.","A picture keeps its shape, at most 400 high. The row takes its height from its first picture.","Locked is a state: blurred, with a lock message and a Button."]},
  "Post":{screens:["HOME-01","HOME-05"],notes:["Kinds: for everyone and subscribers only (locked). States: default and loading (for everyone). Content: text only, one picture, or a row of pictures.","Liked, reposted and saved are passed on: Action pill and Icon button draw them.","Built from Avatar, Verified badge, Icon button, Media and Action pill."]},
  "Toast":{screens:["HOME-13","HOME-14"],notes:["Sits at the top, under the status bar. Goes away by itself after a few seconds.","One action word at the end, at most."]},
  "Bottom sheet":{screens:["HOME-12","HOME-16"],notes:["Only the container: a handle, a title if needed, and room for any content.","Comes up over a dark layer. A tap on the dark layer closes it.","Confirmations use it too: there is no dialog part."]},
  "Empty state":{screens:["HOME-04","HOME-06"],notes:["For an empty list, an error, or the end of a list.","The small line and the Button are optional. Sits in the middle of the free room."]},
  "Progress row":{screens:["NEW-06"],notes:["Shows on top of the feed while a post is sent, then goes away.","It has no fill of its own: it sits on the page color."]},
  "Avatar":{screens:["HOME-01","HOME-02"],notes:["A photo, or two initials when the person has no photo.","Three sizes. Stacked avatars overlap and get a ring."]},
  "Button":{screens:["HOME-02","HOME-04"],notes:["Fully round, two sizes: md and sm.","It can show an icon, or a stack of avatars, before the label.","Height comes from the padding, not from a token."]},
  "Icon button":{screens:["HOME-14","HOME-01"],notes:["Looks made for Home: soft, plain, glow, glass (on a picture). Four sizes.","Active shows the filled icon (a saved bookmark)."]},
  "Badge":{notes:["It can show an icon before the text.","Text on the brand kind is light, so it stays readable."]},
  "Nav bar":{screens:["HOME-01"],notes:["A floating pill with four Nav items and no labels; the fourth is the user's avatar. A flat round + button in the same tint sits beside it.","A tap on a tab opens it and makes it the active one.","The dot on the bell means unread."]},
  "Nav item":{screens:["HOME-01"],notes:["States: default, pressed, active. Only active glows and shows the filled icon.","The last tab holds the user's Avatar. The bell can carry the unread dot."]},
  "List item":{screens:["HOME-16","HOME-15"],draw:()=>`<div style="width:358px">${li("flag","Report post","","","default","danger")}</div>`,notes:["New danger look: the row in the error color, for Report.","States: default and pressed."]}}}});
