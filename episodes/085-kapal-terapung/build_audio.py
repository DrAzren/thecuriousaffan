#!/usr/bin/env python3
"""Soundtrack for Episode 085, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): sea waves, a nail plopping into the tank, a deep
ship horn, water sloshing as the hull goes in, a balancing "ding" and a
squishy clay boat.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.81
DUR = OUTRO + 3.15


def waves(a, buf, t0, t1, g=0.04):
    n = a.noise(t1 - t0, 150, 1200) * g
    tt = a.T(t1 - t0)
    n = n * (0.6 + 0.4 * a.np.sin(tt * 1.3)) * a.np.clip(tt / 0.4, 0, 1) * a.np.clip((t1 - t0 - tt) / 0.4, 0, 1)
    a.place(buf, n, t0)


def story(a, buf):
    waves(a, buf, 0.0, 3.2)
    a.place(buf, a.splash(0.6) * 0.14, 3.6)
    a.place(buf, a.bubbles(0.8) * 0.08, 3.7)
    a.place(buf, a.thud(70) * 0.12, 4.5)
    waves(a, buf, 4.94, 11.7)
    a.place(buf, (a.tone(1.4, 110, 108, "sq") * 0.03 + a.tone(1.4, 165, 163) * 0.05), 5.5)  # ship horn
    a.place(buf, a.splash(1.2) * 0.12, 20.6)
    a.place(buf, a.chime((84, 88, 91)) * 0.16, 25.6)
    a.place(buf, a.splash(0.5) * 0.12, 30.5)
    a.place(buf, a.bubbles(0.8) * 0.08, 30.6)
    a.place(buf, a.boing() * 0.08, 32.8)
    a.place(buf, a.splash(0.5) * 0.08, 34.6)
    waves(a, buf, 36.4, 44.6, 0.035)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.26, 3.22, 4.94, 7.64, 11.78, 18.66, 24.0, 27.46, 28.76, 36.4, 40.02, 42.58),
                  pops=(0.4, 2.3, 3.26, 4.14, 5.42, 6.36, 7.7, 7.72, 8.0, 8.3, 12.76, 15.1, 17.32, 19.34, 20.4, 22.18, 24.34, 26.34,
                        27.96, 28.8, 30.14, 31.02, 32.08, 35.0, 37.42, 40.04, 42.68, 42.98, 43.28),
                  chimes=((6.36, (79, 84, 88)), (17.32, (84, 88, 91)), (27.96, (79, 84, 88)), (35.0, (79, 84, 88, 91)), (37.42, (84, 88, 91))),
                  wow=36.4, jom=(9.7, 11.78))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 11.78, "home", "marimba"), (11.78, 36.4, "bright", "musicbox", 0.85), (36.4, OUTRO, "home", "marimba")], story, ui, seed=85)
