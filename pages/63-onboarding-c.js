/* Box "Onboarding": THE MAIN ONBOARDING, ONB-01 to ONB-04, in the look "Color and play" (once Variant C). Designer, 2026-12-07: "I prefer variant C",
   and slide 3 talks about community, not money (rule: onboarding never talks about earning). Look confirmed, the other ideas removed (designer, 2026-12-07: "Final confirmation, let it be. Remove others.").
   Each slide: a deep violet color field on the top two thirds (slide 2 leans to rose, slide 3 to amber), the paintings big and playful, a huge headline with one word on a tilted pill,
   a pill progress and a big white round Next. The splash (onbcSplash) is the whole screen in violet with the name big and white.
   Real parts: Button (Skip, Follow, Get started in the glow look), Avatar. Every other piece is kept at UI level (data-ui), not a component (designer, 2026-12-07; see components/90-kept-at-ui-level.js). No tokens were added.
   Layout: the .onbc- block at the end of engine/app.css. The line of the box is in pages/60-onboarding.js. */

/* ---- sample content ---- */
/* the three accent colors: the fill token and the text on it */
const ONBCC={violet:["action.brand.strong.default","text.onColor"],rose:["plt.rose.strong.1","text.onColor"],amber:["plt.amber.strong.1","text.inverse"]};
/* place, size and turn of a piece: [left, top, width, height, degrees] */
const onbcAt=([x,y,w,h,r=0],z="")=>`left:${x}px;top:${y}px;${w?`width:${w}px;`:""}${h?`height:${h}px;`:""}transform:rotate(${r}deg);${z!==""?`z-index:${z};`:""}`;
const onbcV=n=>cv(n)[0];

/* ---- drafts of Variant C (not in the storybook) ---- */
/* Color field: the violet field on the top of a slide, with a soft curved edge. mood: violet, rose or amber (a glow of that color inside the violet). full: the whole screen (splash). DRAFT */
const ONBCMOOD={violet:["plt.violet.strong.1","62% 48% at 88% 10%"],rose:["plt.rose.strong.1@58","72% 50% at 0% 96%"],amber:["plt.amber.strong.1@26","64% 46% at 100% 0%"]};
const onbcField=(mood,full=0)=>{const [g,at]=ONBCMOOD[mood];
 return `<div class="onbc-field${full?" full":""}" data-ui="Color field" style="background:radial-gradient(${at},${onbcV(g)},transparent 72%),linear-gradient(165deg,${onbcV("action.brand.strong.pressed")} 0%,${onbcV("action.brand.strong.default")} 52%,${onbcV("plt.violet.strong.1")} 100%)" data-t="Fill: action.brand.strong.pressed|Fill: action.brand.strong.default|Fill: plt.violet.strong.1|Glow: ${cv(g)[1]}"></div>`};
/* Shapes: big light graphics behind the pictures (ring, dashed ring, disc, squiggle, star). tok: the color token, op: its strength. Not tappable. DRAFT */
const ONBCSHAPE={
 ring:`<circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
 dash:`<circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" stroke-linecap="round"/>`,
 disc:`<circle cx="50" cy="50" r="50" fill="currentColor"/>`,
 squiggle:`<path d="M6 50 C 16 22, 28 22, 38 50 S 60 78, 70 50 S 84 22, 94 50" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>`,
 star:`<path d="M50 2 C 54 32 68 46 98 50 C 68 54 54 68 50 98 C 46 68 32 54 2 50 C 32 46 46 32 50 2Z" fill="currentColor"/>`};
const onbcShape=(k,at,tok,op=1)=>`<svg class="onbc-shape" data-ui="Shape" viewBox="0 0 100 100" aria-hidden="true" style="${onbcAt(at)}color:${onbcV(tok)};opacity:${op}" data-t="Fill: ${tok}">${ONBCSHAPE[k]}</svg>`;
/* Sticker: a filled icon with a white cut edge, in rose or amber (the screens use pencil, sparkle, heart, comment). at: [left, top, size, 0, degrees]. DRAFT */
const onbcStk=(icon,c,at)=>`<svg class="onbc-stk" data-ui="Sticker" viewBox="-2 -2 28 28" aria-hidden="true" style="${onbcAt([at[0],at[1],at[2],at[2],at[4]])}" data-t="Fill: ${ONBCC[c][0]}|Line: text.default"><g style="fill:${onbcV(ONBCC[c][0])};stroke:${onbcV("text.default")}" stroke-width="1.8" stroke-linejoin="round" paint-order="stroke">${I[icon]||(BAD.add("icon:"+icon),"")}</g></svg>`;
/* Card fan: paintings on white-edged cards, spread like a hand of playing cards. The middle card is on top. [middle x, top, width, height], step: degrees between cards. DRAFT */
const onbcFan=(pics,[cx,top,w,h],step)=>{const m=(pics.length-1)/2;
 return pics.map((p,i)=>`<span class="onbc-card" data-ui="Card fan"${t({bd:"text.default",bg:"surface.overlay"},`left:${cx-w/2}px;top:${top}px;width:${w}px;height:${h}px;transform:rotate(${(i-m)*step}deg);z-index:${10-Math.abs(i-m)*2}`)}><img src="${IMG[p]}" alt=""></span>`).join("")};
/* one tilted card (a painting peeking out). DRAFT (Card fan) */
const onbcCard=(pic,at,z)=>`<span class="onbc-card one" data-ui="Card fan"${t({bd:"text.default",bg:"surface.overlay"},onbcAt(at,z))}><img src="${IMG[pic]}" alt=""></span>`;
/* Arch picture: one big painting cut as an arch, with a white edge. DRAFT */
const onbcArch=(pic,at)=>`<span class="onbc-arch" data-ui="Arch picture"${t({bd:"text.default",bg:"surface.overlay"},onbcAt(at,4)+`border-radius:${at[2]/2}px ${at[2]/2}px 22px 22px`)}><img src="${IMG[pic]}" alt=""></span>`;
/* Artist bubble: the real Avatar (xl, 92) in a white ring, shown at 70% (64). at: [left, top, 0, 0, degrees]. DRAFT */
const onbcWho=(p,at)=>`<span class="onbc-who" data-ui="Artist bubble"${t({bd:"text.default"},onbcAt(at,6))}>${avatar(p,"xl")}</span>`;
/* Chip: a small floating card. Artist chip: Avatar, name and a Follow (the real white Button). Crowd chip: a stack of avatars and a short line.
   Only pictures here: nothing on them can be tapped. DRAFT */
const onbcArtist=(p,at)=>`<div class="onbc-chip" data-ui="Artist chip"${t({bg:"surface.overlay",fg:"text.default"},onbcAt(at,7))}>${avatar(p,"md")}<span class="onbc-nm"><b>${p.name}</b><small${t({fg:"text.subtle"})}>${p.handle}</small></span>${btn("white","Follow","default","","sm")}</div>`;
const onbcCrowd=(n,at,avs)=>`<div class="onbc-chip fans" data-ui="Crowd chip"${t({bg:"action.neutral.strong.default",fg:"text.inverse"},onbcAt(at,7))}>${avstack(avs)}<b>${n}</b></div>`;
/* Comment bubble: an artist's comment like a chat bubble: Avatar (sm), the name, the words and its hearts. look: dark (surface.overlay) or light (white). reply: a curved line at its left, from the comment above. DRAFT */
const ONBCSAY={dark:["surface.overlay","text.default","text.subtle"],light:["action.neutral.strong.default","text.inverse","text.inverse"]};
const onbcSay=(p,words,hearts,at,look="dark",reply=0)=>{const [bg,fg,sub]=ONBCSAY[look];
 return `<div class="onbc-say${reply?" reply":""}" data-ui="Comment bubble"${t({bg,fg},onbcAt(at,8))}>${avatar(p,"sm")}<span><b>${p.name}</b><q>${words}</q></span><em${t({fg:sub})}>${ic("heartFill","plt.rose.strong.1")}${hearts}</em></div>`};
/* Wordmark: the name in white, until the real logo is ready. big: the splash. DRAFT */
const onbcMark=(big=0)=>`<b class="onbc-wm${big?" big":""}" data-ui="Wordmark (placeholder)"${t({fg:"text.onColor"})}>Artly</b>`;
/* Highlight headline: huge, tight, left aligned. The *word* sits on a tilted pill (violet, rose or amber). 48 has no text style yet. DRAFT */
const onbcText=(h,p,c)=>`<div class="onbc-text" data-ui="Highlight headline"><h1 class="onbc-h"${t({fg:"text.default"})}>${h.replace(/\*(.+?)\*/,(m,w)=>`<span class="onbc-hl" style="--hl:${onbcV(ONBCC[c][0])};color:${onbcV(ONBCC[c][1])}" data-t="Fill: ${ONBCC[c][0]}|Text: ${ONBCC[c][1]}">${w}</span>`)}</h1><p class="onbc-p"${t({fg:"text.subtle"})}>${p}</p></div>`;
/* Pill progress: one bar per slide in a dark pill. Done and open slides are white; the open one is longer. DRAFT */
const onbcProg=on=>`<span class="onbc-prog" data-ui="Pill progress"${t({bg:"surface.overlay"})}>${[0,1,2].map(i=>`<i class="${i==on?"on":""}"${t({bg:i<=on?"text.default":"border.strong"})}></i>`).join("")}</span>`;
/* Round next: a big white round button with an arrow. DRAFT (Icon button has no white look and no 64 size yet) */
const onbcNext=()=>`<span class="onbc-next" data-ui="Round next button"${t({bg:"action.neutral.strong.default"})}>${ic("back","icon.inverse","onbc-arrow")}</span>`;

/* one slide: the field, the top row (name and Skip), the picture part, the text, the foot (progress and Next or Get started) */
const onbcSlide=(on,mood,stage,h,p,c)=>{const last=on==2;
 return screen(`<div class="onbc">${onbcField(mood)}${sb("text.onColor")}<div class="onbc-top">${onbcMark()}${last?"":btn("secondary","Skip","default","","sm")}</div><div class="onbc-stage">${stage}</div>${onbcText(h,p,c)}<div class="onbc-foot">${onbcProg(on)}${last?btn("glow","Get started","default","","wide"):onbcNext()}</div></div>`)};

/* slide 1: five paintings fanned like a hand of cards, a big light ring, a squiggle and stars */
const onbcStage1=()=>onbcShape("disc",[25,40,340,340],"text.brand",.22)+onbcShape("ring",[-40,-24,470,470],"text.brand",.5)
 +onbcShape("squiggle",[214,6,140,70,-8],"text.brand",.8)+onbcShape("star",[22,26,40,40],"plt.amber.strong.1")+onbcShape("star",[336,300,30,30],"text.default",.9)
 +onbcFan(["art06","art10","art07","art01","art12"],[195,96,176,232],12)
 +onbcStk("pencilFill","amber",[252,64,58,0,10])+onbcStk("sparkleFill","amber",[24,306,46,0,-12]);
/* slide 2: one painting in a big arch, artists on a dashed orbit around it, a Follow chip and a rose heart */
const onbcStage2=()=>onbcShape("disc",[60,36,270,270],"text.brand",.2)+onbcShape("dash",[2,-8,386,386],"text.default",.55)
 +onbcShape("squiggle",[10,330,110,56,12],"text.brand",.75)+onbcShape("star",[330,18,34,34],"text.default",.9)
 +onbcArch("art04",[100,44,190,252,-3])
 +onbcWho(PEOPLE[1],[14,44,0,0,-6])+onbcWho(PEOPLE[0],[310,92,0,0,5])+onbcWho(PEOPLE[5],[16,232,0,0,-4])
 +onbcStk("heartFill","rose",[250,20,64,0,12])+onbcStk("heartFill","rose",[334,258,40,0,14])
 +onbcArtist(PEOPLE[3],[40,312,310,0,-3]);
/* slide 3: talking about art. One painting (Monet's wheat stacks) on an amber sun, artists' comments around it like a chat, a reply, hearts, and "12 artists are talking". No money here (rule). */
const onbcStage3=()=>onbcShape("disc",[196,-6,200,200],"plt.amber.strong.1",1)+onbcShape("ring",[-56,40,330,330],"text.brand",.5)
 +onbcShape("squiggle",[246,330,110,54,-8],"text.brand",.8)+onbcShape("star",[22,262,30,30],"plt.amber.strong.1")+onbcShape("star",[350,226,24,24],"text.default",.9)
 +onbcCard("art11",[94,32,224,224,-4],4)
 +onbcSay(PEOPLE[1],"The light here is unreal",24,[8,6,0,0,-4])
 +onbcSay(PEOPLE[3],"What brush did you use?",9,[100,224,0,0,3],"light")
 +onbcSay(PEOPLE[5],"A flat one, size 12!",14,[150,284,0,0,-2],"dark",1)
 +onbcStk("heartFill","rose",[300,84,58,0,12])+onbcStk("commentFill","amber",[24,140,50,0,-12])
 +onbcCrowd("12 artists are talking",[60,352,0,0,-3],["av2","av4","av6"]);
/* the splash: the whole screen violet, big light shapes and stickers, the name big and white with one line. */
const onbcSplash=()=>screen(`<div class="onbc">${onbcField("violet",1)}${sb("text.onColor")}<div class="onbc-splash">`
  +onbcShape("ring",[-70,170,530,530],"text.brand",.45)+onbcShape("disc",[95,290,200,200],"text.brand",.2)
  +onbcShape("squiggle",[230,600,130,64,-12],"text.brand",.85)+onbcShape("star",[40,520,34,34],"text.default",.9)
  +onbcStk("sparkleFill","amber",[292,300,58,0,14])+onbcStk("heartFill","rose",[44,236,52,0,-14])+onbcStk("pencilFill","amber",[262,488,52,0,8])
  +`<div class="onbc-mid">${onbcMark(1)}<p class="onbc-tag"${t({fg:"text.onColor"})}>Art, artists and their fans</p></div></div></div>`);

sheetScreens("onboarding",[
flowScreen("ONB-01","Splash",[
  "Shows on the first open for about 1.5 s, then slide 1 (ONB-02). No tap needed.",
  "The name is a placeholder until the real logo is ready."],
 onbcSplash()),
flowScreen("ONB-02","Slide 1, Share your art",[
  "Swipe left or tap the round Next: slide 2. The pill shows the step.",
  "Skip goes to sign up (not designed)."],
 onbcSlide(0,"violet",onbcStage1(),"Share your<br>*art*","Post your work and give it a home.","violet")),
flowScreen("ONB-03","Slide 2, Find artists you love",[
  "Swipe left or Next: slide 3. Swipe right: back to slide 1.",
  "The Follow chip is only a picture: nothing on it can be tapped."],
 onbcSlide(1,"rose",onbcStage2(),"Find artists<br>you *love*","Follow them and see their new work first.","rose")),
flowScreen("ONB-04","Slide 3, Talk art together",[
  "Get started goes to sign up (not designed). No Skip here: it would do the same.",
  "The comments and the chip are only pictures: nothing on them can be tapped."],
 onbcSlide(2,"amber",onbcStage3(),"Talk art<br>*together*","Ask, share tips and cheer each other on.","amber"))
]);
