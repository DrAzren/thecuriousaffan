#!/usr/bin/env python3
"""Soundtrack for Episode 125, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): soft surf on the beach and a far-off whoosh as the
whale blows, deep bubbly water and a low whale call under the sea, a long slow
breath as the lungs fill, a sparkle on the blowhole, a splash as the whale
surfaces and a big misty whoosh-and-spray as it breathes out, a rising tone as
the 9-metre measure goes up, and a plastic crinkle for the tip.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.18
DUR = OUTRO + 3.15


def spout(a, buf, at, dur=1.8, gain=0.05):
    a.place(buf, a.noise(dur, 500, 7000, decay=1.2) * gain, at)
    a.place(buf, a.whoosh(dur * 0.6, 200, 3000) * gain * 0.8, at)


def story(a, buf):
    # beach surf
    for at in (0.2, 4.5, 30.0, 34.0):
        a.place(buf, a.noise(3.6, 150, 1500) * 0.012, at)
    spout(a, buf, 3.5, 1.6, 0.03)
    # under the sea
    a.place(buf, a.bubbles(4.0, 5) * 0.035, 9.7)
    a.place(buf, a.tone(1.8, 180, 120) * 0.03, 10.3)
    a.place(buf, a.tone(1.4, 140, 210) * 0.025, 11.4)
    a.place(buf, a.noise(1.4, 200, 1200) * 0.02, 12.5)
    a.place(buf, a.noise(0.9, 300, 1800) * 0.02, 14.1)
    # blowhole
    a.place(buf, a.sparkle(1.0, 10, True, 125) * 0.04, 18.28)
    # surface and blow
    a.place(buf, a.splash(0.9) * 0.04, 19.95)
    spout(a, buf, 20.9, 2.4, 0.06)
    a.place(buf, a.noise(1.6, 2000, 9000) * 0.02, 22.8)
    spout(a, buf, 26.1, 2.6, 0.05)
    a.place(buf, a.tone(0.9, 400, 900) * 0.03, 28.4)
    # tip: plastic bottle
    for k in range(5):
        a.place(buf, a.click() * 0.03, 34.3 + k * 0.07)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 3.06, 5.50, 7.74, 9.56, 14.04, 15.18, 19.52, 25.06, 29.68, 34.18, 37.04),
                  pops=(0.40, 2.10, 3.20, 4.18, 5.58, 5.59, 5.89, 6.19, 9.70, 11.06, 12.44, 13.20, 14.08, 15.32, 16.58, 18.18, 19.74,
                        20.84, 22.82, 23.44, 25.10, 26.12, 28.40, 28.90, 31.34, 34.22, 37.13, 37.43, 37.73),
                  chimes=((13.30, (79, 84, 88)), (18.28, (84, 88, 91)), (23.44, (79, 84, 88)), (28.90, (79, 84, 88, 91)), (31.34, (84, 88, 91))),
                  wow=29.68, jom=(7.74, 9.22))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.56, "bright", "marimba"), (9.56, 29.68, "bright", "musicbox", 0.85), (29.68, OUTRO, "home", "marimba")], story, ui, seed=125)
