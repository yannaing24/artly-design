/* Media choice (Organisms, right after Bottom sheet): one tile of a picker grid. A picture or a video that can be chosen.
   The picker itself is a Bottom sheet whose content is a grid of these tiles (see the content "media picker" on the Bottom sheet page). */
COMPS.push("mediachoice");
/* mediaChoice(src, {on, n, time}).
   src: a key of IMG, or an address. on: 1 when the tile is chosen. n: its number among the chosen ones (1, 2, 3 ...), in the order they were tapped.
   time: the length of a video ("0:24"). With it the tile shows the small glass label: that is what makes it a video tile.
   The tile is square and fills the column of its grid: the grid, or the box around it, gives the width. */
const mediaChoice=(src,o={})=>`<span class="mchoice" data-c="Media choice"${t({bg:"mediaChoice.bg"})}><img src="${IMG[src]||src}" alt="">${o.on?`<u${t({bd:"mediaChoice.border.active"})}></u><i${t({bg:"mediaChoice.mark.bg.active",fg:"mediaChoice.mark.text"})}>${o.n||""}</i>`:`<i${t({bd:"mediaChoice.mark.border"})}></i>`}${o.time?`<small${t({bg:"mediaChoice.time.bg",fg:"mediaChoice.time.text"})}>${o.time}</small>`:""}</span>`;
/* mediaChoices(tiles): the grid of a picker, 3 columns. tiles: drawn tiles, joined. */
const mediaChoices=tiles=>`<div class="mchoices">${tiles}</div>`;
/* sample content of a picker: six tiles, two of them videos. mediaPickerDemo(picked): the grid and the wide Button under it.
   picked: the places of the chosen tiles, in the order they were tapped ("0,1": the first two). The Button counts them; with none it is off. The Bottom sheet page draws this as its "media picker" content. */
const MCDEMO=[["art07"],["art05","0:24"],["art01"],["art02","1:08"],["art04"],["art06"]];
const mediaPickerDemo=(picked="0,1")=>{const on=String(picked).split(",").filter(x=>x!=="").map(Number);
 return mediaChoices(MCDEMO.map(([k,time],i)=>mediaChoice(k,{on:on.includes(i),n:on.indexOf(i)+1,time})).join(""))+`<div style="padding-top:var(--unit-4)">${btn("primary",on.length?"Add "+on.length:"Add",on.length?"default":"disabled","box-sizing:border-box","wide")}</div>`};
KIT.push(["Media choice","One tile of a picker grid: a square picture or video that can be chosen. Not chosen, it shows an empty ring in the top corner. Chosen, it gets a violet line and a violet disc with its number. A video shows its length. A picker is a Bottom sheet with a grid of these tiles.",()=>`<div style="width:358px">${mediaChoices(MCDEMO.map(([k,time],i)=>mediaChoice(k,{on:i<2,n:i+1,time})).join(""))}</div>`]);
/* The kinds are the variant blocks: a picture, and a video (it has the time label, with tokens of its own). The number of a chosen tile is a pick of the page. */
const MCTILE=p=>`<div style="width:116px">${mediaChoice(p.kind=="video"?"art05":"art07",{on:p.state=="active",n:p.n||1,time:p.kind=="video"?"0:24":""})}</div>`;
PAGES.mediachoice={level:"Organisms",title:"Media choice",desc:kitDesc("Media choice"),on:()=>null,base:1,
  props:[{k:"kind",label:"Kind",opts:["picture","video"]},{k:"state",label:"State",opts:["default","active"]},{k:"n",label:"Number",opts:["1","2","3"],sample:1}],
  render:MCTILE,states:["default","active"],
  /* Playground: a tap chooses the tile, and a second tap takes it out again. */
  play:{tap:p=>({state:p.state=="active"?"default":"active"})},
  notes:{color:"While the picture loads the tile is mediaChoice.bg. Not chosen: an empty ring in the top corner, mediaChoice.mark.border. Chosen (active): a line around the tile, mediaChoice.border.active, and the ring turns into a disc, mediaChoice.mark.bg.active, with its number in mediaChoice.mark.text. A video shows its length on a glass label: mediaChoice.time.bg (the page color at 60%, with a blur of 12 behind it) and mediaChoice.time.text.",
   spacing:"The tile is square and fills the column of its grid. The mark is 24 (unit.6), 6 from the top and the right edge. The line of a chosen tile is 3 wide and lies inside the tile. The time label sits 6 from the bottom and the left edge, with 2 above and below and 6 at the sides. In a picker: 3 columns, 4 between the tiles (unit.1). A tap anywhere on the tile chooses it. A second tap takes it out, and the numbers after it move up by one.",
   type:"Number and time: type.caption at weight 600.",
   radius:"The tile has a corner of 8 (unit.2). The mark and the time label are fully round (radius.full)."},
  usage:["Use it only in the grid of the media picker, inside a Bottom sheet.","Active: the item is chosen. The number shows the order of choice.","Video: it shows its length in the corner."],
  gallery:()=>["picture","video"].map(k=>kv(cap(k),states(s=>MCTILE({kind:k,state:s,n:1}),["default","active"]))).join("")
   +kv("In a picker grid",`<div style="width:358px">${mediaChoices(MCDEMO.map(([k,time],i)=>mediaChoice(k,{on:[0,1,4].includes(i),n:[0,1,4].indexOf(i)+1,time})).join(""))}</div>`)};
