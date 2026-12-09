---
name: brand-voice
description: Define how a product speaks - voice, tone by situation, vocabulary and interface writing rules - or write and review interface copy against it. Use when the user asks about tone of voice, UX writing, microcopy, error messages, empty states, button labels, onboarding copy, naming things in the product, or when copy in a screen reads generic or inconsistent.
---

# Brand voice

Most of a software product's brand is experienced as words: labels, errors, empty screens, emails. Voice is the personality from `design/brand.md` made audible. Read that file first. If it does not exist, say so and either run brand-strategy or proceed on stated assumptions.

Output: `design/voice.md`.

**Voice stays the same; tone moves.** The same person speaks differently at a celebration and at a hospital. Define the voice once, then set the tone for each kind of moment.

## 1. Voice chart

For each personality trait, one row:

| Trait | Means | Does not mean | Sounds like |
|---|---|---|---|
| Direct, not blunt | Says the thing first; no warm-up | Dropping context a person needs | "Your card was declined. Try another card." |

The examples must be lines this product could really show. Generic examples teach nothing.

## 2. Tone by moment

A person's state decides the tone. Cover at least these, with one real example each:

| Moment | The person is | So the tone is |
|---|---|---|
| First use | Curious, unsure it is worth the effort | Encouraging, brief, one step at a time |
| Routine work | Focused; words are in the way | Nearly invisible: labels, not sentences |
| Success | Relieved or pleased | Warm, short. Celebrate in proportion to the achievement |
| Error | Frustrated, maybe worried | Calm, specific, never blaming, never joking |
| Destructive action | About to lose something | Plain and exact about the consequence |
| Waiting | Uncertain whether it is working | Informative: what is happening, how long |
| Money and security | Alert to risk | Precise and formal by one notch |

Humour, if the brand has any, belongs only where nothing has gone wrong.

## 3. Vocabulary

- **Glossary:** every thing in the product has exactly one name. List them ("workspace", never also "project" or "team" for the same thing). Use the audience's word, not the codebase's.
- **Words we do not use**, with replacements. Start with internal jargon and with filler: "simply", "just", "easily", "please note", "oops", "successfully".
- **Mechanics:** sentence case or title case; contractions or not; "you" and "we" rules; numerals; date and time format; full stops in labels and tooltips; exclamation marks (usually none).

## 4. Interface patterns

These hold for nearly every product; adapt the wording to the voice.

- **Buttons** say what happens: verb plus object ("Create invoice", "Delete 3 files"). Never "OK", "Yes" or "Submit" when a specific verb exists. The button repeats the words of the title it answers.
- **Errors** give three things in order: what happened, why if it is known, what to do next. Never a code alone. Never blame ("You entered an invalid…" becomes "Enter a date after 1 January").
- **Empty states** are the best teaching surface: what belongs here, why it is worth having, one action to start.
- **Confirmations** are for consequences that cannot be undone, and they name the consequence ("Delete the workspace and its 42 documents? This cannot be undone."). Prefer undo to asking.
- **Labels** go above fields and stay visible. Placeholder text is not a label. Help text says what is needed before the mistake, not after.
- **Loading** text names the work if it takes more than a couple of seconds.
- **Links** make sense out of context: "Read the pricing guide", not "click here".
- Front-load the important words. People read the first two words of a line and decide.
- Write for translation and for screen readers: no idioms, no meaning carried by position ("the button on the right").

Resource for the user: the Mailchimp Content Style Guide (styleguide.mailchimp.com) is the classic worked example of voice and tone.

## 5. Prove it with rewrites

Find five to ten real strings in the product (search the interface code), or write the first ones it will need: sign-up, first empty state, a validation error, a failure, a destructive confirmation, a success. Show before and after for each, with a few words on which rule changed it. These pairs teach the voice better than any description, to people and to agents.

## Tests

- **Read it aloud.** If nobody would say it to a person across a desk, rewrite it.
- **Cover the logo.** Would a user know whose product this is from the words alone? If it could be anyone's, it is not yet a voice.
- **Cut by a third.** Most interface text survives it and improves.
- **Stress case.** Read each message as someone who is tired, rushed, and has just lost work.

## When reviewing copy instead of defining voice

Report each issue as: the string, the rule from `voice.md` it breaks, the rewrite. Fix naming inconsistencies first; they cause real confusion, where tone slips only cause mild friction.
