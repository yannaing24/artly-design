#!/usr/bin/env python3
"""Builds components/01-samples.js: the sample pictures and people that the storybook pages and the screens use.
Pictures live in samples/ (rule 28): artworks in samples/art/, faces in samples/faces/. Source and licence of each: samples/SOURCES.md.
Avatars: Mina, Kofi, Sora, Amara have a photo (samples/faces/; see samples/SOURCES.md, they are still to replace with free-licence faces). Lena and Diego have no photo: their avatar shows initials.
Usage: python3 -I rough/make-samples.py
dist/ holds single HTML files with no assets, so every picture becomes a base64 data URI.
To add a picture: put the JPEG in samples/art/ (or samples/faces/), add its row to samples/SOURCES.md, add its key to PICS and REAL (or PHOTOS) and run this again.
REAL ART (designer, 2026-12-07: "replace with real imgs to post's img"): a key that is also in REAL embeds a JPEG from samples/art/ in place of the drawn SVG in rough/art/.
These are public-domain artworks from open-access museum collections; samples/SOURCES.md lists each title, artist, museum and link.
A key that is only in PICS still embeds its drawn SVG. The old rough screens (rough/*.html) keep the drawn art.
IMGSHAPE (width divided by height of every art picture) is read from the files (the SVG tag, or the JPEG header), so Media can keep the shape of a picture."""
import base64, os, re
here = os.path.dirname(os.path.abspath(__file__))
samples = os.path.join(here, "..", "samples")
PICS = {  # key in IMG: file in rough/art/
    "art01": "art-01", "art02": "art-02", "art08": "art-08", "art10": "art-10",
    # for the flow screens: Following, the Post page, New post and its picture picker
    "art04": "art-04", "art05": "art-05", "art06": "art-06", "art07": "art-07", "art09": "art-09", "art11": "art-11",
    # the second picture of the post with many pictures
    "art12": "art-12",
    # a wide picture (3:2), for the rows of Media: tall, square and wide pictures side by side
    "cover01": "cover-01",
}
REAL = {  # key in IMG: file in samples/art/ (a JPEG of a real, public-domain artwork). It takes the place of the SVG of the same key in PICS.
    "art01": "art01-gifford-gorge-in-the-mountains",
    "art02": "art02-kandinsky-painting-with-green-center",
    "art04": "art04-redon-madame-arthur-fontaine",
    "art05": "art05-hokusai-shower-below-the-summit",
    "art06": "art06-durand-the-beeches",
    "art07": "art07-hokusai-under-the-wave-off-kanagawa",
    "art08": "art08-sharaku-otani-oniji-as-edobei",
    "art09": "art09-monet-arrival-of-the-normandy-train",
    "art10": "art10-kandinsky-improvisation-no-30",
    "art11": "art11-monet-stacks-of-wheat-end-of-summer",
    "art12": "art12-monet-water-lilies",
    "cover01": "cover01-bierstadt-merced-river-yosemite-valley",
}
PHOTOS = {  # key in IMG: file in samples/faces/. Only people with a photo are here.
    "av1": "mina", "av2": "kofi", "av4": "sora", "av6": "amara",
}
PEOPLE = [  # name, handle, avatar key, verified. The first one is the signed-in user.
    # A person whose key is not in PHOTOS has no photo: PEOPLE says photo:false, and the Avatar part shows the initials.
    ("Mina Park", "@minapark", "av1", False), ("Kofi Mensah", "@kofidraws", "av2", True),
    ("Lena Vogel", "@lenavogel", "av3", False), ("Sora Tanaka", "@sora.ink", "av4", True),
    ("Diego Ruiz", "@diegoruiz", "av5", False), ("Amara Obi", "@amaraobi", "av6", False),
]
jpg = lambda f: "data:image/jpeg;base64," + base64.b64encode(open(os.path.join(samples, "faces", f + ".jpg"), "rb").read()).decode()
uri = lambda f: "data:image/svg+xml;base64," + base64.b64encode(open(os.path.join(here, "art", f + ".svg"), "rb").read()).decode()
def jpgsize(p):  # width and height of a JPEG, read from its header (no picture library needed)
    b = open(p, "rb").read(); i = 2
    while i < len(b) - 9:
        if b[i] != 0xFF: i += 1; continue
        if b[i + 1] in (0xC0, 0xC1, 0xC2): return int.from_bytes(b[i + 7:i + 9], "big"), int.from_bytes(b[i + 5:i + 7], "big")
        i += 2 + int.from_bytes(b[i + 2:i + 4], "big")
    raise SystemExit("not a JPEG with a size: " + p)
real = lambda k: os.path.join(samples, "art", REAL[k] + ".jpg")
art = lambda k, f: "data:image/jpeg;base64," + base64.b64encode(open(real(k), "rb").read()).decode() if k in REAL else uri(f)
def shape(f, k=""):  # width divided by height, read from the JPEG header of a real artwork, or from the <svg> tag of the file
    if k in REAL:
        w, h = jpgsize(real(k)); return round(w / h, 4)
    tag = re.search(r"<svg[^>]*>", open(os.path.join(here, "art", f + ".svg"), encoding="utf-8").read()).group(0)
    w, h = (float(re.search(r'\b%s="([\d.]+)' % k, tag).group(1)) for k in ("width", "height"))
    return round(w / h, 4)
out = ("/* Sample pictures and people for the storybook pages and the screens.\n"
       "   Made by rough/make-samples.py from samples/: do not edit by hand.\n"
       "   Art: real, public-domain artworks from open-access museum collections (samples/art/).\n"
       "   Faces: samples/faces/. Source and licence of each picture: samples/SOURCES.md. */\n"
       "const IMG={\n" + ",\n".join([f'{k}:"{jpg(f)}"' for k, f in PHOTOS.items()] + [f'{k}:"{art(k, f)}"' for k, f in PICS.items()]) + "};\n"
       "/* The shape of each picture: its width divided by its height. Media needs it: a picture keeps its own shape (a real app gets the size with the picture). */\n"
       "const IMGSHAPE={" + ",".join(f"{k}:{shape(f, k):g}" for k, f in PICS.items()) + "};\n"
       "/* PEOPLE[0] is the signed-in user. av is the key of the person. photo:false means no photo: the avatar shows the initials. */\n"
       "const PEOPLE=[\n" + ",\n".join(f'{{name:"{n}",handle:"{h}",av:"{a}",photo:{str(a in PHOTOS).lower()},verified:{str(v).lower()}}}' for n, h, a, v in PEOPLE) + "];\n")
open(os.path.join(here, "..", "components", "01-samples.js"), "w", encoding="utf-8").write(out)
print("art:", len(PICS), "photos:", len(PHOTOS), "people:", len(PEOPLE), "bytes:", len(out))
print("real artworks:", len([k for k in PICS if k in REAL]), "| still drawn (SVG):", [k for k in PICS if k not in REAL] or "none")
