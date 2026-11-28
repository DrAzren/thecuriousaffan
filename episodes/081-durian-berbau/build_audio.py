#!/usr/bin/env python3
"""Soundtrack for Episode 081, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a husk cracking open, a whiffy "pong" for the
smell, bubbly molecules, forest birds, elephant footsteps and a sprouting
sparkle, a bus horn, and a glass of water.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 48.53
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(0.5, 300, 4000, decay=6) * 0.18, 3.4)  # crack open
    a.place(buf, a.tone(0.7, 300, 160) * 0.08, 4.0)  # whiff
    a.place(buf, a.bubbles(7.0, 4) * 0.05, 11.6)
    a.birds(buf, 23.9, 31.96)
    for k in range(6):
        a.place(buf, a.thud(70) * 0.1, 24.5 + k * 0.45)
    a.place(buf, a.sparkle(1.0, 24, True, 6) * 0.22, 29.9)
    a.place(buf, a.tone(0.35, 330, 330, "sq") * 0.05, 37.9)
    a.place(buf, a.drip(700) * 0.1, 45.0)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.0, 4.56, 6.5, 10.56, 18.7, 23.9, 29.44, 31.96, 39.42, 43.58, 46.36),
                  pops=(0.4, 2.16, 3.64, 5.1, 6.56, 6.57, 6.87, 7.17, 10.6, 11.78, 14.16, 16.52, 19.46, 21.12, 22.34, 24.78, 27.78,
                        29.52, 30.96, 32.0, 34.9, 37.2, 37.86, 39.48, 41.16, 43.6, 46.46, 46.76, 47.06),
                  chimes=((5.1, (76, 79, 84)), (16.52, (79, 84, 88, 91)), (22.34, (84, 88, 91)), (30.96, (79, 84, 88)), (41.16, (84, 88, 91))),
                  wow=39.42, jom=(8.8, 10.56))
    a.place(buf, a.nope() * 0.16, 34.9)


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.56, "home", "marimba"), (10.56, 39.42, "bright", "musicbox", 0.85), (39.42, OUTRO, "home", "marimba")], story, ui, seed=81)
