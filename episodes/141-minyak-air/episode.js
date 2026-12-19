// THE CURIOUS AFFAN — Episode 141: "Kenapa Minyak dan Air Tak Bercampur?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen141, buildLab, buildDish, AFF_POS, GLASS_AT, LAB_C } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen141();
const lab = buildLab();
const dish = buildDish();
const OIL = { top: '#fff8d8', bot: '#f0a800' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys } = K;
    const A = AFF_POS;
    const kit = affanKit(K, kitchen, A, 0.15);
    const g = GLASS_AT;
    const o = {
      num: 141, world: kitchen, style: OIL, head: kit.head, close: (d = 3.0) => kit.close(d),
      set: (t, p = {}) => {
        kitchen.set(t, { mix: 0 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [1.2, 2.6, 5.6], [0.9, 1.75, -1.0], [1.05, 2.5, 5.0], [0.9, 1.75, -1.0], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA MINYAK DAN AIR\nTAK BERCAMPUR?', 84], jom: T.jom,
      zoom: () => [g.clone().add(V(0.05, 0.35, 0.6)), g.clone().add(V(0, 0.2, 0))],
    });
    // Affan holds the spoon with his right hand while stirring
    const stirPose = (t, base, stir) => {
      kit.set(t, base);
      if (stir <= 0.01) return;
      const tgt = kitchen.spoonTop();
      kit.set(t, { ...base, armR: { reach: kitchen.aff.toTorso(tgt), pole: [-1, -0.6, -0.3] } });
    };
    const labCam = (t, a, b, z0, z1, y0 = 0, y1 = 0) => camMove(t, a, b, [0.2, LAB_C.y + y0, z0], [0, LAB_C.y + y0, 0], [0.1, LAB_C.y + y1, z1], [0, LAB_C.y + y1, 0], 46);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Affan kacau minyak dan air, tapi tak bercampur!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const stir = t > T.kacau - 0.2 && t < T.tapi ? 1 : 0;
        const mix = easeInOut(inv(T.kacau, T.minyak0 + 0.6, t));
        const rise = easeInOut(inv(T.tapi + 0.1, T.q[0] - 0.2, t));
        kitchen.set(t, { mix, rise, stir });
        stirPose(t, { yaw: -0.25, smile: 0.9, brow: 0.6, talk: 0, wow: keys(t, [[T.bercampur0, 0], [T.bercampur0 + 0.2, 0.8], [T.q[0], 0.8]]) }, stir);
        camMove(t, T.hook[0], T.q[0], [g.x - 0.75, g.y + 0.75, g.z + 2.6], [g.x + 0.3, g.y + 0.4, g.z], [g.x - 0.65, g.y + 0.65, g.z + 2.35], [g.x + 0.3, g.y + 0.38, g.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('kacau', 'KACAU! 🥄', t, T.kacau - 0.1, T.tapi - 0.06, COL.BLUE);
        K.pinTag('minyak0', 'MINYAK', scr(kitchen.oilAt().add(V(0.3, 0.05, 0))), t, T.hook[0] + 0.1, T.kacau - 0.06, { bg: COL.GOLD }, 0);
        K.pinTag('air0', 'AIR', scr(kitchen.waterAt().add(V(0.3, -0.05, 0))), t, T.hook[0] + 0.3, T.kacau - 0.06, { bg: COL.BLUE }, 0);
        K.topTag('campur', 'TAK BERCAMPUR! 😲', t, T.bercampur0 - 0.1, T.q[0] - 0.06, COL.ORANGE);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Air terdiri daripada zarah kecil yang suka berpegang sesama sendiri."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        lab.set(t, { linkK: easeOut(inv(T.berpegang - 0.2, T.berpegang + 0.4, t)), oilK: 0 });
        labCam(t, T.s1[0], T.s2[0], 9.5, 6.6);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('air1', 'DALAM AIR 💧', t, T.s1[0] + 0.05, T.zarah1 - 0.06, COL.BLUE);
        K.topTag('zarah1', 'ZARAH KECIL 🔍', t, T.zarah1, T.berpegang - 0.06, COL.PURPLE);
        K.pinTag('zarahair', 'ZARAH AIR', scr(lab.wAt(14).add(V(0, 0.5, 0))), t, T.zarah1 + 0.3, T.s2[0] - 0.06, { bg: COL.BLUE }, 0);
        K.topTag('pegang', 'SUKA BERPEGANG! 🤝', t, T.berpegang, T.s2[0] - 0.06, COL.GREEN);
        return lab;
      }],
      // "Zarah minyak lain jenis, jadi zarah air berkumpul sesama air dan tolak minyak ke tepi!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        lab.set(t, {
          oilK: 1,
          mixIn: easeInOut(inv(T.zarah2 - 0.1, T.lain + 0.4, t)),
          gather: easeInOut(inv(T.berkumpul - 0.4, T.tepi + 0.2, t)),
        });
        labCam(t, T.s2[0], T.s3[0], 8.4, 9.4);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('zminyak', 'ZARAH MINYAK', scr(lab.oAt(6).add(V(0, 0.5, 0))), t, T.zarah2 + 0.5, T.jadi2 - 0.06, { bg: COL.GOLD }, 0);
        K.topTag('lain', 'LAIN JENIS!', t, T.lain - 0.1, T.jadi2 - 0.06, COL.ORANGE);
        K.topTag('kumpul', 'ZARAH AIR BERKUMPUL 🤝', t, T.jadi2 + 0.2, T.tolak - 0.06, COL.BLUE);
        K.topTag('tolak', 'TOLAK MINYAK KE TEPI! 👐', t, T.tolak, T.s3[0] - 0.06, COL.RED);
        return lab;
      }],
      // "Minyak lebih ringan daripada air,"
      [T.s3[0] - 0.04, T.jadi3 - 0.04, (t) => {
        const fl = easeInOut(inv(T.s3[0] + 0.2, T.jadi3 - 0.3, t));
        lab.set(t, { oilK: 1, mixIn: 1, gather: 1, float: fl, arrowK: easeOut(inv(T.ringan - 0.3, T.ringan + 0.1, t)) * (1 - inv(T.jadi3 - 0.6, T.jadi3 - 0.2, t)) });
        labCam(t, T.s3[0], T.jadi3, 9.6, 9.0, 0.2, 0.5);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('ringan', 'MINYAK LEBIH RINGAN ⬆️', t, T.ringan - 0.3, T.jadi3 - 0.06, COL.GOLD);
        return lab;
      }],
      // "jadi minyak terapung di atas!"
      [T.jadi3 - 0.04, T.tahu[0] - 0.04, (t) => {
        kitchen.set(t, { mix: 0 });
        kit.set(t, { yaw: -0.25, smile: 1, brow: 0.6, talk: 0 });
        camMove(t, T.jadi3, T.tahu[0], [g.x - 0.35, g.y + 0.42, g.z + 1.2], [g.x, g.y + 0.24, g.z], [g.x - 0.28, g.y + 0.36, g.z + 0.92], [g.x, g.y + 0.24, g.z], 46);
        K.flash(1 - inv(T.jadi3 - 0.04, T.jadi3 + 0.2, t));
        K.pinTag('terapung', 'MINYAK TERAPUNG ⬆️', scr(kitchen.oilAt().add(V(0, 0.12, 0))), t, T.terapung - 0.1, T.tahu[0] - 0.06, { bg: COL.GOLD }, -60);
        K.pinTag('air3', 'AIR 💧', scr(kitchen.waterAt().add(V(0, -0.02, 0))), t, T.atas - 0.2, T.tahu[0] - 0.06, { bg: COL.BLUE }, 0);
        return kitchen;
      }],
      // "Tahu tak? Sebab itu kita guna sabun untuk cuci pinggan berminyak!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const sk = easeInOut(inv(T.guna - 0.2, T.sabun + 0.2, t));
        dish.set(t, { spongeK: sk, scrub: sk, foamK: easeOut(inv(T.sabun, T.sabun + 0.6, t)), clean: easeInOut(inv(T.cuci, T.waah - 0.3, t)) });
        camMove(t, T.tahu[0], T.waah, [0.0, 3.6, 5.8], [-0.4, 0.55, 0], [0.0, 3.4, 5.2], [-0.35, 0.55, 0.05], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.sebab - 0.06, COL.ORANGE);
        K.pinTag('pinggan', 'PINGGAN BERMINYAK 🍽️', scr(dish.plateAt().add(V(0.2, 0.2, -1.2))), t, T.sebab, T.sabun - 0.06, { bg: COL.GOLD }, 0);
        K.pinTag('sabun', 'SABUN 🧼', scr(dish.bottleAt().add(V(0, 0.35, 0))), t, T.sabun - 0.1, T.waah - 0.06, { bg: COL.GREEN }, -40);
        K.topTag('cuci', 'CUCI PINGGAN BERMINYAK ✨', t, T.cuci - 0.1, T.waah - 0.06, COL.BLUE, 300);
        return dish;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'ZARAH AIR HANYA SUKA\nBERPEGANG DENGAN AIR!', 80],
        tip: [T.tip, 'JANGAN BUANG MINYAK MASAK KE DALAM SINKI, YA! 🚫'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const kit = affanKit(K, kitchen, AFF_POS, 0.15);
    kitchen.set(2.0, { mix: 0 });
    kit.set(2.0, { yaw: -0.3, smile: 1, brow: 0.8, wow: 0.5, talk: 0, blink: 0 });
    const g = GLASS_AT;
    K.lookCam(V(g.x - 0.75, g.y + 0.55, g.z + 3.3), V(g.x + 0.38, g.y + 0.62, g.z), 46);
    return {
      world: kitchen, badge: 'EPISOD 141', title: 'KENAPA MINYAK DAN', title2: 'AIR TAK BERCAMPUR?', style2: OIL, size1: 90, size2: 92, y: 250,
      after: (K2) => {
        K2.tagAt('thM', 'MINYAK', K2.scr(kitchen.oilAt()).x - 120, K2.scr(kitchen.oilAt()).y, 0, -1, 9, COL.GOLD);
        K2.tagAt('thA', 'AIR', K2.scr(kitchen.waterAt()).x - 110, K2.scr(kitchen.waterAt()).y, 0, -1, 9, COL.BLUE);
      },
    };
  },
});
