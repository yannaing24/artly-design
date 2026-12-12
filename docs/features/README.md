# Artly knowledge base

One `.md` file per feature (not per screen), so a new chat or a developer can catch up fast. Each file has the same sections: Purpose, User flow, Screens, Parts used, Decisions + why, Open questions, Log. Copy `docs/templates/FEATURE.md` to start one.

## Rules

- Create the file when a feature starts. Read it before you work on the feature.
- Update it **in the same commit** as the screens it talks about.
- Keep the log short: one line per change, with a link to its file in `changes/`. Do not copy the change notes.
- Keep the list below up to date.

## Features

| Feature | File | Status | Rough screen | Last change |
|---|---|---|---|---|
| Look and tokens (the whole app) | [look-and-tokens.md](look-and-tokens.md) | Foundations approved. Parts of Home built (draft) | all | 2026-12-07 |
| Home feed | [home-feed.md](home-feed.md) | In review: every Home screen (`HOME-01` to `HOME-44`) is built from real parts. Not approved in a ticket yet | `rough/01-home.html` | 2026-12-07 |
| Post | [post.md](post.md) | Screens `POST-01`, `POST-02` approved by the designer in chat ("post details are ok"). Still "Draft" on the sheet until a ticket approves them. The screens use real parts; four pieces stay at UI level | `rough/02-post.html` | 2026-12-07 |
| New post | [new-post.md](new-post.md) | Every screen is drawn in the one look the designer picked (X style, 2026-12-07): `NEW-01` to `NEW-10`. Draft screens; three picks wait for the designer | `rough/03-new-post.html` | 2026-12-07 |
| Artist profile | [artist-profile.md](artist-profile.md) | Rough screens `PROF-01` to `PROF-06` on the sheet ("Draft"): the profile and its four tabs. Only the Posts tab look is approved. New pieces are drafts, not in the storybook | `rough/05-profile.html` | 2026-12-07 |
| Notifications | [notifications.md](notifications.md) | Rough, look approved | `rough/08-notifications.html` | 2026-12-06 |
| Subscribe | [subscribe.md](subscribe.md) | First sketch, from the locked post only: `SUB-01`, `HOME-31` | none | 2026-12-06 |
| Onboarding | [onboarding.md](onboarding.md) | Free mock screens `ONB-01` to `ONB-04` (splash and three slides, also for the store pictures) in the look "Color and play", confirmed by the designer (2026-12-07); slide 3 is about talking together, never money. Other ideas removed. Draft until a ticket; its 13 new pieces are kept at UI level (2026-12-07) | none | 2026-12-07 |
| Analytics (creator dashboard) | [analytics.md](analytics.md) | Free mock screens `ANL-01` to `ANL-07` (Draft). Parts approved: Stat card, Chart, Split bar, Source bars, Post stats row in the storybook; Bar chart, Funnel, Heatmap at UI level. The way in: Dashboard on `PROF-14` | none | 2026-12-07 |

## Not started yet
Search, albums for saved posts (on save, ask which album, probably in a bottom sheet: the designer said "later"), paying for a subscription (the subscribe flow has only a first sketch), tag results, saved posts, quote a post, subscription reviews, open a subscription (for artists), the creator area, and the profile's Subscribers, About and Reviews tabs.

## Draft parts

While a flow is a test, new parts may stay as **drafts**: drawn only on the screen sheet, with no storybook page and no component tokens. List each one under "Parts used" in its feature file.

When the designer confirms the flow:

1. Gather every new or changed part of the feature into **one sheet section**, "New components for [feature]". Mark a new part on its screen with `data-draft="Name"`, and a part we have that is drawn changed with `data-changed="Part"` (its card is tagged "Changed part").
2. Give each card **one suggestion** and a one-line why: **Make a component**, **New variant of [part]**, **Change [part] for everyone**, or **Keep at UI level**. The card also lists the screens that use it. A card with no suggestion stops the build.
3. The page **"New components (review)"** (`pages/90-review.js`) gathers the cards of every feature by itself, with a summary on top grouped by suggestion. Parts we suggest to keep at UI level are left out there and named in one line.
4. Put this list on the sheet, not as a long chat reply. In chat, only point to it.
5. Nothing enters the storybook before the designer says yes. Each part that does gets a change note and a "New" or "Changed" badge.

While a section still has a screen that is not "Ready" (ideas do not count), it is blue with a NEW chip, and its "New components" box too. It turns gray by itself when every screen is Ready.

### Artly so far

The flow screens (2026-12-06) were drawn to find out which parts are missing. A missing part is a **draft**: it is drawn in `pages/01-drafts.js`, laid out by the `.dr-` block at the end of `engine/app.css`, and marked with `data-draft` in the screen. A draft has no storybook page and no component tokens. A click on a screen in the sheet lists its drafts and the new looks it needs. The designer decides which drafts become real parts.

**Home is done (2026-12-06).** The designer decided what the Home drafts become, and they are built. New real parts: Toast, Bottom sheet (only the container), Empty state, Progress row. New kinds and states of parts we had: Media with a row of pictures (the sideways row with a count); Post with text only, a row of pictures, loading, reposted and saved; Action pill reposted; Icon button active (the filled icon, for save); List item danger (Report); Button with a stack of avatars before the label (the "New posts" button). The picture viewer (`HOME-17`) is a page, not a part: it is built from real parts. No Home screen has a draft left.

**Pictures (2026-12-07):** a new rule for Media. A picture keeps its own shape, and only its height is limited (400). Media has two kinds: one picture, and multiple pictures (two or more), which are always one row that scrolls sideways. The two pictures side by side and the fixed shapes are gone. The rule is written in [home-feed.md](home-feed.md).

**New post (2026-12-06):** picked pictures use the real Media part with a new "editing" option (a glass remove button on each picture and a small count), and the glass remove button is a real look of Icon button (xs). The Picture tile draft is gone.

**The boxes "New components for ..." (since 2026-12-07):** beside the boxes "Home", "Post" and "New post" sits a box with the REAL components that were new or changed for that feature (14, 8 and 8 cards). A card shows the part drawn for real, a tag New or Changed, developer notes (one to three short lines), one or two screens of the feature where it is seen best (never more: "just 1 or 2 screen refer is enough"), and a link to its storybook page. Under the cards a row names the pieces kept at UI level. The list of parts is read from the change notes (a part note with `for:"home"`, `"post"` or `"newpost"` in `changes/`); the files `pages/13-home-components.js`, `21-post-components.js` and `31-new-post-components.js` only hold the developer notes and, where needed, a telling drawing. "Subscribe from a locked post" has no such box: nothing was made or changed for it. These boxes have no entry of their own in the side menu (the designer: "just home is enough"): a click on a feature shows the feature box and its component box together. The designer: "re-add all those new components as new sections beside each section and instead of suggestions, this time developer notes."
**The box "New components for Artist profile" (2026-12-07)** is a box of DRAFT cards, beside the box "Artist profile": one card per new piece the profile screens mark (`data-draft`, `data-kind`, `data-look`), drawn with the same draft function as the screens, with a tag, one line, one or two screens, and a "Suggestion: ..." line (not decided yet). Under them: the real parts the profile uses ("Already real") and the open questions. The file is `pages/54-profile-components.js` (the engine makes it from `parts:{...}`, see the top of `pages/00-shared.js`). The designer: "put up every new component with a new component section beside it ... so that I can check before we go to the storybook."

**The box "New components for Analytics" (2026-12-07)** was a box of DRAFT cards beside the box "Analytics". The designer said yes to all its suggestions, so it is now a box of REAL parts, like the Home box: Stat card, Post stats row, Chart, Split bar and Source bars (read from the change notes with `for:"analytics"`), and a row with Bar chart, Funnel and Heatmap, kept at UI level. The file is `pages/72-analytics-components.js`; its open questions are in `analytics.md`.

**Decided on 2026-12-07:** Artist row, Section header, Opened post and Reply bar **stay at UI level**: they are not components and not drafts. The screen draws them from real parts and marks them `data-ui="Name"`; the panel of a screen lists them under "UI level (not components)", and the storybook page "Kept at UI level" gives the reasons (`components/90-kept-at-ui-level.js`). **Real parts since 2026-12-07:** the Top bar with the title in the middle, Verified badge, Comment, Text field, Subscribe teaser, Button white and soft, Icon button brand.

**No draft is left on the sheet (2026-12-07).** Every piece on every screen is a real part, or a UI-level piece marked `data-ui` (Artist row, Section header, Opened post, Reply bar on Post; Typing area with avatar and Tool row on New post; Artist row and Check list on Subscribe; the 13 onboarding pieces on `ONB-01` to `ONB-04`; Bar chart, Funnel and Heatmap on Analytics; the list with the reasons: `components/90-kept-at-ui-level.js`). Only two plain helpers have no mark: the phone's keyboard (a gray block on `POST-02`, `NEW-01`, `NEW-08`) and the small note line under the title of a Bottom sheet.

#### New looks needed for real parts
None now. One known point: a secondary Button on a Bottom sheet has the same zinc 900 as the sheet, so its fill does not show. No screen has this; sheets use the primary Button.

Works already, no change needed: a like that is off (`HOME-11`), an Action pill with no count (`HOME-21`), a subscriber post that is unlocked (`HOME-31`), the primary Button switched off (`NEW-01`), the count of Media shown on its own in the picture viewer (`HOME-17`).

## Ideas (brainstorm variants)

Variants made in a brainstorm may create new parts, but they are only rough UI. They live on their own screen, in an "Ideas" row on the sheet. They go to the "New components" box or the storybook only when the designer confirms. If not confirmed, they stay in the Ideas row.

## After the parts are in the storybook

The feature's "New components" box stays on the sheet beside the feature. It shows **developer notes**, with only 1 or 2 example screens per card.

## Kept at UI level

When the designer decides a piece stays inside screens and is not a component, add it to the storybook menu "Not components → Kept at UI level" (reason and a small preview). Also write it in the feature file under "Decisions + why", so nobody adds it again by mistake.

## The product in three lines
- Artly is a social app for artists, like X and Threads but made for art. It is a case study.
- Artists post art for free. People follow, like, comment and repost.
- An artist can open a paid subscription. Subscribers get extra posts.
