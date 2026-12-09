---
name: brand-strategy
description: Define the strategic foundation of a brand for a software product - audience, positioning, personality and design principles. Use when starting a new product or experiment, when the user asks about brand, positioning, target audience, personality, "what should this feel like", or naming, or before any visual identity work where design/brand.md does not exist yet.
---

# Brand strategy

A brand is what people expect from the product before they use it and remember after. Strategy is the set of decisions that makes every later choice (a colour, a word, a button shape) answerable with "because". Without it, design is decoration chosen by taste.

Output: `design/brand.md`, short enough to read in three minutes. Log major choices in `design/decisions.md`.

## 1. Gather before asking

Read the README, product documents, landing copy and any notes in the repository. Then ask the user only what you could not find, at most four questions at a time. The questions that matter most:

- Who is this for, specifically? Describe one real person and the moment they would reach for it.
- What do they use today instead (including "nothing" or "a spreadsheet")?
- What do you believe about this problem that the alternatives get wrong?
- Name two or three brands from any field that feel right, and say why. Name one that feels wrong.
- What should this never feel like?

If the user wants speed (a sketch), make the assumptions yourself, mark each one `(assumed)`, and move on.

## 2. Map the alternatives

List three to six things the audience could choose instead, including doing nothing. For each: what it promises, how it looks and sounds, who it is really for. If web search is available, look at the real products; do not describe competitors from memory.

Then find the open space: place them on two axes that matter to this audience (for example "for experts ↔ for everyone" and "serious ↔ playful") and see where nobody stands. Note the category conventions, such as the colours and phrases everybody shares. Each convention is a choice: follow it to be understood, or break it to be noticed. Decide on purpose.

## 3. Positioning

Write it in this order, because each line constrains the next:

1. **Alternatives:** what they would use if this did not exist.
2. **What only this has:** capabilities or stances the alternatives lack.
3. **The value of that**, in the audience's own words.
4. **Who cares most** about that value. This is the target, and it should feel uncomfortably narrow.
5. **The category** it should be compared within.

Then compress it into one sentence a user could repeat to a friend.

Resource for the user: April Dunford, *Obviously Awesome* (the method above is hers, simplified).

## 4. Personality

Three or four traits, each written as a tension: **"confident, not arrogant"**, **"warm, not cute"**. The "not" half is what makes a trait usable, because it says where to stop.

For each trait, write one consequence for how the product looks and one for how it speaks. A trait with no consequence is not a decision. Delete it.

Add three or four sliders with a marked position and a reason: formal ↔ casual, quiet ↔ loud, dense ↔ spacious, familiar ↔ novel, playful ↔ serious.

## 5. Design principles

Three to five principles that settle arguments. The test of a real principle is that **its opposite is a reasonable choice for some other product**. "Easy to use" fails; nobody chooses the opposite. "Show the data before explaining it" passes; a product for beginners would reverse it.

Write each as a short imperative, a sentence of explanation, and one example of a decision it settles.

## 6. Name (only if asked, or the name is a placeholder)

Give criteria before candidates: easy to say and spell after hearing once, not descriptive of a feature that may change, distinct from the alternatives in step 2. Offer five to eight candidates across different types (real word, compound, invented, metaphor) with a reason each. Say plainly that you have not checked trademarks or domain availability, and that the user must.

## Tests before finishing

- **Swap test:** put a competitor's name into each sentence. If it still reads true, the sentence is generic. Rewrite it or cut it.
- **Empty-word test:** "simple", "modern", "clean", "intuitive", "innovative", "seamless", "powerful" say nothing alone. Replace each with what it means here.
- **Consequence test:** hand the document to an imaginary designer. Could they rule out half of all possible designs from it? If not, it is not specific enough.
- **Honesty test:** the brand promises only what the product does today or will do soon.

## Shape of `design/brand.md`

```
# <Product> brand
One sentence: what it is, for whom, and why it is different.

## Audience        one person, one moment, what they use now
## Alternatives    table, plus the conventions we follow and the ones we break
## Positioning     the five lines, then the one sentence
## Personality     traits as tensions with consequences; sliders
## Principles      three to five, each with the decision it settles
## Not us          what this brand never does, says or looks like
```

End by asking the user to approve or correct it. Everything after this is built on it.
