# Feature knowledge base

One `.md` file per feature (not per screen), so a new chat or a developer can catch up fast. Each file has the same sections: Purpose, User flow, Screens, Parts used, Decisions + why, Open questions, Log. Copy `docs/templates/FEATURE.md` to start one.

## Rules

- Create the file when a feature starts. Read it before you work on the feature.
- Update it **in the same commit** as the screens it talks about.
- Keep the log short: one line per change, with a link to its file in `changes/`. Do not copy the change notes.
- Keep the list below up to date.

## Features

| Feature | File | Status | Screens | Last change |
|---|---|---|---|---|
| [Feature name] | [feature-name.md](feature-name.md) | Rough / Draft / In review / Approved / Built | `ID-01` to `ID-05` | YYYY-MM-DD |

## Not started yet
Features that are known but not drawn: …

## Draft parts

While a flow is a test, new parts may stay as **drafts**: drawn only on the screen sheet, with no storybook page and no component tokens. List each one under "Parts used" in its feature file.

When the designer confirms the flow:

1. Gather every new or changed part of the feature into **one sheet section**, "New components for [feature]". Mark a new part on its screen with `data-draft="Name"`, and a part we have that is drawn changed with `data-changed="Part"` (its card is tagged "Changed part").
2. Give each card **one suggestion** and a one-line why: **Make a component**, **New variant of [part]**, **Change [part] for everyone**, or **Keep at UI level**. The card also lists the screens that use it. A card with no suggestion stops the build.
3. The page **"New components (review)"** (`pages/90-review.js`) gathers the cards of every feature by itself, with a summary on top grouped by suggestion. Parts we suggest to keep at UI level are left out there and named in one line.
4. Put this list on the sheet, not as a long chat reply. In chat, only point to it.
5. Nothing enters the storybook before the designer says yes. Each part that does gets a change note and a "New" or "Changed" badge.

While a section still has a screen that is not "Ready" (ideas do not count), it is blue with a NEW chip, and its "New components" box too. It turns gray by itself when every screen is Ready.

## Ideas (brainstorm variants)

Variants made in a brainstorm may create new parts, but they are only rough UI. They live on their own screen, in an "Ideas" row on the sheet. They go to the "New components" box or the storybook only when the designer confirms. If not confirmed, they stay in the Ideas row.

## After the parts are in the storybook

The feature's "New components" box stays on the sheet beside the feature. It shows **developer notes**, with only 1 or 2 example screens per card.

## Kept at UI level

When the designer decides a piece stays inside screens and is not a component, add it to the storybook menu "Not components → Kept at UI level" (reason and a small preview). Also write it in the feature file under "Decisions + why", so nobody adds it again by mistake.
