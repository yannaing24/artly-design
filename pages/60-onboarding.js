/* Box "Onboarding": the splash and three slides before sign up. Free mock screens, also for the Play Store and App Store pictures (designer, 2026-12-07).
   The main line ONB-01 to ONB-04 is drawn in pages/63-onboarding-c.js (the look "Color and play"). The designer confirmed the look and asked to remove the other ideas (2026-12-07).
   Rule: onboarding highlights sharing, talking and community. It does not talk about money or earning.
   This file holds the map of the box. Every new piece is kept at UI level, marked data-ui (designer, 2026-12-07): not a component, not in the storybook. Sign up is not designed. */

/* ---- THE MAP OF THE BOX ---- */
const ONB_LINES=[
 /* the sheet draws no arrow after the last screen, so the way out is in the title */
 {title:"First open · after ONB-04: Get started → sign up (not designed)",steps:["ONB-01",["ONB-02","after 1.5 s"],["ONB-03","swipe or Next"],["ONB-04","swipe or Next"]]},
];

SHEET.push({id:"onboarding",title:"Onboarding",sub:"The splash and three slides before sign up. Free mock screens, also used for the store pictures. Skip, on slides 1 and 2, goes to sign up too.",
 lines:ONB_LINES,
 /* the screens ONB-01 to ONB-04 are drawn in pages/63-onboarding-c.js */
 screens:[]});
