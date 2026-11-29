#!/usr/bin/env python3
"""Soundtrack for Episode 092, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a soft lullaby nursery, a gentle heartbeat in
the womb with bubbly food and oxygen dots flowing down the cord, a baby's
first breaths, a tiny snip, and a purring cat beside a panting dog.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.15
DUR = OUTRO + 3.15


def story(a, buf):
    for i in range(14):                                            # heartbeat in the womb
        a.place(buf, a.thud(55) * 0.08, 9.0 + i * 0.75)
        a.place(buf, a.thud(50) * 0.05, 9.22 + i * 0.75)
    a.place(buf, a.bubbles(8.0, 5) * 0.03, 11.0)                   # food and oxygen flowing
    for i in range(3):                                            # first breaths
        a.place(buf, a.noise(0.5, 300, 1800) * 0.02, 21.4 + i * 0.7)
    a.place(buf, a.click() * 0.08, 24.6)                           # snip
    a.place(buf, a.click() * 0.06, 24.75)
    for i, t in enumerate((25.6, 25.9, 26.2)):
        a.place(buf, a.pluck_bell(a.midi(84 + i * 3), 0.4) * 0.04, t)
    a.place(buf, a.noise(3.0, 60, 220) * 0.03, 29.8)               # purr


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.1, 3.0, 5.46, 7.1, 8.94, 14.16, 19.62, 23.74, 28.58, 34.94, 40.18, 41.94),
                  pops=(0.4, 2.12, 3.5, 5.52, 5.54, 5.84, 6.14, 8.98, 11.2, 12.0, 13.14, 14.4, 15.76, 16.62, 17.62,
                        19.66, 21.28, 22.4, 23.78, 25.44, 27.8, 28.62, 29.8, 30.28, 32.06, 37.08, 40.2, 42.0, 42.3, 42.6),
                  chimes=((17.62, (79, 84, 88)), (27.8, (84, 88, 91)), (32.06, (79, 84, 88, 91)), (37.08, (84, 88, 91))),
                  wow=34.94, jom=(7.1, 8.94))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 8.94, "bright", "marimba"), (8.94, 34.94, "home", "musicbox", 0.8), (34.94, OUTRO, "home", "marimba")], story, ui, seed=92)
