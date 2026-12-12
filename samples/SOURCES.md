# Sample pictures

Real public-domain artworks from open-access museums (Art Institute of Chicago, The Metropolitan Museum of Art), in `samples/art/`. Each Artly file is cut to the shape of the sample key it fills (at most 800 px). `rough/make-samples.py` turns them into `components/01-samples.js` (`IMG.art01` ... `IMG.cover01`, and `IMGSHAPE`).

Rule: every picture used in a mock screen is listed here with its source and licence. Never use drawn fake art.

| File | Title | Artist | Museum | Link | Rights |
|---|---|---|---|---|---|
| `art01-gifford-gorge-in-the-mountains.jpg` | A Gorge in the Mountains (Kauterskill Clove) (1862) | Sanford Robinson Gifford | The Metropolitan Museum of Art | https://www.metmuseum.org/art/collection/search/10946 | public domain |
| `art02-kandinsky-painting-with-green-center.jpg` | Painting with Green Center (1913) | Vasily Kandinsky | Art Institute of Chicago | https://www.artic.edu/artworks/8987 | public domain |
| `art04-redon-madame-arthur-fontaine.jpg` | Madame Arthur Fontaine (Marie Escudier, 1865–1946) (1901) | Odilon Redon | The Metropolitan Museum of Art | https://www.metmuseum.org/art/collection/search/437377 | public domain |
| `art05-hokusai-shower-below-the-summit.jpg` | Shower Below the Summit (Sanka hakuu), from the series "Thirty-Six Views of Mount Fuji (Fugaku sanjurokkei)" (c. 1830/33) | Katsushika Hokusai 葛飾 北斎 | Art Institute of Chicago | https://www.artic.edu/artworks/87008 | public domain |
| `art06-durand-the-beeches.jpg` | The Beeches (1845) | Asher Brown Durand | The Metropolitan Museum of Art | https://www.metmuseum.org/art/collection/search/10786 | public domain |
| `art07-hokusai-under-the-wave-off-kanagawa.jpg` | Under the Wave off Kanagawa (Kanagawa oki nami ura), also known as The Great Wave, from the series "Thirty-Six Views of Mount Fuji (Fugaku sanjūrokkei)" (1830/33) | Katsushika Hokusai 葛飾 北斎 | Art Institute of Chicago | https://www.artic.edu/artworks/24645 | public domain |
| `art08-sharaku-otani-oniji-as-edobei.jpg` | The actor Otani Oniji III as Edobei (1794) | Tōshūsai Sharaku 東洲斎 写楽 | Art Institute of Chicago | https://www.artic.edu/artworks/18765 | public domain |
| `art09-monet-arrival-of-the-normandy-train.jpg` | Arrival of the Normandy Train, Gare Saint-Lazare (1877) | Claude Monet (French, 1840–1926) | Art Institute of Chicago | https://www.artic.edu/artworks/16571 | public domain |
| `art10-kandinsky-improvisation-no-30.jpg` | Improvisation No. 30 (Cannons) (1913) | Vasily Kandinsky | Art Institute of Chicago | https://www.artic.edu/artworks/8991 | public domain |
| `art11-monet-stacks-of-wheat-end-of-summer.jpg` | Stacks of Wheat (End of Summer) (1890–91) | Claude Monet (French, 1840–1926) | Art Institute of Chicago | https://www.artic.edu/artworks/64818 | public domain |
| `art12-monet-water-lilies.jpg` | Water Lilies (1906) | Claude Monet (French, 1840–1926) | Art Institute of Chicago | https://www.artic.edu/artworks/16568 | public domain |
| `cover01-bierstadt-merced-river-yosemite-valley.jpg` | Merced River, Yosemite Valley (1866) | Albert Bierstadt | The Metropolitan Museum of Art | https://www.metmuseum.org/art/collection/search/10150 | public domain |

## Faces (avatars)

Faces live in `samples/faces/` and become `IMG.av1`, `IMG.av2`, `IMG.av4`, `IMG.av6` (Lena and Diego have no photo: their avatar shows initials).

| File | Key | Person | Source | Rights |
|---|---|---|---|---|
| `mina.jpg` | `av1` | Mina Park | randomuser.me, women/60 | **No clear licence: to replace** |
| `kofi.jpg` | `av2` | Kofi Mensah | randomuser.me, men/54 | **No clear licence: to replace** |
| `sora.jpg` | `av4` | Sora Tanaka | randomuser.me, men/90 | **No clear licence: to replace** |
| `amara.jpg` | `av6` | Amara Obi | randomuser.me, women/36 | **No clear licence: to replace** |

**To fix (2026-12-12):** these four faces came from randomuser.me before rule 28 existed. They break rule 28. Ask the designer to replace them with free-licence faces (same file names), then run `python3 rough/make-samples.py` and build.

When avatars need real faces:

- Use only a free-licence source (for example the Unsplash License or CC0).
- Write the source, the link and the licence in a row here, like the artworks above.
- Never use randomuser.me or any other site without a clear licence.
