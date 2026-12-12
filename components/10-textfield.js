/* Text field (Atoms): a place to type. Two kinds: pill (one line in a pill, the comment field of the Post page) and area (plain text with no fill, for writing a post). */
COMPS.push("textfield");
/* tfield(text, state, hint): the pill. States: default (empty: it shows the hint), focus (the cursor is in it: a lighter fill and the caret), filled (it holds text, the cursor is somewhere else).
   A field that holds text and is not in focus is drawn filled, whatever state is passed. In focus with no text, the caret stands before the hint.
   hint: the placeholder of an empty field. It fills the width it is given: in a row, the part that holds it sets flex:1. */
/* the caret. end: 1 after the text of an area: it takes no room there, so it never drops to a line of its own */
const tfcaret=(state,end=0)=>state=="focus"?`<i class="caret${end?" end":""}"${t({ln:"textField.caret"})}></i>`:"";
const tfield=(text="",state="default",hint="Add a comment…")=>{const caret=tfcaret(state);
 return `<span class="tfield" data-c="Text field"${t({bg:`textField.bg.${state=="focus"?"focus":"default"}`,fg:text?"textField.text":"textField.placeholder"})}>${text?text+caret:caret+hint}</span>`};
/* tarea(text, state, hint): the area. The same states, with no fill and no border: only the text and, in focus, the caret. The text wraps. A word that starts with # is a tag: it takes the tag color.
   It has no padding and no height of its own: the screen that holds it gives it its room. */
const tarea=(text="",state="default",hint="What's new?")=>{const caret=tfcaret(state,!!text),tx=text.replace(/(^|\s)(#[^\s#<]+)/g,(m,a,b)=>`${a}<span${t({fg:"textField.area.tag"})}>${b}</span>`);
 return `<div class="tarea" data-c="Text field"${t({fg:text?"textField.area.text":"textField.area.placeholder"})}>${text?tx+caret:caret+hint}</div>`};
KIT.push(["Text field","A place to type. The pill is one line, like \"Add a comment…\": empty it shows a hint in a quiet color, in focus the fill is a step lighter and a violet caret shows, filled it holds the typed text. The area is plain text with no fill, for writing a post: tags (#word) are violet.",()=>`<div style="width:300px;display:flex;flex-direction:column;gap:var(--unit-4)">${tfield()}${tarea("Sketch from this morning #ink")}</div>`]);
const TFSAMPLE={pill:"The light in this one is so good",area:"New sketchbook page. Ink and a little gouache. #sketchbook #ink"};
PAGES.textfield={level:"Atoms",title:"Text field",desc:kitDesc("Text field"),on:()=>null,base:1,
  props:[{k:"kind",label:"Kind",opts:["pill","area"]},{k:"state",label:"State",opts:["default","focus","filled"]}],
  render:p=>`<div style="width:300px">${(p.kind=="area"?tarea:tfield)(p.state=="default"?"":TFSAMPLE[p.kind],p.state)}</div>`,states:["default","focus","filled"],
  /* Playground: a tap puts the cursor in the field (focus). A second tap takes it out: the typed text stays (filled). */
  play:{tap:p=>({state:p.state=="focus"?"filled":"focus"})},
  notes:{color:"Pill: the fill is textField.bg, default at rest and focus (a step lighter) when the cursor is in it. The hint is textField.placeholder, typed text is textField.text. Area: no fill and no border. The hint is textField.area.placeholder, typed text is textField.area.text, a tag (#word) is textField.area.tag. Both kinds share the cursor line: textField.caret. A tap puts the cursor in the field and opens the keyboard.",
   spacing:"Pill: 12 above and below, 16 at the sides (textField.padding). Height is not a token: 12 + 20 + 12 = 44, the same as a md Button. Area: no padding of its own, the screen gives it room; a line is 24 high. Both fill the width they are given. The caret is 2 wide (stroke.strong) and 20 high.",
   type:"Pill: type.body.md, one line, longer text does not wrap. Area: type.body.lg, and the text wraps.",
   radius:"Pill: fully round (radius.control). Area: none."},
  usage:["Pill: one short line of text, like a comment.","Area: longer writing with no box around it, like the text of a new post.","Focus: the cursor is in it. Filled: it holds the text people typed.","Give it a short hint that says what to type."],
  gallery:()=>kv("Pill",states(s=>`<div style="width:240px">${tfield(s=="default"?"":"So good",s)}</div>`,["default","focus","filled"]))
   +kv("Pill in focus, still empty",`<div class="kr"><div style="width:240px">${tfield("","focus")}</div></div>`)
   +kv("Pill, another hint",`<div class="kr"><div style="width:240px">${tfield("","default","Search")}</div></div>`)
   +kv("Area",states(s=>`<div style="width:240px">${tarea(s=="default"?"":"Morning study #ink",s)}</div>`,["default","focus","filled"]))
   +kv("Area in focus, still empty",`<div class="kr"><div style="width:240px">${tarea("","focus")}</div></div>`)
   +kv("Area, a long text",`<div class="kr"><div style="width:300px">${tarea(TFSAMPLE.area+" Prints open on Friday, thank you for the kind words.","focus")}</div></div>`)};
