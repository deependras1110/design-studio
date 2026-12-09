---
name: design-critique
description: Review an interface, screen, component, flow or design-related code change the way a senior designer would - purpose, hierarchy, usability, consistency with the design system, brand fit, accessibility and craft - and report ranked, fixable findings. Use when the user asks for a design review, UX review, UI audit, accessibility check, feedback on a screen or mockup, "does this look right", "why does this feel off", or before shipping interface work.
---

# Design critique

A critique judges whether a design does its job for its audience. It is not a list of personal preferences. Every finding must point to something outside your own taste: the screen's purpose, a line in `design/brand.md`, the design system, a usability principle, or an accessibility requirement. Where a point really is taste, label it as taste.

## Before judging

1. **Find the intent.** What is this screen for, who uses it, what is the one action? Read the flow in `design/flows/` if there is one. If the intent is unknown, ask, or state the assumption. Critique without intent is noise.
2. **Read the standard:** `design/brand.md`, `design/identity.md`, `design/voice.md`, the tokens and the component specs. If the project has none, review against general principles and say so.
3. **Look at the real thing.** Render it and take screenshots at narrow and wide sizes and in both themes if a browser tool is available. Reading code tells you about consistency; only looking tells you about hierarchy. If you could not look, say so in the report.

## First impression

Look for five seconds and write down: what did I notice first, what do I think this screen is for, what would I click? If those do not match the intent, that mismatch is the first finding, and usually the most important one.

## The seven lenses

Go through each in turn.

1. **Purpose and hierarchy.** Is the job obvious? Is there exactly one primary action? Does the order of attention match the order of importance (squint test)? Is anything present that does not serve the job?
2. **Usability.** Will a person know what to do, see how, and see that it worked? Check against the ten heuristics: visible status, the user's language, undo and exit, consistency, error prevention, recognition over recall, shortcuts for frequent users, nothing irrelevant, helpful errors, help where needed.
3. **States and edges.** Empty, loading, error, partial, success. Long text, no data, huge data, slow network. Missing states are among the commonest real defects.
4. **System conformance.** Search the code for raw hex, `rgb(`, pixel values off the spacing scale, font sizes outside the type scale, one-off components duplicating system ones, colour primitives used where semantic tokens belong. Give counts and locations.
5. **Brand fit.** Does it look and sound like the personality in `brand.md`? Quote the trait it breaks. Check the copy against `voice.md`, and that each thing has one name.
6. **Accessibility** (WCAG 2.2 level AA). Text contrast 4.5:1, and 3:1 for large text and control edges. Everything reachable and usable by keyboard, in a sensible order, with focus always visible. Targets at least 24px. Every control has an accessible name, every input a label, every image a text alternative or an empty one if decorative. Nothing conveyed by colour alone. Headings in order. Works at 200% zoom and 320px wide. Motion respects the reduce-motion setting. Run an automated checker (axe, Lighthouse) if available, and say that such tools catch well under half of real problems.
7. **Craft.** Alignment, consistent spacing rhythm, grouping by proximity, consistent radii and icon weights, line length, widows, text that is not optically centred. Small alone, but together they decide whether the product feels trustworthy.

## The report

Start with one or two sentences of overall judgement, then **what is working and should be kept**, so that fixes do not destroy it. Then findings, most serious first:

```
[Blocker] Sign-up form: errors are shown by red border only
Where:  src/pages/signup.tsx:84
Why:    People who cannot distinguish red get no sign of what is wrong
        (WCAG 1.4.1), and nobody is told how to fix the field.
Fix:    Add the message below the field with an icon; tie it to the input
        with aria-describedby.
```

Severity:
- **Blocker:** stops a person completing the job, or shuts some people out entirely.
- **Major:** causes real confusion, errors or mistrust.
- **Minor:** friction or inconsistency that people will work around.
- **Polish:** craft detail.

Rules for a useful report:

- Explain every finding by its effect on a person, not by the rule alone.
- Give a concrete fix for each. "Improve hierarchy" is not a finding.
- Rank honestly and keep the list short enough to act on. Twenty findings with equal weight hide the three that matter. Group repeated small issues into one finding with a count.
- If the root problem is structural (the wrong flow, the wrong content), say that first and do not polish around it.
- Do not redesign to your own preference. If the design meets its purpose in a way you would not have chosen, it passes.
- Say what you did not check (not rendered, no screen reader, no real users).

## An independent view

Whoever built a screen sees what they meant, not what is there. For work you produced yourself in this session, offer to send it to the `design-critic` agent, which reviews without having seen the reasoning behind it.

## After the critique

Offer to fix the blockers and majors. Where a finding shows a gap in the system itself (a missing token, an unspecified state, an unnamed thing), fix the system as well as the screen, so the same finding does not come back.
