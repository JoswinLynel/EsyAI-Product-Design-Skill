---
name: esyai-design
description: The EsyAI house design, taken from EsyType, with ready styles, fonts and a starter page, so every EsyAI product looks like one family. Use it whenever a user interface is designed, built, restyled or reviewed for EsyAI or any Esy-named product (EsyType, EsyMeet and whatever comes next), including app windows, dashboards, settings, onboarding, dialogs, landing pages, mockups, icons, interface text. Use it as well when the owner starts a new product or app, or asks for something "in our style", "like EsyType" or "consistent with the others", even if they do not mention design or this skill.
---

# EsyAI design

EsyType is the first EsyAI product and its look is the reference. This skill holds that look so the next product starts from it instead of being designed again. Open `references/screens/` first: three EsyType pages, dark on the left and light on the right. A new product should look as if it came from the same box.

## The look in one paragraph

Black and white, with two colours of light. Text, buttons and surfaces are neutral. Blue `#27669a` and amber `#dfa164`, the colours of the EsyAI bars, appear only on what is **on, chosen or counted**: a switch, a slider, the selected page's icon, a chart. Titles are Instrument Serif italic, everything else is the plain system typeface. Cards are clear glass with a bright top edge, over a faint blue glow at the top left and a faint amber one at the bottom right. One dark stage per page holds the product's own bars.

## How to work

1. **Learn the product.** What it does, for whom, and where it runs. If the project already has a design of its own or written owner decisions, read them; they win over this skill.
2. **Settle three things and show them to the owner before building**, in a few lines:
   - the pages, in order of use;
   - the one sentence for the stage, such as EsyType's "Your voice, typed anywhere.";
   - the product's bars (see below).
   If the owner has already said to just build it, state them and carry on.
3. **Start from the kit.** Copy the files in `assets/` into the project and begin with `starter.html`. It opens in a browser as it is; its Components page shows every piece. In React or another framework, keep `esyai.css` and turn the markup into components, keeping the class names and the `aria-` attributes the styles rely on.
4. **Build with the tokens only.** If a page needs a colour, size or component the kit lacks, add it to the project's copy of `esyai.css`, built from the existing tokens. A colour written straight into a page is how products drift apart.
5. **Check it** with the list at the end, in both themes, by looking at real screenshots.

Where the project's instructions ask for the unslop skill, run it after step 5. This design has already been through it and the owner's decisions win, so do not let it change the points under "Decided by the owner".

## What stays the same and what is the product's own

| Same in every product | The product's own |
|---|---|
| Colours, glass, glow, type, spacing, corners | Its pages and what they are called |
| Sidebar, titles, buttons, switches, dialogs | The sentence on the stage |
| Wordmark style: the name in the title face with a full stop, "EsyType." | The shape of its bars |
| Icon style, both themes, how text is written | Its icon: the bars in its shape on black |

### The bars

Thin vertical bars in amber, white and blue are the EsyAI mark. EsyType draws them as a voice, because it listens. Give each product a shape that shows what *it* does, for example bars that stand for the days of a week or the steps of a job. `assets/bars.js` draws them; you supply the heights. Do not reuse EsyType's voice wave: it belongs to that product.

Use them once per page, on the stage. Small pages such as settings and forms need no stage at all.

## Rules

**Colour**
- Blue and amber mark state and quantity, so they mean something wherever they appear. Keep them off backgrounds, plain text and ordinary buttons. Links and the keyboard focus ring are the one other place for the blue.
- The main button is ink: black on light, white on dark. At most one on a page.
- Green, amber and red say good, careful and bad, always beside a word.
- No violet. Older EsyType documents and the website still mention `#8350e8`; the owner dropped it on 9 December 2026.

**Type**
- Instrument Serif italic is for the wordmark, page titles, the stage sentence and empty states. Not below 22 px and not in running text, where it is hard to read.
- Everything else is the system typeface: 14 px text, 15 px for list items, 13 px for descriptions, weights 400 to 600.
- Sentence case everywhere, including section labels. Never spaced-out capitals.
- Numbers line up (`tabular-nums`) and use one format: `48,881`, `13 h 39 min`.

**Space and shape**
- A 4 px grid, with the smaller nudges already in the kit. Page edges 40, cards 24 inside, 20 between cards.
- Corners: 20 for cards and the stage, 24 for dialogs, 10 for buttons and fields. Only segmented controls, switches and status labels are capsules.
- Never put a glass card inside a glass card; text gets too faint. Divide with a hairline.

**Motion**
- 120 to 260 ms with `--esy-ease`, only where something changes. Nothing loops except the bars on the stage, and they stop when the page is hidden or the person prefers less motion.

**Icons**
- One line style on a 24 grid, 1.75 stroke, round ends, 20 px in the sidebar and 16 to 18 elsewhere. No emoji. A program or company may show its real logo beside its name.

**Words**
- Plain, short and calm. Say what happened and what to do next: "Nothing typed. The text is copied: press Ctrl+V."
- Buttons say what they do: "Delete all", not "OK". Before anything that cannot be undone, ask, name what goes, and make Cancel the default.
- British spelling. No exclamation marks or sales words. State privacy plainly where it matters, such as "kept on this PC only", and only when it is true.

**Everyone can use it**
- Both themes, following the system unless the person chooses. Body text reaches 4.5 to 1 in both.
- Everything works by keyboard with a visible focus ring. Click targets are at least 32 px. Icon buttons have a name.
- High contrast, less motion and less transparency are handled in the kit; keep those blocks.

## Decided by the owner

These were chosen on purpose, some against general design advice:
- The italic titles, the full stop in the wordmark and on the stage sentence, and "Welcome back, name" on the home page.
- Blue-to-amber switches with a wide glass knob.
- The engine or connection status as a capsule at the bottom of the sidebar.
- A sidebar that can be reduced to icons.
- Shortcuts written as one key cap: `Ctrl+Space`.
- EsyType's wave, recording pill and meeting prompt never change without the owner, and are not copied into other products.

When the owner decides something new that applies to every product, add it here, so that the next one starts with it.

## Not only Windows apps

- **Mac or web app:** the same kit. The system typeface follows by itself.
- **Website or landing page:** use a simple top bar instead of the sidebar, let the stage fill the first screen, and set its sentence at 56 to 88 px (about 44 on a phone). Keep to one main button. The current site, esyai.co.uk, is black only with Barlow as its text face; match that when adding pages to it, and use the kit for a product's own site.
- **Phone:** one column, the main pages in a bottom bar, targets of at least 44 px, no stage bars.

EsyType is a Windows app, so only that part has been used in a real product. Show the owner early when building for the others.

## Before calling it done

- [ ] Beside the pictures in `references/screens/`, it looks like the same family.
- [ ] Its name covered up, you could still tell what this product does from the stage and the first page.
- [ ] Blue and amber appear only on what is on, chosen or counted.
- [ ] No colour values outside `esyai.css`.
- [ ] Looked at in light and dark, at full size and in a narrow window; nothing cut off or overlapping.
- [ ] Used once with the keyboard alone.
- [ ] Empty, loading and error states exist, not just the full page.
- [ ] Sample names and numbers are believable and contain no real person's data.
