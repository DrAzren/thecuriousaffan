#!/usr/bin/env python3
"""Soundtrack for Episode 100, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a calm aquarium hum and bubbles, an underwater drone, gulping water bubbles as the pufferfish swallows, a rising stretch as it puffs up into a ball, a boing when the big fish gives up, little pings for the spines and a warning buzz for the poison.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 41.67
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.bubbles(3.0, 10) * 0.05, 3.0)
    a.place(buf, a.tone(0.9, 300, 600) * 0.05, 4.1)
    a.place(buf, a.noise(14.0, 150, 500) * 0.02, 10.8)
    a.place(buf, a.bubbles(2.4, 14) * 0.06, 13.8)
    a.place(buf, a.tone(1.6, 260, 620) * 0.05, 16.0)
    a.place(buf, a.boing() * 0.06, 19.8)
    for i in range(6):
        a.place(buf, a.pluck_bell(84 + (i % 3) * 3) * 0.03, 23.0 + i * 0.12)
    a.place(buf, a.tone(0.5, 180, 170) * 0.04, 27.0)
    a.place(buf, a.tone(0.5, 180, 170) * 0.04, 29.3)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 3.08, 6.56, 8.80, 10.84, 14.98, 21.24, 25.06, 32.80, 37.28, 39.50),
                  pops=(0.40, 2.10, 6.64, 6.66, 6.96, 7.26, 11.38, 15.32, 21.58, 25.10, 34.30, 37.32, 39.59, 39.89, 40.19),
                  chimes=((13.72, (79, 84, 88)), (20.06, (84, 88, 91)), (31.02, (79, 84, 88, 91)), (34.30, (84, 88, 91))),
                  wow=32.80, jom=(8.80, 10.84))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.84, "bright", "marimba"), (10.84, 32.80, "bright", "musicbox", 0.85), (32.80, OUTRO, "home", "marimba")], story, ui, seed=100)
