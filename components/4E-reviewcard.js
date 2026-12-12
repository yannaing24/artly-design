/* Review card (Molecules): one review. The stars and the date on top, a bold title, the text, then the small avatar and the name of the writer.
   Built on Card, with Rating stars and Avatar. The Reviews tab of the Artist profile uses it (PROF-06); the creator area will reuse it.
   Made from the draft of PROF-06; the designer approved it for the storybook on 2026-12-07. */
COMPS.push("reviewcard");
/* reviewCard(who, n, title, text, when). who: one of PEOPLE (a person with no photo shows initials). n: the stars, 1 to 5. when: how long ago ("4 days ago").
   No states: the whole text shows, so a tap opens nothing. If a long review is cut later, add a pressed state then.
   The Card is drawn behind the content, so this page can read both parts. In code the content simply sits inside the Card. */
const reviewCard=(who,n,title,text,when)=>`<div class="rvc" data-c="Review card"${t({fg:"reviewCard.text"})}>${card("",0)}<div class="rvc-top">${rstars(n)}<small${t({fg:"reviewCard.text.subtle"})}>${when}</small></div><b>${title}</b><p>${text}</p><div class="rvc-by"${t({fg:"reviewCard.text.subtle"})}>${avatar(who,"sm")}${who.name}</div></div>`;
KIT.push(["Review card","One review: the stars and the date on top, a bold title, the text, then the small avatar and the name of the writer. Built on Card. The Reviews tab of the profile uses it; the creator area will reuse it.",()=>`<div style="width:358px">${reviewCard(PEOPLE[5],5,"Worth every month","The process videos alone are worth it.","4 days ago")}</div>`]);
/* the sample content of the page: the review and who wrote it. Picks of the page, not kinds of Review card. */
const RVCTEXT={"short":[3,"Good, but fewer posts lately","Only two posts last month. The brush packs are still great.","2 weeks ago"],
 "long":[5,"Worth every month","The process videos alone are worth it. I learned more in a month than in a year of tutorials.","4 days ago"]},
 RVCWHO={"photo":PEOPLE[5],"no photo":PEOPLE[4]};
PAGES.reviewcard={level:"Molecules",title:"Review card",desc:kitDesc("Review card"),on:()=>null,base:1,
  props:[{k:"text",label:"Text",opts:Object.keys(RVCTEXT),sample:1},{k:"who",label:"Who",opts:Object.keys(RVCWHO),sample:1}],
  render:p=>{const [n,ti,tx,wh]=RVCTEXT[p.text];return `<div style="width:358px">${reviewCard(RVCWHO[p.who],n,ti,tx,wh)}</div>`},states:[],
  notes:{color:"The title and the text are reviewCard.text. The date and the name of the writer are reviewCard.text.subtle. The box is the Card (card.bg, card.border). Rating stars and Avatar bring their own tokens. No states: nothing happens on a tap.",
   spacing:"16 inside (reviewCard.padding). 8 between the avatar and the name, and at least 8 between the stars and the date (reviewCard.gap). 10 above the title, 8 above the text, 12 above the writer. In a list the cards are 12 apart (set by the screen).",
   type:"Title: type.title.md at weight 600. Text: type.body.lg, as many lines as it needs. Date: type.label.sm. Name: type.label.md. The avatar is sm (24).",
   radius:"The Card's corner (radius.container, 20)."},
  usage:["Use it for one review in a list of reviews.","It shows the stars, the date, a title, the text and the writer.","Keep the title short. The text can be a few lines."],
  gallery:()=>kv("Text",`<div class="kr" style="align-items:flex-start">${Object.keys(RVCTEXT).map(k=>kl(k,PAGES.reviewcard.render({text:k,who:"photo"}))).join("")}</div>`)
   +kv("In a list: 12 apart",`<div style="width:358px;display:flex;flex-direction:column;gap:var(--unit-3)">${reviewCard(PEOPLE[2],4,"The monthly critique helps","Kofi wrote clear notes on my sketch. Kind and honest.","1 month ago")}${reviewCard(PEOPLE[3],5,"Lovely brush packs","I use the gouache set every day now.","2 months ago")}</div>`)};
