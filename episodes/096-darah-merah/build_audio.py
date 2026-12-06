#!/usr/bin/env python3
"""Soundtrack for Episode 096, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a soft heartbeat in the blood vessel, bubbly pops as oxygen hops onto the red cells, a bright sparkle for the iron, a gentle reveal chime on the arm, and underwater bubbles for the squid.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.71
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.tone(0.3, 900, 1300) * 0.04, 3.2)
    for i in range(18):
        a.place(buf, a.thud(55) * 0.06, 10.0 + i * 0.8)
    for i in range(8):
        a.place(buf, a.pop() * 0.04, 21.8 + i * 0.35)
    a.place(buf, a.sparkle(1.4, 16, True, 4) * 0.08, 16.5)
    a.place(buf, a.sparkle(1.0, 14, False, 5) * 0.06, 27.2)
    a.place(buf, a.bubbles(5.0, 4) * 0.04, 29.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.28, 3.06, 6.12, 8.02, 10.06, 14.72, 25.08, 29.46, 35.92, 39.76, 42.46),
                  pops=(0.40, 2.32, 6.20, 6.22, 6.52, 6.82, 10.60, 15.06, 25.42, 29.50, 37.28, 39.80, 42.55, 42.85, 43.15),
                  chimes=((13.46, (79, 84, 88)), (23.72, (84, 88, 91)), (34.12, (79, 84, 88, 91)), (37.28, (84, 88, 91))),
                  wow=35.92, jom=(8.02, 10.06))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.06, "bright", "marimba"), (10.06, 35.92, "bright", "musicbox", 0.85), (35.92, OUTRO, "home", "marimba")], story, ui, seed=96)
