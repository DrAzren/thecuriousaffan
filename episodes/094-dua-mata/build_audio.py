#!/usr/bin/env python3
"""Soundtrack for Episode 094, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): park birds, a ball whooshing past, soft sight-line pings as the eyes lock on, a playful slide as the ball moves near and far, and little hops for the jumping finger.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.33
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.4, 2.0, 0.035)
    a.place(buf, a.whoosh(0.8) * 0.08, 4.6)
    a.place(buf, a.thud(90) * 0.06, 5.6)
    for i in range(4):
        a.place(buf, a.pluck_bell(a.midi(84 + i * 3), 0.3) * 0.04, 11.2 + i * 0.5)
    a.place(buf, a.tone(1.2, 300, 600) * 0.03, 18.0)
    a.place(buf, a.tone(1.2, 600, 300) * 0.03, 19.6)
    for i in range(6):
        a.place(buf, a.boing() * 0.03, 32.5 + i * 0.45)
    a.birds(buf, 34.4, 44.0, 2.2, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.10, 6.78, 8.72, 10.74, 14.86, 21.64, 26.36, 34.38, 39.26, 42.12),
                  pops=(0.40, 2.18, 6.86, 6.88, 7.18, 7.48, 11.28, 15.20, 21.98, 26.40, 35.60, 39.30, 42.21, 42.51, 42.81),
                  chimes=((13.70, (79, 84, 88)), (20.44, (84, 88, 91)), (32.48, (79, 84, 88, 91)), (35.60, (84, 88, 91))),
                  wow=34.38, jom=(8.72, 10.74))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.74, "bright", "marimba"), (10.74, 34.38, "bright", "musicbox", 0.85), (34.38, OUTRO, "home", "marimba")], story, ui, seed=94)
