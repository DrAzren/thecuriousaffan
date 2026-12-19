// THE CURIOUS AFFAN — Episode 151: "Kenapa Kipas Buat Kita Rasa Sejuk?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom151, buildSkin151, A_SOFA } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom151();
const sk = buildSkin151();
const COOL = { top: '#ffffff', bot: '#3fa2ff' };
const SEATED = { legL: { x: -1.5, knee: 1.45 }, legR: { x: -1.5, knee: 1.45 } };

// fan speed over the episode (0 off .. 1 full); the blade angle is its integral
const ramp = (a, b, t) => Math.max(0, Math.min(1, (t - a) / (b - a)));
function spinAt(t) {
  if (t < T.duduk - 0.1) return 0;
  if (t < T.s1[0] - 0.04) return ramp(T.duduk - 0.1, T.duduk + 0.6, t);
  if (t < T.s2[0] - 0.04) return 0; // s1: fan off while we look at the warm layer
  if (t < T.tip + 0.8) return ramp(T.s2[0] - 0.04, T.s2[0] + 0.5, t);
  return 1 - ramp(T.tip + 0.8, T.tip + 2.0, t);
}
function phaseAt(t) {
  let p = 0;
  for (let x = 0; x < t; x += 0.02) p += spinAt(x) * 0.02 * 24;
  return p;
}

// warm orange edges over the picture (a hot day)
function heatTint(K, k) {
  if (k <= 0.01) return;
  const g = K.ov.g;
  const gr = g.createRadialGradient(K.W / 2, K.H / 2, K.H * 0.22, K.W / 2, K.H / 2, K.H * 0.6);
  gr.addColorStop(0, 'rgba(255,170,80,0)');
  gr.addColorStop(1, `rgba(255,120,40,${0.6 * k})`);
  g.save();
  g.fillStyle = gr;
  g.fillRect(0, 0, K.W, K.H);
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_SOFA;
    const kit = affanKit(K, room, A, 0.25);
    const roomAt = (t, p = {}) => {
      const spin = spinAt(t);
      room.set(t, { spin, phase: phaseAt(t), windK: (t > T.q[0] - 0.1 && t < T.s1[0] ? 0.35 : 0.75) * spin, sweatK: 0, ...p });
    };
    const o = {
      num: 151, world: room, style: COOL, head: kit.head, d: 3.6,
      close: (d = 3.6) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.3, 0.3, d + 2.2)), h.clone().add(V(0, -0.35, 0)), 48);
      },
      set: (t, p = {}) => {
        kit.set(t, { ...SEATED, ...p });
        roomAt(t, { sweatK: t < T.hook[0] ? 1 : 0 });
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 2.6, 3.0, A.z + 7.6], [A.x + 0.9, 1.5, A.z], [A.x + 2.2, 2.8, A.z + 6.6], [A.x + 0.9, 1.5, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KIPAS BUAT\nKITA RASA SEJUK?', 88], jom: T.jom,
      zoom: () => [kit.head().add(V(0, -0.9, 1.0)), kit.head().add(V(0, -1.2, 0))],
    });
    // the Affan + fan two-shot
    const twoShot = (t, a, b, z = 0) => camMove(t, a, b, [A.x + 0.5, 3.1, A.z + 9.0 - z], [A.x + 0.95, 2.0, A.z + 0.3], [A.x + 0.6, 3.0, A.z + 8.2 - z], [A.x + 0.95, 2.0, A.z + 0.3], 54);
    const FANNING = (t) => ({ armR: { reach: [-0.42, 1.25, 0.72], pole: [-1, -0.6, -0.2], wz: Math.sin(t * 18) * 0.5, wy: -0.6 } });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Panas! Affan duduk depan kipas, terus rasa sejuk!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const cool = easeOut(inv(T.sejuk1 - 0.6, T.sejuk1 + 0.2, t));
        const hot = t < T.duduk + 0.6;
        kit.set(t, {
          ...SEATED, ...(hot ? FANNING(t) : {}),
          brow: hot ? -0.4 : 0.6 * cool, smile: hot ? 0.15 : 0.4 + 0.6 * cool, headPitch: -0.12 * cool,
          blink: cool > 0.5 && t < T.sejuk1 + 0.5 ? 0.85 : K.blinkAt(t, 1),
        });
        roomAt(t, { sweatK: 1 - cool, heat: 0 });
        twoShot(t, T.hook[0], T.q[0]);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        heatTint(K, 0.9 * (1 - cool));
        K.topTag('panas', 'PANAS! 🥵', t, T.hook[0] + 0.05, T.duduk - 0.06, COL.RED);
        K.topTag('depan', 'DEPAN KIPAS 🌀', t, T.duduk, T.sejuk1 - 0.36, COL.BLUE);
        K.topTag('sejuk', 'TERUS RASA SEJUK! 😌', t, T.sejuk1 - 0.3, T.q[0] - 0.06, COL.TEAL);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Badan kita sentiasa panas, dan ada lapisan udara hangat di sekeliling kulit."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const heat = easeOut(inv(T.panas2 - 0.6, T.panas2 + 0.3, t));
        kit.set(t, { ...SEATED, brow: 0.2, smile: 0.7, armL: { reach: [0.62, 0.55, 0.35], pole: [1, -0.5, -0.4] }, armR: { reach: [-0.62, 0.55, 0.35], pole: [-1, -0.5, -0.4] } });
        roomAt(t, { heat });
        const h = kit.head();
        const k = easeInOut(inv(T.s1[0], T.s2[0], t));
        lookCam(h.clone().add(V(0.5, -0.5, 7.4 - 0.6 * k)), h.clone().add(V(0.1, -1.05, 0)), 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('panas2', 'BADAN SENTIASA PANAS 🔥', t, T.s1[0] + 0.1, T.lapisan - 0.06, COL.RED);
        K.topTag('lapisan', 'LAPISAN UDARA HANGAT ♨️', t, T.lapisan, T.s2[0] - 0.06, COL.ORANGE);
        K.pinTag('kulit', 'DI SEKELILING KULIT', scr(h.clone().add(V(0.9, -1.5, 0.6))), t, T.kulit - 0.1, T.s2[0] - 0.06, { bg: COL.ORANGE }, 0);
        return room;
      }],
      // "Angin kipas meniup udara hangat itu pergi, dan bawa udara baru!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const blow = easeInOut(inv(T.meniup - 0.3, T.pergi, t));
        kit.set(t, { ...SEATED, brow: 0.4, smile: 0.6 + 0.4 * blow, headPitch: -0.08 * blow });
        roomAt(t, { heat: 1, blow, freshK: easeOut(inv(T.bawa - 0.3, T.bawa + 0.4, t)) });
        twoShot(t, T.s2[0], T.s3[0], 0.4);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('angin', 'ANGIN KIPAS 🌀', t, T.s2[0] + 0.1, T.meniup - 0.06, COL.BLUE);
        K.topTag('tiup', 'UDARA HANGAT DITIUP PERGI 💨', t, T.meniup, T.bawa - 0.06, COL.ORANGE);
        K.topTag('baru', 'BAWA UDARA BARU ✨', t, T.bawa, T.s3[0] - 0.06, COL.TEAL);
        return room;
      }],
      // "Angin juga buat peluh menyejat lebih cepat, dan itu bawa haba dari kulit!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const evap = easeOut(inv(T.menyejat - 0.2, T.menyejat + 0.5, t));
        const heat = easeOut(inv(T.bawa3 - 0.3, T.haba + 0.2, t));
        sk.set(t, { sweat: easeOut(inv(T.s3[0] - 0.1, T.peluh, t)), evap, wind: 1, heat, warmK: 1 - 0.8 * easeInOut(inv(T.haba, T.s3[1] + 0.2, t)) });
        const k = easeInOut(inv(T.s3[0], T.tahu[0], t));
        lookCam(V(0.3, 2.9 - 0.2 * k, 4.6 - 0.4 * k), V(0, 0.55, 0), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('angin3', 'ANGIN 💨', t, T.s3[0] + 0.1, T.menyejat - 0.06, COL.BLUE);
        K.pinTag('peluh', 'PELUH 💧', scr(sk.drop(3).add(V(0, 0.3, 0))), t, T.peluh - 0.1, T.menyejat + 0.6, { bg: COL.TEAL }, -60);
        K.topTag('sejat', 'MENYEJAT LEBIH CEPAT! ☁️', t, T.menyejat, T.bawa3 - 0.06, COL.PURPLE);
        K.topTag('haba', 'BAWA HABA DARI KULIT 🔥', t, T.bawa3, T.tahu[0] - 0.06, COL.RED);
        return sk;
      }],
      // "Tahu tak? Kipas tak sejukkan bilik pun,"
      [T.tahu[0] - 0.04, T.cuma - 0.04, (t) => {
        kit.set(t, { ...SEATED, smile: 0.9 });
        roomAt(t, { heat: 0 });
        const m = room.thermo();
        const k = easeInOut(inv(T.tahu[0], T.cuma, t));
        lookCam(m.clone().add(V(1.2 - 0.15 * k, 0.1, 3.4 - 0.4 * k)), m.clone().add(V(0.1, -0.2, 0)), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.kipas2 - 0.06, COL.ORANGE);
        K.topTag('bilik', 'KIPAS TAK SEJUKKAN BILIK ❌', t, T.kipas2, T.cuma - 0.06, COL.RED);
        K.pinTag('suhu', 'SUHU BILIK SAMA 🌡️', scr(room.thermoMark().add(V(0.8, 0, 0))), t, T.bilik, T.cuma - 0.06, { bg: COL.BLUE }, 0);
        return room;
      }],
      // "ia cuma sejukkan badan kita!"
      [T.cuma - 0.04, T.waah - 0.04, (t) => {
        kit.set(t, { ...SEATED, smile: 1, brow: 0.5, headPitch: -0.1 });
        roomAt(t, { heat: 0.7, blow: 1, freshK: 1 });
        const h = kit.head();
        lookCam(h.clone().add(V(1.2, -0.4, 6.4)), h.clone().add(V(0.5, -0.95, 0)), 48);
        K.flash(1 - inv(T.cuma - 0.04, T.cuma + 0.2, t));
        K.topTag('badan', 'CUMA SEJUKKAN BADAN KITA! 😌', t, T.cuma, T.waah - 0.06, COL.TEAL);
        return room;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KIPAS BANTU BUANG HABA\nDARI BADAN KITA!', 84],
        tip: [T.tip, 'TUTUP KIPAS BILA KELUAR DARI BILIK, YA!', { ...POINT }, (t) => twoShot(t, T.tip, T.apa, 0.6)],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const kit = affanKit(K, room, A_SOFA, 0.25);
    kit.set(T.cuma + 0.5, { ...SEATED, smile: 1, brow: 0.5, headPitch: -0.1 });
    room.set(T.cuma + 0.5, { spin: 1, phase: 3.3, windK: 0.8, heat: 0.7, blow: 1, freshK: 1 });
    const A = A_SOFA;
    K.lookCam(V(A.x + 0.7, 3.4, A.z + 7.0), V(A.x + 0.9, 2.7, A.z + 0.3), 54);
    return { world: room, badge: 'EPISOD 151', title: 'KENAPA KIPAS BUAT', title2: 'KITA RASA SEJUK?', style2: COOL, size1: 96, size2: 100, y: 250 };
  },
});
