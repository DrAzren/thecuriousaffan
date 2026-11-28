#!/usr/bin/env python3
"""Soundtrack for Episode 086, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a night riverside with crickets and soft water,
twinkly firefly blinks, a bright "ping" when the chemical meets oxygen,
call-and-answer blinks, and a big synchronised shimmer.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 43.21
DUR = OUTRO + 3.15


def night(a, buf, t0, t1, g=0.025):
    tt = a.T(t1 - t0)
    n = a.noise(t1 - t0, 4000, 6000) * g * (0.5 + 0.5 * (a.np.sin(tt * 2 * a.np.pi * 14) > 0.6))
    n = n * a.np.clip(tt / 0.4, 0, 1) * a.np.clip((t1 - t0 - tt) / 0.4, 0, 1)
    a.place(buf, n, t0)
    a.place(buf, a.noise(t1 - t0, 200, 900) * g * 0.6, t0)


def story(a, buf):
    night(a, buf, 0.0, 10.9)
    for i, t in enumerate((3.4, 4.1, 4.9, 5.6, 6.2)):
        a.place(buf, a.pluck_bell(a.midi(88 + (i % 3) * 2), 0.5) * 0.05, t)
    a.place(buf, a.sparkle(0.8, 12, True, 4) * 0.12, 13.4)
    a.place(buf, a.chime((88, 91, 96)) * 0.18, 17.94)
    for i in range(4):
        a.place(buf, a.pluck_bell(a.midi(84 if i % 2 == 0 else 91), 0.4) * 0.07, 22.9 + i * 0.9)
    night(a, buf, 26.6, 43.0, 0.02)
    a.place(buf, a.sparkle(1.6, 30, True, 9) * 0.16, 31.0)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.1, 3.06, 6.94, 10.92, 14.88, 21.8, 26.6, 32.96, 37.26, 41.08),
                  pops=(0.4, 2.14, 3.4, 5.4, 7.0, 7.02, 7.3, 7.6, 11.48, 13.36, 15.64, 19.3, 19.56, 23.16, 25.28, 26.64, 27.86,
                        28.74, 32.02, 35.36, 37.3, 41.18, 41.48, 41.78),
                  chimes=((5.4, (79, 84, 88)), (25.28, (84, 88, 91)), (28.74, (79, 84, 88, 91)), (35.36, (84, 88, 91))),
                  wow=32.96, jom=(9.06, 10.92))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.92, "deep", "musicbox", 0.9), (10.92, 32.96, "inner", "musicbox", 0.85), (32.96, OUTRO, "home", "marimba")], story, ui, seed=86)
