#!/usr/bin/env python3
"""Builds tokens/icons.js (the icons of the storybook and the sheet) from rough/icons.js (Remix Icon).
Usage: python3 -I rough/make-token-icons.py
Every icon gets two drawings: I.name is the line drawing, I.nameFill is the filled one (for the active state).
To add an icon: add it in make-icons.py, run that, then run this."""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(here, "icons.js"), encoding="utf-8").read()
icons = re.findall(r'^(\w+):\["([^"]+)","([^"]+)"\]', src, re.M)
assert icons, "no icons found in rough/icons.js"
rows = []
for name, line, fill in icons:
    rows.append(f"{name}:'<path d=\"{line}\"/>'")
    rows.append(f"{name}Fill:'<path d=\"{fill}\"/>'")
out = ("/* ===== Icons: Remix Icon v4.9.1 (remixicon.com), 24 x 24, drawn with fill (not stroke).\n"
       "   Made by rough/make-token-icons.py from rough/icons.js: do not edit by hand.\n"
       "   I.name is the line drawing, I.nameFill the filled one (active state). ===== */\n"
       "Object.assign(I,{\n" + ",\n".join(rows) + "});\n")
open(os.path.join(here, "..", "tokens", "icons.js"), "w", encoding="utf-8").write(out)
print("icons:", len(icons), "names:", " ".join(n for n, _, _ in icons))
