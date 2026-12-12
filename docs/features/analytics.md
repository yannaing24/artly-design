# Analytics (creator dashboard)

| | |
|---|---|
| **Status** | Free mock screens (Draft): `ANL-01` to `ANL-07`. Parts approved: Stat card, Chart, Split bar, Source bars, Post stats row in the storybook; Bar chart, Funnel, Heatmap kept at UI level |
| **Screens** | `ANL-01`, `ANL-02`, `ANL-03`, `ANL-04`, `ANL-05`, `ANL-06`, `ANL-07`. The way in: `PROF-14` (Dashboard button) |
| **Last change** | 2026-12-07 |

## Purpose
An artist who opens a subscription needs one place to see how all their posts, subscribers and earnings are doing.

## Concept
A calm dashboard. Big numbers first, then one chart, then the way to more detail. Few colors: violet for the chosen thing, green for "up", red only for "down". Charts are simple and easy to read on the dark page.

## Who uses it
An artist, on their own profile. Mostly artists with a subscription; a new artist sees the empty version.

## User flow
1. On your own profile (`PROF-14`), tap Dashboard.
2. Overview (`ANL-01`): pick a period, read the four numbers and the chart.
3. Tap All posts: the list of posts with their numbers (`ANL-02`), then one post (`ANL-03`). Drawn in `pages/71-analytics-posts.js`.
4. Or tap another tile: Growth (`ANL-06`): this period against the last one, and the funnel from views to subscribers. Audience (`ANL-07`). Subscribers (`ANL-04`): plans, earnings by week, next payout, rating.
5. A new artist with no posts sees `ANL-05` instead of the numbers.

## What is on the screen
- **Top bar**: back, title "Dashboard".
- **Period chips** (real Chip): 7 days, 30 days, 90 days. They change every number and chart.
- **Stat cards** (`ANL-01`): earnings, subscribers, followers, views. Each has a change pill (up green, down red). Tap a card to show it in the chart; that card has a violet edge.
- **Line chart** (`ANL-01`): the chosen number per day, with a soft area, light grid, axis labels and the last value in a bubble.
- **Four tiles** (`ANL-01`, 2 x 2, the real List item in a Card): All posts, Growth, Audience, Subscribers.
- **Subscribers card** (`ANL-04`): total, change, new and cancelled, and a split bar per plan (Sketch, Studio, Atelier).
- **Earnings card** (`ANL-04`): total, change, a bar chart by week (this week in violet), and the next payout row (real List item).
- **Rating** (`ANL-04`): the real Rating summary.
- **No data yet** (`ANL-05`): quiet stat cards, a ghost of the chart, the real Empty state with New post.
- **Growth** (`ANL-06`): the period chips, the Comparison chart of views per day (real Chips: Views or Followers), and the Funnel from views to subscribers.
- **All posts** (`ANL-02`): the period chips, the best post of the period in a Card (Badge "Best post"), then a count and a sort button (Best first or Newest first), then one **Post stats row** per post: thumbnail, caption, day, views, likes, saves and a small sparkline. A subscriber-only post has a small lock on its thumbnail. Tap a row: `ANL-03`.
- **One post** (`ANL-03`): the picture (small) with the caption and the day. Tap it: the post (`POST-01`). Then Views and Likes as Stat cards (change against the artist's usual post), Comments, Reposts and Saves as small stat cards, views per day (Line chart), and one Card with **Source bars** (Home, Profile, Search, Shared) and a Split bar (followers or not).
- **Audience** (`ANL-07`): the period chips, the **Heatmap** "Best time to post" (Mon to Sun by 3-hour slots, 5 steps from quiet gray to violet, a ring and a Badge on the best slot: Sun 18–21, a Less to More legend), "Where your fans are" (top 5 countries as Source bars), and "New vs returning" (Split bar).

## The chart pieces (drafts, in `pages/70-analytics.js`)
Both analytics files use them. Marked `data-draft` on their root.
- `anPeriod()`: the period chips (real Chip), 30 days chosen.
- `anStat(label, value, change, o)`: draws the real **Stat card** (`components/4F-statcard.js`). change "+18%" or "-6%"; `o.on` for the chosen card; `o.ghost` for no data.
- `chartLine(points, o)`: the real **Chart**, kind line (`components/4H-chart.js`). x labels, value format, bubble text, height; `o.ghost` is its ghost state (no data).
- `anBars(values, labels, o)`: **Bar chart**. The current bar is violet, the others gray.
- `splitBar(parts)`: the real **Split bar** (`components/4I-splitbar.js`) with a legend (dot, name, count, share). Three violets from dark to light, checked for contrast on the Card.
- `chartCompare(cur, prev, o)`: the real **Chart**, kind compare (`components/4H-chart.js`). This period (violet line, soft area) against the last period (dashed gray), legend with totals, 4 axis labels, one chosen day with a guide, two dots and a tooltip card (date, both values, the difference).
- `anFunnel(steps)`: **Funnel**. One row per step: a bar that gets shorter and a deeper violet, its number, and the rate between steps; the overall rate under a line.
- In `pages/71-analytics-posts.js` (prefix `anp`): `anpRow`, the real **Post stats row** (`components/4G-poststatsrow.js`, with its sparkline), `sourceBars`, the real **Source bars** (`components/4J-sourcebars.js`), and `anpMini`, the real Stat card at size sm (no change pill), and **Heatmap** (`anpHeat`). An up change in these pieces is green (`plt.green.strong.1`, with an up arrow), as on the best post line of `ANL-02`.

## Rules and states
- Up is green (`plt.green.strong.1`), down is red, no change is gray. Violet stays for the charted line and the chosen card.
- Funnel: the bar lengths only show the order of the steps; the numbers and the rates are the data.
- Numbers use tabular figures, so they line up.
- Sample numbers are Kofi Mensah's (30 days): earnings $1,284 (+18%), subscribers 268 (+24), followers 12.4K (+3.1%), views 86.2K (-6%).
- No data: numbers show from the day after the first post.

## Open questions
- Payout rules: when is the payout, is there a minimum, and how big is Artly's fee? The screens guess: earnings after the fee, paid on the 15th for the month before.
- Which period is the default? The screens use 30 days.
- Money in which currency? The screens use US dollars.
- Do artists with no subscription see the dashboard (followers and views only)? `PROF-14` shows Mina, who has no subscription, while the dashboard shows Kofi's numbers.
- One post: what is "your usual post" (the screens guess: the middle post of the last 30 days)? Does the sort need more choices (most likes, most saves)?

## Files
- Screens: `pages/70-analytics.js` (`ANL-01`, `ANL-04`, `ANL-05`, `ANL-06`, the chart pieces, the map of the box), `pages/71-analytics-posts.js` (`ANL-02`, `ANL-03`, `ANL-07`).
- Layout: the `.an-` block at the end of `engine/app.css`; the `.anp-` block for `ANL-02` and `ANL-03`.
- Change notes: `changes/0.2.0-analytics.js`, and `changes/0.2.0-analytics-posts.js` for `ANL-02` and `ANL-03`.
- The way in: the Dashboard button on `PROF-14` (`pages/51-profile-flows.js`).
- Box of real parts: `pages/72-analytics-components.js` ("New components for Analytics", beside the Analytics box): one card per part made for Analytics, with developer notes, and the row of pieces kept at UI level (`components/90-kept-at-ui-level.js`, change note `changes/0.2.0-analytics-kept.js`). The open questions live here only (the box shows none).

## Log
Newest first. One line for every change or decision, with the reason and who asked.

| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-07 | Chart, Split bar and Source bars are real storybook parts (`components/4H-chart.js`, `4I-splitbar.js`, `4J-sourcebars.js`, tokens `chart.*`, `splitBar.*`, `sourceBars.*`). Chart has two blocks, line and compare; ghost (line) and chosen day (compare) are states. Split bar: parts 2 or 3 is a picker. Source bars: short or long names is a picker. The ANL screens draw them; they look the same (measured: at most 1 of 255 in color, from rounding) | Designer approved the suggestions of the box |
| 2026-12-07 | Stat card and Post stats row are real storybook parts (`components/4F-statcard.js`, `components/4G-poststatsrow.js`, tokens `statCard.*`, `postStatsRow.*`). One block each. Stat card: states default, pressed, chosen, no data; pickers Change (up, down) and Size (md, sm). Post stats row: states default, pressed; pickers Size (md, lg) and Subscribers only. `ANL-01`, `ANL-02`, `ANL-03`, `ANL-05` draw them (`data-c`); measured the same as before | The designer approved the suggestions of the box "New components for Analytics" |
| 2026-12-07 | Analytics parts approved: Stat card, Chart, Split bar, Source bars, Post stats row to the storybook; Bar chart, Funnel, Heatmap UI level | Designer said yes to all suggestions |
| 2026-12-07 | New box "New components for Analytics" beside the Analytics box: one card per draft piece (9), with its options, a suggestion (storybook or UI level), the real parts used, and the open questions. Options no screen used are removed from the chart pieces (sizes, colors, names and formats of Line chart, Bar chart, Comparison chart, Funnel, Split bar, Sparkline; the chosen period); the screens look the same (pixel check) | The designer: "Make a new components box for onboarding and analytics. You can remove unused optional variants from them." |
| 2026-12-07 | `ANL-06` Growth: a new Comparison chart (this period against the last, a chosen day with a tooltip) and a new Funnel (views to subscribers). `ANL-01` has four tiles now (All posts, Growth, Audience, Subscribers). Up changes are green (`plt.green.strong.1`); the open question on green is answered | The designer: "add more charts, like 2 to 3 detailed ones" and "Can add a plt color for green and use it." |
| 2026-12-07 | `ANL-07` Audience with a new Heatmap (best time to post), top countries and new vs returning; the "2.3× your usual views" line on `ANL-02` is green now | The designer: "add more charts, like 2 to 3 detailed ones", and "Can add a plt color for green and use it" |
| 2026-12-07 | Free mock of the post screens: `ANL-02` all posts (best post on top, sort, a row per post with a sparkline, a lock on subscriber-only posts) and `ANL-03` one post (stat cards, views per day, where people came from, followers or not). Sample numbers: Kofi's sunrise post, 18.4K views, 2.1K likes, 342 saves | The same request: a place to analyze all posts, with chart components |
| 2026-12-07 | First free mock: `ANL-01` overview, `ANL-04` subscribers and earnings, `ANL-05` no data yet, the chart pieces, and a soft Dashboard button next to Edit profile on `PROF-14` | The designer: "Next: analytics for creators. The people who open a subscription need a place to analyze all their posts. I only need about 4 screens." and "Do only mock UIs, freely. For analysis, it is better to have chart components." |
