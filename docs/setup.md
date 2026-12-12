# Set up a new project

Do this once, in the first chat of a new project. Ask the designer one topic at a time. Never fill values by rule.

**Artly:** the set-up is done (`"setupDone": true`). What was asked and decided is in `docs/setup-notes.md`.

## How to ask every set-up question

- **Recommended answer first.** Mark it "(recommended)" and give the other answers after it.
- **Say what each answer changes**, in one short line. For example:

| Question | Answer | What it changes |
|---|---|---|
| Platforms | Phone only (recommended for an app) | No hovered state on any part. Taps at least 44. |
| | Web or desktop | Every action gets a hovered state. |
| Themes | Dark only | One value per role token. The storybook hides the Light / Dark switch. |
| | Light and dark | Each role token gets a light and a dark value. |
| Brand color | A Tailwind scale | Steps come ready-made. Less to check. |
| | Custom scale | 11 steps made from the designer's color. Each step needs a contrast check. |
| Icon set | Remix, Lucide, Material, own | The look of every icon. Filled sets (Remix, Material) and line sets (Lucide) draw differently. |

- **Nothing is written to `tokens/` before the designer says yes.**
- Use the **token proposal sheet** (below) for every color, type and shape question.

## The token proposal sheet

The standard way to ask a color, type or shape question. Make a sheet on the rough canvas (for example `rough/proposal.html`, made by a small script so it is quick to redo). Do not ask with a long chat message.

For a color question, the sheet shows:

1. **My pick as an 11-step scale** (50 to 950), with the hex under each step and the picked step marked.
2. **Where each step is used**: a short tag under the step, like "button fill", "page", "muted text". Write "measured" when the value came from the designer's picture.
3. **Two comparison scales** next to it (for a violet brand: Tailwind indigo and Tailwind violet), so the designer can point.
4. **"Can you read text on it?"**: every fill with the text that sits on it, its contrast number, and pass or fail against 4.5.

For type: real text in each style, with its size and line height. For shape: a button, a card and a sheet with each corner value.

Put the question and the recommended answer at the top of each section. The designer answers in chat. After a yes, write the tokens and mark that section "Approved" on the sheet.

## The steps

0. **Fresh git.** A copy of the template still has the template's `.git`, so `origin` points to the template. Ask: "Start fresh git history? (recommended)". On yes: delete `.git`, run `git init -b main`, and commit. From then on **commit early and often**: a small commit after every approved step.
1. **Name:** ask for the product name and write it in `project.json`. It shows in the page titles.
   - **Work style:** ask "Speed first (several agents in parallel, more tokens) or tokens first (fewer agents)?" It depends on the project, so ask each time. Save it as `"workStyle": "speed"` or `"tokens"` in `project.json`.
   - **Host:** ask where to deploy. Vercel is recommended (not GitHub Pages). Details in `docs/deploy.md`. Nothing is deployed before the designer's yes.
2. **Rough screens first, and fast.** Ask for the first rough screens or pictures (8 to 10 screens). Draw them in `rough/` with plain values, no tokens. The design system is built from them, not before them.
   - Rough screens are only for picking a look. **No art agents** and **no long self-check loops.** Use real sample pictures from `samples/` (free licence, source written in `samples/SOURCES.md`), never drawn fake art. Avatars need real faces from a free-licence source too; until then leave faces out.
   - The rough canvas works like a real canvas from the start: drag to move, zoom, Fit and 100%.
   - Ask **"Which icon set?"** now (Remix, Lucide, Material, or own), before screens are drawn with made-up icons.
   - Tell the designer: until set-up is done, the storybook and the sheet show the template's placeholder tokens, with the banner **"Placeholder tokens · set-up not done yet"**.
3. **Ask the questions** in `docs/naming-system.md`, section 7 ("Setting up a new project"), in that order, with proposal sheets.
4. **Fill the tokens** in `tokens/tokens.js` after each yes. Keep the structure: Primitive, Semantic, Component. The neutral (gray) scale's name is set once, at the top of the file (`NEUTRAL`).
5. **Icons:** put the chosen set in `tokens/icons.js` (24 x 24, one entry per icon name the parts use). Write the set's name and version at the top of the file.
6. **Adapt the starter parts** in `components/` to the new look. Delete the ones the product does not need, and add new ones as new files (`docs/how-to-add.md`). Each added or changed part gets a change note.
7. **Replace the example page** in `pages/10-example.js` with the product's own screens. Start a feature file for each feature (`docs/features/README.md`).
8. **Rebuild the first screens from the tokens** and compare them with the rough screens the designer agreed. A difference means a token is wrong.
9. **Check every name and value with the designer.** AI makes mistakes, and now is the easiest time to fix them.
10. **Set-up done:** set `"setupDone": true` in `project.json` and build. The placeholder banner goes away. Tell the designer.
11. **First version:** set `release/versions.js` to the first version, commit on `main`, make `preview` from `main`, and tag it (for example `v0.1.0`).

## Where tokens are read

Change a token in one place: `tokens/tokens.js`. These files read it:

| File | What it does with tokens |
|---|---|
| `tokens/tokens.js` | Holds every token. The neutral scale's name is set once at the top (`NEUTRAL`). Also holds `t()` and `ic()`. |
| `tokens/icons.js` | The icon drawings. |
| `build.py` | Loads both files into the storybook and the sheet. Stops on an unknown token name. |
| `engine/core.js` | Turns tokens into CSS variables (`button.padding.x` → `--button-padding-x`). |
| `engine/app.css` | The part styles. Uses only the CSS variables. |
| `engine/story/structure.js`, `engine/story/docs.js` | The Foundations pages: token structure, colors, type. |
| `engine/sheet/inspect.js` | The token panel when you click a screen. |
| `engine/tokens-json.js` | The developer export, `dist/tokens.json`. |
| `components/*.js`, `pages/*.js`, `changes/*.js` | Use token names only (through `t()` and `ic()`), never hex values. |
| `project.json` | The product name, `setupDone` and `workStyle`. |

To rename a token or a scale: change it in `tokens/tokens.js`, search for the old name in `components/`, `pages/` and `changes/`, then build. The build stops if a name was missed.
