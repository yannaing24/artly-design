/* Plan card (Molecules): one plan of an artist's subscription on a violet card, with a glowing Subscribe. Made for the Artist profile (PROF-03).
   The subscribe flow and a plans page will reuse it. Built with the real Button (glow) and, under the card as an option, the real List item in a Card. */
COMPS.push("plancard");
/* planCard(plan, all, press).
   plan: {name, price, perks:[...], pop}. pop: 1 shows the "Most popular" mark.
   all: the list of plans. Given, a row "See all N plans" with their prices sits under the card (planRow). Empty: the card alone.
   press: "button" or "row": that piece shows its pressed look (Playground). */
/* the fill is three layers (bg, tint, light): a mix of colors cannot be one token. Like the Nav bar, the layers are set in the style and named in data-t. */
const plcSt=(css,tok)=>(tok.forEach(n=>{if(!COMP[n.split(": ")[1]])BAD.add(n)}),t({},css).replace('data-t=""',`data-t="${tok.join("|")}"`));
const plcFill="background:radial-gradient(130% 95% at 100% 0%,var(--planCard-light),transparent 64%),linear-gradient(170deg,var(--planCard-tint),transparent 62%),var(--planCard-bg);border-color:var(--planCard-border);color:var(--planCard-text)";
/* the row under the card: the real List item in a Card. A tap opens all plans. */
const planRow=(all,state="default")=>card(li("",`See all ${all.length} plans`,all.map(p=>p.name+" $"+p.price).join(" · "),ic("chevron","listItem.icon","s"),state),0);
const planCard=(plan,all=null,press="")=>{const c=all?"":' data-c="Plan card"';
 const box=`<div class="plc-card"${c}${plcSt(plcFill,["Fill: planCard.bg","Fill: planCard.tint","Fill: planCard.light","Border: planCard.border","Text: planCard.text"])}>
<div class="plc-hd"><b>${plan.name}</b>${plan.pop?`<span class="plc-mark"${t({bg:"planCard.mark.bg",fg:"planCard.mark.text"})}>${ic("sparkle","planCard.mark.text","s")}Most popular</span>`:""}</div>
<div class="plc-price">$${plan.price} <small>a month</small></div>
<div class="plc-list">${plan.perks.map(x=>`<span>${ic("check","planCard.icon","s")}${x}</span>`).join("")}</div>${btn("glow","Subscribe",press=="button"?"pressed":"default","box-sizing:border-box","wide")}</div>`;
 return all?`<div class="plc" data-c="Plan card">${box}${planRow(all,press=="row"?"pressed":"default")}</div>`:box};
/* the sample plans of the page (the same as on the profile screens) */
const PLANDEMO=[{name:"Sketch",price:3,perks:["Subscriber-only posts"]},
 {name:"Studio",price:5,pop:1,perks:["Subscriber-only posts","Brush packs","Process videos"]},
 {name:"Atelier",price:12,perks:["All of Studio","A monthly critique","A print discount"]}];
KIT.push(["Plan card","One plan of an artist's subscription on a violet card: its name, the price a month, what it gives, and a glowing Subscribe. The popular plan has a \"Most popular\" mark. It can have a row under it that leads to all plans.",()=>`<div style="width:358px">${planCard(PLANDEMO[1],PLANDEMO)}</div>`]);
PAGES.plancard={level:"Molecules",title:"Plan card",desc:kitDesc("Plan card"),on:()=>null,base:1,
  /* one block: the card has no kinds and no states of its own. The mark and the row are options of the one card (plain pickers, sample:1), not blocks.
     Subscribe and the row bring their own pressed look (Button, List item): they show it in Playground. */
  props:[{k:"pop",label:"Most popular",opts:["on","off"],sample:1},{k:"row",label:"All plans row",opts:["on","off"],sample:1}],
  render:p=>`<div style="width:358px">${planCard({...PLANDEMO[1],pop:p.pop=="on"?1:0},p.row=="on"?PLANDEMO:null,p.press)}</div>`,states:[],
  /* Playground: Subscribe and the row show their pressed look while the pointer is down on them */
  play:{press:(p,el)=>el.closest(".btn")?{press:"button"}:el.closest(".li")?{press:"row"}:null},
  notes:{color:"The fill is three layers: planCard.bg, then planCard.tint fading out from the top, then planCard.light from the top right corner. The line is planCard.border. The card is a soft fill, so the text is planCard.text (text.onSubtle) and the checks planCard.icon. \"Most popular\" is planCard.mark.bg with planCard.mark.text. The row is the real List item in a Card: they bring their own tokens, like the Button. Subscribe opens the subscribe sheet (SUB-01). The row opens all plans (not designed yet).",
   spacing:"16 inside (planCard.padding). 4 above the price, 12 above the list, 16 under it. 8 between the lines and between a check and its words (planCard.list.gap). The mark: 4 and 8 (planCard.mark.padding), 4 after the icon (planCard.mark.gap). The row sits 8 under the card (planCard.gap). Height is not a token.",
   type:"Name type.title.md at 600. Price type.heading.lg at 700, \"a month\" type.label.md at 500. Lines type.body.md. Mark type.caption at 600. Checks are 16 (size.icon.sm). The Button is md, full width.",
   radius:"The card has the container corner (radius.container, 20). The mark is fully round (radius.full)."},
  usage:["Use one card for each plan of an artist's subscription.","Most popular: put the mark on one plan only.","All plans row: when there are more plans than the ones shown."],
  gallery:()=>kv("The three sample plans",`<div class="kr" style="align-items:stretch">${PLANDEMO.map(p=>kl(p.name,`<div style="width:300px;display:flex;flex-direction:column">${planCard(p)}</div>`)).join("")}</div>`)
   +kv("With all plans row, Subscribe pressed",`<div style="width:358px">${planCard(PLANDEMO[1],PLANDEMO,"button")}</div>`)};
