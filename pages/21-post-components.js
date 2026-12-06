/* Box "New components for Post": the REAL components that were new or changed for the Post page. It sits beside the "Post" box. Not a flow: it adds no screens.
   The list is read from the change notes (for:"post"); this file gives the developer notes and, where needed, a telling drawing. How it works: pages/13-home-components.js. */
SHEET.push({id:"postparts",title:"New components for Post",sub:"The parts that were made or changed for the Post page. They are in the storybook.",screens:[],beside:"post",
 comps:{feature:"post",from:["post"],cards:{
  "Verified badge":{screens:["POST-01"],notes:["Sits right after the name of a verified artist.","Two sizes: 16 and 20."]},
  "Text field":{screens:["POST-01","POST-02"],draw:()=>`<div style="width:300px;display:flex">${tfield()}</div>`,notes:["The pill kind: one line, for \"Add a comment…\".","States: default (the hint), focus (a lighter fill and a violet caret), filled."]},
  "Comment":{screens:["POST-01"],notes:["A liked comment shows a filled rose heart. The Verified badge is optional.","Built from Avatar, Verified badge and Icon button."]},
  "Subscribe teaser":{screens:["POST-01"],notes:["Two or three small blurred pictures; the last one has a lock.","Built from the small soft Button. States follow the Button: default and pressed."]},
  "Button":{screens:["POST-01"],draw:()=>`<div class="kr">${btn("white","Follow")}${btn("soft","Subscribe","default","","sm")}</div>`,notes:["Two new looks: white (Follow) and soft violet (the small Subscribe).","Text on the soft fill is light, so it stays readable when pressed."]},
  "Icon button":{screens:["POST-02"],draw:()=>ibtn("send","brand"),notes:["New brand look: a violet fill.","For the send button, when there is text to send."]},
  "Post":{notes:["The verified badge is now its own part, Verified badge. Post has no badge tokens any more."]},
  "Top bar":{screens:["POST-01"],draw:()=>`<div style="width:390px">${topbar("Post","back","more")}</div>`,notes:["The title is in the middle. A plain Icon button at the start (back or close).","At the end: nothing, an icon, or a small Button.","52 high, 12 at the sides."]}}}});
