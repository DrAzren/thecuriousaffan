#!/usr/bin/env python3
"""Soundtrack for Episode 078, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a bright mirror shimmer, a twinkling ray of
light bouncing off the glass, paper rustles, and an ambulance siren on a
quiet road with birds.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 47.19
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.sparkle(1.0, 14, True, 4) * 0.08, 3.3)       # hand up, mirror shimmer
    a.place(buf, a.sparkle(1.0, 14, False, 5) * 0.08, 6.2)
    for i in range(10):                                         # light dots bouncing
        a.place(buf, a.pluck_bell(a.midi(84 + (i % 5) * 2), 0.25) * 0.03, 12.8 + i * 0.45)
    a.place(buf, a.sparkle(1.4, 18, True, 7) * 0.08, 20.7)
    a.place(buf, a.noise(0.4, 1500, 6000) * 0.04, 25.6)        # paper rustle
    a.place(buf, a.noise(0.3, 1500, 6000) * 0.03, 27.7)
    a.place(buf, a.sparkle(1.0, 14, True, 9) * 0.08, 29.5)
    a.birds(buf, 31.6, 39.6, 2.0, 0.03)
    for i in range(6):                                          # siren wail
        a.place(buf, a.tone(0.6, 880, 660) * 0.025, 32.2 + i * 1.2)
        a.place(buf, a.tone(0.6, 660, 880) * 0.025, 32.8 + i * 1.2)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.1, 3.1, 7.66, 10.26, 12.16, 17.36, 21.7, 25.5, 27.62, 31.62, 39.62, 42.9, 45.0),
                  pops=(0.4, 2.16, 3.96, 6.76, 7.72, 7.74, 8.04, 8.34, 12.72, 14.92, 18.24, 21.72, 23.94, 25.52, 27.64,
                        30.44, 31.66, 32.52, 36.4, 41.12, 42.94, 45.1, 45.4, 45.7),
                  chimes=((6.76, (79, 84, 88)), (18.24, (84, 88, 91)), (30.44, (79, 84, 88, 91)), (41.12, (84, 88, 91))),
                  wow=39.62, jom=(10.26, 12.16))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 12.16, "bright", "marimba"), (12.16, 39.62, "bright", "musicbox", 0.85), (39.62, OUTRO, "home", "marimba")], story, ui, seed=78)
