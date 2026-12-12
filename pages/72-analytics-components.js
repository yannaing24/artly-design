/* Box "New components for Analytics": the REAL components that were new or changed for Analytics. It sits beside the "Analytics" box. Not a flow: it adds no screens.
   The designer (2026-12-07) said yes to all suggestions of the box of drafts that was here: Stat card, Chart (kinds line and compare), Split bar, Source bars and
   Post stats row went to the storybook; Bar chart, Funnel and Heatmap stay at UI level (components/90-kept-at-ui-level.js: the last row of this box).
   The 5 open questions of the old box are in docs/features/analytics.md, "Open questions" (a box of real parts shows no questions).
   The list is read from the change notes (for:"analytics"); this file gives the developer notes. How it works: pages/13-home-components.js.
   Cards are keyed by page id. A card shows once its part is in the storybook with a change note for Analytics, and it names only the screens that draw the part
   (data-c), so the box builds while the parts are made. */
const ANB_SCREENS=(b=>[...b.screens,...(b.groups||[]).flatMap(g=>g.screens)])(SHEET.find(b=>b.id=="analytics"));
const ANB_CARDS={
 /* Stat card: the kit drawing (two md and one sm in a row) is wider than a card, so two md over one sm */
 statcard:{screens:["ANL-01","ANL-03"],draw:()=>`<div style="width:358px;display:flex;flex-direction:column;gap:var(--unit-3)"><div style="display:flex;gap:var(--unit-3);align-items:flex-start">${stcOne("chosen")}${stcOne("default","down")}</div>${stcOne("default","up","sm")}</div>`,notes:["A tap shows its number in the chart; the chosen card gets the violet edge.","Change against the last period: up is green, down is red. No data: a quiet number and a short line.","Size sm: label and number only, no change pill."]},
 chart:{screens:["ANL-01","ANL-06"],notes:["Two kinds: line (one number per day) and compare (this period against the last, dashed).","Compare: a tap or a drag moves the chosen day and its tooltip.","No data yet: a quiet dashed line with no labels (ANL-05)."]},
 splitbar:{screens:["ANL-04","ANL-07"],notes:["2 or 3 parts, in three violets from dark to light.","No axis, so it is not a kind of Chart. No states."]},
 sourcebars:{screens:["ANL-03","ANL-07"],notes:["Rows of shares: a name, a bar and the percent. No axis.","Wide: a wider name column, for long names like countries."]},
 poststatsrow:{screens:["ANL-02"],notes:["Big: the best post on top, with a larger thumbnail.","A tap opens the stats of that post (ANL-03). The lock marks a subscriber-only post.","The sparkline is inside the row, not a part of its own."]}};
const anbDraws=n=>ANB_SCREENS.filter(x=>x&&x.s&&x.s[2].includes(`data-c="${n}"`)).map(x=>x.id);
SHEET.push({id:"analyticsparts",title:"New components for Analytics",sub:"The parts that were made or changed for Analytics. They are in the storybook.",screens:[],beside:"analytics",
 comps:{feature:"analytics",from:["analytics","ANL-"],cards:Object.fromEntries(Object.entries(ANB_CARDS).filter(([id])=>PAGES[id]&&CHANGES.some(c=>c.page==id&&c.for=="analytics"))
  .map(([id,cd])=>{const n=PAGES[id].title,on=anbDraws(n),sc=cd.screens.filter(s=>on.includes(s));return [n,{...cd,screens:sc.length?sc:undefined}]}))}});
