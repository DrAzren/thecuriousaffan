#!/usr/bin/env python3
"""Soundtrack for Episode 098, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): zoo birds, a camel's grunt, soft padding footsteps across the sand, a deflating squish as the hump shrinks, a long gulping drink at the oasis, and a dry sand wind.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 45.41
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.0, 2.2, 0.03)
    a.place(buf, a.tone(0.5, 140, 90, 'sq') * 0.04, 3.6)
    for i in range(12):
        a.place(buf, a.thud(80) * 0.04, 16.2 + i * 0.62)
    a.place(buf, a.tone(0.8, 400, 180) * 0.04, 22.4)
    for i in range(6):
        a.place(buf, a.drip(500 + 40 * i) * 0.06, 24.3 + i * 0.35)
    a.place(buf, a.noise(6.0, 800, 4000) * 0.03, 28.9)
    a.birds(buf, 35.8, 45.0, 2.4, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.00, 2.92, 6.14, 8.06, 9.96, 16.02, 24.04, 28.78, 35.78, 39.88, 43.20),
                  pops=(0.40, 2.04, 6.22, 6.24, 6.54, 6.84, 10.50, 16.36, 24.38, 28.82, 37.20, 39.92, 43.29, 43.59, 43.89),
                  chimes=((14.88, (79, 84, 88)), (22.74, (84, 88, 91)), (33.76, (79, 84, 88, 91)), (37.20, (84, 88, 91))),
                  wow=35.78, jom=(8.06, 9.96))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.96, "bright", "marimba"), (9.96, 35.78, "bright", "musicbox", 0.85), (35.78, OUTRO, "home", "marimba")], story, ui, seed=98)
