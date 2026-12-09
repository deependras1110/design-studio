---
name: design-system-docs
description: Document a project's design system so people and coding agents can use it correctly - a short agent-facing guide, a browsable HTML reference page of tokens and components, and a changelog. Use when the user asks to document the design system, create a style guide or brand guidelines page, make agents follow the design system, hand design over to developers, or after tokens or components have changed.
---

# Design system documentation

A design system nobody can look up is a folder of files. Documentation is what turns it into something that gets used: by the founder checking a decision, and by coding agents that will build most of the screens.

There are two readers with different needs, so there are two documents.

## 1. `design/README.md`: for agents and developers

One page that makes the next screen come out right. Keep it under about a hundred lines; it is read at the start of work, not studied. Write rules with their reasons, since an agent that knows why can handle cases the rule did not foresee.

```
# Design system for <product>
What it should feel like: the one-sentence brand idea and the personality traits.

## Before building any interface
Read this file. For a new screen, read the flow in design/flows/ if one exists.

## Rules
- Colours come from semantic tokens only: var(--color-…). Never raw values,
  never primitives such as --color-brand-600. (Dark mode and rebrands depend on it.)
- Spacing, radius, type and motion come from the scales in design/tokens.css.
- Use the components in <path>. Do not build a second button.
- If something you need does not exist, add it to the system
  (design/tokens/*.json, then rebuild), and note it in design/decisions.md.
- Copy follows design/voice.md. Names of things follow its glossary.
- Every screen needs its empty, loading and error states.

## Token quick reference
The semantic colour roles, type styles and spacing scale, as a compact table.

## Components
Name · when to use · when not to · path.

## Commands
How to rebuild tokens and run the contrast check.

## Where things are
One line per file in design/.
```

Then make sure it gets read: add a line to the project's `CLAUDE.md` (or `AGENTS.md`) such as "Before building or changing any interface, read `design/README.md`." Ask the user before editing those files.

## 2. `design/system.html`: for people

One self-contained page, opened from disk, that shows the system as it really is.

- It links `tokens.css` and styles itself **only** with those variables, so it is also a test: if the page looks wrong, the system is wrong.
- Read the token names from `design/tokens/*.json` when writing the page. Never type values from memory; a reference page that disagrees with the code is worse than none.
- A light and dark switch that sets `data-theme` on the root element.

Sections, in this order:

1. **Brand:** the idea, personality traits and principles, briefly.
2. **Colour:** semantic roles first (swatch, token name, what it is for), then the primitive ramps. Show the checked text and background pairs with their contrast ratios.
3. **Typography:** each `type.*` style set in a real sentence from the product, with its size, weight and line height.
4. **Space, radius, shadow:** each step drawn to scale and named.
5. **Motion:** each duration and easing as a small demonstration that plays on click.
6. **Components:** each one live, in every variant and state, with its do and don't.
7. **Voice:** the voice chart and four or five before-and-after rewrites.
8. **Logo:** the files, clear space, and misuse examples.

Show every token name in a monospace face where it can be selected and copied.

If the documentation is meant for other people (a team, a client), offer to publish the page as well.

## 3. `design/CHANGELOG.md`

A dated line for each change to the system: added, changed, removed, and what in the product needs updating as a result. Rationale stays in `design/decisions.md`; the changelog says what happened.

## Keeping it true

Documentation goes stale the moment the system changes without it. After any change to tokens or components:

1. Rebuild `tokens.css` and run the contrast check.
2. Update the quick reference in `design/README.md` and the component list.
3. Update `system.html` where it lists things by name.
4. Add the changelog line.

When asked to check the documentation, compare it with the source: every token in the JSON appears in the page, every component in the code is listed, and nothing documented has been deleted. Report differences before fixing them.
