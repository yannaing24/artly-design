# Artist profile

| | |
|---|---|
| **Status** | Rough, look approved. Only the Posts tab is drawn |
| **Screens** | No screen ID yet. Rough: `rough/05-profile.html` |
| **Last change** | 2026-12-06 |

## Purpose
The home of one artist. It shows who they are and what they make, lets people follow them, and leads to their paid subscription.

## Concept
A big cover artwork that fades into the page, with the avatar sitting on its edge. Under the name, tabs split the artist's world: free posts, subscriber posts, about, and reviews of the subscription.

## Who uses it
Fans who want to see more of an artist. Later also the artist, looking at their own profile (not designed yet).

## User flow
1. The user taps an artist's name or avatar anywhere in the app.
2. They see the cover, the name, the short bio and the numbers.
3. They can tap **Follow**.
4. On the **Posts** tab they browse the picture grid. A tap on a picture opens the **Post** screen.
5. The **Subscribers** tab holds the subscriber-only posts and the **Subscribe** button.
6. The **About** tab holds the longer text and the style labels, like "Fantasy" and "Digital".
7. The **Reviews** tab holds what subscribers say about the subscription.

## What is on the screen
- **Cover art** at the top, fading into the page. On it: round glass buttons for back and "more".
- **Avatar** (92), over the bottom edge of the cover. To its right the violet **Follow** button.
- **Name** with verified badge, the handle, a two-line bio.
- **Number chips:** followers, posts, and the subscription rating with a star.
- **Tabs:** Posts (open), Subscribers (with a small lock), About, Reviews.
- **Picture grid:** three columns of square tiles.

## Rules and states
- There is no bar at the bottom and no Subscribe button on the Posts tab. Subscribe lives under the Subscribers tab.
- The rating star is amber 400.
- Not designed yet: the other three tabs, the "following" state of the button, the artist's own profile, an artist with no subscription, an empty grid.

## Open questions
- The Follow button place: the designer pointed at a place with a picture that did not show it clearly. It sits right of the avatar now. Confirm.
- The grid tiles have 14 px corners. 14 is not on the number list, so they become 12 or 16 when the grid is built.
- The rating page the designer likes (reference 04) is planned for the Reviews tab, the subscribe flow and the creator area. Not confirmed yet.
- The Subscribe button should get the glow, and some avatars a glowing border (the designer said "later").

## Files
- Rough screen: `rough/05-profile.html`. Reference pictures: `docs/references/01-profile-detail.png`, `04-ratings-reviews.png`.
- Tokens it leans on: `action.brand.strong.*`, `action.neutral.subtle.*`, `plt.amber.strong.1`, `border.soft`, `stroke.strong` (line under the open tab), `radius.full`.

## Log
| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-06 | Colors, Inter and icon sizes follow the approved tokens | Foundation tokens were approved |
| 2026-12-06 | Follow moved next to the avatar. The bottom bar and the Subscribe button were removed | The designer: Subscribe goes under the Subscribers tab |
| 2026-12-06 | Tabs added under the name block: Posts, Subscribers, About, Reviews. Posts is a picture grid | The designer asked for several tabs |
| 2026-12-06 | Style labels ("Fantasy", "Digital") left this screen; they belong to About. The reviews card became the Reviews tab | The designer asked what the labels were; they were unclear in that place |
| 2026-12-06 | First rough screen, built after reference 01 (cover, avatar on the edge, chips, gallery row, reviews, two buttons at the bottom) | The designer's main reference |
