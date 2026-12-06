/* THE BASELINE OF THE PARTS, version 0.1.1 (2026-12-07). The designer approved every part that was in the storybook on that day, in chat:
   "Every component that is currently on Storybook is okay. So you can remove all the badges right now because we will add new soon."
   These are the part notes written before that day (they were 0.2.0, in review). 0.1.1 is a baseline version (release/versions.js): its notes are history.
   They stay readable on the Changes page and in the "History" of each part page, but they show no "New" or "Changed" badge.
   DO NOT ADD NEW NOTES HERE. A new or changed part gets its note in a file of its feature, with v "0.2.0" (in review): then its badge shows. */
/* from 0.2.0-home.js */
CHANGES.push({"v":"0.1.1","kind":"new","page":"actionpill","for":"home","what":"New part: an icon and a count in a pill. Comment, repost and like, with reposted and liked when they are on."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"headertabs","for":"home","what":"New part: the big text tabs at the top of Home. They stay pinned while the feed scrolls."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"media","for":"home","what":"New part: the pictures of a post. One picture, or multiple pictures in one sideways row, each in its own shape. It can be locked, and it has an editing look for New post."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"post","for":"home","what":"New part: one post of the feed. Text only or with pictures, locked, loading; liked, reposted, saved."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"toast","for":"home","what":"New part: a short message at the top of the screen, with one action word at most."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"bottomsheet","for":"home","what":"New part: the container that comes up from the bottom. What is inside can be replaced."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"emptystate","for":"home","what":"New part: an icon, a title, a small line and a Button, for an empty list, an error or the end of a list."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"progressrow","for":"home","what":"New part: a slim row with a line that fills while a post is sent. It has no fill of its own: it sits on the page color."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"avatar","for":"home","what":"Now a photo, or two initials for a person with no photo. Three sizes as tokens, and a stack with a ring."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"button","for":"home","what":"Now fully round, in two sizes (md and sm). It can show an icon or a stack of avatars before the label."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"iconbutton","for":"home","what":"Now round, in four looks (soft, plain, glow, glass) and four sizes, with an active state that shows the filled icon."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"badge","for":"home","what":"It can show an icon before the text. Padding is 4 and 8, and the text on the brand kind is light."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"navbar","for":"home","what":"Now a floating pill with four icon tabs and no labels, and the glowing + button next to it."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"listitem","for":"home","what":"New danger look: the row in the error color, for Report."});
/* from 0.2.0-media-shapes.js */
CHANGES.push({"v":"0.1.1","kind":"changed","page":"media","for":"home","area":"spacing","what":"A picture keeps its own shape. Only its height is limited: 400 at most, and a taller picture is cut. The fixed shapes 4:5, 1:1 and 16:9 are gone."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"media","for":"home","area":"spacing","variant":"Multiple pictures","what":"Two or more pictures are always one row that scrolls sideways. The row height comes from its first picture. The kind with two squares side by side is gone."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"media","for":"home","area":"spacing","token":"media.gap","before":"unit.1","after":"removed","what":"Token removed: only the two pictures side by side used it."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"media","for":"home","variant":"One picture","what":"The page now has two kinds: one picture and multiple pictures. Locked is a state and editing is an option."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"post","for":"home","what":"Post no longer sets the shape of a picture: Media takes it from the picture. Two pictures are now a row, like every post with multiple pictures."});
/* from 0.2.0-part-states.js */
CHANGES.push({"v":"0.1.1","kind":"changed","page":"navbar","for":"home","what":"The page shows the whole bar, then the three states of a nav item: default, pressed and active. Which tab is active is a pick, not a variant."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"navbar","for":"home","token":"navBar.item.bg.pressed","after":"action.neutral.subtle.pressed","what":"New token: the fill of a pressed nav item."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"navbar","for":"home","token":"navBar.icon.pressed","after":"icon.muted","what":"New token: the icon of a pressed nav item. Same color as default: every state names its own token."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"headertabs","for":"home","what":"The page shows the row, the pinned row, then the two states of a tab: default and active. Which tab is active is a pick, not a variant."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"actionpill","for":"home","what":"The page shows the pill, then Reposted and Liked. Comment, repost and like are one pill with another icon: a pick, not three variants."});
/* from 0.2.0-starter-parts.js */
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","what":"Its icon buttons are now the round soft Icon button, 44 in size."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"switch","what":"The knob is white, on and off."});
