#!/usr/bin/env python3
"""Soundtrack for Episode 156, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a microwave hum and a bright 'ting' bell with a
door click, a whoosh as the wiggly microwaves fill the box, a quick bubbly
jiggle for the shaking water particles, a soft sizzle as they rub and a rising
warm tone as they heat up, a steam hiss, then a warning buzz and crackles for
the sparks of the metal-rimmed plate.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 41.84
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(2.8, 80, 300) * 0.01, 0.1)
    a.place(buf, a.pluck_bell(a.midi(88), 1.2) * 0.09, 2.96)
    a.place(buf, a.click() * 0.05, 3.15)
    a.place(buf, a.noise(4.8, 80, 300) * 0.01, 10.9)
    a.place(buf, a.whoosh(1.2) * 0.03, 12.3)
    a.place(buf, a.whoosh(1.0) * 0.025, 14.7)
    a.place(buf, a.bubbles(1.6, 14) * 0.04, 18.6)
    a.place(buf, a.noise(1.6, 2000, 8000) * 0.015, 21.8)
    a.place(buf, a.tone(1.2, 300, 700) * 0.02, 22.7)
    a.place(buf, a.noise(1.2, 1500, 6000, decay=2) * 0.02, 23.9)
    a.place(buf, a.nope() * 0.05, 28.7)
    t = 30.5
    while t < 31.9:
        a.place(buf, a.click() * 0.04, t)
        t += 0.11


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.92, 6.55, 8.92, 10.84, 16.07, 17.20, 20.60, 23.80, 25.55, 32.27, 36.28, 39.32),
                  pops=(0.40, 2.15, 2.96, 3.66, 6.63, 6.65, 6.95, 7.25, 10.98, 11.38, 13.02, 14.42, 16.21, 17.34, 18.54, 21.64, 22.76, 23.89, 25.59, 27.22, 28.32, 30.76, 33.64, 36.32, 39.41, 39.71, 40.01),
                  chimes=((14.42, (79, 84, 88)), (19.88, (84, 88, 91)), (22.76, (79, 84, 88)), (23.89, (84, 88, 91)), (33.64, (84, 88, 91))),
                  wow=32.27, jom=(8.92, 10.64))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.84, "bright", "marimba"), (10.84, 32.27, "bright", "musicbox", 0.85), (32.27, OUTRO, "home", "marimba")], story, ui, seed=156)
