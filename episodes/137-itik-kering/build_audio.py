#!/usr/bin/env python3
"""Soundtrack for Episode 137, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): soft paddling splashes and a little quack as the
duck walks out of the pond, drips falling off its back, a warm glow tone for
the oil gland, sparkles as the oil is spread over the feathers, plinks as the
water drops land and bead up, a rolling swish as they roll off, and a soft
warm sparkle for the fluffy down feathers.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 37.6
DUR = OUTRO + 3.15


def quack(a):
    np = a.np
    t = a.T(0.22)
    f = 520 - 160 * t / 0.22
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / a.SR)) * 0.5 + np.sin(2 * np.pi * np.cumsum(f * 2) / a.SR) * 0.5
    x = a.fftfilt(x, 300, 2500) + a.noise(0.22, 600, 3000) * 0.2
    return a.norm(x * np.sin(np.pi * t / 0.22))


def story(a, buf):
    for k in range(4):
        a.place(buf, a.splash(0.5) * 0.025, 3.1 + k * 0.45, pan=-0.3)
    a.place(buf, quack(a) * 0.08, 4.4)
    for k in range(5):
        a.place(buf, a.drip(900 + 120 * k) * 0.03, 5.0 + k * 0.28)
    a.place(buf, quack(a) * 0.07, 9.0)
    a.place(buf, a.tone(1.2, 520, 660) * 0.025, 10.9)
    a.place(buf, a.sparkle(0.8, 8, True, 1370) * 0.04, 11.0)
    a.place(buf, a.sparkle(2.4, 18, True, 1371) * 0.045, 15.3)
    for k, dt in enumerate((0.0, 0.35, 0.7, 1.05, 1.4, 1.75)):
        a.place(buf, a.drip(700 + 90 * k) * 0.045, 18.78 + dt + 0.45)
    a.place(buf, a.whoosh(1.2) * 0.035, 21.4)
    for k in range(3):
        a.place(buf, a.drip(1200 - 150 * k) * 0.03, 21.9 + k * 0.25)
    a.place(buf, a.sparkle(1.6, 12, True, 1372) * 0.04, 26.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.19, 3.00, 6.49, 8.28, 10.39, 13.88, 17.96, 22.59, 28.36, 32.83, 35.05),
                  pops=(0.40, 2.23, 3.14, 4.68, 6.57, 6.58, 6.88, 7.18, 10.53, 10.92, 11.74, 12.88, 14.02, 14.48, 15.28, 16.48,
                        18.10, 19.04, 19.68, 19.88, 21.48, 21.88, 22.63, 24.34, 26.00, 26.64, 29.92, 32.87, 35.14, 35.44, 35.74),
                  chimes=((10.92, (79, 84, 88)), (16.48, (84, 88, 91)), (21.88, (79, 84, 88, 91)), (29.92, (84, 88, 91))),
                  wow=28.36, jom=(8.28, 9.92))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.39, "bright", "marimba"), (10.39, 28.36, "bright", "musicbox", 0.85), (28.36, OUTRO, "home", "marimba")], story, ui, seed=137)
