/* Rating summary (Molecules): a rating, centered. A small label, the big score between two laurel branches, what is rated, and the number of ratings.
   The Reviews tab of the Artist profile uses it (PROF-06); the creator area will reuse it. Made from the draft of PROF-06; the designer approved it for the storybook on 2026-12-07. */
COMPS.push("ratingsummary");
/* one laurel branch, in a quiet gray: a thin stem on a curve, with leaves on both sides and one at the tip. flip: 1 mirrors it, for the right side of the score.
   A drawing of this part, not an icon of the set. Its width is ratingSummary.laurel.size (32); the height follows the drawing (53). */
const rsLaurel=(flip=0)=>{const rad=d=>d*Math.PI/180,C=[39.5,31],R=27,n=v=>v.toFixed(1),at=a=>[C[0]+R*Math.cos(rad(a)),C[1]+R*Math.sin(rad(a))],leaves=[];
 for(let i=0;i<6;i++){const a=rad(118+i*24),p=at(118+i*24),T=[-Math.sin(a),Math.cos(a)],N=[Math.cos(a),Math.sin(a)];
  (i<5?[1,-1]:[0]).forEach(s=>{const k=rad(38)*s,d=[T[0]*Math.cos(k)+N[0]*Math.sin(k),T[1]*Math.cos(k)+N[1]*Math.sin(k)],c=[p[0]+d[0]*5.6,p[1]+d[1]*5.6];
   leaves.push(`<ellipse cx="${n(c[0])}" cy="${n(c[1])}" rx="3.3" ry="5.2" transform="rotate(${(Math.atan2(d[0],-d[1])*180/Math.PI).toFixed(0)} ${n(c[0])} ${n(c[1])})"/>`)})}
 const a=at(112),b=at(238);
 return `<svg class="rsum-laurel${flip?" flip":""}" viewBox="0 0 36 60" aria-hidden="true" fill="currentColor" style="color:${cv("ratingSummary.laurel")[0]}" data-t="Icon: ratingSummary.laurel"><path d="M${n(a[0])} ${n(a[1])}A${R} ${R} 0 0 1 ${n(b[0])} ${n(b[1])}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>${leaves.join("")}</svg>`};
/* rsummary(label, score, what, count). label: the small line on top ("Subscriber rating"). score: the number ("4.8"). what: what is rated. count: the number of ratings ("212 ratings").
   No states: nothing happens on a tap. */
const rsummary=(label,score,what,count)=>`<div class="rsum" data-c="Rating summary"${t({fg:"ratingSummary.text"})}><small${t({fg:"ratingSummary.text.subtle"})}>${label}</small><div class="rsum-score">${rsLaurel()}<b>${score}</b>${rsLaurel(1)}</div><b class="rsum-what">${what}</b><span${t({fg:"ratingSummary.text.subtle"})}>${count}</span></div>`;
KIT.push(["Rating summary","A rating, centered: a small label, the big score between two laurel branches, what is rated, and the number of ratings. The Reviews tab of the profile uses it; the creator area will reuse it.",()=>`<div style="width:390px">${rsummary("Subscriber rating","4.8","Kofi Mensah's subscription","212 ratings")}</div>`]);
/* the sample content of the page: the score and what is rated. A pick of the page, not a kind of Rating summary. */
const RSUMS={"4.8":["4.8","Kofi Mensah's subscription","212 ratings"],"3.9":["3.9","Sketchbook plan","18 ratings"]};
PAGES.ratingsummary={level:"Molecules",title:"Rating summary",desc:kitDesc("Rating summary"),on:()=>null,base:1,
  props:[{k:"score",label:"Score",opts:Object.keys(RSUMS),sample:1}],
  render:p=>`<div style="width:390px">${rsummary("Subscriber rating",...RSUMS[p.score])}</div>`,states:[],
  notes:{color:"The score and what is rated are ratingSummary.text. The label on top and the number of ratings are ratingSummary.text.subtle. The two laurels are ratingSummary.laurel, a quiet gray (icon.muted). No states.",
   spacing:"24 above and below (ratingSummary.padding.y), 16 at the sides (ratingSummary.padding.x). 12 between the score and each laurel (ratingSummary.gap). 8 above the score row, 12 under it, 4 above the number of ratings. A laurel is 32 wide (ratingSummary.laurel.size); its height follows the drawing.",
   type:"Score: type.display.lg (60) at weight 700, line height 1, letter spacing -2%. What is rated: type.heading.md at weight 700. Label: type.label.md at weight 600. Number of ratings: type.body.md. All centered; a long name wraps.",
   radius:"None."},
  usage:["Use it on top of a list of reviews, like the Reviews tab of a profile.","It shows the score, what is rated and how many people rated it.","Use one per page."],
  gallery:()=>kv("Scores",`<div class="kr" style="align-items:flex-start">${Object.keys(RSUMS).map(k=>kl(k,PAGES.ratingsummary.render({score:k}))).join("")}</div>`)};
