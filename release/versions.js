/* The versions, newest first: [number, date, kind]. Only the person who makes a release edits this file.
   ADDED says in which version a part first came in, so an older version shows fewer parts. Empty in a new project. */
/* kind "baseline": the state the designer approved as the starting point (no git release, no tag). The notes of a baseline version are history: they show no badge.
   0.1.1: every part in the storybook on 2026-12-07 was approved in chat, and the badges of the parts were cleared. The screens are still 0.2.0, in review.
   Later the same day the designer approved the storybook again: the notes written in between (the Post parts) joined 0.1.1 too (changes/0.1.1-approved-parts-2.js). */
const VERSIONS=[["0.1.1","2026-12-07","baseline"],["0.1.0","2026-12-05","hand-off"]];
const ADDED={"0.1.1":["actionpill", "headertabs", "media", "post", "toast", "bottomsheet", "emptystate", "progressrow", "uilevel", "verifiedbadge", "textfield", "comment", "subscribeteaser"]};
