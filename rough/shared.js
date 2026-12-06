/* Shared by every rough screen: the look switch, the status bar, and pinch to zoom the canvas.
   Look: the canvas can add "look=b" to a screen's address; it becomes <html data-look="b">, and shared.css can change colors for it. */
(function(){
var look=new URLSearchParams(location.search).get("look");if(look)document.documentElement.dataset.look=look;
/* inside the canvas: pass pinch / Ctrl + scroll up, so it zooms the canvas, not the screen */
if(parent!==window)addEventListener("wheel",function(e){if(e.ctrlKey){e.preventDefault();parent.postMessage({zoomDelta:e.deltaY},"*")}},{passive:false});
var SYS='<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg>'
+'<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor"/></svg>';
document.addEventListener("DOMContentLoaded",function(){
 /* <div class="statusbar"></div> is filled here */
 document.querySelectorAll(".statusbar").forEach(function(el){if(!el.children.length)el.innerHTML='<span>9:41</span><span class="sys">'+SYS+'</span>'});
});
})();
