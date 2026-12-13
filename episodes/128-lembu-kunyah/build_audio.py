#!/usr/bin/env python3
"""Soundtrack for Episode 128, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birds over the meadow, a gentle "moo", soft
crunchy chewing in a steady rhythm, a gulp as the grass ball goes down, gurgly
bubbles while it softens in the first stomach chamber, a rising slide as it
comes back up to the mouth, more chewing for "memamah biak", a ticking clock
running to eight hours, and a quiet chew at the table for the tip.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import json
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

T = json.loads(open(os.path.join(HERE, "timing.js")).read().split("=", 1)[1].strip().rstrip(";"))
OUTRO = T["OUTRO"]
DUR = OUTRO + 3.15


def moo(a):
    t = a.T(1.1)
    f = 150 + 40 * np.sin(np.pi * t / 1.1) - 30 * t
    ph = 2 * np.pi * np.cumsum(f) / a.SR
    x = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)
    return a.norm(x * np.sin(np.pi * t / 1.1) ** 0.7)


def chews(a, buf, t0, t1, gain=0.025, every=0.43):
    for at in np.arange(t0, t1, every):
        a.place(buf, a.noise(0.07, 900, 5000, decay=45) * gain, float(at), pan=0.1)


def story(a, buf):
    a.birds(buf, 0.2, T["jom"][0], every=1.8, gain=0.02)
    a.place(buf, moo(a) * 0.05, 0.6)
    chews(a, buf, T["hook"][0] - 0.04, T["q"][0])
    # x-ray: the four chambers pop in
    a.place(buf, a.sparkle(0.9, 12, True, 128) * 0.04, T["empat"])
    # swallow, soften, come back up, chew again
    a.place(buf, a.tone(0.45, 420, 110) * 0.05, T["ditelan"])
    a.place(buf, a.bubbles(2.2, 7) * 0.05, T["dilembutkan"])
    a.place(buf, a.tone(1.2, 140, 520) * 0.035, T["dikeluarkan"])
    a.place(buf, a.boing(0.4) * 0.03, T["mulut"])
    chews(a, buf, T["dikunyah"], T["namanya"])
    chews(a, buf, T["namanya"], T["tahu"][0])
    a.place(buf, a.sparkle(1.2, 16, True, 1281) * 0.05, T["memamah"])
    # the clock runs to eight hours
    for at in np.arange(T["mengunyah2"], T["lapan"] + 0.4, 0.2):
        a.place(buf, a.tick(2100) * 0.025, float(at))
    a.place(buf, a.chime((84, 88, 91, 96)) * 0.05, T["lapan"] + 0.1)
    a.place(buf, moo(a) * 0.035, T["sehari"] + 0.2)
    # the tip: a quiet chew at the table
    chews(a, buf, T["tip"] + 1.0, T["apa"] - 0.2, gain=0.018, every=0.35)


def ui(a, buf):
    cuts = [T["papa"][0], T["hook"][0], T["q"][0], T["jom"][0], T["s1"][0], T["s2"][0], T["s3"][0], T["namanya"], T["tahu"][0], T["waah"], T["tip"], T["apa"]]
    pops = [0.40, T["papa"][0], T["q"][0] + 0.04, T["q"][0] + 0.05, T["q"][0] + 0.35, T["q"][0] + 0.65,
            T["mengunyah"] - 0.1, T["tak"], T["perut"] + 0.1, T["empat"] - 0.1, T["empat"] + 0.02, T["empat"] + 0.14, T["empat"] + 0.26,
            T["rumput"] + 0.05, T["ditelan"], T["dilembutkan"], T["dilembutkan"] + 0.6, T["dikeluarkan"] - 0.1, T["dikunyah"],
            T["tahu"][0], T["lembu2"], T["lapan"], T["sum"], T["tip"], T["apa"] + 0.05, T["apa"] + 0.35, T["apa"] + 0.65]
    a.standard_ui(buf, OUTRO,
                  whooshes=[c - 0.04 for c in cuts],
                  pops=pops,
                  chimes=((T["bahagian"], (79, 84, 88)), (T["memamah"], (84, 88, 91)), (T["sum"], (84, 88, 91))),
                  wow=T["waah"] - 0.04, jom=(T["jom"][0] - 0.04, T["jom"][1]))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, T["s1"][0] - 0.04, "bright", "marimba"), (T["s1"][0] - 0.04, T["waah"] - 0.04, "bright", "musicbox", 0.85), (T["waah"] - 0.04, OUTRO, "home", "marimba")], story, ui, seed=128)
