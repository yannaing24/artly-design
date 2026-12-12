# How to add a part, a page or a change note

Copy an example, change the names, run `python3 build.py`. The build stops with a clear message if a token name is unknown or a screen ID is used twice.

## A new component: `components/NN-name.js`

The number sets the menu order: 10s atoms, 40s molecules, 70s organisms. Example: `components/18-tag.js`.

```js
/* Tag (Atoms). */
COMPS.push("tag");
const tag=(kind,s)=>`<span class="tag" data-c="Tag"${t({bg:`tag.${kind}.bg`,fg:`tag.${kind}.text`})}>${s}</span>`;
KIT.push(["Tag","A small label for a topic: neutral or brand.",()=>`<div class="kr">${tag("neutral","Art")}${tag("brand","New")}</div>`]);
PAGES.tag={level:"Atoms",title:"Tag",desc:kitDesc("Tag"),on:()=>null,
  props:[{k:"kind",label:"Kind",opts:["neutral","brand"]}],
  render:p=>tag(p.kind,"Art"),states:[],
  usage:["Neutral: a plain topic, like Art.","Brand: a topic to stand out, like New.","Keep it to one short word."],
  gallery:()=>kv("Kinds",`<div class="kr">${["neutral","brand"].map(k=>kl(cap(k),tag(k,cap(k)))).join("")}</div>`)};
```

- `desc` (from the kit entry): one short, easy line on what the part is. No token names.
- `usage`: 2 to 5 short, easy lines on when and how to use it. Lead with the variant ("Brand: ..."). No token names, colors or px: the token tables show those. It shows in a gray Usage box under each preview.

Then, in other files (small, exact edits only):

- **Tokens** in `tokens/tokens.js`: color tokens in `COMP` (each points to a role token, never a raw color), spacing in `CSP` (points to `unit.*`), and the name in `COMPINFO` (`tag:["Tag"]`).
  ```js
  "tag.neutral.bg":"action.neutral.subtle.default","tag.neutral.text":"text.onSubtle",
  "tag.padding.x":"unit.2","tag.padding.y":"unit.1",
  ```
- **Style** in `engine/app.css`: one short line, CSS variables only.
  ```css
  .tag{display:inline-flex;padding:var(--tag-padding-y) var(--tag-padding-x);border-radius:var(--radius-full);font-size:var(--type-caption)}
  ```
- **Change note** in `changes/` (see below), so the part shows "New".

## A new sheet page: `pages/NN-page.js`

The number sets the order on the sheet. Example: `pages/20-settings.js`.

```js
/* Sheet page "Settings": the settings screens. */
SHEET.push({id:"settings",title:"Settings",sub:"Change notifications and privacy.",screens:[
{id:"SET-01",status:"Draft",notes:[
  "A switch saves at once. There is no save button.",
  "Sign out asks first (SET-02)."],
 s:["Settings","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.default",fg:"text.default"})}>${sb("text.default")}
 ${topbar("Settings","back","")}
 ${seclbl("Notifications")}<div class="pad">${card(li("bell","Push notifications","",sw(1)),0)}</div>
 <div class="pad stack">${btn("ghost","Sign out")}</div>
 <div class="dock">${navbar(3)}</div></div>`]}]});
```

- `id` must be new on the whole sheet. Use one prefix per feature (`SET-01`, `SET-02`).
- `notes`: 1 to 4 short lines, only what a developer cannot see (what a tap does, a rule, an edge case).
- Build screens from parts only. No hex values: a color comes through `t()` or `ic()`.
- Update the feature file in `docs/features/` in the same commit.

## A change note: `changes/*.js`

One file per feature, like `changes/0.2.0-settings.js`. One line per change. The fields are explained at the top of `engine/release-start.js`.

```js
/* Change notes of Settings, version 0.2.0. */
CHANGES.push({"v":"0.2.0","kind":"new","page":"tag","what":"New part: a small label for a topic."});
CHANGES.push({"v":"0.2.0","kind":"changed","page":"button","area":"spacing","token":"button.md.padding.x","before":"unit.5","after":"unit.4","what":"Primary: a little narrower."});
CHANGES.push({"v":"0.2.0","kind":"new","screen":"SET-01","what":"New screen: settings."});
```

- `kind`: `new`, `changed` or `fixed`. Use `page` (storybook menu id) for a part, `screen` (screen ID) for a screen.
- `what`: one short line in easy English. **Name the variant or state first** when the change is about one: `"Ghost: no fill until it is pressed."`, `"New kind: dot."`, `"Disabled: lighter text."`. Then the badge, the What changed box and the Show link go to that variant. A new part needs no variant: it marks every one.
- Every change-log line gets a **Show** link that jumps to the place and lights it up: the token row (`token`), else the variant block, else the state rows it names. The build warns when a note points nowhere (unknown page or screen, or a change that names no variant, state or token).
- While the version is in review, the part page shows the note in a **What changed** box under the preview, in the badge color (New, Changed or Fixed), only on the variant it names. After the release the box goes away by itself; Usage stays.
- `v`: the version it comes in. Until that version is in `release/versions.js`, it shows as "In review".

## Helpers

| Helper | Where | What it does |
|---|---|---|
| `t({bg,fg,bd,ln},extra)` | `tokens/tokens.js` | Writes the `style` and the `data-t` token label. Keys: `bg` fill, `fg` text, `bd` border, `ln` line. Add `@16` for a see-through color: `"plt.red.subtle.1@16"`. |
| `ic(name,token,cls)` | `tokens/tokens.js` | Draws an icon from `tokens/icons.js` in a color token. |
| `data-c="Name"` | in the markup | Marks the root of a part, so the storybook and the sheet can name it and link to its page. |
| `COMPS`, `KIT`, `PAGES` | `components/` | Menu list, kit entry, storybook page. |
| `kitDesc(name)` | `engine/story/pages-start.js` | The page text, taken from the kit entry. |
| `kv(title,html)`, `kl(label,html)`, `states(f,list)`, `cap(s)`, `STS` | `components/00-shared.js` | Gallery rows, small labels, one item per state, capitalize, the states list. |
| `sb(token)`, `seclbl(text)` | `pages/00-shared.js` | Status bar, section label. |
| `SHEET` | `pages/00-shared.js` | The list of sheet pages. |
| `btn(kind,label,state,x,cls)` | `components/11-button.js` | Button. |
| `ibtn(icon,state)` | `components/12-iconbutton.js` | Icon button. |
| `badge(kind,text)` | `components/13-badge.js` | Badge. |
| `chip(text,state)`, `chips(list,on)` | `components/14-chip.js` | Chip, a row of chips. |
| `avatar(text,size,photo)` | `components/15-avatar.js` | Avatar. Initials when there is no photo. |
| `sw(on)`, `cbox(on)` | `components/16-switch.js`, `17-checkbox.js` | Switch, checkbox. |
| `li(icon,title,sub,trail,state)` | `components/41-listitem.js` | List item. |
| `topbar(title,left,right)`, `navbar(active)` | `components/42-topbar.js`, `43-navbar.js` | Top bar, nav bar. |
| `card(inner,pad,x)` | `components/71-card.js` | Card. |

## Page options in a component's storybook entry

| Option | What it does |
|---|---|
| `sample:1` | The option only changes sample content (text, picture). It is a picker, not its own variant block. |
| `when:[…]` | The option belongs to some variants only. |
| `data-focus` | Marks one piece of a part, so pointers and tables show only that piece. |

## Sheet pages, changes, ideas and developer notes (`pages/`)

- Each box is its own page (canvas) on the sheet. A "New components" box sits on its feature's page with `beside:"<feature id>"`.
- To mark a screen new or changed, add a line to `changes/` with `screen:"ID"`, like `CHANGES.push({v:"0.2.0",kind:"changed",screen:"EX-04",what:"One line."})`. The badge, the Changes switch and its list all read it.
- "Just brainstorming" variants: a group with `ideas:true`, its screens with status "Idea". `from:"EX-04"` shows the current screen beside them. Rough pieces on idea screens stay there: no sample card, no storybook page, until the designer says yes.
- When a part reaches the storybook, move it in the box from `samples` to `built`: 1 to 4 short developer notes and 1 or 2 screens where it is seen best.
- Mark a draft on its screen: `data-draft="Name"` for a new part, `data-changed="Part"` for a part we have that is drawn changed (card tag "Changed part"), `data-kind` / `data-look` for a new kind or look.
- Every card needs a sample with **one suggestion** and a one-line why:
  ```js
  "Top bar":{why:"Notifications needs a text action on the right.",draw:()=>topbarText("Notifications","back","Mark all read"),suggest:"New variant of Top bar"}
  ```
  `suggest` is one of: `Make a component`, `New variant of [part]`, `Change [part] for everyone`, `Keep at UI level`. No suggestion stops the build.
- Page "New components (review)" (`pages/90-review.js`) gathers every card of every feature by itself, with a summary grouped by suggestion. Nothing to add there by hand.
- A section with a screen that is not "Ready" is blue with a NEW chip (ideas do not count). Set the screens to `status:"Ready"` when approved and it turns gray.
- Pieces kept inside screens go in the box's `parts.ui` as `[name, reason]`. The format is written at the top of `pages/00-shared.js`.

## Storybook: kept pieces, Playground and Inspect, copy

- To keep a piece at UI level, add one entry to `KEPT` in `components/90-kept-at-ui-level.js`: `name`, `date`, `what`, `why`, `screens`, `later`, optional `near` (the part page that should point to it) and `draw` (draw it from real parts, the same markup the screen uses). It shows under Not components → Kept at UI level.
- Playground mode plays a part's `pressed` state, or a pair of states (on/off, default/selected). For more, add `play:{tap, press, when}` to the page (see the top of `engine/story/story.js`).
- Inspect mode needs nothing extra: hover a piece to see its tokens, click to pin, Esc to let go.
- Token names copy on click everywhere. To make other text copyable, give it `data-copy`, or `data-copy="text to copy"`. Nothing inside a drawn part copies.
- Overlay parts (bottom sheet, dialog, toast) show only the dim layer and the part. Put `.sb-dim` on the dim layer, with the percentage read from the scrim token.

## Sample pictures (`samples/`)

- Screens use pictures as `IMG.art01`, `IMG.cover01`, avatars as `IMG.av1` and so on, and people from `PEOPLE` (all in `components/01-samples.js`).
- Real public-domain artworks live in `samples/art/`, faces in `samples/faces/`, with source and licence of each in `samples/SOURCES.md`.
- **Artly:** `python3 -I rough/make-samples.py` makes `components/01-samples.js` from them (and `IMGSHAPE`, the shape of each picture). To add one: put the JPG (at most 800 px) in `samples/art/`, add its row to `SOURCES.md`, add its key to `PICS` and `REAL` (or `PHOTOS` for a face) in that script, run it, then build.
- The four faces now in `samples/faces/` come from randomuser.me, from before rule 28: they are to replace (see `samples/SOURCES.md`).
- Faces for avatars only from a free-licence source, with the source written down. Never randomuser.me or other unlicensed sites.
