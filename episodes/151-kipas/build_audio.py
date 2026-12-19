#!/usr/bin/env python3
"""Soundtrack for Episode 151, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a lazy hot-day hum, the soft whirr of the standing
fan as it switches on, airy whooshes as the wind blows the warm air away, a
sparkle for the fresh air, a rising shimmer as the sweat evaporates, a
gentle tick on the thermometer, and the fan winding down at the tip.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 42.48
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(1.4, 200, 900) * 0.01, 2.9)
    a.place(buf, a.tone(0.6, 180, 420) * 0.02, 4.2)
    a.place(buf, a.noise(7.6, 90, 500) * 0.014, 4.3)
    a.place(buf, a.whoosh(1.4) * 0.04, 4.5)
    a.place(buf, a.sparkle(1.0, 10, True, 151) * 0.04, 6.4)
    a.place(buf, a.tone(1.4, 260, 330) * 0.018, 13.4)
    a.place(buf, a.sparkle(1.0, 8, False, 1511) * 0.03, 14.6)
    a.place(buf, a.noise(4.9, 90, 500) * 0.014, 17.3)
    a.place(buf, a.whoosh(1.6) * 0.05, 18.2)
    a.place(buf, a.sparkle(1.2, 12, True, 1512) * 0.045, 20.6)
    a.place(buf, a.noise(5.1, 300, 2500) * 0.01, 22.3)
    a.place(buf, a.sparkle(1.4, 14, True, 1513) * 0.045, 23.6)
    a.place(buf, a.tone(1.0, 500, 1100) * 0.02, 25.8)
    a.place(buf, a.noise(5.5, 90, 500) * 0.012, 27.5)
    a.place(buf, a.tick(1600) * 0.05, 29.72)
    a.place(buf, a.tick(1600) * 0.05, 29.95)
    a.place(buf, a.whoosh(1.2) * 0.04, 31.0)
    a.place(buf, a.noise(5.3, 90, 500) * 0.012, 33.0)
    a.place(buf, a.tone(1.4, 320, 70) * 0.025, 38.2)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.84, 7.45, 9.88, 11.91, 17.24, 22.25, 27.48, 30.96, 33.00, 37.39, 39.96),
                  pops=(0.40, 2.15, 2.93, 4.28, 6.14, 7.53, 7.54, 7.84, 8.14, 12.05, 14.56, 16.46, 17.38, 18.16, 20.56, 22.39, 23.22, 23.60, 25.76, 27.52, 28.48, 29.72, 31.00, 34.64, 37.43, 40.05, 40.35, 40.65),
                  chimes=((21.56, (79, 84, 88)), (26.08, (84, 88, 91)), (29.72, (79, 84, 88)), (34.64, (84, 88, 91))),
                  wow=33.00, jom=(9.88, 11.56))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 11.91, "bright", "marimba"), (11.91, 33.00, "bright", "musicbox", 0.85), (33.00, OUTRO, "home", "marimba")], story, ui, seed=151)
