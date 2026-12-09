---
name: visual-identity
description: Create or refine a product's visual identity - colour palette, typography, shape, elevation, iconography, motion and logo direction - derived from its brand strategy. Use when the user asks for a look and feel, colour palette, font choice or pairing, logo or wordmark, visual direction, mood, "make it look distinctive", or a rebrand, and before design tokens are defined.
---

# Visual identity

Identity is the strategy made visible. Every choice here should be explainable by a line in `design/brand.md`; read it first. If it is missing, say so and either run brand-strategy or state your assumptions before continuing.

Output: `design/identity.md`, plus a rendered page of options for the user to look at. Log the chosen direction in `design/decisions.md`.

## 1. Translate traits into visual attributes

Before choosing anything, write the translation table. This is the step that separates designed from decorated.

| Trait | Colour | Type | Shape | Space | Motion |
|---|---|---|---|---|---|
| Calm, not sleepy | Low chroma, one clear accent | Humanist sans, regular weights | Soft corners, thin lines | Generous | Slow ease-out, no bounce |

The levers and what they signal:

- **Colour:** hue carries category and culture; chroma (intensity) carries energy; lightness contrast carries seriousness.
- **Type:** geometric reads modern and neutral; humanist reads warm; grotesque reads plain and confident; serif reads established or editorial; mono reads technical. Weight and width carry volume.
- **Shape:** sharp corners read precise and formal; round reads friendly; a consistent corner radius is itself a signature.
- **Density:** tight reads professional tool; open reads consumer and calm.
- **Motion:** quick and linear reads efficient; slow and eased reads considered; spring reads playful.

## 2. Explore directions, and show them

Develop **three directions that differ in idea, not in shade** (one for a sketch). Each has a name, a one-line idea tied to the strategy, a palette, a type choice, and a shape language. Push at least one beyond the comfortable; it shows the user where the edge is.

Build one HTML page showing the directions side by side, each applied to the same realistic piece of interface (a header, a card with real copy from the product, a primary and secondary button, a form field, a status message) in light and dark. Abstract swatches mislead; colour and type only show their character in use. Then recommend one, name the runner-up, and say what would change the choice.

## 3. Refine the chosen direction

**Colour**
- Work in OKLCH (lightness, chroma, hue). Unlike HSL, equal lightness numbers look equally light, so ramps and contrast behave predictably. Resource: oklch.com.
- Choose the brand hue against the competitor audit: matching the category's colour buys instant recognition, breaking it buys distinctiveness.
- Build the palette as: one brand hue, a neutral tinted slightly toward it (pure grey looks dead beside colour), and status colours for danger, success and warning that are clearly distinct from the brand hue. Add a second accent only if it has a job.
- Most of any screen is neutral. The brand colour marks action and selection; the less it appears, the more it means.
- Check early that the brand colour holds white or dark text at 4.5:1. Many attractive mid-tones (yellow, lime, light orange) fail; then define a darker variant for text and buttons.
- Check the palette for colour-blind users: never let red versus green be the only difference.

**Typography**
- One family is enough for most products; two at most (for example a display face for headings). Pair by clear contrast, never by near-match.
- Choose a text face for: a tall x-height, clear letterforms at 13 to 14px (compare I, l, 1 and O, 0), tabular numerals, the weights you need, coverage of the audience's languages, and a variable-font file.
- Check the licence. Safe sources: Google Fonts and Fontshare. State the licence in `identity.md`. System fonts are a legitimate choice for a tool and cost nothing to load.
- Define the fallback stack so the page does not jump when the font arrives.

**Shape, depth and detail**
- A radius scale of three or four steps. Nested corners use a smaller inner radius (outer radius minus the gap).
- Pick one main way to separate surfaces: borders, shadows, or tone. Mixing all three is the commonest cause of visual noise.
- One icon set, with stroke weight matched to the text weight (Lucide, Phosphor and Tabler are good open sets). Never emoji as interface icons.
- A direction for imagery or illustration if the product needs any, described by what it shows and what it never shows.

**Motion**
- Two or three durations and one or two easing curves, chosen from the translation table. Motion explains a change (where something came from, what was affected); it does not decorate. Everything respects "reduce motion".

**Logo**
- Start with a wordmark: the name set in a considered way, with one adjustment that makes it ownable (a letter modified, a distinctive spacing, a mark made from an initial). Draft it as SVG.
- It must survive: 16px as a favicon, one colour, and reversed on dark.
- Be honest: this is a strong working draft. A final mark for a company deserves a specialist's time and a trademark search, neither of which has happened here.

## Tests

- **Squint test:** blur the specimen. The most important thing should still be the most visible.
- **Greyscale test:** remove colour. Hierarchy should survive on size, weight and space alone.
- **Neighbour test:** set it beside screenshots of the alternatives. Is it clearly a different product?
- **Trait test:** show it cold and ask which three adjectives it suggests. They should be the ones in `brand.md`.
- **Dark test:** it should feel like the same brand in dark mode, not an inverted copy.

## Shape of `design/identity.md`

Idea in one sentence · the translation table · colour (values in OKLCH, role of each, what not to do) · typography (families, licence, scale intent) · shape and depth · icons and imagery · motion · logo files and rules · three "never" rules that protect the identity.
