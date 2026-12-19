#!/usr/bin/env python3
"""Soundtrack for Episode 152, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): soft underwater bubbles in the pond, a low muddy
rumble as the water turns murky, a twinkle as the taste dots on the whiskers
light up, little swishes as the whiskers sweep the bottom, a bright sparkle
when the worm is found in the dark, and a rising shimmer as the taste dots
spread from the whiskers to the tail.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.72
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.bubbles(2.2, 5) * 0.05, 3.0)
    a.place(buf, a.noise(2.4, 60, 400) * 0.012, 2.95)
    a.place(buf, a.bubbles(1.6, 4) * 0.04, 9.4)
    a.place(buf, a.noise(2.8, 40, 260) * 0.03, 11.1)
    a.place(buf, a.sparkle(1.2, 12, True, 152) * 0.045, 15.5)
    a.place(buf, a.bubbles(1.4, 6) * 0.04, 16.6)
    for at in (19.8, 20.6, 21.4):
        a.place(buf, a.noise(0.45, 300, 1600, 6) * 0.03, at)
    a.place(buf, a.sparkle(1.2, 14, True, 1521) * 0.05, 22.1)
    a.place(buf, a.bubbles(1.4, 5) * 0.04, 24.0)
    a.place(buf, a.sparkle(1.8, 18, True, 1522) * 0.045, 27.4)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.92, 5.29, 7.32, 9.16, 13.96, 19.32, 23.64, 29.56, 33.88, 36.26),
                  pops=(0.40, 2.15, 3.06, 3.92, 5.37, 5.38, 5.68, 5.98, 9.30, 11.24, 12.64, 14.20, 15.42, 16.48, 17.60, 19.66, 21.98, 23.04, 23.68, 24.56, 27.58, 28.78, 31.00, 33.92, 36.35, 36.65, 36.95),
                  chimes=((15.52, (79, 84, 88)), (22.08, (84, 88, 91)), (28.88, (79, 84, 88, 91)), (31.00, (84, 88, 91))),
                  wow=29.56, jom=(7.32, 8.96))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.16, "bright", "marimba"), (9.16, 29.56, "deep", "musicbox", 0.85), (29.56, OUTRO, "home", "marimba")], story, ui, seed=152)
