#!/usr/bin/env python3
"""Soundtrack for Episode 089, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a page turn, jungle birds and rustling grass, soft
tiger footsteps, a dreamy shimmer for the deer's-eye view, card pops and a
gentle, caring ending.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.05
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(0.35, 1500, 6000, 8) * 0.08, 3.15)  # page turn
    a.birds(buf, 9.9, 34.3, 1.6, 0.05)
    for i in range(9):
        a.place(buf, a.thud(60) * 0.05, 10.2 + i * 0.62)
        a.place(buf, a.noise(0.4, 800, 4000, 6) * 0.03, 10.3 + i * 0.62)
    a.place(buf, a.sparkle(1.4, 20, True, 6) * 0.12, 19.7)
    a.place(buf, a.chime((76, 79, 84)) * 0.1, 31.4)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 3.1, 6.22, 9.9, 16.04, 19.68, 23.84, 28.0, 34.34, 38.68, 41.9),
                  pops=(0.4, 2.12, 5.14, 6.28, 6.3, 6.6, 6.9, 10.9, 11.44, 13.22, 14.74, 16.06, 17.46, 21.2, 23.0, 24.3, 24.6, 24.9,
                        25.1, 27.12, 28.04, 29.58, 31.34, 36.66, 38.72, 42.0, 42.3, 42.6),
                  chimes=((5.14, (79, 84, 88)), (21.2, (84, 88, 91)), (27.12, (79, 84, 88, 91)), (36.66, (84, 88, 91))),
                  wow=34.34, jom=(8.06, 9.9))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.9, "home", "marimba"), (9.9, 34.34, "inner", "pluck", 0.85), (34.34, OUTRO, "home", "marimba")], story, ui, seed=89)
