#!/usr/bin/env python3
"""Soundtrack for Episode 120, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a light rattle of hard raw rice and a soft squish
of nasi, a little click as the rice grain is cut open, a shimmer over the
tightly packed starch, a hard knock for "keras", a simmering pot with
bubbles, water drips as the starch soaks up water and a rising tone as it
swells, a soft boing for the squishy cooked grain, pours as the three cups
fill and a sparkle when Affan finishes his plate.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.36
DUR = OUTRO + 3.15


def story(a, buf):
    # hook: hard rice rattles, nasi squishes
    for k in range(6):
        a.place(buf, a.tick(2400 + 90 * k) * 0.04, 3.2 + k * 0.16)
    a.place(buf, a.boing() * 0.03, 4.5)
    # s1: grain cut open, packed starch, "keras"
    a.place(buf, a.click() * 0.06, 11.2)
    a.place(buf, a.sparkle(1.2, 14, True, 1201) * 0.045, 12.2)
    a.place(buf, a.thud() * 0.06, 14.92)
    # s2: pot simmering, water drops soaking in, swelling
    a.place(buf, a.rumble(2.0) * 0.03, 15.8)
    a.place(buf, a.bubbles(2.0, 6) * 0.05, 15.8)
    for k in range(5):
        a.place(buf, a.drip() * 0.04, 17.8 + k * 0.22)
    a.place(buf, a.tone(1.3, 300, 720) * 0.025, 18.4)
    # s3: bigger, soft squish
    a.place(buf, a.tone(1.2, 360, 640) * 0.02, 20.6)
    for k in range(3):
        a.place(buf, a.boing() * 0.025, 22.75 + k * 0.52)
    # tahu: three cups fill with nasi
    for k in range(3):
        a.place(buf, a.noise(0.5, 900, 4000, decay=4) * 0.03, 26.4 + k * 0.6)
        a.place(buf, a.pop() * 0.04, 26.95 + k * 0.6)
    # tip: Affan finishes his plate
    a.place(buf, a.sparkle(1.4, 16, True, 1202) * 0.04, 35.9)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.10, 3.08, 5.80, 8.50, 10.52, 15.76, 17.66, 20.36, 24.28, 28.88, 33.66, 36.22),
                  pops=(0.40, 2.14, 3.22, 4.22, 5.90, 5.91, 6.21, 6.51, 10.56, 12.22, 12.72, 16.0, 18.0, 21.5, 25.44, 26.8, 27.4, 28.0, 33.7, 36.3, 36.6, 36.9),
                  chimes=((14.92, (79, 84, 88)), (19.26, (84, 88, 91)), (22.74, (79, 84, 88)), (27.36, (79, 84, 88, 91)), (30.64, (84, 88, 91))),
                  wow=28.88, jom=(8.50, 10.14))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.52, "bright", "marimba"), (10.52, 28.88, "inner", "musicbox", 0.85), (28.88, OUTRO, "home", "marimba")], story, ui, seed=120)
