#!/usr/bin/env python3
"""Soundtrack for Episode 108, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a soft kitchen hum, a sprinkle of sugar grains pattering into the glass and a spoon tinkling as it stirs, a tiny magic shimmer as the sugar vanishes, bubbly jiggles for the water molecules, little bonks as they bump the crystal, a sweet rising sparkle as it dissolves, a steamy hiss for the hot water, and crisp crystal chimes as the dish dries.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.11
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(9.0, 200, 700) * 0.01, 0.0)
    for i in range(8):
        a.place(buf, a.click() * 0.03, 3.1 + i * 0.1)
    for i in range(10):
        a.place(buf, a.tone(0.08, 2400, 2400) * 0.02, 4.1 + i * 0.12)
    a.place(buf, a.sparkle(1.0, 10, True, 108) * 0.05, 4.9)
    a.place(buf, a.bubbles(4.0, 14) * 0.03, 10.2)
    for i in range(6):
        a.place(buf, a.pop() * 0.03, 16.7 + i * 0.25)
    a.place(buf, a.sparkle(1.6, 16, True, 109) * 0.06, 21.6)
    a.place(buf, a.noise(3.0, 2000, 6000) * 0.01, 23.5)
    a.place(buf, a.whoosh(1.0) * 0.03, 27.9)
    a.place(buf, a.sparkle(1.4, 14, True, 110) * 0.06, 31.9)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.24, 3.00, 5.56, 8.14, 10.08, 15.22, 22.98, 28.52, 34.46, 39.48, 41.92),
                  pops=(0.40, 2.28, 5.64, 5.66, 5.96, 6.26, 10.62, 15.56, 23.32, 28.56, 35.82, 39.52, 42.01, 42.31, 42.61),
                  chimes=((13.90, (79, 84, 88)), (21.80, (84, 88, 91)), (32.64, (79, 84, 88, 91)), (35.82, (84, 88, 91))),
                  wow=34.46, jom=(8.14, 10.08))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.08, "bright", "marimba"), (10.08, 34.46, "bright", "musicbox", 0.85), (34.46, OUTRO, "home", "marimba")], story, ui, seed=108)
