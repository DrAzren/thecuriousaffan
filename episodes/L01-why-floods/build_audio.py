#!/usr/bin/env python3
"""Soundtrack for the YouTube episode L01 "Why Do Floods Happen?", synthesised
from scratch (no samples, no licensed music) and mixed under the narration with
shared/audiokit.py: heavy rain at Atuk's kampung, a sun shimmer and rising
vapour, droplets plinking together, rain on the soil and the town, a rushing
river, water poured in the experiment, and the quiz countdown ticks.

Cut whooshes and the pop under every tag/bubble are read from episode.js, so the
sound follows the picture if a shot time changes.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 312.4
DUR = OUTRO + 3.15
SRC = open(os.path.join(HERE, "episode.js")).read()
CUTS = sorted({float(m) for m in re.findall(r"^\s*\[(\d+\.?\d*), (?:\d+\.?\d*|OUTRO), \(t\) =>", SRC, re.M)} - {0.0})
POPS = sorted({float(m) for m in re.findall(r"(?:bubbleAt|tagAt|title|topTag|pinTag|K\.bubble)\([^;]*?\bt, (\d+\.\d+), ", SRC)})
COUNTS = \
    [float(v) for grp in re.findall(r"count\(t, \[([\d., ]+)\]", SRC) for v in grp.split(",")]


def rain(a, buf, t0, t1, gain):
    n = a.noise(t1 - t0, 1500, 7000) * gain
    tt = a.T(t1 - t0)
    n = n * a.np.clip(tt / 0.6, 0, 1) * a.np.clip((t1 - t0 - tt) / 0.6, 0, 1)
    a.place(buf, n, t0)


def river(a, buf, t0, t1, gain):
    n = a.noise(t1 - t0, 150, 1400) * gain
    tt = a.T(t1 - t0)
    n = n * a.np.clip(tt / 0.6, 0, 1) * a.np.clip((t1 - t0 - tt) / 0.6, 0, 1)
    a.place(buf, n, t0)


def story(a, buf):
    rain(a, buf, 0.0, 15.4, 0.06)                     # storm at Atuk's house
    a.place(buf, a.splash(0.8) * 0.08, 7.3)
    a.place(buf, a.sparkle(1.4, 24, True, 3) * 0.2, 21.2)   # shrink
    a.place(buf, a.sparkle(1.2, 20, True, 4) * 0.15, 56.2)  # sun
    for i in range(8):
        a.place(buf, a.sparkle(0.6, 12, True, 10 + i) * 0.08, 59.4 + i * 0.7)
    rain(a, buf, 96.6, 99.6, 0.03)                    # monsoon map
    for i, t in enumerate((110.2, 111.0, 111.9, 112.6, 113.3, 114.0, 114.8, 115.4)):
        a.place(buf, a.drip(650 + 70 * i) * 0.12, t)
    a.place(buf, a.splash(1.2) * 0.14, 118.0)
    rain(a, buf, 118.1, 121.0, 0.05)
    rain(a, buf, 121.0, 149.9, 0.04)                  # rain on the soil and the town
    river(a, buf, 134.6, 137.7, 0.05)
    river(a, buf, 149.9, 186.6, 0.06)                 # the river rises
    rain(a, buf, 163.7, 186.6, 0.04)
    rain(a, buf, 186.6, 200.6, 0.03)                  # back at the kampung
    for t0, t1 in ((209.5, 211.4), (215.4, 219.8), (223.4, 226.2)):   # pouring water
        a.place(buf, a.bubbles(t1 - t0, 9) * 0.07, t0)
    a.place(buf, a.splash(0.9) * 0.06, 218.4)
    a.place(buf, a.splash(0.9) * 0.06, 224.8)
    rain(a, buf, 231.4, 244.8, 0.03)
    for t in COUNTS:
        a.place(buf, a.tick(1500) * 0.25, t)
    a.place(buf, a.thud(55) * 0.25, 291.1)            # 100 elephants
    for i in range(3):
        a.place(buf, a.thud(70) * 0.15, 289.0 + i * 0.6)


def ui(a, buf):
    a.standard_ui(buf, OUTRO, whooshes=CUTS, pops=POPS,
                  chimes=((15.5, (79, 84, 88)), (44.8, (84, 88, 91)), (68.06, (79, 84, 88, 91)), (84.66, (79, 84, 88, 91)),
                          (185.0, (72, 79, 84)), (199.0, (84, 88, 91)), (230.3, (84, 88, 91)), (264.94, (79, 84, 88, 91)),
                          (272.6, (79, 84, 88, 91)), (291.0, (84, 88, 91, 96)), (302.8, (79, 84, 88, 91))),
                  wow=295.86, jom=(31.54, 32.82))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO,
            [(0, 15.34, "home", "marimba", 0.7), (15.34, 52.0, "bright", "marimba"), (52.0, 186.62, "bright", "musicbox", 0.85),
             (186.62, 231.42, "home", "marimba"), (231.42, 256.5, "home", "musicbox", 0.7), (256.5, 295.86, "bright", "marimba"),
             (295.86, OUTRO, "home", "marimba")], story, ui, seed=101)
