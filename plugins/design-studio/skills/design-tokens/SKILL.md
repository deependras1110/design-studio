---
name: design-tokens
description: Create, extend, audit or build design tokens - the named colour, type, spacing, radius, shadow and motion values of a design system - as standard JSON with generated CSS variables, including dark mode and contrast checks. Use when the user asks for design tokens, a colour ramp or scale, a spacing or type scale, theming, dark mode, CSS variables for a design system, or when code contains hard-coded colours and sizes that should be systematised.
---

# Design tokens

A token is a design decision with a name. `color.text.secondary` is a decision; `#6b7280` is a value somebody will copy slightly wrong. Tokens are stored as data so that one change updates every screen, and so that people and agents build with the same vocabulary.

Read `design/identity.md` first; the values come from it. If it is missing, say so and either run visual-identity or state the assumptions you are making.

## Files

```
design/tokens/primitive.json       the raw palette and scales
design/tokens/semantic.json        what each value is for (light mode)
design/tokens/semantic.dark.json   dark mode overrides only
design/tokens/component.json       optional; see "Component tokens"
design/tokens/contrast-pairs.json  colour pairs that must stay readable
design/tokens.css                  generated; never edited by hand
```

The format is the Design Tokens Community Group format (designtokens.org): `$value`, `$type`, `$description`, and references written `{color.brand.600}`. Tools such as Figma and Style Dictionary read it.

```json
{ "color": { "$type": "color",
    "brand": { "600": { "$value": { "colorSpace": "oklch", "components": [0.52, 0.19, 259] } } } } }
```

Starter files with the full structure are in this skill's `templates/` folder. Copy them into `design/tokens/` and **replace the values**: the template's blue and system font are placeholders, not a recommendation.

## The three tiers

1. **Primitive: what exists.** Colour ramps, the spacing scale, font sizes. Named by what they are (`color.brand.600`, `space.4`).
2. **Semantic: what it is for.** Named by role (`color.bg.surface`, `color.text.secondary`, `color.border.focus`). Each points at a primitive. This is the layer themes change.
3. **Component: where one component needs its own knob** (`button.primary.bg`). Points at a semantic token.

**Product code uses semantic colour tokens, never colour primitives and never raw values.** That is what makes dark mode and rebrands a change to data and not a search through code. Scales (space, radius, font size, duration) are used directly; they are already a vocabulary.

Names describe purpose, never appearance: `color.status.danger.text`, not `color.red-text`. If the brand turns from blue to green, no name should become a lie.

## Building the primitives

**Colour ramps.** For each hue, 11 steps from 50 to 950 in OKLCH. Step lightness evenly, from about 0.97 down to about 0.20. Chroma peaks in the middle steps and falls toward both ends. Let hue drift a few degrees across the ramp (as real pigments do) for a richer result. Place the identity's exact brand colour on the step whose lightness matches it. The neutral ramp carries a trace of the brand hue (chroma 0.005 to 0.015).

**Space.** A 4px base: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. Small steps are for inside components, large ones for between sections. Fewer steps force consistency.

**Type.** A base of 1rem and a ratio: about 1.2 for dense applications, 1.25 to 1.333 for marketing pages. Six to eight sizes. Then define composite `type.*` styles (display, title, body, label, caption), each fixing size, weight, line height and letter spacing together. Line height goes down as size goes up (about 1.5 for body, 1.2 for headings). Large headings take slightly negative letter spacing; small capitals and captions slightly positive.

**Radius, shadow, motion.** Three or four radii. Two or three shadows, each built from two layers (a tight one and a soft one) for a natural look. Durations around 100, 200 and 320ms; one ease-out curve for things entering, one ease-in-out for things moving.

## Building the semantic layer

Cover these roles before inventing others:

- `color.bg`: canvas, surface, raised, sunken, inverse
- `color.text`: primary, secondary, tertiary, inverse, link, onAccent
- `color.border`: subtle, default, strong, focus
- `color.accent`: default, hover, active, subtle
- `color.status.{danger,success,warning}`: bg, text, solid

**Dark mode is designed, not inverted.** Surfaces get lighter as they rise (shadows are nearly invisible on dark). Accents move to lighter, less saturated steps. Avoid pure black backgrounds and pure white text; the contrast is harsh and makes text shimmer.

## Component tokens

Add one only when a component needs a value no semantic token expresses, or needs to be themed separately. Do not create them in advance; an unused token is a maintenance cost and a false signal.

## Build and check

Run both after every change. The scripts are in this skill's `scripts/` folder and need only Node.

```
node <this skill's folder>/scripts/build-tokens.mjs design/tokens design/tokens.css
node <this skill's folder>/scripts/check-contrast.mjs design/tokens
```

The build writes `:root` variables, a `[data-theme="dark"]` block, and a `prefers-color-scheme` block. `color.bg.surface` becomes `--color-bg-surface`; a composite such as `type.body` becomes `--type-body-font-size` and so on. It fails on a reference to a token that does not exist.

The contrast check reads `contrast-pairs.json` and tests every pair in both modes, exiting with an error if any fails. Required ratios (WCAG 2.2 level AA): **4.5** for text, **3** for large text (24px, or 18.66px bold) and for the edges of controls and focus rings. List every text-on-background pair the product really uses; when a new pairing appears in a screen, add it. Fix a failure by moving the semantic token to another step of the ramp, never by lowering the bar.

A warning that a colour is "outside sRGB" means ordinary screens cannot show it; lower its chroma.

## Rules for changing the system

- A new token needs a second place it will be used. One use is a one-off; handle it in the component.
- Removing or renaming a token is a breaking change: search the code for the variable first.
- Record additions and removals in `design/decisions.md`.

## When auditing existing code

Search for raw hex, `rgb(`, `hsl(` and pixel values in styles. Report counts ("47 distinct greys, 23 font sizes"), map each cluster to the nearest token, and propose the replacement in batches the user can review.
