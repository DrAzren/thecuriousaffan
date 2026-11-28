#!/usr/bin/env python3
"""Soundtrack for Episode 087, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a wobbly tummy "krruuuk" growl (a low square wave
with a tremolo), gentle squishy squeezes, sloshing bubbles, a quiet growl
after eating and a yummy plate chime.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 42.65
DUR = OUTRO + 3.15


def growl(a, dur, f0, f1, g):
    x = a.tone(dur, f0, f1, "sq") * 0.6 + a.tone(dur, f0 * 1.5, f1 * 1.5) * 0.4
    tt = a.T(dur)
    x = x * (0.55 + 0.45 * a.np.sin(tt * 2 * a.np.pi * 22)) * a.np.clip(tt / 0.08, 0, 1) * a.np.clip((dur - tt) / 0.2, 0, 1)
    return a.onepole(x, 900) * g


def story(a, buf):
    a.place(buf, growl(a, 0.9, 120, 70, 0.16), 4.95)
    for t in (11.9, 13.3, 14.6, 17.4, 18.3):
        a.place(buf, a.tone(0.35, 180, 120) * 0.04, t)
    a.place(buf, a.bubbles(2.5) * 0.08, 19.3)
    a.place(buf, growl(a, 1.0, 130, 65, 0.2), 22.9)
    a.place(buf, growl(a, 0.8, 120, 70, 0.14), 25.1)
    a.place(buf, a.bubbles(1.5) * 0.06, 25.5)
    a.place(buf, growl(a, 0.8, 110, 80, 0.05), 33.2)
    a.place(buf, a.chime((84, 88, 91)) * 0.14, 38.9)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 5.76, 8.28, 10.24, 16.06, 24.02, 28.94, 35.24, 38.82, 40.4),
                  pops=(0.4, 2.22, 4.96, 5.8, 5.82, 6.1, 6.4, 10.26, 10.8, 11.94, 14.28, 16.32, 18.2, 19.2, 19.82, 22.92, 24.8, 25.06,
                        26.7, 28.98, 30.2, 33.2, 37.28, 38.86, 40.5, 40.8, 41.1),
                  chimes=((14.28, (79, 84, 88)), (30.2, (84, 88, 91)), (37.28, (84, 88, 91))),
                  wow=35.24, jom=(8.28, 10.24))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.24, "home", "marimba"), (10.24, 35.24, "inner", "musicbox", 0.85), (35.24, OUTRO, "home", "marimba")], story, ui, seed=87)
