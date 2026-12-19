#!/usr/bin/env python3
"""Soundtrack for Episode 153, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): soft pencil scratches while Affan doodles, a
gritty pour as the graphite and clay grains stream into the pencil core,
little sliding swishes as the graphite layers glide over each other, fine
scratches and sparkles as the flakes stick to the paper, and a long rising
shimmer as the line runs off to the horizon.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.8
DUR = OUTRO + 3.15


def story(a, buf):
    for at in (3.1, 3.7, 4.4):
        a.place(buf, a.noise(0.45, 1800, 6000, 9) * 0.018, at)
    a.place(buf, a.noise(2.2, 200, 1400, 4) * 0.02, 12.0)
    a.place(buf, a.sparkle(1.0, 10, True, 153) * 0.04, 12.9)
    for at in (15.9, 16.8, 17.3):
        a.place(buf, a.noise(0.5, 300, 1600, 6) * 0.03, at)
    for at in (18.6, 19.3, 20.0, 20.6):
        a.place(buf, a.noise(0.45, 1800, 6000, 9) * 0.02, at)
    a.place(buf, a.sparkle(1.2, 12, True, 1531) * 0.045, 21.3)
    a.place(buf, a.sparkle(1.4, 14, True, 1532) * 0.05, 22.9)
    a.place(buf, a.noise(1.6, 1800, 6000, 6) * 0.016, 26.5)
    a.place(buf, a.sparkle(1.8, 18, True, 1533) * 0.045, 27.7)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.92, 5.24, 7.56, 9.40, 14.27, 18.27, 24.36, 29.85, 33.92, 36.34),
                  pops=(0.40, 2.15, 3.06, 4.14, 5.33, 5.34, 5.64, 5.94, 9.54, 10.38, 11.68, 12.0, 13.18, 14.41, 15.87, 16.84, 18.41, 20.48, 21.36, 22.92, 24.40, 25.28, 26.88, 29.89, 31.2, 33.96, 36.38, 36.68, 36.98),
                  chimes=((12.0, (79, 84, 88)), (22.92, (84, 88, 91)), (27.76, (79, 84, 88, 91)), (31.2, (84, 88, 91))),
                  wow=29.85, jom=(7.56, 9.2))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.40, "bright", "marimba"), (9.40, 29.85, "bright", "musicbox", 0.85), (29.85, OUTRO, "home", "marimba")], story, ui, seed=153)
