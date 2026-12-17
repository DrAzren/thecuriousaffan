# ABC Song with Affan

- `ABC_Song_Affan.mp3` — final mix, 1:30. Vocal converted to the "Affan Clone" voice.
- `ABC_Song_original_ElevenLabs_voice.mp3` — the song as generated, with ElevenLabs' own child singing voice (reference).

## How it was made

1. Song generated once with ElevenLabs Music (`eleven_music_v2_5`, 90 s, custom lyrics). A cloned voice cannot be used as the singer there, so the song was generated with the model's own voice.
2. Vocal and backing music separated locally (Demucs).
3. The three sung sections (29 s) converted once to the "Affan Clone" voice with ElevenLabs Voice Changer (`eleven_voice_changer_v2`).
4. The converted vocal came out about 5 semitones lower than the melody, so it was re-tuned locally to the original melody (WORLD vocoder), then mixed back over the backing music.

Structure: intro 0:00–0:17, verse 1 0:17–0:26, music 0:26–0:43, verse 2 0:43–0:52, music 0:52–1:01, chorus 1:01–1:10, outro 1:10–1:30.

## Lyrics

A, B, C, D, E, F, G
Come and sing along with me
H, I, J, K, L, M, N
Clap your hands and sing again

O, P, Q, R, S, T, U
I love learning, how about you?
V, W, X, Y and Z
Now I know my ABC!

A to Z, A to Z
Twenty-six letters, sing with me
Little questions, big discoveries
Now I know my ABC!
