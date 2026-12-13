#!/usr/bin/env python3
"""Soundtrack for Episode 118, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birds in the park with Atuk, a soft shimmer as the
brown melanin granules fill the magnified hair, little bubbly blips as the
pigment cells pass colour into the hair root, a falling tone as the cells grow
fewer, a gentle rising tone as the new white hair grows out, ruler ticks as
the hair grows one centimetre, a page flip on the calendar and a warm sparkle
for the hug.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.3
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.2, 1.7, 0.03)
    a.place(buf, a.noise(3.8, 200, 900) * 0.006, 10.4)
    a.place(buf, a.sparkle(1.4, 18, True, 1181) * 0.05, 11.9)
    a.place(buf, a.sparkle(1.0, 12, True, 1182) * 0.045, 13.4)
    a.place(buf, a.bubbles(3.2, 5) * 0.04, 14.6)
    a.place(buf, a.tone(1.2, 700, 260) * 0.025, 19.9)
    a.place(buf, a.tone(1.4, 320, 760) * 0.02, 21.3)
    a.place(buf, a.sparkle(1.0, 12, True, 1183) * 0.04, 24.2)
    for k in range(8):
        a.place(buf, a.tick(1700 + 60 * k) * 0.05, 26.95 + k * 0.27)
    a.place(buf, a.noise(0.35, 1200, 7000, decay=8) * 0.05, 29.4)
    a.birds(buf, 30.6, OUTRO, 1.9, 0.025)
    a.place(buf, a.sparkle(1.4, 16, True, 1184) * 0.04, 35.4)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.09, 3.12, 6.22, 8.32, 10.30, 14.38, 17.94, 19.40, 21.22, 24.92, 30.58, 35.28, 37.14),
                  pops=(0.40, 2.13, 3.26, 4.62, 6.30, 6.31, 6.61, 6.91, 10.54, 12.02, 15.08, 15.86, 16.96, 18.14, 19.56, 21.26, 22.26, 24.96, 26.72, 29.48, 35.32, 37.23, 37.53, 37.83),
                  chimes=((13.42, (79, 84, 88)), (24.18, (84, 88, 91)), (28.9, (79, 84, 88, 91)), (32.0, (84, 88, 91))),
                  wow=30.58, jom=(8.32, 9.86))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.30, "bright", "marimba"), (10.30, 30.58, "inner", "musicbox", 0.85), (30.58, OUTRO, "home", "marimba")], story, ui, seed=118)
