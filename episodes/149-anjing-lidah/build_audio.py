#!/usr/bin/env python3
"""Soundtrack for Episode 149, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): quick breathy huffs as the dog pants, drips for
sweat, a 'nope' when the dog can't sweat, little drips on the wet tongue, a
soft steamy hiss as the water dries up and a whoosh as the heat floats away,
pitter-patter paw steps on the paving and quick sniffs along the scent trail.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 41.52
DUR = OUTRO + 3.15


def pant(a, buf, t0, t1, every=0.3, gain=0.03):
    t = t0
    while t < t1:
        a.place(buf, a.noise(0.12, 700, 4200, decay=18) * gain, t)
        t += every


def story(a, buf):
    a.birds(buf, 0.2, 2.2, every=1.2, gain=0.025)
    pant(a, buf, 3.15, 6.0)
    for at in (10.5, 11.2, 11.9):
        a.place(buf, a.drip(1100) * 0.045, at)
    a.place(buf, a.nope() * 0.05, 13.6)
    pant(a, buf, 15.55, 21.9, every=0.24, gain=0.028)
    for at in (17.8, 18.1, 18.4):
        a.place(buf, a.drip(1300) * 0.04, at)
    a.place(buf, a.noise(2.2, 3000, 9000) * 0.02, 19.24)
    a.place(buf, a.whoosh(1.0, 300, 2500) * 0.045, 20.3)
    a.place(buf, a.sparkle(0.8, 10, True, 1491) * 0.04, 22.96)
    k = 0
    t = 23.9
    while t < 26.05:
        a.place(buf, a.tick(650 + 80 * (k % 2)) * 0.03, t)
        t += 0.16
        k += 1
    t = 27.0
    while t < 31.3:
        a.place(buf, a.noise(0.07, 1500, 6000, decay=30) * 0.03, t)
        a.place(buf, a.noise(0.07, 1500, 6000, decay=30) * 0.025, t + 0.12)
        t += 0.55
    a.place(buf, a.sparkle(1.0, 12, True, 1492) * 0.045, 28.72)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.19, 3.08, 6.04, 8.12, 10.04, 12.56, 15.48, 21.93, 23.84, 26.11, 31.48, 36.03, 39.08),
                  pops=(0.40, 2.23, 3.32, 4.78, 6.12, 6.13, 6.43, 6.73, 10.30, 11.28, 13.50, 13.60, 15.58, 17.76, 19.24, 20.32, 22.50, 24.30, 25.00, 26.15, 27.04, 28.72, 33.04, 36.07, 39.17, 39.47, 39.77),
                  chimes=((11.28, (79, 84, 88)), (19.24, (84, 88, 91)), (20.88, (79, 84, 88, 91)), (24.80, (84, 88, 91)), (28.72, (79, 84, 88, 91)), (33.04, (84, 88, 91))),
                  wow=31.48, jom=(8.12, 9.84))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.04, "bright", "marimba"), (10.04, 31.48, "bright", "musicbox", 0.85), (31.48, OUTRO, "home", "marimba")], story, ui, seed=149)
