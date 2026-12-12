/* ===== Storybook core, from the Parla storybook, fitted to this design system: a text style holds only a size, and a corner is a cut (clip-path) whose size is the radius token. Tokens become CSS variables; numTok(el) lists the number tokens of one element. ===== */
const $=id=>document.getElementById(id),mode=()=>document.documentElement.dataset.mode=="dark"?1:0;
const cssn=n=>n.replace(/\./g,"-"),dotn=n=>n.replace(/-/g,"."),esc=x=>String(x).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const UPX=Object.fromEntries(UNITS.map(([k,v])=>["unit."+k,v+"px"]));
const pxOf=ref=>UPX[ref]||(ref=="999px"?"fully round":ref);
const TYMAP=Object.fromEntries(TYPES.map(r=>[r[0],r])),RADMAP=Object.fromEntries(RADII.map(r=>[r[0],r[1]]));
const famName=f=>FAMILIES[FONTS[f]].split(",")[0].replace(/"/g,"");
for(const n in T)T[n].forEach(r=>{if(!hex(r))BAD.add(n+" -> "+r)});
for(const n in COMP)if(!T[COMP[n].split("@")[0]])BAD.add(n+" -> "+COMP[n]);
for(const n in GRAD)GRAD[n].stops.forEach(x=>{if(!T[x[0]]&&!COMP[x[0]])BAD.add(n+" -> "+x[0])});

/* ---- tokens become CSS variables. Colors per theme, numbers once. ---- */
const themeCss=i=>Object.keys(T).map(n=>`${vn(n)}:${hex(T[n][i])}`).join(";");
const compCss=Object.entries(COMP).map(([k,v])=>{const [b,o]=v.split("@");return o?`${vn(k)}:color-mix(in srgb,var(${vn(b)}) ${o}%,transparent)`:`${vn(k)}:var(${vn(b)})`}).concat(Object.entries(GRAD).map(([k,g])=>`${vn(k)}:linear-gradient(${g.angle}deg,${g.stops.map(x=>`var(${vn(x[0])}) ${x[1]}%`).join(",")})`)).join(";");
const numCss=()=>{const L=[];
 UNITS.forEach(([k,v])=>L.push(`--unit-${k.replace(".","-")}:${v}px`));
 for(const k in FAMILIES)L.push(`${vn(k)}:${FAMILIES[k]}`);
 for(const k in FONTS)L.push(`${vn(k)}:var(${vn(FONTS[k])})`);
 RADII.forEach(r=>L.push(`${vn(r[0])}:${UPX[r[1]]?`var(${vn(r[1])})`:r[1]}`));
 TYPES.forEach(r=>L.push(`${vn(r[0])}:${r[1]}px`));
 for(const k in STROKES)L.push(`${vn(k)}:${STROKES[k]}`);
 for(const k in SIZES)L.push(`${vn(k)}:${UPX[SIZES[k]]?`var(${vn(SIZES[k])})`:SIZES[k]}`);   /* a size off the unit list is written in px (avatar.xl.size) */
 for(const k in SHADOWS)L.push(`${vn(k)}:${SHADOWS[k]}`);
 for(const k in CSP)L.push(`${vn(k)}:var(${vn(CSP[k])})`);
 return `:root{${L.join(";")}}`};
document.head.insertAdjacentHTML("beforeend",`<style id="tokcss">.light{${themeCss(0)};${compCss}}.dark{${themeCss(1)};${compCss}}${numCss()}</style>`);

/* ---- project.json, as build.py writes it into the page: window.PROJECT (globalThis.PROJECT, so it also works in node).
   themes: ["light","dark"] (the default) or one of them. With one theme the storybook hides the Light / Dark switch and shows one value column.
   setupDone: true once the set-up questions are answered; before that the storybook says the tokens are placeholders. ---- */
const PROJ_READ=typeof globalThis.PROJECT=="object"&&!!globalThis.PROJECT,PROJ=PROJ_READ?globalThis.PROJECT:{};
const THEMES=(()=>{const t=Array.isArray(PROJ.themes)?PROJ.themes.filter(x=>x=="light"||x=="dark"):[];return t.length?[...new Set(t)]:["light","dark"]})();
const ONE_THEME=THEMES.length==1,THI=THEMES.map(x=>x=="dark"?1:0),thName=i=>i?"Dark":"Light",thCol=i=>ONE_THEME?"Value":thName(i);

/* ---- the chosen font: every family of FAMILIES whose first name is not a system font is loaded from Google Fonts.
   Offline, or for a font Google does not have, the page falls back to the system fonts written after it in the token. ---- */
{const SYS=/^(system-ui|-apple-system|BlinkMacSystemFont|ui-[\w-]+|sans-serif|serif|monospace|cursive|fantasy|SF Pro.*|SF Mono|New York|Segoe UI|Helvetica( Neue)?|Arial|Georgia|Times( New Roman)?|Menlo|Monaco|Consolas|Courier( New)?)$/i;
 const fams=[...new Set(Object.values(FAMILIES).map(v=>v.split(",")[0].replace(/["']/g,"").trim()).filter(f=>f&&!SYS.test(f)))];
 if(fams.length&&typeof document!="undefined")document.head.insertAdjacentHTML("beforeend",`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" id="tokfonts" href="https://fonts.googleapis.com/css2?${fams.map(f=>"family="+encodeURIComponent(f).replace(/%20/g,"+")+":wght@400;500;600;700").join("&")}&display=swap">`)}

const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* a component token may hold an opacity: "plt.zinc.strong.1@22" */
const semOf=n=>T[n]?n:COMP[n]&&COMP[n].split("@")[0],opOf=n=>COMP[n]&&COMP[n].includes("@")?+COMP[n].split("@")[1]:0,compTxt=n=>COMP[n].replace(/@(\d+)$/," at $1%"),hx=(n,i)=>hex(T[semOf(n)][i]);
const gradHex=(n,i)=>`linear-gradient(${GRAD[n].angle}deg,${GRAD[n].stops.map(x=>hx(x[0],i)+" "+x[1]+"%").join(",")})`,gradTxt=n=>GRAD[n].stops.map(x=>x[0]).join(" → ");
const rr=(f,b,i)=>ratio(hx(f,i),hx(b,i)),cp=r=>`<span class="cp ${r>=4.5?"":"low"}">${r.toFixed(1)}</span>`;
const NPRE=[...new Set(["unit","type","radius","stroke","size","shadow",...Object.keys(CSP).map(k=>k.split(".")[0]),...Object.keys(SIZES).map(k=>k.split(".")[0])])];
const NUM=new RegExp("var\\(--((?:"+NPRE.join("|")+")-[\\w-]+)\\)","g");
const isNum=d=>TYMAP[d]||CSP[d]||RADMAP[d]||SIZES[d]||STROKES[d]||SHADOWS[d]||UPX[d];
const NUMPROP=/^(padding|margin|gap$|row-gap|column-gap|font$|font-size$|clip-path$|border-radius|border(-(top|bottom|left|right))?(-width)?$|(min-|max-)?(width|height)$|box-shadow|outline|left$|right$|top$|bottom$|inset)/;
const SIDE=p=>{const m=/-(top|bottom|left|right)$/.exec(p);return m?" "+m[1]:""};
const LBL=(p,n)=>/^padding/.test(p)?"Padding"+SIDE(p):/^margin/.test(p)?"Margin"+SIDE(p):/gap$/.test(p)?"Gap":/^font/.test(p)?"Text style":p=="border-radius"||p=="clip-path"?"Corner":/^border/.test(p)?"Line width":p=="box-shadow"||p=="outline"?(/^stroke/.test(n)?"Line width":"Shadow"):/(width|height)$/.test(p)?"Size":"Position";
let RULES=null;
const rules=()=>{if(RULES)return RULES;RULES=[];for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs){NUM.lastIndex=0;if(r.selectorText&&NUM.test(r.cssText))RULES.push(r);NUM.lastIndex=0}}return RULES};
const decls=txt=>{const out=[];for(const part of txt.split(";")){const k=part.indexOf(":");if(k<0)continue;const p=part.slice(0,k).trim(),v=part.slice(k+1);if(!NUMPROP.test(p))continue;let m;NUM.lastIndex=0;while((m=NUM.exec(v)))if(isNum(dotn(m[1])))out.push([p,m[1]])}return out};
const typeOf=el=>{for(let a=el;a&&a.nodeType==1;a=a.parentElement){const d=decls(a.getAttribute("style")||"").find(x=>x[1].startsWith("type-"));if(d)return d;let last=null;for(const r of rules()){let ok=false;try{ok=a.matches(r.selectorText)}catch(e){}if(ok){const f=decls(r.style.cssText).find(x=>x[1].startsWith("type-"));if(f)last=f}}if(last)return last;if(a.matches(".st-ui,.gal"))break}return null};
const numVal=d=>TYMAP[d]?TYMAP[d][1]+" px":CSP[d]?CSP[d]+" → "+pxOf(CSP[d]):RADMAP[d]?RADMAP[d]+" → "+pxOf(RADMAP[d]):SIZES[d]?SIZES[d]+" → "+pxOf(SIZES[d]):STROKES[d]||SHADOWS[d]||pxOf(d);
/* the font of a text is read from the real element: its first family, matched to a font token */
const fontTok=el=>{const fam=getComputedStyle(el).fontFamily.split(",")[0].replace(/"/g,"").trim();return Object.keys(FONTS).find(f=>famName(f)==fam)||null};
const numTok=el=>{if(el.namespaceURI!="http://www.w3.org/1999/xhtml")return [];const inl=decls(el.getAttribute("style")||""),by=new Map();
 /* the cascade: a later rule, then the inline style, replaces an earlier value of the same property */
 for(const r of rules()){let ok=false;try{ok=el.matches(r.selectorText)}catch(e){}if(ok){const dr=decls(r.style.cssText);new Set(dr.map(d=>d[0])).forEach(p=>by.set(p,dr.filter(d=>d[0]==p)))}}
 new Set(inl.map(d=>d[0])).forEach(p=>by.set(p,inl.filter(d=>d[0]==p)));let ds=[...by.values()].flat();
 const own=[...el.childNodes].some(n=>n.nodeType==3&&n.textContent.trim());if(own&&!ds.some(d=>d[1].startsWith("type-"))){const f=typeOf(el.parentElement);if(f)ds=ds.concat([f])}
 const seen=new Set(),out=[];
 for(const [p,n] of ds){const d=dotn(n),l=LBL(p,n),k=l+n;if(seen.has(k))continue;seen.add(k);out.push([l,d,numVal(d)]);
  if(TYMAP[d]){const f=fontTok(el)||TYMAP[d][2];if(!seen.has("Font"+f)){seen.add("Font"+f);out.push(["Font",f,FONTS[f]+" → "+famName(f)])}}}
 return out};
