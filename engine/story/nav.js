/* The left menu: Foundations, then the parts by level, in the order of their files in components/. */
const NAVS=[
 ["Foundations",[["Token structure","structure"],["Colors","colors"],["Typography","typography"],["Spacing","spacing"],["Radius","radius"],...(ONE_THEME?[]:[["Themes","themes"]])]],   /* one theme (project.json "themes"): no Themes page in the menu */
 ...["Atoms","Molecules","Organisms"].map(l=>[l,COMPS.filter(c=>PAGES[c].level==l).map(c=>[PAGES[c].title,c])])];
