#!/usr/bin/env python3
"""Soundtrack for Episode 146, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): last drips after the rain, a soft squelch as the
earthworm wriggles out of the mud, gentle squishes as its body stretches and
squeezes, a scratchy dig as it tunnels, little bubbles as it breathes through
its skin, a leafy rustle as it pulls a rotting leaf down, soft plops for its
droppings, a sparkle as the plant perks up and a splash of water for washing
hands.

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.0
DUR = OUTRO + 3.15


def story(a, buf):
    for at in (0.6, 1.5, 2.3, 3.1):
        a.place(buf, a.drip(1000) * 0.04, at)                  # drips after the rain
    a.place(buf, a.noise(1.8, 150, 900, 1.5) * 0.04, 4.1)       # squelch out of the mud
    for i in range(6):
        a.place(buf, a.tone(0.22, 260 if i % 2 else 200, 160 if i % 2 else 260) * 0.03, 14.8 + i * 0.75)  # stretch / squeeze
    a.place(buf, a.noise(1.3, 600, 4000, 2) * 0.05, 19.7)       # digging
    a.place(buf, a.thud(70) * 0.08, 20.2)
    a.place(buf, a.bubbles(2.2, 6) * 0.05, 21.6)                # breathing through the skin
    a.place(buf, a.noise(0.9, 2000, 7000, 3) * 0.035, 25.7)     # leaf rustle
    for at in (27.3, 27.5, 27.7):
        a.place(buf, a.drip(420) * 0.05, at)                    # droppings
    a.place(buf, a.sparkle(1.4, 14, True, 146) * 0.05, 28.0)    # plant perks up
    a.place(buf, a.splash(1.6) * 0.05, 33.4)                    # washing hands


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.11, 2.84, 6.07, 8.20, 10.02, 14.44, 19.32, 21.15, 24.19, 29.56, 33.36, 35.56),
                  pops=(0.40, 2.15, 2.98, 4.26, 6.15, 6.16, 6.46, 6.76, 10.46, 13.12, 13.68, 14.70, 15.55, 17.10, 17.86, 19.66, 21.50, 23.26, 24.23, 25.80, 27.28, 27.90, 30.96, 33.40, 35.65, 35.95, 36.25),
                  chimes=((13.12, (79, 84, 88)), (19.76, (84, 88, 91)), (21.60, (79, 84, 88)), (28.00, (79, 84, 88, 91)), (30.96, (84, 88, 91))),
                  wow=29.56, jom=(8.20, 9.84))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 10.02, "bright", "marimba"), (10.02, 29.56, "deep", "musicbox", 0.85), (29.56, OUTRO, "home", "marimba")], story, ui, seed=146)
