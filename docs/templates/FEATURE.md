# [Feature name]

| | |
|---|---|
| **Status** | Rough / Draft / In review / Approved / Built |
| **Screens** | [screen IDs, like `HOME-01` to `HOME-08`, or the rough file while there is no ID] |
| **Last change** | [YYYY-MM-DD] |

One file per feature, not per screen. Update it in the same commit as the screens. Read it before you work on the feature.

## Purpose
Why this exists. What problem it solves, in one or two lines.

## User flow
Numbered steps. Start where the user comes from, end where they go next.

1. …
2. …

## Screens
The real screens first, then the states and scenarios on each.

| Screen | What it shows | Flow or state |
|---|---|---|
| `ID-01` | … | Line "Browse", step 1 |
| `ID-04` | … | Edge case: empty |

## Parts used
Real parts link to their storybook page. Draft parts (only on the sheet, not in the storybook yet) stay in this list until the designer decides.

| Part | Real or draft | Notes |
|---|---|---|
| Button | Real | primary, small |
| [New part] | Draft | Suggestion: new variant of … / merge with … / new component / keep as a page / drop |

## Decisions + why
One line each, dated. What was decided, why, and who asked.

- YYYY-MM-DD: … because …

## Open questions
What is not decided or not designed yet. Remove a line when it is answered, and write the answer in "Decisions + why".

- …

## Log
Newest first. One short line per change. Link to the change notes in `changes/`, do not copy them.

| Date | What changed | Change notes |
|---|---|---|
| YYYY-MM-DD | … | `changes/0.2.0-[feature].js` |
