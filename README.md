# Design studio

A Claude Code plugin that gives any software project a brand and a design system, by working the way good brand, UX and UI designers do: strategy first, every choice with a reason, and everything checked.

## Install

In Claude Code, from any project:

```
/plugin marketplace add ~/Developer/Projects/design-studio
/plugin install design-studio@studio
```

Start with `/design-studio:design-director`, or just ask ("help me define the brand for this project"); the skills load themselves when the request matches.

After editing the plugin, run `/plugin marketplace update studio` to pick up the changes.

## The skills

| Skill | What it does | Writes to the project |
|---|---|---|
| `design-director` | Entry point. Sets the depth (sketch, standard, full), runs the others in order, keeps the decision log | `design/decisions.md` |
| `brand-strategy` | Audience, alternatives, positioning, personality, principles | `design/brand.md` |
| `brand-voice` | Voice, tone by moment, vocabulary, interface writing rules | `design/voice.md` |
| `visual-identity` | Colour, type, shape, motion and logo direction, shown as rendered options | `design/identity.md` |
| `design-tokens` | Tokens as standard JSON, generated CSS variables, dark mode, contrast check | `design/tokens/`, `design/tokens.css` |
| `ux-flows` | Jobs, object model, navigation, flows, and every screen state | `design/flows/` |
| `component-design` | Component specs and code: variants, states, accessibility | `design/components/` |
| `ui-screens` | Designs and builds screens from the system | code |
| `design-critique` | Senior-designer review with ranked, fixable findings | a report |
| `design-system-docs` | Agent-facing guide, browsable reference page, changelog | `design/README.md`, `design/system.html` |

One agent, `design-critic`, gives an independent review of work without having seen the reasoning behind it.

## The token scripts

In `plugins/design-studio/skills/design-tokens/scripts/`. They need Node and nothing else.

```
node build-tokens.mjs  design/tokens design/tokens.css   # JSON to CSS variables
node check-contrast.mjs design/tokens                    # WCAG contrast, light and dark
```

`templates/` holds a starter token set. Its colours and fonts are placeholders.

## Layout

```
.claude-plugin/marketplace.json     makes this folder installable
plugins/design-studio/
  .claude-plugin/plugin.json
  skills/<name>/SKILL.md            one folder per skill
  agents/design-critic.md
```

## Changing a skill

Each `SKILL.md` is plain Markdown. The `description` at the top decides when Claude loads the skill; the body is what Claude follows. When a skill gives a poor result on a real project, edit the body to say what was missing and why, then bump `version` in `plugin.json`.
