/* ===== Click a value to copy it. One helper for the storybook and the screen sheet (added to the template from the Artly test, 2026-12-07). =====
   Wherever a token or a value is shown, a click on it copies it: the Inspect panel, "Tokens on this part", the token tables, the Foundations pages, and the inspector of the screen sheet.
   - Only values copy: token names, numbers with a unit, hex colors. Labels ("Fill", "Part", a count) stay plain text (cpVal).
   - A token name copies as a whole. A second line with more than one thing ("plt.rose.strong.1 → rose.500", "15 px · weight 400") copies piece by piece.
   - Before the click: a copy cursor, a quiet highlight and a small copy icon after the value (the tool's chrome, not a hover state of a part). After it: a small "Copied" right there, for a second.
   - A copy click does nothing else: it does not close a kept Inspect panel, does not switch the state of a table row, and does not follow a link.
     RULE FOR A VALUE INSIDE A LINK OR A ROW THAT CAN BE CLICKED: a click on the value copies it; a click on the rest of the row does what the row does.
   - To make something else copyable: give it data-copy (its text is copied), or data-copy="the text to copy".
   How it works: the places are listed in CPSEL. A place is made ready when the pointer comes over it: its words get data-copy, piece by piece. Nothing is changed in the files that draw the tables. */
const CPSEL=[
 "#inspanel .ins-r code","#inspanel .ins-r small","#inspanel .ins-r b","#inspanel h5 small",   /* the Inspect panel: token, what it points to, px, the size in the head */
 "#legend .lg b","#legend .lg em:not(.pn)",                                                              /* "Tokens on this part": the token, and the px of a spacing (not the pin number) */
 "#main .at small","#main table.tt td:not(.w)","#main code",                                    /* token tables and Foundations pages: tokens, what they point to, values */
 "#insp .ins-row>div","#insp .ins-row>div>small","#insp .ins-type small","#insp code"           /* the inspector of the screen sheet (its token names are data-copy buttons) */
].join(",");
/* never copyable: the labels of a table ("Spacing", "Size"), the layer tags of the Inspect panel, and anything inside a drawn part (the stage, "More examples", the previews of "Kept at UI level") */
const CPNOT=".tt.other td:first-child,.st-ui *,#props *,[data-c],[data-c] *,.keptpic *,.ly";
/* the pieces of a line: split at the arrow and at the middle dot */
const cpPieces=s=>s.split(/(\s*→\s*|\s+·\s+)/);
/* only a value copies, never a label ("Fill", "Part", a count): a token name, a number with its unit, a hex, or a few of them in a row ("brand.600 #4f46e5", "16 px").
   "surface.scrim at 50%" copies the token name only. */
const CPW=/^([a-z][\w-]*(\.[\w-]+)+|-?\d+(\.\d+)?(px|%|°)?|px|#[0-9a-f]{3,8})$/i;
const cpVal=p=>{const m=/^(\S+) at \d+%$/.exec(p);if(m&&CPW.test(m[1]))return m[1];const w=p.split(/\s+/);return w.every(x=>CPW.test(x)||typeof RAW=="object"&&!!RAW[x])&&!/^-?\d+$/.test(p)?p:null};
function cpReady(el){if(!el||el.dataset.cpz||el.matches(CPNOT))return;el.dataset.cpz="1";
 if(el.matches("code")){if(el.textContent.trim())el.dataset.copy="";return}
 const kids=[...el.children];
 /* one value and nothing else: the whole thing copies */
 if(!kids.length&&cpPieces(el.textContent).length==1&&!/^\s*(Light|Dark|Value):/.test(el.textContent)){const v=cpVal(el.textContent.trim());if(v!=null)el.dataset.copy=v==el.textContent.trim()?"":v;return}
 /* a small box inside with only words in it (a font name drawn in its font) is a value of its own. A box that is a place itself (CPSEL) gets ready when the pointer comes over it. */
 kids.forEach(k=>{if(!k.children.length&&k.textContent.trim()&&!k.matches("i,button,a,code,.ly,[data-copy]")&&!k.matches(CPSEL))cpReady(k)});
 /* the words of the place itself, piece by piece */
 [...el.childNodes].forEach(n=>{if(n.nodeType!=3||!n.textContent.trim())return;const f=document.createDocumentFragment();
  cpPieces(n.textContent).forEach((p,i)=>{const lb=/^(\s*(?:Light|Dark|Value):\s*)(.*)$/s.exec(p);if(lb&&!(i%2)){f.append(lb[1]);p=lb[2]}if(i%2||!p.trim()){f.append(p);return}const lead=/^\s*/.exec(p)[0],tail=/\s*$/.exec(p)[0],v=cpVal(p.trim());if(v==null){f.append(p);return}const sp=document.createElement("span");sp.dataset.copy=v==p.trim()?"":v;sp.textContent=p.trim();f.append(lead,sp,tail)});n.replaceWith(f)})}
/* the clipboard: the async API where the page may use it (https, localhost), else the old way, which also works from a file:// page and inside a frame */
function copyText(s){const old=()=>{const a=document.createElement("textarea");a.value=s;a.setAttribute("readonly","");a.style.cssText="position:fixed;left:-999px;top:0;opacity:0";document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok};
 if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(s).then(()=>true,()=>old());return Promise.resolve(old())}
/* "Copied", right where the value is, for a second */
function cpSay(el,ok){document.querySelectorAll(".cp-tip").forEach(x=>x.remove());const r=el.getBoundingClientRect(),t=document.createElement("div");t.className="cp-tip";t.setAttribute("role","status");t.textContent=ok?"Copied":"Not copied";
 t.style.left=Math.max(34,Math.min(innerWidth-34,r.left+r.width/2))+"px";t.style.top=Math.max(22,r.top)+"px";document.body.append(t);setTimeout(()=>t.remove(),1000)}
if(typeof window!="undefined"&&document.addEventListener){
 document.head.insertAdjacentHTML("beforeend",`<style id="cpcss">[data-copy]{cursor:copy;border-radius:4px}[data-copy]:hover{background:rgba(147,197,253,.2);box-shadow:0 0 0 2px rgba(147,197,253,.2)}[data-copy]:hover::after{content:"";display:inline-block;width:11px;height:11px;margin-left:4px;vertical-align:-1px;background:currentColor;opacity:.7;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 6V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3v3c0 .55-.45 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3Zm2 0h7a1 1 0 0 1 1 1v9h2V4H9v2Z'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 6V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3v3c0 .55-.45 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3Zm2 0h7a1 1 0 0 1 1 1v9h2V4H9v2Z'/%3E%3C/svg%3E") center/contain no-repeat}
.cp-tip{position:fixed;z-index:999;transform:translate(-50%,calc(-100% - 6px));padding:2px 8px;border-radius:6px;background:#f4f4f5;color:#0e0e10;font:600 11px/16px system-ui,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 2px 8px rgba(0,0,0,.35)}</style>`);
 document.addEventListener("mouseover",e=>{const t=e.target.closest&&e.target.closest(CPSEL);if(t)cpReady(t)},true);
 /* capture: the copy comes first, and the click goes no further (no row state, no link, no letting go of a kept panel) */
 document.addEventListener("click",e=>{if(!e.target.closest)return;let v=e.target.closest("[data-copy]");
  if(!v){const z=e.target.closest(CPSEL);if(!z)return;cpReady(z);const h=document.elementFromPoint(e.clientX,e.clientY);v=h&&h.closest("[data-copy]");if(!v)return}
  e.preventDefault();e.stopPropagation();const s=(v.dataset.copy||v.textContent).trim();copyText(s).then(ok=>{window.COPIED=ok?s:null;cpSay(v,ok)})},true)}
