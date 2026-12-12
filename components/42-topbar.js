/* Top bar (Molecules): the bar at the top of a screen that opens over the tabs. A title in the middle, something at the start, and one thing at the end at most.
   Two kinds, by what sits at the start: an icon (a page the user goes back from: a post) or a word (a task the user can leave: New post, with Cancel). */
COMPS.push("topbar");
/* topbar(title, start, end).
   title: the title in the middle. "" draws no title.
   start: what sits at the start.
     "back" or "close": the icon of a plain Icon button. {icon:"back",state:"pressed"} is the same, with the state of the Icon button.
     {word:"Cancel"}: a word, as a text action. {word:"Cancel",state:"pressed"} is its pressed look.
     "": nothing.
   end: the icon of a plain Icon button ("more"), or a drawn part, most often a small Button (btn("primary","Post","default","","sm")). "" draws nothing.
   The Icon buttons and the Button are the real parts: they bring their own tokens and states. Only the word is the bar's own. */
const topbar=(title,start="",end="")=>{const s=typeof start=="string"?{icon:start}:start||{},prs=s.state=="pressed";
 const sh=s.word?`<span class="top-w"${t({fg:`topBar.action.text.${prs?"pressed":"default"}`})}>${s.word}</span>`:s.icon?ibtn(s.icon,"plain",prs?"pressed":"default"):"";
 return `<div class="top" data-c="Top bar"${t({bg:"topBar.bg",fg:"topBar.text"})}><span class="top-s">${sh}</span><b>${title}</b><span class="top-e">${!end?"":end[0]=="<"?end:ibtn(end,"plain")}</span></div>`};
KIT.push(["Top bar","The bar at the top of a screen. Two kinds. Icon: a plain Icon button at the start (back or close), the title in the middle, and \"more\" or nothing at the end. Word: a word at the start (Cancel), a title or none, and a small Button at the end (Post). Its fill is the page color: topBar.bg with topBar.text.",()=>`<div style="width:390px;display:flex;flex-direction:column;gap:var(--unit-2)">${topbar("Post","back","more")}${topbar("",{word:"Cancel"},btn("primary","Post","default","","sm"))}</div>`]);
/* The two kinds are the variant blocks. Which icon, which word, a title or not, and what sits at the end are picks of the page (sample), not kinds. */
PAGES.topbar={level:"Molecules",title:"Top bar",desc:kitDesc("Top bar"),on:()=>null,base:1,
  props:[{k:"kind",label:"Kind",opts:["icon","word"]},{k:"state",label:"State",opts:["default","pressed"]},
   {k:"icon",label:"Icon",opts:["back","close"],sample:1,when:["icon"]},{k:"end",label:"At the end",opts:["more","nothing"],sample:1,when:["icon"]},
   {k:"word",label:"Word",opts:["Cancel","Close","Skip"],sample:1,when:["word"]},{k:"title",label:"Title",opts:["no title","with title"],sample:1,when:["word"]},{k:"wend",label:"At the end",opts:["button","button off","nothing"],sample:1,when:["word"]}],
  /* Only the word has a state of its own (pressed). An Icon button and the Button show their own pressed look in Playground: p.pressS, p.pressE and p.press are set by the play hook. */
  render:p=>{const we=p.wend||"button",h=p.kind=="word"
    ?topbar(p.title=="with title"?"New post":"",{word:p.word||"Cancel",state:p.state},we=="nothing"?"":btn("primary","Post",we=="button off"?"disabled":p.press?"pressed":"default","","sm"))
    :topbar("Post",{icon:p.icon||"back",state:p.pressS?"pressed":"default"},(p.end||"more")=="more"?ibtn("more","plain",p.pressE?"pressed":"default"):"");
   return `<div style="width:390px">${h}</div>`},states:["default","pressed"],
  /* Playground: the piece under the pointer shows its pressed look while the pointer is down: the word, an Icon button, or the Button (not when it is off). Nothing stays after the tap. */
  play:{press:(p,el)=>el.closest(".top-w")?{state:"pressed"}:el.closest(".top-s .ibtn")?{pressS:1}:el.closest(".top-e .ibtn")?{pressE:1}:el.closest(".top-e .btn")&&p.wend!="button off"?{press:1}:null},
  notes:{color:"The bar is topBar.bg. It points to surface.default, the page color, so the bar blends with the page. The title is topBar.text. The word is a text action with no fill: topBar.action.text.default, and topBar.action.text.pressed while it is pressed. The Icon buttons and the Button bring their own tokens and their own pressed look: the Icon kind has no state of its own.",
   spacing:"12 at the sides (topBar.padding.x). A word at the start and a Button at the end sit 4 further in, so they are 16 from the edge. Height 52, fixed: 4 + 44 + 4. The word is at least 44 by 44 to tap. The title keeps 8 free at each side. The bar stays at the top while the page scrolls.",
   type:"Title: type.title.md at weight 600, one line, in the middle. A title that is too long ends with three dots. Word: type.body.lg, one word.",
   radius:"None."},
  usage:["Icon: a page you go back from, like a post. Back or close at the start, more at the end.", "Word: a task you can leave, like New post. Cancel at the start, a small button at the end, like Post.", "The title sits in the middle, on one line. A long title ends with three dots.", "The bar stays at the top while the page scrolls."],
  gallery:()=>{const col=h=>`<div style="width:390px;display:flex;flex-direction:column;gap:var(--unit-2)">${h}</div>`,post=s=>btn("primary","Post",s,"","sm");
   return kv("Icon",col(topbar("Post","back","more")+topbar("Edit profile","close")+topbar("Post",{icon:"back",state:"pressed"},"more")))
    +kv("Word",col(topbar("",{word:"Cancel"},post("default"))+topbar("",{word:"Cancel"},post("disabled"))+topbar("New post",{word:"Cancel"},post("default"))+topbar("",{word:"Cancel",state:"pressed"},post("default"))+topbar("Filters",{word:"Close"})))}};
