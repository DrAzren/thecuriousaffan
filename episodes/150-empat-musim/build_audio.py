#!/usr/bin/env python3
"""Soundtrack for Episode 150, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birdsong in the sunny park, a pop and a sparkle
as each little season island appears (a frosty twinkle for the snow, a dry
rustle for the falling leaves), a soft hum in space, warm and icy chimes for
summer and winter, and a rising sparkle as the Earth goes round the Sun.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 41.76
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.2, 2.2, every=1.2, gain=0.025)
    a.place(buf, a.sparkle(1.0, 12, False, 1501) * 0.045, 4.4)
    for k in range(4):
        a.place(buf, a.noise(0.25, 900, 5000, decay=10) * 0.03, 5.32 + 0.22 * k)
    a.place(buf, a.tone(3.6, 70, 70, "sin") * 0.03, 10.48)
    a.place(buf, a.sparkle(0.9, 10, True, 1502) * 0.04, 13.68)
    a.place(buf, a.tone(6.5, 70, 70, "sin") * 0.025, 14.95)
    a.place(buf, a.sparkle(1.0, 12, False, 1503) * 0.045, 20.56)
    a.place(buf, a.sparkle(0.8, 10, True, 1504) * 0.04, 23.01)
    a.birds(buf, 24.3, 27.2, every=1.0, gain=0.03)
    a.place(buf, a.sparkle(3.4, 30, True, 1505) * 0.035, 28.32)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.03, 2.84, 6.23, 8.59, 10.44, 13.18, 14.91, 18.98, 21.78, 24.20, 27.32, 32.28, 36.48, 39.32),
                  pops=(0.40, 2.07, 2.98, 3.23, 3.48, 3.73, 6.31, 6.32, 6.62, 6.92, 10.86, 11.42, 13.68, 15.74, 18.06, 19.52, 20.46, 21.82, 22.91, 24.24, 25.36, 27.36, 29.3, 33.84, 36.52, 39.41, 39.71, 40.01),
                  chimes=((18.16, (79, 84, 88)), (20.56, (88, 91, 96)), (23.01, (84, 88, 91)), (25.36, (79, 84, 88)), (29.92, (79, 84, 88, 91)), (33.84, (84, 88, 91))),
                  wow=32.28, jom=(8.59, 10.24))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.44, "bright", "marimba"), (10.44, 32.28, "bright", "musicbox", 0.85), (32.28, OUTRO, "home", "marimba")], story, ui, seed=150)
