#!/usr/bin/env python3
"""Soundtrack for Episode 121, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a fizzy tingle as Affan gets up on pins and
needles, a soft thud as one leg presses on the other, a squashed falling tone
for the pinched nerve, little blips as the messages leave the foot and a
"nope" when they get stuck, a low fading tone for the numb leg, a whoosh as
the leg lifts, a rising sparkle as the nerve wakes up and a rush of blips as
all the messages race through at once, tiny ant footsteps and fizz, and soft
twinkles as the nerve network lights up.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 43.32
DUR = OUTRO + 3.15


def story(a, buf):
    # hook: pins and needles as he gets up
    a.place(buf, a.noise(1.7, 3000, 9000) * 0.012, 5.2)
    a.place(buf, a.sparkle(1.4, 20, True, 121) * 0.04, 5.3)
    # s1: the other leg presses down, the nerve is squashed
    a.place(buf, a.thud(70) * 0.06, 12.4)
    a.place(buf, a.tone(0.7, 520, 180) * 0.025, 14.2)
    # s2: messages leave the foot and get stuck
    for i in range(9):
        a.place(buf, a.tick(1500 + 90 * i) * 0.03, 15.26 + i * 0.32, pan=0.4)
    a.place(buf, a.nope() * 0.05, 17.0)
    a.place(buf, a.tone(1.0, 300, 160) * 0.025, 19.0)
    # s3: the leg lifts, the nerve wakes up, a rush of messages
    a.place(buf, a.whoosh(0.8) * 0.05, 20.4)
    a.place(buf, a.sparkle(1.2, 16, True, 1211) * 0.05, 21.8)
    for i in range(26):
        a.place(buf, a.tick(1800 + 60 * (i % 7)) * 0.025, 22.9 + i * 0.09, pan=-0.4 + 0.03 * i)
    a.place(buf, a.sparkle(1.4, 24, True, 1212) * 0.045, 23.4)
    # ants tickling the foot
    a.place(buf, a.noise(1.6, 3500, 9000) * 0.01, 25.4)
    for i in range(14):
        a.place(buf, a.tick(2600 + 120 * (i % 4)) * 0.018, 25.45 + i * 0.12, pan=0.3 * ((-1) ** i))
    # tahu: the nerve network lights up and carries messages
    a.place(buf, a.sparkle(1.6, 18, True, 1213) * 0.045, 28.2)
    for i in range(12):
        a.place(buf, a.tick(1600 + 100 * (i % 5)) * 0.02, 30.5 + i * 0.2, pan=-0.3 + 0.05 * i)
    # tip: a soft little swish as he wiggles his foot
    a.place(buf, a.whoosh(0.6) * 0.025, 38.4)
    a.place(buf, a.whoosh(0.6) * 0.025, 39.8)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.20, 6.96, 9.02, 10.90, 15.42, 20.04, 25.36, 27.24, 33.46, 37.82, 41.12),
                  pops=(0.40, 2.18, 3.34, 5.36, 7.04, 7.05, 7.35, 7.65, 11.04, 13.38, 14.13, 15.51, 16.62, 17.00, 19.12, 20.46, 21.82, 23.32, 25.78, 27.28, 29.04, 31.86, 32.46, 34.88, 37.86, 41.21, 41.51, 41.81),
                  chimes=((14.18, (79, 84, 88)), (23.32, (84, 88, 91)), (29.24, (79, 84, 88, 91)), (34.88, (84, 88, 91))),
                  wow=33.46, jom=(9.02, 10.62))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.90, "bright", "marimba"), (10.90, 33.46, "inner", "musicbox", 0.85), (33.46, OUTRO, "home", "marimba")], story, ui, seed=121)
