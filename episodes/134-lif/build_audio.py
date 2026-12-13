#!/usr/bin/env python3
"""Soundtrack for Episode 134, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a click of the lift button, a two-note 'ding'
and the soft rumble of the doors sliding open, a shimmer along the steel
cables, a twinkle following the glowing dot over the wheel down to the
counterweight, a low thud for the heavy counterweight, the hum of the motor
as the wheel turns with a falling tone for the counterweight and a rising
tone for the lift, a clank and fizz as the safety brake grips the rail.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 37.02
DUR = OUTRO + 3.15


def hum(a, dur, f=95):
    """a motor hum: a low buzzy tone with a soft whine on top, faded in and out"""
    t = a.T(dur)
    x = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + np.sin(2 * np.pi * 2 * f * t) * 0.3 + np.sin(2 * np.pi * 7.5 * f * t) * 0.08
    x = a.fftfilt(x, 60, 1500)
    env = np.clip(t / 0.3, 0, 1) * np.clip((dur - t) / 0.4, 0, 1)
    return a.norm(x * env)


def story(a, buf):
    # hook: button click, ding, doors slide
    a.place(buf, a.click() * 0.08, 3.46)
    a.place(buf, a.chime((84, 88)) * 0.07, 3.9)
    a.place(buf, a.noise(0.9, 200, 1400) * 0.02, 4.05)
    # s1: shimmer along the cables, 'sangat kuat'
    a.place(buf, a.sparkle(1.0, 12, True, 1341) * 0.04, 11.1)
    a.place(buf, a.thud(70) * 0.05, 12.3)
    # s2: the glowing dot travels up, over the wheel and down to the counterweight
    a.place(buf, a.tone(1.0, 400, 800) * 0.018, 13.5)
    a.place(buf, a.sparkle(1.0, 12, True, 1342) * 0.035, 14.4)
    a.place(buf, a.tone(1.8, 800, 350) * 0.016, 16.2)
    a.place(buf, a.thud(55) * 0.07, 18.15)
    # s3: motor hum while the wheel turns; counterweight down, lift up
    a.place(buf, hum(a, 4.0) * 0.03, 19.0)
    a.place(buf, a.tone(1.3, 600, 300) * 0.02, 20.95)
    a.place(buf, a.tone(1.0, 400, 900) * 0.022, 22.1)
    # tahu tak: the brake clamps the rail
    a.place(buf, a.thud(140) * 0.07, 25.85)
    a.place(buf, a.tick(2600) * 0.06, 25.86)
    a.place(buf, a.noise(0.6, 3000, 9000, decay=5) * 0.025, 25.9)
    # tip: one polite press
    a.place(buf, a.click() * 0.07, 33.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.06, 3.00, 5.64, 8.00, 10.00, 13.36, 18.94, 22.92, 28.26, 33.10, 34.90),
                  pops=(0.40, 2.10, 3.14, 4.04, 5.72, 5.74, 6.04, 6.34, 10.14, 10.32, 11.12, 12.14, 14.38, 14.90, 16.14, 18.12,
                        19.08, 19.32, 20.92, 22.96, 24.58, 25.82, 26.28, 26.70, 29.76, 33.14, 35.0, 35.3, 35.6),
                  chimes=((14.38, (79, 84, 88)), (18.12, (84, 88, 91)), (20.92, (79, 84, 88, 91)), (29.76, (84, 88, 91))),
                  wow=28.26, jom=(8.00, 9.68))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.00, "bright", "marimba"), (10.00, 28.26, "bright", "musicbox", 0.85), (28.26, OUTRO, "home", "marimba")], story, ui, seed=134)
