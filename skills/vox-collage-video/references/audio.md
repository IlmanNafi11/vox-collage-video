# Audio

Audio is assembled from parts the user already has access to. The skill prescribes
the mix, not the vendor.

## Narration

- One consistent narrator for the whole film. Pick a voice that fits topic and
  language; documentary topics want a measured delivery, ads want pace.
- Generate or record narration per beat as separate files (`audio/beat-1.wav`, ...)
  so timing can be adjusted beat by beat. Beat duration follows the narration,
  not the other way around: measure each file, set the beat length to narration
  plus 0.4-0.8s of breathing room.
- Any text-to-speech the user has works, as does a phone recording cleaned up.
  Voice cloning only with the voice owner's consent.
- Write narration to be spoken: short sentences, emphasis word marked in the beat
  map, numbers written as they should be read.

## Music

- Instrumental only under narration. Match the theme's era: newsprint editorial
  takes dry percussion and upright bass; atomic-age takes theremin and vibraphone;
  punk-zine takes raw guitar. Name the era in whatever music source is used.
- One track for the film, or one per act with a hard change on the turning point.
- Use music the user has rights to: their library, a licensed stock track, or a
  generated track from a tool they subscribe to.

## Mix

- Narration sits clearly above music: duck music 10-14 dB under the voice, or
  sidechain-duck so it breathes back up in pauses.
- Paper sound effects sell the medium: a soft slap on banner landings, a rustle on
  transitions, a stamp thump on the seal. Keep them sparse and quiet; every
  entrance does not need a sound.
- Loudness: normalize the final mix to about -14 LUFS integrated for social
  platforms, true peak under -1 dB.
- The muted test is mandatory: captions alone tell the story. Audio adds voice and
  energy, never missing information.

## Assembly

The template mixes audio in the render (narration and music as timeline tracks).
For finer control, render the video silent and mix in any editor or with ffmpeg:
concat beats, lay narration, duck music, normalize. Either way, verify sync by
checking that each beat's hero landing still hits its emphasis word in the final
file.
