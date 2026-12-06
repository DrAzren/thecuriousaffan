#!/usr/bin/env python3
"""Soundtrack for Episode 104, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): park birdsong, a soft pop as the sprout appears, a sleepy hum for the baby plant inside the seed, drips of water soaking into the soil, a creaky swell and a crack as the seed coat splits, a low wiggly tone as the root grows down, a rising chime as the shoot climbs to the sun and a sparkle as the first leaves open, and a gentle bloom for the lotus.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.53
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.0)
    a.place(buf, a.pop() * 0.05, 4.2)
    a.place(buf, a.tone(1.6, 220, 200) * 0.03, 12.2)
    for i in range(8):
        a.place(buf, a.drip() * 0.04, 15.9 + i * 0.35)
    a.place(buf, a.tone(1.0, 160, 240) * 0.04, 18.8)
    a.place(buf, a.click() * 0.08, 20.1)
    a.place(buf, a.tone(1.8, 300, 180) * 0.035, 21.1)
    a.place(buf, a.tone(2.0, 300, 900) * 0.035, 24.1)
    a.place(buf, a.sparkle(1.2, 12, True, 104) * 0.05, 27.6)
    a.place(buf, a.sparkle(1.4, 12, True, 1040) * 0.05, 34.3)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.04, 6.60, 8.86, 10.80, 15.70, 23.82, 29.26, 36.00, 40.26, 42.32),
                  pops=(0.40, 2.18, 6.68, 6.70, 7.00, 7.30, 11.34, 16.04, 24.16, 29.30, 37.20, 40.30, 42.41, 42.71, 43.01),
                  chimes=((14.42, (79, 84, 88)), (22.74, (84, 88, 91)), (34.12, (79, 84, 88, 91)), (37.20, (84, 88, 91))),
                  wow=36.00, jom=(8.86, 10.80))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.80, "bright", "marimba"), (10.80, 36.00, "bright", "musicbox", 0.85), (36.00, OUTRO, "home", "marimba")], story, ui, seed=104)
