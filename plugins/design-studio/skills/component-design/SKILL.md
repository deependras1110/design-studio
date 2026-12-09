---
name: component-design
description: Design, specify or build reusable interface components for a design system - buttons, inputs, selects, dialogs, menus, tables, toasts and so on - with variants, every interaction state, accessibility and token usage. Use when the user asks to design or build a component or component library, define component variants or APIs, choose a component foundation, or when the same interface pattern has been built by hand for the third time.
---

# Component design

A component is a reusable decision: once a button is right, every button is right. The work is in the parts people rarely draw: the states, the keyboard, the awkward content.

Read `design/identity.md` and the tokens in `design/tokens/` first. If there are no tokens yet, run design-tokens; components built on raw values have to be rebuilt.

Output: one spec per component in `design/components/`, and the component code in the project's own framework and conventions.

## 1. Decide what to build

Take the inventory from real need: the screens in `design/flows/`, or an audit of the existing code (how many different buttons exist today?). Build what the product uses now. A usual order, each building on the last:

Button · Field (label, input, help, error) · Checkbox, Radio, Switch · Select · Dialog · Menu · Toast · Tabs · Table · Card · Badge · Tooltip · Empty state · Skeleton

Wait for the third use before making something a component. Two similar things are a coincidence; an early abstraction is harder to undo than duplication.

## 2. Stand on an accessible foundation

Do not hand-write the behaviour of dialogs, menus, comboboxes, tabs or tooltips. Focus trapping, keyboard navigation and screen-reader semantics take specialists years to get right. Use native HTML elements where one exists (`button`, `dialog`, `details`, `select`), and an unstyled behaviour library for the rest. Check what the project already uses, then propose one with a runner-up; for React, the usual candidates are React Aria, Radix and Base UI. These libraries supply behaviour; the look comes entirely from the tokens.

Resource for the user: the ARIA Authoring Practices Guide (w3.org/WAI/ARIA/apg/patterns) shows the expected keyboard behaviour for every common component.

## 3. Write the spec

```
# Button
Purpose        What it is for, and when to use something else (a link navigates; a button acts).
Anatomy        Container, label, optional leading icon, optional loading indicator.
Variants       By purpose, never by colour: primary, secondary, quiet, danger.
Sizes          sm, md, lg, with height, padding and text style for each.
States         Every one, with the tokens that change.
Content        Label rules, maximum length, what happens when it is too long.
Behaviour      Keyboard, focus, loading, disabled.
Accessibility  Role, accessible name, announcements.
Tokens         The semantic tokens it uses.
Do / Don't     Two or three of each, from real misuse.
```

**States.** Design all that apply: default, hover, focus-visible, pressed, disabled, loading, selected, invalid, read-only. Rules that hold everywhere:

- **Focus is always visible:** a ring of at least 2px with 3:1 contrast against whatever is behind it, usually offset by 2px so it works on any background. Never remove an outline without replacing it.
- Hover is a hint, not information. Touch screens have no hover.
- Disabled controls explain themselves nearby, or are replaced by an enabled control that says what is missing. A greyed-out button with no reason is a dead end.
- Loading keeps the control's size, so nothing jumps, and prevents a second submission.
- Invalid is shown with a message and an icon, never colour alone, and the message is tied to the field so screen readers read it.

**Size.** Pointer targets are at least 24 by 24px (the WCAG 2.2 AA minimum); aim for 44px on touch. The visible control may be smaller if the clickable area is not.

**Content stress.** Try each component with the longest realistic text, a missing icon, a different language (German runs about 30% longer; Arabic runs right to left), and 200% zoom. Decide whether text wraps or truncates, and if it truncates, how the full text is reached.

## 4. Design the interface of the component itself

- Use the same names everywhere: `variant`, `size`, `tone`, `disabled`, `loading`. If Button has `size="sm"`, so does Input.
- Few options. Every option is a combination to test and a way to be inconsistent. Add one when a second real case needs it.
- Prefer composition to configuration: `<Card><Card.Header/>…</Card>` ages better than twelve flags.
- Make the right thing the default and the wrong thing awkward. A field component that cannot be rendered without a label prevents a whole class of mistake.
- No escape hatch for arbitrary colours or spacing. If a screen needs something the component cannot do, that is a question for the system, not a one-off override.

## 5. Build and verify

- Style with token variables only (`var(--color-accent-default)`), never raw values.
- Check light and dark, every state, keyboard only, and with "reduce motion" on.
- If a browser tool is available, render the component and look at it. Then check with a screen reader or the browser's accessibility tree that it has the right role and name.
- When a component introduces a new colour pairing, add it to `design/tokens/contrast-pairs.json` and run the contrast check.

## Tests

- Can it be used correctly by someone who has read only its spec?
- Does it hold up with the worst content the product will really give it?
- Can every action be done with the keyboard alone, and can you always see where focus is?
- Is each variant justified by a different purpose, not a different look?
