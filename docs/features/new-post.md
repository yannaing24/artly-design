# New post

| | |
|---|---|
| **Status** | Every New post screen is drawn in the one look the designer picked on 2026-12-07 (X style). Draft screens with some draft pieces; three picks by the assistant wait for the designer (see Open questions). Not approved in a ticket |
| **Screens** | `NEW-01` (just opened), `NEW-08` (typing), `NEW-03` (picking pictures), `NEW-02` (text and pictures), `NEW-04` (post settings), `NEW-10` (for subscribers only), `NEW-06` (posting, back on Home), then `HOME-21` (posted). Edge cases: `NEW-05` (leaving without posting), `NEW-07` (a tall first picture), `NEW-09` (one picture only). Rough: `rough/03-new-post.html` |
| **Last change** | 2026-12-07 |

## Purpose
An artist uploads art. This is how all content enters Artly, both free posts and subscriber-only posts.

## Concept
As simple as writing a post on X: type, add pictures, post. Tags are typed in the text, not picked from a list. The choices that matter (who can see it, comments, work in progress) are not on the page: one quiet line says who can see the post, and a tap on it opens one sheet with all settings.

## Who uses it
Artists. Any user can post, so every user is a possible artist.

## User flow
1. The user taps the glowing **+** button in the nav. The screen opens with the keyboard up (`NEW-01`).
2. They type the text. A word that starts with # becomes a tag (`NEW-08`).
3. They tap the picture tool and choose pictures in the picker, as many as they like (`NEW-03`). The pictures show under the text; the x on a picture takes it away (`NEW-02`).
4. They can tap the line "Everyone can see this". The sheet "Post settings" opens (`NEW-04`): who can see the post, comments on or off, work in progress. After "Subscribers only" the line reads "Only subscribers can see this" (`NEW-10`).
5. They tap **Post**. The screen closes, Home shows "Posting…" (`NEW-06`), then the post is on top of the feed (`HOME-21`).
6. **Cancel** closes the screen. With text or a picture it asks first (`NEW-05`).

## What is on the screen
Every New post screen has the same layout (one helper, `newPost()` in `pages/30-new-post.js`), and every piece is a real part now:
- **Top bar** (its "word" kind): the word "Cancel" at the start, and the small violet **Post** Button at the end.
- **Typing area with avatar** (UI level, `data-ui`): the real Avatar at the left, and beside it the Text field in its "area" kind: the hint "What's new?" when empty, or the typed text with tags in violet. The avatar is back on purpose, as on X.
- **Pictures:** under the text and in line with it. The real Media part in its editing look: one picture, or one row for two or more; a small glass remove button on each; a small label "N pictures". There is no Add tile: pictures come from the picture tool.
- **At the bottom, the same on every screen:** the small quiet Button with a globe, "Everyone can see this" (with a lock: "Only subscribers can see this"), and the **Tool row** (UI level, `data-ui`): three plain Icon buttons under a thin line: picture, camera, tag. With the keyboard open they sit on the keyboard; with it closed they sit at the bottom of the screen.
- **Sheets** (the real Bottom sheet): the media picker "Your pictures and videos" (`NEW-03`): a grid of Media choice tiles, one of them a video with its length, and a wide Button; "Post settings" (`NEW-04`): "Who can see this" with two List items and a Radio each (Everyone, Subscribers only), then "Allow comments" and "Work in progress" with a Switch; "Discard this post?" (`NEW-05`): "Keep editing" and the danger Button "Discard".
- Only the phone's keyboard is a plain gray block. It is not a part.

## Rules and states
- **Post is on when there is text or a picture.** Text alone is enough; a picture alone too (`NEW-09`). With nothing, it is off (`NEW-01`).
- There is no limit on the number of pictures in one post.
- **The rule of Media:** a picture keeps its own shape. Only its height is limited: 400 at most, and a taller picture is cut at 400, centered (`NEW-09`). Two or more pictures are always one row; its height is the height the first picture has when it is as wide as the row minus 48, and never more than 400 (`NEW-07`: 352, because the column beside the avatar is narrower than in the feed).
- The keyboard is open while typing (`NEW-01`, `NEW-08`) and closed after pictures are picked or when a sheet is up. A tap on the text opens it again.
- The settings are not on the page. They are in the sheet "Post settings"; a choice and a switch save at once. Everyone is the start value.
- A subscribers-only post shows blurred to everyone else (`HOME-02`).
- Cancel with nothing typed just leaves. With text or a picture it asks (`NEW-05`).
- The post on `HOME-21` is the post made on `NEW-02`: the same text, tags and pictures.
- Not designed yet: saving a draft, an upload that fails, the camera, adding a tag from the tag tool.

## Parts and UI level (decided 2026-12-07)
The designer went through the old box "New components for New post" and decided what each draft piece becomes. Everything is built: **no draft is left on these screens.**
- **Real parts made or changed for New post** (they have cards with developer notes in the box "New components for New post"): Radio and Media choice (new); Text field (the "area" kind), Button (the danger and quiet looks), Top bar (a word at the start), Bottom sheet (the media picker as content), Media (the editing option), Icon button (the small glass remove button).
- **Stays at UI level** (the screen draws it from real parts and marks it `data-ui`; no storybook page; the reasons are on the storybook page "Kept at UI level", from `components/90-kept-at-ui-level.js`):
  - **Typing area with avatar:** it is the real Avatar beside a text area, on this page only. The text area itself is a kind of Text field.
  - **Tool row:** Icon buttons in a row, on this page only.
- **No new part:** the **Who can see line** is the small quiet Button with an icon.

## Open questions
- **Picked by the assistant, waiting for the designer:** all settings in ONE sheet, "Post settings", opened from the line with the globe (`NEW-04`). Before, three settings rows sat on the page.
- **Picked by the assistant, waiting for the designer:** text alone is enough to post (`NEW-08`).
- **Picked by the assistant, waiting for the designer:** our own picker sheet (`NEW-03`), not the phone's own picker.
- ~~Which variant for the empty New post screen?~~ Closed on 2026-12-07: the designer picked the X style look.
- ~~The rest of the flow must be redrawn in the new style.~~ Done on 2026-12-07.
- ~~The draft pieces: what do they become?~~ Closed on 2026-12-07: see "Parts and UI level". They are real parts or UI level now.
- Leaving (`NEW-05`): only "Keep editing" and "Discard", or also "Save as draft"?
- What shows when sending fails (`NEW-06`)?
- Can a user without a subscription of their own pick "Subscribers only"?
- The tool row has three tools (picture, camera, tag). Are these the right ones?

## Files
- Rough screen: `rough/03-new-post.html`.
- Sheet: box "New post", line "Make a post" with a branch (`NEW-04`, `NEW-10`) and the group "Edge cases" (`NEW-05`, `NEW-07`, `NEW-09`), in `pages/30-new-post.js`. One helper, `newPost()`, draws every screen; the two UI-level pieces (`newCompose`, `newTools`) and the line (`newWho`) are in the same file. Their layout: the `.ul-` rules at the end of `engine/app.css`.
- Sheet: box "New components for New post", beside the "New post" box, in `pages/31-new-post-components.js`: the developer notes of the parts made or changed for New post. The list of parts comes from the change notes (`for:"newpost"`).
- Parts: `components/10-textfield.js` (area), `11-button.js` (danger, quiet), `1A-radio.js`, `42-topbar.js` (word), `45-media.js` (editing), `73-bottomsheet.js`, `74-mediachoice.js`.

## Log
| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-07 | The New post screens use the real parts now: the Top bar with a word at the start, the Text field "area", the Radio, the danger Button for Discard, Media choice tiles in the picker (one is a video), and the small quiet Button for the who-can-see line. The typing area with the avatar and the tool row are UI level (`data-ui`), built from real parts. No draft is left on these screens; the draft functions and styles are removed. What changed to the eye: the typed text is 16 px (the draft was 17), the who-can-see line is a little bolder with 8 before its text (it was 6), the picker is named "Your pictures and videos" and one tile shows a video length. Nothing moved | The designer confirmed the parts: "add the new components that I just confirmed" |
| 2026-12-07 | The box "New components for New post" is on the screen sheet again, beside the "New post" box, in a new form: its cards show the REAL components that were new or changed for this feature, each drawn with the real part, with a tag New or Changed, developer notes (one to three short lines), one or two screens where it is seen best and a link to the storybook. The list is read from the change notes (`for:"newpost"`), not typed. Under the cards a row names what was kept at UI level | The designer: "when all components are added to storybook, re-add all those new components as new sections beside each section and instead of suggestions, this time developer notes." |
| 2026-12-07 | Built for the storybook: Top bar has a second kind, "Word" (a word such as Cancel at the start, a title or none, a small Button at the end; tokens `topBar.action.text.default` and `.pressed`). Media choice is a new part (`components/74-mediachoice.js`): one tile of a picker grid, a picture or a video, default or chosen with its number. The Bottom sheet page shows the media picker as one more content: a sheet with a grid of Media choice tiles and a wide Button. The New post screens still draw the drafts (`drTopWord`, `drChoice`) until the next step | The designer confirmed these parts: the top bar "as a variation" of the header part, and the picture choice as a component "under bottom sheet groups", because comments will also let people pick pictures and videos |
| 2026-12-07 | Decided: the Typing area with avatar stays at UI level (the real Avatar beside a text area, on this page only; the text area becomes a kind of Text field). It is on the storybook page "Kept at UI level" | The designer: "typing area with avatar should be UI level" |
| 2026-12-07 | Decided: the Tool row stays at UI level (Icon buttons in a row, on this page only). It is on the storybook page "Kept at UI level" | The designer: "for tool row ... we will leave in UI level" |
| 2026-12-07 | Decided: the Who can see line needs no new part. It is a small ghost Button with an icon | The designer: "who can see line, this is okay" |
| 2026-12-07 | The designer confirmed the other cards of the box as parts for the storybook (Text field "area" kind, Radio, Button danger, Top bar with a word at the start, a Media choice tile). They are being built; the screens switch over in a later step | The designer: "add the new components that I just confirmed" |
| 2026-12-07 | Every New post screen now follows the look of `NEW-01`, drawn by one helper: "Cancel" and Post in the Top bar, the avatar with the text, the pictures under the text, and at the bottom the same line and the same tool row on every screen. The settings rows left the page: they are in one sheet, "Post settings" (`NEW-04`). New screens: `NEW-08` (typing), `NEW-09` (one picture only), `NEW-10` (for subscribers only). The whole section was checked as a set by script (positions and colors of the shared pieces on all nine screens) and by eye | The designer, on the bottom of the new and the old screens: "make these are align", and: "double check the New post section again" |
| 2026-12-07 | The dashed Add tile is gone from every screen. Pictures are added with the picture tool | The designer: "i think we dun need this one" |
| 2026-12-07 | The designer picked variant A (X style) for the empty New post screen. `NEW-01` now shows it: "Cancel" and the off Post button in the Top bar, the avatar with "What's new?" beside it, and just above the keyboard the line "Everyone can see this" and the row of tools. The other variants were dropped: B (Threads style), C (Pictures first), D (Minimal). The four brainstorm screens and their group are gone from the sheet (28 screens again). The pieces of `NEW-01` that are not parts are drafts again, with cards in the box "New components for New post". `NEW-02` to `NEW-07` are not redrawn yet | The designer: "For new post variations, I think NEW-11 is correct. I'm gonna select that... I will confirm that NEW-11 design. You can swap." |
| 2026-12-07 | Brainstorm variants C and D added: `NEW-13` "Pictures first" (a strip of recent pictures above the keyboard, a camera tile first) and `NEW-14` "Minimal" (only close in the top bar, a big "What's new?", one bar on the keyboard with tools, an "Everyone" button and Post). With `NEW-11` (X style) and `NEW-12` (Threads style) there are four to compare with `NEW-01` | The designer does not like the empty New post screen and asked for four variations close to Threads or X |
| 2026-12-07 | Brainstorm: the empty New post screen (`NEW-01`) gets variants to compare, in a tinted group "Variants: empty New post (brainstorm)" in the New post box, with `NEW-01` shown again as "Now". `NEW-11` Variant A, X style: Cancel and Post in the top bar, the avatar beside the placeholder "What's new?", and just above the keyboard the line "Everyone can see this" and a row of tools. `NEW-12` Variant B, Threads style: the title in the top bar, the avatar with the name, the placeholder under the name with small tools right under it, and at the bottom "Everyone can see this" and Post. The avatar is back on purpose (X and Threads have it). Variants C and D come from a second file. These are ideas: no part, no token, and they stay out of the box "New components for New post" (`brainstorm:1` on the group) | The designer: "still don't like approach for new post create area, which is new-01. Make new variants of it so that we can simply compare it before we go further ... Please do four variations. I like to be similar with Threads or X." |
| 2026-12-07 | `NEW-01` to `NEW-05` and `NEW-07` use the real Top bar: close at the start, the title "New post" in the middle, the small primary Button "Post" at the end (off on `NEW-01`). The faked Top bar look is gone, and its card left the box "New components for New post" by itself; "Top bar" is now a chip under "Already real". The other drafts of these screens stay drafts | The designer approved the Top bar look with the Post parts; it is a real part now |
| 2026-12-07 | A box "New components for New post" was added to the screen sheet, beside the "New post" box. It has one card for each new part or look that `NEW-01` to `NEW-07` still need (Text area, Add tile, Tool row, Picture choice, Radio, the flat List item, the danger Button, the Top bar look), each with a suggestion, and four questions for the designer under the cards. The suggestions are advice: nothing is decided, and no component or token was added | Asked by the designer: "pull up every new component like you did for new components for post, and then for new post, just put it" |
| 2026-12-07 | Picked pictures follow the new rule of Media: a picture keeps its own shape. Only its height is limited: 400 at most, and a taller picture is cut at 400, centered. Two or more pictures are one row that scrolls sideways (`NEW-02`, `NEW-04`, `NEW-05`: a row of two squares, where they sat side by side before). `NEW-07` now starts with a tall picture, so its row is cut at 400. The settings now start lower and the page scrolls | The designer: "we will only limit the height of the image, like maximum height, and then every image gonna go arrange horizontally across the post component", "two main variation, like one pictures and then multiple pictures", and on the limit: "yes go, 400 is ok" |
| 2026-12-06 | The "Posting…" row (`NEW-06`, the Progress row part) has no fill of its own: it sits on the page color. The token `progressRow.bg` is removed | The designer: "remove bg for this state cus i want to blend with the bg" |
| 2026-12-06 | Picked pictures are the real Media part, with a remove button on each picture (a new "editing" option of Media) and a small label that counts them. The glass remove button is a real look of Icon button now. The big and small mosaic and the Picture tile draft are gone. New screen `NEW-07` shows three or more pictures | The designer: "the image component should be exactly like the one you will use from homepage, just additional cancel button at the edge of the images, each image", and: "you can still add small batch for how much photo or images we just added" |
| 2026-12-06 | No limit on pictures: the "N of 10 pictures" text and "Choose up to 10" are removed | The designer: "we won't limit the images, so you can remove 0 of 10 pictures" |
| 2026-12-06 | `NEW-01`: the typing area is the focus. The way to add a picture is a small dashed tile at the left under the text (and the picture button in the tool row) | The designer: the Add box "is too big in the middle, and it should not be the highlight one" |
| 2026-12-06 | Leaving without posting (`NEW-05`) is a bottom sheet, not a dialog: the title "Discard this post?", one line, then "Keep editing" as the primary Button and "Discard" under it in red with no fill. There is no dialog part in Artly | The designer, on the dialog with the gray button that did not show: "we will do with bottom sheet" |
| 2026-12-06 | The screen sheet now shows one box per feature and one flow per line, with arrows from screen to screen. Edge cases sit in their own tinted box. The notes of a screen show when it is clicked, and they are now short (rule 11 in `CLAUDE.md`). The page file is now `pages/30-new-post.js` | Asked by the designer, with a reference picture: "be like this. one flow per line" |
| 2026-12-06 | After Post the user is back on Home at once: a slim "Posting…" row on top of the feed (`NEW-06`), then the new post on top with a toast "Posted" (`HOME-21`) | Drawn in the Home flows, as a draft |
| 2026-12-06 | Draft screens `NEW-01` to `NEW-06` in the sheet, after the rough screen. Real parts: Button (Post, also switched off), Icon button, Switch, List item (in the sheets). Everything else is a draft | Discovery pass for the Home flows: to see which parts are missing |
| 2026-12-06 | Switch inner circle is white | The designer asked after seeing a dark one in the storybook |
| 2026-12-06 | Colors, Inter and icon sizes follow the approved tokens | Foundation tokens were approved |
| 2026-12-06 | "Who can see this" is a settings row, not a two-way switch with a helper line | The designer wanted it with the other settings |
| 2026-12-06 | No tag picker; tags are typed in the text. The tag icon left the tool row | The designer: "we should simply create in typing area" |
| 2026-12-06 | Avatar and name removed from the typing area | The designer: no need to show the avatar again |
| 2026-12-06 | First rough screen | |
