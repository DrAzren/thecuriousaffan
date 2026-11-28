#!/usr/bin/env python3
"""Soundtrack for Episode 073, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birdsong in the park, a shimmering beam and a
prism sparkle, soft pings as blue light bounces off the air, a slow evening
wash for the sunset.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 47.35
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.72)
    a.birds(buf, 25.06, 29.24)
    a.birds(buf, 38.78, OUTRO, every=2.0)
    a.place(buf, a.tone(1.2, 300, 900) * 0.08, 10.8)  # the beam
    a.place(buf, a.sparkle(1.2, 30, True, 7) * 0.25, 14.4)  # the prism splits
    for k in range(18):  # blue light bouncing off the air
        a.place(buf, a.tick(float(a.rs.uniform(1800, 2600))) * 0.05, 21.6 + k * 0.18, pan=float(a.rs.uniform(-0.7, 0.7)))
    a.place(buf, a.noise(4.0, 200, 1200) * 0.05, 34.7)  # evening wash
    a.place(buf, a.pad([a.midi(n) for n in (57, 64, 69)], 2.4) * 0.12, 36.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.18, 2.95, 5.52, 16.48, 25.06, 29.24, 34.74, 36.62, 39.7, 42.76, 45.12),
                  pops=(0.4, 2.2, 4.3, 5.6, 5.61, 5.91, 6.21, 7.4, 8.0, 10.8, 12.0, 13.4, 15.4, 16.55, 19.26, 21.6, 23.06, 26.3,
                        29.28, 29.3, 30.56, 33.2, 34.8, 36.7, 38.84, 40.88, 43.2, 43.6, 45.2, 45.5, 45.8),
                  chimes=((4.3, (79, 84, 88)), (15.4, (84, 88, 91)), (23.06, (79, 84, 88, 91)), (26.3, (79, 84, 88)), (36.7, (76, 81, 84)), (40.88, (84, 88, 91))),
                  wow=38.8, jom=(8.85, 10.72))
    a.place(buf, a.nope() * 0.18, 43.2)


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.72, "home", "marimba"), (10.72, 25.06, "inner", "musicbox", 0.85), (25.06, 29.24, "home", "marimba"),
                               (29.24, 36.62, "deep", "musicbox", 0.85), (36.62, OUTRO, "home", "marimba")], story, ui, seed=73)
