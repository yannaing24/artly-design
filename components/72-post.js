/* Post (Organisms): one post row in the feed, built from Avatar, Verified badge, Icon button, Media and Action pill. */
COMPS.push("post");
/* post({who, time, text, tags, pics, total, lock, counts, liked, reposted, saved, last, loading}). who: one of PEOPLE. counts: comments, reposts, likes (no repost count: no repost pill, as on a subscriber-only post).
   pics: none (text only), one picture, or multiple pictures (two or more: a row). Post only passes them on: Media draws the kind, and the shape comes from each picture (see Media). total: how many pictures there are, when not all are given.
   lock: a lock message (see Media) makes it a subscriber-only post: the locked Media says so, there is no label of its own.
   liked, reposted, saved: the states of the actions. Post only passes them on: Action pill and Icon button draw them. last: 1 leaves out the line under it.
   loading: 1 draws gray shapes in the place of the post, while the feed loads. */
const postLoading=o=>{const b=(c,x="")=>`<i class="${c}"${t({bg:"post.placeholder"},x)}></i>`;
 return `<article class="post loading${o.last?" last":""}" data-c="Post"${t({bd:"post.divider"})}>${b("ph-av")}<div class="pb">${b("ph-l","width:45%;margin-top:var(--unit-1)")}${b("ph-l","width:90%;margin-top:var(--unit-4)")}${b("ph-l","width:60%")}${b("ph-pic")}<div class="ac">${b("ph-pill")}${b("ph-pill")}${b("ph-pill")}</div></div></article>`};
const post=o=>o.loading?postLoading(o):`<article class="post${o.last?" last":""}" data-c="Post"${t({fg:"post.text",bd:"post.divider"})}>${avatar(o.who.av,"md")}<div class="pb">
<div class="hd"><b>${o.who.name}</b>${o.who.verified?vbadge("s"):""}<span class="mt"${t({fg:"post.text.subtle"})}>${o.who.handle} · ${o.time}</span>${ibtn("more","plain","default","md")}</div>
<p class="tx">${o.text}</p>
${o.tags?`<p class="tg"${t({fg:"post.text.tag"})}>${o.tags.map(s=>`<span>#${s}</span>`).join("")}</p>`:""}
${o.pics&&o.pics.length?media(o.pics,o.lock||null,o.total||0):""}
<div class="ac">${apill("comment",o.counts[0])}${o.counts[1]==null?"":apill(o.reposted?"reposted":"repost",o.counts[1])}${apill(o.liked?"liked":"like",o.counts[2])}${ibtn("bookmark","soft",o.saved?"active":"default","sm")}</div></div></article>`;
/* sample posts, one of each kind. The Home screens use them too. "two" and "many" are both multiple pictures: a row. The row of "many" starts wide, then come a square and a tall picture. */
const POSTS={
 one:{who:PEOPLE[1],time:"2h",text:"Sunrise over the gorge. Finished after three weeks of early mornings.",tags:["landscape","oilpainting"],pics:["art01"],counts:[24,7,318],liked:1},
 two:{who:PEOPLE[2],time:"5h",text:"Two color tests for the new series. Left or right?",pics:["art02","art10"],counts:[61,4,142]},
 locked:{who:PEOPLE[3],time:"8h",text:"Full character sheet for the villain, with all the layers.",pics:["art08"],lock:LOCKMSG,counts:[38,null,529]},
 text:{who:PEOPLE[1],time:"3h",text:"Print shop opens on Friday. Thank you for the kind words.",counts:[12,3,96]},
 many:{who:PEOPLE[1],time:"6h",text:"Ten paintings from the road trip.",tags:["roadtrip","landscape"],pics:["cover01","art11","art06"],total:10,counts:[57,18,731]}};
KIT.push(["Post","One post in the feed: who posted it, the text, the tags, the pictures and the actions. It has text only, one picture, or multiple pictures in a row. Kinds: for everyone and subscribers only (locked). While the feed loads, a post is in its loading state. The actions can be on: liked, reposted, saved.",()=>`<div style="width:390px">${post({...POSTS.two,last:1})}</div>`]);
/* the sample content of a post for everyone. It is a pick of the page, not a kind of Post. */
const POSTPICS={"one picture":"one","multiple pictures":"many","text only":"text"},POSTKIND={...POSTPICS,"subscribers only":"locked"};
PAGES.post={level:"Organisms",title:"Post",desc:kitDesc("Post"),on:()=>null,base:1,
  /* two blocks: the two kinds. Loading is a state, and only the post for everyone has it: its gray shapes have a picture and three pills, as a post for everyone. */
  props:[{k:"kind",label:"Kind",opts:["for everyone","subscribers only"]},{k:"pics",label:"Pictures",opts:Object.keys(POSTPICS),sample:1,when:["for everyone"]},{k:"act",label:"Actions",opts:["as posted","liked","reposted","saved"],sample:1},{k:"state",label:"State",opts:["default","loading"],when:["for everyone"],only:{loading:{kind:["for everyone"]}}}],
  render:p=>`<div style="width:390px;overflow:hidden">${p.state=="loading"?post({loading:1}):post({...POSTS[p.kind=="subscribers only"?"locked":POSTPICS[p.pics]],liked:p.liked??p.act=="liked",reposted:p.reposted??p.act=="reposted",saved:p.saved??p.act=="saved"})}</div>`,states:["default","loading"],
  /* Playground: a tap on like, repost or the bookmark turns it on, and a second tap turns it off. Each one stays as it is (p.liked, p.reposted, p.saved win over the Actions pick). Comment and More do nothing. */
  play:{when:["for everyone","subscribers only"],tap:(p,el)=>{const a=el.closest(".post .ac>*");if(!a)return null;const pills=[...a.parentElement.querySelectorAll(":scope>.apill")],i=pills.indexOf(a),k=a.matches(".ibtn")?"saved":i<1?"":i==pills.length-1?"liked":"reposted";return k?{[k]:!(p[k]??p.act==k)}:null}},
  notes:{color:"The name and the text are post.text. The handle and the time are post.text.subtle. Tags are post.text.tag. The line under the post is post.divider. The gray shapes of a loading post are post.placeholder. Avatar, Verified badge, Icon button, Media and Action pill bring their own tokens: liked, reposted and saved are drawn by them, Post only passes the state on.",
   spacing:"16 at the sides (post.padding.x), 16 above and below (post.padding.y). 10 between the avatar and the column, and above the picture (post.gap). In the column: 6 between the name, the badge and the handle. The badge is the small Verified badge (16). 2 above the text, 6 above the tags, 12 above the actions, 8 between the pills. With no picture the actions come right after the text. A row of multiple pictures (two or more) runs to the right edge of the screen. The save button sits at the far end. The more button is 44 to tap, but it reaches 10 outside the row, so the row stays 24 high.",
   type:"Name: type.body.md at weight 600. Handle and time: type.label.md. Text: type.body.md. Tags: type.body.md at weight 500.",
   radius:"None of its own. The Media has the container corner. The shapes of a loading post are fully round; its picture shape has the container corner."},
  usage:["Use it for one post in the feed.","For everyone: text only, one picture, or a row of pictures.","Subscribers only: the pictures are locked until the person subscribes.","Loading: shows while the feed loads.","Liked, reposted and saved show what the user did on the post."],
  gallery:()=>kv("Posts with other content",`<div class="kr" style="align-items:flex-start">${Object.keys(POSTKIND).map(k=>kl(cap(k),`<div style="width:390px;overflow:hidden">${post({...POSTS[POSTKIND[k]],last:1})}</div>`)).join("")}${kl("Loading",`<div style="width:390px">${post({loading:1,last:1})}</div>`)}</div>`)
   +kv("Actions that are on",`<div class="kr" style="align-items:flex-start">${[["Liked",{liked:1}],["Reposted",{reposted:1}],["Saved",{saved:1}]].map(([n,x])=>kl(n,`<div style="width:390px">${post({...POSTS.text,...x,last:1})}</div>`)).join("")}</div>`)};
