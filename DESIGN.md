# UU Project Hub: design notes

Written before any page code. Everything on the site follows this file.

## Idea

The site should read like a well set printed page that someone has gone over with a pen.
The type is calm and editorial. The pen notes in the margins are real handwriting, rendered
from Prafull's own hand with Ductus, in the one accent colour. Nothing else on the page uses
the accent, so the eye goes to the notes and to the request form.

## Colour

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F4F1EA` | page background |
| `paper-2` | `#FBFAF6` | form fields, raised panels |
| `ink` | `#1B1B1F` | body text, rules, headings |
| `muted` | `#5D5B56` | secondary text, captions |
| `rule` | `rgba(27,27,31,0.16)` | hairlines |
| `accent` | `#2B40B0` | ballpoint blue: pen notes, links, focus, primary button |
| `accent-tint` | `#E5E8F6` | selected chips, focal diagram stage |
| `error` | `#A3301F` | form errors only, never decorative |

One accent. No gradients, no glows, no shadows. Borders are 1px hairlines.

## Type

Two families, both from Google Fonts:

- **Fraunces** (variable, optical size on) for display, headings and the wordmark.
- **IBM Plex Sans** for body, labels, form and the diagram.

Fixed scale in px: `12 / 14 / 16 / 20 / 28 / 40 / 64`.
Body 16 on 1.6 line height. Headings 1.1 to 1.2. Eyebrow labels are 12px Plex Sans,
uppercase, letter spacing 0.14em, in `muted`.
On screens under 720px wide the 64 step becomes 40 and the 40 step becomes 28.

## Spacing

Fixed scale in px: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128`.
Content column max 1120px with a 240px margin column on wide screens, where the pen notes sit.
Sections are separated by 96px and a hairline rule (64px on mobile).

## Shapes

Corner radius 2px on inputs and buttons, 0 elsewhere. No pill shapes except the language chips,
which use 2px as well.

## Handwriting

- Rendered with Ductus from Prafull's style profile, black gel pen, then recoloured to `accent`.
- Saved as cropped SVG in `assets/hand/`. Only generated output is in this repo. The style
  profile, sample photos and any private data stay off GitHub.
- Used for: the hero note, margin notes beside services, the form notes and the signature.
  Never for body copy or anything someone must read to use the site.
- Each handwritten image has alt text with the exact words.

## Diagram

One diagram: the request process, drawn as a Steps figure (five stages, one focal stage,
no connectors) following the diagram-design system with these tokens. Source in
`diagrams/process.html`, inlined in the page. On phones it is replaced by the same steps as
an ordered list, so the page never scrolls sideways.

## Writing

Plain, direct English. Short sentences. No em dashes, no emoji, no invented numbers,
reviews, client counts or response time promises. Prices are quoted per project.
"UU Project Hub" is the brand name only and is not expanded.

## Files

Tokens live in `css/tokens.css`, layout in `css/style.css`, motion in `css/motion.css`.
The form is `js/form.js`. Pointer tilt, write-on, reveals and the magnetic button
are `js/effects.js`, and they are not loaded by the form.

## Motion

Motion is an accent, not the structure of the page. It uses only `transform` and
`opacity`, and it is off when the user has asked for reduced motion, or when
JavaScript is missing (everything is visible by default).

- Sections and the handover list fade in as they enter the viewport.
- Handwritten notes clip in from the left, as if the line is being written.
- On a fine pointer, the hero note and the service rows tilt a few degrees toward
  the cursor, and the main buttons ease slightly toward it.
- The process diagram's five stages enter in order. The "Scope and quote" stage
  lifts once, because that is the decision point.

There is no glow, no multi-hue gradient, and no shadow. Pointer effects are off
on touch screens and on viewports narrower than 720px, so the form and the
layout stay quick on a phone.
