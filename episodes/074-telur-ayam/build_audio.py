#!/usr/bin/env python3
"""Soundtrack for Episode 074, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): kampung birdsong, soft hen clucks, a warm
heartbeat-like glow inside the egg, rolling eggs, tap-tap pecking, a shell
crack and pop, and cheerful little chick cheeps.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 46.09
DUR = OUTRO + 3.15


def cluck(a, t0, buf, g=0.05):
    for i in range(3):
        a.place(buf, a.tone(0.08, 520 - i * 40, 380 - i * 40, "sq") * g, t0 + i * 0.13)


def cheep(a, t0, buf, g=0.05):
    a.place(buf, a.tone(0.12, 2600, 3400) * g, t0)


def story(a, buf):
    a.birds(buf, 0.0, 9.9, 2.2, 0.035)
    for t in (3.3, 4.6, 21.0, 22.6):
        cluck(a, t, buf)
    t = 12.4
    while t < 14.2:
        a.place(buf, a.thud(60) * 0.06, t)
        t += 0.6
    a.place(buf, a.sparkle(1.2, 16, True, 4) * 0.1, 17.1)
    a.place(buf, a.noise(1.4, 300, 1500) * 0.03, 20.7)  # eggs rolling
    for i in range(8):
        a.place(buf, a.tick(1600) * 0.09, 25.8 + i * 0.5)
    a.place(buf, a.noise(0.3, 1500, 7000, 10) * 0.12, 27.4)  # crack
    a.place(buf, a.pop() * 0.2, 30.2)
    for t in (30.6, 31.0, 31.5, 34.2, 41.9, 42.5):
        cheep(a, t, buf)
    a.birds(buf, 37.9, 45.9, 2.4, 0.03)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 3.04, 5.94, 9.98, 16.84, 20.2, 24.06, 31.38, 37.9, 41.68, 43.94),
                  pops=(0.4, 2.12, 3.08, 5.1, 6.0, 6.02, 6.32, 6.62, 10.0, 11.36, 12.36, 14.34, 16.9, 20.24, 22.36, 24.48, 26.54,
                        28.06, 30.48, 31.4, 32.42, 35.84, 39.86, 41.72, 44.04, 44.34, 44.64),
                  chimes=((5.1, (79, 84, 88)), (22.36, (84, 88, 91)), (30.48, (79, 84, 88, 91)), (39.86, (84, 88, 91))),
                  wow=37.9, jom=(7.94, 9.98))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.98, "home", "marimba"), (9.98, 37.9, "bright", "musicbox", 0.85), (37.9, OUTRO, "home", "marimba")], story, ui, seed=74)
