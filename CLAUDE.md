# Working in this repo

This is a design repo: a storybook and a screen sheet built from small files. The designer owns the look and the tokens; developers own the code.
Read `README.md` first. Token rules: `docs/naming-system.md`. Adding parts and pages: `docs/how-to-add.md`. Feature files: `docs/features/`. Artly's set-up notes and decisions: `docs/setup-notes.md`.

## A new project (first chat only)

If `project.json` still says "My App", this is a fresh copy of the template. Run the set-up in `docs/setup.md` before anything else: fresh git first, then ask the designer one topic at a time, with a recommended answer and a token proposal sheet. Never fill token values by rule. At the end, set `"setupDone": true` in `project.json` (this removes the "Placeholder tokens" banner).

## Rules

**Branches and approval**

1. **Ask before touching branches.** Ask before you make, switch or merge any branch. Say which branch and why.
2. **Always show `preview`.** Before showing the pages, make sure `preview` is checked out and built.
3. **Never change `main` directly**, except a small urgent fix (README, "Urgent fixes").
4. **Approval happens in a ticket** (ClickUp or Monday.com), never by a spoken OK.
5. **Unreleased changes are "In review"** until their version is in `release/versions.js`. Add the version only at a release.
6. **Commit early and often:** small commits with plain messages, after each approved step.

**Showing pages**

7. **Build, then open.** Run `python3 build.py`; open or reload a page only after the build passes, with a fresh address (`?v=<time>`).
8. **Reload the open tab.** Do not open a new tab each time.
9. **Serve every page through `python3 serve.py`**, rough and mood-board pages too, so the browser never shows old copies.

**Working with the designer**

10. **Several changes in one request:** write a short plan back (3 to 5 lines) and wait for a yes.
11. **Flows: list first, then draw.** For "make a flow", list (1) the real screens and (2) the states and scenarios on each. Wait for a yes, then draw.
12. **Long lists go on the canvas**, not in a long chat reply. In chat, point to them.

**Tokens**

13. **Follow `docs/naming-system.md`.** A part's color token points to a role token, never to a raw color. No hover state on phone-only products.
14. **Say the layer** when you name a token in chat: raw (Primitive), role (Semantic) or part (Component).
15. **Text style first:** name the text style token (like `type.body.md`) before font and size.

**Parts, screens and notes**

16. **Every added or changed part gets a change note** in `changes/` and a "New" or "Changed" badge, in the same step. Write it short, in easy English, and name the variant or state first ("Ghost: no fill until it is pressed."), so the badge, the What changed box and the Show link go there. The build warns when a note points nowhere.
17. **Usage, not notes.** Under each part's preview there are only two boxes: a gray Usage box (2 to 5 easy lines on when and how to use it; no token names, colors or px) and, only while in review, a What changed box on the changed variant (a new part: on every variant). It uses the badge color (New, Changed, Fixed) with a badge on each line.
18. **New things look different.** A sheet section that still has a screen that is not "Ready" (ideas do not count) gets the blue background and a NEW chip; its Components box follows it. Old sections keep their normal color. No border, no glow. It turns off by itself.
19. **Every new or changed part gets a suggestion.** In a flow test, new parts may stay as drafts on the sheet. When the flow is confirmed, gather them in one sheet section "New components for [feature]": a new part (`data-draft`) or a changed part (`data-changed`, card "Changed part"), each with one suggestion (Make a component, New variant of [part], Change [part] for everyone, Keep at UI level) and a one-line why. The page "New components (review)" gathers them all with a summary (`docs/features/README.md`). Nothing enters the storybook before the designer's yes.
20. **One feature file per feature** in `docs/features/` (from `docs/templates/FEATURE.md`). Update it in the same commit as the screens.
21. **Developer notes are short:** 1 to 4 short lines per screen, only what a developer cannot see (what a tap does, rules, edge cases).

**Subagents**

22. **Speed or tokens: ask per project.** At set-up, ask: "speed first (several agents in parallel, more tokens) or tokens first (fewer agents)?" Save it in `project.json` as `workStyle` (`"speed"` or `"tokens"`; `null` = ask). Follow it. With speed, split work by file so agents never edit the same file, give each a time limit, stop a stuck one and report each as it finishes.
23. **Check before you say "ready".** After a subagent builds screens, check them by picture in a cheap subagent first.
24. **Brainstorm variants stay rough.** Parts made in a brainstorm are rough UI that live only on their screen, in an "Ideas" row on the sheet. They go to the "New components" box or the storybook only after the designer confirms. If not confirmed, they stay in the Ideas row.
25. **Overlay parts show only the layer.** In the storybook, a bottom sheet, dialog or toast shows only the dim layer and the part, with no fake page behind.
26. **Kept at UI level.** When the designer decides a piece stays inside screens and is not a component, add it to the storybook menu "Not components → Kept at UI level" (reason and a small preview) and to the feature file, so nobody adds it again by mistake.
27. **"New components" box stays with the feature.** After a feature's parts are in the storybook, its box stays beside the feature on the sheet and shows developer notes, with only 1 or 2 example screens per card (`docs/features/README.md`).
28. **Real sample pictures only.** Mock screens use real pictures from `samples/` (`IMG` keys in `components/01-samples.js`), with source and licence written in `samples/SOURCES.md`. Never draw fake art. Never use faces without a free licence (not randomuser.me). Avatars too.
29. **Deploy by `docs/deploy.md`.** Build, then deploy `dist/` only. Ask the designer which host at set-up. Never deploy or publish without the designer's yes. Open and check every link before you send it.
30. **Light / Dark changes colors only.** Switching the theme never resets the picked properties, tab, zoom or scroll. Press `D` to switch on the storybook and the screen sheet (not while typing in a field).
31. **Fix the part once, every screen follows.** Screens only call the storybook part (its helper in `components/`), never a hand-drawn copy. So when a part is fixed in the storybook, every screen on the sheet is fixed at the same time. Check it after every change to parts or screens: `python3 build.py` (the Sync line says 0 hand-drawn copies, no "draws its own" warnings) and `engine/sheet/sync-audit.js` on the sheet, in Light and Dark. Fix any copy: replace it with the real part, or list it as Kept at UI level (rule 26). A proposed change marked `data-changed` (its card in the New components box) is skipped until the designer says yes. If a screen needs a look the part lacks, add an option to the part after the designer says yes.
