# Vox Collage Video

An agent skill that turns a topic into a finished **Vox-style paper-collage
explainer or ad video**: story beats, generated collage cut-out elements,
piece-by-piece paper motion, bold cut-out headlines, captions, and optional
voice-over and music, rendered to MP4 entirely with code.

The only generative step is still-image generation. All motion is deterministic
code, so text never warps, faces are never redrawn, and every frame is exact and
re-renderable. Nothing depends on a specific image model, TTS vendor, music
service, or cloud API: any agent with image generation and a terminal can run it,
and rendering is local.

## How it works

```
topic
  |- 1. beat map      pick a narrative arc, write the beats     (approval gate)
  |- 2. look          propose themes, generate a test beat      (approval gate)
  |- 3. elements      generate cut-outs, AI-matting to PNG
  |- 4. choreograph   layers, entrances, camera, headlines, captions, in code
  |- 5. audio         optional narration + music from sources you already have
  |- 6. render        stills review, draft, final MP4, QA checklist
```

Two composition modes: **layered** (elements assembled piece by piece, the
signature motion) and **poster** (one finished collage poster per beat with a
slow camera move and code overlays). Mix freely across beats.

## What's in the box

```
skills/vox-collage-video/
  SKILL.md            the skill: workflow the agent follows
  references/         concept-and-story, look-and-prompts, elements, motion,
                      typography-and-captions, audio, engines, qa-checklist,
                      compatibility
  template/           runnable Remotion project: component library
                      (CutoutLayer, HeadlineBanner,
                      PaperBackground, TapeStrip, HalftoneField, Starburst,
                      Confetti, CaptionBar, CameraRig, ImpactShake,
                      LabelTag, StatNumber, ScrapbookCard) plus a worked example
  scripts/            cutout.py (AI-matting element cut-out), setup/render helpers
```

The render engine is replaceable: `skills/vox-collage-video/references/engines.md` maps the same layer
model onto fframes (Rust/SVG, MIT) for batch or GPU rendering.

## Install

Claude Code, Codex, Cursor and other Agent Skills compatible agents:

```bash
npx skills add IlmanNafi11/vox-collage-video
```

Hermes:

```bash
hermes skills tap add IlmanNafi11/vox-collage-video
hermes skills install IlmanNafi11/vox-collage-video/skills/vox-collage-video
```

## Requirements

- An agent with still-image generation and terminal access
- Node.js 18+ for the bundled template (or Rust for the fframes alternative)
- Python 3 with Pillow and rembg for element cut-outs
- ffmpeg for inspection and audio assembly

## Version

1.1.0

## License

MIT. Fonts in `skills/vox-collage-video/template/public/fonts/` are vendored under their own open font
licenses (Anton, Archivo, Playfair Display).
