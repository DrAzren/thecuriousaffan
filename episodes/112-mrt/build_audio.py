#!/usr/bin/env python3
"""Soundtrack for Episode 112, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a station hum with a soft chime, the MRT whooshing in and gliding to a stop with a gentle electric whine, a fizzing buzz of electricity running along the power rail, a rising motor whirr as the wheels turn, a friendly two-tone door chime and doors sliding open, and a falling whine with a sparkle as braking makes electricity again.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.97
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(10.0, 200, 800) * 0.01, 0.0)
    a.place(buf, a.tone(0.4, 660, 660) * 0.03, 0.6)
    a.place(buf, a.tone(0.4, 520, 520) * 0.03, 1.0)
    a.place(buf, a.whoosh(2.4) * 0.06, 2.8)
    a.place(buf, a.tone(2.0, 900, 300) * 0.015, 4.0)
    a.place(buf, a.noise(4.0, 3000, 7000) * 0.008, 12.0)
    a.place(buf, a.tone(4.0, 200, 700) * 0.02, 16.0)
    a.place(buf, a.tone(0.35, 880, 880) * 0.03, 23.4)
    a.place(buf, a.tone(0.45, 700, 700) * 0.03, 23.8)
    a.place(buf, a.whoosh(0.8) * 0.03, 23.9)
    a.place(buf, a.tone(2.5, 700, 200) * 0.02, 27.2)
    a.place(buf, a.sparkle(1.4, 14, True, 112) * 0.05, 28.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.10, 3.12, 6.22, 8.28, 10.20, 15.02, 20.94, 25.32, 31.50, 35.46, 37.82),
                  pops=(0.40, 2.14, 6.30, 6.32, 6.62, 6.92, 10.74, 15.36, 21.28, 25.36, 32.84, 35.50, 37.91, 38.21, 38.51),
                  chimes=((13.82, (79, 84, 88)), (19.48, (84, 88, 91)), (29.68, (79, 84, 88, 91)), (32.84, (84, 88, 91))),
                  wow=31.50, jom=(8.28, 10.20))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.20, "bright", "marimba"), (10.20, 31.50, "bright", "musicbox", 0.85), (31.50, OUTRO, "home", "marimba")], story, ui, seed=112)
