#!/usr/bin/env python3
"""Soundtrack for Episode 114, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a soft hum of the space station, gentle bubbly blips as the water ball floats and wobbles, a long whoosh as the station races round the Earth, a falling tone for 'always falling', a soft twinkle as everything floats together, a gloop as the water comes out of the cup as a ball, a bright fanfare-like sparkle for Malaysia's first astronaut and a rocket rumble for 2007.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 45.71
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(3.0, 150, 600) * 0.008, 3.1)
    a.place(buf, a.bubbles(2.0, 6) * 0.05, 3.5)
    a.place(buf, a.whoosh(2.4) * 0.04, 10.6)
    a.place(buf, a.tone(1.0, 700, 250) * 0.025, 13.1)
    a.place(buf, a.whoosh(1.2) * 0.04, 15.6)
    a.place(buf, a.tone(0.9, 600, 250) * 0.02, 18.3)
    a.place(buf, a.sparkle(1.2, 12, True, 1141) * 0.045, 20.9)
    a.place(buf, a.boing(0.5) * 0.04, 22.7)
    a.place(buf, a.bubbles(1.6, 5) * 0.05, 24.3)
    a.place(buf, a.sparkle(1.6, 16, True, 114) * 0.05, 27.8)
    a.place(buf, a.noise(2.0, 40, 300) * 0.035, 31.9)
    a.place(buf, a.whoosh(1.6) * 0.05, 32.0)
    a.place(buf, a.sparkle(1.2, 12, True, 2007) * 0.05, 33.1)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.06, 6.00, 8.52, 10.46, 16.46, 22.06, 26.10, 34.88, 39.06, 43.44),
                  pops=(0.40, 2.12, 6.08, 6.10, 6.40, 6.70, 11.00, 16.80, 22.40, 26.14, 36.16, 39.10, 43.53, 43.83, 44.13),
                  chimes=((15.26, (79, 84, 88)), (20.70, (84, 88, 91)), (32.74, (79, 84, 88, 91)), (36.16, (84, 88, 91))),
                  wow=34.88, jom=(8.52, 10.46))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.46, "bright", "marimba"), (10.46, 34.88, "bright", "musicbox", 0.85), (34.88, OUTRO, "home", "marimba")], story, ui, seed=114)
