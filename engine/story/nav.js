/* The left menu: Foundations, then the parts by level, in the order of their files in components/. */
const NAVS=[
 ["Foundations",[["Token structure","structure"],["Colors","colors"],["Typography","typography"],["Spacing","spacing"],["Radius","radius"]]],
 ...["Atoms","Molecules","Organisms"].map(l=>[l,COMPS.filter(c=>PAGES[c].level==l).map(c=>[PAGES[c].title,c])]),
 /* what is on the screens but is not a part, and why (the list: components/90-kept-at-ui-level.js) */
 ["Not components",[["Kept at UI level","uilevel"]]]];
