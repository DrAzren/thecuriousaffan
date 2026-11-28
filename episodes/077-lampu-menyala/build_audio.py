#!/usr/bin/env python3
"""Soundtrack for Episode 077, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): switch clicks, a warm hum when the lamp lights,
a buzzing current along the power lines and the circuit, a bright ping as the
LED chip glows, and a soft click-off.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 46.05
DUR = OUTRO + 3.15


def story(a, buf):
    for at in (3.6, 17.9, 30.6, 42.0):
        a.place(buf, a.click() * 0.3, at)
    a.place(buf, a.tone(1.2, 110, 110) * 0.04, 4.4)  # lamp hum
    a.place(buf, a.tone(6.4, 120, 120, "sq") * 0.015, 10.4)  # current in the wires
    a.place(buf, a.tone(11.6, 120, 120, "sq") * 0.015, 18.7)
    a.place(buf, a.sparkle(1.0, 24, True, 4) * 0.22, 27.7)  # LED glows
    a.place(buf, a.tone(0.6, 600, 200) * 0.06, 33.3)  # bulb off


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.18, 3.0, 4.34, 6.1, 9.94, 17.2, 22.88, 28.6, 35.34, 36.2, 39.64, 41.5, 43.9),
                  pops=(0.4, 2.2, 3.5, 5.18, 6.16, 6.17, 6.47, 6.77, 11.2, 12.84, 16.34, 17.3, 19.48, 22.08, 22.92, 24.92, 27.72,
                        28.64, 30.5, 32.24, 34.38, 35.38, 37.64, 39.66, 39.9, 41.6, 44.0, 44.3, 44.6),
                  chimes=((5.18, (79, 84, 88, 91)), (16.34, (79, 84, 88)), (22.08, (84, 88, 91)), (27.72, (88, 91, 96)), (37.64, (84, 88, 91))),
                  wow=35.34, jom=(8.1, 9.94))
    a.place(buf, a.nope() * 0.18, 39.9)


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.94, "home", "marimba"), (9.94, 35.34, "bright", "musicbox", 0.85), (35.34, OUTRO, "home", "marimba")], story, ui, seed=77)
