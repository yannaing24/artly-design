/* Change notes of the molecules of the New post feature, version 0.2.0 (in review): the parts the designer confirmed for the storybook.
   The fields are explained at the top of engine/release-start.js. The screens still draw the drafts until the next step. */
/* Top bar: a second kind, with a word at the start */
CHANGES.push({"v":"0.2.0","kind":"changed","page":"topbar","for":"newpost","what":"A second kind: a word at the start (Cancel), a title or none, and a small Button at the end (Post). The page now shows two kinds: Icon and Word."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"topbar","for":"newpost","area":"color","variant":"Word","token":"topBar.action.text.default","after":"text.default","what":"New token: the word at the start, at rest."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"topbar","for":"newpost","area":"color","variant":"Word","token":"topBar.action.text.pressed","after":"text.subtle","what":"New token: the word at the start, while it is pressed."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"topbar","for":"newpost","area":"type","variant":"Word","what":"The word is type.body.lg."});
/* Media choice: the draft "Picture choice" of NEW-03 is a real part now */
CHANGES.push({"v":"0.2.0","kind":"new","page":"mediachoice","for":"newpost","what":"New part: one tile of a picker grid. A picture or a video that can be chosen: a ring in the corner, or a violet line and a disc with its number. A video shows its length."});
/* Bottom sheet: the media picker as one more content */
CHANGES.push({"v":"0.2.0","kind":"changed","page":"bottomsheet","for":"newpost","what":"New content on its page: the media picker. A sheet with a title, a grid of Media choice tiles and a wide Button. The sheet itself did not change."});
