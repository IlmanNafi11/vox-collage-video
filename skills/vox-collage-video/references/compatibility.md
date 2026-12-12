# Compatibility

This skill follows the agentskills.io open standard: a folder whose name matches
the `name` in `SKILL.md` frontmatter, a description under 1024 characters, and
progressive disclosure through `references/`. Hermes-specific fields live under
`metadata.hermes` and are ignored by other agents.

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

- An agent with still-image generation (for elements and posters) and terminal
  access. No video-generation model is used at any stage.
- Node.js 18+ for the bundled Remotion template, or a Rust toolchain for the
  fframes alternative (see `engines.md`).
- Python 3 with Pillow and a background-removal model for cut-outs
  (`scripts/cutout.py`; rembg with an alpha-matting model is the reference setup).
- ffmpeg for inspection, audio assembly, and format conversion.
- Optional: any text-to-speech and music source the user already has, for
  narration and score. The film works muted with captions alone.

## Portability rules

- Nothing in the skill depends on a specific image model, TTS vendor, music
  service, or cloud API. Prompts are written to the structure in
  `look-and-prompts.md`, which any modern image model follows.
- All rendering is local and deterministic. The same project re-renders to the
  same film on any machine with the template's dependencies.
- Fonts are vendored in the template; no network fetch happens at render time.
