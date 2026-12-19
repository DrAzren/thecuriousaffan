#!/usr/bin/env python3
"""Soundtrack for Episode 140, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): cave drips and tiny bat squeaks, fast wing flaps
and little bumps as the bat struggles on the ground, a falling whoosh as it
lets go and flaps as it flies off, a firm click and chime when the tendon
locks the claws, and soft flapping as a bat circles the cave.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.44
DUR = OUTRO + 3.15


def flaps(a, buf, t0, t1, rate=6.5, gain=0.04):
    t = t0
    while t < t1:
        a.place(buf, a.noise(0.07, 250, 1600, decay=40) * gain, t)
        t += 1 / rate


def story(a, buf):
    for at in (0.6, 2.2, 3.4, 6.0, 9.0):
        a.place(buf, a.drip(900 + 120 * (at % 3)) * 0.03, at)
    for at in (3.0, 3.7, 4.3):
        a.place(buf, a.chirp(5200) * 0.02, at)
    flaps(a, buf, 9.5, 12.9, 6.5, 0.045)
    for k in range(10):
        a.place(buf, a.thud(90) * 0.03, 9.75 + k * 0.31)
    a.place(buf, a.nope() * 0.05, 12.5)
    a.place(buf, a.whoosh(0.9, 1800, 300) * 0.05, 17.45)
    flaps(a, buf, 18.45, 20.3, 7.5, 0.045)
    a.place(buf, a.click() * 0.1, 21.9)
    a.place(buf, a.tick(1200) * 0.06, 21.96)
    a.place(buf, a.noise(1.6, 120, 400) * 0.008, 23.3)
    flaps(a, buf, 25.5, 30.0, 6.0, 0.03)
    a.place(buf, a.sparkle(1.2, 14, True, 140) * 0.05, 28.2)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.84, 5.35, 7.24, 9.19, 13.21, 20.38, 23.24, 25.39, 30.12, 34.51, 36.97),
                  pops=(0.40, 2.15, 2.98, 4.48, 5.43, 5.45, 5.75, 6.05, 9.23, 10.08, 11.36, 12.48, 14.08, 15.52, 16.92, 18.12, 19.04, 20.47, 21.20, 21.92, 22.40, 23.90, 25.43, 26.32, 28.10, 28.80, 31.44, 34.55, 37.06, 37.36, 37.66),
                  chimes=((19.10, (84, 88, 91)), (21.95, (79, 84, 88)), (28.20, (79, 84, 88, 91)), (31.44, (84, 88, 91))),
                  wow=30.12, jom=(7.24, 8.84))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.19, "bright", "marimba"), (9.19, 30.12, "deep", "musicbox", 0.85), (30.12, OUTRO, "home", "marimba")], story, ui, seed=140)
