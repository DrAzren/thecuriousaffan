#!/usr/bin/env python3
"""Soundtrack for Episode 079, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): tablet game blips, a soft lullaby for sleep,
memory boxes popping onto the shelf, growth sparkles, a grumpy rumble for
the tired morning, and a drawer click for putting the tablet away.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.65
DUR = OUTRO + 3.15


def story(a, buf):
    for k in range(10):  # tablet game blips
        a.place(buf, a.tick(float(a.rs.uniform(900, 1600))) * 0.06, 0.3 + k * 0.5)
    for k, n in enumerate([79, 76, 72, 76, 79, 81, 79, 76, 72, 76]):  # lullaby while asleep
        a.place(buf, a.musicbox(a.midi(n + 5)) * 0.06, 9.1 + k * 0.45)
    for i in range(6):
        a.place(buf, a.pop() * 0.1, 11.2 + i * 0.45 + 0.6)
    a.place(buf, a.sparkle(2.0, 30, True, 5) * 0.2, 15.6)
    a.place(buf, a.rumble(2.0) * 0.1, 26.2)
    a.place(buf, a.click() * 0.25, 35.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 5.58, 9.04, 10.48, 14.98, 18.8, 25.02, 29.76, 34.16, 36.48),
                  pops=(0.4, 2.16, 3.46, 4.3, 5.62, 5.63, 5.93, 6.23, 10.52, 12.56, 13.64, 15.64, 16.48, 18.84, 19.0, 19.82, 23.46,
                        25.06, 25.9, 26.2, 27.86, 28.48, 29.8, 32.5, 34.18, 36.56, 36.86, 37.16),
                  chimes=((4.3, (76, 79, 84)), (13.64, (79, 84, 88, 91)), (17.0, (84, 88, 91)), (19.82, (79, 84, 88)), (32.5, (84, 88, 91))),
                  wow=29.76, jom=(7.35, 9.04))
    a.place(buf, a.nope() * 0.16, 27.86)


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.04, "home", "musicbox", 0.8), (9.04, 25.02, "deep", "musicbox", 0.75), (25.02, OUTRO, "home", "marimba")], story, ui, seed=79)
