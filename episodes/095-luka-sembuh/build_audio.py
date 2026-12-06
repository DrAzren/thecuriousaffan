#!/usr/bin/env python3
"""Soundtrack for Episode 095, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): park birds, a bicycle clatter, a soft heartbeat while the blood clots, a crackle as the scab dries, gentle sparkles as new skin grows, and bouncy squeaks as white blood cells chase the germs.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 42.63
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 10.0, 2.0, 0.035)
    a.place(buf, a.thud(70) * 0.08, 3.2)
    a.place(buf, a.click() * 0.06, 3.35)
    for i in range(6):
        a.place(buf, a.thud(55) * 0.05, 10.4 + i * 0.8)
    a.place(buf, a.noise(1.2, 2000, 6000) * 0.02, 16.6)
    a.place(buf, a.sparkle(1.4, 16, True, 3) * 0.08, 21.5)
    for i in range(5):
        a.place(buf, a.boing() * 0.03, 25.4 + i * 0.5)
    a.place(buf, a.tone(0.4, 500, 900) * 0.04, 30.4)
    a.birds(buf, 33.7, 42.4, 2.2, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.28, 3.06, 5.80, 8.14, 10.08, 16.10, 24.34, 28.44, 33.72, 37.90, 40.42),
                  pops=(0.40, 2.32, 5.88, 5.90, 6.20, 6.50, 10.62, 16.44, 24.68, 28.48, 35.20, 37.94, 40.51, 40.81, 41.11),
                  chimes=((14.84, (79, 84, 88)), (23.18, (84, 88, 91)), (31.96, (79, 84, 88, 91)), (35.20, (84, 88, 91))),
                  wow=33.72, jom=(8.14, 10.08))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.08, "bright", "marimba"), (10.08, 33.72, "bright", "musicbox", 0.85), (33.72, OUTRO, "home", "marimba")], story, ui, seed=95)
