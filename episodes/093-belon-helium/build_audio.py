#!/usr/bin/env python3
"""Soundtrack for Episode 093, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): park birds, a rising "whee" as the balloon floats
away, bouncy helium plinks, gentle air whooshes pushing up, a beach-ball
"bloop" in water, puffs of blowing and a soft thud as the blown balloon falls.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 42.65
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.0, 2.0, 0.04)
    a.place(buf, a.tone(2.4, 400, 1600) * 0.05, 3.3)  # whee
    for i in range(8):
        a.place(buf, a.pluck_bell(a.midi(84 + (i * 5) % 12), 0.3) * 0.04, 11.3 + i * 0.28)
    a.place(buf, a.whoosh(1.2) * 0.1, 17.9)
    a.place(buf, a.bubbles(1.0) * 0.08, 20.4)
    a.place(buf, a.splash(0.6) * 0.1, 21.7)
    for i in range(3):
        a.place(buf, a.noise(0.35, 300, 1500, 4) * 0.08, 23.5 + i * 0.35)
    a.place(buf, a.thud(70) * 0.12, 25.4)
    a.place(buf, a.chime((84, 88, 91, 96)) * 0.12, 29.6)
    a.birds(buf, 32.3, 42.4, 2.2, 0.035)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.0, 2.94, 6.38, 10.02, 16.7, 19.86, 22.78, 27.5, 32.26, 36.32, 40.54),
                  pops=(0.4, 2.06, 3.48, 4.8, 6.44, 6.46, 6.76, 7.06, 11.28, 11.6, 13.72, 14.8, 16.72, 18.6, 19.9, 22.82, 24.58,
                        26.38, 27.54, 29.6, 29.9, 35.16, 36.36, 38.7, 40.64, 40.94, 41.24),
                  chimes=((4.8, (79, 84, 88)), (18.6, (84, 88, 91)), (24.58, (72, 76, 79)), (35.16, (84, 88, 91))),
                  wow=32.26, jom=(8.2, 10.02))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.02, "bright", "marimba"), (10.02, 32.26, "bright", "musicbox", 0.85), (32.26, OUTRO, "home", "marimba")], story, ui, seed=93)
