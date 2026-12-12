# Typography and captions

All words are set in code. That is a feature: headlines stay crisp at any scale,
captions are exact, and a wording change costs a re-render, not a regeneration.

## Headline banner

One headline per beat, 2-4 words, on a torn-paper banner:

- Banner is a paper strip with irregular torn edges, slight rotation (1-3 degrees),
  real drop shadow, optional tape at one corner. The template's `HeadlineBanner`
  draws it procedurally so every banner shares the film's edge language.
- Type follows the theme: bold condensed grotesque is the workhorse; slab, stencil,
  wood-type, or ransom-note per theme. All-caps, tight leading, sized to fill the
  banner width.
- Entrance is `slap`: banner arrives enlarged and snaps to rest, timed with or just
  after the hero element. It then holds still for the rest of the beat.
- A small subtitle or kicker may sit under the headline in a contrasting style
  (italic serif against condensed sans reads editorial). Keep it to one short line.
- A red seal or stamp accent is optional theme dressing; use it consistently or
  not at all.

Headline placement alternates (top, bottom, left) with composition, but never
covers the hero element's face or the mechanism being shown. Leave calm space for
it when composing the beat.

## Numbers and stats

A stat beat sets the number huge (it is the headline) with a short label under it.
Count-up animation is allowed for quantities that genuinely accumulate; a static
slap is better for a single shocking figure. Qualifiers ("up to", "about") are
part of the stat and set at readable size, never footnoted away.

## Labels and annotations

Mechanism beats label parts with small paper tags and hand-drawn-feeling arrows or
leader lines, appearing in narration order. Labels are short nouns; the narration
carries the verbs. Keep at most 4 labels on screen at once.

## Captions

- Burned-in captions, one narration sentence per beat, timed to the beat (or to
  word timings when narration audio exists).
- Style: cream paper strip or clean white text with a soft shadow, bottom safe
  area, never over the headline banner. The template's `CaptionBar` provides both.
- Two lines maximum, large enough to read on a phone at arm's length. If a sentence
  needs three lines, split the beat.
- Captions carry the story muted. Check by watching the render with sound off
  before delivery.
- Offer a clean version without burned captions when the user will subtitle in
  post; render both from the same project by toggling one prop.

## Fonts

Vendor font files locally in the project and load them from disk. Remote font
loading can time out or fail offline and silently substitute a wrong face. The
template ships Anton (condensed display), Archivo (grotesque), and Playfair
Display italic (editorial accent); add theme fonts the same way, checking each
font's license for the intended use.
