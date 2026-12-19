#!/usr/bin/env python3
"""Soundtrack for Episode 145, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a sizzle of hot fried chicken and a happy sniff,
a little drip as Affan's mouth waters, rising blips as the eyes and nose send
their message to the brain and a sparkle as it lights up, bubbly gurgles and
drips as the salivary glands start to work, a soft squish as the food softens
and a tiny crunch as it breaks into bits, gentle chewing ticks for the tip
and bubbles as the 1-litre bottle fills.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.68
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(2.6, 2500, 9000, 0.6) * 0.03, 2.95)   # sizzle
    a.place(buf, a.noise(0.5, 900, 3500) * 0.03, 3.85)          # sniff
    a.place(buf, a.drip(700) * 0.07, 5.85)                      # drool drip
    a.place(buf, a.drip(820) * 0.05, 6.25)
    for i, at in enumerate((13.2, 13.45, 13.7)):
        a.place(buf, a.tone(0.18, 600 + 200 * i, 900 + 200 * i) * 0.03, at)
    a.place(buf, a.sparkle(1.2, 14, True, 145) * 0.05, 14.5)
    for i, at in enumerate((17.25, 17.5, 17.75)):
        a.place(buf, a.tone(0.18, 900 - 150 * i, 600 - 150 * i) * 0.03, at)
    a.place(buf, a.bubbles(2.4, 7) * 0.05, 17.5)
    for at in (18.9, 19.25, 19.6, 20.0):
        a.place(buf, a.drip(900) * 0.05, at)
    a.place(buf, a.boing(0.5) * 0.035, 21.4)
    a.place(buf, a.noise(0.25, 1500, 6000, 8) * 0.05, 22.3)    # crunch into bits
    a.place(buf, a.sparkle(1.0, 10, True, 1451) * 0.04, 22.5)
    a.place(buf, a.bubbles(3.2, 6) * 0.06, 26.5)                # bottle filling
    for i in range(4):
        a.place(buf, a.tick(1100) * 0.05, 35.2 + i * 0.57)      # chewing


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.92, 4.52, 6.79, 9.72, 11.64, 16.40, 20.41, 23.56, 25.31, 29.96, 34.84, 37.21),
                  pops=(0.40, 2.15, 3.14, 5.61, 6.87, 6.88, 7.18, 7.48, 11.68, 12.32, 13.16, 14.48, 16.44, 17.44, 19.23, 20.55, 21.31, 22.24, 23.65, 25.35, 26.56, 28.16, 31.60, 34.88, 37.30, 37.60, 37.90),
                  chimes=((13.76, (79, 84, 88)), (17.44, (84, 88, 91)), (23.65, (79, 84, 88, 91)), (28.16, (84, 88, 91)), (31.60, (84, 88, 91))),
                  wow=29.96, jom=(9.72, 11.44))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 11.64, "bright", "marimba"), (11.64, 29.96, "bright", "musicbox", 0.85), (29.96, OUTRO, "home", "marimba")], story, ui, seed=145)
