# Working in this repo

This is a design repo: a storybook and a screen sheet built from small files. The designer owns the look and the tokens; developers own the code.
Read `README.md` first. Token rules are in `docs/naming-system.md`.

## A new project (first chat only)

If `project.json` still says "My App", this is a fresh copy of the template. Run the set-up in `docs/setup.md` before anything else: ask the designer, one topic at a time, and never fill token values by rule.

## Rules

1. **Ask before touching branches.** Ask the designer before you make, switch or merge any branch. Say which branch and why.
2. **Always show `uat`.** Before showing the pages, make sure `uat` is checked out and built. A feature branch has only its own work.
3. **Always show the newest version.** Run `python3 build.py` after every change, and serve the pages with `python3 serve.py` so the browser does not keep old copies.
4. **Unreleased changes are "In review".** A change note whose version is not yet in `release/versions.js` shows as "In review". Add the version only at a release.
5. **Never change `main` directly**, except a small urgent fix (see README, "Urgent fixes").
6. **Approval happens in a ticket** (ClickUp or Monday.com), never by a spoken OK.
7. **Tokens:** follow `docs/naming-system.md`. A component color token points to a Semantic token, never to a raw color. No hover state on phone-only products.
8. **Several changes in one request:** write a short plan back (3 to 5 lines) and wait for a yes.
9. **Text style first:** for text, name the text style token (like `type.body.md`) before font and size.
10. **Every screen or feature has a knowledge file.** When you start or change a screen or feature, create or update its file in `docs/features/` from `docs/templates/FEATURE.md`: purpose, concept, user flow, parts, rules, open questions, files and log. Add a dated log line for every change or decision, with the reason. Keep the list in `docs/features/README.md` up to date. Read a feature's file before you work on it.
12. **Every new or changed part gets its badge.** When you add or change a component (or a screen), write its change note in `changes/` in the same turn, so the storybook shows "New" or "Changed" on it. The designer must always be able to see what was just added and what was there before.
11. **Developer notes are short and to the point.** One short line per note, and only what a developer cannot see from the screen: what a tap does, where it leads, a rule, a limit, a state. Write a longer note only when a rule really needs it.
