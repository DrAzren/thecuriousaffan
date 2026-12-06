#!/usr/bin/env python3
"""Soundtrack for Episode 113, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a deep rumbling roar and a big whoosh as the rocket lifts off, a fizzing burn and a rushing roar of hot gas shooting down, a rising whoosh as the rocket is pushed up, a wobbly raspberry of air as the balloon zooms away, quick whooshes as the rocket races round the Earth, a soft clunk and pop as the empty stage drops away and a bright sparkle as the rocket gets lighter.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 44.13
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(3.2, 40, 300) * 0.05, 3.1)
    a.place(buf, a.whoosh(2.2) * 0.06, 3.7)
    a.place(buf, a.noise(4.0, 300, 1500) * 0.012, 10.9)
    a.place(buf, a.noise(2.4, 60, 600) * 0.03, 14.3)
    a.place(buf, a.tone(1.6, 200, 600) * 0.02, 19.5)
    a.place(buf, a.tone(1.2, 180, 420) * 0.025, 20.3)
    a.place(buf, a.whoosh(0.9) * 0.04, 23.8)
    a.place(buf, a.whoosh(0.9) * 0.04, 25.9)
    a.place(buf, a.sparkle(1.0, 10, True, 1131) * 0.04, 27.7)
    a.place(buf, a.click() * 0.06, 30.6)
    a.place(buf, a.pop() * 0.05, 30.7)
    a.place(buf, a.whoosh(1.2) * 0.04, 31.2)
    a.place(buf, a.sparkle(1.4, 14, True, 113) * 0.05, 34.2)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.06, 5.96, 8.50, 10.44, 16.48, 22.24, 29.04, 35.20, 39.04, 41.96),
                  pops=(0.40, 2.12, 6.04, 6.06, 6.36, 6.66, 10.98, 16.82, 22.58, 29.08, 36.48, 39.08, 42.05, 42.35, 42.65),
                  chimes=((15.36, (79, 84, 88)), (20.86, (84, 88, 91)), (33.40, (79, 84, 88, 91)), (36.48, (84, 88, 91))),
                  wow=35.20, jom=(8.50, 10.44))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.44, "bright", "marimba"), (10.44, 35.20, "bright", "musicbox", 0.85), (35.20, OUTRO, "home", "marimba")], story, ui, seed=113)
