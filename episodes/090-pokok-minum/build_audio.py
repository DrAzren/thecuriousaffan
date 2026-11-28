#!/usr/bin/env python3
"""Soundtrack for Episode 090, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a watering-can sprinkle, soft soil drips, little
"sip" blips rising up the stem, airy leaf breaths, and a celery colour
shimmer.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.07
DUR = OUTRO + 3.15


def sprinkle(a, buf, t0, dur, g=0.06):
    a.place(buf, a.noise(dur, 2500, 8000) * g, t0)


def story(a, buf):
    a.birds(buf, 0.0, 10.0, 2.0, 0.04)
    sprinkle(a, buf, 0.4, 1.7)
    sprinkle(a, buf, 3.2, 1.4)
    for i, t in enumerate((13.4, 13.9, 14.5, 15.0)):
        a.place(buf, a.drip(700 + 80 * i) * 0.1, t)
    for i in range(10):
        a.place(buf, a.tone(0.12, 500 + i * 70, 700 + i * 70) * 0.04, 16.0 + i * 0.55)
    a.place(buf, a.noise(1.6, 300, 2000) * 0.04, 24.7)
    a.place(buf, a.noise(1.6, 300, 2000) * 0.04, 26.2)
    a.place(buf, a.sparkle(2.0, 20, True, 7) * 0.12, 33.4)
    a.birds(buf, 36.6, 43.8, 2.0, 0.035)
    sprinkle(a, buf, 40.0, 1.6, 0.05)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.12, 3.1, 6.52, 10.14, 15.54, 22.44, 25.76, 30.66, 36.62, 39.9, 41.88),
                  pops=(0.4, 2.2, 3.4, 5.12, 6.58, 6.6, 6.9, 7.2, 11.5, 12.8, 13.28, 16.66, 19.06, 21.76, 23.04, 24.74, 25.8, 28.68,
                        30.7, 32.48, 33.46, 35.7, 38.32, 39.94, 41.98, 42.28, 42.58),
                  chimes=((5.12, (79, 84, 88)), (21.76, (84, 88, 91)), (28.68, (79, 84, 88)), (35.7, (79, 84, 88, 91)), (38.32, (84, 88, 91))),
                  wow=36.62, jom=(8.26, 10.14))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.14, "home", "marimba"), (10.14, 36.62, "bright", "musicbox", 0.85), (36.62, OUTRO, "home", "marimba")], story, ui, seed=90)
