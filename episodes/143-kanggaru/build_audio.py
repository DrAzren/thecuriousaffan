#!/usr/bin/env python3
"""Soundtrack for Episode 143, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birds and a dry breeze in the outback, a soft
boing as the joey peeks out of the pouch, a tiny pop as the bean appears
beside the newborn joey, little patter ticks as it crawls, a whoosh into the
pouch, small sips of milk and a rising tone as the joey grows, a warm shimmer
for the cosy pouch, page ticks for the months on the calendar, and a twinkle
for the name "joey".

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 36.8
DUR = OUTRO + 3.15


def story(a, buf):
    # hook: the outback, the joey peeks out
    a.birds(buf, 3.0, 6.0, 1.3, 0.03)
    a.place(buf, a.noise(3.0, 300, 1500) * 0.012, 2.95)
    a.place(buf, a.boing(0.45) * 0.05, 3.6)
    a.place(buf, a.sparkle(0.8, 10, True, 1431) * 0.05, 3.95)
    # s1: the newborn, then the bean pops in beside it
    a.place(buf, a.sparkle(1.0, 10, True, 1432) * 0.05, 10.8)
    a.place(buf, a.pop(1100, 500, 0.1) * 0.12, 12.6)
    # s2: patter of crawling, into the pouch, sips of milk, growing
    for k in range(10):
        a.place(buf, a.tick(2200 + 300 * (k % 2)) * 0.04, 14.25 + k * 0.15)
    a.place(buf, a.whoosh(0.8, 400, 2500) * 0.05, 15.9)
    for at in (17.2, 17.5, 17.8, 18.1):
        a.place(buf, a.drip(700) * 0.06, at)
    a.place(buf, a.tone(1.2, 300, 900) * 0.03, 18.24)
    a.place(buf, a.sparkle(1.0, 12, True, 1433) * 0.05, 19.0)
    # s3: the warm, safe pouch and the months going by
    a.birds(buf, 19.8, 24.4, 1.5, 0.025)
    a.place(buf, a.sparkle(1.2, 12, True, 1434) * 0.05, 21.3)
    for k in range(6):
        a.place(buf, a.tick(1500) * 0.05, 23.08 + k * 0.2)
    # tahu: "joey!"
    a.place(buf, a.boing(0.45) * 0.05, 26.88)
    a.place(buf, a.sparkle(1.2, 14, True, 1435) * 0.06, 26.9)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.92, 6.07, 9.80, 14.12, 16.72, 19.63, 24.52, 27.72, 32.44, 34.28),
                  pops=(0.40, 2.15, 3.06, 3.92, 4.72, 6.15, 6.16, 6.46, 6.76, 10.70, 10.90, 11.84, 12.56, 12.92, 14.30,
                        15.80, 16.77, 17.12, 18.24, 20.52, 21.28, 22.00, 22.88, 24.56, 25.44, 26.83, 29.20, 32.48,
                        34.37, 34.67, 34.97),
                  chimes=((12.56, (79, 84, 88)), (18.24, (84, 88, 91)), (20.52, (79, 84, 88)), (26.83, (79, 84, 88, 91))),
                  wow=27.76, jom=(8.04, 9.60))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.80, "bright", "marimba"), (9.80, 27.72, "bright", "musicbox", 0.85), (27.72, OUTRO, "home", "marimba")], story, ui, seed=143)
