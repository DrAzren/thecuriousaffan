#!/usr/bin/env python3
"""Soundtrack for Episode 111, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): park birdsong, a clattering crash as the parked bicycle tips over, a happy whirr of spinning wheels and a ticking chain while Affan rides, a little wobble whoosh as the bike leans and a ding of the bell when it straightens up, the chain slowing to a stop and a thump as the bike falls, a fast whoosh for the quick ride and a wobbly boing for the slow one.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 46.21
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 11.0)
    a.place(buf, a.noise(0.5, 300, 2500) * 0.05, 4.4)
    for i in range(3):
        a.place(buf, a.click() * 0.05, 4.45 + i * 0.09)
    for i in range(20):
        a.place(buf, a.click() * 0.015, 11.4 + i * 0.22)
    a.place(buf, a.whoosh(1.0) * 0.03, 17.1)
    a.place(buf, a.tone(0.6, 1800, 1800) * 0.03, 21.9)
    a.place(buf, a.noise(0.5, 300, 2500) * 0.05, 29.3)
    a.place(buf, a.whoosh(1.2) * 0.05, 32.2)
    a.place(buf, a.boing() * 0.04, 35.9)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.12, 5.56, 8.18, 10.14, 16.28, 22.96, 30.30, 37.06, 41.44, 44.04),
                  pops=(0.40, 2.18, 5.64, 5.66, 5.96, 6.26, 10.68, 16.62, 23.30, 30.34, 38.38, 41.48, 44.13, 44.43, 44.73),
                  chimes=((15.02, (79, 84, 88)), (22.00, (84, 88, 91)), (35.26, (79, 84, 88, 91)), (38.38, (84, 88, 91))),
                  wow=37.06, jom=(8.18, 10.14))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.14, "bright", "marimba"), (10.14, 37.06, "bright", "musicbox", 0.85), (37.06, OUTRO, "home", "marimba")], story, ui, seed=111)
