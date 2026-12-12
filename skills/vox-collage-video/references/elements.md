# Elements: generation and cut-out

Elements are the quality ceiling of the film. Typography, motion, and sound cannot
lift a beat whose pieces look like smooth clip-art. Produce them deliberately.

## The pool

Plan a shared pool of 8-14 elements for a 30-second film, named in the beat map:

- **Hero elements** (1-3): the subject itself, large, detailed, reused across beats
  at different scales and crops.
- **Supporting props** (4-8): objects that carry the mechanism or the evidence.
- **Scraps and shapes** (3-6): torn map fragments, newspaper strips, arrows, stars,
  seals, geometric paper shapes. These fill composition and carry transitions.
- **People**: printed-texture figures (engraving, mural, halftone photo) rather
  than photoreal faces, unless the user supplies a real photo to anchor (below).

## Generation

Follow the element prompt structure in `look-and-prompts.md`. Generate larger than
the largest on-screen size; an element that fills half a 1080-wide frame should be
at least 1000px on its long side. Re-roll weak pieces now; generation is the cheap
stage, and a muddy silhouette stays muddy at every later stage.

Check each generated element before cut-out:

- Whole subject visible, nothing cropped by the frame edge.
- Silhouette readable at thumbnail size.
- Printed texture present; no smooth CGI shading, no glossy highlights.
- Background flat and uniform, contrasting with the subject's edges.
- No stray text, watermark, or second subject.
- The element matches the claim it will sit beside. A wrong-era ship or a
  wrong-species animal is a defect even when it looks good.

## Cut-out

Cut each element to a transparent PNG with AI matting (a background-removal model),
not color keying: keying eats halftone dots and torn edges, matting preserves them.
`scripts/cutout.py` wraps this: it mattes, trims to content, and writes
`elements/<name>.png`.

Then verify, every time:

1. Composite the cut-out over the beat's background color and over a contrasting
   color. Fringe that is invisible on one shows on the other.
2. Inspect edges at 200% zoom: no halo, no background islands inside loops or
   between limbs, no eaten thin parts (antennae, rigging, stems).
3. If the fringe carries the generation background's color, regenerate on a
   background closer to the beat's palette, or despill. A light fringe on a dark
   beat is the most common visible defect; generating on a mid-tone paper color
   close to the film's palette makes residual contamination invisible.

Keep the torn-paper edge in the artwork itself: ask for it in the prompt and let
matting keep it. Do not add a synthetic white sticker border unless the theme
calls for sticker treatment; a uniform border on every piece flattens the collage.

## Anchoring a real photo or product

When the user supplies a photo (a person, a product), the subject is cut out as a
photographic sticker and never redrawn: matte the supplied image, keep identity,
label typography, and colors pixel-faithful, and generate the paper world around
it. Scope halftone and print texture to the generated surroundings, never onto the
anchored subject. Poses and gestures come from choreography (position, rotation,
scale), not from regenerating the subject.

## File discipline

- `elements/` holds final transparent PNGs, named by pool name (`coffee-cup.png`).
- Keep the raw generations in `elements/raw/` so a cut-out can be redone without
  regenerating.
- Record each element's prompt in the beat map or a sidecar file; a matching
  replacement piece months later depends on it.
