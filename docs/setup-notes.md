# Set-up notes (Artly)

Hand-off for the set-up in `docs/setup.md`, so a new chat can go on from here. Delete this file after the first version is tagged.

## The product
- Case study, not a real launch. Name: **Artly**.
- A social app for artists, like X and Threads. Artists post art for free. People follow, like and comment.
- An artist can open a paid subscription. Fans pay for extra posts.
- Reference pictures: `docs/references/` (read its README first, not the pictures).

## Where we are (2026-12-06)
- [x] 1. Name
- [x] 2. Rough screens: 5 are made and the look is picked (see below). More screens come later: search, subscribe, subscription reviews, open a subscription, creator area, and the profile's Subscribers / About / Reviews tabs.
- [x] 3 + 4. Foundation tokens: DONE on 2026-12-06, each part approved by the designer (see "Foundation tokens" below). Primitive and Semantic layers only.
- [ ] 5. Adapt starter parts: **started on 2026-12-06 with the Home page** (9 parts: Avatar, Button, Icon button, Action pill, Badge, Header tabs, Media, Nav bar, Post). Only main and reusable parts go in the storybook. The designer approves a list of parts per screen before they are built. The Component layer in `tokens/tokens.js` is still the template's starter set.
- [ ] 6. Replace example page (later)
- [ ] 7. Rebuild first screens from tokens and compare with `rough/`
- [ ] 8. Check every name and value with the designer
- [ ] 9. First version. Git and deploy (2026-12-07): everything is committed on `main` and pushed to the new repo https://github.com/yannaing24/artly-design (remote `origin`; the template is the remote `template`). The built pages are live on Vercel: https://artly-design.vercel.app (project `artly-design`; deployed by hand with `npx vercel deploy --prod --yes` from a temp folder that holds the files of `dist/` and a small `index.html`; it does not update by itself). GitHub Pages was used first and removed the same day, as the designer asked. Branches (designer, 2026-12-07): `main` is for developers and stays clean; `uat` is where we work and can do what we want; each new feature gets its own branch. `uat` was made from `main` on 2026-12-07 and is the branch to work on. Still open: no site for `uat` yet (only `main` is on Vercel), no version tag, no fresh git history.

## Foundation tokens (in `tokens/tokens.js`, all approved)
- Platforms: **phone only** (no hovered state, taps at least 44). **Dark only**: light and dark hold the same value.
- Brand: custom violet scale `brand.50` to `brand.950`. `brand.600` = #5947F4 is the brand color.
- Gray: Tailwind **zinc** (the designer picked it over plain neutral). The scale is named `zinc`.
- Page: `surface.default` = `page.night` (#04020D). **The designer renamed `surface.base` to `surface.default`** everywhere; noted in `docs/naming-system.md` as a newer rule.
- Surfaces, text, lines: overlay zinc.900; text white / zinc.400 / zinc.500 (muted is 4.3 to 1: hints and idle labels only); brand text brand.400; borders zinc.900 / 800 / 500.
- Actions: brand strong 600, pressed 700, disabled zinc.800. Brand subtle 950, pressed and active 900. Neutral subtle zinc.900, pressed and active 800. New `action.neutral.strong` (white button): white, pressed zinc.200, label `text.inverse`.
- Text on a soft fill is the light `text.onSubtle` (the designer chose the rule over violet text on soft violet).
- Extra colors: like = `plt.rose.strong.1` (rose.500; soft fill = the same at 16%, set in the part). Stars = `plt.amber.strong.1` (amber.400). Glow top = `plt.violet.strong.1` (brand.500). Feedback scales unchanged (Tailwind green, red, amber, blue).
- Type: Inter for display and body. 8 styles: heading.lg 24, heading.md 22, title.md 17, body.lg 16, body.md 15, label.md 14, label.sm 13, caption 12. No display style.
- Corners: control fully round, container 20, overlay 24, full. Page padding 16, gap 12.
- Other: `stroke.default` 1px, `stroke.strong` 2px, `size.icon.sm/md/lg` 16/20/24, `gradient.glow`, `shadow.glow`.
- The proposals with swatches and contrast numbers: `rough/proposal.html` (made by `rough/make-proposal.py`).

### Fixed on the same day (the designer said yes to each)
- `engine/tokens-json.js` now also exports stroke, icon size, shadow and gradient tokens (239 tokens in `dist/tokens.json`).
- The storybook and screen sheet heads now load Inter.
- The rough screens now use the token values everywhere: colors, Inter, 20 px card corner, icon sizes 16 / 20 / 24, and the glow drawn like `gradient.glow` + `shadow.glow`. Inter is a little wider than the system font, so a few lines wrap differently.

### Still open
- **Home parts approved for the storybook (2026-12-06), being built by a subagent:** Empty state and Progress row as new parts; Media gets the "three or more pictures" row; Post gets text only, loading, reposted and saved; Action pill gets "reposted" (soft violet); Icon button gets an "on" state; List item gets a "danger" look; the New posts pill is a small Button with an avatar stack (no new part). The Picture viewer is a page (`HOME-17`), not a part.
- **REMINDER the designer asked for (2026-12-06), still valid for the Post, New post and Subscribe screens:** the Home flows are a test. New parts in them are only drafts on the screen sheet (`pages/01-drafts.js`, `.dr-` styles), not in the storybook. **When the designer confirms the flows at the end, remind them to add those draft parts to the storybook as real components.** The list of drafts is the table "Draft parts" in `docs/features/README.md`.
- **Chip pressed state (marked by the designer on 2026-12-06, fix later, do NOT change yet):** the chip's pressed state should show a color. Today `chip.bg.default` is `surface.overlay` and `chip.bg.pressed` is `action.neutral.subtle.default`; both are zinc.900 in the dark theme, so pressing shows nothing. The designer's idea for the fix, "if we need to do it": no background color in the default state, and a pressed color taken from the neutral actions (`action.neutral.subtle.pressed`, zinc.800). This fits the rule in `docs/naming-system.md` section 4 (no fill at rest, states from `action.neutral.subtle.*`). Ask the designer before doing it.
- The Home corner light is not a token (the engine only holds straight gradients).
- Profile grid tiles are 14 px round: must become 12 or 16 when built.
- The active nav tab #272345 is not on any scale: decide its token when the nav is built.
- Some small icons on the rough screens have odd sizes set per screen (11 to 17 px): sort out with the components.
- The proposal sheet is still on the canvas as a record (the designer did not ask to remove it).

## The rough screens (`rough/`)
- Open `rough/index.html`: a canvas with the 5 screens (drag to move, pinch or Ctrl + scroll to zoom, keys + - 0 1, double-click a screen to scroll inside it). No toolbar: the designer asked to remove it.
- Screens: `01-home.html`, `02-post.html`, `03-new-post.html`, `05-profile.html`, `08-notifications.html`. Markup examples: `kit.html`.
- Shared look: `shared.css` (raw values, no tokens). Shared code: `shared.js`. Icons: `icons.js`, made by `make-icons.py` from Remix Icon v4.9.1. Sample art: `art/`, made by `make-art.py`.
- `load.js` loads the shared files with a fresh address each time. The designer's browser kept old copies of CSS and JS, and a change looked "not done" because of that.
- Take a picture: `rough/shot.sh <page.html> <out.png>`. Check changes by measuring pixels (sips to BMP, then Python) to save tokens, not by looking at many pictures.
- To test an idea: add a row to `ROWS` in `index.html` under the screens (variants side by side), let the designer pick, then delete the other tries.

## The picked look (all values are in `rough/shared.css`)
- Dark only so far. Phone screen 390 x 844.
- Page `#04020D` (near-black with a little violet). Surfaces neutral gray: `#141414`, `#222222`. Line `#1C1C1C` (almost invisible on the page: fine so far).
- Text `#FFFFFF`, second `#A1A1A1`, third `#6B6B6B`.
- Accent violet `#8C7BFF` (links, tags, badge, switches, dots), soft `rgba(113,95,252,.22)`. Main button fill `#5947F4` with white text.
- Like stays red-pink `#FF4D6A`, no glow (a purple like was tried and dropped). Star `#FFC53D`.
- Nav: floating pill bar, neutral `#141414`. Only the active tab is purple `#272345`.
- Glow: the "add post" button glows (fill `#715FFC` to `#5947F4`, light edge, violet glow; variables `--glow-fill`, `--glow-shadow`; class `.glowbtn` is ready). Planned for later with the same glow: the Subscribe button, and a border on some avatars.
- Home has a soft violet light in the top right corner (`.glowtop`): spreads along the top to about the middle, short tail down the right edge. Stronger and wider lights were "too much". No dots.
- Type: system font for now (no font picked). Sizes in use: 28 was too big for the main tabs, they are 22/28 bold; titles 24/30; body 15/21; names 15 semibold; meta 14; small 13 and 12.
- Radius: pictures 20, cards 22, tiles 14, pills and buttons fully round. Avatars round: 32 in feed and post, 40 in notifications, 92 on the profile.
- Icons: Remix Icon, line by default, filled for active or "on" states.

## Decisions per screen
- Home: no avatar in the header (it is in the nav). Tabs "For you / Following".
- Post: every avatar 32 px. Art is cropped square so caption and actions fit.
- New post: no avatar or name. No tag picker: tags are typed in the text as #words. "Who can see this" is a settings row (value "Everyone"), above "Allow comments".
- Artist profile: Follow sits right of the avatar. No bottom bar and no Subscribe button here: Subscribe goes under the Subscribers tab. Tabs: Posts, Subscribers, About, Reviews. Posts is a 3-column grid. Style labels (Fantasy, Digital) belong to About.
- Notifications: OK as it is. Title is 22 px like the Home tabs.

## Open points
- Rating page (reference 04): suggested use is subscription reviews (the profile's Reviews tab, the subscribe flow, the creator area). The designer has not said yes or no.
- Is the app phone only? Is there a light theme? Not asked yet (naming-system section 7, questions 2 and 3).

## How the designer likes to work
- Replies in short, simple English.
- Ask before doing bigger steps. For several changes: short plan first, then wait for a yes (template rule 8).
- Effects should be subtle. First tries of the light and the glow were "too much".
- **Always use subagents** for building and editing (the designer said so on 2026-12-06). Agents that edit the same shared files (`tokens/tokens.js`, `engine/app.css`) must not run at the same time.
- The designer checks the result by hand in the browser.
- Switch (starter part): the knob is white on and off (`switch.on.knob` and `switch.off.knob` point to `icon.onColor`). Asked by the designer after seeing the storybook, where it was dark.

## Knowledge base
- Since 2026-12-06 every screen or feature has a file in `docs/features/` (rule 10 in `CLAUDE.md`, template `docs/templates/FEATURE.md`). The 5 rough screens and the look already have theirs. Update the file and its log with every change.
