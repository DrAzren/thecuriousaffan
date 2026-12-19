#!/usr/bin/env python3
"""Soundtrack for Episode 155, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): feathery flutters whenever a chicken flaps, little
clucks, a boing as the scale needle swings into the red, a draining tone for
the tired chest muscle, a soft thud as the hen lands on the fence, a rising
tone as the farm hen grows, and birdsong in the jungle as the jungle fowl
flaps up into the tree.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 42.56
DUR = OUTRO + 3.15


def flaps(a, buf, t0, t1, gain=0.05, every=0.24):
    t = t0
    while t < t1:
        a.place(buf, a.noise(0.09, 250, 2500, decay=30) * gain, t)
        t += every


def story(a, buf):
    a.place(buf, a.tone(0.15, 620, 460) * 0.03, 1.2)
    flaps(a, buf, 3.6, 6.6)
    a.place(buf, a.tone(0.18, 650, 480) * 0.035, 5.9)
    flaps(a, buf, 11.9, 12.5, 0.03)
    a.place(buf, a.boing(0.5) * 0.04, 13.8)
    flaps(a, buf, 17.2, 18.9)
    a.place(buf, a.tone(1.6, 800, 200) * 0.02, 17.4)
    flaps(a, buf, 19.36, 20.4)
    a.place(buf, a.thud(90) * 0.05, 20.4)
    a.place(buf, a.tone(2.0, 220, 520) * 0.025, 22.0)
    flaps(a, buf, 25.0, 26.4, 0.06)
    a.place(buf, a.tone(0.2, 520, 380) * 0.035, 26.0)
    a.birds(buf, 26.6, 32.2)
    flaps(a, buf, 30.3, 31.9)
    a.place(buf, a.sparkle(1.2, 12, True, 155) * 0.04, 31.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.48, 3.08, 6.97, 9.24, 11.16, 15.86, 19.32, 21.13, 26.60, 32.44, 36.83, 40.10),
                  pops=(0.40, 2.52, 3.40, 4.92, 7.05, 7.07, 7.37, 7.67, 11.72, 13.46, 14.64, 16.00, 17.18, 19.46, 21.26, 23.10, 24.98, 26.64, 27.60, 28.74, 31.40, 34.08, 36.87, 40.19, 40.49, 40.79),
                  chimes=((15.04, (79, 84, 88)), (20.16, (84, 88, 91)), (31.60, (79, 84, 88, 91)), (34.08, (84, 88, 91))),
                  wow=32.44, jom=(9.24, 10.96))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 11.16, "bright", "marimba"), (11.16, 32.44, "bright", "musicbox", 0.85), (32.44, OUTRO, "home", "marimba")], story, ui, seed=155)
