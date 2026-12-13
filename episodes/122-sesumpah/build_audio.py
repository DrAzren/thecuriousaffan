#!/usr/bin/env python3
"""Soundtrack for Episode 122, synthesised from scratch (no samples, no
licensed music) and mixed under the narration with shared/audiokit.py
(Episode 005 instruments): birdsong in the park, a shimmering sweep as the
chameleon changes colour, a whoosh as we zoom into its skin, soft bubbles
inside the cell and a glassy tinkle for the tiny crystals, a rising tone as
the light beam comes in and a sparkle as it bounces back green, a stretchy
sweep as the crystals spread apart and three bright bell notes for yellow,
orange and red, and little chirpy blips as the two chameleons "chat".

    python3 build_audio.py            # -> output/mix.wav (+ stems in output/stems)
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "shared"))
import audiokit as A  # noqa: E402

OUTRO = 38.96
DUR = OUTRO + 3.15


def story(a, buf):
    # park: birds, and the chameleon changes colour
    a.birds(buf, 0.0, 9.0, every=1.8, gain=0.02)
    a.place(buf, a.sparkle(1.2, 18, True, 122) * 0.045, 3.75)
    a.place(buf, a.tone(1.0, 400, 900) * 0.02, 3.75)
    # zoom into the skin, the cell and its crystals
    a.place(buf, a.whoosh(1.2, 200, 3000, rev=True) * 0.05, 9.3)
    a.place(buf, a.bubbles(2.5, 4) * 0.03, 10.9)
    a.place(buf, a.sparkle(1.6, 22, False, 1221) * 0.05, 12.1)
    # light comes in and bounces back green
    a.place(buf, a.tone(0.6, 500, 1400) * 0.025, 16.75)
    a.place(buf, a.sparkle(1.0, 16, True, 1222) * 0.045, 17.25)
    # crystals spread apart; yellow, orange, red
    a.place(buf, a.tone(0.9, 300, 650) * 0.03, 20.5)
    a.place(buf, a.whoosh(0.7) * 0.03, 20.6)
    for at, m in ((22.68, 79), (23.4, 83), (23.9, 86)):
        a.place(buf, a.pluck_bell(a.midi(m), 1.2) * 0.07, at)
    a.place(buf, a.sparkle(1.0, 14, True, 1223) * 0.04, 23.95)
    # the two chameleons chat with colours
    a.birds(buf, 24.7, 29.0, every=2.2, gain=0.015)
    for i in range(8):
        a.place(buf, a.chirp(2000 + 500 * (i % 2)) * 0.025, 25.6 + i * 0.42, pan=-0.4 if i % 2 else 0.4)
    # back in the park
    a.birds(buf, 29.2, OUTRO, every=1.9, gain=0.018)


def ui(a, buf):
    a.standard_ui(buf, OUTRO,
                  whooshes=(2.04, 3.02, 4.94, 7.08, 9.06, 10.78, 14.06, 18.88, 24.68, 29.18, 33.80, 36.78),
                  pops=(0.40, 2.08, 3.16, 3.72, 5.02, 5.03, 5.33, 5.63, 9.32, 10.82, 10.92, 12.10, 14.20, 15.68, 17.20, 18.08, 19.02, 20.63, 22.68, 23.40, 23.90, 24.72, 26.18, 27.26, 30.72, 33.84, 36.87, 37.17, 37.47),
                  chimes=((4.0, (79, 84, 88)), (12.1, (84, 88, 91)), (18.18, (79, 84, 88)), (23.9, (84, 88, 91, 96)), (30.72, (84, 88, 91))),
                  wow=29.18, jom=(7.08, 8.58))


if __name__ == "__main__":
    A.build(HERE, DUR, OUTRO, [(0, 9.06, "bright", "marimba"), (9.06, 29.18, "bright", "musicbox", 0.85), (29.18, OUTRO, "home", "marimba")], story, ui, seed=122)
