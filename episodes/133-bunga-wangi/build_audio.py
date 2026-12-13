#!/usr/bin/env python3
"""Soundtrack for Episode 133, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birdsong in the park, a soft rising sparkle as
Affan sniffs the flower, a gentle bee buzz that flies in and out, a flutter
for the butterfly, soft twinkles for the pollen and the scent drifting to
the bee, a sweet chime for the nectar, a little pat as the bee lands and a
buzz as it flies to the next flower, a low murky drone for the smelly
Rafflesia and a busy fly buzz.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 36.64
DUR = OUTRO + 3.15


def buzz(a, dur, f=210, wob=7.0, lo=150, hi=2400):
    """an insect buzz: a wobbling buzzy tone, band-limited, soft in and out"""
    t = a.T(dur)
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.04 * np.sin(2 * np.pi * wob * t))) / a.SR
    x = np.sign(np.sin(ph)) * 0.6 + np.sin(2 * ph) * 0.4
    x = a.fftfilt(x, lo, hi)
    env = np.clip(t / 0.15, 0, 1) * np.clip((dur - t) / 0.25, 0, 1) * (0.8 + 0.2 * np.sin(2 * np.pi * 3 * t))
    return a.norm(x * env)


def story(a, buf):
    a.birds(buf, 0.2, 8.4, every=1.5, gain=0.025)
    a.place(buf, a.sparkle(1.4, 16, True, 133) * 0.045, 3.3)
    a.place(buf, buzz(a, 1.6, 230) * 0.018, 3.4, pan=-0.3)
    # s1: bee flies in, butterfly flutters, pollen twinkles, an arrow to the next flower
    a.place(buf, buzz(a, 2.4, 220) * 0.035, 9.3, pan=0.4)
    a.place(buf, a.noise(1.2, 900, 3000) * 0.006, 10.3, pan=-0.4)
    a.place(buf, a.sparkle(0.9, 10, True, 1201) * 0.04, 12.0)
    a.place(buf, a.whoosh(0.7) * 0.03, 12.6)
    # s2: scent drifts to the bee; nectar chime
    a.place(buf, a.sparkle(2.0, 18, True, 1376) * 0.04, 13.8)
    a.place(buf, buzz(a, 3.8, 215) * 0.018, 13.9, pan=0.3)
    a.place(buf, a.chime((84, 88, 91)) * 0.05, 16.8)
    # s3: bee lands, pollen sticks, bee flies to the next flower
    a.place(buf, buzz(a, 1.0, 225) * 0.035, 18.0, pan=0.2)
    a.place(buf, a.pop(500, 300, 0.1) * 0.05, 18.85)
    a.place(buf, a.sparkle(1.0, 14, True, 1954) * 0.045, 19.6)
    a.place(buf, buzz(a, 1.2, 235) * 0.035, 21.4, pan=-0.2)
    a.place(buf, a.pop(520, 320, 0.1) * 0.05, 22.6)
    a.place(buf, a.sparkle(0.8, 10, False, 2230) * 0.04, 22.7)
    # tahu tak: murky drone for the stink, flies buzzing
    a.place(buf, a.tone(2.6, 110, 95) * 0.02, 25.9)
    a.place(buf, a.noise(2.4, 80, 400) * 0.012, 26.0)
    a.place(buf, buzz(a, 1.7, 290, 11, 200, 3200) * 0.03, 26.8, pan=-0.4)
    a.place(buf, buzz(a, 1.5, 320, 13, 200, 3200) * 0.025, 27.0, pan=0.4)
    a.birds(buf, 28.6, OUTRO - 0.3, every=1.7, gain=0.02)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 3.08, 4.98, 6.90, 8.86, 13.72, 18.08, 23.50, 28.46, 32.38, 34.44),
                  pops=(0.40, 2.10, 3.42, 5.06, 5.08, 5.38, 5.68, 9.74, 10.42, 12.02, 12.62, 13.76, 14.62, 15.86, 16.78,
                        18.56, 19.88, 22.06, 22.56, 23.54, 24.44, 26.04, 27.28, 30.06, 32.42, 34.53, 34.83, 35.13),
                  chimes=((12.02, (79, 84, 88)), (15.86, (84, 88, 91)), (19.88, (79, 84, 88, 91)), (30.06, (84, 88, 91))),
                  wow=28.46, jom=(6.90, 8.54))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 8.86, "bright", "marimba"), (8.86, 28.46, "bright", "musicbox", 0.85), (28.46, OUTRO, "home", "marimba")], story, ui, seed=133)
