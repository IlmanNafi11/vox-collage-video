# Concept and story

The story layer decides whether the film holds attention. The look layer
(`look-and-prompts.md`) decides whether it reads as collage. Keep them separate:
pick the arc from the topic, pick the theme from the era and tone.

## Narrative arcs

Pick one arc. Recommend from the topic, let the user confirm.

| Arc | Fits | Beat shape |
|---|---|---|
| `hook_payoff` | any single idea; safest default | Hook, Context, Build, Payoff, Button |
| `timeline` | history, evolution, journeys | Start, event, event, turning point, present, takeaway |
| `how_it_works` | product, process, system | Hook, what it is, 2-3 shown steps, benefit, CTA |
| `pas` | pain-aware ads | Problem, Agitate, Solve, Proof, CTA |
| `bab` | the after sells better than the pain | Before, After, Bridge, CTA |
| `aida` | cold-audience ads | Attention, Interest, Desire, Action |
| `man_in_hole` | comeback, transformation, case study | OK, fall, deepen, climb out, better than before |
| `myth_buster` | correcting a misconception | Fact first, the myth, expose the fallacy, what to believe |
| `listicle` | tips, rankings | Promise, item, item, item, number one, recap |
| `origin` | founder, why we exist | World, spark, leap, struggle, breakthrough, today |
| `story_spine` | mission, brand tale | Once, every day, until one day, because, until finally, ever since |

Topic heuristic: history or evolution goes to `timeline`; a mechanism goes to
`how_it_works`; a product ad goes to `pas`, `bab`, or `aida`; a misconception goes
to `myth_buster`; a comeback goes to `man_in_hole`; everything else starts at
`hook_payoff`.

## Hook, pacing, beat count

- **Hook in under 3 seconds.** Beat 1's headline carries the payoff promise: a bold
  claim, a provocative question, a surprising stat, or a mistake callout. Never spend
  beat 1 on setup.
- **Cut or change something major every 3-5 seconds.** A beat runs 4-6 seconds; no
  single composition holds longer than about 7 seconds.
- **Beat count:** 15s = 3-4 beats, 30s = 6-8 beats, 60s = 10-12 beats. Narration runs
  roughly 2.5 words per second; a 30s film is about 70-80 words.
- **Proportions:** hook 1-3s, body 70-80%, payoff 10-20%, end card or CTA at most 2s.
- **Endings:** hard cut on the payoff (default, drives rewatches), a quick CTA of
  3-5 words, or a loop close where the last line mirrors the first.

## The beat map

Write the beat map before generating any image. It is the approval gate: the user
approves story, headlines, and palette travel while changes are still free.

```json
{
  "project": "why-coffee-costs-more",
  "topic": "Why coffee keeps getting more expensive",
  "language": "en",
  "aspect": "9:16",
  "duration_s": 30,
  "arc": "hook_payoff",
  "theme": "newsprint-editorial",
  "beats": [
    {
      "id": 1,
      "headline": "COFFEE IS BROKEN",
      "narration": "Your morning coffee costs more than ever. Here is why.",
      "bg": "#e8dcc3",
      "feel": "urgent, editorial",
      "camera": "push_in",
      "elements": ["coffee cup cut-out", "price tag", "rising arrow scrap"]
    }
  ]
}
```

Per beat, decide:

- **headline**: 2-4 words, the beat's claim in poster form. It is set in code, so it
  can be edited after rendering stills.
- **narration**: one sentence, written to be spoken. Mark the emphasis word; the
  hero element lands on it.
- **bg**: one bold flat color. Plan the palette travel across the whole film first,
  then assign per beat.
- **elements**: 3-6 named pieces. Name them as physical cut-outs ("engraved coffee
  sack", "torn map scrap"), not as scene descriptions. Elements repeat across beats;
  list the shared pool once and reference it.
- **camera**: one move per beat from the safe vocabulary in `motion.md`, varied
  between adjacent beats, `static` reserved for the payoff.

## Story rules

- **One claim per beat.** If a beat needs two sentences to explain, it is two beats.
- **Show the mechanism, not just the mood.** At least one beat visualizes how the
  thing works: parts labeled, a route traced, a quantity compared. Collage pieces
  are diagrams as much as decoration.
- **Every element earns its place.** A piece that could move to a different topic
  unchanged is filler; replace it with something specific to this subject. One
  traveling hero element (a paper plane, a coin, a bean) may cross the frame on a
  key beat; the same flyer in every beat reads as a formula.
- **Facts are checked before scripting.** Verify every number the narration or a
  headline carries, and keep soft figures visibly qualified ("up to", "about").
  Generated imagery illustrates; it is never evidence for a real event, person, or
  named product.
- **Write for muted first.** Captions alone must tell the story; narration adds
  voice, not missing information.
