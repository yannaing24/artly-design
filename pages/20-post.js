/* Box "Post": the Post page, after rough/02-post.html, and writing a comment.
   Its parts are real: Top bar, Avatar, Verified badge, Button, Media, Action pill, Icon button, Subscribe teaser, Comment, Text field.
   Four pieces stay at UI level (designer, 2026-12-07): they are layout of this page, built from real parts, and not components.
   Each marks its root with data-ui="Name", so the panel of a screen lists it as UI level. Their layout classes have the .ul- prefix (the end of engine/app.css). */
const OPENED={who:PEOPLE[1],pics:["art06"],text:"The quiet path. Painted over three evenings.",tags:["forest","digitalpainting"],when:"9:12 AM · Dec 4",views:"12.4K",counts:[48,21,"1.2K"],liked:1};

/* ---- UI level: page layout, not components ---- */
/* Artist row: Avatar, the name with the Verified badge, the handle, and something at the end (the white Follow Button). */
const postArtist=(p,end="")=>`<div class="ul-artist" data-ui="Artist row">${avatar(p.av,"md")}<div class="ul-who"><b>${p.name}${p.verified?vbadge("s"):""}</b><small${t({fg:"text.subtle"})}>${p.handle}</small></div>${end}</div>`;
/* Opened post: the artist row, the art with a soft glow made from the picture (cut square here, see .ul-art in app.css: OPEN, does the opened post follow the 400 rule of Media?),
   the caption with tags, a small line with time and views, and the actions. */
const postOpened=o=>`<div class="ul-opened" data-ui="Opened post">${postArtist(o.who,btn("white","Follow","default","","sm"))}<div class="ul-art"><img class="ul-glow" src="${IMG[o.pics[0]]}" alt="">${media(o.pics)}</div><p class="ul-cap">${o.text} <span${t({fg:"text.brand"})}>${o.tags.map(s=>"#"+s).join(" ")}</span></p><p class="ul-meta"${t({fg:"text.muted"})}>${o.when} · <b${t({fg:"text.subtle"})}>${o.views}</b> views</p><div class="ul-actions">${apill("comment",o.counts[0])}${apill("repost",o.counts[1])}${apill(o.liked?"liked":"like",o.counts[2])}<span class="ul-end"></span>${ibtn("bookmark","soft","default","sm")}${ibtn("share","soft","default","sm")}</div></div>`;
/* Section header: a title with a count, and a sort choice at the end. */
const postSectHead=(title,count,sort)=>`<div class="ul-sect" data-ui="Section header"><b>${title}<small${t({fg:"text.muted"})}>${count}</small></b><span${t({fg:"text.subtle"})}>${sort}${ic("chevron","icon.subtle","s")}</span></div>`;
/* Reply bar: the bar fixed at the bottom. The user's Avatar, the Text field and the send Icon button.
   typed: the text in the field. With text the field is in focus and send is the brand Icon button. kb: 1 when the keyboard is open (less room under the bar). */
const postReplyBar=(typed="",kb=0)=>`<div class="ul-reply${kb?" kb":""}" data-ui="Reply bar"${t({bg:"surface.default",bd:"border.soft"})}>${avatar(PEOPLE[0].av,"md")}${tfield(typed,typed?"focus":"default")}${typed?ibtn("sendFill","brand"):ibtn("send","soft")}</div>`;

/* ---- the screens ---- */
const postComments=()=>postSectHead("Comments",48,"Top")+comment(PEOPLE[2],"2d","The light between the trees is unreal.",86,1)+comment(PEOPLE[4],"1d","Instant wallpaper. Is there a print?",12)+comment(PEOPLE[5],"5h","Three evenings? This would take me a month.",31,0,1);
/* the subscribe line of the Post page: the Subscribe teaser, with 12 of space above it */
const postSubLine=()=>`<div style="margin-top:var(--unit-3)">${subTeaser(["art05","art09","art08"],"3 new posts for subscribers this week","Subscribe")}</div>`;
const postPage=()=>screen(`<div class="dr-col">${sb("text.default")}${topbar("Post","back","more")}<div class="dr-grow">${postOpened(OPENED)}${postSubLine()}${postComments()}</div>${postReplyBar()}</div>`);
SHEET.push({id:"post",title:"Post",sub:"One post on its own page, with its comments.",
 lines:[{title:"Open a post",from:"HOME-01",steps:[["POST-01","tap a post"],["POST-02","tap the comment field"]]}],
 screens:[
flowScreen("POST-01","Post",[
  "Opens from a tap on a post or on its comment pill. Back returns to where the user came from.",
  "Follow turns into Following. Tap the artist row: the Artist profile. Tap a tag: tag results (not designed).",
  "Subscribe opens the subscribe sheet (SUB-01). Tap the comment field: POST-02."],
 postPage()),
flowScreen("POST-02","Post, writing a comment",[
  "The page moves up to the comments when the keyboard opens. The gray block is the phone's keyboard, not a part.",
  "Send turns violet when there is text. A sent comment goes on top of the list.",
  "Reply puts that person's name in the field."],
 screen(`<div class="dr-col">${sb("text.default")}${topbar("Post","back","more")}<div class="dr-grow">${postComments()}</div>${postReplyBar("So calm. Is there a print?",1)}${drKeyboard()}</div>`))]});
