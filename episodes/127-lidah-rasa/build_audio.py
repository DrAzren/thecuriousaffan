#!/usr/bin/env python3
"""Soundtrack for Episode 127, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): a sweet twinkle for the sugar and a sour "nope" for
the salt, soft pops as thousands of bumps appear on the tongue, a zoom into a
bump, little taps as the sugar and salt crystals land, a wet drip and bubbles
for the saliva, four rising notes for manis, masin, masam and pahit, a zap
running up the nerve and a happy sparkle when the brain says "manisnya!", a
sniff for the smell of the soup and a flat "nope" for the blocked nose.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

T = json.loads(open(os.path.join(HERE, "timing.js")).read().split("=", 1)[1].strip().rstrip(";"))
OUTRO = T["OUTRO"]
DUR = OUTRO + 3.15


def story(a, buf):
    # hook: sugar is sweet, salt is salty
    a.place(buf, a.sparkle(0.9, 14, True, 127) * 0.05, T["manis"])
    a.place(buf, a.nope() * 0.05, T["masin"] + 0.05)
    # the tongue's bumps pop up, then a zoom into one
    a.place(buf, a.bubbles(1.2, 14) * 0.04, T["lidah"] + 0.2)
    a.place(buf, a.sparkle(0.8, 12, True, 1271) * 0.04, T["ribuan"])
    a.place(buf, a.whoosh(0.8, 300, 4000) * 0.05, T["tunas"] - 0.5)
    # crystals land, saliva drips, the tiny bits slip in
    a.place(buf, a.tick(1500) * 0.05, T["makanan"] + 0.2)
    a.place(buf, a.tick(1300) * 0.05, T["makanan"] + 0.3)
    for k in range(3):
        a.place(buf, a.drip(900 + 150 * k) * 0.05, T["liur"] - 0.35 + 0.15 * k)
    a.place(buf, a.bubbles(1.4, 8) * 0.04, T["liur"] + 0.2)
    # four tastes: four rising bell notes
    for at, m in ((T["manis2"], 84), (T["masin2"], 86), (T["masam"], 88), (T["pahit"], 91)):
        a.place(buf, a.pluck_bell(a.midi(m), 1.0) * 0.07, at)
    # the message runs up the nerve to the brain
    a.place(buf, a.tone(0.7, 400, 1600) * 0.03, T["mesej"])
    a.place(buf, a.tone(0.7, 500, 1800) * 0.025, T["mesej"] + 0.6)
    a.place(buf, a.sparkle(1.4, 18, True, 25) * 0.05, T["manisnya"])
    # the smell of the soup, then a blocked nose
    a.place(buf, a.noise(0.5, 600, 3000) * 0.025, T["hidung"] + 0.1)
    a.place(buf, a.noise(0.45, 600, 3000) * 0.02, T["merasa"])
    a.place(buf, a.nope() * 0.04, T["tawar"] + 0.05)


def ui(a, buf):
    cuts = [T["papa"][0], T["hook"][0], T["q"][0], T["jom"][0], T["s1"][0], T["tunas"], T["s2"][0], T["tunas2"], T["s3"][0], T["tahu"][0], T["sebab"], T["waah"], T["tip"], T["apa"]]
    pops = [0.40, T["papa"][0], T["q"][0] + 0.04, T["q"][0] + 0.05, T["q"][0] + 0.35, T["q"][0] + 0.65,
            T["gula"], T["manis"], T["garam"] - 0.05, T["masin"], T["lidah"] + 0.1, T["ribuan"], T["tunas"] + 0.05, T["kecil"],
            T["makanan"] - 0.1, T["liur"] - 0.3, T["saraf"] + 0.1, T["mesej"], T["otak"], T["tahu"][0], T["hidung"], T["hidung"] + 0.3,
            T["tawar"], T["tersumbat"], T["sum"], T["tip"], T["apa"] + 0.05, T["apa"] + 0.35, T["apa"] + 0.65]
    a.standard_ui(buf, OUTRO,
                  whooshes=[c - 0.04 for c in cuts],
                  pops=pops,
                  chimes=((T["tunas"] + 0.1, (79, 84, 88)), (T["manisnya"], (84, 88, 91)), (T["merasa"], (79, 84, 88)), (T["sum"], (84, 88, 91))),
                  wow=T["waah"] - 0.04, jom=(T["jom"][0] - 0.04, T["jom"][1]))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, T["s1"][0] - 0.04, "bright", "marimba"), (T["s1"][0] - 0.04, T["waah"] - 0.04, "bright", "musicbox", 0.85), (T["waah"] - 0.04, OUTRO, "home", "marimba")], story, ui, seed=127)
