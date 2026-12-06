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
  notes:{color:"Each kind has a fill and a text token: tag.neutral, tag.brand.",spacing:"4 above and below, 8 at the sides (tag.padding).",type:"type.caption.",radius:"Fully round (radius.full)."},
  gallery:()=>kv("Kinds",`<div class="kr">${["neutral","brand"].map(k=>kl(cap(k),tag(k,cap(k)))).join("")}</div>`)};
```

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
 s:["Settings","Inner page · follows the theme",`<div class="sc ui light themed"${t({bg:"surface.base",fg:"text.default"})}>${sb("text.default")}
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
CHANGES.push({"v":"0.2.0","kind":"changed","page":"button","area":"spacing","token":"button.padding.x","before":"unit.5","after":"unit.4","what":"Buttons are a little narrower."});
CHANGES.push({"v":"0.2.0","kind":"new","screen":"SET-01","what":"New screen: settings."});
```

- `kind`: `new`, `changed` or `fixed`. Use `page` (storybook menu id) for a part, `screen` (screen ID) for a screen.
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
