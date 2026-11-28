#!/usr/bin/env python3
"""Soundtrack for Episode 091, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): running tap water, giggly germ wobbles, water drops
sliding off oil, a soap "bloop", tiny pokes, a big germ POP, a rinsing swoosh,
foamy scrubbing and a little birthday-song music-box melody.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.53
DUR = OUTRO + 3.15
# an original 8-note scrubbing tune (not the birthday song itself)
TUNE = (72, 74, 76, 72, 77, 76, 74, 72)


def story(a, buf):
    a.place(buf, a.noise(1.8, 800, 5000) * 0.03, 0.2)
    for i, t in enumerate((10.0, 10.5, 11.1)):
        a.place(buf, a.boing() * 0.04, t)
    for i in range(6):
        a.place(buf, a.drip(900 + 60 * i) * 0.08, 13.7 + i * 0.35)
    a.place(buf, a.pop() * 0.15, 16.0)
    for i in range(6):
        a.place(buf, a.click() * 0.08, 23.9 + i * 0.18)
    a.place(buf, a.thud(90) * 0.2, 25.05)
    a.place(buf, a.pop() * 0.25, 25.1)
    a.place(buf, a.splash(1.6) * 0.1, 26.5)
    a.place(buf, a.noise(5.0, 1500, 6000) * 0.025, 29.8)
    for i, n in enumerate(TUNE * 2):
        a.place(buf, a.musicbox(a.midi(n), 0.5) * 0.06, 33.7 + i * 0.19)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.1, 3.08, 5.78, 9.84, 15.82, 22.48, 28.28, 36.92, 40.26, 42.34),
                  pops=(0.4, 2.14, 3.12, 4.3, 4.82, 5.84, 5.86, 6.16, 6.46, 9.86, 11.2, 13.64, 16.54, 19.46, 21.36, 23.84, 26.42,
                        28.3, 29.62, 33.62, 38.64, 40.3, 42.44, 42.74, 43.04),
                  chimes=((4.3, (79, 84, 88)), (21.36, (84, 88, 91)), (36.0, (79, 84, 88, 91)), (38.64, (84, 88, 91))),
                  wow=36.92, jom=(7.88, 9.84))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.84, "home", "marimba"), (9.84, 36.92, "bright", "musicbox", 0.85), (36.92, OUTRO, "home", "marimba")], story, ui, seed=91)
