#!/usr/bin/env python3
"""Soundtrack for Episode 141, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a spoon clinking round a glass and oil glugging
in, soft drips and little boings as water particles hold hands, a nudge and
whoosh as the oil is pushed to the side, rising bubbles as the oil floats to
the top, and sponge scrubs with soapy bubbles on the oily plate.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 40.24
DUR = OUTRO + 3.15


def story(a, buf):
    # hook: oil poured in, spoon clinks against the glass while stirring
    a.place(buf, a.bubbles(0.8, 9) * 0.05, 3.3)
    for k in range(6):
        a.place(buf, a.tick(2600 + 200 * (k % 2)) * 0.05, 3.5 + k * 0.23)
    a.place(buf, a.drip(700) * 0.04, 5.0)
    # s1: water particles appear and hold hands
    for k, at in enumerate((10.6, 11.0, 11.4, 11.9, 12.3)):
        a.place(buf, a.drip(900 + 80 * k) * 0.035, at)
    for k in range(5):
        a.place(buf, a.tick(1500 + 120 * k) * 0.04, 13.4 + k * 0.12)
    # s2: oil mixes in, water gathers and pushes the oil to the side
    a.place(buf, a.whoosh(0.7, 600, 2400) * 0.04, 15.3)
    a.place(buf, a.boing() * 0.04, 15.95)
    for k in range(4):
        a.place(buf, a.thud(110) * 0.035, 18.3 + k * 0.35)
    a.place(buf, a.whoosh(0.8, 2000, 500) * 0.05, 20.0)
    a.place(buf, a.nope() * 0.04, 20.9)
    # s3: oil floats up
    a.place(buf, a.bubbles(2.0, 7) * 0.05, 21.8)
    a.place(buf, a.tone(1.2, 300, 900) * 0.025, 22.2)
    a.place(buf, a.bubbles(1.0, 5) * 0.04, 24.3)
    # tahu: sponge scrubs the oily plate, soap bubbles
    for k in range(7):
        a.place(buf, a.noise(0.18, 600, 3500, decay=12) * 0.04, 28.0 + k * 0.3)
    a.place(buf, a.bubbles(1.6, 10) * 0.05, 28.3)
    a.place(buf, a.sparkle(1.2, 14, True, 141) * 0.05, 29.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(3.08, 6.33, 8.51, 10.36, 15.08, 21.48, 23.84, 26.03, 30.52, 35.0, 37.77),
                  pops=(0.40, 2.60, 3.22, 3.42, 3.38, 5.18, 6.41, 10.45, 11.80, 12.10, 13.44, 15.62, 15.82, 17.24, 20.0, 21.86, 24.38, 25.0, 26.07, 26.96, 28.10, 28.86, 32.0, 35.03, 37.86, 38.16, 38.46),
                  chimes=((13.50, (84, 88, 91)), (20.05, (79, 84, 88)), (24.45, (79, 84, 88, 91)), (29.0, (84, 88, 91))),
                  wow=30.52, jom=(8.51, 10.16))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.36, "bright", "marimba"), (10.36, 30.52, "bright", "musicbox", 0.85), (30.52, OUTRO, "home", "marimba")], story, ui, seed=141)
