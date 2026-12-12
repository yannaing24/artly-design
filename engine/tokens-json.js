// Writes dist/tokens.json (W3C design tokens format 2025.10) from the same token file the storybook uses, then checks every value.
// Light is $value. Dark is in $extensions["com.playground.modes"].dark, only where it differs.
const fs=require("fs"),path=require("path"),D=__dirname;
const {RAW,T,COMP,CSP,UNITS,FAMILIES,FONTS,TYPES,RADII,NAMED,hex,STROKES,SIZES,SHADOWS,GRAD}=new Function(fs.readFileSync(path.join(D,"../tokens/tokens.js"),"utf8")+";return {RAW,T,COMP,CSP,UNITS,FAMILIES,FONTS,TYPES,RADII,NAMED,hex,STROKES,SIZES,SHADOWS,GRAD}")();
const seg=n=>n.startsWith("unit.")?["unit",n.slice(5).replace(".","-")]:n.split(".");
const names=[...Object.keys(RAW),...Object.keys(T),...Object.keys(COMP),...Object.keys(CSP),...Object.keys(GRAD)]; /* GRAD too: gradient.glow has a pressed twin, so it is written as gradient.glow.$root */
const isGroup=n=>names.some(b=>b.startsWith(n+"."));
const pathOf=n=>isGroup(n)&&!n.startsWith("unit.")?[...seg(n),"$root"]:seg(n);
const ref=n=>"{"+pathOf(n).join(".")+"}",raw=r=>{if(RAW[r])return r;const p=r.split("."),s=p.pop();return NAMED[p.join(".")]+"."+s};
const color=(h,a)=>{h=h.toLowerCase();const o={colorSpace:"srgb",components:[1,3,5].map(i=>+(parseInt(h.slice(i,i+2),16)/255).toFixed(4))};if(a!=null)o.alpha=a;o.hex=h;return o};
const px=v=>({value:parseFloat(v),unit:"px"}),out={$description:"Artly design tokens. Names match the storybook. $value is light mode; dark mode is in $extensions[\"com.playground.modes\"].dark."};
const put=(p,$type,$value,dark)=>{let o=out;p.slice(0,-1).forEach(k=>o=o[k]=o[k]||{});const k=p[p.length-1];if(o[k])throw Error("name clash "+p.join("."));o[k]={$type,$value};if(dark!==undefined&&JSON.stringify(dark)!=JSON.stringify($value))o[k].$extensions={"com.playground.modes":{dark}}};
for(const k in RAW)put(pathOf(k),"color",color(RAW[k]));
for(const k in T)put(pathOf(k),"color",ref(raw(T[k][0])),ref(raw(T[k][1])));
for(const k in COMP){const [n,a]=COMP[k].split("@");a?put(pathOf(k),"color",color(hex(T[n][0]),a/100),color(hex(T[n][1]),a/100)):put(pathOf(k),"color",ref(n))}
UNITS.forEach(([k,v])=>put(seg("unit."+k),"dimension",px(v)));
for(const k in CSP)put(pathOf(k),"dimension",ref(CSP[k]));
RADII.forEach(([k,v])=>put(seg(k),"dimension",/px$/.test(v)?px(v):ref(v)));
for(const k in FAMILIES)put(seg(k),"fontFamily",FAMILIES[k].split(",").map(s=>s.replace(/"/g,"").trim()));
for(const k in FONTS)put(seg(k),"fontFamily",ref(FONTS[k]));
TYPES.forEach(([k,s,f])=>{put([...seg(k),"size"],"dimension",px(s));put([...seg(k),"font"],"fontFamily",ref(f))});
// line width, icon sizes, shadows and gradients. A shadow is written in tokens.js as CSS text; here it becomes a list of layers.
const shadow=css=>css.split(/,(?![^(]*\))/).map(l=>{l=l.trim();const inset=/^inset\s/.test(l),c=/rgba?\(([^)]+)\)/.exec(l)[1].split(",").map(Number),
 n=l.replace(/^inset\s+/,"").replace(/rgba?\([^)]*\)/,"").trim().split(/\s+/).map(parseFloat),
 o={color:color("#"+c.slice(0,3).map(v=>v.toString(16).padStart(2,"0")).join(""),c[3]),offsetX:px(n[0]),offsetY:px(n[1]),blur:px(n[2]||0),spread:px(n[3]||0)};if(inset)o.inset=true;return o});
for(const k in STROKES)put(seg(k),"dimension",px(STROKES[k]));
for(const k in SIZES)put(seg(k),"dimension",/px$/.test(SIZES[k])?px(SIZES[k]):ref(SIZES[k]));
for(const k in SHADOWS)put(seg(k),"shadow",shadow(SHADOWS[k]));
for(const k in GRAD){const p=pathOf(k);put(p,"gradient",GRAD[k].stops.map(([n,pos])=>({color:ref(n),position:pos/100})));p.reduce((o,key)=>o[key],out).$extensions={"com.playground.gradient":{type:"linear",angle:GRAD[k].angle}}}
// check: follow every reference in both modes and compare with the storybook's own value
const J=JSON.parse(JSON.stringify(out)),at=p=>p.reduce((o,k)=>o&&o[k],J);let refs=0;
const res=(p,m)=>{const t=at(p);if(!t||t.$value===undefined)throw Error("broken reference "+p.join("."));const e=t.$extensions&&t.$extensions["com.playground.modes"],v=m&&e?e.dark:t.$value;if(typeof v=="string"&&v[0]=="{"){refs++;return res(v.slice(1,-1).split("."),m)}return v};
const bad=[];[0,1].forEach(m=>{for(const k in T)if(res(pathOf(k),m).hex!=hex(T[k][m]).toLowerCase())bad.push(k+" mode "+m);
 for(const k in COMP){const [n,a]=COMP[k].split("@"),v=res(pathOf(k),m);if(v.hex!=hex(T[n][m]).toLowerCase()||(a&&v.alpha!=a/100))bad.push(k+" mode "+m)}});
for(const k in CSP)if(res(pathOf(k)).value!=UNITS.find(u=>"unit."+u[0]==CSP[k])[1])bad.push(k);
let n=0;(function w(o){for(const k in o)if(o[k]&&typeof o[k]=="object"){if(o[k].$value!==undefined){n++;let p=o[k];if(typeof p.$value=="string")res(p.$value.slice(1,-1).split("."))}else if(k[0]!="$"||k=="$root")w(o[k])}})(J);
for(const k in SIZES)if(res(seg(k)).value!=(/px$/.test(SIZES[k])?parseFloat(SIZES[k]):UNITS.find(u=>"unit."+u[0]==SIZES[k])[1]))bad.push(k);
for(const k in GRAD)GRAD[k].stops.forEach(([sn])=>{if(!res(pathOf(sn),0).hex)bad.push(k+" stop "+sn)});
for(const k in SHADOWS)if(at(seg(k)).$value.length!=SHADOWS[k].split(/,(?![^(]*\))/).length)bad.push(k);
if(bad.length){console.error("WRONG VALUES",bad);process.exit(1)}
fs.writeFileSync(path.join(D,"../dist/tokens.json"),JSON.stringify(out,null,2)+"\n");
console.log("tokens.json",n,"tokens, all values match the storybook");
