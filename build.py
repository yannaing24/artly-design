#!/usr/bin/env python3
"""Builds dist/storybook.html, dist/screen-sheet.html, dist/tokens.json and dist/pages.json from the small files.
Run it after every change:  python3 build.py
The page lists are made from the files in components/, pages/ and changes/, so nobody edits a shared list by hand."""
import glob,json,os,subprocess,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(p,encoding="utf-8").read()
g=lambda d:sorted(glob.glob(d+"/*.js"))
NAME=json.load(open("project.json"))["name"]
COMMON=["tokens/tokens.js","tokens/icons.js","engine/release-start.js",*g("changes"),"release/versions.js","engine/release-end.js","engine/core.js","engine/copy.js","engine/story/pages-start.js",*g("components"),"engine/story/nav.js"]
SHEET=COMMON+[*g("pages"),"engine/sheet/collect.js"]
os.makedirs("dist",exist_ok=True)
def node(code,name):
    p=f"dist/.{name}.js";open(p,"w",encoding="utf-8").write(code);r=subprocess.run(["node",p],capture_output=True,text=True);os.remove(p)
    if r.returncode:sys.exit(f"ERROR in {name}:\n"+r.stderr[-1500:])
    return r.stdout
def check(js,name):
    p=f"dist/.{name}.js";open(p,"w",encoding="utf-8").write(js);r=subprocess.run(["node","--check",p],capture_output=True,text=True);os.remove(p)
    if r.returncode:sys.exit(f"JS SYNTAX ERROR in {name}:\n"+r.stderr[-1500:])
# 1. read the data once: which part each screen uses, the menu, unknown tokens, screen IDs
info=json.loads(node("globalThis.document={head:{insertAdjacentHTML(){}}};\n"+"\n".join(rd(f) for f in SHEET)+"""
const U={};FRAMES.filter(f=>!BRAIN.has(f.id)).forEach(f=>new Set([...S[f.s][2].matchAll(/data-c="([^"]+)"/g)].map(m=>m[1])).forEach(n=>(U[n]=U[n]||[]).push(f.id)));
const ids=FRAMES.map(f=>f.id),dup=ids.filter((x,i)=>ids.indexOf(x)!=i);
/* the drawings of the "Kept at UI level" page: a UILEVEL entry with draw calls the screen's own function (in pages/, which the storybook does not load). A photo is kept as its IMG key. */
const IK=Object.fromEntries(Object.entries(IMG).map(([k,v])=>[v,k])),UID={};UILEVEL.filter(u=>u.draw).forEach(u=>UID[u.name]=u.draw().replace(/src="([^"]+)"/g,(m,s)=>IK[s]?'data-img="'+IK[s]+'"':m));
console.log(JSON.stringify({uses:U,uidraw:UID,navs:NAVS,bad:[...BAD],dup,screens:ids.length}));""","data"))
sheet_bad=[b[7:] for b in info["bad"] if b.startswith("sheet: ")]
if sheet_bad:sys.exit("SHEET MAP (pages/): "+"; ".join(sheet_bad))
if info["bad"]:sys.exit("UNKNOWN TOKENS: "+", ".join(info["bad"]))
if info["dup"]:sys.exit("THE SAME SCREEN ID TWICE: "+", ".join(info["dup"]))
n=lambda grp:len(next(x[1] for x in info["navs"] if x[0]==grp))
counts=f'{n("Foundations")} foundations · {n("Atoms")} atoms · {n("Molecules")} molecules · {n("Organisms")} organisms'
json.dump([{"group":grp,"name":nm,"id":i} for grp,items in info["navs"] for nm,i in items],open("dist/pages.json","w"),indent=1)
uses="const USES="+json.dumps(info["uses"])+";"
uidraw="const UIDRAW="+json.dumps(info["uidraw"])+";"   # first in the storybook script: the page can be drawn before USES is set
# 2. the two pages
def page(parts):
    s="".join(parts);i=s.index("<style")
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
     +s[:i]+'<style>body{margin:0}[hidden]{display:none!important}</style>\n</head>\n<body>\n'+s[i:].rstrip()+'\n</body>\n</html>\n')
E="engine/story/";sj=uidraw+"\n"+"\n".join(rd(f) for f in COMMON+[E+"docs.js",E+"structure.js",E+"modes.js",E+"story.js"])+"\n"+uses+"\n"+rd(E+"release.js")
check(sj,"storybook")
open("dist/storybook.html","w",encoding="utf-8").write(page([rd(E+"head.html").replace("{{NAME}}",NAME),'<style id="chrome">',*(rd(f) for f in(E+"chrome.css",E+"chrome-extra.css",E+"modes.css","engine/release.css")),'</style>\n<style id="appcss">',rd("engine/app.css"),"</style>\n",rd(E+"shell.html").replace("{{COUNTS}}",counts).replace("{{NAME}}",NAME),"<script>",sj,"</script>"]))
E="engine/sheet/";hj="\n".join(rd(f) for f in SHEET+[E+"sheet.js",E+"inspect.js"])
check(hj,"screen-sheet")
open("dist/screen-sheet.html","w",encoding="utf-8").write(page([rd(E+"head.html").replace("{{NAME}}",NAME),"<style>",*(rd(f) for f in(E+"sheet.css",E+"inspect.css","engine/release.css","engine/app.css")),"</style>\n",rd(E+"shell.html").replace("{{NAME}}",NAME),"<script>",hj,"</script>"]))
# 3. tokens for developers
r=subprocess.run(["node","engine/tokens-json.js"],capture_output=True,text=True)
if r.returncode:sys.exit("TOKENS ERROR:\n"+r.stderr[-800:])
for l in open("dist/screen-sheet.html",encoding="utf-8"):pass
print(f"built dist/: storybook.html ({counts}), screen-sheet.html ({info['screens']} screens), {r.stdout.strip()}")
