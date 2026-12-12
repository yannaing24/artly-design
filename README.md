# Artly: design playground

The design of **Artly**, a social app for artists: a **storybook** (tokens and components) and a **screen sheet** (every screen, by flow, with developer notes). Plain HTML mock UI with no app logic, so any tech stack and any AI agent can build from it. The designer owns the look and the tokens; developers own the code.

Made from the Design Playground template (remote `template`; never push there). The set-up is done (`"setupDone": true` in `project.json`); its notes and decisions are in `docs/setup-notes.md`.

## Links

| What | Link |
|---|---|
| Repo | https://github.com/yannaing24/artly-design |
| `main` (approved, what developers use) | https://artly-design.vercel.app |
| `preview` (work to review) | https://preview-artly-design.vercel.app (the old https://uat-artly-design.vercel.app still works) |

Each site has `storybook.html` and `screen-sheet.html`. How to deploy: `docs/deploy.md`.

Commit early and often: a small commit after each approved step.

## Open it

```
python3 build.py
python3 serve.py
```

Then open `http://localhost:8790/storybook.html` and `http://localhost:8790/screen-sheet.html`. `serve.py` stops the browser from keeping old copies. You can also open the files in `dist/` directly in a normal browser.

**How the screen sheet is arranged:** the side menu lists pages, like pages in Figma. Each feature (Home, Post, New post, ...) is a page with its own canvas: only that feature's box and, beside it, the box of its new components are on it. "All screens" is one page with everything. Each page keeps its own place and zoom, and the address names the page (`screen-sheet.html#home`), so a link opens a page and a reload stays on it. A search hit, a screen chip on a card and "Go to HOME-01" switch to the page where that screen lives. On a page: one gray box per feature, with its name tag at the top left. In a box, each flow is one line of screens, left to right, joined by arrows; a side way drops down on a new line with a bent arrow; edge cases sit in a tinted box. A flow that starts on a screen from another place starts with that screen shown again (marked "shown again", not counted as a screen): click it for its notes and a jump to where the screen itself sits. A screen shows only its ID, name and status: click it to read its developer notes, what it is made of and its draft parts. To find a screen, type in the search field on top of the list at the left (or press `/`): it looks in screen IDs, screen names, feature names and developer notes. **To see what changed:** turn on the "Changes" switch in the bar at the bottom right, beside the zoom. On the page that is open, the screens with no badge fade (and the boxes of cards), and each new or changed screen gets a ring in the color of its badge: green for New, amber for Changed. Beside the switch, pick All, New or Changed. The side menu then lists those screens, with the line of their change note; a click on a row goes to the screen. The switch and the choice stay on when you change pages. `screen-sheet.html#changes` opens "All screens" with the switch on (this replaced the old "Changes" page).

**The storybook's part pages:** one block per variant, that is per different kind of the same part (like Primary and Secondary button). A state (default, pressed, on, loading) is never a block: it is in the State picker of the block, with one row per state in its token table. A piece of a part that has its own states becomes its own atom. Each block shows the part on a gray canvas with numbered pointers to its own tokens, and its token tables under it. Smaller parts inside it are marked by name and listed under "Uses"; a click opens their page. Each block has two switches in its tool row, beside the zoom and the Guide button. A mode is on for that block only, one at a time, and every new page starts with both off. **Playground:** the part works for real: press it and tap it, and its states and tokens change (the switch is dimmed when there is nothing to play). **Inspect:** move over a piece to see its tokens, text style, corner, padding, gaps and size, as in a browser's inspector; a click keeps the panel, Esc lets go. A click on any token or value copies it (in the Inspect panel, "Tokens on this part", the token tables, the Foundations pages and the inspector of the screen sheet), with a short "Copied" beside it. How a page names its variants and how it plays is written at the top of `engine/story/story.js`.

`dist/` is made by the build and is not saved in git, so features never clash in it. Run the build after every change and every merge.

## What is inside

| Folder | What | Who edits it |
|---|---|---|
| `tokens/` | Every token: Primitive, Semantic, Component. Placeholder values until set-up | The designer |
| `components/` | One file per component: how it is drawn, its kit entry, its storybook page | The designer, one file per component |
| `pages/` | One file per feature box of the sheet (a big feature may use a few files): the lines of its flows, its screens and their developer notes. The data shape is explained at the top of `pages/00-shared.js` | The designer, one file per feature |
| `changes/` | One file per feature: what is new, changed or fixed, for badges and change logs | The designer, one file per feature |
| `release/versions.js` | The list of versions | Only at a release |
| `docs/` | Naming system, set-up steps, how to add parts and pages (`how-to-add.md`), templates for review notes, hand-off notes and feature files | Rarely |
| `docs/features/` | The knowledge base: one file per screen or feature, with its purpose, concept, user flow, rules, open questions and a dated log. Start with its `README.md` | With every change to a screen or feature |
| `engine/` | The code of the storybook and the sheet | Rarely |

**Parts** started from the template's starter parts and now have Artly's looks. Each part's page in the storybook says how to use it.

To add a part, a page or a change note, copy the examples in `docs/how-to-add.md`.

The order of files in `components/` and `pages/` is the order in the menus. Number groups: 10s atoms, 40s molecules, 70s organisms.

The build stops with a clear message if a token name is unknown, a screen ID is used twice, or the map of the sheet is wrong (a screen placed twice, placed nowhere, or not known).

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
