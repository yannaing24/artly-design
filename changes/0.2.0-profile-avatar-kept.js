/* Change notes of the Artist profile, version 0.2.0 (in review): the big avatar became a size of the real Avatar, and five profile pieces were kept at UI level.
   The designer (2026-12-07): "Basically every suggestion of yours is okay." The fields are explained at the top of engine/release-start.js. */
CHANGES.push({"v":"0.2.0","kind":"changed","page":"avatar","for":"profile","what":"New size xl (92) for the big avatar of a profile, on the edge of the cover. It always has a ring in the page color (avatar.ring), 4 wide, inside the 92."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"avatar","for":"profile","area":"spacing","token":"avatar.xl.size","after":"92px","what":"New token: the size of the xl avatar."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"avatar","for":"profile","area":"type","what":"Initials in the xl avatar are type.heading.lg."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"uilevel","for":"profile","what":"Five pieces of the Artist profile are kept at UI level: Cover, Subscription line, Info line, Subscription invite, Review filter row. Each card now shows the piece."});
