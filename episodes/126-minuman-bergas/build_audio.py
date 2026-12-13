#!/usr/bin/env python3
"""Soundtrack for Episode 126, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a click and a "psssh" hiss as the can opens and a
fizz of bubbles, the pump thumping and gas hissing through the hose in the
factory, a ratchet of clicks as the cap screws on and off, a big hiss as the
pressure escapes, rising fizz in the glass with little pops, a rattle as the
can shakes and a whoosh-and-splash as the foam shoots out, and a soft clink
for the glass in the tip.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 39.48
DUR = OUTRO + 3.15


def hiss(a, buf, at, dur=0.9, gain=0.05):
    a.place(buf, a.noise(dur, 2500, 10000, decay=2.0) * gain, at)


def story(a, buf):
    # hook: tab click, psssh, foam fizz
    a.place(buf, a.click() * 0.06, 4.08)
    hiss(a, buf, 4.32, 1.0, 0.06)
    a.place(buf, a.bubbles(1.8, 9) * 0.04, 5.3)
    # factory: pump thumps + gas through the hose
    k = 0
    while 11.4 + k * 0.42 < 14.8:
        a.place(buf, a.thud(80) * 0.05, 11.4 + k * 0.42)
        k += 1
    a.place(buf, a.noise(3.4, 800, 4000) * 0.015, 11.5)
    a.place(buf, a.bubbles(2.4, 6) * 0.03, 12.6)
    # cap screws on
    for i in range(7):
        a.place(buf, a.tick(2400) * 0.04, 15.55 + i * 0.1)
    a.place(buf, a.thud(120) * 0.04, 16.3)
    # cap off, pressure escapes
    for i in range(6):
        a.place(buf, a.tick(2200) * 0.035, 17.2 + i * 0.1)
    hiss(a, buf, 18.05, 1.9, 0.06)
    a.place(buf, a.bubbles(1.6, 10) * 0.035, 19.4)
    # glass: fizz rising, little pops at the top
    a.place(buf, a.bubbles(4.6, 12) * 0.035, 20.3)
    a.place(buf, a.sparkle(1.6, 18, True, 126) * 0.03, 22.4)
    # tahu: shaking rattle, then the foam shoots out
    for i in range(10):
        a.place(buf, a.noise(0.08, 600, 5000, decay=30) * 0.05, 26.45 + i * 0.15)
    a.place(buf, a.whoosh(0.8, 300, 6000) * 0.06, 27.95)
    hiss(a, buf, 27.95, 1.2, 0.05)
    a.place(buf, a.splash(0.9) * 0.05, 28.5)
    # tip: glass clink
    a.place(buf, a.chime((96, 100)) * 0.05, 33.7)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(1.98, 3.02, 6.46, 8.60, 10.66, 16.78, 20.16, 24.86, 29.48, 33.52, 37.34),
                  pops=(0.40, 2.06, 3.16, 4.35, 5.50, 6.54, 10.80, 11.60, 12.90, 15.60, 16.92, 17.10, 18.12, 19.28,
                        20.30, 21.22, 22.42, 23.64, 24.90, 26.46, 28.06, 31.10, 33.56, 33.86, 37.43, 37.73, 38.03),
                  chimes=((15.60, (79, 84, 88)), (22.42, (84, 88, 91)), (28.06, (79, 84, 88, 91)), (31.10, (84, 88, 91))),
                  wow=29.48, jom=(8.64, 10.18))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.66, "bright", "marimba"), (10.66, 29.48, "bright", "musicbox", 0.85), (29.48, OUTRO, "home", "marimba")], story, ui, seed=126)
