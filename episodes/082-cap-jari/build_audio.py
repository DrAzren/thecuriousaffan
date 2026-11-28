#!/usr/bin/env python3
"""Soundtrack for Episode 082, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a magnifying-glass shimmer, a soft heartbeat in
the womb bubble, a squeaky grip, twin "boop" notes, a phone unlock chime and
splashy hand washing.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.81
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.sparkle(1.0, 20, True, 2) * 0.18, 3.6)
    t = 10.1
    while t < 16.1:
        a.place(buf, a.thud(55) * 0.1, t)
        a.place(buf, a.thud(50) * 0.07, t + 0.28)
        t += 0.85
    a.place(buf, a.tone(0.3, 1200, 1800) * 0.06, 17.6)  # grip squeak
    a.place(buf, a.tone(0.25, 523, 523) * 0.06, 22.4)
    a.place(buf, a.tone(0.25, 659, 659) * 0.06, 22.8)
    a.place(buf, a.click() * 0.2, 29.9)
    a.place(buf, a.chime((84, 88, 91, 96)) * 0.2, 30.2)
    a.place(buf, a.splash(1.4) * 0.1, 36.1)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.12, 3.05, 6.12, 9.98, 16.26, 21.42, 26.14, 32.34, 36.04, 37.66),
                  pops=(0.4, 2.14, 3.64, 6.16, 6.17, 6.47, 6.77, 10.02, 11.0, 12.74, 14.76, 16.3, 18.38, 20.3, 21.46, 22.4, 22.8, 24.18, 25.28,
                        26.18, 28.24, 30.86, 32.4, 33.7, 36.06, 37.76, 38.06, 38.36),
                  chimes=((3.64, (79, 84, 88)), (14.76, (84, 88, 91)), (20.3, (79, 84, 88)), (25.28, (79, 84, 88, 91)), (33.7, (84, 88, 91))),
                  wow=32.34, jom=(8.1, 9.98))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.98, "home", "marimba"), (9.98, 32.34, "inner", "musicbox", 0.85), (32.34, OUTRO, "home", "marimba")], story, ui, seed=82)
