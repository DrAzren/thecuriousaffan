#!/usr/bin/env python3
"""Soundtrack for Episode 106, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): gentle surf on the beach with seagulls, a soft shimmer as the air pockets in the husk light up, a plop as the coconut lands in the tank and a heavy gloop as the stone sinks, little water ticks bouncing off the shell, long rolling ocean swells while the coconut drifts, a sandy thud when it washes ashore and a sparkle as it sprouts.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 41.57
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(10.0, 200, 900) * 0.02, 0.0)
    a.place(buf, a.sparkle(1.2, 12, True, 106) * 0.05, 13.8)
    a.place(buf, a.splash() * 0.06, 15.6)
    a.place(buf, a.bubbles(1.6, 10) * 0.05, 16.0)
    for i in range(6):
        a.place(buf, a.click() * 0.04, 18.2 + i * 0.15)
    a.place(buf, a.tone(0.5, 520, 780) * 0.03, 18.5)
    a.place(buf, a.noise(4.0, 150, 700) * 0.03, 21.0)
    a.place(buf, a.boing() * 0.03, 24.0)
    a.place(buf, a.sparkle(1.4, 14, True, 107) * 0.06, 25.5)
    a.place(buf, a.noise(5.0, 200, 900) * 0.015, 26.4)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.36, 3.12, 6.56, 8.88, 11.02, 14.90, 20.96, 26.36, 31.94, 36.44, 39.38),
                  pops=(0.40, 2.40, 6.64, 6.66, 6.96, 7.26, 11.56, 15.24, 21.30, 26.40, 33.24, 36.48, 39.47, 39.77, 40.07),
                  chimes=((13.56, (79, 84, 88)), (19.62, (84, 88, 91)), (30.02, (79, 84, 88, 91)), (33.24, (84, 88, 91))),
                  wow=31.94, jom=(8.88, 11.02))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 11.02, "bright", "marimba"), (11.02, 31.94, "bright", "musicbox", 0.85), (31.94, OUTRO, "home", "marimba")], story, ui, seed=106)
