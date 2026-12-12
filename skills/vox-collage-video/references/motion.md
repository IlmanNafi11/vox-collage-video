# Motion choreography

Motion is deterministic code: every element is a layer with keyframed position,
scale, rotation, and opacity, eased with named curves. The craft is in the
choreography rules, not in per-frame hand tuning.

## The two axes

Camera and element motion are independent. One camera move per beat, and as much
element motion as the scene earns.

### Camera moves (flat-safe vocabulary)

Uniform translate and uniform scale only. Anything that warps perspective or
rotates text off-axis breaks the paper illusion.

| Move | Realization | Job |
|---|---|---|
| `static` | locked frame, elements still move | let a stat or payoff land |
| `push_in` | slow uniform scale-up | tension, focus |
| `pull_out` | slow uniform scale-down | reveal, big picture |
| `pan` | horizontal translate | read a row, follow a route |
| `tilt` | vertical translate | reveal scale, countdown |
| `parallax` | layers translate at different rates by depth | the living-paper signature |

Anti-monotony is the biggest rhythm lever: no two adjacent beats share a camera
move, alternate scale and translate families, and reserve `static` for the payoff
so the motion drop signals "this is the point". A timeline film may pan the same
direction beat to beat to feel like moving through time, breaking the pattern on
the turning point.

### Element entrances

| Entrance | Motion | Use |
|---|---|---|
| `fly_in` | from off-frame with slight spin, overshoot settle | hero arrivals, traveling elements |
| `slap` | from enlarged, snap down to rest size | headlines, stamps, seals, punch beats |
| `drop` | fall from above with a bounce | props landing on a surface line |
| `pop` | scale 1.3 to 1.0 in place, fade in | details appearing inside a settled scene |
| `slide` | translate in from one edge, no overshoot | strips, banners, supporting pieces |
| `fade` | opacity only | background scraps, texture layers |

Entrance timing: stagger pieces 4-8 frames apart, hero last, landing on the
narration's emphasis word. A beat's assembly completes within its first 40%;
the rest is resting motion and reading time.

## Resting motion

Settled pieces are never dead still. Each layer carries a low-frequency wobble:
rotation sway of at most 1.5 degrees, position drift of a few pixels, scale
breathing under 1%, each with its own phase so pieces do not move in lockstep.
Halftone fields pulse gently; tape corners flutter by a degree or two. Amplitude
stays small near text.

## Easing

- Entrances settle with a single slight overshoot (spring, damping around 17,
  stiffness around 210, or a back-out cubic). Paper snaps; it does not glide to a
  stop like a UI card.
- Camera moves ease in and out over the whole beat, never linear, never snapping.
- Exits are fast and decisive: pieces leave in 8-12 frames, or the beat hard-cuts.
  Slow fades between beats read as slideshow, not collage.

## Transitions between beats

- **Hard cut** (default): new background color, new assembly. The color change is
  the transition.
- **Whip**: fast horizontal translate with directional blur on the outgoing frame,
  used sparingly between high-energy beats.
- **Element carry**: one piece (the traveling hero) flies across the cut into the
  next beat while everything else changes. Strong continuity device; use once or
  twice per film.
- **Paper tear / page turn**: a torn-edge mask sweeps the frame. Earn it on a
  chapter change, not every beat.

## Procedural paper VFX

Drawn in code, keyed to the beat palette, off by default and opted in per beat:

- **Confetti**: small paper scraps drifting down through the beat. A little goes a
  long way; density follows the beat's energy.
- **Starburst**: radiating paper rays behind a hero or stat. Only where the beat
  is a genuine reveal or payoff; a burst behind every beat is a template defect.
- **Halftone field**: dot gradient anchoring a corner or behind the headline.
- **Tape strips**: semi-transparent tape over element corners, rotated a few
  degrees, selling the assembled-by-hand feel.
- **Impact shake** (`ImpactShake`): decaying shake synced to slap and drop
  landings, amplitude around 14px decaying over about a second. Punch beats
  only; a shake on every entrance is noise.
- **Label tags** (`LabelTag`): paper tag plus dashed leader line to the part it
  names, slapping in narration order on mechanism beats.
- **Stat numbers** (`StatNumber`): the figure as headline, slap entrance,
  count-up only for quantities that genuinely accumulate.
- **Scrapbook card** (`ScrapbookCard`): an anchored photo presented as a tilted
  print with a paper border, for beats where the real photo itself is the
  evidence.

## Rules

- Rigid paper only: pieces slide, pivot, flap, and scatter as flat cut-outs. No
  morphing, melting, or bending.
- Text never moves except as a whole banner entrance; letters do not wobble
  individually unless the theme is ransom-note.
- One traveling hero element per film segment, not per beat.
- Rich element motion is safe and encouraged: several pieces moving at once is
  where the energy lives. The limits are rigidity, text stability, and flatness.
