#!/usr/bin/env python3
"""Soundtrack for Episode 085, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a dripping cave, soft wave pulses that bounce
back off the far wall, a quick slap-back off a near wall, and the high
clicks of a bat finding its way in the dark.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 43.01
DUR = OUTRO + 3.15


def story(a, buf):
    for i, t in enumerate((0.6, 1.9, 6.5, 8.8, 11.2, 14.0, 21.2, 34.6, 37.9, 41.3)):
        a.place(buf, a.drip(500 + 70 * (i % 4)) * 0.06, t)          # cave drips
    for i, t in enumerate((3.4, 5.1, 5.55, 6.0)):
        a.place(buf, a.tone(0.35, 520, 500) * (0.05 * (0.6 ** i)), t)  # call and fading echoes
    for t in (10.5, 11.5, 12.5, 13.5):
        a.place(buf, a.tone(0.25, 300, 340) * 0.03, t)                 # wave pulses
    a.place(buf, a.tone(0.4, 500, 480) * 0.05, 15.0)
    a.place(buf, a.tone(0.4, 500, 480) * 0.03, 18.8)                    # the echo
    for t in (22.5, 24.1, 25.7):                                        # near wall slap-back
        a.place(buf, a.tone(0.2, 500, 480) * 0.05, t)
        a.place(buf, a.tone(0.2, 500, 480) * 0.035, t + 0.12)
    for t0 in (29.6, 31.0, 32.4):                                       # bat clicks
        for k in range(3):
            a.place(buf, a.tick() * 0.06, t0 + k * 0.1)
            a.place(buf, a.tick() * 0.03, t0 + 1.2 + k * 0.1)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.16, 3.06, 4.5, 6.2, 8.16, 10.1, 14.66, 21.96, 27.64, 34.2, 38.14, 40.88),
                  pops=(0.4, 2.18, 3.4, 6.26, 6.28, 6.58, 6.88, 11.36, 12.68, 16.14, 18.32, 19.5, 20.86, 22.32, 24.0,
                        25.86, 27.7, 29.1, 31.0, 32.28, 35.8, 38.16, 40.95, 41.25, 41.55),
                  chimes=((5.1, (79, 84, 88)), (20.86, (84, 88, 91)), (32.28, (79, 84, 88, 91)), (35.8, (84, 88, 91))),
                  wow=34.2, jom=(8.16, 10.1))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.1, "bright", "marimba"), (10.1, 34.2, "bright", "musicbox", 0.85), (34.2, OUTRO, "home", "marimba")], story, ui, seed=85)
