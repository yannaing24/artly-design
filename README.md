# Design Playground (template)

A starter for a new product's design: a **storybook** (tokens and components) and a **screen sheet** (every screen, by flow, with developer notes). Plain HTML mock UI with no app logic, so any tech stack and any AI agent can build from it. The designer owns the look and the tokens; developers own the code.

## Start a new project

1. Copy (or clone) this folder and give it the product's name.
2. **Start fresh git history** in the copy, so it does not point to the template: delete its `.git` folder, then run `git init -b main` and commit. (If you forget, the agent asks first.)
3. Open a chat in the new folder. The agent sees `project.json` still says "My App" and runs the set-up in `docs/setup.md`: it asks for your brand, fonts, gray, icon set, corners and so on, one topic at a time. Each question comes with a recommended answer and a proposal sheet. Nothing goes into the tokens before your yes.
4. Until the set-up is done, the storybook and the sheet show a "Placeholder tokens · set-up not done yet" banner. At the end the agent sets `"setupDone": true` in `project.json` and the banner goes away.
5. After the set-up: commit on `main`, then make `preview` from `main` and tag `v0.1.0`.

Commit early and often: a small commit after each approved step.

## Open it

```
python3 build.py
python3 serve.py
```

Then open `http://localhost:8790/storybook.html` and `http://localhost:8790/screen-sheet.html`. `serve.py` stops the browser from keeping old copies. You can also open the files in `dist/` directly in a normal browser.

`dist/` is made by the build and is not saved in git, so features never clash in it. Run the build after every change and every merge.

## What is inside

| Folder | What | Who edits it |
|---|---|---|
| `tokens/` | Every token: Primitive, Semantic, Component. Placeholder values until set-up | The designer |
| `components/` | One file per component: how it is drawn, its kit entry, its storybook page | The designer, one file per component |
| `pages/` | One file per sheet page: its screens and their developer notes | The designer, one file per page |
| `changes/` | One file per feature: what is new, changed or fixed, for badges and change logs | The designer, one file per feature |
| `release/versions.js` | The list of versions | Only at a release |
| `docs/` | Naming system, set-up steps, how to add parts and pages (`how-to-add.md`), templates for review notes, hand-off notes and feature files | Rarely |
| `docs/features/` | One file per feature: purpose, flow, screens, parts, decisions, log | With every screen change |
| `engine/` | The code of the storybook and the sheet | Rarely |

**Starter parts:** Button, Icon button, Badge, Chip, Avatar, Switch, Checkbox, List item, Top bar, Nav bar, Toast, Empty state, Card, Bottom sheet. They have placeholder looks: adapt or delete them at set-up.

To add a part, a page or a change note, copy the examples in `docs/how-to-add.md`.

The order of files in `components/` and `pages/` is the order in the menus. Number groups: 10s atoms, 40s molecules, 70s organisms.

The build stops with a clear message if a token name is unknown or a screen ID is used twice.

## Features

- **Token names are click-to-copy** everywhere, with a copy icon on hover.
- **Sheet pages are separate canvases** (like Figma pages), not filters.
- **Changes on the sheet:** a "Changes" switch shows rings (green New, amber Changed). Filter All / New / Changed, and a Changes list.
- **New sections look different:** a sheet section with a screen that is not "Ready" yet is blue with a NEW chip (its "New components" box too). It turns gray by itself.
- **Review page:** "New components (review)" gathers every new and changed part, each with our suggestion and a one-line why, and a summary on top.
- **Part pages: Usage and What changed.** Under each preview, a gray Usage box (how to use the part) and, while in review, a What changed box in the badge color (New, Changed, Fixed) on the variant that changed. The variant heading gets the badge too.
- **Show links:** every change-log line has a Show link that jumps to the exact variant, state or token row and lights it up. The build warns when a change note points nowhere.
- **Token tables show the role token:** one swatch and the role (Semantic) token each part token points to.
- **Ideas row:** brainstorm variants stay rough on their screen until the designer confirms them.
- **Storybook menu "Not components → Kept at UI level":** pieces kept inside screens, each with its reason and a small preview.
- **Real sample pictures** with a free licence are in `samples/` (sources in `samples/SOURCES.md`).

## Branches

| Branch | For |
|---|---|
| `main` | Approved work. Developers use only this. |
| `preview` | Work to show for review. Not final: do not build from it. |
| `feature/name` | One new feature. Starts from `main`. |

1. Start a feature branch from `main` (or, with one feature at a time, work on `preview`). Add new files; leave old pages alone.
2. Show it on `preview`. A new page sits next to the old one.
3. Deploy `preview` and write a review note from `docs/templates/PREVIEW-REVIEW.md`.
4. Get the approval in a ticket (ClickUp or Monday.com), with the version and the screen IDs. A spoken OK does not count.
5. Replace the old page with the approved one, keeping the same screen ID.
6. Release: add the version to `release/versions.js`, merge into `main`, merge `main` back into `preview`, tag it (`v0.2.0`), deploy, and write the hand-off note from `docs/templates/HANDOFF.md`.
7. After developers build it and you test the live app, clear that feature's badges.

### Urgent fixes

A small, easy fix may go straight to `main`: fix, build, deploy, write a short hand-off note, then merge `main` into `preview` so `preview` has the fix too.

### Going back

Each release has a tag (`v0.1.0`, `v0.2.0`), so you can ask: "Undo version 0.2.0 on main, but keep everything else." The storybook's version menu shows what each version had, for looking only.

## Deploy

Deploy `main` and `preview` as two separate sites (Vercel recommended; steps and rollback in `docs/deploy.md`), so reviewers can compare them. Build a copy of each branch in a temporary folder, so the working folder stays on its branch. Free links are public: anyone with the link can open them.

## Keyboard shortcuts

| Key | Where | What it does |
|---|---|---|
| `D` | Storybook and screen sheet | Switch Light / Dark. Your picks (properties, tab, zoom, scroll) stay. |
| `/` | Screen sheet | Search screens. |
| `Esc` | Both | Close a menu, the Inspect pin or the side panel. |

Keys do nothing while you type in a field. Cmd + N, Cmd + T and Cmd + W belong to the browser, so pages cannot use them.
