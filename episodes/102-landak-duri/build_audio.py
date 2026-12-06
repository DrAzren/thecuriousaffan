#!/usr/bin/env python3
"""Soundtrack for Episode 102, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): forest birdsong, a bristling swish as the quills stand up, a stretchy twang as a soft hair turns into a hard quill, a cat's soft steps, a dry rattling shake for the warning, little pops as quills come loose and an 'ouch' boing, and a gentle sparkle for the baby porcupine.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 40.51
DUR = OUTRO + 3.15


def story(a, buf):
    a.place(buf, a.birds(10.0, 102) * 0.05, 0.0)
    a.place(buf, a.whoosh(0.6) * 0.05, 4.0)
    a.place(buf, a.tone(1.2, 300, 700) * 0.04, 11.8)
    a.place(buf, a.noise(2.4, 3000, 7000) * 0.035, 16.9)
    for i in range(6):
        a.place(buf, a.click() * 0.04, 16.9 + i * 0.4)
    for i in range(5):
        a.place(buf, a.pop() * 0.04, 23.5 + i * 0.05)
    a.place(buf, a.boing() * 0.05, 23.9)
    a.place(buf, a.sparkle(1.4, 12, True, 102) * 0.05, 30.6)
    a.place(buf, a.birds(8.0, 1020) * 0.04, 33.0)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.40, 3.16, 6.00, 7.72, 9.62, 13.82, 19.88, 25.84, 32.98, 36.72, 38.36),
                  pops=(0.40, 2.44, 6.08, 6.10, 6.40, 6.70, 10.16, 14.16, 20.22, 25.88, 34.38, 36.76, 38.45, 38.75, 39.05),
                  chimes=((12.72, (79, 84, 88)), (18.38, (84, 88, 91)), (31.06, (79, 84, 88, 91)), (34.38, (84, 88, 91))),
                  wow=32.98, jom=(7.72, 9.62))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.62, "bright", "marimba"), (9.62, 32.98, "bright", "musicbox", 0.85), (32.98, OUTRO, "home", "marimba")], story, ui, seed=102)
