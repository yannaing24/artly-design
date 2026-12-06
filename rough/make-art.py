#!/usr/bin/env python3
"""Draws the sample art and avatars for the rough screens into rough/art/.
Run: python3 rough/make-art.py   (same pictures every time)"""
import math, os, random

D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "art")
os.makedirs(D, exist_ok=True)

def save(name, w, h, body, defs=""):
    open(os.path.join(D, name), "w").write(
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" '
        f'preserveAspectRatio="xMidYMid slice"><defs>{defs}</defs>{body}</svg>')

def lg(i, stops, x2=0, y2=1):
    return (f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">'
            + "".join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops) + '</linearGradient>')

def rg(i, c, o=1):
    return (f'<radialGradient id="{i}"><stop offset="0" stop-color="{c}" stop-opacity="{o}"/>'
            f'<stop offset="1" stop-color="{c}" stop-opacity="0"/></radialGradient>')

def mix(a, b, t):
    a = [int(a[i:i+2], 16) for i in (1, 3, 5)]; b = [int(b[i:i+2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(a[i]+(b[i]-a[i])*t):02x}" for i in range(3))

def ridge(r, w, h, y, amp, sharp=False, step=16):
    ph = [(r.uniform(.7, 1.5) * (k + 1), r.uniform(0, 6.28), 1 / (k + 1)) for k in range(4)]
    def f(x):
        s = 0
        for fr, p, a in ph:
            v = math.sin(fr * x / w * 6.28 + p)
            s += a * ((1 - abs(v)) * 2 - 1 if sharp else v)
        return y + amp * s / 1.7
    return f"M0 {h} " + " ".join(f"L{x} {f(x):.0f}" for x in range(0, w + step, step)) + f" L{w} {h}Z"

def layers(seed, w, h, y0, y1, a0, a1, far, near, n=6, sharp=False):
    r = random.Random(seed); out = []
    for i in range(n):
        t = i / (n - 1)
        out.append(f'<path d="{ridge(r, w, h, y0+(y1-y0)*t, a0+(a1-a0)*t, sharp and t < .7)}" fill="{mix(far, near, t)}"/>')
    return out

def bg(w, h, g="s"): return f'<rect width="{w}" height="{h}" fill="url(#{g})"/>'
def sun(x, y, r, c="#fff3d6"): return f'<circle cx="{x}" cy="{y}" r="{r*5}" fill="url(#g)"/><circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>'
def haze(w, y, hh, c="#ffffff", o=.14): return f'<rect y="{y}" width="{w}" height="{hh}" fill="{c}" opacity="{o}" filter="url(#b)"/>'
BLUR = '<filter id="b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="26"/></filter>'

# art-01: misty mountain valley at sunrise
L = layers(11, 800, 1000, 500, 930, 95, 40, "#a9c4bd", "#0c2730", 6, True)
save("art-01.svg", 800, 1000, bg(800, 1000) + sun(500, 440, 44) + L[0] + L[1] + haze(800, 600, 90) + L[2] + L[3] + haze(800, 760, 70, o=.1) + L[4] + L[5],
     lg("s", [(0, "#1f4257"), (.42, "#f0935a"), (.6, "#ffdca8")]) + rg("g", "#ffd08a", .9) + BLUR)

# art-09: desert dunes at sunset
L = layers(5, 1600, 900, 560, 860, 46, 70, "#f3a65c", "#2a0f24", 5)
save("art-09.svg", 1600, 900, bg(1600, 900) + sun(1060, 500, 62, "#fff0c9") + "".join(L),
     lg("s", [(0, "#3a1c5c"), (.48, "#e5683c"), (.68, "#ffc76e")]) + rg("g", "#ffd591", .85))

# cover-01: wide valley with a ruined tower and a river
L = layers(23, 1200, 800, 350, 720, 80, 40, "#b5cba4", "#102c1c", 6, True)
tower = '<path d="M452 420V268h-10v-30h16v14h12v-14h16v14h12v-22h16v38h-10v152z" fill="#3d5a47"/><rect x="474" y="300" width="10" height="20" rx="5" fill="#fff1c1" opacity=".7"/>'
river = '<path d="M700 470c-70 50 60 70-30 130s90 90 10 200h230c40-90-120-120-50-190s-90-80-70-140z" fill="#fff1c1" opacity=".5"/>'
save("cover-01.svg", 1200, 800, bg(1200, 800) + sun(820, 250, 40) + L[0] + L[1] + tower + haze(1200, 430, 70) + L[2] + L[3] + river + L[4] + L[5],
     lg("s", [(0, "#3b6b68"), (.42, "#e8c56c"), (.7, "#fff3c7")]) + rg("g", "#fff0b0", .9) + BLUR)

# art-06: forest path with rays of light
r = random.Random(4); o = bg(800, 1000) + '<circle cx="400" cy="330" r="420" fill="url(#g)"/>'
for dep, (col, wmin, wmax, n) in enumerate([("#8fb07a", 14, 26, 9), ("#3f6b45", 26, 50, 7), ("#10281a", 60, 110, 5)]):
    xs = sorted(r.uniform(0, 800) for _ in range(n))
    for x in xs:
        if dep == 2 and 250 < x < 560: x = 120 if x < 400 else 690
        w = r.uniform(wmin, wmax)
        o += f'<path d="M{x-w/2:.0f} 0h{w:.0f}l{w*.25:.0f} 1000h-{w*1.5:.0f}z" fill="{col}"/>'
    if dep == 0: o += haze(800, 380, 260, "#f6e8a0", .3)
    if dep == 1:
        o += '<path d="M300 1000 392 610h24l110 390z" fill="#f4e3a1" opacity=".75"/>'
        o += '<ellipse cx="404" cy="588" rx="6" ry="7" fill="#132a1c"/><path d="M397 596h14l3 34h-20z" fill="#132a1c"/>'
        for k in range(5):
            x = 80 + k * 150
            o += f'<path d="M{x} 0h70L{x-240} 1000h-150z" fill="#fff6c9" opacity=".1"/>'
for k in range(9):
    o += f'<circle cx="{k*100+r.uniform(-30,30):.0f}" cy="{r.uniform(-20,60):.0f}" r="{r.uniform(90,150):.0f}" fill="#0c2114" opacity=".9"/>'
o += f'<path d="{ridge(r, 800, 1000, 950, 26)}" fill="#0a1c11"/>'
save("art-06.svg", 800, 1000, o, lg("s", [(0, "#f0dc86"), (.45, "#86b25e"), (1, "#16361f")]) + rg("g", "#fff7c2", .8) + BLUR)

# art-03: night city skyline with a reflection
r = random.Random(8); city = ""
for dep, (col, hmin, hmax, wn) in enumerate([("#6a2f78", 90, 230, 0), ("#35184f", 120, 330, .35), ("#130926", 80, 260, .6)]):
    x = -20
    while x < 1600:
        w = r.uniform(50, 120); h = r.uniform(hmin, hmax)
        city += f'<rect x="{x:.0f}" y="{600-h:.0f}" width="{w:.0f}" height="{h:.0f}" fill="{col}"/>'
        if wn:
            for wy in range(int(600 - h) + 14, 590, 22):
                for wx in range(int(x) + 10, int(x + w) - 12, 18):
                    if r.random() < wn * .55: city += f'<rect x="{wx}" y="{wy}" width="7" height="10" fill="#ffd98a" opacity="{r.uniform(.5,1):.2f}"/>'
        x += w + r.uniform(-6, 16)
water = '<rect y="600" width="1600" height="300" fill="url(#w)"/>' + f'<g transform="translate(0,1200) scale(1,-1)" opacity=".32">{city}</g>'
for k in range(26):
    water += f'<rect x="{r.uniform(0,1500):.0f}" y="{r.uniform(612,890):.0f}" width="{r.uniform(60,260):.0f}" height="3" fill="#ffb3c7" opacity="{r.uniform(.08,.3):.2f}"/>'
save("art-03.svg", 1600, 900, bg(1600, 900) + '<circle cx="1180" cy="190" r="300" fill="url(#g)"/><circle cx="1180" cy="190" r="46" fill="#ffe9f0"/>' + city + water,
     lg("s", [(0, "#150a33"), (.5, "#a8327a"), (.68, "#ff8f9f")]) + lg("w", [(0, "#4a1d5e"), (1, "#0e0620")]) + rg("g", "#ffc2d6", .5))

# art-07: one big ocean wave with a tiny boat
r = random.Random(3)
back = layers(31, 1000, 1000, 560, 640, 22, 30, "#8fc3d6", "#3d8fb0", 3)
front = layers(32, 1000, 1000, 760, 930, 26, 30, "#1d6a94", "#06263f", 4)
wave = '<path d="M0 640C160 620 250 430 430 330 560 262 706 296 744 404 700 356 612 356 560 422 500 502 562 622 700 662 820 694 920 652 1000 624V1000H0Z" fill="url(#w)"/>'
foam = '<path d="M400 348C540 262 706 290 744 404 716 372 676 356 630 366 642 326 556 300 400 348Z" fill="#f5fbff"/>'
for k in range(26):
    a = r.uniform(0, 6.28); d = r.uniform(10, 90)
    foam += f'<circle cx="{742+math.cos(a)*d*.8:.0f}" cy="{420+abs(math.sin(a))*d:.0f}" r="{r.uniform(3,11):.0f}" fill="#f5fbff" opacity="{r.uniform(.5,1):.2f}"/>'
for k in range(7):
    foam += f'<path d="M{120+k*52} {610-k*34}q60 -50 {130+k*8} -{96+k*8}" stroke="#d9f1fa" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>'
boat = '<g transform="translate(640 22)"><path d="M196 588h70l-14 20h-42z" fill="#3a2418"/><path d="M230 588v-52l28 44z" fill="#fff8ea"/></g>'
save("art-07.svg", 1000, 1000, bg(1000, 1000) + sun(250, 250, 50, "#fff6dc") + "".join(back) + boat + wave + foam + "".join(front),
     lg("s", [(0, "#f6e6c8"), (.6, "#bfe0e6")]) + lg("w", [(0, "#2f9cc0"), (.5, "#0f5e8c"), (1, "#062a47")]) + rg("g", "#fff3c4", .8))

# art-02: bold geometric abstract
r = random.Random(21); pal = ["#f1e8d0", "#d7382c", "#f2b632", "#1f3f8a", "#1c1c1c"]; o = ""
for gy in range(4):
    for gx in range(4):
        x, y, s = gx * 250, gy * 250, 250
        a, b = r.sample(pal, 2); k = r.randrange(6)
        o += f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="{a}"/>'
        if k == 0: o += f'<circle cx="{x+s/2}" cy="{y+s/2}" r="{s*.36}" fill="{b}"/>'
        elif k == 1: cx, cy = r.choice([(x, y), (x + s, y), (x, y + s), (x + s, y + s)]); o += f'<circle cx="{cx}" cy="{cy}" r="{s}" fill="{b}" clip-path="inset(0)"/>'
        elif k == 2: o += f'<path d="M{x} {y+s}L{x+s} {y+s}L{x+s} {y}Z" fill="{b}"/>'
        elif k == 3: o += "".join(f'<rect x="{x}" y="{y+i*50+10}" width="{s}" height="24" fill="{b}"/>' for i in range(5))
        elif k == 4: o += f'<path d="M{x} {y+s/2}a{s/2} {s/2} 0 0 1 {s} 0z" fill="{b}"/>'
        else: o += f'<rect x="{x+60}" y="{y+60}" width="{s-120}" height="{s-120}" fill="{b}"/>'
cells = "".join(f'<clipPath id="c{gy}{gx}"><rect x="{gx*250}" y="{gy*250}" width="250" height="250"/></clipPath>' for gy in range(4) for gx in range(4))
o = o.replace(' clip-path="inset(0)"', "")
save("art-02.svg", 1000, 1000, f'<g clip-path="url(#all)">{o}</g>', '<clipPath id="all"><rect width="1000" height="1000"/></clipPath>')

# art-10: soft flowing color blobs
r = random.Random(9); o = '<rect width="1000" height="1000" fill="#1a1038"/><g filter="url(#f)">'
for c, x, y, rad in [("#e83f8c", 300, 320, 300), ("#ffb48a", 700, 380, 280), ("#27b3a7", 560, 760, 300), ("#6b4bff", 180, 800, 220), ("#ffd76a", 820, 120, 160)]:
    o += f'<circle cx="{x}" cy="{y}" r="{rad}" fill="{c}"/>'
o += '</g><circle cx="560" cy="470" r="250" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><circle cx="700" cy="330" r="40" fill="#fff" opacity=".9"/>'
save("art-10.svg", 1000, 1000, o, '<filter id="f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="70"/></filter>')

# art-05: still life, a bowl of fruit and a bottle
o = ('<rect width="1000" height="1000" fill="#2c5a60"/><rect x="560" width="440" height="640" fill="#234b51"/><rect y="640" width="1000" height="360" fill="#c9793f"/>'
     '<rect y="640" width="1000" height="18" fill="#a65f2c"/><ellipse cx="520" cy="800" rx="330" ry="38" fill="#8f4f24" opacity=".7"/>'
     '<path d="M770 790V500c0-44 34-56 34-100v-110h44v110c0 44 34 56 34 100v290z" fill="#16343a"/><rect x="804" y="290" width="44" height="26" fill="#e9c46a"/><rect x="790" y="520" width="14" height="230" rx="7" fill="#fff" opacity=".18"/>'
     '<circle cx="400" cy="520" r="78" fill="#f28c28"/><circle cx="530" cy="490" r="86" fill="#c8372d"/><circle cx="640" cy="540" r="70" fill="#f2c230"/><circle cx="470" cy="560" r="64" fill="#7fae3f"/>'
     '<path d="M530 404q10 -40 44 -46" stroke="#3b2a18" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="590" cy="372" rx="30" ry="14" fill="#3f7d3a" transform="rotate(-20 590 372)"/>'
     '<circle cx="500" cy="462" r="20" fill="#fff" opacity=".22"/><circle cx="378" cy="492" r="16" fill="#fff" opacity=".25"/>'
     '<path d="M270 570h500c0 130-110 210-250 210s-250-80-250-210z" fill="#f1e3c6"/><path d="M270 570h500c0 22-4 42-12 60H282c-8-18-12-38-12-60z" fill="#fff" opacity=".35"/>'
     '<rect x="440" y="776" width="160" height="26" rx="8" fill="#d9c7a3"/><circle cx="200" cy="770" r="52" fill="#f28c28"/><circle cx="184" cy="752" r="12" fill="#fff" opacity=".25"/>')
save("art-05.svg", 1000, 1000, o)

# art-04: portrait shape with flowers
r = random.Random(14)
def flower(x, y, s, c, mid="#f6d36b"):
    return "".join(f'<circle cx="{x+math.cos(k*1.047)*s:.0f}" cy="{y+math.sin(k*1.047)*s:.0f}" r="{s*.62:.0f}" fill="{c}"/>' for k in range(6)) + f'<circle cx="{x}" cy="{y}" r="{s*.5:.0f}" fill="{mid}"/>'
o = bg(900, 1200) + '<circle cx="450" cy="470" r="330" fill="#f9dcae"/>'
for k in range(14):
    x, y = r.choice([r.uniform(40, 260), r.uniform(640, 860)]), r.uniform(500, 1150)
    o += f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="70" ry="24" fill="{r.choice(["#2f6b4f","#1f4d3a","#4d8a5f"])}" transform="rotate({r.uniform(-70,70):.0f} {x:.0f} {y:.0f})"/>'
o += ('<path d="M120 1200c0-250 150-320 330-320s330 70 330 320z" fill="#3a1f2b"/><rect x="396" y="640" width="108" height="270" rx="50" fill="#4a2734"/>'
      '<ellipse cx="450" cy="500" rx="150" ry="186" fill="#4a2734"/><path d="M286 520c-30-190 60-290 170-290s200 100 166 290c-20-110-70-170-170-180-90 10-150 70-166 180z" fill="#22111a"/>')
for x, y, s, c in [(170, 980, 46, "#e8505b"), (300, 1090, 38, "#f7a072"), (720, 1000, 50, "#fff1d6"), (610, 1100, 36, "#e8505b"), (250, 760, 34, "#fff1d6"), (690, 790, 40, "#f7a072"),
                   (330, 300, 30, "#e8505b"), (560, 250, 36, "#fff1d6"), (430, 230, 26, "#f7a072"), (120, 620, 30, "#f7a072"), (800, 600, 28, "#e8505b")]:
    o += flower(x, y, s, c)
save("art-04.svg", 900, 1200, o, lg("s", [(0, "#f4b183"), (1, "#c2503a")]))

# art-08: small robot character "Bolt"
o = (bg(900, 1200) + '<circle cx="450" cy="560" r="520" fill="url(#g)"/><ellipse cx="450" cy="1010" rx="230" ry="34" fill="#000" opacity=".35"/>'
     '<rect x="350" y="900" width="70" height="100" rx="30" fill="#c9c6bb"/><rect x="480" y="900" width="70" height="100" rx="30" fill="#c9c6bb"/>'
     '<rect x="326" y="970" width="110" height="46" rx="23" fill="#f3f1ea"/><rect x="464" y="970" width="110" height="46" rx="23" fill="#f3f1ea"/>'
     '<rect x="214" y="620" width="74" height="210" rx="37" fill="#dcd9cf" transform="rotate(14 250 640)"/><rect x="612" y="620" width="74" height="210" rx="37" fill="#dcd9cf" transform="rotate(-24 650 640)"/>'
     '<rect x="290" y="570" width="320" height="350" rx="120" fill="#f3f1ea"/><path d="M470 650l-56 96h44l-22 86 78-118h-46z" fill="#ffc53d"/>'
     '<rect x="446" y="160" width="10" height="100" fill="#c9c6bb"/><circle cx="451" cy="150" r="28" fill="#ff6b4a"/><circle cx="442" cy="141" r="8" fill="#fff" opacity=".6"/>'
     '<rect x="240" y="240" width="420" height="320" rx="150" fill="#f3f1ea"/><rect x="284" y="292" width="332" height="216" rx="100" fill="#1b1d2e"/>'
     '<circle cx="380" cy="392" r="42" fill="#6fe3ff"/><circle cx="520" cy="392" r="42" fill="#6fe3ff"/><circle cx="394" cy="378" r="13" fill="#fff"/><circle cx="534" cy="378" r="13" fill="#fff"/>'
     '<path d="M420 452q30 26 60 0" stroke="#6fe3ff" stroke-width="9" fill="none" stroke-linecap="round"/>'
     '<circle cx="230" cy="400" r="30" fill="#c9c6bb"/><circle cx="670" cy="400" r="30" fill="#c9c6bb"/><path d="M300 600q150 60 300 0" stroke="#000" stroke-width="6" fill="none" opacity=".08"/>')
save("art-08.svg", 900, 1200, o, lg("s", [(0, "#2c3050"), (1, "#141625")]) + rg("g", "#5d7cff", .55))

# art-11 to art-15: more landscapes by the same painter, for the profile grid
for n, seed, sharp, far, near, stops, glow, sx, sy in [
    (11, 41, True, "#8ea3c9", "#0b1530", [(0, "#0d1b3d"), (.55, "#3d4f8f"), (.8, "#c58fb5")], "#cfd8ff", 660, 330),
    (12, 42, False, "#e9b872", "#3a1408", [(0, "#7a2f1d"), (.5, "#f0a04b"), (.7, "#ffe0a3")], "#ffd9a0", 300, 420),
    (13, 43, True, "#e8eef5", "#27384d", [(0, "#33507a"), (.5, "#f2a7b5"), (.72, "#ffe6d5")], "#ffe1d0", 520, 400),
    (14, 44, False, "#bfe0a8", "#0f3a2a", [(0, "#2f7fb8"), (.6, "#bfe6f2"), (.8, "#f7f3d0")], "#ffffff", 720, 260),
    (15, 45, True, "#b9a3d6", "#1c0f33", [(0, "#22143f"), (.5, "#8a5cc2"), (.75, "#f6b8c8")], "#f3d0ff", 380, 380)]:
    L = layers(seed, 1000, 1000, 520, 930, 95 if sharp else 60, 40, far, near, 6, sharp)
    save(f"art-{n}.svg", 1000, 1000, bg(1000, 1000) + sun(sx, sy, 38, "#fff6e6") + L[0] + L[1] + haze(1000, 620, 80) + "".join(L[2:]),
         lg("s", stops) + rg("g", glow, .8) + BLUR)

# avatars: flat portraits
CAP = '<path d="M58 88c-4-40 16-60 42-60s46 20 42 60c-8-20-20-30-42-30s-34 10-42 30z" fill="{h}"/>'
def av(name, back, skin, hair, shirt, kind):
    o = (f'<rect width="200" height="200" fill="{back}"/><path d="M26 200c0-52 32-72 74-72s74 20 74 72z" fill="{shirt}"/>'
         f'<rect x="87" y="112" width="26" height="32" rx="10" fill="{mix(skin, "#000000", .14)}"/><ellipse cx="100" cy="90" rx="40" ry="46" fill="{skin}"/>')
    if kind == "bob": o += f'<path d="M52 122c-10-62 14-98 48-98s58 36 48 98c-6 4-12 4-16 0 6-36-4-60-32-64-28 4-38 28-32 64-4 4-10 4-16 0z" fill="{hair}"/>'
    if kind == "beard": o += CAP.format(h=hair) + f'<path d="M61 96c2 30 18 46 39 46s37-16 39-46c-8 16-20 22-39 22s-31-6-39-22z" fill="{hair}"/>'
    if kind == "bun": o += CAP.format(h=hair) + f'<circle cx="100" cy="26" r="18" fill="{hair}"/><g fill="none" stroke="#2a2a2a" stroke-width="3"><circle cx="84" cy="92" r="12"/><circle cx="116" cy="92" r="12"/><path d="M96 92h8"/></g>'
    if kind == "messy": o += f'<path d="M54 96c-8-46 14-72 46-72s54 26 46 72l-10-22-10 14-10-18-12 16-10-18-12 16-10-14z" fill="{hair}"/><path d="M104 26c16 4 26 16 30 34l-10-8-10 14z" fill="#4aa3ff"/>'
    if kind == "curly": o += "".join(f'<circle cx="{100+math.cos(a)*40:.0f}" cy="{74+math.sin(a)*34:.0f}" r="17" fill="{hair}"/>' for a in [3.4, 3.9, 4.4, 4.9, 5.4, 5.9, 3.0, 6.3]) + f'<circle cx="100" cy="44" r="20" fill="{hair}"/>'
    if kind == "braids": o += CAP.format(h=hair) + f'<ellipse cx="100" cy="24" rx="30" ry="22" fill="{hair}"/><circle cx="74" cy="30" r="5" fill="#f6c453"/><circle cx="126" cy="30" r="5" fill="#f6c453"/><circle cx="100" cy="8" r="5" fill="#f6c453"/>'
    o += '<circle cx="84" cy="92" r="4" fill="#1d1410"/><circle cx="116" cy="92" r="4" fill="#1d1410"/><path d="M88 110q12 10 24 0" stroke="#1d1410" stroke-width="3" fill="none" stroke-linecap="round"/>'
    save(name, 200, 200, o)

av("av-01.svg", "#8fd9c4", "#f1c9a5", "#1d1a22", "#f6f1e7", "bob")
av("av-02.svg", "#f2c14e", "#8d5a3c", "#1c1412", "#2f5d62", "beard")
av("av-03.svg", "#f08a7b", "#f6d7c0", "#e9c46a", "#3a3a5c", "bun")
av("av-04.svg", "#7b5cd6", "#eac09c", "#16141c", "#16141c", "messy")
av("av-05.svg", "#6cb8f0", "#c98f62", "#2a1b14", "#f6f1e7", "curly")
av("av-06.svg", "#e2703a", "#6f4530", "#1a1210", "#f6d36b", "braids")
print("made", len(os.listdir(D)), "files in", D)
