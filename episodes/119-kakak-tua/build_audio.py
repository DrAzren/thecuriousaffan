#!/usr/bin/env python3
"""Soundtrack for Episode 119, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a little parrot chirp at home, jungle birdsong
where each parrot repeats the same call as the one before (same pitch along
the chain), a chirp as the pet parrot copies Affan, soft bubbly blips while
the tongue shapes sounds, quick counting ticks up to a hundred words for Alex
and small crunches as the parrot nibbles the apple.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 40.04
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.chirp(3000) * 0.05, 4.3)
    a.birds(buf, 9.8, 12.2, 1.1, 0.025)
    for k in range(6):
        a.place(buf, a.chirp(3000) * 0.06, 12.33 + k * 0.36, pan=-0.5 + 0.2 * k)
    a.place(buf, a.chirp(3300) * 0.05, 16.8)
    a.place(buf, a.chirp(3300) * 0.04, 17.1)
    a.place(buf, a.sparkle(1.2, 14, True, 1191) * 0.04, 18.7)
    a.place(buf, a.bubbles(1.8, 6) * 0.035, 23.2)
    for k in range(10):
        a.place(buf, a.tick(1500 + 80 * k) * 0.045, 29.14 + k * 0.1)
    a.place(buf, a.sparkle(1.0, 12, True, 1192) * 0.045, 30.1)
    for k in range(5):
        a.place(buf, a.click() * 0.04, 36.0 + k * 0.33)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.04, 3.06, 5.32, 7.74, 9.78, 14.44, 20.14, 25.02, 31.40, 35.72, 37.88),
                  pops=(0.40, 2.08, 3.20, 4.24, 5.40, 5.41, 5.71, 6.01, 10.20, 12.28, 14.48, 15.44, 16.36, 16.77, 18.48, 20.13, 20.68, 23.00, 24.10, 25.06, 27.06, 28.14, 29.09, 35.76, 37.97, 38.27, 38.57),
                  chimes=((18.78, (84, 88, 91)), (24.2, (79, 84, 88)), (30.0, (79, 84, 88, 91)), (32.8, (84, 88, 91))),
                  wow=31.40, jom=(7.74, 9.32))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.78, "bright", "marimba"), (9.78, 31.40, "bright", "musicbox", 0.85), (31.40, OUTRO, "home", "marimba")], story, ui, seed=119)
