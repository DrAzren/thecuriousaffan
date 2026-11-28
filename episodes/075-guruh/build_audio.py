#!/usr/bin/env python3
"""Soundtrack for Episode 075, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): steady rain, lightning cracks and deep rolling
thunder, the sizzle of hot air, ticks for counting the seconds.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 51.13
DUR = OUTRO + 3.15


def crack(a):
    return a.norm(a.noise(0.35, 1500, 12000, decay=12))


def story(a, buf):
    a.place(buf, a.noise(OUTRO - 0.5, 800, 9000) * 0.035, 0.0)  # rain all through
    for at in (0.7, 3.2, 11.0, 12.6, 24.2, 26.6, 34.25, 44.0, 47.2, 8.6):
        a.place(buf, crack(a) * 0.14, at)
    for at, g in ((5.4, 0.35), (12.2, 0.16), (24.25, 0.4), (32.0, 0.28), (37.85, 0.3), (45.4, 0.14), (48.6, 0.12)):
        a.place(buf, a.rumble(2.6) * g, at)
    a.place(buf, a.noise(2.4, 2000, 9000) * 0.06, 19.0)  # sizzling hot air
    for at in (36.95, 37.25, 37.58):
        a.place(buf, a.tick(1600) * 0.12, at)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.12, 4.4, 7.34, 10.92, 14.52, 18.44, 26.48, 33.1, 42.5, 46.18, 49.0),
                  pops=(0.4, 2.14, 3.22, 5.56, 7.4, 7.41, 7.71, 8.01, 11.8, 13.48, 15.0, 18.96, 21.58, 24.26, 25.22, 27.0, 28.3, 30.38, 32.1,
                        33.14, 34.18, 36.95, 37.25, 37.58, 40.3, 41.62, 43.4, 46.2, 49.1, 49.4, 49.7),
                  chimes=((15.0, (84, 88, 91)), (25.22, (79, 84, 88)), (30.38, (88, 91, 96)), (40.3, (79, 84, 88, 91)), (43.4, (84, 88, 91)), (46.2, (79, 84, 88))),
                  wow=41.6, jom=(9.1, 10.92))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.92, "deep", "musicbox", 0.8), (10.92, 41.58, "inner", "marimba", 0.85), (41.58, OUTRO, "home", "marimba")], story, ui, seed=75)
