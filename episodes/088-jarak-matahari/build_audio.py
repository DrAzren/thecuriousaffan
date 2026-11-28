#!/usr/bin/env python3
"""Soundtrack for Episode 088, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a warm sunny shimmer, a long space whoosh, a
ruler "zip" for 150 million km, a little propeller drone, a light "zing",
ticking counters and a bubbly sea of tiny Earths.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.29
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.sparkle(1.2, 18, True, 5) * 0.12, 0.3)
    a.place(buf, a.tone(1.8, 300, 1200) * 0.04, 13.4)  # measuring zip
    drone = a.tone(5.4, 140, 150, "sq") * 0.015 + a.noise(5.4, 200, 900) * 0.02
    a.place(buf, drone, 17.0)
    for i in range(20):
        a.place(buf, a.tick() * 0.06, 18.0 + i * 0.165)
    a.place(buf, a.tone(3.8, 900, 2400) * 0.03, 23.5)  # light zing
    for i in range(8):
        a.place(buf, a.tick() * 0.07, 23.5 + i * 0.475)
    a.place(buf, a.chime((84, 88, 91, 96)) * 0.16, 27.3)
    a.place(buf, a.bubbles(2.0) * 0.07, 31.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.18, 3.2, 6.34, 10.44, 16.54, 22.6, 27.92, 34.32, 38.54, 41.96),
                  pops=(0.4, 2.22, 4.0, 5.24, 6.4, 6.42, 6.7, 7.0, 11.0, 12.28, 15.4, 16.8, 21.38, 23.46, 27.96, 29.64, 29.7,
                        31.6, 36.34, 38.58, 42.06, 42.36, 42.66),
                  chimes=((5.24, (79, 84, 88)), (15.4, (84, 88, 91)), (21.38, (79, 84, 88)), (31.6, (79, 84, 88, 91)), (36.34, (84, 88, 91))),
                  wow=34.32, jom=(8.5, 10.44))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.44, "bright", "marimba"), (10.44, 34.32, "deep", "musicbox", 0.85), (34.32, OUTRO, "home", "marimba")], story, ui, seed=88)
