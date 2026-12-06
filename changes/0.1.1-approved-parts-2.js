/* THE BASELINE OF THE PARTS, second time (version 0.1.1, 2026-12-07, later the same day). The designer approved again everything that was in the storybook:
   "I think everything that is in the storybook is fine. So you can remove all the badges because we're gonna add some new components".
   These are the part notes written after the first baseline: the Post parts (Verified badge, Text field, Comment, Subscribe teaser, the Top bar rework, new looks of Button and Icon button)
   and the page "Kept at UI level". 0.1.1 is a baseline version (release/versions.js): its notes are history. They stay readable on the Changes page and in the "History" of each page,
   but they show no "New" or "Changed" badge. DO NOT ADD NEW NOTES HERE. A new or changed part gets its note in a file of its feature, with v "0.2.0" (in review): then its badge shows. */
/* from 0.2.0-kept-at-ui-level.js */
CHANGES.push({"v":"0.1.1","kind":"new","page":"uilevel","what":"New page: what stays at UI level and is not a component, with the reason. Today: Artist row, Section header, Opened post, Reply bar."});
/* from 0.2.0-post-atoms.js */
CHANGES.push({"v":"0.1.1","kind":"new","page":"verifiedbadge","for":"post","what":"New part: the small violet badge with a light check, next to a name. Two sizes, 16 and 20. It was a piece of Post before."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"textfield","for":"post","what":"New part: one line of text in a pill, for \"Add a comment…\". States: default, focus and filled."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"button","for":"post","what":"Two new looks: white (Follow on the Post page) and soft (soft violet, the small Subscribe)."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"iconbutton","for":"post","what":"New brand look: a violet fill, for the send button when there is text."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"post","for":"post","what":"The verified badge is now its own part, Verified badge. Post lost its two badge tokens (post.icon.badge, post.icon.badge.check)."});
/* from 0.2.0-post-molecules.js */
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","for":"post","what":"Reworked to the look of the approved screens: the title in the middle, a plain Icon button at the start, and at the end a plain Icon button, a small Button, or nothing."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","for":"post","area":"spacing","token":"topBar.padding.x","before":"unit.4","after":"unit.3","what":"12 at the sides. Height is 52 now (it was 56)."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","for":"post","area":"type","what":"The title is in the middle, at weight 600 (it was at the start, at weight 700)."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"comment","for":"post","what":"New part: one comment under a post. Avatar, name with an optional Verified badge, handle and time, a more button, the text, then a like with its count and Reply. A liked comment shows a filled rose heart."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"subscribeteaser","for":"post","what":"New part: the subscribe line under a post. Small blurred pictures with a lock, one short line, and a small soft violet Button."});
/* two facts of the New post review (2026-12-06) that had no note of their own: they were told inside the notes of Media and Icon button */
CHANGES.push({"v":"0.1.1","kind":"changed","page":"media","for":"newpost","what":"New option for New post: editing. Every picture gets a small glass remove button, and a small label counts the pictures."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"iconbutton","for":"newpost","what":"New glass look in the smallest size (24), for the remove button on a picture."});
