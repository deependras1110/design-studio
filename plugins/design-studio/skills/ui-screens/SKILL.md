---
name: ui-screens
description: Design and build a screen, page or view of a product using its design system - layout, visual hierarchy, typography, colour, spacing, responsive behaviour and states. Use when the user asks to design, build, lay out, restyle or polish a page, screen, dashboard, form, landing page or view, or says an interface looks off, generic, cluttered or unprofessional, in a project that has (or should have) a design/ folder.
---

# UI screens

A screen has one job. Visual design is the work of making that job obvious: what to look at first, what to do next, what belongs together.

Before designing, read: `design/README.md` if present, the tokens (`design/tokens.css`), the components (`design/components/`), the flow for this screen (`design/flows/`), and `design/voice.md` for the words. If the tokens are missing, say so and offer to run design-tokens first; a screen built on raw values has to be redone.

## 1. Decide before drawing

Write down, in a few lines:

- **The job** of this screen, in one sentence.
- **The one primary action.**
- **The order of attention:** what must be seen first, second, third. Everything else is supporting.
- **Who is looking and how often.** A daily tool wants density and speed; a first visit wants room and explanation.

## 2. Content first

Use real words and real data, never placeholder text. Take the copy from the voice guide, and use realistic, uneven data: a long name, an empty field, a large number, zero items. Layouts that only work with tidy content are not finished.

## 3. Hierarchy

Create the order of attention with as few tools as possible, reaching for them in this order:

1. **Space and position.** Top-left is read first (in left-to-right languages); isolation draws the eye.
2. **Size.**
3. **Weight.**
4. **Colour and contrast.** The loudest tool, so use it last and least.

To make one thing stand out, quieten the others before making it louder. Secondary text in `text.secondary` does more for a heading than making the heading bigger. One primary button per view; a second "primary" cancels both.

Then do the **squint test**: blur your eyes, or the screenshot. The first, second and third things you notice should be the ones you chose.

## 4. Layout and spacing

- **Proximity is grouping.** Space within a group is clearly smaller than space between groups. A label sits closer to its own field than to the one above. Most "cluttered" screens are grouping failures, fixed with space and not with boxes.
- Use only values from the spacing scale. A consistent rhythm is most of what people mean by "polished".
- Align to as few vertical edges as possible. Every extra edge is noise.
- Prefer space, then a subtle background, then a border, to separate things. Avoid cards inside cards.
- Text lines run 45 to 75 characters. Wider than that, people lose their place.
- Give the main content the most room; navigation and chrome take the least they can.

## 5. Type and colour

- Use the `type.*` styles. Three or four sizes and two weights per screen is usually enough.
- Left-align text. Centre only short, isolated pieces. Numbers in tables are right-aligned with tabular numerals so they compare.
- Most of the screen is neutral. The accent colour means "this is the action" or "this is selected"; using it for decoration spends that meaning.
- Status colours carry status only. Never rely on colour alone: pair it with an icon or a word.
- Use semantic tokens for every colour. No raw hex or pixel values. If a needed value does not exist, add it through design-tokens instead of writing it inline.

## 6. States, sizes and access

- Build every state the flow lists: empty, loading, error, partial, success, too much. If there is no flow, list them yourself first.
- Design at 360px, 768px and 1280px wide. On small screens content reflows and reprioritises; it does not just shrink. Check that nothing scrolls sideways at 320px.
- Use semantic HTML: real headings in order, landmarks, buttons that are buttons, labels tied to inputs. Check the tab order follows the visual order and that focus is always visible.
- Check dark mode. Check with "reduce motion" on.
- Motion only where it explains a change, using the duration and easing tokens.

## 7. Avoid the default look

Without a strong reason from `design/identity.md`, do not reach for the patterns that mark an interface as generated: a purple-to-blue gradient, everything centred, a headline over three identical feature cards, emoji as icons, a shadow on every box, the same large radius on everything, a badge above every heading. They are not wrong in themselves; they are what appears when nobody chose. Each choice on the screen should come from this product's identity.

## 8. Look at it

Real designers judge the rendered result, not the code. If a browser or screenshot tool is available, render the screen and look at it at each width and in both themes, then fix what you see. If none is available, say that the screen has not been visually checked.

Then run design-critique on it, or hand it to the `design-critic` agent for an independent view, and fix the serious findings before presenting it.

## When restyling an existing screen

Find what is wrong before changing anything: hierarchy, grouping, alignment, inconsistency or contrast. Fix in that order, since the first two cause most of the trouble, and show before and after. Keep what already works.

Resource for the user: *Refactoring UI* by Adam Wathan and Steve Schoger is the most practical book on this craft for people who build.
