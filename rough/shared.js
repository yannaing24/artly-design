/* Artly rough screens: theme switch, icons, status bar and nav, shared by every screen.
   Icons: <i data-ic="name"></i>, add class "fill" for the filled drawing. They are Remix Icon (remixicon.com)
   and live in icons.js. To add one: add it in make-icons.py and run that. */
(function(){
/* look: the canvas (index.html) can add "look=b" to a screen's address; it becomes <html data-look="b">, and shared.css can change colors for it */
var look=new URLSearchParams(location.search).get("look");if(look)document.documentElement.dataset.look=look;
/* inside the overview page: pass pinch / Ctrl + scroll up, so it zooms the overview */
if(parent!==window)addEventListener("wheel",e=>{if(e.ctrlKey){e.preventDefault();parent.postMessage({zoomDelta:e.deltaY},"*")}},{passive:false});

const P=window.ARTLY_ICONS||{};
const ic=(n,c="")=>`<i data-ic="${n}" class="${c}"></i>`;
const draw=()=>document.querySelectorAll("[data-ic]").forEach(el=>{
  const p=P[el.dataset.ic];if(el.firstChild||!p)return;
  /* the verified badge gets a small disc behind it, so its check mark has a color */
  el.innerHTML=`<svg viewBox="0 0 24 24">${el.dataset.ic==="badge"?'<circle class="tick" cx="12" cy="12" r="6"/>':""}<path d="${p[el.classList.contains("fill")?1:0]}"/></svg>`});
const SYS='<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg>'
+'<svg width="17" height="12" viewBox="0 0 17 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1.5 4.5a10 10 0 0 1 14 0M4 7.3a6.3 6.3 0 0 1 9 0"/><circle cx="8.5" cy="10.4" r="1.1" fill="currentColor" stroke="none"/></svg>'
+'<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor"/><rect x="25" y="4" width="2" height="5" rx="1" fill="currentColor" opacity=".4"/></svg>';

document.addEventListener("DOMContentLoaded",()=>{
  /* <div class="statusbar"></div> is filled here */
  document.querySelectorAll(".statusbar").forEach(el=>{if(!el.children.length)el.innerHTML=`<span>9:41</span><span class="sys">${SYS}</span>`});
  /* <nav class="nav" data-active="home|search|bell|me" data-unread="1"></nav> is filled here */
  document.querySelectorAll("nav.nav").forEach(el=>{
    const a=el.dataset.active,it=(k,inner)=>`<span class="item${a===k?" on":""}">${inner}</span>`;
    el.innerHTML=`<div class="group">${it("home",ic("home",a==="home"?"fill":""))}${it("search",ic("search",a==="search"?"fill":""))}${it("bell",ic("bell",a==="bell"?"fill":"")+(el.dataset.unread?'<u class="dot"></u>':""))}${it("me",'<span class="av s"><img src="art/av-01.svg" alt=""></span>')}</div><span class="add">${ic("plus","l")}</span>`});
  draw();
});
})();
