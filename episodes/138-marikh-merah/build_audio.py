#!/usr/bin/env python3
"""Soundtrack for Episode 138, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a soft night-time twinkle as the red planet
shines in the sky, little metal clinks for the iron bits in the soil, small
bubbles as the oxygen drifts in, a dry crackle as the iron turns to rust, a
clink for the old nail, a hollow wind as the red dust storm blows across
Mars, and a deep rumble under the giant volcano.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 35.6
DUR = OUTRO + 3.15


def clink(a, f=2400):
    np = a.np
    t = a.T(0.35)
    x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) + 0.3 * np.sin(2 * np.pi * f * 5.4 * t)) * np.exp(-t * 14)
    return a.norm(x)


def crackle(a, dur=1.4, seed=0):
    np = a.np
    buf = np.zeros(int(a.SR * dur))
    rs = np.random.default_rng(seed)
    for at in np.sort(rs.uniform(0, dur - 0.06, int(dur * 40))):
        c = a.noise(0.03, 2000, 9000, decay=160) * float(rs.uniform(0.2, 1))
        i = int(at * a.SR)
        buf[i:i + len(c)] += c[: len(buf) - i]
    return a.norm(buf)


def wind(a, dur):
    np = a.np
    t = a.T(dur)
    x = a.noise(dur, 150, 1400) * (0.6 + 0.4 * np.sin(2 * np.pi * t * 0.35) ** 2)
    return a.norm(x * np.clip(t / 0.6, 0, 1) * np.clip((dur - t) / 0.8, 0, 1))


def story(a, buf):
    a.place(buf, a.sparkle(1.2, 10, True, 1380) * 0.035, 3.5)
    a.place(buf, a.tone(1.4, 330, 392) * 0.02, 3.6)
    for k in range(5):
        a.place(buf, clink(a, 2200 + 260 * k) * 0.025, 10.9 + k * 0.12, pan=-0.4 + 0.2 * k)
    a.place(buf, a.bubbles(1.6, 7) * 0.04, 13.4)
    a.place(buf, crackle(a, 1.4, 1381) * 0.05, 15.3)
    a.place(buf, clink(a, 1700) * 0.05, 16.45)
    a.place(buf, wind(a, 4.6) * 0.06, 17.6, pan=-0.2)
    a.place(buf, wind(a, 2.4) * 0.08, 20.7, pan=0.3)
    a.place(buf, a.rumble(2.6) * 0.09, 23.1)
    a.place(buf, a.sparkle(1.4, 12, True, 1382) * 0.04, 26.3)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.48, 3.00, 5.27, 7.00, 8.76, 11.64, 17.48, 20.80, 22.35, 27.32, 31.15, 33.14),
                  pops=(0.40, 2.52, 3.14, 3.60, 4.16, 5.35, 5.36, 5.66, 5.96, 8.90, 9.92, 10.86, 11.78, 13.98, 15.52, 15.72,
                        16.44, 16.64, 17.62, 18.64, 20.89, 21.34, 22.39, 23.20, 23.50, 24.32, 24.82, 25.04, 26.32, 28.76, 31.19, 33.22, 33.52, 33.82),
                  chimes=((10.86, (79, 84, 88)), (15.52, (84, 88, 91)), (18.64, (79, 84, 88, 91)), (26.32, (84, 88, 91)), (28.76, (84, 88, 91))),
                  wow=27.32, jom=(7.00, 8.60))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 8.76, "bright", "marimba"), (8.76, 27.32, "inner", "musicbox", 0.85), (27.32, OUTRO, "home", "marimba")], story, ui, seed=138)
