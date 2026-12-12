/* Comment (Molecules): one comment under a post. Built from Avatar, Verified badge and Icon button. */
COMPS.push("comment");
/* comment(who, time, text, likes, liked, last).
   who: one of PEOPLE. A person with verified:true gets the small Verified badge after the name.
   time: how long ago, like "2d". likes: the count next to the heart.
   liked: 1 when the user likes the comment: the heart is filled, and the heart and its count turn rose.
   last: 1 leaves out the line under it (the last comment of a list). */
const comment=(who,time,text,likes,liked=0,last=0)=>{const lk=liked?"comment.like.liked":"comment.like.default";
 return `<div class="cmt${last?" last":""}" data-c="Comment"${t({fg:"comment.text",bd:"comment.divider"})}>${avatar(who.av,"md")}<div class="cmt-b"><div class="cmt-hd"><b>${who.name}</b>${who.verified?vbadge("s"):""}<span class="cmt-mt"${t({fg:"comment.text.subtle"})}>${who.handle} · ${time}</span>${ibtn("more","plain")}</div><p class="cmt-tx">${text}</p><div class="cmt-ac"${t({fg:"comment.text.subtle"})}><span class="cmt-like"${t({fg:lk})}>${ic(liked?"heartFill":"heart",lk,"s")}${likes}</span><span>Reply</span></div></div></div>`};
KIT.push(["Comment","One comment under a post: the avatar, the name with an optional Verified badge, the handle and the time, a more button, the text, then a like with its count and Reply. A liked comment shows a filled rose heart.",()=>`<div style="width:390px">${comment(PEOPLE[5],"2d","The light between the trees is unreal.",86,1,1)}</div>`]);
/* the sample content of the page: who wrote it and how long the text is. A pick of the page, not a kind of Comment. */
const CMTWHO={"no badge":PEOPLE[5],"verified":PEOPLE[3],"no photo":PEOPLE[4]},
 CMTTEXT={"one line":"The light between the trees is unreal.","a few lines":"The light between the trees is unreal. I tried the same brush last week and it never looked this soft. How do you keep the edges so clean?"};
PAGES.comment={level:"Molecules",title:"Comment",desc:kitDesc("Comment"),on:()=>null,base:1,
  props:[{k:"state",label:"Like",opts:["default","liked"]},{k:"who",label:"Who",opts:Object.keys(CMTWHO),sample:1},{k:"text",label:"Text",opts:Object.keys(CMTTEXT),sample:1}],
  render:p=>`<div style="width:390px">${comment(CMTWHO[p.who],"2d",CMTTEXT[p.text],p.state=="liked"?87:86,p.state=="liked")}</div>`,states:["default","liked"],
  /* Playground: a tap on the heart or its count likes the comment, and a second tap takes the like back. Reply and More do nothing here. */
  play:{tap:(p,el)=>el.closest(".cmt-like")?{state:p.state=="liked"?"default":"liked"}:null},
  notes:{color:"The name and the text are comment.text. The handle, the time and Reply are comment.text.subtle. The heart and its count are comment.like.default. When the user likes the comment they are comment.like.liked: the rose of the like. The line under the comment is comment.divider. Avatar, Verified badge and Icon button bring their own tokens.",
   spacing:"16 at the sides (comment.padding.x), 12 above and below (comment.padding.y). 10 between the avatar and the column (comment.gap). In the column: 6 between the name, the badge and the handle. 2 above the text, 8 above the small row, 16 between the like and Reply, 4 between the heart and its count. The more button is 44 to tap, but it reaches 10 outside the row, so the row stays 24 high. Like and Reply are small: in code each needs a tap area of 44.",
   type:"Name: type.body.md at weight 600. Handle and time: type.label.md, one line, cut with three dots. Text: type.body.md, as many lines as it needs. Like count and Reply: type.label.sm at weight 600. The heart is 16 (size.icon.sm).",
   radius:"None of its own."},
  usage:["Use it for one comment under a post.","Liked: the user liked this comment.","Reply starts an answer to this comment.","A verified artist shows the Verified badge after the name."],
  gallery:()=>kv("Like",`<div class="kr" style="align-items:flex-start">${kl("Default",`<div style="width:390px">${comment(PEOPLE[5],"2d",CMTTEXT["one line"],86,0,1)}</div>`)}${kl("Liked",`<div style="width:390px">${comment(PEOPLE[5],"2d",CMTTEXT["one line"],87,1,1)}</div>`)}</div>`)
   +kv("In a list: a line under each, but not under the last",`<div style="width:390px">${comment(PEOPLE[3],"2d",CMTTEXT["one line"],86,1)}${comment(PEOPLE[4],"1d","Instant wallpaper. Is there a print?",12)}${comment(PEOPLE[5],"5h",CMTTEXT["a few lines"],31,0,1)}</div>`)};
