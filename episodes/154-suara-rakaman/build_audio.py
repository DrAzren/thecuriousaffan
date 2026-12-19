#!/usr/bin/env python3
"""Soundtrack for Episode 154, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a tap as the tablet video plays and a puzzled
falling tone, a soft airy whoosh as the sound rings float round to the ear,
a low buzz while the bone shakes and a deep hum for 'lebih garau', a record
beep from the microphone, a sparkle when Mama hears, and a gentle buzz with
twinkly notes for the bone-conduction headphones.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 41.44
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.click() * 0.05, 3.1)
    a.place(buf, a.tone(0.5, 520, 330) * 0.03, 4.32)
    a.place(buf, a.whoosh(1.8, 300, 1800) * 0.03, 10.96)
    a.place(buf, a.tone(0.5, 880, 1320) * 0.02, 12.76)
    a.place(buf, a.whoosh(1.2, 300, 1800) * 0.025, 13.84)
    a.place(buf, a.tone(3.6, 120, 120, "sq") * 0.006, 15.4)
    a.place(buf, a.tone(1.2, 200, 120) * 0.035, 19.52)
    a.place(buf, a.tick(1200) * 0.05, 21.2)
    a.place(buf, a.tick(1200) * 0.05, 21.5)
    a.place(buf, a.whoosh(1.4, 300, 1800) * 0.025, 22.4)
    a.place(buf, a.sparkle(1.2, 12, True, 154) * 0.04, 24.2)
    a.place(buf, a.tone(2.2, 160, 160, "sq") * 0.005, 29.1)
    a.place(buf, a.sparkle(1.6, 14, True, 1540) * 0.04, 29.3)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.48, 3.00, 5.64, 8.52, 10.36, 14.75, 20.75, 23.96, 26.67, 31.64, 36.59, 38.97),
                  pops=(0.40, 2.52, 3.14, 4.32, 5.72, 5.74, 6.04, 6.34, 10.50, 12.76, 13.44, 15.32, 16.72, 19.52, 21.10, 22.44, 24.20, 26.71, 27.72, 29.08, 30.40, 33.08, 36.63, 39.06, 39.36, 39.66),
                  chimes=((12.76, (79, 84, 88)), (19.52, (84, 88, 91)), (24.20, (79, 84, 88, 91)), (30.40, (84, 88, 91)), (33.08, (84, 88, 91))),
                  wow=31.64, jom=(8.52, 10.16))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.36, "bright", "marimba"), (10.36, 31.64, "bright", "musicbox", 0.85), (31.64, OUTRO, "home", "marimba")], story, ui, seed=154)
