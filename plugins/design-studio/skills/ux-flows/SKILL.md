---
name: ux-flows
description: Design how a product works before designing how it looks - user jobs, the object model, information architecture, navigation, task flows, and the states and edge cases of every screen. Use when the user asks for a user flow, user journey, onboarding, information architecture, navigation structure, wireframes, "how should this feature work", or when a feature is about to be built with no flow defined.
---

# UX flows

Most bad interfaces are well-drawn answers to the wrong structure. This skill settles structure first: what people are trying to get done, what things exist in the product, how they move between them, and what happens when reality is messier than the happy path.

Read `design/brand.md` for the audience and principles. Output: one file per flow in `design/flows/`, plus `design/flows/structure.md` for the object model and navigation.

## 1. Start from the job

Write the job as a situation, not a feature: **"When** I get a customer complaint by email, **I want to** see everything we know about that customer, **so I can** reply without asking them to repeat themselves."

Then state what success looks like to the person, and how you would measure it (time to first result, steps, errors, whether they come back).

Ask the user for anything the repository does not say about the audience's context: device, expertise, frequency of use, what they were doing just before. Something used fifty times a day is designed for speed; something used twice a year is designed to be self-explanatory. These pull in opposite directions.

## 2. Model the objects

List the nouns the user thinks in (invoice, customer, workspace). For each: its attributes, the actions possible on it, and how it relates to the others. This is the object model, and navigation should fall out of it: the top-level destinations are usually the main objects, each with a list view and a detail view.

Structure built on objects survives new features. Structure built on features ("Import", "Reports", "Tools") turns into a junk drawer.

Resource for the user: Sophia Prater's object-oriented UX (ooux.com).

## 3. Design the critical flow first

The critical flow is the shortest path from arriving to getting the first real value. Design it before anything else, and draw it as a Mermaid flowchart with decisions and failure branches.

Then cut it:
- Count steps and decisions. For each, ask: can the product do this for them, assume a sensible default, or ask later?
- Ask for information at the moment it is needed, and say why it is needed.
- Let people see value before asking them to sign up, configure or pay, wherever the product allows.
- Never dead-end. Every screen has a way forward and a way back.

## 4. Specify each screen

| Field | Content |
|---|---|
| Purpose | The one thing this screen is for |
| Primary action | Exactly one. Everything else is secondary |
| Shows | The data, in priority order |
| Comes from / goes to | Entry points and exits |
| States | See below |

**States are where quality shows.** For every screen, decide:

- **Empty:** first use (teach and invite), cleared by the user (confirm it is done), no results (say why, offer a way out).
- **Loading:** a skeleton of the layout if it is quick; progress and a description if it is slow.
- **Partial:** some data arrived, some failed.
- **Error:** what the person sees, what they keep (never their typed input lost), how they retry.
- **Success:** what confirms it, and where they go next.
- **Too much:** 10,000 rows, a 200-character name, a missing image.
- **No permission, offline, expired session.**

Test each layout against zero, one and many items.

## 5. Principles to apply

- **Follow conventions unless there is a reason not to.** People spend most of their time in other products and arrive with those habits. Spend novelty where the product is different, not on the settings page.
- **Recognition over recall.** Show options; do not make people remember them.
- **Prevent errors before explaining them:** constrain inputs, give good defaults, disable what cannot work and say why.
- **Undo beats "are you sure?"** People click through confirmations without reading them. Keep confirmation for what cannot be undone.
- **Fewer choices at each step.** Show what most people need; put the rest one step away.
- **Complexity does not vanish; someone carries it.** Wherever possible it should be the product, not the person.
- **People remember the peak and the end.** Make sure the moment of first success and the final step are good.
- **Keep the person informed:** every action gets a visible response within a tenth of a second, even if the work takes longer.

Resource: Nielsen Norman Group's ten usability heuristics (nngroup.com/articles/ten-usability-heuristics).

## 6. Check it without users

Do a cognitive walkthrough: go through the flow as the person from step 1, and at every step answer honestly:

1. Will they know what to try to do here?
2. Will they see the control that does it?
3. Will they understand that this control does what they want?
4. After acting, will they see that it worked?

Any "no" or "maybe" is a finding. Then propose a five-person test: three to five tasks phrased as goals ("You got this email; find out what the customer last ordered"), never as instructions that name the buttons. A walkthrough finds the obvious problems; only watching real people finds the rest, and the user should know which one has been done.

## Shape of a flow file

Job and success measure · the person and their context · flowchart · screen table with states · open questions · what was deliberately left out and why.
