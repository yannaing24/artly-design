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

1. Gather every new part of the feature into **one sheet section**, "New components for [feature]".
2. Give each part a suggestion: **new variant of** an existing part (which one), **merge with** another part, **new component**, **keep as a page** (not a part), or **drop** (already covered). Add a one-line why and the screens that use it.
3. Put this list on the sheet, not as a long chat reply. In chat, only point to it.
4. Nothing enters the storybook before the designer says yes. Each part that does gets a change note and a "New" or "Changed" badge.

## Ideas (brainstorm variants)

Variants made in a brainstorm may create new parts, but they are only rough UI. They live on their own screen, in an "Ideas" row on the sheet. They go to the "New components" box or the storybook only when the designer confirms. If not confirmed, they stay in the Ideas row.

## After the parts are in the storybook

The feature's "New components" box stays on the sheet beside the feature. It shows **developer notes**, with only 1 or 2 example screens per card.

## Kept at UI level

When the designer decides a piece stays inside screens and is not a component, add it to the storybook menu "Not components → Kept at UI level" (reason and a small preview). Also write it in the feature file under "Decisions + why", so nobody adds it again by mistake.
