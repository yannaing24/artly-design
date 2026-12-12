# Home feed

| | |
|---|---|
| **Status** | In review. Every Home screen is built from real parts (the drafts the designer approved became real parts on 2026-12-06). Not approved in a ticket yet |
| **Screens** | `HOME-01` to `HOME-08`, `HOME-11` to `HOME-17`, `HOME-21`, `HOME-31`, `HOME-44` (see "Flows and screens"). Rough: `rough/01-home.html` |
| **Last change** | 2026-12-07 |

## Purpose
The first screen of the app. It shows new art from artists, and it is where people first meet subscriber-only posts.

## Concept
A feed like X or Threads, but the picture is the hero: big art, a short text, and a row of actions. The look is near-black with a violet accent and a soft violet light in the top right corner.

## Who uses it
Everyone, every time they open the app: fans who look at art, and artists who check what others post.

## User flow
1. The user opens the app and lands on **For you**.
2. They can switch to **Following** to see only artists they follow.
3. They scroll the posts. On a post they can like, comment, repost or save it.
4. A tap on a post opens the **Post** screen. A tap on an artist opens the **Artist profile**.
5. A subscriber-only post shows blurred with a lock. Its Subscribe button opens the subscribe sheet (`SUB-01`, see [subscribe.md](subscribe.md)).
6. The **+** button beside the nav opens **New post**. The nav leads to search, notifications and the user's own profile.

## Flows and screens
Every flow that starts on Home is drawn in the screen sheet. The sheet has one gray box per feature. In a box, each flow is one line of screens joined by arrows, and edge cases sit in a tinted box. A click on a screen shows its notes. Screens with a star still use draft parts (see the table in [README.md](README.md)); no Home screen does.

| Box in the sheet | Line or group | Screens |
|---|---|---|
| **Home** (`pages/10-home.js`, `11-home-react.js`, `12-home-many-pictures.js`) | Line "Browse" | `HOME-01` top of the feed → `HOME-02` scrolled down → `HOME-08` the end of the feed |
| | Line "Following" | `HOME-03` |
| | Line "Repost", from `HOME-01` | `HOME-12` repost menu → `HOME-13` after a repost |
| | Line "Save", from `HOME-01` | `HOME-14` after save |
| | Line "More menu", from `HOME-01` | `HOME-15` the more menu → `HOME-16` report |
| | Line "Open a picture", from `HOME-01` | `HOME-17` a picture on the whole screen |
| | Group "Edge cases" | `HOME-04` Following is empty · `HOME-05` loading · `HOME-06` no connection · `HOME-07` new posts are ready · `HOME-11` a post that is not liked · `HOME-44` posts with multiple pictures |
| **Post** (`pages/20-post.js`) | Line "Open a post", from `HOME-01` | `POST-01`* → `POST-02`*. See [post.md](post.md) |
| **New post** (`pages/30-new-post.js`) | Line "Make a post", from `HOME-01` | `NEW-01`* → `NEW-03`* → `NEW-02`* → `NEW-06`* → `HOME-21` posted. Branch from `NEW-02`: `NEW-04`*. Group "Edge cases": `NEW-05`*. See [new-post.md](new-post.md) |
| **Subscribe from a locked post** (`pages/40-subscribe.js`) | Line "Subscribe", from `HOME-02` | `SUB-01`* subscribe sheet → `HOME-31` the same post after subscribing. See [subscribe.md](subscribe.md) |

Where Home leaves to other features: Search (the nav, and "Find artists" on `HOME-04`), Notifications (the nav), the user's own profile (the nav), the Artist profile (a tap on an avatar or a name), tag results (a tap on a tag), saved posts ("View" on the Saved toast), quote a post (the repost menu), paying (the subscribe sheet). None of these is drawn here.

## What is on the screen
- **Status bar**, with the violet corner light behind it.
- **Tabs:** "For you" and "Following". No avatar here: it is already in the nav. They stay pinned at the top while the feed scrolls.
- **Toast:** a short message at the top of the screen, under the status bar, after a repost, a save, a new post or a new subscription.
- **Post row:** avatar (32), name, verified badge, handle and time, a "more" button. Then the text, the tags in violet, the picture or the row of pictures (round corners 20), and the actions: comment, repost, like, and save at the end.
- **Post with multiple pictures (two or more):** one row of pictures that scrolls sideways and runs to the right edge of the screen. A small glass count like "1/2" sits on the picture in view. The next picture always peeks in.
- **Subscriber-only post:** the text, then the picture blurred and dark with a lock message ("For subscribers"), a Subscribe button with the price, and a small row showing who already subscribes. There is no "Subscribers only" label: the locked picture already says it. It has no repost pill.
- **Floating nav:** a calm gray pill with a soft violet tint and a faint violet light at its top. Tabs: home, search, notifications (with a dot when there is news), the user's avatar. The active tab glows violet. Next to it a flat round **+** button in the pill's color.

## Rules and states
- A liked post shows a red heart (rose 500) on a soft red pill. Not liked: a plain gray pill.
- In the nav only the active tab is violet: it glows (`gradient.glow`). The pill and the + stay near the surface color, with only a soft violet tint. Every icon is white.
- A subscriber-only picture is blurred for people who do not subscribe.
- **The corner light shows only while the feed is at the top.** Once the feed is scrolled, the light is gone. Screens at the top of the feed have it (`HOME-01`, `HOME-03` to `HOME-06`, `HOME-11` to `HOME-16`, `NEW-06`, `HOME-21`, `HOME-44`). Scrolled screens do not (`HOME-02`, `HOME-07`, `HOME-08`, `SUB-01`, `HOME-31`).
- **The tabs stay at the top while the feed scrolls.** The status bar and the tabs are pinned on a band in the page color (`headerTabs.bg`), and the posts scroll under them (`HOME-02`, `HOME-07`, `HOME-08`).
- **Pictures in a post:** a picture keeps its own shape. Only its height is limited: 400 at most, and a taller picture is cut at 400, centered (`HOME-03`). Media has two kinds only: one picture, and multiple pictures (two or more). There are no fixed shapes (4:5, 1:1, 16:9) and no "two side by side" any more.
- **Multiple pictures are always one row** that scrolls sideways, with a count like "1/2" or "1/10" (`HOME-02`, `HOME-44`). All pictures of a row have the same height, and the width of each follows its own shape. **Row height:** the height the first picture has when it is as wide as the row minus 48, and never more than 400. So after the first picture there is always room for the gap (8) and 40 or more of the next picture. A row that starts with a wide picture is low (`HOME-44`); one that starts with a tall picture is high.
- **400 has no token.** It is one fixed size of the Media part (`--media-max-h` in `engine/app.css`), because 400 is not on the unit list.
- A locked post always shows one frame: the first picture with its shape and the 400 limit, but never lower than the lock message needs.
- A post can hold any number of pictures (there is no limit), or text only.
- **A toast shows at the top of the screen**, in the middle, just under the status bar. It may lie over the tabs (`HOME-13`, `HOME-14`, `HOME-21`, `HOME-31`).
- **Menus and confirmations use the Bottom sheet.** There is no dialog.
- A subscriber-only post has no repost pill and no label of its own. After subscribing the picture is clear (`HOME-31`).
- A new post has no counts yet: its pills show only the icon (`HOME-21`).
- **States of a post:** liked (rose pill, filled heart), reposted (soft violet pill, filled icon), saved (filled bookmark). Post only passes the state on: Action pill and Icon button draw it. A post that is loading shows gray shapes (`HOME-05`).
- **New posts** is a small primary Button with stacked avatars before its label, floating under the pinned tabs (`HOME-07`).
- **The picture viewer (`HOME-17`) is a page, not a part.** It is built from real parts: the soft Icon button, the count of Media, the Action pills.
- Built from real parts but not approved in a ticket: Following empty, loading, no connection, new posts, the end of the feed, the repost, more and report sheets, the picture viewer.
- **For later:** saving a post will ask in which album to save it, probably in a bottom sheet. Not drawn yet (`HOME-14` only fills the bookmark and shows the toast).
- Not designed yet: pull to refresh, undo after mute, block or not interested, undo a repost, the saved posts, quote a post.

## Open questions
- Search and the subscribe flow are not designed.
- The Subscribe button should get the same glow as the + button (the designer said "later").
- The corner light is not a token yet: the token engine only holds straight gradients. On `HOME-01` it is a page decoration that takes its colors from `plt.violet.strong.1` and `action.brand.strong.default`. Its core is a deeper violet than in the rough screen.
- After subscribing, does anything mark a subscriber-only post? Without the label, the post on `HOME-31` looks like any other post.
- The Bottom sheet and the Toast use the same gray as the secondary Button (`surface.overlay` and `action.neutral.subtle.default` are both zinc 900). A gray Button on a sheet would have no visible fill, so the sheets use the primary Button for now (see [look-and-tokens.md](look-and-tokens.md)).
- The picture viewer (`HOME-17`) is on `surface.default`: there is no pure black token. Is near-black fine?
- The picture viewer (`HOME-17`) still shows its picture cut square. It is a page, not Media, so the 400 rule was not applied there. Should it show the whole picture?
- A row that starts with a wide picture is low: 160 for a 16:9 picture, 189 for 3:2 (`HOME-44`). Is that fine, or does a row need a lowest height?
- A locked post with many pictures shows one locked frame and no count. Is that right?
- Does the feed go on with older posts after "You are all caught up" (`HOME-08`)?
- No pressed look yet for the liked pill.
- The lock title is 22 (`type.heading.md`); the rough one was 20, which is not a text style. The ring behind the lock is 48 (rough 54).
- The idle tab "Following" is `text.muted`, also over the corner light (the rough used white at 55% there).
- The verified badge is now its own part, Verified badge (2026-12-07). Its check mark is `verifiedBadge.check` (`icon.onColor`). Post's own tokens `post.icon.badge` and `post.icon.badge.check` were removed.

## Files
- Rough screen: `rough/01-home.html`. Shared look: `rough/shared.css` (`.glowtop` is the corner light).
- Sheet, box "Home": `pages/10-home.js` (the map of the box: its lines and groups; the browse screens; the corner light and the fade behind the nav), `pages/11-home-react.js` (`HOME-11` to `HOME-17`), `pages/12-home-many-pictures.js` (`HOME-44`). Other boxes: `pages/20-post.js`, `pages/30-new-post.js`, `pages/40-subscribe.js`. The data shape is explained at the top of `pages/00-shared.js`.
- The box "New components for Home" of the sheet: `pages/13-home-new-parts.js`.
- Draft parts: drawn in `pages/01-drafts.js`, laid out by the `.dr-` block at the end of `engine/app.css`. They have no storybook page and no tokens. The list is in [README.md](README.md). The phone shell (390 x 844, status bar) is in `engine/sheet/sheet.css` and `pages/00-shared.js`.
- Parts: `components/15-avatar.js`, `11-button.js`, `12-iconbutton.js`, `18-actionpill.js`, `1D-navitem.js` (atoms; Badge, `13-badge.js`, is in the storybook but no screen uses it now), `41-listitem.js` (the menu rows, with the danger look), `44-headertabs.js`, `45-media.js`, `43-navbar.js`, `46-toast.js`, `47-emptystate.js`, `48-progressrow.js` (molecules), `72-post.js`, `73-bottomsheet.js` (organisms). Their layout is in `engine/app.css`.
- Sample pictures and people: `components/01-samples.js`, made by `rough/make-samples.py` from `samples/art/` (art) and `samples/faces/` (faces); sources in `samples/SOURCES.md`.
- Icons: `tokens/icons.js`, made by `rough/make-token-icons.py` from `rough/icons.js` (Remix Icon).
- Component tokens: `actionPill.*`, `avatar.*`, `badge.*`, `bottomSheet.*`, `button.*`, `headerTabs.*`, `iconButton.*`, `emptyState.*`, `listItem.danger.*`, `media.*`, `navBar.*`, `post.*`, `progressRow.*`, `toast.*` in `tokens/tokens.js` (layer 3).
- Tokens it leans on: `surface.default`, `text.*`, `text.brand`, `action.neutral.subtle.*`, `plt.rose.strong.1`, `gradient.glow`, `shadow.glow`, `radius.container`.

## Log
| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-07 | The tab of the bottom navigation is now its own atom, Nav item (`components/1D-navitem.js`): states default, pressed, active. The Nav bar is built from four Nav items and shows one block in the storybook. The "New components for Home" box has a Nav item card. Same look on every screen | The designer's rule: a piece of a bigger part that has its own states is its own atom |
| 2026-12-07 | Bottom navigation decided: the real Nav bar now has the look of variant B (`HOME-52`) on every screen: a calm pill with a soft violet tint, the glowing active tab, white icons and a flat round +. A (`HOME-51`) and C (`HOME-53`) are dropped; the three idea screens and their group are deleted. | The designer: "For nav, I like 52, replace in other UI and delete the other testings." |
| 2026-12-07 | Bottom navigation, variant B (`HOME-52`): the active tab is now the one from variant A (`HOME-51`): the fill `gradient.glow`, a white top edge (white 36%) and a soft violet glow under it (`action.brand.strong.default` 55%). As in A, the pill cuts the glow off, so it stays inside the pill. Size and corner were already the same (66 by 46, round). The icon stays white. The pill, the +, the idle icons, the unread dot, `HOME-51` and `HOME-53` are not changed. No new token. | The designer: "Just one thing. Active state from 52 should be like the one from 51." |
| 2026-12-07 | Bottom navigation, variant B (`HOME-52`): the active tab is a little bolder and brighter. Its violet gradient goes from `plt.violet.strong.1` 48% to 65% and `action.brand.strong.default` 30% to 45%, and its light top edge from 60% to 75%. The icon stays white. Still no glow. The pill, the +, the unread dot, `HOME-51` and `HOME-53` are not changed. No new token. | The designer: "For HOME-52, the active state should be a little bit bolder. Everything seems fine, but the active state a little bit brighter." |
| 2026-12-07 | Bottom navigation, variant B (`HOME-52`): less violet. The pill and the + are now near the surface color (`surface.overlay` 88%, `action.brand.subtle.default` 12%), and the violet light at the top of the pill is halved (5%, top edge 14%). The ring of the unread dot follows. The active tab is not changed. The + stays flat. `HOME-51` and `HOME-53` stay as they are. No new token. | The designer: "For HOME-52, I didn't mean to be purple that much. It's too much. You can reduce a little bit. You can go somewhere near surface for color, but just a little touch of purple." |
| 2026-12-07 | Bottom navigation: variant B (`HOME-52`) is picked. Its pill is now a gray with a soft violet tint (`surface.overlay` mixed with `action.brand.subtle.default`) and C's faint violet light at its top. The active tab takes C's soft violet gradient. The + is flat: just the symbol on a round button in the pill's color, no gradient, no glow. `HOME-51` and `HOME-53` stay as they are. No new token. | The designer: "For bottom navigation, I think 52 is the best bet. The color of that navigation is a little bit too gray, it is a little bit dry, so I want to mix that color with the one from 53. Just be symbol for plus button and not gradient." |
| 2026-12-07 | Three variants of the bottom navigation are drawn as ideas, after reference 06 (`docs/references/06-nav-reference.png`): `HOME-51` (A), `HOME-52` (B) and `HOME-53` (C), in a brainstorm group next to `HOME-01` ("Now"). Each is `HOME-01` with only the nav different. The gray light of the reference is turned to violet with the two colors of `gradient.glow`. They are drafts: no storybook page, no new token, and the real Nav bar is not changed. Code: `pages/14-home-nav-variants.js`, the `.nvx-` block at the end of `engine/app.css`, change notes in `changes/0.2.0-nav-variants.js` | The designer: "let's try new bottom navigation variants. Don't add to storybook yet. Just we are trying new version." and "make sure align that, but a little bit turned to violet or purple one" |
| 2026-12-07 | The box "New components for Home" is on the screen sheet again, beside the "Home" box, in a new form: its cards show the REAL components that were new or changed for this feature, each drawn with the real part, with a tag New or Changed, developer notes (one to three short lines), one or two screens where it is seen best and a link to the storybook. The list is read from the change notes (`for:"home"`), not typed. Under the cards a row names what was kept at UI level | The designer: "when all components are added to storybook, re-add all those new components as new sections beside each section and instead of suggestions, this time developer notes." |
| 2026-12-07 | New rule for pictures: a picture keeps its own shape. Only its height is limited: 400 at most, and a taller picture is cut at 400, centered. Media has two kinds only, one picture and multiple pictures. Two or more pictures are always one row that scrolls sideways; its height comes from the first picture (at the row width minus 48, at most 400). The "two side by side" kind and the fixed shapes 4:5, 1:1 and 16:9 are gone, and so is the token `media.gap`. 400 is a fixed size with no token. Screens: Lena's two pictures are a row in every feed; `HOME-02`, `SUB-01` and `HOME-31` sit 170 further up so the lock message still shows above the nav; `HOME-03` shows the text post first, then a tall picture cut at 400; `HOME-08` shows the last post whole; `HOME-44` is now "Home, multiple pictures" and its first row starts with a wide picture | The designer: "we will only limit the height of the image, like maximum height, and then every image gonna go arrange horizontally across the post component", "two main variation, like one pictures and then multiple pictures", and on the limit: "yes go, 400 is ok" |
| 2026-12-06 | The Home drafts are real parts now. New: Empty state (`HOME-04`, `06`, `08`) and Progress row (`NEW-06`). Added to parts we had: Media with three or more pictures (`HOME-44`); Post with text only (`HOME-03`), loading (`HOME-05`), reposted (`HOME-13`) and saved (`HOME-14`); Action pill reposted, in soft violet; Icon button active, with the filled icon; List item danger (`HOME-15`). Their drafts and faked looks are removed | The designer approved which Home drafts become components. On the repost color: "soft violet is ok for repost" |
| 2026-12-06 | "New posts" is not a new part: it is a small primary Button with a stack of avatars before the label. Button got that option; the stack belongs to Avatar | The designer: it is tapped and does something, so reuse Button |
| 2026-12-06 | The picture viewer is a page (`HOME-17`), not a component. It gets no storybook page and is built from real parts | The designer's decision |
| 2026-12-06 | The line of a Progress row that is done uses `plt.violet.strong.1`, not the action color that was suggested | The token rules: a part with no states (a progress bar is named there) takes no action token |
| 2026-12-06 | The sheet has a box "New components for Home", right after the "Home" box: one card for every new part, kind and look that the Home screens need before they go into the storybook, each drawn on its own with the screens that use it. It is read from the draft marks on the screens (`pages/13-home-new-parts.js`). It adds no screens | The designer: "for home screen, any new componet list to add storyboard. list them all in one section in screensheet" |
| 2026-12-06 | The empty state sits in the middle of the free area, between the bottom of the tabs and the top of the floating nav (`HOME-04`, `HOME-06`). The short message at the end of the feed (`HOME-08`) stays under the last post | The designer, on `HOME-04` and `HOME-06`: "empty space should be middle" |
| 2026-12-06 | In the sheet, a line that starts from a screen of another line now shows that screen again as its first step, marked "shown again", in place of the dashed "from HOME-01" tag. It is the same screen, not a new one: the sheet still has 30 screens | The designer, on the tag: "instead of this, just add that screen" |
| 2026-12-06 | The tabs stay at the top while the feed scrolls: the status bar and the tabs are pinned on a band in the page color (new token `headerTabs.bg`), on `HOME-02`, `HOME-07`, `HOME-08`, `SUB-01` and `HOME-31`. The corner light rule stays: no light on a scrolled feed. On `HOME-02` the top of the first post is now under the tabs | The designer: "tabs should stay at the top while scrolling" |
| 2026-12-06 | Three or more pictures are always the sideways row with a count. `HOME-41` (three, grid), `HOME-42` (four, grid) and `HOME-43` (the "+6" grid) are deleted. `HOME-44` stands for every post with three or more pictures and moved into the "Edge cases" box. The row is still a draft: Media is not changed yet | The designer on `HOME-44`: "for many pic, we will go with this", and for three and four pictures: "no always sides". (Replaced on 2026-12-07: two or more pictures are a row.) |
| 2026-12-06 | Bottom sheet is a real part (`components/73-bottomsheet.js`): only the container, the content can be replaced. All sheets use it: `HOME-12`, `HOME-15`, `HOME-16`, `NEW-03`, `NEW-04`, `NEW-05`, `SUB-01`. What is inside stays a draft | The designer, on the more menu: "we need to separate bottom as component too cus inside of that, contents can be replaced" |
| 2026-12-06 | Toast is a real part (`components/46-toast.js`) and shows at the top of the screen, under the status bar: `HOME-13`, `HOME-14`, `HOME-21`, `HOME-31` | The designer: "we need to do toast message component for this kind of stages. put toast message at the top of the screen" |
| 2026-12-06 | For later: saving will ask in which album to save. Nothing drawn | The designer, on `HOME-14`: "this is for future feature we will do later, just keep in mind" |
| 2026-12-06 | The "Subscribers only" label is gone from the subscriber-only post. The Badge part stays in the storybook, but no screen uses it now | The designer, on the label over the locked post: "we dun need this". The locked picture already says it |
| 2026-12-06 | Developer notes were cut down: one short line each, and only what cannot be seen on the screen (rule 11 in `CLAUDE.md`) | The designer: "make developer notes short to the point and only when necessary, write long" |
| 2026-12-06 | The screen sheet now shows one box per feature and one flow per line, with arrows from screen to screen. Edge cases sit in their own tinted box. The notes of a screen show when it is clicked, not beside it | Asked by the designer, with a reference picture: "be like this. one flow per line" |
| 2026-12-06 | Posts with many pictures drawn as flow F: three (`HOME-41`), four (`HOME-42`), and ten in two variants to pick from (`HOME-43` grid with "+6", `HOME-44` a row that scrolls sideways). They are drafts: new kinds needed for Media. The real Media was not changed | The designer: "what if there's so much imgs? add that scenario" |
| 2026-12-06 | Rule: the corner light shows only while the feed is at the top. A scrolled feed has no light | The designer, on `HOME-01` and `HOME-02`: "I like the way you remove the gradient when scroll" |
| 2026-12-06 | Every flow that starts on Home is drawn in the sheet (flows A to E, 24 new screens), with draft parts for what is missing. Drafts are listed in the README of this folder | The designer: "make every possible flows for home page, so that we can know which extra components needed" |
| 2026-12-06 | The sample line on the locked picture is now "Diego and 212 others subscribe" | Mina is the signed-in user, and the post is locked for her |
| 2026-12-06 | Seven more Remix icons for the menus and states (eye-off, user-add, volume-mute, forbid, flag, links, wifi-off) and nine more sample pictures | The flow screens needed them |
| 2026-12-06 | `HOME-02` shows the locked picture as a square, and the feed sits 16 further up | So the whole lock message shows above the floating nav |
| 2026-12-06 | Button and Badge icons use the text token of the part; the lock icon in Media uses `media.locked.text` | No icon tokens were on the approved list, and the icon always has the color of the label |
| 2026-12-06 | New token `post.icon.badge.check` (`icon.onColor`) for the check mark in the verified badge | Every color of a part is a component token; the rough badge has a white check |
| 2026-12-06 | The picture of a locked post is made dark only by `media.locked.scrim` (page color at 55%), as one flat layer | The rough used a brightness filter and a gradient; one token is easier to hand off |
| 2026-12-06 | Text sizes with no text style took the nearest one: lock title 20 to 22, post text line height 21 to about 20, tabs line height 28 to 24. Free sizes moved to the unit list: lock ring 54 to 48, nav bottom space 30 to 32, post top space 14 to 16 | Only text styles and numbers from the unit list are allowed |
| 2026-12-06 | Subscriber-only label is a Badge (brand kind) with a lock icon; the lock message says "For subscribers" | From the approved part list. The rough had a sparkle icon and "Unlock the full sheet" |
| 2026-12-06 | Draft screens `HOME-01` and `HOME-02` built in the screen sheet from nine parts: Avatar, Button, Icon button, Action pill, Badge, Header tabs, Media, Nav bar, Post | The first real screens. The part list and its token mapping were approved before |
| 2026-12-06 | The sheet's phone is now 390 x 844 with the rough status bar; icons are Remix Icon, drawn with fill | Leftovers of the template (300 x 640, stroke icons) did not fit Artly |
| 2026-12-06 | Icons are 16, 20 and 24; font is Inter; grays are zinc; like is rose 500 | Foundation tokens were approved; the rough screen follows them |
| 2026-12-06 | Like stays red, with no glow | A purple like with a glow was tried; the designer said "just be red again" |
| 2026-12-06 | Nav: only the active tab is purple | The designer picked this over a fully purple nav and purple page tints |
| 2026-12-06 | Corner light: top right corner, spread along the top, short tail down the right edge | Stronger and wider lights were "too much". The designer drew the shape |
| 2026-12-06 | Violet replaces blue as the accent; the + button glows | The designer gave a glowing violet button as reference |
| 2026-12-06 | Avatar removed from the header | It is already in the nav |
| 2026-12-06 | Post avatars 40 to 32 px; tabs 28 to 22 px | The designer found them too big |
| 2026-12-06 | First rough screen, in the dark "Ink" theme | Picked from three themes |
