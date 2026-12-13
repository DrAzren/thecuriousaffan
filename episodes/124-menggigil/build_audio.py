#!/usr/bin/env python3
"""Soundtrack for Episode 124, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): water drips and chattering teeth after the bath, a
cold wind while the snow falls, little electric zaps as the brain's message
races down the nerves, quick squeeze-and-release blips as the muscle shivers
faster and faster, a warm rising tone and sparkle as the heat comes, a springy
pop as the tiny hairs stand up, and soft bubbles for the trapped warm air.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.32
DUR = OUTRO + 3.15


def story(a, buf):
    # after the bath: drips and chattering teeth
    for at in (1.2, 2.9, 4.0, 5.3, 6.6, 7.9):
        a.place(buf, a.drip(1100) * 0.03, at)
    for k in range(34):
        a.place(buf, a.tick(2200 + 300 * (k % 3)) * 0.018, 3.2 + k * 0.08)
    a.place(buf, a.noise(2.6, 300, 2500) * 0.012, 3.2)
    # cold body, snow and wind; the brain's message zaps down to the muscles
    a.place(buf, a.noise(3.2, 400, 3000) * 0.015, 10.2)
    a.place(buf, a.sparkle(0.9, 10, True, 124) * 0.04, 11.78)
    for k in range(6):
        a.place(buf, a.tone(0.12, 2400, 600, "sq") * 0.012, 12.46 + k * 0.17)
    a.place(buf, a.thud(90) * 0.05, 13.3)
    # squeeze, relax, then very fast
    a.place(buf, a.tone(0.35, 300, 520) * 0.035, 14.42)
    a.place(buf, a.tone(0.35, 520, 300) * 0.035, 15.28)
    for k in range(int((18.1 - 15.7) * 4.5)):
        a.place(buf, a.tone(0.09, 420 if k % 2 else 560) * 0.03, 15.7 + k / 4.5)
    # warm heat coming up
    a.place(buf, a.noise(3.6, 60, 400) * 0.02, 18.4)
    a.place(buf, a.tone(1.6, 300, 700) * 0.03, 19.9)
    a.place(buf, a.sparkle(1.4, 14, True, 1240) * 0.045, 20.12)
    a.place(buf, a.sparkle(1.0, 10, True, 1241) * 0.04, 21.12)
    # goosebumps: hairs pop up, warm air held in
    a.place(buf, a.sparkle(1.0, 10, False, 1242) * 0.035, 22.9)
    a.place(buf, a.boing(0.45) * 0.04, 24.9)
    a.place(buf, a.bubbles(1.4, 5) * 0.035, 26.74)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.04, 6.08, 8.32, 10.16, 14.04, 18.32, 22.84, 28.46, 33.46, 36.16),
                  pops=(0.40, 2.12, 3.18, 4.80, 6.16, 6.17, 6.47, 6.77, 10.30, 11.68, 12.46, 13.20, 14.09, 14.32, 15.23, 15.98, 17.18,
                        18.46, 20.12, 20.32, 21.12, 22.88, 23.12, 23.82, 24.90, 26.74, 27.28, 30.40, 33.50, 36.25, 36.55, 36.85),
                  chimes=((13.30, (79, 84, 88)), (20.12, (84, 88, 91)), (24.90, (79, 84, 88, 91)), (30.40, (84, 88, 91))),
                  wow=28.46, jom=(8.32, 9.88))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.16, "bright", "marimba"), (10.16, 28.46, "bright", "musicbox", 0.85), (28.46, OUTRO, "home", "marimba")], story, ui, seed=124)
