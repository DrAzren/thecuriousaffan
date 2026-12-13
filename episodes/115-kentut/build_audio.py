#!/usr/bin/env python3
"""Soundtrack for Episode 115, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a comic little 'prrt' and a soft poof as the
cloud billows out, gulps, drips and air bubbles as food, drink and air go
down to the tummy, a soft squelchy gut ambience with munching good germs,
bubbling gas, a whoosh as the gas is pushed along the gut and a gentler
'prrt' at the bottom, then fifteen tiny pops as the puff clouds are counted.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.82
DUR = OUTRO + 3.15


def prrt(a, dur=0.55, f0=135, f1=85, gain=0.05):
    return (a.tone(dur, f0, f1, "sq") * 0.7 + a.noise(dur, 70, 700) * 0.3) * gain


def story(a, buf):
    # hook: the prrt and the cloud
    a.place(buf, prrt(a), 3.38)
    a.place(buf, a.noise(0.9, 300, 2400, decay=4) * 0.02, 3.5)
    # s1: gulps, drips and air bubbles
    for i in range(7):
        a.place(buf, a.tone(0.12, 420, 160) * 0.03, 9.96 + 0.25 * i + 0.45)
    for i in range(6):
        a.place(buf, a.drip(900 + 60 * i) * 0.025, 10.5 + 0.25 * i + 0.45)
    a.place(buf, a.bubbles(1.8, 6) * 0.04, 11.7)
    # s2: inside the gut
    a.place(buf, a.noise(5.8, 50, 260) * 0.012, 13.6)
    for i in range(14):
        a.place(buf, a.tick(700 + (i % 3) * 120) * 0.02, 15.95 + 0.2 * i, pan=-0.4 + 0.06 * i)
    a.place(buf, a.bubbles(1.6, 7) * 0.05, 17.9)
    # s3: gas grows, gets pushed along and puffs out
    a.place(buf, a.bubbles(1.4, 6) * 0.045, 19.45)
    a.place(buf, a.whoosh(1.6, 200, 1800) * 0.05, 21.3)
    a.place(buf, prrt(a, 0.45, 150, 95, 0.035), 22.5)
    a.place(buf, a.noise(0.8, 300, 2400, decay=4) * 0.018, 22.6)
    a.place(buf, a.boing(0.45) * 0.03, 23.48)
    # tahu: fifteen tiny pops as the puffs are counted
    for i in range(15):
        a.place(buf, a.pop(700 + 25 * i, 300, 0.1) * 0.05, 25.86 + (i + 0.6) / 15 * (28.82 - 25.86), pan=-0.5 + i / 14)
    a.place(buf, a.sparkle(1.2, 14, True, 1151) * 0.05, 28.7)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.08, 3.04, 5.86, 7.36, 9.36, 13.56, 16.76, 19.38, 24.64, 29.54, 33.98, 36.68),
                  pops=(0.40, 2.12, 3.48, 4.62, 5.94, 5.95, 6.25, 6.55, 9.76, 11.80, 11.84, 12.48, 13.64, 14.84, 15.90, 16.86, 17.82,
                        19.47, 21.34, 22.48, 24.68, 25.82, 31.08, 34.02, 36.77, 37.07, 37.37),
                  chimes=((18.52, (79, 84, 88)), (23.44, (84, 88, 91)), (28.68, (79, 84, 88, 91)), (31.08, (84, 88, 91))),
                  wow=29.54, jom=(7.36, 8.96))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.36, "bright", "marimba"), (9.36, 29.54, "bright", "musicbox", 0.85), (29.54, OUTRO, "home", "marimba")], story, ui, seed=115)
