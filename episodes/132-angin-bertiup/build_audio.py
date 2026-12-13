#!/usr/bin/env python3
"""Soundtrack for Episode 132, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a soft breeze and birds in the open field while
the wau flies, a twinkle for the sun, a warm hum as the ground heats up, a
rising tone as the warm air goes up, airy swooshes as the cool air slides in,
a stronger gust when the wind blows and the kite climbs, gentle waves and a
sea breeze at the beach, and a breezy field again for the tip.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 37.86
DUR = OUTRO + 3.15


def story(a, buf):
    # open field: soft breeze and birds
    a.place(buf, a.noise(9.2, 150, 900) * 0.016, 0.2)
    a.birds(buf, 0.4, 9.4, every=2.3, gain=0.022)
    # sun heats the ground, the ground heats the air
    a.place(buf, a.sparkle(1.2, 14, True, 1321) * 0.05, 9.74)
    a.place(buf, a.tone(2.2, 180, 260) * 0.02, 10.9)
    a.place(buf, a.noise(2.0, 300, 1500) * 0.01, 12.0)
    # warm air rises
    a.place(buf, a.tone(1.6, 380, 900) * 0.028, 15.9)
    # cool air slides in from both sides
    a.place(buf, a.noise(1.4, 400, 2500) * 0.02, 17.6)
    a.place(buf, a.noise(1.2, 500, 3000) * 0.022, 19.1)
    # the wind blows and the kite climbs
    a.place(buf, a.noise(2.2, 150, 1200) * 0.03, 21.45)
    a.place(buf, a.sparkle(1.2, 16, True, 1322) * 0.045, 22.82)
    # beach: waves and a sea breeze
    a.place(buf, a.noise(5.0, 80, 600) * 0.022, 23.7)
    for k in range(3):
        a.place(buf, a.splash(0.9) * 0.02, 24.0 + k * 1.6)
    a.place(buf, a.noise(1.8, 300, 2200) * 0.025, 26.5)
    a.place(buf, a.chirp(2800) * 0.03, 25.1)
    # tip: breezy field again
    a.place(buf, a.noise(2.4, 150, 900) * 0.014, 33.25)
    a.birds(buf, 33.3, 35.5, every=1.8, gain=0.018)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.22, 3.38, 5.90, 7.58, 9.60, 14.02, 17.52, 21.40, 23.62, 28.80, 33.18, 35.62),
                  pops=(0.40, 2.26, 3.47, 4.38, 5.98, 5.99, 6.29, 6.59, 9.74, 10.84, 11.92, 14.06, 17.56, 19.06, 19.70, 21.44, 23.66, 24.68, 26.52, 27.47, 28.07, 30.54, 33.22, 35.71, 36.01, 36.31),
                  chimes=((16.04, (84, 88, 91)), (22.82, (79, 84, 88, 91)), (26.52, (76, 79, 84)), (30.54, (84, 88, 91))),
                  wow=28.84, jom=(7.58, 9.60))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.60, "bright", "marimba"), (9.60, 28.80, "bright", "musicbox", 0.85), (28.80, OUTRO, "home", "marimba")], story, ui, seed=132)
