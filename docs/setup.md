# Set up a new project

Do this once, in the first chat of a new project. Ask the designer one topic at a time. Suggest a pick and say why, but let the designer choose. Never fill values by rule.

1. **Name:** ask for the product name and write it in `project.json`. It shows in the page titles.
2. **Rough screens first:** ask for the first rough screens or pictures (8 to 10 screens, no tokens). The design system is built from them, not before them.
3. **Ask the questions** in `docs/naming-system.md`, section 7 ("Setting up a new project"), in that order.
4. **Fill the tokens** in `tokens/tokens.js` with the answers. Keep the structure: Primitive, Semantic, Component.
5. **Adapt the starter parts** in `components/` to the new look. Delete the ones the product does not need, and add new ones as new files.
6. **Replace the example page** in `pages/10-example.js` with the product's own screens.
7. **Rebuild the first screens from the tokens** and compare them with the rough screens the designer agreed. A difference means a token is wrong.
8. **Check every name and value with the designer.** AI makes mistakes, and now is the easiest time to fix them.
9. **First version:** set `release/versions.js` to the first version, commit on `main`, make `uat` from `main`, and tag it (for example `v0.1.0`).
