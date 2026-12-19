#!/usr/bin/env python3
"""Soundtrack for Episode 136, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): Atuk's soft breathing and big rattly "krrrok"
snores in the bedroom, a squeezing tone as the airway narrows, a whoosh of air
through the throat, a buzzy flutter as the soft tissue vibrates, a loud snore
with the sound waves, and quiet sleepy sparkles once Atuk sleeps on his side.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 36.32
DUR = OUTRO + 3.15


def snore(a, dur=1.0, rate=26):
    """a rattly in-breath snore: low noise chopped at `rate` Hz under a hum"""
    np = a.np
    t = a.T(dur)
    env = np.sin(np.pi * t / dur) ** 0.7
    chop = 0.45 + 0.55 * (np.sin(2 * np.pi * rate * t) > 0)
    x = a.noise(dur, 60, 700) * chop + a.tone(dur, 95, 70) * 0.5
    return a.norm(x * env)


def flutter(a, dur=2.0):
    np = a.np
    t = a.T(dur)
    x = a.noise(dur, 150, 1400) * (0.5 + 0.5 * np.sin(2 * np.pi * 34 * t))
    return a.norm(x * np.clip(t / 0.3, 0, 1) * np.clip((dur - t) / 0.3, 0, 1))


def story(a, buf):
    a.place(buf, snore(a, 1.1, 18) * 0.03, 3.1)
    a.place(buf, snore(a, 1.0) * 0.09, 4.62)
    a.place(buf, snore(a, 0.9) * 0.08, 5.75)
    a.place(buf, a.noise(1.4, 200, 1800) * 0.012, 10.3)
    a.place(buf, a.tone(0.7, 520, 300) * 0.03, 15.3)
    a.place(buf, a.whoosh(1.4) * 0.05, 16.4)
    a.place(buf, flutter(a, 2.5) * 0.05, 17.8)
    a.place(buf, snore(a, 1.0) * 0.1, 20.9)
    a.place(buf, snore(a, 0.9) * 0.09, 22.2)
    a.place(buf, snore(a, 0.9) * 0.06, 24.0)
    a.place(buf, a.whoosh(0.8) * 0.03, 25.0)
    a.place(buf, a.sparkle(1.4, 10, True, 136) * 0.035, 25.8)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 3.00, 6.63, 8.28, 10.04, 14.20, 20.25, 23.79, 27.48, 31.79, 33.80),
                  pops=(0.40, 2.15, 3.14, 5.28, 6.71, 6.72, 7.02, 7.32, 10.18, 11.48, 12.00, 12.72, 14.29, 14.54, 15.44, 16.48, 17.80,
                        19.20, 20.34, 20.96, 22.24, 23.83, 24.87, 26.12, 29.04, 31.83, 33.89, 34.19, 34.49),
                  chimes=((15.44, (79, 84, 88)), (22.24, (84, 88, 91)), (26.12, (79, 84, 88, 91)), (29.04, (84, 88, 91))),
                  wow=27.48, jom=(8.28, 9.84))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.04, "bright", "marimba"), (10.04, 27.48, "inner", "musicbox", 0.85), (27.48, OUTRO, "home", "marimba")], story, ui, seed=136)
