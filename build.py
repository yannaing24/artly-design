#!/usr/bin/env python3
"""Builds dist/storybook.html, dist/screen-sheet.html, dist/tokens.json and dist/pages.json from the small files.
Run it after every change:  python3 build.py
The page lists are made from the files in components/, pages/ and changes/, so nobody edits a shared list by hand."""
import glob,json,os,subprocess,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
rd=lambda p:open(p,encoding="utf-8").read()
g=lambda d:sorted(glob.glob(d+"/*.js"))
PROJECT=json.load(open("project.json",encoding="utf-8"));NAME=PROJECT["name"]
# the whole project.json goes into both pages as window.PROJECT, before every other script (setupDone, themes ...)
PROJ_JS="<script>window.PROJECT="+json.dumps(PROJECT,ensure_ascii=False).replace("</","<\\/")+";</script>\n"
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
console.log(JSON.stringify({uses:U,uidraw:UID,navs:NAVS,bad:[...BAD],dup,screens:ids.length,nowhere:chNowhere(ids)}));""","data"))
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
    return ('<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+PROJ_JS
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
# 4. warnings: they do not stop the build
import re
def git(*a):
    r=subprocess.run(["git",*a],capture_output=True,text=True)
    return r.stdout.split("\n") if r.returncode==0 else None
warn=[]
# a change note whose Show link points nowhere (chNowhere in engine/release-end.js)
warn+=info["nowhere"]
# a component file changed (vs git HEAD, or new) but no changed change note mentions its page
ch=git("diff","--name-only","HEAD","--","components","changes","release/versions.js")
if ch is not None:
    ch=set(filter(None,ch+(git("ls-files","--others","--exclude-standard","--","components","changes")or[])))
    notes="".join(rd(f) for f in ch if os.path.exists(f) and(f.startswith("changes/")or f=="release/versions.js"))
    # text only (the Usage lines, the old notes, the description or comments) is not a change to the part: no note needed
    def look(src):
        src=re.sub(r'/\*.*?\*/',"",src,flags=re.S);src=re.sub(r'\s*usage:\[.*?\],',"",src,flags=re.S);src=re.sub(r'\s*notes:\{.*?"\},',"",src,flags=re.S)
        return re.sub(r'(KIT\.push\(\["[^"]+",)"[^"]*"',r'\1""',src)
    for f in sorted(x for x in ch if x.startswith("components/") and x.endswith(".js") and os.path.exists(x)):
        old=git("show","HEAD:"+f)
        if old is not None and look("\n".join(old))==look(rd(f)):continue
        ids=re.findall(r'COMPS\.push\(\s*"([^"]+)"',rd(f))
        if ids and not any(re.search(r'["\']'+re.escape(i)+r'["\']',notes) for i in ids):
            warn.append(f"{f} changed, but no change note in changes/ mentions it ({', '.join(ids)}). Add one so it shows as New or Changed.")
# a page in pages/ with no feature file in docs/features/ (loose match on the page id, title or file name)
if os.path.isdir("docs/features"):
    norm=lambda x:re.sub(r"[^a-z]","",x.lower())
    feats=[norm(re.sub(r"^\d+[-_]","",os.path.splitext(os.path.basename(f))[0])) for f in glob.glob("docs/features/*.md") if os.path.basename(f).upper()!="README.MD"]
    for f in g("pages"):
        src=rd(f)
        ids=re.findall(r'SHEET\.push\(\{\s*id:\s*"([^"]+)"',src)
        if not ids:continue
        if "review:true" in src:continue  # the review page is not a feature
        if len(re.findall(r'\b(?:comps|parts)\s*:\s*\{',src))>=len(ids):continue  # only boxes of cards (real parts, "New components"): they belong to the feature beside them
        keys={norm(x) for x in re.findall(r'SHEET\.push\(\{\s*id:\s*"([^"]+)"',src)+re.findall(r'SHEET\.push\(\{[^\n]*?title:\s*"([^"]+)"',src)+[re.sub(r"^\d+[-_]","",os.path.basename(f)[:-3])]}-{""}
        if not any(k and ft and(k in ft or ft in k) for k in keys for ft in feats):
            warn.append(f"{f} has no feature file in docs/features/ (looked for: {', '.join(sorted(keys))}). Make one from docs/templates/FEATURE.md.")
# SYNC (designer, 2026-12-09): a page never draws its own copy of a part and labels it with the part's name; it calls the part's helper from components/
_kit=set(re.findall(r'KIT\.push\(\["([^"]+)"',"".join(rd(f) for f in g("components"))))-{"Card"}
_hand=[]
for f in g("pages"):
    for m in re.finditer(r'(?:named\(|data-c=\\?")"?([^"\\]+)"',rd(f)):
        if 'data-changed' in rd(f)[m.end():m.end()+200].split('>')[0]:continue  # a proposed change waiting for the designer's yes (its card is in the New components box)
        if m.group(1) in _kit:_hand.append(f);warn.append(f'{f} draws its own "{m.group(1)}" (line {rd(f)[:m.start()].count(chr(10))+1}). Use the part\'s helper from components/ so it stays in sync with the storybook.')
print(f"Sync: {len(_hand)} hand-drawn part copies on screens" + ("" if _hand else " (all screen parts come from components/)"))
for w in warn:print("WARNING: "+w)
print(f"built dist/: storybook.html ({counts}), screen-sheet.html ({info['screens']} screens), {r.stdout.strip()}")
