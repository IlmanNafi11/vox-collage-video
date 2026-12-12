# Look and prompts

The look is born in the image step. Every generated element and every poster carries
the same collage DNA, or the beats will not feel like one film.

## Common constraints (never drop)

Torn or scissor-cut paper edges, tape, halftone dots, newspaper clippings,
paper-stencil shapes, real paper drop shadows, bold flat color, printed or
illustrated cut-outs with visible print grain. Not 3D, not CGI, not photoreal
render, not smooth digital illustration.

## Element prompt structure

Generate one element per image. Five parts:

```
[1 STYLE BLOCK - identical for every element in the film]
  A single hand-cut PAPER COLLAGE cut-out, editorial zine style. Torn scissor-cut
  edges, halftone print dots, printed texture with visible grain, slight paper
  imperfections. {medium/era terms from the theme}. NOT 3D, NOT CGI, NOT a smooth
  digital illustration.

[2 SUBJECT - one piece, complete silhouette]
  Subject: {the element}, shown whole, centered, filling most of the frame,
  clear readable silhouette, no other objects.

[3 BACKGROUND - flat and plain, for clean cut-out]
  On a plain flat {cream / white / solid contrasting} background, even flat light,
  no shadow cast on the background, no text, no watermark.

[4 PRINT FINISH - from the theme]
  {halftone density, misregistration, aged paper, newsprint, ...}

[5 TECH]
  Square or portrait framing matching the element's shape, high resolution.
```

Rules that matter:

- **Reuse the style block verbatim** for every element. Only the subject changes.
  This is what makes pieces generated separately belong to one collage.
- **One subject per image, whole and centered.** Cropped or overlapping subjects
  cannot be cut out cleanly and cannot be choreographed.
- **Plain flat background.** The cut-out step separates subject from background;
  a busy background becomes fringe and holes. Pick a background color that contrasts
  with the subject's edges, and keep it out of the subject itself.
- **No text inside elements.** Words are set in code where they stay crisp and
  editable. The one exception is a deliberate newspaper-scrap element whose text is
  texture, not information; keep it illegible-small.
- **Printed, not rendered.** Name the print process (halftone, risograph, woodcut,
  screenprint) in every prompt, or the model drifts to smooth illustration and the
  paper feel dies.
- **Consistent texture language.** Edge roughness and halftone density stay constant
  across the film; color is what travels.

## Poster prompt structure (poster mode)

When a beat is one finished poster instead of assembled elements:

```
[STYLE BLOCK as above, scene version]
SCENE as layered paper cut-outs: {main subject}, {a prop}, {a scrap}, {a shape};
elements have clear edges, distinct layers, each with its own drop shadow.
On a bold flat {bg color} paper background.
Leave the top {or bottom} third calmer for the headline banner added later.
Aspect ratio {16:9 | 9:16 | 1:1}, high resolution. No text.
```

Describe distinct pieces with visible edges and shadows even in a poster: it reads
as assembled paper, and the layers give the camera move something to parallax
against when overlays are added in code.

## Vocabulary banks

Pick one term per axis to compose or adjust a theme.

| Axis | Terms |
|---|---|
| Medium | paper collage, torn-paper collage, photomontage, screenprint, risograph, letterpress, linocut, woodcut, lithograph, halftone print, gouache, photocopy |
| Era / movement | Swiss typographic, Bauhaus, mid-century modern, constructivism, Dada photomontage, Pop Art, psychedelic 60s, punk zine, Memphis, Art Deco, WPA poster, atomic-age, retro-futurism |
| Palette | limited 2-3 color, duotone, monochrome plus one accent, riso pink and federal blue, Bauhaus primaries, 70s mustard rust avocado, cream and kraft base, named hex values |
| Type treatment | bold condensed grotesque, geometric sans, slab serif, wood-type, hand-lettered, ransom-note cut letters, stencil, all-caps knockout |
| Print finish | halftone dots, Ben-Day dots, riso misregistration, letterpress deboss, newsprint, kraft cardstock, aged foxed paper, fold creases, deckled edges |
| Mood | playful, bold, urgent, editorial, nostalgic, optimistic, ominous, satirical |

## Theme presets

A theme is one pick per axis plus a motion amplitude. Propose 3-4 that fit the
topic's era, culture, and tone; match the topic, not the language. Generate one
test beat in each and let the user pick by eye.

| Preset | Era | Palette | Type | Finish | Motion | Fits |
|---|---|---|---|---|---|---|
| `newsprint-editorial` | mid-century front page | cream, deep red, mustard, charcoal | bold condensed headline | aged paper, heavy halftone | punchy | news, explainers, editorial |
| `american-retro` | 1950s ad and pulp | bold retro primaries | wood-type, bold slab | halftone, aged | punchy | ads, sports, money, business |
| `swiss-modern` | Swiss typographic | two-color plus red accent | grotesque | clean flat, subtle grain | calm | tech, finance, systems |
| `punk-zine` | 90s DIY | black and white plus one spot color | ransom-note letters | photocopy, misregistration | punchy | rebellion, music, counterculture |
| `constructivist` | 1920s constructivism | red, black, cream | bold condensed diagonal | letterpress, newsprint | punchy | politics, industry, manifestos |
| `wpa-poster` | 1930s public poster | muted three-color | stencil, gothic | screenprint grain | calm | history, labor, public health |
| `groovy-70s` | 1970s | mustard, rust, avocado | bulbous display serif | riso grain | punchy | culture, food, nostalgia |
| `atomic-age` | 1950s futurism | teal, orange, cream | atomic script | halftone | punchy | science, space, future |
| `ink-and-seal` | woodblock and ink | ink black, vermilion, rice paper | brush lettering, red seal | rice-paper grain | calm | East Asian history and culture |
| `gilded-deco` | 1920s luxury ad | cream, champagne gold, charcoal | elegant didone, wide tracking | gold foil, fine halftone | calm | luxury, perfume, heritage brands |

Compose a custom theme by mixing the banks when none fit; record the picks in the
beat map so every later prompt reuses them.
