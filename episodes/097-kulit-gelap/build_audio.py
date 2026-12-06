#!/usr/bin/env python3
"""Soundtrack for Episode 097, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): gentle waves and seagulls at the beach, a warm shimmering hum for the sun, soft zaps as UV rays land, a little rain of plinks as melanin builds the umbrellas, a sizzle for the sunburn, and a cloth swish as the sleeve slides back.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 45.57
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(10.0, 100, 900) * 0.02, 0.0)
    a.birds(buf, 0.0, 10.4, 2.6, 0.02)
    for i in range(8):
        a.place(buf, a.tone(0.18, 1400, 900) * 0.025, 11.6 + i * 0.5)
    for i in range(10):
        a.place(buf, a.pluck_bell(a.midi(76 + (i % 5) * 2), 0.25) * 0.03, 17.2 + i * 0.4)
    a.place(buf, a.noise(2.5, 3000, 8000) * 0.02, 25.6)
    a.place(buf, a.whoosh(0.8) * 0.06, 29.7)
    a.place(buf, a.noise(8.0, 100, 900) * 0.02, 36.0)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.06, 6.22, 8.78, 10.88, 16.18, 23.54, 28.70, 36.04, 40.58, 43.36),
                  pops=(0.40, 2.18, 6.30, 6.32, 6.62, 6.92, 11.42, 16.52, 23.88, 28.74, 37.40, 40.62, 43.45, 43.75, 44.05),
                  chimes=((14.72, (79, 84, 88)), (22.46, (84, 88, 91)), (34.02, (79, 84, 88, 91)), (37.40, (84, 88, 91))),
                  wow=36.04, jom=(8.78, 10.88))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.88, "bright", "marimba"), (10.88, 36.04, "bright", "musicbox", 0.85), (36.04, OUTRO, "home", "marimba")], story, ui, seed=97)
