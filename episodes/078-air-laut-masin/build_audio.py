#!/usr/bin/env python3
"""Soundtrack for Episode 078, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): surf and gulls at the beach, a "bleh" for the
salty sip, rain on the mountain, a babbling river, tinkling salt grains,
a warm shimmer for the evaporating sea, and a pouring jug.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.41
DUR = OUTRO + 3.15


def story(a, buf):
    for s0, s1 in ((0.0, 9.76), (36.86, OUTRO)):
        a.place(buf, a.noise(s1 - s0, 150, 5000) * 0.06, s0)
    a.place(buf, a.tone(0.5, 400, 180) * 0.1, 5.0)  # bleh
    a.place(buf, a.noise(6.0, 1500, 9000) * 0.05, 9.8)  # rain
    for k in range(30):  # babbling river
        a.place(buf, a.drip(float(a.rs.uniform(500, 1100))) * 0.04, 10.4 + k * 0.33)
    for k in range(14):  # salt grains
        a.place(buf, a.tick(float(a.rs.uniform(2500, 3600))) * 0.05, 13.1 + k * 0.5)
    a.place(buf, a.noise(5.0, 800, 4000) * 0.04, 22.4)  # rising vapour
    a.place(buf, a.splash(1.2) * 0.12, 31.4)  # the jug


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.2, 4.94, 6.18, 9.76, 16.4, 20.48, 30.52, 36.86, 37.7, 40.3, 42.2),
                  pops=(0.4, 2.22, 3.5, 4.96, 6.24, 6.25, 6.55, 6.85, 9.82, 10.94, 13.1, 15.4, 17.8, 19.3, 20.8, 22.66, 25.74, 29.16,
                        30.56, 31.82, 34.42, 36.9, 38.6, 40.32, 40.9, 42.3, 42.6, 42.9),
                  chimes=((4.96, (76, 79, 84)), (19.3, (79, 84, 88)), (25.74, (84, 88, 91)), (29.16, (79, 84, 88, 91)), (34.42, (84, 88, 91)), (38.6, (79, 84, 88))),
                  wow=36.86, jom=(7.95, 9.76))
    a.place(buf, a.nope() * 0.18, 40.32)


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.76, "home", "marimba"), (9.76, 36.86, "inner", "musicbox", 0.85), (36.86, OUTRO, "home", "marimba")], story, ui, seed=78)
