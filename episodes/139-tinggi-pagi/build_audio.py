#!/usr/bin/env python3
"""Soundtrack for Episode 139, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): morning birds in the bedroom, a rising chime as the
height mark climbs, little clacks as the bones stack up and soft pops as the
pads appear, footsteps in the park, a heavy thud and a squeezing tone as the
weight presses the pads thin, a soft night hum, a stretchy rising boing as the
pads plump back up, and a sparkle for "one centimetre".

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.84
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.2, 5.5, every=1.4, gain=0.025)
    a.place(buf, a.tone(0.7, 500, 900) * 0.025, 4.05)
    for i in range(6):
        a.place(buf, a.click() * 0.08, 9.9 + i * 0.27)
    for i in range(5):
        a.place(buf, a.pop() * 0.06, 11.85 + i * 0.17)
    for i in range(6):
        a.place(buf, a.tick(900) * 0.05, 16.05 + i * 0.14)
    a.place(buf, a.thud(55) * 0.12, 17.5)
    a.place(buf, a.tone(1.2, 520, 220) * 0.03, 17.75)
    a.place(buf, a.noise(1.4, 120, 500) * 0.01, 20.1)
    a.place(buf, a.tone(0.9, 260, 720) * 0.03, 22.05)
    a.place(buf, a.boing(0.5) * 0.05, 22.4)
    a.birds(buf, 23.4, 25.3, every=1.0, gain=0.025)
    a.place(buf, a.tone(0.6, 600, 1000) * 0.02, 24.3)
    a.place(buf, a.sparkle(1.2, 14, True, 139) * 0.05, 28.8)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.03, 2.84, 5.61, 7.88, 9.70, 14.32, 16.96, 20.03, 21.64, 23.36, 25.47, 30.84, 35.31, 37.30),
                  pops=(0.40, 2.07, 2.98, 3.28, 4.02, 5.69, 5.71, 6.00, 6.30, 9.79, 10.84, 12.22, 12.94, 14.41, 15.36, 16.12, 17.66, 18.80, 20.12, 20.56, 22.06, 23.45, 24.26, 25.51, 26.40, 28.82, 32.48, 35.35, 37.39, 37.69, 37.99),
                  chimes=((4.20, (79, 84, 88)), (22.40, (84, 88, 91)), (24.40, (79, 84, 88)), (29.60, (79, 84, 88, 91)), (32.48, (84, 88, 91))),
                  wow=30.84, jom=(7.88, 9.52))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.70, "bright", "marimba"), (9.70, 30.84, "bright", "musicbox", 0.85), (30.84, OUTRO, "home", "marimba")], story, ui, seed=139)
