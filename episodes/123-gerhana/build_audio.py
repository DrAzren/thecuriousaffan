#!/usr/bin/env python3
"""Soundtrack for Episode 123, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birdsong in the sunny park, a low swell as the sky
darkens, soft whooshes as the Moon goes round the Earth and the camera pulls
out to the Sun, a sparkle when the three line up, a deep tone and a shimmer
as the Moon covers the Sun and the corona appears, a whoosh as the Moon's
shadow falls on the Earth, a glittery sting for "400 kali lebih besar" and a
long rising tone for "400 kali lebih jauh".

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 45.7
DUR = OUTRO + 3.15


def story(a, buf):
    # sunny park, then the sky darkens
    a.birds(buf, 0.0, 4.6, every=1.7, gain=0.02)
    a.place(buf, a.tone(2.2, 240, 110) * 0.03, 4.3)
    a.place(buf, a.sparkle(1.2, 14, False, 123) * 0.035, 5.6)
    a.birds(buf, 8.6, 10.0, every=1.4, gain=0.012)
    # space: the Moon goes round the Earth, pull out to the Sun
    a.place(buf, a.whoosh(1.0, 300, 2500) * 0.035, 10.3)
    a.place(buf, a.whoosh(1.4, 200, 1800, rev=True) * 0.04, 12.4)
    a.place(buf, a.tone(1.2, 300, 520) * 0.02, 13.6)
    # the three line up
    a.place(buf, a.tone(0.8, 420, 840) * 0.025, 16.6)
    a.place(buf, a.sparkle(1.2, 18, True, 1231) * 0.05, 17.32)
    # the Moon covers the Sun: deep tone, then the corona shimmers
    a.place(buf, a.tone(1.6, 180, 120) * 0.035, 19.4)
    a.place(buf, a.sparkle(1.4, 20, True, 1232) * 0.05, 20.6)
    # the Moon's shadow falls on the Earth
    a.place(buf, a.whoosh(1.1, 150, 1200) * 0.045, 21.5)
    a.place(buf, a.tone(1.4, 160, 90) * 0.03, 22.2)
    # dark for a moment in the park
    a.place(buf, a.tone(1.8, 200, 140) * 0.025, 23.8)
    # 400 times bigger, 400 times farther
    a.place(buf, a.sparkle(1.0, 16, True, 1233) * 0.05, 27.7)
    a.place(buf, a.tone(1.8, 260, 900) * 0.03, 31.64)
    # back in the sunny park
    a.birds(buf, 34.0, OUTRO, every=1.9, gain=0.018)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.12, 3.14, 6.12, 8.04, 10.04, 14.70, 19.32, 21.42, 23.74, 25.82, 33.96, 38.98, 43.56),
                  pops=(0.40, 2.16, 3.23, 5.12, 6.20, 6.21, 6.51, 6.81, 10.13, 10.38, 11.28, 12.64, 13.64, 16.02, 17.32, 17.82, 18.58, 19.88, 21.51, 21.66, 22.40, 24.42, 25.86, 26.06, 27.06, 27.70, 30.20, 31.14, 31.64, 35.66, 39.02, 42.02, 43.65, 43.95, 44.25),
                  chimes=((5.12, (72, 76, 79)), (17.32, (84, 88, 91)), (20.7, (79, 84, 88, 91)), (27.7, (84, 88, 91)), (31.64, (79, 84, 88)), (35.66, (84, 88, 91))),
                  wow=34.0, jom=(8.04, 9.6))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.04, "bright", "marimba"), (10.04, 34.0, "deep", "musicbox", 0.85), (34.0, OUTRO, "home", "marimba")], story, ui, seed=123)
