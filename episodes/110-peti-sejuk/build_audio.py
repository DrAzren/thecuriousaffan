#!/usr/bin/env python3
"""Soundtrack for Episode 110, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a kitchen hum, the fridge door unsealing with a soft pop and a cold airy whoosh, the low steady buzz of a fridge motor with liquid gurgling round the pipes, a hissy fizz as the liquid turns to gas, an icy tinkle as the inside turns cold, a warm wobbly hum as heat pours off the back, and a soft sizzle of sweat drying into vapour.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.39
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(10.0, 200, 700) * 0.01, 0.0)
    a.place(buf, a.pop() * 0.04, 3.3)
    a.place(buf, a.whoosh(1.4) * 0.04, 3.5)
    a.place(buf, a.tone(5.0, 110, 110) * 0.015, 10.9)
    a.place(buf, a.bubbles(5.0, 14) * 0.03, 11.2)
    a.place(buf, a.noise(1.4, 2000, 6000) * 0.012, 17.7)
    a.place(buf, a.sparkle(1.4, 14, True, 110) * 0.05, 22.3)
    a.place(buf, a.tone(3.0, 150, 120) * 0.02, 24.0)
    a.place(buf, a.noise(2.0, 1500, 5000) * 0.01, 32.4)
    a.place(buf, a.sparkle(1.0, 10, True, 111) * 0.04, 34.9)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.02, 6.60, 9.08, 10.88, 16.00, 23.12, 29.20, 35.88, 39.76, 42.22),
                  pops=(0.40, 2.12, 6.68, 6.70, 7.00, 7.30, 11.42, 16.34, 23.46, 29.24, 37.28, 39.80, 42.31, 42.61, 42.91),
                  chimes=((14.78, (79, 84, 88)), (21.82, (84, 88, 91)), (34.10, (79, 84, 88, 91)), (37.28, (84, 88, 91))),
                  wow=35.88, jom=(9.08, 10.88))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.88, "bright", "marimba"), (10.88, 35.88, "bright", "musicbox", 0.85), (35.88, OUTRO, "home", "marimba")], story, ui, seed=110)
