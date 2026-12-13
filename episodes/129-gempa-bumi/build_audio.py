#!/usr/bin/env python3
"""Soundtrack for Episode 129, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a little news jingle on the TV, a soft rumble as
the ground shakes on screen, a sparkle as the crust splits into plates, slow
gritty grinding as the plates rub past each other, a creak while they are
stuck, then a sharp crack and a rolling rumble when they jerk, a deep rumble
under Gunung Kinabalu, and a gentle wooden knock for the table in the tip.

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


def grind(a, dur):
    t = a.T(dur)
    x = a.noise(dur, 150, 1800) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * t)))
    return a.norm(x * np.sin(np.pi * t / dur) ** 0.5)


def creak(a, dur=0.9):
    t = a.T(dur)
    f = 180 + 60 * np.sin(np.pi * t / dur)
    ph = 2 * np.pi * np.cumsum(f) / a.SR
    x = np.sign(np.sin(ph)) * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * t))
    return a.norm(a.fftfilt(x, 120, 2500) * np.sin(np.pi * t / dur))


def crack(a):
    return a.norm(a.noise(0.5, 300, 9000, decay=14) + a.thud(55) * 0.8)


def story(a, buf):
    # the TV news: a short jingle, then a soft rumble as the houses shake
    a.place(buf, a.chime((72, 76, 79)) * 0.035, T["berita"] - 0.1)
    a.place(buf, a.rumble(1.4) * 0.05, T["tanah"])
    # the crust splits into plates
    a.place(buf, a.sparkle(0.9, 12, True, 129) * 0.04, T["kepingan"])
    a.place(buf, a.tick(1500) * 0.03, T["plat"])
    # the plates creep, grind, then stick
    a.place(buf, grind(a, T["tersangkut"] - T["bergesel"] + 0.4) * 0.03, T["bergesel"] - 0.2)
    a.place(buf, creak(a) * 0.025, T["tersangkut"] + 0.1)
    a.place(buf, creak(a, 0.7) * 0.02, T["s3"][0] + 0.05)
    # they jerk: a crack and a rolling rumble
    a.place(buf, crack(a) * 0.09, T["tersentak"] - 0.02)
    a.place(buf, a.rumble(3.4) * 0.08, T["tersentak"])
    a.place(buf, a.sparkle(1.0, 14, True, 1291) * 0.04, T["itulah"])
    # Gunung Kinabalu shakes
    a.place(buf, a.rumble(2.8) * 0.06, T["gempa4"] - 0.1)
    a.place(buf, a.rumble(1.6) * 0.045, T["menggegarkan"])
    # the tip: a knock on the sturdy table
    a.place(buf, a.thud(140) * 0.04, T["berlindung"])
    a.place(buf, a.thud(150) * 0.03, T["berlindung"] + 0.18)


def ui(a, buf):
    cuts = [T["papa"][0], T["hook"][0], T["q"][0], T["jom"][0], T["s1"][0], T["s2"][0], T["s3"][0], T["tahu"][0], T["waah"], T["tip"], T["apa"]]
    pops = [0.40, T["papa"][0], T["q"][0] + 0.04, T["q"][0] + 0.05, T["q"][0] + 0.35, T["q"][0] + 0.65,
            T["berita"] - 0.1, T["tanah"], T["kulit"] + 0.1, T["kepingan"], T["plat"] - 0.1, T["plat"] + 0.02, T["plat"] + 0.14,
            T["plat2"], T["bergesel"], T["tersangkut"], T["tersentak"] - 0.05, T["tanah2"], T["itulah"],
            T["tahu"][0], T["pada"], T["ranau"] - 0.1, T["gunung"], T["sum"], T["berlindung"] - 0.1, T["lindungi"],
            T["apa"] + 0.05, T["apa"] + 0.35, T["apa"] + 0.65]
    a.standard_ui(buf, OUTRO,
                  whooshes=[c - 0.04 for c in cuts],
                  pops=pops,
                  chimes=((T["plat"], (79, 84, 88)), (T["gempa3"], (84, 88, 91)), (T["sum"], (84, 88, 91))),
                  wow=T["waah"] - 0.04, jom=(T["jom"][0] - 0.04, T["jom"][1]))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, T["s1"][0] - 0.04, "bright", "marimba"), (T["s1"][0] - 0.04, T["waah"] - 0.04, "bright", "musicbox", 0.85), (T["waah"] - 0.04, OUTRO, "home", "marimba")], story, ui, seed=129)
