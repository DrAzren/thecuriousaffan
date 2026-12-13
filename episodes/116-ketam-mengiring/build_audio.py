#!/usr/bin/env python3
"""Soundtrack for Episode 116, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): soft surf swells and a few birds on the beach,
quick little tip-tap clicks whenever the crab scuttles sideways, soft creaks
as its leg joints bend out to the side, a whoosh as it slips into the gap
under the rock, a patter of tiny feet for the marching soldier crabs and
gentle snip-snaps of the pincers in the tip.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 36.36
DUR = OUTRO + 3.15
BEACH = ((0, 8.76), (8.76, 22.70), (22.70, 27.04), (27.04, OUTRO))


def taps(a, buf, t0, t1, rate=14, gain=0.02, f=2600):
    for i, at in enumerate(np.arange(t0, t1, 1 / rate)):
        a.place(buf, a.tick(f + (i % 4) * 180) * gain, float(at), pan=0.3 * np.sin(i))


def story(a, buf):
    # surf swells all along the beach
    for at in np.arange(0.0, OUTRO - 1.0, 3.1):
        sw = a.noise(3.2, 150, 1600) * np.hanning(int(a.SR * 3.2)) * 0.016
        a.place(buf, sw, float(at), pan=-0.2)
    a.birds(buf, 0.0, 8.5, every=2.2, gain=0.02)
    a.birds(buf, 27.0, OUTRO, every=2.4, gain=0.018)
    # hook: the scuttle
    taps(a, buf, 3.0, 4.7)
    # s1: soft creaks as the joints bend
    for k in range(2):
        a.place(buf, a.tone(0.45, 260, 420) * 0.02, 9.3 + 1.96 * k)
    a.place(buf, a.sparkle(0.8, 10, True, 1161) * 0.035, 9.2)
    # s2: running sideways, fast
    taps(a, buf, 14.0, 18.5, rate=16, gain=0.022)
    a.place(buf, a.whoosh(1.2, 300, 3000) * 0.04, 16.0)
    # s3: slipping into the gap
    taps(a, buf, 20.7, 22.2, rate=14, gain=0.02)
    a.place(buf, a.whoosh(0.9, 400, 2500) * 0.04, 21.2)
    a.place(buf, a.thud(70) * 0.03, 22.15)
    # tahu: a patter of tiny feet
    taps(a, buf, 24.5, 27.0, rate=20, gain=0.012, f=3200)
    a.place(buf, a.sparkle(1.0, 12, True, 1162) * 0.04, 25.4)
    # tip: snip-snap
    for at in np.arange(31.35, 34.1, 0.35):
        a.place(buf, a.click() * 0.03, float(at), pan=0.3)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.00, 2.98, 4.74, 6.82, 8.76, 11.56, 13.66, 18.56, 22.70, 27.04, 31.22, 34.22),
                  pops=(0.40, 2.04, 3.12, 3.60, 4.82, 4.83, 5.13, 5.43, 8.80, 9.20, 9.94, 11.60, 11.92, 14.44, 15.96, 17.72,
                        18.65, 18.90, 19.60, 20.66, 22.74, 23.72, 24.64, 25.94, 28.88, 31.26, 34.31, 34.61, 34.91),
                  chimes=((10.82, (79, 84, 88)), (17.76, (84, 88, 91)), (21.66, (79, 84, 88)), (25.40, (79, 84, 88, 91)), (28.88, (84, 88, 91))),
                  wow=27.04, jom=(6.82, 8.44))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 8.76, "bright", "marimba"), (8.76, 27.04, "bright", "musicbox", 0.85), (27.04, OUTRO, "home", "marimba")], story, ui, seed=116)
