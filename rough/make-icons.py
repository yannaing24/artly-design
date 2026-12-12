#!/usr/bin/env python3
"""Builds rough/icons.js from Remix Icon (remixicon.com, v4.9.1).
Usage: python3 -I rough/make-icons.py /path/to/unpacked/remixicon/package
Get the package with: npm pack remixicon (then unpack the .tgz).
To add an icon: add a line to ICONS and run this again."""
import os, re, sys

ICONS = {  # our name: Remix Icon name (the -line and -fill drawings are both taken)
    "home": "home-5", "search": "search", "bell": "notification-3", "user": "user", "plus": "add",
    "heart": "heart", "comment": "chat-3", "repost": "repeat-2", "bookmark": "bookmark", "more": "more",
    "back": "arrow-left", "close": "close", "chevron": "arrow-right-s", "share": "upload-2", "send": "send-plane",
    "image": "image", "camera": "camera", "tag": "price-tag-3", "lock": "lock", "star": "star", "check": "check",
    "eye": "eye", "sparkle": "sparkling", "badge": "verified-badge", "globe": "global", "pencil": "pencil",
    "gear": "settings-3",
    "eyeOff": "eye-off", "userAdd": "user-add", "mute": "volume-mute", "block": "forbid", "flag": "flag", "link": "links",
    "wifiOff": "wifi-off",
    "sort": "arrow-up-down",  # the sort button of the Reviews tab (2026-12-07)
}
ALWAYS_FILL = {"more", "badge"}  # these use the filled drawing in both states

root = sys.argv[1]
files = {f: os.path.join(d, f) for d, _, fs in os.walk(os.path.join(root, "icons")) for f in fs}

def path(name):
    ds = re.findall(r'<path d="([^"]+)"', open(files[name + ".svg"]).read())
    assert ds and all(re.fullmatch(r"[MmLlHhVvCcSsQqTtAaZz0-9 .,\-eE]+", d) for d in ds), name
    return " ".join(ds)

out = []
for ours, remix in ICONS.items():
    line, fill = path(remix + "-line"), path(remix + "-fill")
    out.append(f'{ours}:["{fill if ours in ALWAYS_FILL else line}","{fill}"]')
here = os.path.dirname(os.path.abspath(__file__))
open(os.path.join(here, "icons.js"), "w").write(
    "/* Remix Icon v4.9.1 (remixicon.com). Made by make-icons.py, do not edit by hand. name:[line, fill] */\n"
    "window.ARTLY_ICONS={\n" + ",\n".join(out) + "\n};\n")
print("icons:", len(out))
