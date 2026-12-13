#!/usr/bin/env python3
"""Soundtrack for Episode 131, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): gentle lapping water and bird chirps at the
lagoon, little taps and a crack as the egg hatches and a chirp from the grey
chick, bubbly blips while the flamingo filters food from the water, a
twinkle when the pigment dots light up, a rising tone as they travel up the
neck and a sparkle as the feathers turn pink, a sleepy yawn for the flamingo
asleep on one leg, and crunchy bites from Affan's healthy plate.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 36.88
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.noise(5.5, 200, 1200) * 0.012, 0.2)
    a.birds(buf, 0.3, 9.5, every=2.2, gain=0.025)
    for k in range(3):
        a.place(buf, a.tick(1500 + 200 * k) * 0.05, 9.95 + k * 0.14)
    a.place(buf, a.click() * 0.07, 10.45)
    a.place(buf, a.pop() * 0.05, 10.75)
    a.place(buf, a.chirp(3000) * 0.05, 11.4)
    a.place(buf, a.chirp(3300) * 0.04, 11.9)
    a.place(buf, a.bubbles(4.8, 7) * 0.05, 12.6)
    a.place(buf, a.sparkle(1.2, 14, True, 1311) * 0.05, 15.74)
    a.place(buf, a.tone(1.8, 400, 900) * 0.025, 18.3)
    a.place(buf, a.sparkle(1.4, 18, True, 1312) * 0.05, 20.98)
    a.place(buf, a.noise(5.0, 200, 1200) * 0.01, 22.7)
    a.birds(buf, 22.7, 28.0, every=2.4, gain=0.02)
    a.place(buf, a.yawn() * 0.05, 26.4)
    for k in range(3):
        a.place(buf, a.click() * 0.05, 33.4 + k * 0.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.06, 5.46, 7.72, 9.60, 12.54, 15.70, 17.54, 22.58, 28.06, 32.86, 34.74),
                  pops=(0.40, 2.18, 3.15, 4.18, 5.54, 5.55, 5.85, 6.15, 9.69, 10.48, 11.36, 12.63, 13.48, 14.50, 15.74, 18.22, 20.98, 22.62, 24.54, 26.28, 29.82, 32.90, 34.83, 35.13, 35.43),
                  chimes=((11.36, (79, 84, 88)), (15.74, (84, 88, 91)), (20.98, (79, 84, 88, 91)), (26.28, (76, 79, 84)), (29.82, (84, 88, 91))),
                  wow=28.16, jom=(7.72, 9.60))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.60, "bright", "marimba"), (9.60, 28.06, "bright", "musicbox", 0.85), (28.06, OUTRO, "home", "marimba")], story, ui, seed=131)
