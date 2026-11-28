#!/usr/bin/env python3
"""Soundtrack for Episode 092, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a sleepy bedtime yawn note, giggly bacteria,
crunchy sugar munching, fizzy acid, an "ouch" for the hole, a minty shimmer
for fluoride, brisk brushing and a sparkling clean enamel ting.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 43.73
DUR = OUTRO + 3.15


def scrub(a, buf, t0, dur, g=0.04):
    tt = a.T(dur)
    n = a.noise(dur, 2000, 7000) * g * (0.5 + 0.5 * (a.np.sin(tt * 2 * a.np.pi * 7) > 0))
    a.place(buf, n, t0)


def story(a, buf):
    a.place(buf, a.tone(1.2, 330, 220) * 0.04, 3.5)  # sleepy sigh
    for i in range(3):
        a.place(buf, a.boing() * 0.04, 10.9 + i * 0.4)
    for i in range(6):
        a.place(buf, a.click() * 0.06, 13.7 + i * 0.14)
    a.place(buf, a.noise(2.0, 3000, 8000) * 0.025, 16.6)  # fizz
    a.place(buf, a.nope() * 0.12, 20.1)
    a.place(buf, a.sparkle(1.2, 18, True, 8) * 0.12, 21.6)
    scrub(a, buf, 24.7, 1.7)
    a.place(buf, a.chime((88, 91, 96)) * 0.14, 29.1)
    scrub(a, buf, 37.6, 3.9, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.24, 3.16, 5.46, 9.26, 14.54, 20.88, 26.48, 33.02, 37.48, 41.56),
                  pops=(0.4, 2.3, 3.46, 5.52, 5.54, 5.84, 6.14, 9.3, 10.88, 12.06, 16.62, 18.72, 20.92, 22.38, 24.72, 26.52, 29.12,
                        30.74, 35.22, 37.52, 39.82, 41.66, 41.96, 42.26),
                  chimes=((20.1, (72, 76, 79)), (22.38, (84, 88, 91)), (30.74, (79, 84, 88, 91)), (35.22, (84, 88, 91))),
                  wow=33.02, jom=(7.38, 9.26))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.26, "deep", "musicbox", 0.9), (9.26, 33.02, "inner", "musicbox", 0.85), (33.02, OUTRO, "home", "marimba")], story, ui, seed=92)
