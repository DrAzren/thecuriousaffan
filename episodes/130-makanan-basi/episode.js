// THE CURIOUS AFFAN — Episode 130: "Kenapa Makanan Boleh Basi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen130, buildMicro130, buildFridge130, A_K, BOWL_AT, BIN_AT, MC } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen130();
const micro = buildMicro130();
const fridge = buildFridge130();
const STALE = { top: '#f6ffe0', bot: '#7ac23a' };
const COLD = { top: '#ffffff', bot: '#3aa8f0' };
const NOSE = { armR: { reach: [-0.02, 1.66, 0.6], pole: [-1, -0.6, -0.2], wx: -0.3 } };
const PUSH = { armR: { reach: [-0.75, 0.95, 0.55], pole: [-1, -0.4, -0.3], wx: 0.2 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, POSES } = K;
    const A = A_K;
    const kit = affanKit(K, kitchen, A, -0.25);
    const B = BOWL_AT.clone().add(V(0, 0.25, 0));
    // the bowl through the whole episode: yesterday's rice (a little stale and
    // smelly) at the start; pushed off the counter into the bin for the tip
    const bowlState = (t) => {
      const th = T.tip + 0.6;
      return {
        stale: t > T.waah ? 0.85 : 0.25, slime: t > T.waah ? 0.6 : 0, stink: 1,
        slide: easeInOut(inv(th, th + 0.6, t)), tip: easeInOut(inv(th + 0.5, th + 0.9, t)),
        throwK: inv(th + 0.75, th + 1.35, t), lidK: easeOut(inv(th + 0.2, th + 0.6, t)) * (1 - easeInOut(inv(th + 1.4, th + 1.7, t))),
      };
    };
    const o = {
      num: 130, world: kitchen, style: STALE, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kitchen.set(t, bowlState(t));
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.2, 1.75, A.z + 4.6], [A.x - 0.6, 1.2, A.z - 0.6], [A.x - 0.3, 1.65, A.z + 3.9], [A.x - 0.6, 1.2, A.z - 0.6], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA MAKANAN\nBOLEH BASI?', 92], jom: [T.jom[0], T.s1[0] - 0.04],
      zoom: () => [B.clone().add(V(0.1, 0.35, 0.9)), B.clone()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Nasi semalam berbau masam!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const pinch = easeOut(inv(T.berbau - 0.2, T.berbau + 0.2, t));
        kitchen.set(t, bowlState(t));
        kit.set(t, { ...(pinch > 0.5 ? NOSE : {}), brow: -0.4 * pinch, smile: 0.9 - 0.8 * pinch, blink: 0.45 * pinch, headYaw: -0.25, talk: 0 });
        const h = kit.head();
        const mx = (B.x + h.x) / 2, my = (B.y + h.y) / 2;
        camMove(t, T.hook[0], T.q[0], [mx + 0.15, my + 0.3, 3.4], [mx, my - 0.05, -0.2], [mx + 0.1, my + 0.25, 3.0], [mx, my - 0.05, -0.2], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('nasi', 'NASI SEMALAM 🍚', scr(B.clone().add(V(0, -0.2, 0.3))), t, T.nasi + 0.05, T.q[0] - 0.06, { bg: COL.BLUE }, 120);
        K.topTag('bau', 'BERBAU MASAM! 🤢', t, T.berbau, T.q[0] - 0.06, COL.GREEN);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Di sekeliling kita, ada ..." — tiny specks all round; a magnifier slides over the bowl
      [T.s1[0] - 0.04, T.kuman - 0.04, (t) => {
        kitchen.set(t, { ...bowlState(t), speck: easeOut(inv(T.s1[0], T.s1[0] + 0.6, t)), magK: easeOut(inv(T.s1[0] + 0.5, T.kuman - 0.2, t)) });
        kit.set(t, { lookX: -0.4, lookY: 0.2, headYaw: -0.2, brow: 0.5, smile: 0.8 });
        camMove(t, T.s1[0], T.kuman, [A.x - 0.35, 1.85, A.z + 3.4], [A.x - 0.6, 1.35, A.z - 0.6], [B.x + 0.4, B.y + 0.45, B.z + 1.9], [B.x, B.y + 0.1, B.z], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('keliling', 'DI SEKELILING KITA 👀', t, T.s1[0] + 0.1, T.kuman - 0.06, COL.TEAL);
        return kitchen;
      }],
      // "... kuman yang sangat kecil, namanya bakteria."
      [T.kuman - 0.04, T.s2[0] - 0.04, (t) => {
        micro.set(t, { roamK: easeOut(inv(T.kuman, T.kuman + 0.8, t)), gen: 0 });
        camMove(t, T.kuman, T.s2[0], [0.6, 2.2, 9.5], [0, 1.6, 0], [0.3, 2.0, 7.8], [0, 1.6, 0], 50);
        K.flash(1 - inv(T.kuman - 0.04, T.kuman + 0.25, t));
        K.ov.swirl(t, K.W / 2, 900, 1 - inv(T.kuman - 0.04, T.kuman + 0.5, t));
        K.topTag('kecil', 'KUMAN SANGAT KECIL 🔬', t, T.kuman + 0.1, T.bakteria - 0.06, COL.PURPLE);
        K.bubble('bakteria', 'BAKTERIA!', t, T.bakteria, T.s2[0] - 0.06, 430, 130, STALE);
        return micro;
      }],
      // "Bila makanan dibiarkan lama," — the clock spins over the bowl
      [T.s2[0] - 0.04, T.bakteria2 - 0.04, (t) => {
        kitchen.set(t, { ...bowlState(t), clockT: 3.0 * easeInOut(inv(T.dibiarkan - 0.2, T.bakteria2, t)) });
        kit.set(t, {});
        camMove(t, T.s2[0], T.bakteria2, [B.x - 0.2, B.y + 0.3, B.z + 2.6], [B.x - 0.3, B.y + 0.35, B.z - 2], [B.x - 0.25, B.y + 0.3, B.z + 2.3], [B.x - 0.35, B.y + 0.4, B.z - 2], 52);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('lama', 'DIBIARKAN LAMA ⏰', t, T.dibiarkan - 0.1, T.bakteria2 - 0.06, COL.ORANGE);
        return kitchen;
      }],
      // "bakteria makan dan membiak dengan cepat!" — 1 -> 2 -> 4 -> 8
      [T.bakteria2 - 0.04, T.s3[0] - 0.04, (t) => {
        const gen = 3 * inv(T.membiak, T.s3[0] - 0.35, t);
        micro.set(t, { gen, chomp: inv(T.makan - 0.2, T.makan, t) * (1 - inv(T.membiak - 0.1, T.membiak + 0.1, t)), bite: easeOut(inv(T.makan, T.membiak, t)) });
        const z = 4.6 + 4.4 * easeInOut(inv(T.membiak - 0.2, T.cepat + 0.2, t));
        lookCam(V(MC.x + 0.4, MC.y + 0.3, MC.z + z), V(MC.x, MC.y - 0.15, MC.z), 50);
        K.flash(1 - inv(T.bakteria2 - 0.04, T.bakteria2 + 0.22, t));
        K.topTag('makan', 'BAKTERIA MAKAN 😋', t, T.makan - 0.1, T.membiak - 0.06, COL.GREEN);
        K.topTag('biak', 'MEMBIAK DENGAN CEPAT! ⚡', t, T.membiak, T.s3[0] - 0.06, COL.ORANGE);
        const n = gen < 0.6 ? 1 : gen < 1.6 ? 2 : gen < 2.6 ? 4 : 8;
        const ends = { 1: T.membiak + 0.05, 2: T.membiak + 0.05, 4: T.membiak + 0.05, 8: T.membiak + 0.05 };
        void ends;
        if (t > T.membiak) K.tagAt('n' + n, ['1', '1 ➜ 2', '1 ➜ 2 ➜ 4', '1 ➜ 2 ➜ 4 ➜ 8'][[1, 2, 4, 8].indexOf(n)], K.W / 2, 1290, t, T.membiak, T.s3[0] - 0.06, COL.PURPLE);
        return micro;
      }],
      // "Makanan jadi berbau, berlendir dan rasa masam."
      [T.s3[0] - 0.04, T.itulah - 0.04, (t) => {
        const st = bowlState(t);
        kitchen.set(t, { ...st, stale: 0.25 + 0.6 * easeInOut(inv(T.s3[0], T.berlendir, t)), stink: 1, slime: easeOut(inv(T.berlendir - 0.1, T.berlendir + 0.5, t)) });
        kit.set(t, {});
        camMove(t, T.s3[0], T.itulah, [B.x + 0.25, B.y + 0.6, B.z + 1.25], [B.x, B.y + 0.05, B.z], [B.x + 0.15, B.y + 0.5, B.z + 1.0], [B.x, B.y + 0.1, B.z], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('bau2', 'BERBAU 🤢', t, T.berbau2 - 0.1, T.itulah - 0.06, COL.GREEN, 330);
        K.topTag('lendir', 'BERLENDIR 💧', t, T.berlendir - 0.05, T.itulah - 0.06, COL.TEAL, 430);
        K.topTag('masam', 'RASA MASAM 😖', t, T.masam2 - 0.05, T.itulah - 0.06, COL.ORANGE, 530);
        return kitchen;
      }],
      // "Itulah basi!"
      [T.itulah - 0.04, T.tahu[0] - 0.04, (t) => {
        kitchen.set(t, { ...bowlState(t), stale: 0.85, slime: 0.6 });
        kit.set(t, { ...NOSE, wow: 0.5, brow: -0.6, smile: 0.1, headYaw: -0.3, talk: 0, blink: 0.3 });
        const h = kit.head();
        lookCam(V((B.x + h.x) / 2 + 0.3, (B.y + h.y) / 2 + 0.25, 3.0), V((B.x + h.x) / 2 + 0.2, (B.y + h.y) / 2, -0.2), 50);
        K.flash(1 - inv(T.itulah - 0.04, T.itulah + 0.22, t));
        K.bubble('basi', 'ITULAH BASI! 🤢', t, T.itulah, T.tahu[0] - 0.06, 430, 120, STALE);
        return kitchen;
      }],
      // "Tahu tak? Peti sejuk melambatkan bakteria, sebab itu makanan tahan lebih lama!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        fridge.set(t, { cold: 1, sleep: easeInOut(inv(T.melambatkan - 0.2, T.melambatkan + 0.9, t)) });
        camMove(t, T.tahu[0], T.waah, [0.35, 2.45, 3.4], [0, 1.85, -0.3], [0.2, 2.2, 2.75], [0, 1.8, -0.3], 52);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.peti - 0.06, COL.ORANGE);
        K.topTag('peti', 'PETI SEJUK ❄️', t, T.peti, T.melambatkan - 0.06, COL.BLUE);
        K.topTag('lambat', 'MELAMBATKAN BAKTERIA 😴', t, T.melambatkan, T.waah - 0.06, COL.BLUE);
        K.bubble('tahan', 'TAHAN\nLEBIH LAMA!', t, T.tahan, T.waah - 0.06, 1170, 104, COLD);
        return fridge;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'MAKANAN BASI\nSEBAB BAKTERIA!', 88],
        tip: [T.tip, 'JANGAN MAKAN MAKANAN BASI! 🚫', { ...POSES.wagR(0), brow: -0.2 }, (t) => {
          // Affan wags a finger, then pushes the bowl away; the rice goes into the bin
          const push = inv(T.tip + 0.45, T.tip + 0.7, t) * (1 - inv(T.tip + 1.5, T.tip + 1.8, t));
          kit.set(t, { ...(push > 0 ? PUSH : POSES.wagR(t)), brow: -0.2, smile: 0.8 });
          kitchen.set(t, bowlState(t));
          lookCam(V(0.3, 1.85, 5.7), V(0.25, 1.0, 0.0), 50);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    micro.set(18.0, { gen: 3.0, roamK: 0 });
    K.lookCam(V(MC.x + 0.3, MC.y + 0.1, MC.z + 9.0), V(MC.x, MC.y - 0.5, MC.z), 50);
    return { world: micro, badge: 'EPISOD 130', title: 'KENAPA MAKANAN', title2: 'BOLEH BASI?', style2: STALE, size1: 100, size2: 120, y: 250 };
  },
});
void BIN_AT;
