#!/usr/bin/env python3
"""Soundtrack for Episode 101, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): light rain and drips, a chorus of frog croaks (low tones with a wobble), little hops, rain growing heavier over the puddle, a stretchy balloon sound as the throat sac swells, loud croaks with rings, and soft sparkly drips soaking into the skin.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 40.47
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(10.0, 2500, 6000) * 0.015, 0.0)
    for i in range(6):
        a.place(buf, a.tone(0.18, 180 + (i % 3) * 30, 150 + (i % 3) * 30) * 0.06, 3.3 + i * 0.45)
    for i in range(3):
        a.place(buf, a.boing() * 0.03, 11.2 + i * 0.6)
    a.place(buf, a.noise(7.0, 2500, 7000) * 0.03, 13.9)
    a.place(buf, a.tone(1.2, 200, 420) * 0.05, 22.4)
    for i in range(4):
        a.place(buf, a.tone(0.22, 170, 140) * 0.07, 26.2 + i * 0.35)
    a.place(buf, a.sparkle(1.4, 12, True, 101) * 0.05, 29.8)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 3.08, 6.44, 8.56, 10.48, 13.92, 21.88, 27.18, 32.46, 36.04, 38.26),
                  pops=(0.40, 2.10, 6.52, 6.54, 6.84, 7.14, 11.02, 14.26, 22.22, 27.22, 33.68, 36.08, 38.35, 38.65, 38.95),
                  chimes=((12.62, (79, 84, 88)), (20.64, (84, 88, 91)), (30.56, (79, 84, 88, 91)), (33.68, (84, 88, 91))),
                  wow=32.46, jom=(8.56, 10.48))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.48, "bright", "marimba"), (10.48, 32.46, "bright", "musicbox", 0.85), (32.46, OUTRO, "home", "marimba")], story, ui, seed=101)
