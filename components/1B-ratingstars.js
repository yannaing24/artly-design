/* Rating stars (Atoms): five stars in a row. The filled ones give the score, in amber; the empty ones are quiet.
   Reviews, the rating and notifications use them. Made from the draft "Stars" of the Reviews tab (PROF-06); the designer approved it for the storybook on 2026-12-07. */
COMPS.push("ratingstars");
/* rstars(n, size). n: how many of the five are filled, 0 to 5. Whole stars only: no screen needs a half star yet.
   size: "sm" is 16 (size.icon.sm, in a Review card); "md" is 20 (size.icon.md, for a bigger use).
   No states: it is a mark, not a control. Giving stars (writing a review) is not designed. */
const RSSZ={sm:"s",md:""};
const rstars=(n,size="sm")=>`<span class="rstars" role="img" aria-label="${n} out of 5 stars" data-c="Rating stars">${[0,1,2,3,4].map(i=>i<n?ic("starFill","ratingStars.filled.icon",RSSZ[size]):ic("star","ratingStars.empty.icon",RSSZ[size])).join("")}</span>`;
KIT.push(["Rating stars","Five stars in a row. The filled ones give the score, in amber; the empty ones are a quiet line. Two sizes: 16 and 20. Reviews, the rating and notifications use them.",()=>`<div class="kr">${rstars(4)}${rstars(5,"md")}</div>`]);
PAGES.ratingstars={level:"Atoms",title:"Rating stars",desc:kitDesc("Rating stars"),on:()=>null,base:1,
  props:[{k:"value",label:"Value",opts:["4","5","3","1"],sample:1},{k:"size",label:"Size",opts:["sm","md"]}],
  render:p=>rstars(+p.value,p.size),states:[],
  notes:{color:"A filled star is ratingStars.filled.icon, the amber of the rating (plt.amber.strong.1). An empty star is ratingStars.empty.icon, quiet (icon.muted). No states: nothing happens on a tap.",
   spacing:"2 between the stars (ratingStars.gap). No padding. The size is an icon size: sm is 16 (size.icon.sm), md is 20 (size.icon.md).",
   type:"No text. In code, say the score for screen readers: \"4 out of 5 stars\".",
   radius:"None. The stars are drawings (Remix star)."},
  usage:["Use it to show a score from 1 to 5, like on a review.","Sm: inside a review card or a row. Md: when the stars stand on their own.","It only shows a score: people do not tap it."],
  gallery:()=>kv("Values",`<div class="kr">${["5","4","3","1","0"].map(v=>kl(v,rstars(+v))).join("")}</div>`)
   +kv("Sizes",`<div class="kr">${kl("Sm",rstars(4))}${kl("Md",rstars(4,"md"))}</div>`)};
