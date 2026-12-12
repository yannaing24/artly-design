# Onboarding

| | |
|---|---|
| **Status** | Look confirmed by the designer (2026-12-07). Free mock screens `ONB-01` to `ONB-04` stay "Draft" on the sheet until a ticket approves them. The 13 new pieces are kept at UI level (2026-12-07): not components, not in the storybook |
| **Screens** | `ONB-01` splash, `ONB-02` slide 1, `ONB-03` slide 2, `ONB-04` slide 3. No other ideas or tries are on the sheet now |
| **Last change** | 2026-12-07 |

## Purpose
The first thing a new user sees: a splash and three short slides that say what Artly is. The same screens become the Play Store and App Store pictures.

## Concept
"Color and play": a deep violet color field on the top two thirds of each slide (slide 2 leans to rose, slide 3 to amber), real paintings big and playful (fanned like cards, in an arch, on a tilted card), light violet rings, squiggles and stars, die-cut stickers (pencil, sparkle, heart, comment). A huge left headline (48) with one word on a tilted color pill, one short line, a pill progress and a white round Next. The splash is the whole screen violet with "Artly" big and white. The headline and the line are big, so they read well in a store picture.
Onboarding highlights sharing, talking and community. It does not talk about money or earning.

## Who uses it
A new user, on the very first open, before sign up. Store visitors see the same screens as pictures.

## User flow
1. The user opens the app for the first time: the splash (`ONB-01`) shows for about 1.5 s.
2. Slide 1, "Share your art" (`ONB-02`). Swipe or the round Next.
3. Slide 2, "Find artists you love" (`ONB-03`). Swipe or Next.
4. Slide 3, "Talk art together" (`ONB-04`). Get started goes to sign up (not designed).
5. Skip, on slides 1 and 2, also goes to sign up. Slide 3 has no Skip: it would do the same as Get started.

## What is on the screen
- **Splash (`ONB-01`):** the whole screen violet, big light rings, a squiggle, stickers (sparkle, heart, pencil), "Artly" at 88 in white (a placeholder) and one line "Art, artists and their fans".
- **Top of each slide:** "Artly" in white at the left, Skip (the secondary Button) at the right.
- **Slide 1 (`ONB-02`):** five paintings fanned like a hand of cards on a big light ring, a squiggle, stars, a pencil and a sparkle sticker. Violet mood.
- **Slide 2 (`ONB-03`):** one painting (Redon) in an arch, three artists on a dashed orbit, a Follow chip (Sora), rose hearts. Rose mood.
- **Slide 3 (`ONB-04`):** one painting (Monet's wheat stacks) on an amber sun, three comment bubbles around it like a chat ("The light here is unreal", "What brush did you use?", and the reply "A flat one, size 12!"), each with a small avatar and hearts, a rose heart and a comment sticker, and a white chip "12 artists are talking". Amber mood.
- **Bottom of each slide:** a huge two-line headline with one word on a tilted pill (violet, rose, amber), one short line, the pill progress, then the white round Next, or Get started (the glow Button) on slide 3.

## Rules and states
- Onboarding highlights sharing, talking and community. It does not talk about money or earning (designer, 2026-12-07).
- Free mock: the pieces kept at UI level (their `data-ui` names) are Color field, Shape, Sticker, Card fan, Arch picture, Artist bubble, Artist chip, Crowd chip, Comment bubble, Wordmark (placeholder), Highlight headline, Pill progress, Round next button. They are not components: only the onboarding slides use them (designer, 2026-12-07; the storybook page "Kept at UI level", entry "Onboarding pieces"). Real parts: Button (secondary Skip, white Follow, glow Get started), Avatar.
- The chips and the comment bubbles are only pictures: nothing on them can be tapped.
- No tokens were added. The moods and pills use the accent tokens (violet, rose, amber).

## Open questions
- Store picture sizes: the screens are 390 x 844. The stores ask for other frames (for example 1290 x 2796 on the App Store, and a free shape on the Play Store). Do we add a caption band or a device frame around them?
- The real logo: the name on the splash and at the top of the slides is a placeholder.
- There is no brush icon in `tokens/icons.js`: the "brush" sticker is the Remix pencil. Add Remix `brush` later?
- What shows on later opens (splash, then Home or sign up)? Not designed.
- Closed (2026-12-07): the 40 headline and the Plan card of the first slides are gone with those slides. Skip on the last slide: there is none now.
- Closed (2026-12-07): every onboarding piece is UI level. Pill progress is not a part "Page dots", the Round next button is not a new look of Icon button, the Sticker is not a part. The 48 headline (line 50) stays a size of the slides, not a text style.

## Files
- Sheet page: `pages/60-onboarding.js` (box "Onboarding": the line). The screens `ONB-01` to `ONB-04`: `pages/63-onboarding-c.js` (the splash is `onbcSplash()`). Layout: the `.onbc-` block in `engine/app.css`.
- Change notes: `changes/0.2.0-onboarding.js` (`ONB-01` to `ONB-04`, "New").
- Kept at UI level: the entry "Onboarding pieces" in `components/90-kept-at-ui-level.js` (storybook page "Kept at UI level"); its change note `changes/0.2.0-onboarding-kept.js` (the page shows "Changed").
- Reference: `docs/references/07-onboarding-reference.png`.

## Log
| Date | What changed or was decided | Why |
|---|---|---|
| 2026-12-07 | First free mock: splash and three slides (`ONB-01` to `ONB-04`) in one line on a new sheet page "Onboarding". Real paintings on tilted cards, name tags, stickers, a torn band; Next and Get started at the bottom. Notes 0.2.0, so the screens show "New" | The designer: "We will make a few screens for onboarding, 2 to 3 slides maximum. We won't do the registration, just the onboarding UI, like a splash screen. I need those for the Play Store and App Store screenshots." and "Do only mock UIs, freely ... but in our own theme." |
| 2026-12-07 | Variant B "poster" (`ONB-21` splash, `ONB-22` to `ONB-24` slides) in a brainstorm group of the box, marked "Variant B"; `ONB-01` to `ONB-04` stay, marked "Now". Each screen is one painting over the whole screen (Hokusai wave, Gifford, Redon, Kandinsky) fading into the page, a giant left headline (54) with a violet brush line under one word, story bars and a glass Skip, one accent per slide (museum label, artist row with "+2,400 artists", the Plan card in a glow with a "+$5" sticker), a white round Next and the glow Get started. Drafts only, code in `pages/62-onboarding-b.js`, notes in `changes/0.2.0-onboarding-b.js` | The designer called ONB-01 to ONB-04 "boring": small pictures in a band, half the screen empty, a quiet headline, a plain Next. These screens are also the store pictures, so they must grab attention |
| 2026-12-07 | Variant A "big collage" (`ONB-11` splash, `ONB-12` to `ONB-14` slides) in a brainstorm group of the box, marked "Variant A"; `ONB-01` to `ONB-04` marked "Now". The art fills about two thirds of the screen: big photo prints with thick light borders on a torn soft violet paper, big die-cut stickers, bold name tags, a 44 left headline, Next as the white Button, Get started as the glow Button; the splash puts the wordmark (64) on a torn paper badge with paintings peeking in. Drafts only, code in `pages/61-onboarding-a.js`, notes in `changes/0.2.0-onboarding-a.js` | The designer called ONB-01 to ONB-04 "boring". These screens are also the store pictures, so they must grab attention |
| 2026-12-07 | Variant C "color and play" (`ONB-31` splash, `ONB-32` to `ONB-34` slides) in a brainstorm group of the box, marked "Variant C". A deep violet color field on the top of each slide (slide 2 with a rose glow, slide 3 with an amber sun), five paintings fanned like cards, one painting in an arch with artists on a dashed orbit and a Follow chip, the Plan card with "+$5" and a "+128 fans" chip; light violet rings, squiggles and stars; a huge left headline (48) with one word on a tilted pill; Artly and Skip at the top, a pill progress and a white round Next (64) at the bottom, the glow Get started on the last slide (no Skip there). The splash is the whole screen violet with "Artly" at 88 and stickers. Drafts only, code in `pages/63-onboarding-c.js`, notes in `changes/0.2.0-onboarding-c.js` | The designer's word for ONB-01 to ONB-04: "boring". Variant C tries strong brand color and play, for the store pictures too |
| 2026-12-07 | Variant C is now the main onboarding: `ONB-01` to `ONB-04` show its splash and slides (the IDs stay; `ONB-31` to `ONB-34` are gone, and so are the first drawings of `ONB-01` to `ONB-04` and their `.onb-` styles). New slide 3 `ONB-04` "Talk art together": artists' comments around one painting (Monet's wheat stacks), a reply, hearts, "12 artists are talking". One other idea for slide 3, `ONB-45` "Find your people" (circles of artists by style, a Join chip), in a brainstorm group "Slide 3: other idea" beside `ONB-04` ("Now" / "Option B"). Variants A and B moved to the side as "Earlier try A: big collage (draft)" and "Earlier try B: poster (draft)". New rule: onboarding highlights sharing, talking and community, never money | The designer: "For onboarding, I prefer variant C. But I don't like the last page, slide number three. I don't mean the UI. I don't like the concept of 'earn from your fans', because we shouldn't emphasize this. We should emphasize only sharing, communicating, communities. Those things should be highlighted. So let's replace slide number three with something else." and "You can move variant A and variant B to the side as drafts." |
| 2026-12-07 | Three new splash ideas in the same look, in a brainstorm group "Splash: new ideas" beside `ONB-01` ("Now"): `ONB-41` "Splash A" (the name huge, each letter cut out of a painting with a white sticker edge, "Share art. Talk art.", three cards rising from the bottom), `ONB-42` "Splash B" (a tilted wall of small paintings under a violet wash that fades to the page, a few in full color, loading dots), `ONB-43` "Splash C" (the name in a burst of stickers: palette, brush, heart, star, speech bubble, sparkle, two paintings and three artists, faint rays). New sizes for the mock: 156 (art name), 96 (name). New sticker drawings: palette and brush. Drafts only, code in `pages/64-onboarding-splash.js` (`.onbs-` styles), notes in `changes/0.2.0-onboarding-splash.js` | The designer: "For onboarding, I prefer variant C. And for the splash screen, could you please make some new variations of that one?" The weak spot of the splash: its bottom half is a bit empty |
| 2026-12-07 | Look confirmed. Removed everything else from the Onboarding page: the group "Slide 3: other idea" (`ONB-45`), "Splash: new ideas" (`ONB-41` to `ONB-43`), "Earlier try A: big collage" (`ONB-11` to `ONB-14`) and "Earlier try B: poster" (`ONB-21` to `ONB-24`), with their "Now" marks, code (`pages/61-onboarding-a.js`, `62-onboarding-b.js`, `64-onboarding-splash.js`, the `ONB-45` pieces Community circle and Join chip), styles (`.onb-`, `.onba-`, `.onbb-`, `.onbs-`) and change notes. `ONB-01` to `ONB-04` look the same and stay "Draft" with "New" | The designer, looking at `ONB-01` to `ONB-04`: "Final confirmation, let it be. Remove others." Approval still goes through a ticket |
| 2026-12-07 | New box "New components for Onboarding" beside the box: 13 draft cards (each piece drawn on its own with the same draw function, one line, one or two screens, a suggestion), then "Already real" (Button, Avatar) and four questions. Suggestions: Pill progress becomes a part "Page dots"; Round next button a white look of Icon button (size 64); the other pieces stay at UI level, as only onboarding uses them. Removed unused options from the draft functions (a default color of Shape, default avatars of Crowd chip, a default layer of the single card, a comment with no hearts). `ONB-01` to `ONB-04` look the same | The designer: "Yes, make a new components box for onboarding and analytics. You can remove unused optional variants from them." |
| 2026-12-07 | The 13 onboarding pieces are kept at UI level: on `ONB-01` to `ONB-04` each `data-draft` mark became `data-ui` with the same name (the screens look the same). Removed the box "New components for Onboarding" (`pages/65-onboarding-components.js`). New grouped entry "Onboarding pieces" on the storybook page "Kept at UI level" (note 0.2.0, "Changed"). Closed the questions on Page dots, the Round next look, the 48 headline (stays a size of the slides, not a text style) and the Sticker | The designer: "I think every new component from the onboarding is just for UI level. So you can just delete everything here." |
