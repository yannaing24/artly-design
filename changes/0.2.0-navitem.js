/* Change notes of the Nav item, version 0.2.0 (in review): the item of the Nav bar is now an atom of its own (2026-12-07).
   The rule the designer approved: a variant block is a different kind of the same part; states go in a State picker; a piece of a bigger part that has its own states becomes its own atom.
   The fields are explained at the top of engine/release-start.js. */
CHANGES.push({"v":"0.2.0","kind":"new","page":"navitem","for":"home","what":"New atom: one tab of the Nav bar. One block with a State picker: default, pressed, active. Only active glows and shows the filled icon. Same look and tokens as before."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"navbar","for":"home","what":"The page shows 1 block. The item states moved to the new Nav item atom."});
