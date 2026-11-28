#!/usr/bin/env python3
"""Soundtrack for Episode 084, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): aquarium bubbles, a menacing low note for the
predator, inky "whoomph" puffs, a zippy getaway, and a tasty plate chime.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 43.75
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.bubbles(2.0) * 0.08, 0.2)
    a.place(buf, a.noise(1.0, 80, 600, 3) * 0.16, 5.85)  # ink puff in the tank
    a.place(buf, a.bubbles(1.5) * 0.08, 10.95)
    a.place(buf, a.tone(1.2, 98, 92) * 0.07, 11.5)  # predator
    a.place(buf, a.noise(1.4, 60, 500, 2) * 0.2, 13.62)  # ink jet
    a.place(buf, a.boing() * 0.08, 17.9)
    a.place(buf, a.tone(0.6, 400, 1400) * 0.06, 19.3)  # zip away
    a.place(buf, a.noise(1.0, 80, 600, 3) * 0.16, 22.05)
    a.place(buf, a.noise(1.0, 80, 600, 3) * 0.16, 25.95)
    a.place(buf, a.nope() * 0.12, 26.5)
    a.place(buf, a.bubbles(1.6) * 0.07, 39.1)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.12, 3.06, 7.08, 10.88, 15.48, 20.88, 27.4, 34.82, 39.02, 41.6),
                  pops=(0.4, 2.16, 4.42, 6.0, 7.1, 7.12, 7.4, 7.7, 11.5, 13.64, 16.46, 17.54, 17.84, 19.6, 22.48, 24.72, 26.44,
                        27.44, 29.9, 32.26, 33.1, 37.1, 39.06, 41.7, 42.0, 42.3),
                  chimes=((6.0, (79, 84, 88)), (19.6, (84, 88, 91)), (29.9, (79, 84, 88, 91)), (37.1, (84, 88, 91))),
                  wow=34.82, jom=(9.08, 10.88))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.88, "home", "marimba"), (10.88, 34.82, "deep", "musicbox", 0.85), (34.82, OUTRO, "home", "marimba")], story, ui, seed=84)
