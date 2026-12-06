#!/usr/bin/env python3
"""Soundtrack for Episode 099, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a quiet night by the river with crickets, a soft hoot, a creaky whoosh as the owl turns its head, little clicks for each neck bone, a hush for the silent flight and a twinkling moon.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 45.83
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(10.0, 3000, 6000) * 0.012, 0.0)
    a.place(buf, a.tone(0.4, 420, 380) * 0.05, 1.0)
    a.place(buf, a.tone(0.5, 400, 360) * 0.04, 1.5)
    a.place(buf, a.whoosh(1.2) * 0.05, 3.8)
    for i in range(14):
        a.place(buf, a.click() * 0.03, 19.9 + i * 0.12)
    a.place(buf, a.whoosh(2.0) * 0.04, 24.8)
    a.place(buf, a.sparkle(1.4, 14, True, 7) * 0.05, 30.4)
    a.place(buf, a.noise(8.0, 3000, 6000) * 0.012, 36.4)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 2.98, 6.10, 8.92, 10.78, 16.42, 24.28, 29.52, 36.60, 40.50, 43.62),
                  pops=(0.40, 2.10, 6.18, 6.20, 6.50, 6.80, 11.32, 16.76, 24.62, 29.56, 38.14, 40.54, 43.71, 44.01, 44.31),
                  chimes=((15.22, (79, 84, 88)), (22.90, (84, 88, 91)), (34.80, (79, 84, 88, 91)), (38.14, (84, 88, 91))),
                  wow=36.60, jom=(8.92, 10.78))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.78, "bright", "marimba"), (10.78, 36.60, "bright", "musicbox", 0.85), (36.60, OUTRO, "home", "marimba")], story, ui, seed=99)
