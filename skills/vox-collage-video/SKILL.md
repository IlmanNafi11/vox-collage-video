---
name: vox-collage-video
description: >
  Produce a Vox-style paper-collage explainer or ad video from a topic, a photo, or a
  product shot: story beats, generated collage cut-out elements, piece-by-piece paper
  motion, bold cut-out headlines, captions, and optional voice-over and music, rendered
  to MP4 entirely with code. Use whenever the user wants a "Vox style" video, a
  paper/torn-paper collage animation, a motion collage, a scrapbook explainer, or a
  punchy narrated collage ad, even if they never say the word Vox. The only generative
  step is still-image generation; all motion is deterministic code, so the result is
  exact, reproducible, and text never warps.
metadata:
  hermes:
    category: creative
    requires_toolsets: [terminal]
  version: 1.1.0
---

# Vox Collage Video

Turn a topic into a finished **Vox-style paper-collage video**: hand-cut paper cut-outs,
torn edges, tape, halftone dots, newspaper scraps, one bold flat color per beat, big
cut-out headlines, pieces flying in and assembling beat by beat, with captions and
optional narration and music.

## The core idea

The collage look and the collage motion are two separate steps, and both are under your
control:

1. **The look is born in the image step.** You generate the collage *elements* as still
   images: printed-texture cut-outs of the subject, props, and scraps. Rich, clearly
   separated pieces with visible edges are what make a frame read as assembled paper
   instead of a smooth illustration.
2. **The motion is choreographed in code.** Each element is a layer with its own
   entrance (fly-in, slap, drop, pop), resting wobble, and exit, composited over a paper
   background with a slow camera move. Headlines and captions are real typography drawn
   by the renderer, so text is always crisp and never morphs.

Because motion is code, every frame is exact and re-renderable: change a word, a color,
or a timing and re-render in minutes. Nothing downstream can smear a headline or redraw
a face.

## Workflow

1. **Beat map (approval gate).** Read `references/concept-and-story.md`, pick a narrative
   arc that fits the topic, and write the beat map: one headline, one narration line,
   one background color, and 3-6 named elements per beat. Beat 1 is a hook that lands
   in under 3 seconds. Show the beat map to the user before generating anything.
2. **Look (approval gate).** Read `references/look-and-prompts.md`, propose 3-4 theme
   presets that fit the topic's era and tone, generate one test element or one test
   beat in each, and let the user pick by eye. The picked theme fixes medium, palette,
   type treatment, and print finish for the whole film.
3. **Elements.** Generate every element as its own still image on a flat, plain
   background, then cut it out to a transparent PNG with AI matting. Follow
   `references/elements.md`: one subject per image, printed texture, clear silhouette,
   edge verification at 200% zoom. Reuse elements across beats; a shared pool of
   8-14 pieces usually covers a 30-second film.
4. **Compose and choreograph.** Build the film in the template (`template/`): one
   `CollageBeat` per beat, elements placed as layers, entrances staggered on the
   narration's emphasis words, one camera move per beat, varied between adjacent
   beats. Rules in `references/motion.md`.
5. **Type and captions.** Headline banner per beat, captions timed per beat, both in
   code. See `references/typography-and-captions.md`.
6. **Audio (optional but recommended).** Narration from any text-to-speech the user
   already has, music from any source they have rights to, ducked under the voice.
   The film must also work muted: captions carry the story alone. See
   `references/audio.md`.
7. **Render and verify.** Render stills first, inspect every beat, fix, then render
   the MP4. Run `references/qa-checklist.md` before delivering.

## Two composition modes

- **Layered mode (default).** Elements are separate cut-outs assembled in code.
  Piece-by-piece entrances, parallax, exact text, full control. This is the mode
  that produces the signature assembled-collage motion.
- **Poster mode.** One finished collage poster image per beat, animated with a slow
  camera move plus code-drawn overlays (tape, halftone, confetti, headline banner).
  Faster to produce, less dramatic motion. Use it when a beat's scene is too complex
  to decompose, and mix modes freely across beats.

## What makes it read as Vox collage

- Torn or scissor-cut edges on every piece, each piece casting a real paper shadow.
- Printed texture everywhere: halftone dots, newsprint, riso grain. Never smooth CGI,
  never glossy 3D, never clean vector flatness without print finish.
- One bold flat background color per beat; the palette travels across beats to carry
  mood (sepia past to pop present to gold payoff, for example).
- A big cut-out headline per beat, 2-4 words, on a torn-paper banner.
- Visible assembly: pieces arrive, slap down, settle with a slight overshoot, and keep
  a gentle paper wobble. A static poster with a slow zoom is not enough.
- A cut or a major visual change every 3-5 seconds.

## Template

`template/` is a runnable Remotion project (React + SVG, CPU render) with the
component library (`CutoutLayer`, `HeadlineBanner`, `PaperBackground`, `TapeStrip`,
`HalftoneField`, `Starburst`, `Confetti`, `CaptionBar`, `CameraRig`,
`ImpactShake`, `LabelTag`, `StatNumber`, `ScrapbookCard`) and
a worked example. Copy it per project, replace the example's elements and beats, and
render. `references/engines.md` covers the render engine choice, including the
fframes (Rust/SVG) alternative and how the same layer model maps onto it.

## References

- `references/concept-and-story.md` - narrative arcs, hook, pacing, beat schema
- `references/look-and-prompts.md` - the look layer: prompt structure, vocabulary, themes
- `references/elements.md` - generating and cutting out elements, quality bar
- `references/motion.md` - entrances, camera moves, choreography rules
- `references/typography-and-captions.md` - headlines, banners, captions
- `references/audio.md` - narration, music, mixing, muted-first rule
- `references/engines.md` - Remotion template and the fframes alternative
- `references/qa-checklist.md` - pre-delivery checks
- `references/compatibility.md` - installing this skill in different agents
