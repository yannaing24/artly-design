/* Box "Subscribe from a locked post": from the Subscribe button on a subscriber-only post to the unlocked post. A first sketch: paying is not designed. */
/* the scrolled feed of HOME-02, with the locked post or its unlocked look; over: a sheet or a toast */
/* The artist row of the sheet. It stays at UI level (designer, 2026-12-07): not a component, marked data-ui. It is built from real parts: Avatar, the name, Verified badge, the handle. */
/* The check list of the sheet: short lines with a check icon that say what a subscriber gets. It stays at UI level (designer, 2026-12-07: "we can leave this then"), marked data-ui. */
const subPerks=list=>`<div class="ul-perks" data-ui="Check list">${list.map(x=>`<span>${ic("check","icon.brand")}${x}</span>`).join("")}</div>`;
const subArtist=p=>`<div class="ul-artist" data-ui="Artist row">${avatar(p.av,"md")}<div class="ul-who"><b>${p.name}${p.verified?vbadge("s"):""}</b><small${t({fg:"text.subtle"})}>${p.handle}</small></div></div>`;
const lockedScreen=(last,over="")=>homeScreen(homeScrolled(HOME02PX,post(POSTS.two)+last),over);
SHEET.push({id:"subscribe",title:"Subscribe from a locked post",sub:"A first sketch: paying is not designed yet.",
 lines:[{title:"Subscribe",from:"HOME-02",steps:[["SUB-01","tap Subscribe"],["HOME-31","pay"]]}],
 screens:[
flowScreen("SUB-01","Subscribe sheet",[
  "Opens from Subscribe on a locked post, and from the Post page (POST-01).",
  "Subscribe leaves to paying: the pay sheet of the phone or the store (not designed).",
  "Tap the dark area: close."],
 lockedScreen(post({...POSTS.locked,last:1}),bottomSheet(`<div class="dr-sub">${subArtist(PEOPLE[3])}<div class="dr-price">$4 <small${t({fg:"text.subtle"})}>a month</small></div>${subPerks(["All subscriber-only posts","Layered files and process videos","A subscriber badge next to your name"])}${btn("primary","Subscribe","default","","wide")}<small class="dr-fine"${t({fg:"text.muted"})}>Cancel any time</small></div>`)),"Feed"),
flowScreen("HOME-31","Home, after subscribing",[
  "After paying, the post is clear: no blur and no lock message.",
  "Every locked post of this artist is now clear.",
  "Not decided: does anything mark a subscriber-only post after subscribing?"],
 lockedScreen(post({...POSTS.locked,lock:null,last:1}),atTop(toast("You subscribe to Sora Tanaka"))),"Feed")]});
