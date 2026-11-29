#!/usr/bin/env python3
"""Soundtrack for Episode 073, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a crunchy chilli bite, a sizzling "hot!" hiss and
steam whistle, glowing capsaicin twinkles, a little lock clicking open on the
tongue, a crackling flame, a water drop sliding away, a creamy milk "gloop",
and garden birdsong with a pecking bird.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 45.19
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(0.2, 1500, 6000, 12) * 0.12, 3.35)  # crunch
    a.place(buf, a.noise(1.6, 3000, 9000) * 0.04, 4.4)  # sizzle
    a.place(buf, a.tone(0.9, 1200, 1700) * 0.03, 4.6)  # steam whistle
    a.place(buf, a.sparkle(1.4, 20, True, 7) * 0.12, 11.5)
    a.place(buf, a.click() * 0.15, 17.7)
    a.place(buf, a.noise(4.6, 200, 2500) * 0.035, 18.0)  # flame crackle
    a.place(buf, a.drip(900) * 0.12, 23.6)
    a.place(buf, a.tone(0.6, 600, 300) * 0.05, 24.6)
    a.place(buf, a.bubbles(1.0) * 0.08, 27.9)
    a.birds(buf, 29.1, 36.8, 1.6, 0.05)
    for i in range(4):
        a.place(buf, a.tick(2200) * 0.08, 32.9 + i * 0.25)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.0, 6.52, 9.92, 16.36, 23.06, 29.1, 36.8, 40.76, 43.06),
                  pops=(0.4, 2.14, 4.96, 6.58, 6.6, 6.9, 7.2, 11.02, 12.46, 14.59, 15.46, 16.4, 17.02, 19.7, 21.12, 23.08, 25.64,
                        27.9, 29.14, 30.6, 33.06, 34.22, 39.02, 40.8, 43.16, 43.46, 43.76),
                  chimes=((4.96, (79, 84, 88)), (19.7, (84, 88, 91)), (27.9, (79, 84, 88, 91)), (39.02, (84, 88, 91))),
                  wow=36.8, jom=(8.06, 9.92))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.92, "home", "marimba"), (9.92, 36.8, "bright", "pluck", 0.85), (36.8, OUTRO, "home", "marimba")], story, ui, seed=73)
