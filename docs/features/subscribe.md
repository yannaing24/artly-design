# Subscribe

| | |
|---|---|
| **Status** | First sketch, from the locked post only. Built from real parts and two UI-level pieces (no draft left). Not approved |
| **Screens** | `SUB-01` (subscribe sheet), `HOME-31` (the post after subscribing). No rough screen |
| **Last change** | 2026-12-07 |

## Purpose
Lets a fan pay an artist every month to see the artist's extra posts. This is how artists earn on Artly.

## Concept
Subscribing starts where the wish starts: on a locked post. One sheet says who, how much and what you get. One button pays. Then the same post opens up, so the user sees at once what they paid for.

## Who uses it
A fan who meets a subscriber-only post of an artist they do not subscribe to yet.

## User flow
1. The user sees a locked post in the feed (`HOME-02`) and taps **Subscribe · $4/mo**.
2. The subscribe sheet comes up (`SUB-01`): the artist, the price, three lines of what a subscriber gets, a big Subscribe button, and "Cancel any time".
3. Subscribe leaves to paying: the pay sheet of the phone or the store. Not designed yet.
4. After paying the user is back in the feed. The post is clear, and a toast says "You subscribe to Sora Tanaka" (`HOME-31`).
5. The same sheet is meant to open from the subscribe line on the Post page (`POST-01`: the teaser with blurred pictures, picked by the designer) and from the Artist profile.

## What is on the screen
- **Subscribe sheet (`SUB-01`):** the real Bottom sheet part over the dimmed feed. Artist row (avatar, name, verified badge, handle), the price "$4 a month", a check list with three lines, the primary Button "Subscribe" across the sheet, and a small line "Cancel any time".
- **After subscribing (`HOME-31`):** the real Post with a clear picture, and the real Toast at the top of the screen.

## Rules and states
- The price is per month and comes from the artist's own subscription.
- After subscribing, every locked post of that artist is clear. A subscriber-only post has no label of its own, locked or clear.
- A subscriber-only post has no repost pill, before and after subscribing.
- Not designed yet: paying, a payment that fails, already subscribed, cancel a subscription, the list of your subscriptions, subscription reviews, an artist opening their own subscription.

## Open questions
- After subscribing, does anything mark a subscriber-only post? On `HOME-31` it looks like any other post.
- How does paying work: Apple and Google in-app purchase, or our own checkout? This decides the screens after `SUB-01`.
- What do subscribers really get? The three lines on the sheet are sample text.
- Is there a free trial, or a yearly price?
- Should the Subscribe button glow like the + button? The designer said "later" (see [home-feed.md](home-feed.md)).
- ~~What do the pieces inside the sheet become?~~ Closed on 2026-12-07: the Artist row and the Check list both stay at UI level (`data-ui`; reasons on the storybook page "Kept at UI level"). The Check list becomes a part if the profile's Subscribers tab shows the same list.
- What comes after the tap on Subscribe: the pay sheet of the phone or the store, or a screen of our own?
- Is the price wording right ("$4 a month")?

## Files
- Sheet: box "Subscribe from a locked post", line "Subscribe", in `pages/40-subscribe.js`.
- Sheet: box "New components for Subscribe", beside that box, in `pages/41-subscribe-new-parts.js`. Its cards are read from the marks on `SUB-01` and `HOME-31`; the file holds one line, one drawing and one suggestion for each.
- The two UI-level pieces of the sheet (`subArtist`, `subPerks`) are in `pages/40-subscribe.js`; their layout is in the `.ul-` rules of `engine/app.css`.
- Real parts it uses: Bottom sheet, Toast, Post, Media (locked), Button, Avatar, Header tabs, Nav bar.

## Log
Newest first.

| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-07 | The Check list of the sheet stays at UI level: short lines with a check icon that say what a subscriber gets, on the subscribe sheet only. It is marked `data-ui="Check list"` and is on the storybook page "Kept at UI level". It becomes a part if the profile's Subscribers tab shows the same list. The box "New components for Subscribe" is gone from the sheet: nothing was made or changed for this feature. Its four questions are in "Open questions" above | The designer, looking at the Subscribe box: "we can leave this then" |
| 2026-12-07 | A box "New components for Subscribe" was added to the screen sheet, beside the box "Subscribe from a locked post". It is read from the marks on `SUB-01` and `HOME-31`. It has one card, the Check list, with a suggestion (UI level for now), then chips for the real parts and four questions for the designer. The price and "Cancel any time" are plain text with no mark, so they have no card. The suggestion is advice: nothing is decided, and no component or token was added | Asked by the designer: "please extract components, which is new, from 'subscribe from the locked post' one" |
| 2026-12-07 | The artist row of the sheet on `SUB-01` stays at UI level: it is not a component and no longer a draft. It is built from real parts (Avatar, the name, Verified badge, the handle) and marked `data-ui="Artist row"`, so the panel of the screen lists it under "UI level (not components)". The Check list is still a draft | The designer kept the Artist row at UI level: it is one piece of a bigger thing. Verified badge became a real part |
| 2026-12-06 | `SUB-01` uses the real Bottom sheet part, `HOME-31` the real Toast at the top. The feed behind them has pinned tabs | Toast and Bottom sheet became real parts; the designer: "tabs should stay at the top while scrolling" |
| 2026-12-06 | The "Subscribers only" label is gone from the post, locked and clear | The designer: "we dun need this" |
| 2026-12-06 | The screen sheet now shows one box per feature and one flow per line, with arrows from screen to screen. Edge cases sit in their own tinted box. The notes of a screen show when it is clicked, and they are now short (rule 11 in `CLAUDE.md`). The page file is now `pages/40-subscribe.js` | Asked by the designer, with a reference picture: "be like this. one flow per line" |
| 2026-12-06 | First sketch: the subscribe sheet (`SUB-01`) and the post after subscribing (`HOME-31`) | The designer asked for every flow that starts on Home, to see which parts are missing |
