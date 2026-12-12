/* Split bar (Molecules): one bar cut in 2 or 3 parts, with a legend under it: a dot, the name, the count and the share. Three violets from dark to light.
   Analytics uses it on ANL-03 (followers or not), ANL-04 (subscribers per plan) and ANL-07 (new or returning). It has no axis, so it is not a kind of Chart.
   Made from the draft of the "New components for Analytics" box; the designer approved it for the storybook on 2026-12-07. Layout: the .spb block in engine/app.css. */
COMPS.push("splitbar");
/* shares that add up to 100 (the largest remainders get the leftover points) */
const spbShares=v=>{const s=v.reduce((a,b)=>a+b,0)||1,r=v.map(x=>x*100/s),f=r.map(Math.floor),left=100-f.reduce((a,b)=>a+b,0);
 r.map((x,i)=>[x-f[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(([,i])=>f[i]++);return f};
/* the fill of part i (0 dark, 1 middle, 2 light). The light one is two layers: part.3.base with part.3.tint over it (a mix of two colors cannot be one token) */
const spbFill=(i,x="")=>i<2?t({bg:"splitBar.part."+(i+1)},x):` style="${x}background:linear-gradient(var(--splitBar-part-3-tint),var(--splitBar-part-3-tint)),var(--splitBar-part-3-base)" data-t="Fill: splitBar.part.3.base|Fill: splitBar.part.3.tint"`;
/* splitBar(parts). parts: [["Sketch",74],["Studio",152],["Atelier",42]]: 2 or 3 parts, name and count. Each part of the bar is as long as its count. */
const splitBar=parts=>{const sh=spbShares(parts.map(p=>p[1]));
 return `<div class="spb" data-c="Split bar"${t({fg:"splitBar.text"})}><div class="spb-bar">${parts.map((p,i)=>`<i${spbFill(i,`flex:${p[1]} 1 0;`)}></i>`).join("")}</div>`
  +`<div class="spb-leg">${parts.map((p,i)=>`<span><small${t({fg:"splitBar.text.subtle"})}><i${spbFill(i)}></i>${p[0]}</small><b>${p[1].toLocaleString("en-US")}<em${t({fg:"splitBar.text.subtle"})}>${sh[i]}%</em></b></span>`).join("")}</div></div>`};
/* the sample content of the page: the same as the Analytics screens */
const SPBDEMO={"3":[["Sketch",74],["Studio",152],["Atelier",42]],"2":[["Followers",11800],["Not followers",6600]]};
const spbOne=n=>`<div style="width:358px">${card(splitBar(SPBDEMO[n]))}</div>`;
KIT.push(["Split bar","One bar cut in 2 or 3 parts, with a legend under it: a dot, the name, the count and the share. Three violets from dark to light. Subscribers per plan, followers or not, new or returning.",()=>spbOne("3")]);
PAGES.splitbar={level:"Molecules",title:"Split bar",desc:kitDesc("Split bar"),on:()=>null,base:1,
  /* one block: no kinds and no states. How many parts is a count: a plain picker (sample:1), not a block. */
  props:[{k:"parts",label:"Parts",opts:["3","2"],sample:1}],
  render:p=>spbOne(p.parts||"3"),states:[],
  notes:{color:"The parts, dark to light: splitBar.part.1, splitBar.part.2, and the light one in two layers (splitBar.part.3.base with splitBar.part.3.tint over it). The dots of the legend take the color of their part. Names and shares are splitBar.text.subtle, the counts splitBar.text. No states: a tap does nothing.",
   spacing:"The bar is 12 high, its parts 2 apart (splitBar.bar.gap); a part is never shorter than 4. The legend sits 12 under the bar (splitBar.gap), in 3 columns (also for 2 parts), 8 apart. The count lines up with the name, after the 8 dot.",
   type:"Names type.label.sm at 500. Counts type.body.md at 600, shares type.label.sm. Numbers use tabular figures.",
   radius:"The bar has round ends (6) and small corners between the parts (2). The dots are round (radius.full)."},
  usage:["Use it to show how a whole splits into 2 or 3 groups, like followers or not.","The legend under the bar names each part with its count and share.","Use 3 parts at most."],
  gallery:()=>kv("Parts: 3 and 2",`<div class="kr" style="align-items:flex-start">${["3","2"].map(n=>kl(n+" parts",spbOne(n))).join("")}</div>`)};
