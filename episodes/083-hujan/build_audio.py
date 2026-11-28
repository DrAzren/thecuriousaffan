#!/usr/bin/env python3
"""Soundtrack for Episode 083, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): soft rain in the park, a warm sun shimmer, rising
vapour sparkles, droplets plinking together, a rain shower from the cloud and
a gentle river.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 47.57
DUR = OUTRO + 3.15


def rain(a, buf, t0, t1, gain):
    n = a.noise(t1 - t0, 1500, 7000) * gain
    tt = a.T(t1 - t0)
    n = n * a.np.clip(tt / 0.5, 0, 1) * a.np.clip((t1 - t0 - tt) / 0.5, 0, 1)
    a.place(buf, n, t0)


def story(a, buf):
    rain(a, buf, 0.0, 9.0, 0.05)
    a.place(buf, a.sparkle(1.2, 20, True, 3) * 0.15, 9.1)
    for i in range(6):
        a.place(buf, a.sparkle(0.6, 12, True, 10 + i) * 0.08, 13.2 + i * 0.5)
    for i, t in enumerate((23.8, 24.4, 24.9, 25.4, 25.9)):
        a.place(buf, a.drip(700 + 90 * i) * 0.12, t)
    rain(a, buf, 28.6, 33.8, 0.05)
    a.place(buf, a.splash(1.2) * 0.08, 32.1)
    rain(a, buf, 38.7, 47.4, 0.035)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.24, 5.14, 9.06, 16.26, 23.08, 28.48, 30.44, 36.54, 38.68, 43.12, 45.34),
                  pops=(0.4, 2.28, 3.5, 5.18, 5.2, 5.5, 5.8, 10.76, 11.62, 12.16, 13.9, 16.3, 18.64, 21.84, 23.12, 25.18,
                        29.34, 30.48, 32.04, 34.84, 37.14, 40.64, 43.14, 45.44, 45.74, 46.04),
                  chimes=((3.5, (79, 84, 88)), (21.84, (84, 88, 91)), (29.34, (79, 84, 88)), (37.14, (79, 84, 88, 91)), (40.64, (84, 88, 91))),
                  wow=38.68, jom=(7.16, 9.06))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.06, "home", "marimba"), (9.06, 38.68, "bright", "musicbox", 0.85), (38.68, OUTRO, "home", "marimba")], story, ui, seed=83)
