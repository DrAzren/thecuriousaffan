#!/usr/bin/env python3
"""Soundtrack for Episode 130, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a sour little wobble for the smelly rice, a
twinkle as the magnifying glass slides over the bowl, bubbly blips when the
bacteria appear, fast clock ticks for 'dibiarkan lama', crunchy chomps as a
bacterium nibbles a grain, a pop for each split (1 -> 2 -> 4 -> 8), a squelch
for the slime and a 'nope' for the sour taste, a cold breeze and a sleepy
yawn in the fridge, and a whoosh and a thud as the stale rice goes into the bin.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.82
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.tone(0.7, 300, 180) * 0.03, 3.8)
    a.place(buf, a.sparkle(1.0, 10, True, 1301) * 0.04, 9.5)
    a.place(buf, a.bubbles(2.4, 6) * 0.05, 10.5)
    for k in range(10):
        a.place(buf, a.tick(1800 if k % 2 else 1400) * 0.05, 14.9 + k * 0.12)
    for k in range(4):
        a.place(buf, a.click() * 0.06, 16.55 + k * 0.17)
    for k in range(3):
        a.place(buf, a.pop() * 0.06, 17.5 + k * 0.43)
    a.place(buf, a.tone(0.8, 260, 160) * 0.03, 19.6)
    a.place(buf, a.bubbles(0.9, 10) * 0.04, 20.5)
    a.place(buf, a.nope() * 0.05, 21.85)
    a.place(buf, a.noise(4.5, 2500, 9000) * 0.012, 24.3)
    a.place(buf, a.sparkle(1.4, 14, True, 1302) * 0.04, 25.2)
    a.place(buf, a.yawn() * 0.05, 26.1)
    a.place(buf, a.whoosh(0.6) * 0.06, 35.6)
    a.place(buf, a.thud(70) * 0.06, 36.2)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.08, 5.10, 6.92, 8.96, 10.44, 14.18, 16.10, 18.88, 22.94, 24.20, 30.38, 34.22, 36.64),
                  pops=(0.40, 2.12, 3.17, 3.74, 5.18, 5.19, 5.49, 5.79, 9.10, 10.58, 13.12, 14.78, 16.44, 17.28, 19.52, 20.43, 21.79, 22.98, 24.24, 25.20, 25.88, 28.70, 31.76, 34.26, 36.73, 37.03, 37.33),
                  chimes=((13.12, (79, 84, 88)), (18.08, (84, 88, 91)), (22.98, (76, 79, 84)), (28.70, (79, 84, 88, 91)), (31.76, (84, 88, 91))),
                  wow=30.42, jom=(6.92, 8.96))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 8.96, "bright", "marimba"), (8.96, 30.38, "bright", "musicbox", 0.85), (30.38, OUTRO, "home", "marimba")], story, ui, seed=130)
