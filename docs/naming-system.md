# Token naming system

The rules for setting up the design tokens of a new app. Written for people and for AI agents.

A good token name tells you where to use it. If you can read one name, you can read all the others. When a rule does not fit a case, do not go around it quietly: say so and ask the designer.

Sources: the designer's article "A Token System for Humans and Agents", the review notes, the rule files (color, spacing and radius, typography, other foundations), and the token files of three demo apps: Cup (phone, football), Vamo (phone, rides), Parla (desktop web, contact center). Where these disagree, the newest decision wins. Those places are marked **Newer rule**.

---

## 1. The three layers

| Layer | What it holds | Light / dark | Example |
|---|---|---|---|
| **Primitive** | Raw values with no job yet: color scales, named palettes, the number list, font families | No | `blue.500`, `brand.300`, `unit.4`, `family.manrope` |
| **Semantic** (also called System) | Values with a job (a role). The only place where light and dark switch | Yes | `surface.default`, `action.brand.strong.default`, `text.onColor`, `radius.control`, `type.body.md` |
| **Component** | Tokens for one part, so it can be changed alone | No | `button.lime.bg.pressed`, `badge.green.bg`, `button.sm.padding.x` |

**In chat, always say the layer.** When you name a token, say which layer it is, in short words: **raw** (Primitive), **role** (Semantic) or **part** (Component). For example: "`violet.night` (raw) → `surface.base` (role) → `topBar.bg` (part)".

### What may point to what

**Component → Semantic → Primitive. Never skip a layer.**

| Rule | Detail |
|---|---|
| A component color token points to a Semantic token only | Never to a raw color. Never a hex value. |
| A Semantic token points to a Primitive token only | Never a hex value written in. |
| A component token never holds its own light and dark value | Light and dark live only in Semantic. If no Semantic token fits, look in Palette Semantic (`plt.*`) or ask. |
| A part never uses a Semantic token directly | Every color of every part is a component token, even when it only passes a Semantic token along. |
| Spacing is the one exception | A component spacing token points straight to the number list (`unit.*`). There is no Semantic spacing layer. |
| Typography lives in Semantic | `font.*` and `type.*`. No component tokens for type. |

**Newer rule (2026-12-01):** every part has its own color tokens. Older notes said "no component layer except palette parts". That is replaced.

### Two Semantic color groups

| Group | Members | For |
|---|---|---|
| **System** | `surface`, `action`, `text`, `icon`, `border` | The main parts of the UI, set at the start |
| **Palette** | `plt.[color].subtle.1–5`, `plt.[color].strong.1–5` | Extra colors for avatars, badges, charts and other colorful parts |

### Guard rails for agents

- If a part needs a color that no token gives, **ask first**. A person decides if it goes into the Palette group or the System group.
- **Do not add System tokens** (for example a fourth surface) without a person checking first. The AI once made `surface.sunken` for three parts; it was removed.
- Rules keep things consistent. How it looks is the designer's job. Always let a person check by eye.

---

## 2. How names are built

Names go from big to small, one step at a time. Words are joined with dots. Two words in one step are written as one camelCase word (`onColor`, `pillButton`, `maxWidth`).

### Primitive

| Kind | Pattern | Real examples |
|---|---|---|
| Raw colors | `[color].[step]` (full Tailwind palette, Tailwind names) | `zinc.950`, `blue.600`, `red.500` |
| Brand | `brand.[step]` | `brand.300` (Cup lime `#D4FF5A`), `brand.600` (Parla blue) |
| Feedback | `feedback.[success \| error \| warning \| info].[step]` | `feedback.error.500` |
| Extra brand colors | `secondary.[step]`, `tertiary.[step]` | Only when a product has them. Rare. |
| Single custom colors | `[color].[name]` or `[color].[step]` (say what the color is) | `violet.night`, `ink.950`, `coral.soft` |
| Number list | `unit.[n]`, one unit = 4 | `unit.1` = 4, `unit.4` = 16, `unit.0.5` = 2, `unit.full` |
| Font families | `family.[fontName]` | `family.manrope`, `family.geist`, `family.geistMono` |

**Raw names never say where a color is used.** A Primitive name says what the color *is* (`violet.night`, `ink.950`), never its job (`page.violet`, `button.blue`). The job lives only in the Semantic layer: the page background is `surface.base`, and it points to `violet.night`. If a raw name starts with a place or a part, rename it.

### Semantic: System colors

| Group | Pattern | Parts |
|---|---|---|
| `surface` | `surface.[role]` | 2 |
| `action` | `action.[role].[subtle \| strong].[state]` | 4 |
| `text` | `text.[role]` | 2 |
| `icon` | `icon.[role]` (same names as text) | 2 |
| `border` | `border.[role]` | 2 |

Surface, text, icon and border have no states, so their names are short. Action has a strength and a state.

**Reading one name:** `action.brand.strong.pressed`

| Part | Meaning |
|---|---|
| `action` | You can press it, or it has a state |
| `brand` | The role |
| `strong` | The strong color (`subtle` is the soft color) |
| `pressed` | The state |

**Surface** (backgrounds, no states, named by depth from the page up)

| Token | For |
|---|---|
| `surface.default` | The page. The lowest background. **Newer rule (2026-12-06):** this was `surface.base`; the designer renamed it |
| `surface.overlay` | Cards and panels on the page |
| `surface.float` | Things that float: modal, popover |
| `surface.brand` | A background in the brand color |
| `surface.inverse` | Dark in light mode, light in dark mode |

**Action** (anything you can press, or anything with a state)

| Role | For |
|---|---|
| `action.brand` | The main action color. Always there |
| `action.neutral` | The gray button, and the states of a button with no fill at rest |
| `action.danger` | Careful actions, like delete |
| `action.success` | Actions that confirm |
| `action.warning` | Actions that warn |
| `action.info` | Actions that give information |
| `action.secondary`, `action.tertiary` | Only when the brand has a second or third color |

Only `action.brand` is always there. Add other roles only when the UI needs them. Keep `action.success` and `action.brand` apart even when the values match: the job is different.

**Text** (text color)

| Token | For |
|---|---|
| `text.default` | Main text: headings, labels, body |
| `text.subtle` | Supporting text |
| `text.muted` | Softest text: hints, placeholders, disabled text (no separate disabled token) |
| `text.inverse` | Text on `surface.inverse` (and on `action.neutral.strong`) |
| `text.onColor` | Text on a strong fill |
| `text.onSubtle` | Text on a subtle fill |
| `text.brand`, `text.error`, `text.success` | Text in that color |
| `text.info` | Link color (comes from `feedback.info`, not brand) |

**Icon:** the same names as text (`icon.default`, `icon.muted`, `icon.onColor`, `icon.brand` …). Values are set on their own: a thin icon may need a bolder color than the text next to it. No `strong` level in text or icon.

**Border** (lines and borders)

| Token | For |
|---|---|
| `border.soft` | Soft lines, dividers |
| `border.default` | Normal borders |
| `border.strong` | Borders that must stand out |
| `border.inverse` | Same value as `surface.default`. Mainly the ring around stacked avatars |
| `border.onFilled` | A border on a colored background |

### Semantic: Palette

`plt.[color].[subtle | strong].[1–5]`

- `subtle` changes with the theme. `strong` stays strong in dark mode too.
- The number is only an order, not a meaning. There is no shared guide. Each part picks the step it needs.
- Never more than 5 steps. If a sixth seems needed, merge two steps that look almost the same.
- Add only the colors in use, and only `subtle` or `strong` if just one is used.
- Examples: `plt.zinc.subtle.3`, `plt.red.strong.2`, `plt.violet.strong.2`.

### Semantic: numbers and type

| Kind | Pattern | Real examples |
|---|---|---|
| Radius | `radius.[role]` | `radius.control`, `radius.container`, `radius.overlay`, `radius.full`, `radius.badge` (Parla, Vamo) |
| Font | `font.[role]` | `font.display`, `font.body`, `font.mono` |
| Text style | `type.[role].[size]`, twin `.strong` | `type.body.md`, `type.body.md.strong`, `type.label.sm`, `type.caption` |
| Gradient | `gradient.[purpose]`, states as last word | `gradient.ai`, `gradient.ai.hovered`, `gradient.ai.pressed` |

### Other foundations (names only, values per product)

| Kind | Pattern | Real examples |
|---|---|---|
| Viewport | `viewport.[setting]` | `viewport.breakpoint`, `viewport.columns`, `viewport.maxWidth` |
| Line width | `stroke.[level]` | `stroke.default` (1px), `stroke.strong` (2px) |
| Sizing | `size.icon.[size]`, `[part].[size].size` | `size.icon.sm`, `avatar.md.size` |
| Shadow | `shadow.[role]` (radius role words) | `shadow.overlay`, `shadow.container` |
| Stacking | `layer.[role]` | `layer.base`, `layer.sticky`, `layer.overlay`, `layer.toast` |

Nothing here has to exist. An app with no shadows has no shadow tokens. Motion tokens were dropped.

### Component: Object.Element.Modifier

`[object].[kind].[element].[state]`. Leave out any step that is not needed.

| Step | What | Examples |
|---|---|---|
| Object | The part, camelCase | `button`, `pillButton`, `tabChip` |
| Kind | A look, a size, or on/off. Comes right after the part | `button.lime`, `tabChip.deep`, `button.sm`, `toggle.on` |
| Element | The piece | `bg`, `text`, `icon`, `border`, `padding`, `gap`, `knob` |
| Modifier | The state. Always the last word | `default`, `pressed`, `hovered` |

| Shape | Example |
|---|---|
| No states, one look | `card.bg` |
| States, one look | `dayCell.bg.default` |
| No states, many looks | `badge.green.bg` |
| States, many looks | `button.lime.text.default` |
| Spacing | `button.sm.padding.x`, `card.padding`, `badge.gap` |

More rules:

- **Every state names its own token**, even when the value repeats (`tabChip.deep.text.pressed` → `text.light`, same as default).
- What belongs to a piece stays with that piece: `card.text.subtle`, `statsBlock.bar.home`, `heatmap.cell.3`.
- Kind words: use the design's own word (`lime`, `outline`). Use a job word when the color has a meaning (`presenceDot.online.bg`, not `presenceDot.green.bg`). Plain colors are fine when the color is only a label (`avatar.violet.bg`).
- Opacity lives inside the token: `tabChip.deep.bg.default` → `plt.zinc.strong.1` at 22%.
- One component with variants is one component set (Button with kind, content and state), not seven components.

Real component tokens:

| Token | Points to | App |
|---|---|---|
| `button.lime.bg.pressed` | `action.brand.strong.pressed` | Cup |
| `tag.live.bg` | `plt.red.strong.2` | Cup |
| `toggle.off.bg.hovered` | `action.neutral.subtle.hovered` | Parla |
| `toggle.on.knob.default` | `icon.onColor` | Parla |
| `button.sm.padding.x` | `unit.*` | Parla |

**Newer rule (2026-12-03):** the kind comes right after the part (`badge.green.bg`, `button.md.padding.x`). The article still shows the old order (`badge.bg.green`, `button.padding.x.md`).

### Do not use one name for two things

| Use | Not | Why |
|---|---|---|
| `type.*` (text style) | `text.*` | `text.*` is text color |
| `viewport` | `screen` | `screen` looks too much like `spacing` |
| `narrow / medium / wide` | `sm / md / lg` | `sm / md / lg` are component sizes |
| `stroke.*`, `size.icon` | `border.*`, `icon.*` | those are color tokens |
| `unit.*` | `spacing.*`, `size.*` | the list serves padding, gap, radius, sizes and line height |

---

## 3. Light and dark

- **The switch lives only in Semantic.** Token names never change. Only the Primitive they point to changes per mode.
- A component always uses the same token, so it does not know the theme changed.
- Modes are not only light and dark (for example a blue and a purple theme), but all of them live in Semantic.

| Token | Light | Dark |
|---|---|---|
| `action.brand.strong.default` | brand color | same |
| `text.onColor` | one value | same |
| `action.brand.subtle.default` | light color | dark color |
| `text.onSubtle` | dark text | light text |

Rules:

- **`strong` stays, `subtle` flips.** Strong fills (action and `plt`) keep their value in dark mode. Subtle fills change, so `text.onSubtle` changes with them.
- **On-color rule:** a strong fill takes `text.onColor`, a subtle fill takes `text.onSubtle`. Only these two. No per-role tokens like `text.onColor.danger`. The names say what the text sits on, not a color.
- **All strong action fills are one family:** all pale (dark text) or all deep (light text). If one fails, change the fill step, not the text. A pale brand (Vamo yellow, Cup lime) gets dark `text.onColor`.
- **`action.neutral.strong` is the one exception** (only when needed): a black button that flips with the theme. Its label is `text.inverse`.
- **Fixed tokens** stay the same in both modes: `text.light`, `text.dark`, `surface.[color]`, `surface.white`, `border.light`, strong palette steps. `light` / `dark` mean the color of the text, not the theme.
- **Color pages** (a page on `surface.[color]`, for example `surface.violet`) are not themes. A color page looks the same in light and dark. Every part on it uses fixed tokens. Text directly on the page color is `text.light` or `text.dark`. Add these fixed tokens one at a time, when a part needs one, and ask first.
- **Screen size works like a mode.** One token, one value per screen: `narrow`, `medium`, `wide`. There is no `page.narrow.padding.x`. `viewport.breakpoint` is one token with a value per screen (Parla: 0 / 768px / 1280px), and it is the only switch.
- **Designer's dark-mode taste (from the Parla review; still show it and ask):** a neutral charcoal gray with no blue (`zinc` was chosen); no glow: soft colored fills become gray in dark, color stays in text, icons and dots; strong colors one step deeper; lines one step softer.
- Never use opacity for states or to make text lighter. Use the state tokens and `text.subtle` / `text.muted`. The one exception: a see-through button shows its pressed state with more opacity on the same token.

---

## 4. States

| State | Meaning |
|---|---|
| `default` | At rest |
| `hovered` | Mouse over it. Web and desktop only |
| `pressed` | Being pressed |
| `active` | Chosen, on |
| `focus` | Keyboard focus |
| `disabled` | Off |

- **States decide the group.** If a part has states, it uses action tokens. If it has no states (label, progress bar, marker), it never uses an action token.
- **Anything you click uses an action token, never a surface token.**
- A button that should look like the surface under it has **no fill at rest** (no default token). Its states use `action.neutral.subtle.hovered / pressed / active / disabled`.
- A quiet button that needs its own fill (on a map, a picture) uses `action.neutral.subtle.default`.
- There is no `action.ghost` and no `action.plain`. **Newer rule (2026-12-01):** both were removed; only `action.neutral`.
- By default `bg` carries the states. Before building a part, ask if text, icon and border also need states. A field puts its states on its line (Parla: `border.strong` hovered, `border.brand` focus, `border.error`).
- On/off is a kind, not a state: `toggle.on.bg.hovered`.
- A clickable gradient has one gradient token per state, with stops one step deeper.
- Add only the states a screen uses. Remove unused state tokens.

### No hover on mobile-only products

A product that runs only on phones has **no hover**. Do not add `action.*.hovered`, hover rows in a component kit, or hover pairs in contrast checks.

| Platform | States |
|---|---|
| Phone only | `default`, `pressed`, `disabled`, plus `active` and `focus` where needed |
| Web and desktop | add `hovered` |

Ask which platforms the product runs on before choosing states. Cup: default, pressed, active, disabled. Parla (mouse): hover is back.

---

## 5. Spacing, type and radius

### The number list

`unit.[n]`, one unit is 4, on the Tailwind spacing scale: `unit.0`, `unit.0.5` (2), `unit.1` (4), `unit.1.5`, `unit.2`, `unit.2.5`, `unit.3`, `unit.3.5`, `unit.4` (16), `unit.5`, `unit.6`, `unit.8`, `unit.10`, `unit.12`, `unit.16`, `unit.20`, `unit.24`, `unit.full`.

- Only numbers from the list. Never a free number like 13 or 17. If a design needs one, ask.
- No light or dark here.

### Spacing

Padding, margin and gap are all "space". Spacing has **no Semantic layer**.

| Where | Path | Example |
|---|---|---|
| A space used once | The list, directly | a gap of `unit.4` |
| A space that repeats inside a part | Component token → `unit` | `button.md.padding.x`, `card.padding`, `badge.gap` |
| The page (it is a part too) | Component token → `unit`, with screen values | `page.padding.x`, `page.gap` |

- Pattern: `[component].[size].[property].[side]`. `property` is `padding` or `gap`. `side` is `x` or `y`, left out when all sides match. `size` is left out when the part has one size.
- **Name a token after the property it sets.** `page.padding.x` is padding. That is why there is no `spacing.margin`.
- More page tokens only when a space repeats: `page.gap.md`, `page.gap.lg`.
- **Height is not a token.** Height = top and bottom padding + line height. To change height, change `padding.y`.
- Controls of one size have one height (a `md` button and a `md` input match). Checked at set-up, not a shared token.
- Sizes `sm`, `md`, `lg` (add `xs`, `xl` only when needed). No density modes. A dense desktop tool uses `sm` as normal; a phone app uses `lg`.
- Anything you tap is at least 44 × 44.
- A component token may have screen values (for example `modal.padding`) only when a design needs it.
- Details of a part (like less padding on the icon side) are decided when the part is built.
- Designer's taste (Parla): form rows about 24 px apart; dense lists, tables and toolbars at 4–12 px are fine.

Real examples: `button.sm.padding.y`, `field.sm.padding.y`, `formRow.gap`, `card.padding`, `page.padding.x` (Parla: `unit.4` / `unit.6` / `unit.8` on narrow / medium / wide).

### Type: use the text style token

There are two kinds of type token, both in Semantic.

| Kind | Pattern | What it is |
|---|---|---|
| Font | `font.[role]` → `family.*` | Which font for what: `font.display`, `font.body`, `font.mono` (only when needed) |
| Text style | `type.[role].[size]` | Ready to use: font, size, line height, weight together |

**The text style is the thing to use.** Pick `type.body.md` and you get everything. In hand-off notes, inspect panels and storybooks, show the `type.*` name first and biggest; font and size are small extra info under it.

| Role | Sizes | For | Font |
|---|---|---|---|
| `display` | lg, md, sm | Hero headline, big score | `font.display` |
| `heading` | lg, md, sm | Page and section headings | `font.display` |
| `title` | md, sm | Card and list titles | `font.body` |
| `body` | lg, md, sm | Text you read | `font.body` |
| `label` | md, sm | Buttons, tabs, inputs. One line | `font.body` |
| `caption` | one | Small notes | `font.body` |

- 14 styles in all. Named by role, not H1–H6.
- One weight per style. A heavier twin gets `.strong`, only where used (usually body and label).
- No separate list of font sizes. Line height sits on the unit list.
- Only display and heading shrink on narrow and medium screens. One name, three values.
- Text follows the user's own text size setting. Never lock it.
- Letter spacing and capitals only when a brand needs them.
- Remove a style no screen uses (Vamo removed `type.body.lg`).

**Newer rule:** the typography rule file says type has no Primitive layer, but all three apps put font families in Primitive (`family.*`) and point `font.*` to them. Follow the apps.

### Radius

Named by role, not by size. One change reshapes the product.

| Token | For |
|---|---|
| `radius.control` | Things you press or type in: button, input, chip, tab |
| `radius.container` | Boxes that hold content: card, list, panel |
| `radius.overlay` | Things on top: modal, popover, sheet |
| `radius.full` | Always round: avatar, pill |

- Each role points to a `unit`. Radius has no light or dark.
- Radius is a brand choice, set once at the start.
- Add a role only when needed (for example `radius.badge`). Suggest it and explain why first.
- A part that needs a special corner takes a `unit` directly.
- Real values: Parla control 8, container 12, overlay 16, badge 4. Vamo control is fully round.
- **Not settled:** cut corners. The rule file says a cut-corner product sets radius to `unit.0` and adds the cut as a shape. The newer Cup token file puts the cut size in the radius role. Ask the designer.

---

## 6. "Only when needed" tokens and agreed decisions

**If the UI does not need a token yet, do not make it.** Use the tokens you have first. A product's token set holds only what its screens use; remove tokens nobody uses. When one of these could help, **suggest it and explain the term in one plain line** (the designer may not know words like "scrim").

| Token | Add it when |
|---|---|
| `surface.inner` | Several parts share a soft area inside a card (a summary box). For one or two parts use a palette component token instead. Keeping it at all is still open |
| `surface.[color]` | The app has color pages (`surface.violet`) |
| `surface.white`, `text.darkSubtle`, `text.darkMuted`, `border.light` | A white card sits on a color page |
| `surface.secondary`, `surface.tertiary` | A second or third color surface. Rare |
| `surface.scrim` | The same dark see-through layer behind modals repeats in many places |
| `action.[role]` other than brand | The UI needs that role |
| `action.neutral.strong` | The design has a black button |
| `text.onSubtle`, `icon.onSubtle` | `action.[role].subtle` exists, or a palette part puts text on a subtle fill |
| `text.light`, `text.dark` (and `icon.*`) | Text on palette fills, pictures, gradients, color pages that no other token covers |
| `text.warning`, `icon.warning` | A warning shows on screen |
| `text.error`, `text.success` … | A screen shows that color of text |
| `border.brand`, `border.error` | Focus ring or focused input; input in error |
| `plt.*` colors and steps | A palette part uses them |
| `font.mono` | Code, ids, numbers that must line up |
| `type.*.strong` twins, extra sizes | A screen uses them |
| `radius.[extra role]` | A small part needs its own corner |
| `gradient.[purpose]` | A real design needs one |
| `page.gap.md`, `page.gap.lg` | A bigger gap repeats on several screens |
| `xs`, `xl` sizes, `size.icon.xl` | A product needs them |

### Other agreed decisions

- **No opacity tokens.** Take a Semantic token and set the opacity where it is used (inside the component token).
- **Gradients:** one token per gradient, named by purpose (`gradient.ai`), not color. Its stops reuse Semantic tokens first.
- **Text and icon stay separate groups.** "Bolder" icons are done in the value, never with a new name.
- **`border.inverse`** has the same value as `surface.default`, so stacked avatars look cut out.
- **Palette parts choose their own text** in their own token (`badge.blue.text` → `text.onSubtle`). A fill where no text can be read carries no text.
- **Text pairs must pass contrast** (4.5 to 1) in light and dark. Check `text.onColor` on every strong action state and on `surface.brand`, and `text.onSubtle` on every subtle state. Show the numbers and ask before choosing.
- **Inside a `surface.overlay` card, lines use `border.default`.**
- **A picture you tap** is a palette part with its own state token, not an action token.
- **Count with a script** before saying how many tokens or where one is used.

---

## 7. Setting up a new project

**Never fill values by rule.** Ask the designer, one topic at a time. Give your recommended answer first, and say in one line what each answer changes. Let the designer choose. Ask color, type and shape questions with a token proposal sheet (`docs/setup.md`). Nothing goes into `tokens/` before the designer says yes. When feedback on a look is vague ("weird", "off"), show two or three options side by side and let the designer point. When the designer names a color or sends a picture, measure it or show swatches before choosing a scale.

Ask in this order:

**The product**

1. What is the product, and do you have a picture of what you mean? (Ask for a picture before offering a list.)
2. Which platforms does it run on: phone only, web, desktop, touch screens? (Phone only: no hovered state, taps at least 44. Web or desktop: every action gets a hovered state.)
3. Light and dark, or only one theme? Which comes first? (One theme only: each role token has one value, and the storybook hides the Light / Dark switch. Both: each role token has a light and a dark value.)

**Color**

4. What is the main brand color? Ask for one value (hex or hsl), never a step number. If unsure, ask first what feeling it should have, then show a wide spread of hues. Then find the matching step and tell the designer.
5. Should brand (and feedback) come from a Tailwind scale or be custom values?
6. Is there a secondary or tertiary color?
7. Which gray is the neutral? Suggest one and ask to confirm (show swatches; the designer disliked bluish grays).
8. Which feedback colors (success, error, warning, info)? If the brand is blue, `info` may need another scale.
9. Which action roles does the UI need besides `brand`? Subtle, strong, or both?
10. Does any icon need a bolder value than its text? Ask per icon value.
11. Are there color pages, and must they look the same in dark?
12. Show the contrast numbers for `text.onColor` and `text.onSubtle`, and ask before choosing their values.

**Type**

13. Which font for `font.display` and `font.body`? Are they the same? Is `font.mono` needed?
14. Which weights does the font have? Which is normal and which is `strong`?
15. Size and line height for each style (show real text first).
16. How much smaller are display and heading on narrow and medium screens?
17. Any capitals or wide letter spacing?
18. Which languages? Some scripts need a second font or taller lines.

**Shape and space**

19. Radius values for `radius.control`, `radius.container`, `radius.overlay` (show them on a button, a card and a modal). Round, sharp or cut? Does a small part need its own corner?
20. Which control sizes are needed, and which is the normal size?
21. Which parts repeat enough to get spacing tokens?
22. Which screen sizes, where do they switch (`viewport.breakpoint`), and what are `page.padding.x` and `page.gap` on each?

**Other foundations**

23. How many columns, and how wide may content get?
24. How thick is a normal line and a strong one?
25. Which icon set: Remix, Lucide, Material, or the product's own? Which icon sizes? (Ask early, before parts are drawn. The icons live in `tokens/icons.js`.)
26. Shadows at all? If yes, how many levels?

**Before building each component**

27. Which properties carry states (only `bg`, or also text, icon, border)?
28. Which text and icon token sits on each fill, and does it pass in light and dark?
29. Which `plt` steps does a palette part use?

If a change has more than one part, write a short plan back (3–5 lines) and wait for a yes before changing anything.
