"""Audio kit for The Curious Affan soundtracks.

Reuses the instruments and effects from Episode 005's build_audio.py and adds
the shared pieces every episode needs: band-limited noise, small effect
voices, the looping music bed, the branded outro sting, ducking under the
narration and the final -14 LUFS mix.

An episode's build_audio.py only lists its scenes and cue times:

    import audiokit as A
    A.build(here=HERE, dur=..., outro=..., seed=73,
            sections=[(0, 12.0, 'home', 'marimba'), (12.0, 40.0, 'inner', 'musicbox'), ...],
            story=lambda A, buf: ..., ui=lambda A, buf: ...)
"""
import importlib.util
import json
import os
import subprocess

import numpy as np

_here = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("e005_audio", os.path.join(_here, "..", "episodes", "005-bulan-ikut-kereta", "build_audio.py"))
B = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(B)
for _k in ("SR", "T", "place", "onepole", "midi", "marimba", "musicbox", "pad", "bass", "shaker", "pluck_bell", "whoosh", "pop", "sparkle", "chime", "nope", "boing", "write_wav"):
    globals()[_k] = getattr(B, _k)

rs = np.random.default_rng(1)

CHORDS = {
    "home": [(48, [60, 64, 67]), (53, [60, 65, 69]), (55, [59, 62, 67]), (48, [60, 64, 67])],
    "inner": [(45, [64, 69, 72]), (41, [65, 69, 72]), (43, [62, 67, 71]), (45, [64, 69, 72])],
    "bright": [(53, [65, 69, 72]), (48, [64, 67, 72]), (50, [65, 69, 74]), (55, [62, 67, 71])],
    "deep": [(45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62]), (45, [57, 60, 64])],
}


def fftfilt(x, lo=0.0, hi=None):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(f)
    if lo > 0:
        m *= 1 / (1 + (lo / np.maximum(f, 1e-3)) ** 4)
    if hi:
        m *= 1 / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(x))


def norm(x):
    return x / (np.abs(x).max() + 1e-9)


def noise(dur, lo, hi, decay=0.0):
    t = T(dur)
    x = fftfilt(rs.standard_normal(len(t)), lo, hi)
    if decay:
        x = x * np.exp(-t * decay)
    return norm(x) * np.clip(t / 0.02, 0, 1) * np.clip((dur - t) / 0.05, 0, 1)


def tone(dur, f0, f1=None, shape="sin"):
    t = T(dur)
    f = f0 if f1 is None else f0 * (f1 / f0) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(np.ones_like(t) * f) / SR
    x = np.sin(ph) if shape == "sin" else np.sign(np.sin(ph))
    return norm(x * np.sin(np.pi * t / dur))


def tick(f=1800):
    t = T(0.06)
    return norm(np.sin(2 * np.pi * f * t) * np.exp(-t * 80))


def click():
    t = T(0.05)
    return norm(noise(0.05, 1500, 8000, decay=120) * 0.6 + np.sin(2 * np.pi * 900 * t) * np.exp(-t * 90))


def thud(f=60):
    t = T(0.5)
    return norm(np.sin(2 * np.pi * f * t) * np.exp(-t * 8) + noise(0.5, 40, 300, decay=10) * 0.5)


def splash(dur=0.8):
    return norm(noise(dur, 400, 9000) * np.exp(-T(dur) * 5))


def drip(f=900):
    t = T(0.12)
    return norm(np.sin(2 * np.pi * np.cumsum(f * (1 + 2.5 * t / 0.12)) / SR) * np.sin(np.pi * t / 0.12))


def bubbles(dur, rate=6):
    buf = np.zeros(int(SR * dur))
    t = T(0.08)
    for at in np.sort(rs.uniform(0, max(0.1, dur - 0.1), int(dur * rate))):
        f = float(rs.uniform(500, 1400))
        x = np.sin(2 * np.pi * np.cumsum(f * (1 + 3 * t)) / SR) * np.exp(-t * 40)
        i = int(at * SR)
        buf[i:i + len(x)] += x[: len(buf) - i] * float(rs.uniform(0.3, 1))
    return norm(buf)


def chirp(f0=3200):
    t = T(0.18)
    f = f0 + 1400 * np.sin(np.pi * t / 0.18)
    return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 0.18))


def birds(buf, a, b, every=1.6, gain=0.03):
    for at in np.arange(a + 0.4, b - 0.3, every):
        place(buf, chirp(float(rs.uniform(2600, 3800))) * gain, float(at + rs.uniform(0, 0.5)), pan=float(rs.uniform(-0.7, 0.7)))


def rumble(dur=2.5):
    return norm(noise(dur, 25, 220) * np.exp(-T(dur) * 1.2))


def yawn():
    t = T(1.2)
    f = 300 - 120 * t / 1.2 + 40 * np.sin(np.pi * t / 1.2)
    return norm((np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + noise(1.2, 300, 2000) * 0.6) * np.sin(np.pi * t / 1.2))


def music(N, sections, outro):
    buf = np.zeros((N, 2))
    beat = 60 / 100
    bar = beat * 4
    arp = [0, 1, 2, 1, 0, 2, 1, 2]
    insts = {"marimba": marimba, "musicbox": musicbox, "pluck": pluck_bell}
    for a, b, chords, inst, *rest in sections:
        gain = rest[0] if rest else 1.0
        ch_list = CHORDS[chords]
        f = insts[inst]
        t0, i = a, 0
        while t0 < b - 0.3:
            root, ch = ch_list[i % 4]
            place(buf, pad([midi(n) for n in ch], max(1.6, min(bar + 0.6, b - t0 + 0.4))) * 0.11 * gain, t0)
            for k in range(8):
                at = t0 + k * beat / 2
                if at < b - 0.1:
                    place(buf, f(midi(ch[arp[k]] + 12)) * 0.1 * gain, at, pan=-0.3 + 0.08 * k)
            place(buf, bass(midi(root - 12), 0.5) * 0.2 * gain, t0)
            t0 += bar
            i += 1
    place(buf, pad([midi(n) for n in (48, 60, 64, 67, 72)], 3.2) * 0.2, outro)
    for k, m in enumerate([72, 76, 79, 84]):
        place(buf, pluck_bell(midi(m), 2.5) * 0.12, outro + 0.05 + k * 0.12, pan=-0.3 + 0.2 * k)
    place(buf, bass(midi(36), 2.0) * 0.3, outro)
    fade = int(1.2 * SR)
    buf[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return buf


def standard_ui(buf, outro, whooshes=(), pops=(), chimes=(), wow=None, jom=None):
    """whooshes: cut times; pops: tag/bubble pop times; chimes: [(t, notes)];
    wow: time of 'Waaah'; jom: (swirl start, flash end) of 'Jom ikut Affan'."""
    for at in whooshes:
        place(buf, whoosh(0.5) * 0.2, at - 0.25)
    if jom:
        place(buf, whoosh(0.9, 300, 6000, rev=True) * 0.25, jom[1] - 0.85)
        place(buf, sparkle(0.6, 22, False, 3) * 0.3, jom[1])
    for at in list(pops) + [outro + 0.3, outro + 0.5, outro + 0.7]:
        place(buf, pop() * 0.22, at, pan=float(rs.uniform(-0.3, 0.3)))
    for at, notes in chimes:
        place(buf, chime(tuple(notes)) * 0.24, at)
    if wow is not None:
        place(buf, boing() * 0.22, wow)
        place(buf, chime((79, 84, 88, 91)) * 0.35, wow + 0.04)
        place(buf, sparkle(1.0, 24, False, 8) * 0.28, wow + 0.08)
    place(buf, sparkle(1.0, 24, False, 9) * 0.3, outro)


def load_narration(here, N):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(here, "audio", "narration.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], check=True, capture_output=True).stdout
    v = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    out = np.zeros(N)
    out[: min(N, len(v))] = v[:N]
    return out


def duck_gain(voice, depth=0.55):
    e = onepole(np.abs(voice), 8)
    talking = np.clip((20 * np.log10(e + 1e-6) + 42) / 12, 0, 1)
    talking = onepole(talking, 2.5)
    return 1 - depth * talking


def build(here, dur, outro, sections, story, ui, seed=1):
    global rs
    rs = np.random.default_rng(seed)
    out = os.path.join(here, "output")
    N = int(SR * dur)
    os.makedirs(os.path.join(out, "stems"), exist_ok=True)
    voice = load_narration(here, N)
    m = music(N, sections, outro) * duck_gain(voice)[:, None]
    sb = np.zeros((N, 2))
    story(globals_ns(), sb)
    sb *= duck_gain(voice, 0.35)[:, None]
    ub = np.zeros((N, 2))
    ui(globals_ns(), ub)
    for name, b in (("music", m), ("story", sb), ("sfx", ub)):
        write_wav(os.path.join(out, "stems", name + ".wav"), b)
    v = np.stack([voice, voice], 1)
    mix = v * 1.0 + m * 0.55 + sb * 0.6 + ub * 0.55
    mix /= max(1.0, np.abs(mix).max() / 0.95)
    pre = os.path.join(out, "stems", "premix.wav")
    write_wav(pre, mix)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
    js = json.loads(r.stderr[r.stderr.rindex("{"):])
    af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:"
          f"measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", pre, "-af", af + ",aresample=48000,alimiter=limit=0.84:level=false:attack=1:release=60", "-c:a", "pcm_s24le", os.path.join(out, "mix.wav")], check=True)
    print("wrote", os.path.join(out, "mix.wav"))


class _NS:
    pass


def globals_ns():
    ns = _NS()
    for k, v in globals().items():
        if not k.startswith("_"):
            setattr(ns, k, v)
    return ns
