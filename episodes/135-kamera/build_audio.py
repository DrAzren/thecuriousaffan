#!/usr/bin/env python3
"""Soundtrack for Episode 135, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): the beeps of the self-timer, a shutter click and
the bright zing of the flash, a pop as the photo appears on the screen, a
soft shimmer as the rays of light travel into the lens, a gentle bend tone
as they turn and meet on the sensor, a twinkle of tiny ticks as the dots of
the sensor light up and a rising sweep as they fill with colour, a little
chime for the eye and the camera, and one polite click at the end.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 37.84
DUR = OUTRO + 3.15


def mput(x, sig, at, sr):
    """add a mono signal into a mono buffer at `at` seconds"""
    i = int(at * sr)
    n = max(0, min(len(sig), len(x) - i))
    x[i:i + n] += sig[:n]


def shutter(a):
    """a camera shutter: two quick clicks close together"""
    x = np.zeros(int(0.12 * a.SR))
    mput(x, a.click(), 0.0, a.SR)
    mput(x, a.click() * 0.8, 0.055, a.SR)
    return a.norm(x)


def twinkles(a, dur, n, seed):
    """many tiny high ticks scattered over `dur` seconds (dots lighting up)"""
    rng = np.random.default_rng(seed)
    x = np.zeros(int((dur + 0.2) * a.SR))
    for _ in range(n):
        mput(x, a.tick(float(rng.uniform(2600, 5200))) * float(rng.uniform(0.3, 1.0)), float(rng.uniform(0, dur)), a.SR)
    return a.norm(x)


def story(a, buf):
    # hook: self-timer beeps, shutter + flash, the photo pops onto the screen
    for k, at in enumerate((2.76, 2.86, 2.96)):
        a.place(buf, a.tone(0.05, 2400 if k < 2 else 3000) * 0.043, at)
    a.place(buf, shutter(a) * 0.153, 3.05)
    a.place(buf, a.tone(0.35, 3800, 6000) * 0.020, 3.08)
    a.place(buf, a.pop() * 0.119, 3.78)
    a.place(buf, a.sparkle(0.8, 10, True, 1351) * 0.060, 3.9)
    # s1: light travels from Affan into the lens
    a.place(buf, a.sparkle(1.2, 12, True, 1352) * 0.060, 10.1)
    a.place(buf, a.tone(2.0, 500, 900) * 0.020, 10.6)
    # s2: the lens bends the light; it meets on the sensor
    a.place(buf, a.tone(1.2, 900, 600) * 0.027, 14.1)
    a.place(buf, a.chime((84, 88, 91)) * 0.085, 16.5)
    # s3: millions of tiny dots light up, then fill with colour
    a.place(buf, twinkles(a, 1.3, 40, 1353) * 0.051, 19.3)
    a.place(buf, a.tone(1.4, 300, 1200) * 0.027, 21.2)
    a.place(buf, a.sparkle(1.2, 14, True, 1354) * 0.060, 21.7)
    # "Jadilah gambar!": shutter again
    a.place(buf, shutter(a) * 0.119, 23.45)
    # tahu tak: eye and camera, the labels
    a.place(buf, a.sparkle(1.0, 10, True, 1355) * 0.051, 25.0)
    # tip: Affan's camera clicks after Mama says yes
    a.place(buf, shutter(a) * 0.119, 35.0)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.14, 3.01, 3.72, 6.00, 8.00, 10.00, 13.52, 18.60, 23.42, 24.60, 29.41, 32.80, 35.74),
                  pops=(0.40, 2.18, 3.10, 4.06, 6.08, 6.10, 6.40, 6.70, 10.80, 11.30, 12.46, 14.08, 16.50, 17.74,
                        18.64, 19.40, 21.20, 23.46, 24.64, 25.48, 27.78, 28.56, 30.82, 32.84, 32.95, 33.90, 35.80, 36.10, 36.40),
                  chimes=((12.46, (79, 84, 88)), (17.74, (84, 88, 91)), (23.46, (79, 84, 88, 91)), (28.56, (84, 88, 91)), (30.82, (84, 88, 91))),
                  wow=29.41, jom=(8.00, 9.58))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.00, "bright", "marimba"), (10.00, 29.41, "bright", "musicbox", 0.85), (29.41, OUTRO, "home", "marimba")], story, ui, seed=135)
