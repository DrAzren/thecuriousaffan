# The Curious Affan: working notes

## Posting a new episode (Metricool, brand "The Curious Affan")

- **Description: short only.** Title line, one teaser line, the tagline
  "Little Questions. Big Discoveries!", then hashtags. That is exactly what
  `tools/package.js` writes to `output/description.txt`; post that file as
  the text. Do **not** retell the episode's story, list what Affan learns,
  or add fact/tip bullets, a call to action, or any other extra line.
  (Owner's instruction, Episode 016 onward; reconfirmed at Episode 017 and
  again at Episode 018 for every video posted from now on.) The same short text goes to every
  network.
- Networks: Facebook Reel, TikTok, YouTube Short only. Instagram is disabled
  (owner's instruction, from the Episode 070–072 batch onward); do not add it.
- Titles (Facebook / YouTube): `<TAJUK DALAM HURUF BESAR> | THE CURIOUS AFFAN`.
  TikTok title: the short question with one or two emoji.
- YouTube: type `short`, category `EDUCATION`, `madeForKids: false`, tags
  in plain words.
- Media: the rendered MP4 and `output/thumbnail.jpg`, pushed to this public
  repo and referenced by `raw.githubusercontent.com/<owner>/<repo>/<commit>/...`
  URLs (pin the commit SHA, not a branch).
- Timezone for scheduling: Asia/Kuala_Lumpur.

## Narration

- ElevenLabs, voice "Affan Clone", model `eleven_v4`, with emotion tags
  (`[curious]`, `[excited]`, `[trembling voice]`, `[laughs]` ...) where the
  delivery changes.
- Transcribe the chosen take (Scribe) and save it as `audio/words.json`; the
  captions are timed from it.

## Cast

- Use the **original cast** (v1: `makeAffan()` in `shared/affan.js`, `makeMama()`
  in `episodes/038-bawang-menangis/worlds.js`) for every episode, Episode 064
  included. The owner cancelled the 3D avatar versions (the Higgsfield GLB
  models in `shared/glbcast.js` and the procedural v2 in `shared/cast2.js`);
  do not call `useGlbCast()` or `setCastStyle()`. Those files stay in the repo
  unused.
- Mama's tudung: a shell round the head with a neat oval face opening
  (forehead covered above the brows, wrapped under the chin) and a white inner
  band (anak tudung) along the edge. Keep it that way.
