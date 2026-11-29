#!/usr/bin/env python3
"""Soundtrack for Episode 087, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): an evening rainforest with birds and insects,
creaking branches being bent, rustling leaves woven into a mattress, a
rain shower on a leaf roof, and soft pops as new nests appear.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 48.07
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 13.7, 1.8, 0.035)
    for i in range(6):                                            # climbing
        a.place(buf, a.thud() * 0.05, 10.8 + i * 0.5)
    for i in range(5):                                            # creaking bends
        a.place(buf, a.tone(0.35, 220 - i * 10, 160) * 0.025, 14.1 + i * 0.35)
    for i in range(8):                                            # leaf rustles
        a.place(buf, a.noise(0.25, 2000, 7000) * 0.03, 17.7 + i * 0.35)
    a.place(buf, a.noise(2.7, 1500, 8000) * 0.05, 21.6)           # rain
    for i in range(10):
        a.place(buf, a.drip(700 + 40 * (i % 5)) * 0.04, 21.8 + i * 0.25)
    for i in range(6):                                            # new nests pop in
        a.place(buf, a.pop() * 0.05, 24.7 + i * 0.36)
    a.birds(buf, 24.3, 31.0, 2.2, 0.03)
    a.birds(buf, 38.3, 47.8, 2.0, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.38, 3.1, 4.7, 6.02, 8.2, 10.38, 13.76, 16.8, 21.52, 24.32, 27.12, 31.02, 38.32, 42.32, 45.86),
                  pops=(0.4, 2.4, 4.98, 6.08, 6.1, 6.4, 6.7, 10.42, 12.04, 13.96, 15.64, 17.76, 20.06, 21.56, 22.98,
                        24.36, 25.8, 27.16, 28.54, 31.06, 33.8, 34.5, 36.24, 40.36, 42.36, 45.95, 46.25, 46.55),
                  chimes=((15.64, (79, 84, 88)), (20.06, (84, 88, 91)), (36.24, (79, 84, 88, 91)), (40.36, (84, 88, 91))),
                  wow=38.32, jom=(8.2, 10.38))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.38, "bright", "marimba"), (10.38, 38.32, "bright", "musicbox", 0.85), (38.32, OUTRO, "home", "marimba")], story, ui, seed=87)
