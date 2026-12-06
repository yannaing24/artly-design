/* ===== The release: what is new, changed or fixed. The storybook AND the screen sheet read their badges from this one file, so they always agree.
   Real data since 0.2.2 (sample:false in release-end.js). The sample changes of 0.2.1 were removed.
   RULE: every fix gets a line here in the same step as the fix, with the place it happened, so the page can mark that place.
   One line per change:
     kind    "new", "changed" or "fixed"
     page    the storybook page (menu id)        or   screen  the screen ID on the sheet
     area    where on a part page: "color", "spacing", "type" or "radius"
     token   the token that changed (its row gets the mark)
     before, after   the old and the new value
     what    one plain line: what and why
     v       the version the change came in
     for     on a part note, optional: the feature the part was made or changed for ("home", "post", "newpost"). The boxes "New components for ..." on the screen sheet read it.
   LINKS: where the two pages live, so each can open the other. ===== */
/* The change list starts empty. Each file in changes/ adds its own lines, so two features never edit the same file. */
const CHANGES=[];
