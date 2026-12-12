/* Source bars (Molecules): shares as rows. Each row: a name, a bar on a quiet track, and the percent. Rows with shares, not a chart with axes.
   Analytics uses it on ANL-03 (where the views came from) and ANL-07 (top countries). Made from the draft of the "New components for Analytics" box;
   the designer approved it for the storybook on 2026-12-07. Layout: the .srb block in engine/app.css. */
COMPS.push("sourcebars");
/* sourceBars(rows, names). rows: [["Home",52],["Profile",21],...]: the name and the percent. names: "short" (a 56 name column) or "long" (120, for long names like countries) */
const sourceBars=(rows,names="short")=>`<div class="srb${names=="long"?" long":""}" data-c="Source bars"${t({fg:"sourceBars.text"})}>${rows.map(([name,pc])=>`<div class="srb-row"><span>${name}</span><span class="srb-track"${t({bg:"sourceBars.track"})}><i${t({bg:"sourceBars.fill"},`width:${pc}%`)}></i></span><b>${pc}%</b></div>`).join("")}</div>`;
/* the sample content of the page: the same as the Analytics screens */
const SRBDEMO={"short":[["Home",52],["Profile",21],["Search",15],["Shared",12]],"long":[["United States",28],["United Kingdom",12],["Germany",9],["Brazil",7],["Japan",6]]};
const srbOne=n=>`<div style="width:358px">${card(sourceBars(SRBDEMO[n],n))}</div>`;
KIT.push(["Source bars","Shares as rows: a name, a bar on a quiet track, and the percent. Where the views of a post came from, or the top countries of the fans. Long names get a wider name column.",()=>srbOne("short")]);
PAGES.sourcebars={level:"Molecules",title:"Source bars",desc:kitDesc("Source bars"),on:()=>null,base:1,
  /* one block: no kinds and no states. The name column (short or long names) is a plain picker. The sample rows follow it. */
  props:[{k:"names",label:"Names",opts:["short","long"]}],
  render:p=>srbOne(p.names||"short"),states:[],
  notes:{color:"Names and percents are sourceBars.text. The track is sourceBars.track, the share on it sourceBars.fill. No states: a tap does nothing.",
   spacing:"Rows 6 apart (sourceBars.gap). In a row: the name column, the bar and the percent (36, at the right), 12 apart (sourceBars.row.gap). Name column: 56 for short names, 120 for long names (countries). The bar is 8 high (unit.2). The bar of a row is as long as its percent of the track.",
   type:"Names type.label.md. Percents type.label.md at 600, with tabular figures.",
   radius:"The track and the bar are fully round (radius.full)."},
  usage:["Use it to show shares as rows, like where the views came from or the top countries of the fans.","Long: when the names are long, the name column gets wider."],
  gallery:()=>kv("Names: short and long",`<div class="kr" style="align-items:flex-start">${["short","long"].map(n=>kl(n,srbOne(n))).join("")}</div>`)};
