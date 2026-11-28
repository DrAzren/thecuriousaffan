#!/usr/bin/env python3
"""Soundtrack for Episode 074, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): soft yawns, a whirring fan and cool air for the
brain, a chain of yawns for the contagious line, and a gentle heartbeat in
the womb bubble.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 41.41
DUR = OUTRO + 3.15


def story(a, buf):
    for at in (4.3, 5.55, 11.2, 37.0):
        a.place(buf, a.yawn() * 0.12, at)
    a.place(buf, a.noise(4.2, 300, 3000) * 0.05, 17.8)  # fan and cool air
    for i in range(4):
        a.place(buf, a.yawn() * 0.1, 22.6 + i * 1.25, pan=-0.5 + i * 0.33)
    t = 28.3
    while t < 32.9:  # heartbeat in the womb
        a.place(buf, a.thud(55) * 0.12, t)
        a.place(buf, a.thud(50) * 0.08, t + 0.28)
        t += 0.85


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.2, 5.16, 6.98, 10.46, 15.86, 22.36, 28.16, 33.0, 36.58, 39.18),
                  pops=(0.4, 2.22, 4.3, 5.6, 7.0, 7.05, 7.35, 7.65, 11.84, 13.86, 15.9, 18.18, 19.44, 21.4, 23.22, 28.2, 29.8, 31.9,
                        33.04, 34.7, 36.62, 39.26, 39.56, 39.86),
                  chimes=((5.6, (79, 84, 88)), (18.18, (84, 88, 91)), (21.4, (79, 84, 88, 91)), (23.22, (79, 84, 88)), (31.9, (84, 88, 91)), (34.7, (79, 84, 88))),
                  wow=33.02, jom=(8.6, 10.46))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.46, "home", "musicbox", 0.9), (10.46, 33.0, "inner", "marimba", 0.9), (33.0, OUTRO, "home", "musicbox", 0.9)], story, ui, seed=74)
