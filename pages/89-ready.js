/* READY SCREENS. The screens that are approved and on main (the 0.1.1 baseline: Home, Post, New post, Subscribe, 31 screens) are "Ready",
   so their boxes on the sheet are gray, not blue with a NEW chip (rule 18). Designer, 2026-12-12: "every old UI should be just gray".
   A new screen stays "Draft" (blue box) until the designer approves it: then add its ID here. */
const READY=["HOME-01","HOME-02","HOME-03","HOME-04","HOME-05","HOME-06","HOME-07","HOME-08","HOME-11","HOME-12","HOME-13","HOME-14","HOME-15","HOME-16","HOME-17","HOME-21","HOME-31","HOME-44","NEW-01","NEW-02","NEW-03","NEW-04","NEW-05","NEW-06","NEW-07","NEW-08","NEW-09","NEW-10","POST-01","POST-02","SUB-01"];
SHEET.forEach(b=>(b.screens||[]).forEach(s=>{if(READY.includes(s.id))s.status="Ready"}));
