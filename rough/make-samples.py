#!/usr/bin/env python3
"""Builds components/01-samples.js: the sample pictures and people that the storybook pages and the screens use.
Avatars are photos of real faces: free placeholder portraits from randomuser.me (https://randomuser.me/api/portraits/), made for mockups.
They are kept in rough/art/photos/. Mina is women/60, Kofi men/54, Sora men/90, Amara women/36. Lena and Diego have no photo: their avatar shows initials.
Usage: python3 -I rough/make-samples.py
dist/ holds single HTML files with no assets, so every picture becomes a base64 data URI.
To add a picture: add its key and file name to PICS (art, SVG) or PHOTOS (faces, JPEG) and run this again.
IMGSHAPE (width divided by height of every art picture) is read from the SVG files, so Media can keep the shape of a picture.
Rule 28 (CLAUDE.md) asks for real pictures from samples/ (sources in samples/SOURCES.md) and no faces without a free licence.
Artly's drawn art and randomuser.me faces are from before that rule: switching them to samples/art/ waits for the designer's yes."""
import base64, os, re
here = os.path.dirname(os.path.abspath(__file__))
PICS = {  # key in IMG: file in rough/art/
    "art01": "art-01", "art02": "art-02", "art08": "art-08", "art10": "art-10",
    # for the flow screens: Following, the Post page, New post and its picture picker
    "art04": "art-04", "art05": "art-05", "art06": "art-06", "art07": "art-07", "art09": "art-09", "art11": "art-11",
    # the second picture of the post with many pictures
    "art12": "art-12",
    # a wide picture (3:2), for the rows of Media: tall, square and wide pictures side by side
    "cover01": "cover-01",
}
PHOTOS = {  # key in IMG: file in rough/art/photos/. Only people with a photo are here.
    "av1": "mina", "av2": "kofi", "av4": "sora", "av6": "amara",
}
PEOPLE = [  # name, handle, avatar key, verified. The first one is the signed-in user.
    # A person whose key is not in PHOTOS has no photo: PEOPLE says photo:false, and the Avatar part shows the initials.
    ("Mina Park", "@minapark", "av1", False), ("Kofi Mensah", "@kofidraws", "av2", True),
    ("Lena Vogel", "@lenavogel", "av3", False), ("Sora Tanaka", "@sora.ink", "av4", True),
    ("Diego Ruiz", "@diegoruiz", "av5", False), ("Amara Obi", "@amaraobi", "av6", False),
]
jpg = lambda f: "data:image/jpeg;base64," + base64.b64encode(open(os.path.join(here, "art", "photos", f + ".jpg"), "rb").read()).decode()
uri = lambda f: "data:image/svg+xml;base64," + base64.b64encode(open(os.path.join(here, "art", f + ".svg"), "rb").read()).decode()
def shape(f):  # width divided by height, read from the <svg> tag of the file
    tag = re.search(r"<svg[^>]*>", open(os.path.join(here, "art", f + ".svg"), encoding="utf-8").read()).group(0)
    w, h = (float(re.search(r'\b%s="([\d.]+)' % k, tag).group(1)) for k in ("width", "height"))
    return round(w / h, 4)
out = ("/* Sample pictures and people for the storybook pages and the screens.\n"
       "   Made by rough/make-samples.py from rough/art/: do not edit by hand.\n"
       "   Faces are free placeholder portraits from randomuser.me (rough/art/photos/). */\n"
       "const IMG={\n" + ",\n".join([f'{k}:"{jpg(f)}"' for k, f in PHOTOS.items()] + [f'{k}:"{uri(f)}"' for k, f in PICS.items()]) + "};\n"
       "/* The shape of each picture: its width divided by its height. Media needs it: a picture keeps its own shape (a real app gets the size with the picture). */\n"
       "const IMGSHAPE={" + ",".join(f"{k}:{shape(f):g}" for k, f in PICS.items()) + "};\n"
       "/* PEOPLE[0] is the signed-in user. av is the key of the person. photo:false means no photo: the avatar shows the initials. */\n"
       "const PEOPLE=[\n" + ",\n".join(f'{{name:"{n}",handle:"{h}",av:"{a}",photo:{str(a in PHOTOS).lower()},verified:{str(v).lower()}}}' for n, h, a, v in PEOPLE) + "];\n")
open(os.path.join(here, "..", "components", "01-samples.js"), "w", encoding="utf-8").write(out)
print("art:", len(PICS), "photos:", len(PHOTOS), "people:", len(PEOPLE), "bytes:", len(out))
