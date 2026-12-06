#!/usr/bin/env python3
"""Soundtrack for Episode 109, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): park birdsong, a soft breathy blow and a stream of tiny bubble pops as Affan blows bubbles, a gentle airy shimmer inside the big bubble, a wobbly squelch as the lumpy bubble squeezes itself round with a satisfying boing, a whoosh as the square wand drops away, and a bright rainbow sparkle when light bounces off the film.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.09
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.0)
    a.place(buf, a.whoosh(0.8) * 0.03, 3.2)
    for i in range(8):
        a.place(buf, a.pop() * 0.03, 3.6 + i * 0.28)
    a.place(buf, a.sparkle(1.2, 12, True, 109) * 0.04, 11.3)
    a.place(buf, a.tone(1.0, 300, 180) * 0.03, 17.5)
    a.place(buf, a.boing() * 0.05, 21.9)
    a.place(buf, a.whoosh(1.0) * 0.03, 25.8)
    a.place(buf, a.boing() * 0.04, 26.3)
    a.place(buf, a.sparkle(1.6, 18, True, 110) * 0.06, 28.6)
    a.place(buf, a.sparkle(1.4, 14, True, 111) * 0.05, 31.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.06, 6.10, 8.42, 10.30, 15.54, 22.90, 27.44, 34.18, 39.36, 41.84),
                  pops=(0.40, 2.18, 6.18, 6.20, 6.50, 6.80, 10.84, 15.88, 23.24, 27.48, 35.70, 39.40, 41.93, 42.23, 42.53),
                  chimes=((14.40, (79, 84, 88)), (21.74, (84, 88, 91)), (32.48, (79, 84, 88, 91)), (35.70, (84, 88, 91))),
                  wow=34.18, jom=(8.42, 10.30))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.30, "bright", "marimba"), (10.30, 34.18, "bright", "musicbox", 0.85), (34.18, OUTRO, "home", "marimba")], story, ui, seed=109)
