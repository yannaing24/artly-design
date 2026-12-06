#!/usr/bin/env python3
"""Builds rough/proposal.html: swatches of the token values proposed to the designer, one section per topic.
The values here are PROPOSALS until the designer says yes. Run: python3 rough/make-proposal.py"""
import os

def lum(h):
    c = [int(h[i:i+2], 16) / 255 for i in (1, 3, 5)]
    c = [v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4 for v in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
def contrast(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + .05) / (lb + .05)

STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
PAGE = "#04020D"
# ---- topic 1: brand ----
BRAND = "F4F1FF E9E3FF D5CBFF BCADFD 8C7BFF 715FFC 5947F4 4635D1 3729A3 2A2178 171144".split()
BRAND_NOTE = {300: "measured: light edge of the glow button", 400: "in use: links, tags, badge, icons", 500: "measured: top of the button fill",
              600: "measured: button fill. THE BRAND COLOR", 950: "close to the soft violet fill in use"}
INDIGO = "eef2ff e0e7ff c7d2fe a5b4fc 818cf8 6366f1 4f46e5 4338ca 3730a3 312e81 1e1b4b".split()
VIOLET = "f5f3ff ede9fe ddd6fe c4b5fd a78bfa 8b5cf6 7c3aed 6d28d9 5b21b6 4c1d95 2e1065".split()

# ---- topic 2: neutral gray and the page color ----
NEUTRAL = "fafafa f5f5f5 e5e5e5 d4d4d4 a3a3a3 737373 525252 404040 262626 171717 0a0a0a".split()
NEUTRAL_NOTE = {400: "second text (now #A1A1A1)", 500: "third text (now #6B6B6B)", 800: "raised parts (now #222222)", 900: "pills, nav, cards (now #141414)"}
ZINC = "fafafa f4f4f5 e4e4e7 d4d4d8 a1a1aa 71717a 52525b 3f3f46 27272a 18181b 09090b".split()
STONE = "fafaf9 f5f5f4 e7e5e4 d6d3d1 a8a29e 78716c 57534e 44403c 292524 1c1917 0c0a09".split()

# ---- topic 3: Semantic colors for surfaces, text, icons and lines (dark only: one value each) ----
Z = dict(zip(STEPS, ["#" + x.upper() for x in ZINC]))
BR = dict(zip(STEPS, ["#" + x for x in BRAND]))
SEM = [  # token, points to, hex, what it is for
    ("surface.default", "page.night", PAGE, "The page (decided)"),
    ("surface.overlay", "zinc.900", Z[900], "Cards, pills and the nav bar on the page. Rough screens: #141414"),
    ("text.default / icon.default", "white", "#FFFFFF", "Main text and icons"),
    ("text.subtle / icon.subtle", "zinc.400", Z[400], "Second text: handles, times, counts. Rough: #A1A1A1"),
    ("text.muted / icon.muted", "zinc.500", Z[500], "Softest text: hints, idle tabs. Rough: #6B6B6B"),
    ("text.brand / icon.brand", "brand.400", BR[400], "Violet text: tags, links, the badge"),
    ("text.onColor / icon.onColor", "white", "#FFFFFF", "Text on a strong fill, like the Follow button"),
    ("text.onSubtle / icon.onSubtle", "zinc.50", Z[50], "Text on a soft fill, like a gray pill"),
    ("text.inverse / icon.inverse", "zinc.950", Z[950], "Text on a white button"),
    ("border.soft", "zinc.900", Z[900], "Dividers on the page. Rough: #1C1C1C"),
    ("border.default", "zinc.800", Z[800], "Lines inside cards and pills"),
    ("border.strong", "zinc.500", Z[500], "Lines that must show, like the dashed Add tile"),
]
# ---- topic 4: actions (things you press). Phone only: no hover. ----
ACT = [
    ("action.brand.strong.default", "brand.600", BR[600], "Main buttons: Follow, Post, Follow back. Switch that is on"),
    ("action.brand.strong.pressed", "brand.700", BR[700], "The same, while your finger is on it (one step deeper)"),
    ("action.brand.strong.active", "brand.600", BR[600], "Chosen or on (same as default)"),
    ("action.brand.strong.disabled", "zinc.800", Z[800], "Switched off. Its label is text.muted"),
    ("action.brand.subtle.default", "brand.950", BR[950], "Soft violet fill: the Subscribers chip, the small Subscribe button"),
    ("action.brand.subtle.pressed", "brand.900", BR[900], "The same, while pressed"),
    ("action.brand.subtle.active", "brand.900", BR[900], "Chosen or on"),
    ("action.neutral.subtle.default", "zinc.900", Z[900], "Gray pills (comment, repost), chips, round icon buttons"),
    ("action.neutral.subtle.pressed", "zinc.800", Z[800], "The same, while pressed"),
    ("action.neutral.subtle.active", "zinc.800", Z[800], "Chosen or on"),
    ("action.neutral.subtle.disabled", "zinc.900", Z[900], "Switched off. Its label is text.muted"),
    ("action.neutral.strong.default", "white", "#FFFFFF", "NEW. The white button (Follow on a post) and the chosen filter chip (All). Label is text.inverse"),
    ("action.neutral.strong.pressed", "zinc.200", Z[200], "NEW. The same, while pressed"),
]
# ---- topic 5: extra colors (like, stars, feedback) ----
LIKE = [("Now on the rough screens", "#FF4D6A"), ("Tailwind rose 400", "#FB7185"), ("Tailwind rose 500", "#F43F5E"), ("Tailwind red 500", "#EF4444")]
FEED = [("feedback.success", "Tailwind green", "#4ADE80"), ("feedback.error", "Tailwind red", "#F87171"), ("feedback.warning", "Tailwind amber", "#FBBF24"), ("feedback.info", "Tailwind blue", "#60A5FA")]
# ---- topic 6: type ----
FONTS = [("Inter", "'Inter',sans-serif", "My pick. A clean screen font, very close to your X and Threads references. Free. Looks the same on iPhone and Android."),
         ("System font (now)", "-apple-system,'SF Pro Text',system-ui,sans-serif", "What the rough screens use. San Francisco on iPhone, Roboto on Android, so the two look a little different."),
         ("Geist", "'Geist',sans-serif", "A little tighter and more technical. Free.")]
TYPE = [  # token, size, weight, sample, where
    ("type.heading.lg", 24, 700, "Kofi Mensah", "The artist's name on the profile"),
    ("type.heading.md", 22, 700, "For you   Following", "Main tabs and the Notifications title (the template has 20 here)"),
    ("type.title.md", 17, 600, "New post", "Top bar titles, section titles"),
    ("type.body.lg", 16, 400, "The quiet path. Painted over three evenings.", "The caption of an opened post, text you type"),
    ("type.body.md", 15, 400, "Sunrise study from this morning. 40 minutes, one brush.", "Post text in the feed. Names use the same size in semibold"),
    ("type.label.md", 14, 600, "Follow back    @kofidraws · 2h    24", "Buttons, chips, counts, handles and times"),
    ("type.label.sm", 13, 500, "Adds a WIP label to the post", "Small helper lines, small buttons"),
    ("type.caption", 12, 500, "2 of 10 pictures", "The smallest notes"),
]
# ---- topic 8: lines, icon sizes, the glow ----
GLOW_NOW = ("radial-gradient(120% 90% at 50% 118%,#E7D8FE 0%,#B097FE 24%,rgba(113,95,252,0) 62%),linear-gradient(180deg,#715FFC,#5947F4)",
            "inset 0 0 0 1.5px rgba(205,190,255,.95),0 0 0 1px rgba(122,105,243,.55),0 4px 20px rgba(122,105,243,.9),0 0 44px rgba(89,71,244,.6)")
GLOW_TOK = ("linear-gradient(180deg,#715FFC 0%,#5947F4 100%)",
            "inset 0 0 0 1.5px rgba(213,203,255,.95),inset 0 -14px 16px -8px rgba(233,227,255,.75),0 0 0 1px rgba(113,95,252,.55),0 4px 20px rgba(113,95,252,.9),0 0 44px rgba(89,71,244,.6)")
def glow(title, sub, g):
    st = f"background:{g[0]};box-shadow:{g[1]};color:#fff"
    return (f'<div style="width:330px"><div style="display:flex;gap:26px;align-items:center;height:120px;padding-left:16px">'
            f'<span style="width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-size:30px;line-height:1;{st}">+</span>'
            f'<span style="display:inline-flex;align-items:center;height:52px;padding:0 26px;border-radius:999px;font:600 16px Inter,sans-serif;{st}">Subscribe · $5/mo</span></div>'
            f'<b>{title}</b><br><small style="color:#a1a1aa">{sub}</small></div>')
def table(rows):
    return ("<table><tr><th></th><th>Token</th><th>Points to</th><th>Value</th><th>For</th></tr>"
            + "".join(f'<tr><td><i style="background:{h}"></i></td><td><code>{t}</code></td><td>{r}</td><td>{h}</td><td><small>{u}</small></td></tr>' for t, r, h, u in rows) + "</table>")

def row(title, sub, hexes, notes=None, big=False):
    cells = ""
    for st, h in zip(STEPS, hexes):
        h = "#" + h.upper()
        n = (notes or {}).get(st, "")
        cells += (f'<div class="sw{" star" if n else ""}"><i style="background:{h}"></i><b>{st}</b><span>{h}</span>'
                  + (f'<em>{n}</em>' if n else "") + '</div>')
    return f'<div class="scale{" big" if big else ""}"><h3>{title}</h3><p>{sub}</p><div class="sws">{cells}</div></div>'

def pair(label, fg, bg, sample):
    r = contrast(fg, bg)
    ok = "passes" if r >= 4.5 else "FAILS"
    return (f'<div class="pair"><span class="chip" style="color:{fg};background:{bg}">{sample}</span>'
            f'<div><b>{label}</b><small>{fg} on {bg} · contrast {r:.1f} to 1 · {ok} (needs 4.5)</small></div></div>')

b = lambda st: "#" + BRAND[STEPS.index(st)]
html = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Artly · token proposals</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Geist:wght@400;500;600;700&display=swap"><style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:#0b0b0d;color:#f2f2f2;font:15px/1.45 -apple-system,system-ui,sans-serif;padding:36px 40px}}
h1{{font-size:26px;margin-bottom:4px}} h2{{font-size:20px;margin:26px 0 4px}} h3{{font-size:15px}} .ok{{font-size:13px;font-weight:600;color:#7ee0a1;margin-left:8px}} .wait{{font-size:13px;font-weight:600;color:#ffc53d;margin-left:8px}}
table{{border-collapse:collapse;margin-top:12px}} td,th{{text-align:left;padding:7px 18px 7px 0;font-size:14px;vertical-align:middle}} th{{color:#a1a1a1;font-weight:500}}
td i{{display:inline-block;width:44px;height:28px;border-radius:7px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);vertical-align:middle}} td code{{font:13px ui-monospace,Menlo,monospace;color:#c9c0ff}} td small{{color:#a1a1a1}} p{{color:#a1a1a1}}
.lead{{max-width:760px;margin-bottom:10px}}
.scale{{margin-top:22px}} .sws{{display:flex;gap:8px;margin-top:10px}}
.sw{{width:84px;font-size:12px}} .sw i{{display:block;height:56px;border-radius:10px;margin-bottom:6px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}}
.sw b{{display:block}} .sw span{{color:#a1a1a1}} .sw em{{display:block;margin-top:4px;color:#c9c0ff;font-style:normal;line-height:1.3}}
.big .sw i{{height:84px}} .star i{{box-shadow:inset 0 0 0 2px #fff}}
.pairs{{display:flex;flex-direction:column;gap:12px;margin-top:12px}}
.pair{{display:flex;align-items:center;gap:14px}} .pair small{{display:block;color:#a1a1a1}}
.chip{{display:inline-flex;align-items:center;justify-content:center;min-width:150px;height:44px;padding:0 18px;border-radius:999px;font-weight:600}}
</style></head><body>
<h1>Token proposals</h1>
<p class="lead">Nothing here is final. Each part is a proposal that waits for your yes.</p>

<h2>1 · Brand color <small class="ok">decided: the custom scale</small></h2>
<p class="lead">The brand color is the violet of your glowing button: <b>#5947F4</b>. A scale needs 11 steps from light to dark. Squares with a white ring come from your pictures or are in use on the rough screens.</p>
{row("My pick: a custom scale built from your reference", "Same hue from top to bottom. The brand color sits at step 600.", BRAND, BRAND_NOTE, True)}
{row("For comparison: Tailwind indigo", "Bluer and a little duller than your violet. Its 600 is #4F46E5.", INDIGO)}
{row("For comparison: Tailwind violet", "Pinker than your violet. Its 600 is #7C3AED.", VIOLET)}
<h3 style="margin-top:26px">Can you read text on it?</h3>
<div class="pairs">
{pair("White text on the button fill (600)", "#FFFFFF", b(600), "Follow")}
{pair("White text on step 500", "#FFFFFF", b(500), "Follow")}
{pair("Violet text (400) on the page", b(400), PAGE, "#landscape")}
{pair("Violet text (300) on the page", b(300), PAGE, "#landscape")}
</div>

<h2 style="margin-top:44px">2 · Gray and the page color <small class="ok">decided: Tailwind zinc. The page token is surface.default = #04020D</small></h2>
<p class="lead">The rough screens use plain gray with no color in it. The page itself is a near-black with a little violet: <b>#04020D</b>. It is not a gray, so it gets its own name.</p>
{row("My pick: Tailwind neutral (plain gray, no blue)", "The rough values move by a hair to the nearest step. You will not see the difference.", NEUTRAL, NEUTRAL_NOTE, True)}
{row("For comparison: Tailwind zinc", "A little cool (bluish). It is the template's placeholder.", ZINC)}
{row("For comparison: Tailwind stone", "A little warm (brownish).", STONE)}
<div class="scale"><h3>The page color: one custom color</h3><p>Name idea: <b>page.night</b>. Used only for the page background.</p>
<div class="sws"><div class="sw star" style="width:180px"><i style="background:{PAGE}"></i><b>page.night</b><span>{PAGE}</span><em>the page behind everything</em></div>
<div class="sw" style="width:180px"><i style="background:#0A0A0A"></i><b>neutral.950</b><span>#0A0A0A</span><em style="color:#a1a1a1">for comparison: plain near-black</em></div></div></div>
<h3 style="margin-top:26px">Can you read gray text?</h3>
<div class="pairs">
{pair("Second text (neutral 400) on the page", "#A3A3A3", PAGE, "@kofidraws · 2h")}
{pair("Second text (neutral 400) on a pill or card (900)", "#A3A3A3", "#171717", "12.4K followers")}
{pair("Third text (neutral 500) on the page", "#737373", PAGE, "Following")}
{pair("Third text, one step lighter (between 400 and 500)", "#8A8A8A", PAGE, "Following")}
</div>

<h2 style="margin-top:44px">3 · Surfaces, text and lines <small class="ok">decided and saved. Muted text stays zinc 500, for hints only</small></h2>
<p class="lead">Each role gets the nearest zinc step to what the rough screens use. Dark only, so every token has one value.</p>
{table(SEM)}
<h3 style="margin-top:26px">Can you read it? (4.5 to 1 is the pass mark for text you read)</h3>
<div class="pairs">
{pair("text.default on the page", "#FFFFFF", PAGE, "Kofi Mensah")}
{pair("text.subtle (zinc 400) on the page", Z[400], PAGE, "@kofidraws · 2h")}
{pair("text.subtle (zinc 400) on a pill or card (zinc 900)", Z[400], Z[900], "12.4K followers")}
{pair("text.muted (zinc 500) on the page", Z[500], PAGE, "Following")}
{pair("text.muted (zinc 500) on a pill or card (zinc 900)", Z[500], Z[900], "Add a comment…")}
{pair("text.brand (brand 400) on the page", BR[400], PAGE, "#landscape")}
{pair("text.inverse (zinc 950) on a white button", Z[950], "#FFFFFF", "Follow")}
</div>

<h2 style="margin-top:44px">4 · Actions: things you press <small class="ok">decided and saved. Text on a soft fill is the light label</small></h2>
<p class="lead">Phone only, so there is no hover. States are: default, pressed, active (chosen or on) and disabled. Pressed is one step deeper, so white text stays easy to read.</p>
{table(ACT)}
<h3 style="margin-top:26px">Can you read the label on each fill?</h3>
<div class="pairs">
{pair("White label on brand strong, default (brand 600)", "#FFFFFF", BR[600], "Follow")}
{pair("White label on brand strong, pressed (brand 700)", "#FFFFFF", BR[700], "Follow")}
{pair("Light label, text.onSubtle (zinc 50), on brand subtle (brand 950)", Z[50], BR[950], "Subscribers")}
{pair("Light label, text.onSubtle (zinc 50), on brand subtle, pressed (brand 900)", Z[50], BR[900], "Subscribers")}
{pair("Violet label (brand 400) on brand subtle (brand 950), as on the rough screens", BR[400], BR[950], "Subscribers")}
{pair("Violet label (brand 400) on brand subtle, pressed (brand 900)", BR[400], BR[900], "Subscribers")}
{pair("Light label (zinc 50) on a gray pill (zinc 900)", Z[50], Z[900], "24")}
{pair("Light label (zinc 50) on a gray pill, pressed (zinc 800)", Z[50], Z[800], "24")}
{pair("Dark label (zinc 950) on the white button", Z[950], "#FFFFFF", "Follow")}
{pair("Dark label (zinc 950) on the white button, pressed (zinc 200)", Z[950], Z[200], "Follow")}
</div>

<h2 style="margin-top:44px">5 · Extra colors: like, stars, messages <small class="ok">decided and saved: like = rose 500, stars = amber 400, messages stay</small></h2>
<p class="lead">These are not brand colors. They live in the palette group (<code style="color:#c9c0ff">plt.*</code>) and in the feedback group.</p>
<div class="scale"><h3>The like heart</h3><p>The soft fill behind a liked heart is the same red at 16%, so it needs no second color.</p>
<div class="sws">{"".join(f'<div class="sw" style="width:170px"><i style="background:{h};height:70px"></i><b>{n}</b><span>{h}</span><em style="color:#a1a1a1">on the page: {contrast(h, PAGE):.1f} to 1</em><div class="chip" style="margin-top:8px;min-width:0;height:36px;padding:0 14px;color:{h};background:color-mix(in srgb,{h} 16%,#18181B)">♥ 318</div></div>' for n, h in LIKE)}</div></div>
<div class="scale"><h3>The rating stars</h3><p>Now #FFC53D. The nearest Tailwind step is amber 400, already in the token file.</p>
<div class="sws"><div class="sw" style="width:170px"><i style="background:#FFC53D;height:70px"></i><b>Now</b><span>#FFC53D</span></div><div class="sw star" style="width:170px"><i style="background:#FBBF24;height:70px"></i><b>My pick: amber 400</b><span>#FBBF24</span></div></div></div>
<div class="scale"><h3>Message colors (success, error, warning, info)</h3><p>No rough screen shows these yet. My pick: keep the template's Tailwind scales, so they are ready when an error or a success message is designed.</p>
<div class="sws">{"".join(f'<div class="sw" style="width:170px"><i style="background:{h};height:44px"></i><b>{n}</b><span>{t} · {h}</span></div>' for n, t, h in FEED)}</div></div>

<h2 style="margin-top:44px">6 · Type <small class="ok">decided and saved: Inter, 8 sizes</small></h2>
<p class="lead">First the font, then the list of sizes. The same font is used for titles and for text (as on the rough screens). No code font is needed.</p>
<div class="scale"><h3>Which font?</h3>
{"".join(f"""<div style="margin-top:16px;padding:16px 18px;border-radius:14px;background:#141416;max-width:900px"><b style="font-size:13px;color:#c9c0ff">{n}</b> <small style="color:#a1a1a1">{why}</small>
<div style="font-family:{fam};margin-top:10px"><div style="font-size:22px;font-weight:700;letter-spacing:-.3px">For you <span style="color:#71717a">Following</span></div>
<div style="font-size:15px;font-weight:600;margin-top:8px">Kofi Mensah <span style="font-weight:400;color:#a1a1aa">@kofidraws · 2h</span></div>
<div style="font-size:15px;line-height:20px">Sunrise study from this morning. 40 minutes, one brush. <span style="color:#8c7bff">#landscape #digitalpainting</span></div>
<div style="font-size:14px;font-weight:600;margin-top:8px;color:#a1a1aa">24 &nbsp; 7 &nbsp; 318 &nbsp; 12.4K followers &nbsp; $5/mo</div></div></div>""" for n, fam, why in FONTS)}</div>
<div class="scale"><h3>The size list (shown in Inter)</h3><p>8 styles. The template's biggest style (display, 32) is left out: no screen uses it.</p>
<table><tr><th>Token</th><th>Size</th><th>Looks like</th><th>For</th></tr>
{"".join(f"""<tr><td><code>{t}</code></td><td>{sz}</td><td style="font-family:'Inter',sans-serif;font-size:{sz}px;font-weight:{w};white-space:pre">{smp}</td><td><small>{u}</small></td></tr>""" for t, sz, w, smp, u in TYPE)}</table></div>

<h2 style="margin-top:44px">7 · Corners and space <small class="ok">decided and saved</small></h2>
<p class="lead">Corners are named by what the part is, not by a size. All numbers come from one list that goes in steps of 4.</p>
<div class="sws" style="gap:28px;align-items:flex-end;margin-top:18px;font-family:'Inter',sans-serif">
 <div style="width:210px"><div style="display:flex;gap:8px;align-items:center;height:150px"><span style="display:inline-flex;align-items:center;height:48px;padding:0 22px;border-radius:999px;background:#5947F4;font-weight:600">Follow</span><span style="display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:999px;background:#18181B;font-weight:600;font-size:14px">24</span></div>
  <b>radius.control = fully round</b><br><small style="color:#a1a1aa">Things you press: buttons, chips, pills, the comment field</small></div>
 <div style="width:210px"><div style="height:150px;border-radius:20px;background:linear-gradient(160deg,#f29a5c,#23465a)"></div>
  <b>radius.container = 20</b><br><small style="color:#a1a1aa">Boxes that hold content: pictures in a post, cards. Cards are 22 on the rough screens; 22 is not on the list, so 20</small></div>
 <div style="width:210px"><div style="height:150px;border-radius:24px 24px 0 0;background:#18181B;box-shadow:inset 0 0 0 1px #27272A"></div>
  <b>radius.overlay = 24</b><br><small style="color:#a1a1aa">Things that slide over the page: sheets, dialogs. None is drawn yet; this is the template's value</small></div>
 <div style="width:210px"><div style="height:150px;display:flex;align-items:center"><span style="width:92px;height:92px;border-radius:50%;background:#f2c14e;display:block"></span></div>
  <b>radius.full = always round</b><br><small style="color:#a1a1aa">Avatars</small></div>
</div>
<div class="scale"><h3>Space</h3><p>Page side padding stays <b>16</b> and the gap between stacked blocks stays <b>12</b>, as on the rough screens and in the template. Space inside parts (buttons, cards) is set later, with the components.</p></div>
<div class="scale"><h3>Left for later</h3><p>The small picture tiles on the profile have 14 px corners now. 14 is not on the list, so they become 12 or 16 when that grid is built as a part.</p></div>

<h2 style="margin-top:44px">8 · Lines, icon sizes and the glow <small class="wait">waiting for your yes</small></h2>
<div class="scale"><h3>Line width</h3><p><b>stroke.default = 1</b> for dividers and borders. <b>stroke.strong = 2</b> for the line under the open tab.</p>
<div style="width:420px;margin-top:14px"><div style="height:1px;background:#3f3f46"></div><div style="height:2px;background:#fff;width:120px;margin-top:18px"></div></div></div>
<div class="scale"><h3>Icon sizes</h3><p>Three sizes from the 4-step list: <b>16, 20, 24</b>. The rough screens use 16, 18, 22 and 26 now, so the 18 icons become 20 and the 22 and 26 icons become 24.</p>
<div style="display:flex;gap:34px;align-items:flex-end;margin-top:14px">{"".join(f'<div style="text-align:center"><i data-ic="heart" style="display:inline-block;width:{z}px;height:{z}px"></i><br><b>size.icon.{n}</b><br><small style="color:#a1a1aa">{z}</small></div>' for n, z in (("sm", 16), ("md", 20), ("lg", 24)))}</div></div>
<div class="scale"><h3>The glow</h3><p>The glowing button becomes two tokens: <b>gradient.glow</b> (the fill, from brand 500 at the top to brand 600) and <b>shadow.glow</b> (the light edge, the bright bottom and the violet glow around it). Your token engine only knows straight gradients, so the bright bottom moves from the fill into the shadow. Compare the two:</p>
<div class="sws" style="gap:40px;margin-top:6px">{glow("Now, on the rough screens", "A round highlight inside the fill", GLOW_NOW)}{glow("From the two tokens", "Straight fill, highlight made by the shadow", GLOW_TOK)}</div>
<p style="margin-top:14px;max-width:760px">The fill needs one new color role for its lighter top: <b>plt.violet.strong.1</b> = brand 500. Your rules say a person must OK a new color role.</p></div>
<div class="scale"><h3>Left out for now</h3><p style="max-width:760px">The soft violet light in the corner of Home is made of four round gradients. The token engine cannot hold round gradients, so it stays in the screen code, built from brand colors. We can give it a token when that part is built.</p></div>
<script src="icons.js"></script><script>document.querySelectorAll("[data-ic]").forEach(el=>{{el.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" style="width:100%;height:100%"><path d="'+ARTLY_ICONS[el.dataset.ic][0]+'"/></svg>'}})</script>
</body></html>'''
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "proposal.html"), "w").write(html)
print("z50/b950 %.2f, z50/b900 %.2f" % (contrast(Z[50],BR[950]),contrast(Z[50],BR[900])))
print("ACTION PAIRS: white/600 %.2f, white/700 %.2f, b400/b950 %.2f, b400/b900 %.2f, z50/z900 %.2f, z50/z800 %.2f" % (contrast("#FFFFFF",BR[600]),contrast("#FFFFFF",BR[700]),contrast(BR[400],BR[950]),contrast(BR[400],BR[900]),contrast(Z[50],Z[900]),contrast(Z[50],Z[800])))
print("muted on page %.2f, muted on 900 %.2f, subtle on page %.2f, subtle on 900 %.2f" % (contrast(Z[500],PAGE),contrast(Z[500],Z[900]),contrast(Z[400],PAGE),contrast(Z[400],Z[900])))
print("proposal.html written;",
      "white on 600 = %.2f," % contrast("#FFFFFF", b(600)), "white on 500 = %.2f," % contrast("#FFFFFF", b(500)),
      "400 on page = %.2f," % contrast(b(400), PAGE), "300 on page = %.2f" % contrast(b(300), PAGE))
