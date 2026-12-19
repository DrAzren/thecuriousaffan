#!/usr/bin/env python3
"""Soundtrack for Episode 147, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a gentle river babble, a crack and rumble as a
sharp rock breaks off the mountain and tumbles down, a flowing whoosh as the
river pushes it, knocks as it bumps other rocks, a sandy hiss, tiny ticks as
its corners chip away while the years count up, and a sparkle when it is
smooth and round.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 43.04
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(5.0, 300, 2500, 0.3) * 0.02, 0.4)      # river babble
    a.place(buf, a.sparkle(0.8, 6, True, 147) * 0.04, 4.2)      # smooth stone glint
    a.place(buf, a.noise(0.5, 1500, 6000, 6) * 0.06, 13.4)      # crack off the mountain
    a.place(buf, a.noise(1.4, 60, 400, 1.5) * 0.06, 13.5)       # rumble down the slope
    a.place(buf, a.thud(80) * 0.07, 14.4)
    a.place(buf, a.noise(4.0, 200, 1800, 0.4) * 0.03, 14.8)     # water pushing
    for at in (18.5, 19.4, 19.9):
        a.place(buf, a.thud(150) * 0.06, at)                    # rocks knocking
        a.place(buf, a.tick() * 0.05, at)
    a.place(buf, a.noise(1.0, 3000, 9000, 2) * 0.03, 20.2)      # sand hiss
    for i in range(10):
        a.place(buf, a.tick() * 0.035, 22.0 + i * 0.4)          # corners chipping away
    a.place(buf, a.sparkle(1.4, 14, True, 1470) * 0.05, 26.9)   # smooth and round
    a.place(buf, a.splash(1.2) * 0.03, 37.8)                    # river in the tip


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.19, 3.08, 5.77, 8.28, 10.20, 14.68, 21.07, 26.04, 28.27, 32.60, 37.64, 40.52),
                  pops=(0.40, 2.23, 3.30, 4.28, 4.80, 5.81, 6.11, 6.41, 6.71, 10.30, 11.76, 13.40, 15.52, 17.60, 18.48, 19.36, 20.16, 21.11, 22.00, 24.24, 26.10, 28.31, 29.42, 31.20, 34.24, 37.68, 40.65, 40.95, 41.25),
                  chimes=((13.40, (79, 84, 88)), (18.48, (84, 88, 91)), (26.96, (79, 84, 88, 91)), (31.20, (84, 88, 91)), (34.24, (79, 84, 88))),
                  wow=32.60, jom=(8.32, 10.0))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.20, "bright", "marimba"), (10.20, 32.60, "inner", "musicbox", 0.85), (32.60, OUTRO, "home", "marimba")], story, ui, seed=147)
