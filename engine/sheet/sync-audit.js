/* SYNC AUDIT (run by hand, 2026-12-09): paste into the browser console on screen-sheet.html (or: cmux browser <tab> eval "$(cat engine/sheet/sync-audit.js)").
   Inside every part on every screen, each color must be a token of that part (or of a part nested in it). A hand copy uses role tokens and shows up here.
   A proposed change (data-changed) or a draft part (data-draft) is skipped until the designer says yes. Lines left over are screen content inside plain containers (Card, sheet text): check them, then mark kept pieces with data-ui="Name". */
(()=>{const pre={};Object.entries(COMPINFO).forEach(([k,v])=>pre[v[0]]=k);const bad={};
document.querySelectorAll(".frame [data-c]").forEach(root=>{if(root.dataset.changed)return;const name=root.dataset.c.split(":")[0].trim(),p=pre[name];if(!p)return;
 const ok=[p,...[...root.querySelectorAll("[data-c]")].map(n=>pre[n.dataset.c.split(":")[0].trim()]).filter(Boolean)];
 [root,...root.querySelectorAll("[data-t]")].forEach(e=>{if(e!==root&&e.closest("[data-c]")!==root)return;if(e.closest("[data-ui],[data-draft]"))return;const toks=((e.dataset.t||"").match(/[a-zA-Z]+\.[a-zA-Z0-9.]+/g)||[]).filter(t=>!/^(plt|unit|type|radius)\./.test(t));
  toks.forEach(t=>{if(!ok.some(q=>t.startsWith(q+"."))){const key=name+" uses "+t;(bad[key]=bad[key]||new Set()).add(e.closest(".frame").id.slice(2)+(e.innerText?"["+e.innerText.replace(/\s+/g," ").slice(0,18)+"]":""))}})})});
return Object.keys(bad).length+" issues\n"+Object.entries(bad).map(([k,v])=>k+" @"+[...v].slice(0,3).join(",")).join("\n")})()
