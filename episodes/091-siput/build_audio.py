#!/usr/bin/env python3
"""Soundtrack for Episode 091, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a sunny garden with birds, a bird swooping in
and the snail popping into its shell, little growth chimes as the shell
adds a new ring, a squishy slow slither, and boing-like tentacle pulls.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 46.81
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.4, 2.0, 0.035)
    a.place(buf, a.whoosh(1.0) * 0.08, 14.0)                      # bird swoops
    a.place(buf, a.tone(0.3, 600, 300) * 0.05, 14.9)              # snail pops into its shell
    for i in range(5):                                            # shell growing
        a.place(buf, a.pluck_bell(a.midi(76 + i * 2), 0.4) * 0.04, 20.6 + i * 0.6)
    for i in range(9):                                            # slow slither
        a.place(buf, a.noise(0.5, 300, 1500) * 0.015, 24.4 + i * 0.7)
    a.place(buf, a.tone(0.4, 500, 250) * 0.05, 35.9)              # eyes pulled in
    a.place(buf, a.boing() * 0.05, 37.6)                          # and out again
    a.birds(buf, 38.4, 46.6, 2.2, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.28, 3.14, 6.52, 8.44, 10.48, 13.72, 17.3, 24.18, 30.98, 38.42, 42.98, 44.62),
                  pops=(0.4, 2.32, 4.76, 6.58, 6.6, 6.9, 7.2, 11.48, 12.28, 14.0, 15.48, 17.92, 20.68, 21.2, 24.62,
                        26.06, 28.52, 31.0, 32.04, 33.36, 36.0, 41.18, 43.0, 44.7, 45.0, 45.3),
                  chimes=((4.76, (79, 84, 88)), (15.48, (84, 88, 91)), (28.52, (79, 84, 88, 91)), (41.18, (84, 88, 91))),
                  wow=38.42, jom=(8.44, 10.48))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.48, "bright", "marimba"), (10.48, 38.42, "bright", "musicbox", 0.85), (38.42, OUTRO, "home", "marimba")], story, ui, seed=91)
