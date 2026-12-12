# Notifications

| | |
|---|---|
| **Status** | Rough, look approved |
| **Screens** | No screen ID yet. Rough: `rough/08-notifications.html` |
| **Last change** | 2026-12-06 |

## Purpose
Tells the user what happened while they were away: reactions to their art, new followers, and for artists, new subscribers, ratings and payouts.

## Concept
One list, newest first, grouped by day. Every row shows who did it, what they did, and the post it is about. Money and subscriber news stand out in violet, because that is what artists care about most.

## Who uses it
Everyone. Artists with a subscription get the extra kinds: subscribed, rated, payout.

## User flow
1. The user taps the bell in the nav. A dot on the bell means there is news.
2. They read the list. New rows have a small violet dot.
3. They can filter with the chips: All, Likes, Comments, Follows, Subscribers.
4. A tap on a row opens what it is about: the post, the person's profile, or the payout.
5. On a "started following you" row they can tap **Follow back**.
6. The check button at the top marks everything as read.

## What is on the screen
- **Title** "Notifications" (same size as the Home tabs) and a round "mark all read" button.
- **Filter chips**, scrolling sideways. The chosen chip is white. "Subscribers" is soft violet with a sparkle icon.
- **Day labels:** "Today" with a count of new ones, then "This week".
- **Rows:** an avatar (40) with a small icon on its corner that shows the kind, the text with the name in bold, the time. On the right: a thumbnail of the post, a button, or an amount.
- **Kinds shown:** subscribed (with "+$5/mo"), liked, commented (with the comment), followed (with Follow back), reposted, rated the subscription (with stars and the review), payout (from Artly, with the amount), mentioned.
- **Floating nav** with the bell active, and the flat round + button.

## Rules and states
- Unread rows have a violet dot and brighter text. Read rows are dimmer.
- Several likes on one post are grouped: "Lena Vogel and 23 others".
- Avatars here stay 40 px, bigger than in the feed (32).
- Not designed yet: no notifications at all, loading, notification settings.

## Open questions
- Where does each kind of row lead exactly? Payout and rating have no screen yet.
- Since Inter is wider than the old font, some rows wrap to two lines. Is that fine, or should the text be shorter?

## Files
- Rough screen: `rough/08-notifications.html`.
- Tokens it leans on: `action.neutral.strong.*` (chosen chip), `action.brand.subtle.*`, `action.brand.strong.*` (Follow back), `text.brand`, `plt.rose.strong.1`, `plt.amber.strong.1`.

## Log
| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-06 | "Subscribers" chip label is light on soft violet. Colors, Inter and icon sizes follow the approved tokens | Foundation tokens were approved |
| 2026-12-06 | Title is 22 px, like the Home tabs | The designer said yes to matching Home |
| 2026-12-06 | The designer said this screen is OK as it is | First review |
| 2026-12-06 | First rough screen | |
