#!/usr/bin/env python3
"""Soundtrack for Episode 144, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): crickets-quiet night air, a soft whoosh and
twinkle for the shooting star, a buzzer-like low tone for "bukan bintang",
a deep rumble as the space rock rushes into Earth's air, a rising hiss as it
heats up, a crackle and shimmer as it burns and glows, a fading twinkle as it
vanishes, and a tiny sparkle for the grain of sand on Affan's fingertip.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 40.8
DUR = OUTRO + 3.15


def story(a, buf):
    # hook: night air, the shooting star streaks across
    a.place(buf, a.noise(2.6, 200, 900) * 0.010, 2.95)
    a.place(buf, a.whoosh(1.2, 1800, 500) * 0.05, 3.2)
    a.place(buf, a.sparkle(0.9, 10, False, 1441) * 0.05, 3.5)
    # s1: a star? no -- a small rock from space
    a.place(buf, a.sparkle(1.0, 10, True, 1442) * 0.05, 9.2)
    a.place(buf, a.tone(0.35, 180, 160) * 0.05, 10.62)
    a.place(buf, a.pop(900, 400, 0.12) * 0.10, 12.32)
    # s2: rushing into Earth's air, very fast, rubbing and heating
    a.place(buf, a.whoosh(1.4, 300, 2200) * 0.06, 14.9)
    a.place(buf, a.noise(3.0, 80, 400) * 0.03, 16.2)
    a.place(buf, a.whoosh(1.0, 600, 3000) * 0.05, 16.5)
    a.place(buf, a.noise(2.6, 1500, 6000) * 0.012, 18.2)
    a.place(buf, a.tone(1.2, 250, 700) * 0.03, 19.9)
    # s3: burns and glows, then vanishes
    a.place(buf, a.noise(1.8, 800, 5000) * 0.02, 21.5)
    a.place(buf, a.sparkle(1.2, 14, True, 1443) * 0.06, 22.35)
    a.place(buf, a.sparkle(1.0, 10, False, 1444) * 0.05, 23.9)
    a.place(buf, a.whoosh(1.2, 1800, 500) * 0.04, 24.7)
    # tahu: a grain of sand on a fingertip
    a.place(buf, a.sparkle(0.8, 8, True, 1445) * 0.05, 27.6)
    a.place(buf, a.pop(1500, 900, 0.08) * 0.10, 29.6)
    # tip: one more shooting star over the family
    a.place(buf, a.whoosh(1.0, 1800, 500) * 0.03, 36.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.92, 5.75, 9.08, 11.76, 14.20, 17.84, 20.99, 24.60, 26.28, 30.84, 35.95, 38.28),
                  pops=(0.40, 2.15, 3.20, 4.56, 5.85, 9.20, 10.00, 10.60, 11.90, 12.42, 14.96, 15.52, 16.56, 18.28,
                        20.00, 21.60, 22.40, 23.92, 24.64, 26.32, 27.20, 28.88, 29.60, 32.48, 35.99, 36.88),
                  chimes=((12.32, (79, 84, 88)), (22.40, (84, 88, 91)), (24.64, (79, 84, 88)), (29.60, (79, 84, 88, 91))),
                  wow=30.88, jom=(7.32, 8.92))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.08, "bright", "marimba"), (9.08, 30.84, "bright", "musicbox", 0.85), (30.84, OUTRO, "home", "marimba")], story, ui, seed=144)
