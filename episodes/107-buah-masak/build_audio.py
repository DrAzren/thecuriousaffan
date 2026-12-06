#!/usr/bin/env python3
"""Soundtrack for Episode 107, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a cosy kitchen hum, soft wobbly bloops for the starch granules, a hissy puff as the ethylene gas floats in, a sweet sparkle as starch melts into sugar, a squishy boing when the fruit goes soft, a rising chime as the colours change, and gentle puffs drifting from the ripe banana to the green mangoes.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 43.11
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(9.0, 200, 700) * 0.01, 0.0)
    for i in range(5):
        a.place(buf, a.pop() * 0.03, 12.6 + i * 0.3)
    a.place(buf, a.whoosh(1.4) * 0.04, 16.8)
    a.place(buf, a.sparkle(1.6, 16, True, 107) * 0.06, 20.0)
    a.place(buf, a.boing() * 0.04, 22.0)
    a.place(buf, a.tone(1.6, 400, 800) * 0.03, 24.6)
    a.place(buf, a.sparkle(1.0, 10, True, 108) * 0.05, 27.8)
    a.place(buf, a.whoosh(1.2) * 0.03, 31.6)
    a.place(buf, a.sparkle(1.2, 12, True, 109) * 0.05, 34.0)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.04, 6.48, 8.84, 10.82, 15.24, 22.96, 29.24, 35.42, 39.14, 40.92),
                  pops=(0.40, 2.12, 6.56, 6.58, 6.88, 7.18, 11.36, 15.58, 23.30, 29.28, 36.78, 39.18, 41.01, 41.31, 41.61),
                  chimes=((14.06, (79, 84, 88)), (21.68, (84, 88, 91)), (33.58, (79, 84, 88, 91)), (36.78, (84, 88, 91))),
                  wow=35.42, jom=(8.84, 10.82))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.82, "bright", "marimba"), (10.82, 35.42, "bright", "musicbox", 0.85), (35.42, OUTRO, "home", "marimba")], story, ui, seed=107)
