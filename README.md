# EsyAI Product Design Skill

The EsyAI house design as a skill for Claude, so every new EsyAI product looks like one family. It is taken from EsyType 0.13, the first EsyAI product.

![EsyType, dark and light](references/screens/esytype-dictation.jpg)

## Install

For Claude Code, download this repository into your skills folder. In PowerShell:

```powershell
git clone https://github.com/JoswinLynel/EsyAI-Product-Design-Skill.git "$HOME\.claude\skills\esyai-design"
```

To update it later:

```powershell
git -C "$HOME\.claude\skills\esyai-design" pull
```

## Use

Ask for a new product as usual, for example "Design EsyInvoice, an app for sending invoices". To be sure the skill is used, start with `/esyai-design`.

## What is inside

| File | What it is |
|---|---|
| [SKILL.md](SKILL.md) | The rules: what stays the same, what each product chooses, and a final checklist |
| [assets/esyai.css](assets/esyai.css) | Colours, type and components, light and dark |
| [assets/starter.html](assets/starter.html) | A starting page with every component. Open it in a browser |
| [assets/bars.js](assets/bars.js) | The animated EsyAI bars |
| [assets/fonts](assets/fonts) | Instrument Serif Italic, under the [SIL Open Font License](assets/fonts/OFL.txt) |
| [references/screens](references/screens) | EsyType pages to compare with. Sample data only |
