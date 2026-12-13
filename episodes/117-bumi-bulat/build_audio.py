#!/usr/bin/env python3
"""Soundtrack for Episode 117, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birds in the park, a soft airy space hush
around the Earth, low hums as the purple gravity rings pull inwards, little
thuds as the rocks and soil land on the Earth, a deep rumble while the lumpy
blob is squeezed round, a whirl as the Earth spins faster, a paper rustle
and a soft bump as the paper ball drops into the bin.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.84
DUR = OUTRO + 3.15
SPACE = ((3.10, 6.60), (10.22, 30.58))


def story(a, buf):
    # park birds
    a.birds(buf, 0.0, 3.0, every=2.2, gain=0.02)
    a.birds(buf, 6.6, 10.1, every=2.2, gain=0.018)
    a.birds(buf, 30.6, OUTRO, every=2.4, gain=0.018)
    # soft space hush
    for t0, t1 in SPACE:
        for at in np.arange(t0, t1 - 0.5, 2.6):
            n = min(3.0, t1 - at)
            sw = a.noise(n, 90, 700) * np.hanning(int(a.SR * n)) * 0.012
            a.place(buf, sw, float(at), pan=0.2 * np.sin(at))
    a.place(buf, a.sparkle(1.0, 12, True, 1171) * 0.04, 3.2)
    a.place(buf, a.sparkle(0.9, 10, True, 1172) * 0.035, 4.8)
    # s1: gravity rings humming inwards
    for at in np.arange(12.05, 14.3, 2.22):
        a.place(buf, a.tone(1.6, 180, 120) * np.hanning(int(a.SR * 1.6)) * 0.035, float(at))
    # s2: rocks pulled in, landing with little thuds
    a.place(buf, a.whoosh(1.4, 250, 2200) * 0.04, 15.0)
    for i, at in enumerate(np.linspace(16.6, 18.5, 7)):
        a.place(buf, a.thud(60 + 8 * (i % 3)) * 0.022, float(at), pan=0.4 * np.sin(i * 2.1))
    # s3: the blob squeezed round
    rum = a.noise(2.6, 40, 260) * np.hanning(int(a.SR * 2.6)) * 0.04
    a.place(buf, rum, 21.0)
    a.place(buf, a.sparkle(1.2, 14, True, 1173) * 0.045, 23.8)
    # tahu: bulge and spin
    a.place(buf, a.tone(0.6, 300, 220) * 0.02, 27.2)
    for k, at in enumerate(np.arange(28.9, 30.5, 0.4)):
        a.place(buf, a.whoosh(0.5, 400, 2400) * (0.015 + 0.006 * k), float(at), pan=0.5 * np.sin(k * 1.7))
    # tip: paper rustle, then into the bin
    rs = a.noise(0.35, 2000, 7000) * np.hanning(int(a.SR * 0.35)) * 0.02
    a.place(buf, rs, 34.4)
    a.place(buf, a.thud(90) * 0.035, 36.45)
    a.place(buf, a.pop() * 0.02, 36.47)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.12, 3.10, 6.60, 8.14, 10.22, 14.38, 20.34, 24.70, 30.58, 34.24),
                  pops=(0.40, 2.16, 3.24, 4.74, 5.55, 10.36, 10.74, 12.18, 13.78, 14.94, 16.04, 17.44, 18.60,
                        20.43, 22.56, 23.82, 24.74, 26.72, 27.94, 28.86, 32.04, 34.31),
                  chimes=((4.78, (79, 84, 88)), (13.82, (84, 88, 91)), (18.64, (79, 84, 88)), (23.86, (79, 84, 88, 91)), (27.22, (84, 88, 91))),
                  wow=30.62, jom=(8.14, 9.80))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.22, "bright", "marimba"), (10.22, 30.58, "bright", "musicbox", 0.85), (30.58, OUTRO, "home", "marimba")], story, ui, seed=117)
