# Render engines

The layer model is engine-independent: a beat is a stack of image layers with
keyframed transforms, procedural paper shapes, and real typography, rendered
frame by frame to MP4. Two engines implement it.

## Remotion (bundled template)

`template/` is a complete Remotion project: React components per collage device,
CPU rendering through headless Chromium, vendored fonts, stills and video render
scripts.

- Write beats as React components; edit a beat and re-render stills in seconds.
- Render stills for review, a draft MP4 for motion review, then the final.
- A 30s 720x1280 film renders in a few minutes on a modest machine;
  1080x1920 takes proportionally longer.

## fframes

fframes (github.com/dmtrKovalenko/fframes) renders video from Rust: every frame
is an SVG tree returned by a Rust function (`svgr!` macro), drawn by Skia on GPU
or its CPU backend, encoded through ffmpeg libraries. MIT licensed. It is the
engine for batch variants, long films, and heavy vector scenes.

Install the skill and scaffold:

```bash
npx skills add https://fframes.studio
cargo install --locked cargo-fframes
cargo fframes new my-video --format portrait --fps 30
```

Use `--backend cpu` on machines without a suitable GPU. The first build fetches
prebuilt Skia and ffmpeg libraries on macOS and Linux; start it first and write
scenes while it builds. The project CLI renders the film, opens a real-time
preview, and exports frames and contact sheets for the stills-review loop.

The layer model maps directly:

| Skill concept | fframes |
|---|---|
| Beat | a `Scene` with its own duration |
| Element layer | cut-out PNGs in `media/`, embedded by `include_media_dir!`, placed as `<image href="element.png">` inside a `<g transform>` |
| Entrance keyframes | `frame.animate(timeline!(...))` on transform and opacity, spring easings available |
| Resting wobble | a looping timeline or a sine of frame time in the transform |
| Headline banner | SVG path for the torn strip plus `<text>` with a loaded font |
| Halftone, starburst, tape | SVG circles, polygons, and rects generated in Rust |
| Captions | the captions feature (VTT/JSON word timings) or plain `<text>` |
| Narration and music | the audio map placing sound files on the timeline |

Production wiring: put cut-out PNGs and TTF fonts in `media/`; reference
elements by file name in `<image href>` and fonts by family name in
`<text font-family>`. Paper shadow is an SVG `feDropShadow` filter on the
layer group. Entrances are transform offsets driven by a settle curve of
local beat time; the camera is a scale about the frame center. A 30s
1080x1920 collage film renders on the CPU backend in a few minutes.

## Either engine

- Fonts are vendored locally and loaded from disk, never fetched at render time.
- Elements are transparent PNGs; the engine never re-generates imagery.
- Stills review before full render, draft render before final, QA checklist
  before delivery. The engine changes; the gates do not.
