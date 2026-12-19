#!/usr/bin/env python3
"""Soundtrack for Episode 148, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): little drips as sweat runs down Affan's face, a
rising sparkle as the eyebrows grow, soft rain and drips on the big face, a
slippery whoosh as the water runs out to the sides, a boing for 'terkejut', a
grumpy low buzz for 'marah', a happy sparkle for 'gembira' and tiny ticks as
specks of dust bounce off the eyelashes.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.8
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.2, 2.4, every=1.2, gain=0.025)
    for at in (3.5, 4.3, 5.1, 5.8):
        a.place(buf, a.drip(1100) * 0.05, at)
    a.place(buf, a.sparkle(1.0, 12, True, 1481) * 0.045, 10.2)
    a.place(buf, a.sparkle(0.8, 10, True, 1482) * 0.04, 10.9)
    for at in (13.4, 13.9, 14.3):
        a.place(buf, a.drip(1000) * 0.05, at)
    a.place(buf, a.noise(4.1, 2500, 9000) * 0.02, 14.4)
    for at in (14.7, 15.2, 15.9, 16.5, 17.2, 17.9):
        a.place(buf, a.drip(850) * 0.045, at)
    a.place(buf, a.whoosh(0.9, 600, 3000) * 0.04, 15.7)
    a.place(buf, a.boing(0.45) * 0.05, 21.44)
    a.place(buf, a.tone(0.5, 150, 120, "square") * 0.018, 22.48)
    a.place(buf, a.sparkle(0.9, 12, True, 1483) * 0.05, 23.28)
    for k in range(8):
        a.place(buf, a.tick(2600 + 200 * (k % 3)) * 0.035, 26.25 + 0.33 * k)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.48, 3.08, 6.47, 8.12, 9.96, 12.99, 18.60, 21.40, 24.27, 28.92, 33.55, 36.28),
                  pops=(0.40, 2.52, 3.22, 4.72, 6.55, 6.60, 6.90, 7.20, 10.30, 10.86, 11.80, 13.32, 14.40, 15.60, 17.12, 20.10, 21.44, 22.48, 23.28, 24.31, 25.20, 26.74, 30.64, 33.59, 36.37, 36.67, 36.97),
                  chimes=((10.92, (79, 84, 88)), (17.12, (84, 88, 91)), (23.28, (79, 84, 88, 91)), (26.84, (84, 88, 91)), (30.64, (84, 88, 91))),
                  wow=28.92, jom=(8.12, 9.76))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.96, "bright", "marimba"), (9.96, 28.92, "bright", "musicbox", 0.85), (28.92, OUTRO, "home", "marimba")], story, ui, seed=148)
