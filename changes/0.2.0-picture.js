/* Change notes of the Artist profile, version 0.2.0 (in review): the picture of a post is its own atom, Picture (one block, three states); the picture grid is UI level; Plan card is one block.
   The designer (2026-12-07): a variant block is a different kind of the same part; states and on/off options are pickers inside the block.
   for:"profile" says the part was made or changed for the Artist profile. The fields are explained at the top of engine/release-start.js. */
CHANGES.push({"v":"0.2.0","kind":"new","page":"picture","for":"profile","what":"New part: one square picture of a post. One block, states default / pressed / locked (for subscribers: blurred and dark, with a lock). Its tokens are picture.* (they were pictureGrid.tile.*)."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"uilevel","for":"profile","what":"Picture grid is now UI level: a layout of Pictures."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"plancard","for":"profile","what":"1 block, with Most popular and All plans row pickers, in place of 3 blocks."});
