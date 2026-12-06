# Working in this repo

This is a design repo: a storybook and a screen sheet built from small files. The designer owns the look and the tokens; developers own the code.
Read `README.md` first. Token rules: `docs/naming-system.md`. Adding parts and pages: `docs/how-to-add.md`. Feature files: `docs/features/`.

## A new project (first chat only)

If `project.json` still says "My App", this is a fresh copy of the template. Run the set-up in `docs/setup.md` before anything else: fresh git first, then ask the designer one topic at a time, with a recommended answer and a token proposal sheet. Never fill token values by rule. At the end, set `"setupDone": true` in `project.json` (this removes the "Placeholder tokens" banner).

## Rules

**Branches and approval**

1. **Ask before touching branches.** Ask before you make, switch or merge any branch. Say which branch and why.
2. **Always show `uat`.** Before showing the pages, make sure `uat` is checked out and built.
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

16. **Every added or changed part gets a change note** in `changes/` and a "New" or "Changed" badge, in the same step.
17. **Draft parts in a flow test:** new parts may stay as drafts on the sheet. When the flow is confirmed, gather them in one sheet section "New components for [feature]", each with a suggestion and a one-line why (`docs/features/README.md`). Nothing enters the storybook before the designer's yes.
18. **One feature file per feature** in `docs/features/` (from `docs/templates/FEATURE.md`). Update it in the same commit as the screens.
19. **Developer notes are short:** 1 to 4 short lines per screen, only what a developer cannot see (what a tap does, rules, edge cases).

**Subagents**

20. **Build work goes to subagents**, several at once, split by file so they never edit the same file. Give each a time limit, and stop a stuck one. Report each one as it finishes.
21. **Check before you say "ready".** After a subagent builds screens, check them by picture in a cheap subagent first.
