#!/usr/bin/env python3
"""Soundtrack for Episode 076, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): zoo birdsong, leaves rustling and munching as the
giraffe eats, an X-ray hum with ticks for the seven neck bones, and a slurpy
tongue stretch.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 48.21
DUR = OUTRO + 3.15


def story(a, buf):
    a.birds(buf, 0.0, 24.4)
    a.birds(buf, 38.08, OUTRO, every=2.0)
    for at in (19.7, 20.6, 22.9, 23.6):  # rustling leaves and munching
        a.place(buf, a.noise(0.5, 1500, 7000) * 0.06, at)
        a.place(buf, a.thud(140) * 0.06, at + 0.3)
    a.place(buf, a.tone(2.8, 120, 120) * 0.03, 24.6)  # X-ray hum
    for i in range(7):
        a.place(buf, a.tick(1500 + 90 * i) * 0.1, 26.0 + i * 0.12)
    a.place(buf, a.tone(0.6, 300, 900) * 0.06, 32.7)  # tongue stretch
    a.place(buf, a.tone(0.5, 260, 700) * 0.05, 19.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.22, 3.3, 5.88, 7.82, 11.78, 18.56, 24.42, 27.26, 28.3, 31.76, 39.0, 42.28, 45.98),
                  pops=(0.4, 2.24, 4.16, 4.5, 5.92, 7.9, 7.91, 8.21, 8.51, 13.8, 17.4, 20.34, 22.32, 24.46, 26.16, 27.3, 29.2, 29.9,
                        31.8, 33.66, 36.9, 38.12, 39.4, 42.3, 46.06, 46.36, 46.66),
                  chimes=((4.5, (79, 84, 88)), (13.8, (84, 88, 91)), (17.4, (79, 84, 88)), (26.16, (79, 84, 88, 91)), (27.3, (84, 88, 91)), (36.9, (79, 84, 88)), (39.4, (84, 88, 91))),
                  wow=38.08, jom=(10.05, 11.78))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 11.78, "home", "marimba"), (11.78, 38.08, "bright", "marimba", 0.9), (38.08, OUTRO, "home", "marimba")], story, ui, seed=76)
