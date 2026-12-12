/* THE BASELINE OF THE PARTS, third time (version 0.1.1, 2026-12-07). The designer: "you can remove all the badges from screen sheet and then storybook because everything we're gonna make is new things."
   These are the part notes of the New post parts (Radio, Media choice, the Text field area, the danger and quiet Button, the Top bar word, the media picker of Bottom sheet).
   0.1.1 is a baseline version (release/versions.js): its notes are history. They stay readable on the Changes page and in the "History" of each page, but show no badge.
   The field for:"newpost" stays: the box "New components for New post" on the screen sheet reads it.
   DO NOT ADD NEW NOTES HERE. A new or changed part gets its note in a file of its feature, with v "0.2.0" (in review): then its badge shows. */
/* from 0.2.0-newpost-atoms.js */
CHANGES.push({"v":"0.1.1","kind":"new","page":"radio","for":"newpost","what":"New part: the round mark for one choice out of a few. A ring, or a violet disc with a light check when chosen."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"textfield","for":"newpost","what":"New kind: area, plain text with no fill for writing a post. Tags (#word) are violet. The pill kind did not change."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"button","for":"newpost","what":"Two new looks with no fill: danger (red text, for Discard) and quiet (gray text, for the \"Who can see\" line)."});
/* from 0.2.0-newpost-molecules.js */
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","for":"newpost","what":"A second kind: a word at the start (Cancel), a title or none, and a small Button at the end (Post). The page now shows two kinds: Icon and Word."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","for":"newpost","area":"color","variant":"Word","token":"topBar.action.text.default","after":"text.default","what":"New token: the word at the start, at rest."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","for":"newpost","area":"color","variant":"Word","token":"topBar.action.text.pressed","after":"text.subtle","what":"New token: the word at the start, while it is pressed."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"topbar","for":"newpost","area":"type","variant":"Word","what":"The word is type.body.lg."});
CHANGES.push({"v":"0.1.1","kind":"new","page":"mediachoice","for":"newpost","what":"New part: one tile of a picker grid. A picture or a video that can be chosen: a ring in the corner, or a violet line and a disc with its number. A video shows its length."});
CHANGES.push({"v":"0.1.1","kind":"changed","page":"bottomsheet","for":"newpost","what":"New content on its page: the media picker. A sheet with a title, a grid of Media choice tiles and a wide Button. The sheet itself did not change."});
