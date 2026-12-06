#!/usr/bin/env python3
"""Soundtrack for Episode 103, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a quiet dawn with early birds, synthesised rooster crows (a rising and falling tone in four parts), a soft ticking body clock, a bright chime as the sun comes up, a glowing whoosh for the territory ring, a loud dawn crow and then a chain of crows from the boss rooster down the line.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.53
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.0)
    def crow(at, g=0.07, f=520):
        for i, (d, f0, f1) in enumerate([(0.18, f, f * 1.3), (0.16, f * 1.3, f * 1.1), (0.22, f * 1.2, f * 1.5), (0.5, f * 1.5, f * 0.9)]):
            a.place(buf, a.tone(d, f0, f1) * g, at + [0, 0.2, 0.38, 0.62][i])
    crow(3.5)
    for i in range(8):
        a.place(buf, a.click() * 0.03, 10.8 + i * 0.5)
    a.place(buf, a.sparkle(1.4, 12, True, 103) * 0.05, 13.6)
    crow(15.3, 0.05)
    a.place(buf, a.whoosh(1.0) * 0.05, 18.2)
    crow(20.2, 0.035)
    crow(21.9, 0.035)
    crow(23.4, 0.09)
    crow(27.1, 0.07)
    crow(29.6, 0.04, 600)
    crow(29.95, 0.04, 470)
    crow(30.3, 0.04, 560)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.22, 6.32, 8.62, 10.62, 14.94, 19.54, 24.94, 31.78, 35.14, 37.34),
                  pops=(0.40, 2.18, 6.40, 6.42, 6.72, 7.02, 11.16, 15.28, 19.88, 24.98, 33.00, 35.18, 37.43, 37.73, 38.03),
                  chimes=((13.70, (79, 84, 88)), (18.14, (84, 88, 91)), (29.98, (79, 84, 88, 91)), (33.00, (84, 88, 91))),
                  wow=31.78, jom=(8.62, 10.62))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.62, "bright", "marimba"), (10.62, 31.78, "bright", "musicbox", 0.85), (31.78, OUTRO, "home", "marimba")], story, ui, seed=103)
