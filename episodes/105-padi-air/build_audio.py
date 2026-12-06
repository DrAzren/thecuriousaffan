#!/usr/bin/env python3
"""Soundtrack for Episode 105, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a kampung paddy field with birdsong and soft water lapping, little bubbles running down the stem's air channels, a breath-like glow at the roots, weeds popping up and then sinking with a gloop, pellets plopping into the water and a sparkle as the food reaches the roots, and a crisp crackle as the husk comes off the grain.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 40.95
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.0)
    a.place(buf, a.noise(9.0, 300, 1200) * 0.012, 0.0)
    a.place(buf, a.bubbles(4.0, 16) * 0.05, 11.5)
    a.place(buf, a.tone(1.2, 260, 420) * 0.03, 14.3)
    for i in range(5):
        a.place(buf, a.pop() * 0.03, 17.8 + i * 0.25)
    a.place(buf, a.splash() * 0.05, 20.0)
    for i in range(6):
        a.place(buf, a.drip() * 0.05, 26.9 + i * 0.12)
    a.place(buf, a.sparkle(1.2, 12, True, 105) * 0.05, 27.8)
    for i in range(4):
        a.place(buf, a.click() * 0.05, 32.0 + i * 0.06)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.30, 3.08, 5.70, 7.84, 9.82, 17.58, 23.72, 28.22, 33.48, 36.88, 38.74),
                  pops=(0.40, 2.34, 5.78, 5.80, 6.10, 6.40, 10.36, 17.92, 24.06, 28.26, 34.82, 36.92, 38.83, 39.13, 39.43),
                  chimes=((16.22, (79, 84, 88)), (22.44, (84, 88, 91)), (31.66, (79, 84, 88, 91)), (34.82, (84, 88, 91))),
                  wow=33.48, jom=(7.84, 9.82))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.82, "bright", "marimba"), (9.82, 33.48, "bright", "musicbox", 0.85), (33.48, OUTRO, "home", "marimba")], story, ui, seed=105)
