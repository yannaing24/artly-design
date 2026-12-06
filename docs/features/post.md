# Post

| | |
|---|---|
| **Status** | Screens approved by the designer in chat ("post details are ok", 2026-12-06). Still "Draft" on the sheet until a ticket approves them, as the repo rules say. The screens are built from real parts; four pieces stay at UI level |
| **Screens** | `POST-01` (the Post page), `POST-02` (writing a comment). Rough: `rough/02-post.html` |
| **Last change** | 2026-12-07 |

## Purpose
One artwork, opened. The user sees the art large, reads about it, reacts, and talks about it in the comments.

## Concept
The art fills the top of the screen. Everything needed to react sits right under it without scrolling. A quiet line invites the user to subscribe to the artist.

## Who uses it
Anyone who taps a post in the feed, on a profile, or in a notification.

## User flow
1. The user taps a post. This screen opens.
2. They look at the art and read the caption.
3. They can like, comment, repost, save or share.
4. They can follow the artist with the Follow button next to the name.
5. The subscribe line shows what subscribers get. Its button opens the subscribe sheet (`SUB-01`, see [subscribe.md](subscribe.md)).
6. They read the comments, and write one in the bar at the bottom. A tap on the field brings the keyboard up (`POST-02`); the send button turns violet when there is text.
7. Back returns to where they came from.

## What is on the screen
Every part on these screens is real. Four pieces are UI level: layout of this page, built from real parts (see "Parts and UI level").
- **Top bar** (real part): back, the title "Post", a "more" button.
- **Artist row** (UI level): Avatar (32), name with the Verified badge, handle, and the white **Follow** Button (small).
- **The art:** cropped square, with a soft glow made from the picture itself. The art, the caption, the small line and the actions are the **Opened post** (UI level).
- **Caption** with tags in violet, then a small line: time, date, views.
- **Actions:** comment, repost, like, and save and share at the end.
- **Subscribe line:** a teaser. Three small blurred pictures of the newest subscriber posts with a lock on them, the line "3 new posts for subscribers this week", and a small soft violet Subscribe Button. The real part Subscribe teaser, with 12 of space above it.
- **Comments:** the **Section header** (UI level) with the count and a "Top" sort, then real Comment parts (avatar 32, name, handle and time, text, like count, Reply).
- **Reply bar** (UI level), fixed at the bottom: the user's Avatar, the Text field "Add a comment…", and a send Icon button. With no text the send button is gray. With text (`POST-02`) the field is in focus and send is the brand Icon button.

## Rules and states
- Every avatar on this screen is the same size, 32 px.
- Text on a soft violet fill is light, not violet, so it stays readable when pressed.
- The Follow button here is the white button (`action.neutral.strong`).
- Not designed yet: replies to a comment, the sort choices, the share sheet, a post with several pictures, a subscriber-only post opened by a non-subscriber.

## Parts and UI level (decided 2026-12-07)
The designer decided which draft pieces of this page become components. The one list of what stays at UI level, with the reasons, is `components/90-kept-at-ui-level.js`; the storybook shows it on the page "Kept at UI level", and the Post part page points to it.
- **Stays at UI level** (the screen draws it from parts we have; it has no storybook page):
  - **Artist row:** it is only one piece of a bigger thing. Today it shows in two places, both times inside something bigger. It can become a component when a second real place needs it (search, a followers list).
  - **Section header** ("Comments 48", "Top"): only the Post page uses it. It can become a component when a second real place needs it.
  - **Opened post:** the body of one page.
  - **Reply bar:** three parts in a row, used on one page.
- **Being built as real parts:** the Top bar look with the title in the middle, Verified badge, Comment, Text field, Subscribe teaser, the white and the soft Button, the brand Icon button. `POST-01` and `POST-02` use them since 2026-12-07.

## Open questions
- Should Follow be white here and violet on the profile? Today they differ.
- ~~The white and the soft violet Button and the Top bar look with the title in the middle are faked as drafts on `POST-01`.~~ Closed on 2026-12-07: they are real, and the Post screens use them.
- The Subscribe Button of the teaser is the small Button now: 36 high. The approved draft showed a smaller one, 32 high, a size Button does not have. Keep 36, or add a smaller Button size?
- ~~Almost the whole page is draft parts. Which become real parts?~~ Closed on 2026-12-07: see "Parts and UI level" above.
- What does the send button look like with no text: gray as now, or switched off?
- A post with more than one picture on this page is not drawn (in the feed it is the sideways row, `HOME-44`).
- **The art on `POST-01` is still cut square.** In the feed a picture now keeps its own shape and is 400 high at most (Media, 2026-12-07). Does the opened post follow that rule, or does it show the whole picture? Left as it was until the designer decides.
- The teaser shows no price on its button, the old line did ("Subscribe · $5/mo"). Should the price come back?
- What does "more" hold (report, mute, copy link)?

## Files
- Rough screen: `rough/02-post.html`.
- Sheet: box "Post", line "Open a post", in `pages/20-post.js`. The same file draws the four UI level pieces: `postArtist`, `postOpened`, `postSectHead`, `postReplyBar`. Their layout is in the `.ul-` rules at the end of `engine/app.css`. The box "New components for Post" was removed on 2026-12-07.
- Real parts: `components/42-topbar.js`, `49-comment.js`, `4A-subscribeteaser.js`, `19-verifiedbadge.js`, `10-textfield.js`, `11-button.js`, `12-iconbutton.js`. No draft is left on these screens. Only the gray keyboard block of `POST-02` still comes from `pages/01-drafts.js` (`drKeyboard`, with `.dr-kb` in `engine/app.css`).
- Tokens it leans on: `action.neutral.strong.*`, `action.brand.subtle.*`, `text.onSubtle`, `plt.rose.strong.1`, `border.soft`, `radius.container`.

## Log
| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-07 | The box "New components for Post" is on the screen sheet again, beside the "Post" box, in a new form: its cards show the REAL components that were new or changed for this feature, each drawn with the real part, with a tag New or Changed, developer notes (one to three short lines), one or two screens where it is seen best and a link to the storybook. The list is read from the change notes (`for:"post"`), not typed. Under the cards a row names what was kept at UI level | The designer: "when all components are added to storybook, re-add all those new components as new sections beside each section and instead of suggestions, this time developer notes." |
| 2026-12-07 | `POST-01` and `POST-02` use the real parts now: Top bar, Comment, Subscribe teaser, Verified badge, the white and the soft Button, Text field, the brand send Icon button. Four pieces stay at UI level, built from real parts and marked `data-ui`: Artist row, Opened post, Section header, Reply bar. No draft and no faked look is left on these screens. What looks different from the approved draft: the Subscribe Button is 36 high and 101 wide (it was 32 and 88); the heart and count of a comment that is not liked, and "Reply", are a lighter gray (`text.subtle`); the comment field in focus has a lighter fill | The designer approved these parts, and decided the four pieces stay at UI level. The differences come from the tokens of the real parts |
| 2026-12-07 | Three molecules of this page are real parts now, each with a storybook page and its own tokens: Top bar (reworked: title in the middle, plain Icon buttons, room for a small Button), Comment and Subscribe teaser. `POST-01` and `POST-02` still draw the drafts: the next step puts the real parts on the screens. One difference from the draft: the teaser uses the real small Button, which is 36 high (the draft button was 32) | The designer approved these drafts as parts. The screens are swapped in a later step, so two agents do not edit the same files |
| 2026-12-07 | Section header stays at UI level. Today only the Post page uses it | The designer: "just leave it in UI level. If we need it, we can make a component later." |
| 2026-12-07 | Artist row stays at UI level: it is one piece of a bigger thing, in two places, both times inside something bigger. The reason is written in the storybook, on the new page "Kept at UI level", with a line on the Post part page that points to it. Opened post (the body of one page) and Reply bar (three parts in a row on one page) are not components either. On the screen sheet their four cards now say "Decided: stays at UI level" | The designer agreed with the reason and said: "I think explanation is better. So add that reason as note in the storybook." |
| 2026-12-07 | The designer approved the other Post drafts as parts for the storybook: Top bar look, Verified badge, Comment, Text field, Subscribe teaser, Button white and soft, Icon button brand. They are being built. The open question "which become real parts" is closed | Approved in chat |
| 2026-12-07 | Media got a new rule (a picture keeps its shape, 400 high at most) and lost its fixed shapes. `POST-01` was left as it is: the Opened post draft now cuts its picture square by itself (`.dr-art` in `engine/app.css`). Open question added | The designer changed the rule for the feed only. The opened post was not talked about |
| 2026-12-06 | The Post screens were approved by the designer in chat. A box "New components for Post" was added beside the Post box: cards for the new parts and looks, read from the marks on `POST-01` and `POST-02`, with a suggestion on each card (advice, not decided) and three questions | The designer: "post details are ok", and: "put the new components from post feature and do the same as we did for home page" |
| 2026-12-06 | The subscribe line of the Post page is the teaser (variant D): small blurred pictures with a lock, one line, a small Subscribe button. It is now on `POST-01`. Dropped: variant B (the card with a glowing button), variant C (the line with faces) and the old sparkle line of the rough screen. Their three extra screens and their draft code are deleted | The designer picked variant D: "remove other options" |
| 2026-12-06 | Three more variants of the subscribe line were drawn as drafts next to the one of the rough screen: a card with a glowing button, a line with the faces of subscribers, and a teaser with blurred pictures | The designer, on the subscribe line: "make varients of this" |
| 2026-12-06 | The screen sheet now shows one box per feature and one flow per line, with arrows from screen to screen. Edge cases sit in their own tinted box. The notes of a screen show when it is clicked, and they are now short (rule 11 in `CLAUDE.md`). The page file is now `pages/20-post.js` | Asked by the designer, with a reference picture: "be like this. one flow per line" |
| 2026-12-06 | "more" on a post in the feed opens a sheet: Not interested, Follow, Mute, Block, Report, Copy link, Share (`HOME-15`). The same sheet is meant for this page | Drawn in the Home flows; it answers what "more" holds, as a draft |
| 2026-12-06 | Draft screens `POST-01` and `POST-02` in the sheet, after the rough screen. Real parts: Avatar, Media, Action pill, Icon button. Everything else is a draft | Discovery pass for the Home flows: to see which parts are missing |
| 2026-12-06 | Subscribe button label is light on the soft violet fill | The designer chose the on-color rule: violet on soft violet fails contrast when pressed |
| 2026-12-06 | Colors, Inter and icon sizes follow the approved tokens | Foundation tokens were approved |
| 2026-12-06 | Every avatar is 32 px | The designer asked for one size |
| 2026-12-06 | Art is cropped square | With a taller crop the caption and actions fell off the first screen |
| 2026-12-06 | First rough screen | |
