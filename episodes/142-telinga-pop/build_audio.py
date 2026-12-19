#!/usr/bin/env python3
"""Soundtrack for Episode 142, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a soft jet hum in the plane, a bright POP when
Affan's ear pops, a little shimmer as the eardrum and the air space light up,
a rising and a falling tone as the plane climbs and comes down, a low
pressing swell as the outside air pushes on the eardrum, a gulp when Affan
swallows, an opening tone and bubbles as air moves up the small tube, a second
POP when the air is balanced, and twinkles for the tube that links the ear to
the back of the nose.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 46.88
DUR = OUTRO + 3.15


def story(a, buf):
    # hook: jet hum outside and in the cabin, then the ear POP
    a.place(buf, a.noise(3.2, 60, 500) * 0.03, 2.9)
    a.place(buf, a.whoosh(1.2, 200, 1500) * 0.04, 3.0)
    a.place(buf, a.pop(1200, 300, 0.16) * 0.2, 5.28)
    a.place(buf, a.sparkle(0.8, 10, True, 1421) * 0.05, 5.3)
    # s1: the eardrum and the air space behind it
    a.place(buf, a.sparkle(1.0, 10, True, 1422) * 0.05, 12.24)
    a.place(buf, a.tone(0.8, 500, 800) * 0.02, 13.84)
    a.place(buf, a.bubbles(1.0, 6) * 0.04, 15.12)
    # s2: the plane climbs and comes down; outside air presses on the eardrum
    a.place(buf, a.noise(2.5, 60, 500) * 0.03, 16.8)
    a.place(buf, a.tone(0.6, 400, 800) * 0.03, 17.6)
    a.place(buf, a.tone(0.7, 800, 380) * 0.03, 18.48)
    a.place(buf, a.tone(1.2, 140, 100) * 0.05, 20.5)
    a.place(buf, a.noise(1.2, 200, 1200) * 0.02, 20.5)
    a.place(buf, a.tick(1400) * 0.05, 23.3)
    # s3: a gulp; the small tube opens, air flows up and the eardrum pops back
    a.place(buf, a.drip(420) * 0.12, 25.2)
    a.place(buf, a.tone(0.6, 300, 900) * 0.03, 26.8)
    a.place(buf, a.bubbles(1.8, 7) * 0.05, 27.4)
    a.place(buf, a.pop(1300, 300, 0.18) * 0.22, 29.74)
    a.place(buf, a.sparkle(1.0, 14, True, 1423) * 0.06, 29.8)
    # tahu: the tube between the ear and the back of the nose glows
    a.place(buf, a.sparkle(1.4, 14, True, 1424) * 0.05, 31.44)
    a.place(buf, a.whoosh(1.0, 300, 2000) * 0.03, 32.6)
    # tip: a sip of water
    a.place(buf, a.drip(600) * 0.08, 41.8)
    a.place(buf, a.drip(520) * 0.07, 42.0)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.03, 2.92, 4.20, 6.07, 10.90, 16.76, 19.24, 24.69, 25.92, 30.44, 35.56, 40.83, 44.36),
                  pops=(0.40, 2.07, 3.06, 4.31, 6.15, 6.16, 6.46, 6.76, 11.04, 12.24, 13.84, 17.58, 18.48, 19.33, 21.58,
                        23.18, 24.83, 25.17, 26.01, 26.75, 28.48, 30.48, 31.44, 32.54, 33.26, 34.28, 37.12, 40.87, 42.47,
                        44.45, 44.75, 45.05),
                  chimes=((12.24, (79, 84, 88)), (13.84, (84, 88, 91)), (28.48, (79, 84, 88, 91)), (33.26, (84, 88, 91)), (34.28, (84, 88, 91))),
                  wow=35.60, jom=(8.98, 10.48))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.90, "bright", "marimba"), (10.90, 35.56, "bright", "musicbox", 0.85), (35.56, OUTRO, "home", "marimba")], story, ui, seed=142)
