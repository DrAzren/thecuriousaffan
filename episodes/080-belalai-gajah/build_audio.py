#!/usr/bin/env python3
"""Soundtrack for Episode 080, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): forest birdsong, slurpy sucking, splashy sprays,
an elephant trumpet, a wooden log thud and a fruit pop.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 46.45
DUR = OUTRO + 3.15


def trumpet(a):
    t = a.T(0.9)
    f = 420 + 260 * np.sin(np.pi * t / 0.9) + 30 * np.sin(2 * np.pi * 9 * t)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / a.SR)) * 0.4 + a.noise(0.9, 800, 4000) * 0.3
    return a.norm(x * np.sin(np.pi * t / 0.9))


def slurp(a, dur=1.2):
    return a.norm(a.noise(dur, 200, 2500) * (0.5 + 0.5 * np.sin(2 * np.pi * 6 * a.T(dur))) * np.sin(np.pi * a.T(dur) / dur))


def story(a, buf):
    a.birds(buf, 0.0, OUTRO, every=2.2)
    for at in (3.5, 24.3, 31.8):
        a.place(buf, slurp(a) * 0.1, at)
    for at, d in ((5.7, 1.6), (26.7, 1.6), (29.0, 1.8)):
        a.place(buf, a.splash(d) * 0.14, at)
    a.place(buf, trumpet(a) * 0.12, 0.6)
    a.place(buf, trumpet(a) * 0.1, 37.0)
    a.place(buf, a.thud(110) * 0.14, 20.4)
    a.place(buf, a.pop() * 0.18, 22.4)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 2.95, 5.12, 7.4, 11.76, 16.52, 19.26, 23.8, 30.88, 36.72, 37.6, 40.82, 44.3),
                  pops=(0.4, 2.08, 3.52, 6.2, 7.45, 7.46, 7.76, 8.06, 12.8, 13.5, 15.0, 17.4, 20.36, 21.86, 24.28, 26.62, 28.7,
                        30.92, 31.78, 33.2, 34.08, 36.78, 38.9, 40.84, 44.4, 44.7, 45.0),
                  chimes=((6.2, (79, 84, 88)), (15.0, (84, 88, 91)), (17.4, (79, 84, 88, 91)), (34.08, (84, 88, 91)), (38.9, (79, 84, 88))),
                  wow=36.72, jom=(9.8, 11.76))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 11.76, "home", "marimba"), (11.76, 36.72, "bright", "marimba", 0.9), (36.72, OUTRO, "home", "marimba")], story, ui, seed=80)
