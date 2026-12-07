#!/usr/bin/env python3
"""Turn samples/art/*.jpg into components/01-samples.js (const IMG)."""
import base64, glob, os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = ["// Real public-domain artworks from open-access museums (Art Institute of Chicago,",
       "// The Metropolitan Museum of Art). Source and licence of each: samples/SOURCES.md.",
       "// Made by rough/make-samples.py. Do not edit by hand.", "const IMG={"]
keys = []
for p in sorted(glob.glob(os.path.join(root, "samples", "art", "*.jpg"))):
    k = re.match(r"(art\d+)", os.path.basename(p)).group(1)
    keys.append(k)
    out.append('%s:"data:image/jpeg;base64,%s",' % (k, base64.b64encode(open(p, "rb").read()).decode()))
out.append("};")
open(os.path.join(root, "components", "01-samples.js"), "w").write("\n".join(out) + "\n")
print("IMG keys:", ", ".join(keys))
