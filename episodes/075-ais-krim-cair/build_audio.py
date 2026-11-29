#!/usr/bin/env python3
"""Soundtrack for Episode 075, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a hot summer park with birds, gloopy ice-cream
drips, a whooshing pour into a frosty freezer, warm-air swooshes, ice
crystals tinkling as they melt, a sizzling sun versus a cool breeze, and
soft bubble pops.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 46.89
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.4, 2.0, 0.035)
    for i, t in enumerate((4.0, 4.7, 5.4, 6.0)):
        a.place(buf, a.drip(600 + 60 * i) * 0.1, t)
    a.place(buf, a.whoosh(1.0) * 0.08, 14.1)
    a.place(buf, a.sparkle(1.2, 16, True, 6) * 0.1, 15.3)
    a.place(buf, a.noise(3.0, 200, 1500) * 0.03, 18.6)
    for i in range(8):
        a.place(buf, a.pluck_bell(a.midi(96 - i), 0.3) * 0.04, 21.9 + i * 0.28)
    a.place(buf, a.noise(4.0, 3000, 8000) * 0.02, 25.0)  # sizzle
    a.place(buf, a.noise(3.0, 400, 2500) * 0.02, 29.2)  # cool breeze
    for i in range(6):
        a.place(buf, a.pop() * 0.06, 34.7 + i * 0.35)
    a.birds(buf, 38.9, 46.6, 2.2, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.16, 3.08, 6.5, 10.48, 16.96, 24.72, 32.24, 38.84, 42.36, 44.7),
                  pops=(0.4, 2.22, 4.76, 6.56, 6.58, 6.88, 7.18, 12.04, 13.02, 13.76, 14.52, 17.0, 18.56, 21.84, 23.68, 25.02,
                        27.9, 29.0, 31.0, 32.26, 33.76, 37.2, 40.2, 42.4, 44.8, 45.1, 45.4),
                  chimes=((4.76, (79, 84, 88)), (23.68, (84, 88, 91)), (37.2, (79, 84, 88, 91)), (40.2, (84, 88, 91))),
                  wow=38.84, jom=(8.48, 10.48))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.48, "bright", "marimba"), (10.48, 38.84, "bright", "musicbox", 0.85), (38.84, OUTRO, "home", "marimba")], story, ui, seed=75)
