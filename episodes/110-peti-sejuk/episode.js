// THE CURIOUS AFFAN — Episode 110: "Macam Mana Peti Sejuk Sejukkan Makanan?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen110, buildGlassFridge, A_FR } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen110();
const gf = buildGlassFridge();
const COLD = { top: '#ffffff', bot: '#3aa8f0' };
const POINT_R = { armR: { reach: [-0.55, 1.15, 0.6], pole: [-1, -0.5, -0.3], point: 1 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_FR;
    const kit = affanKit(K, kitchen, A, 0.3);
    const fr = () => kitchen.fridge.localToWorld(V(0, 1.6, 0.6));
    const o = {
      num: 110, world: kitchen, style: COLD, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kitchen.setDoor(t, 0);
        kitchen.setSweat(t, V(0, -9, 0), 0);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.6, 1.8, A.z + 4.6], [A.x - 0.7, 1.4, A.z - 0.6], [A.x + 0.5, 1.7, A.z + 4.0], [A.x - 0.7, 1.4, A.z - 0.6], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA PETI SEJUK\nSEJUKKAN MAKANAN?', 82], jom: T.jom,
      zoom: () => [fr().add(V(0.6, 0.3, 2.4)), fr()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Peti sejuk tak ada ais pun, tapi dalamnya sejuk!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kitchen.setDoor(t, easeInOut(inv(T.hook[0] + 0.2, T.hook[0] + 1.3, t)));
        kitchen.setSweat(t, V(0, -9, 0), 0);
        kit.set(t, { ...POINT_R, yaw: -0.5, wow: 0.6, brow: 0.9, smile: 0.7, talk: 0 });
        const f = fr();
        camMove(t, T.hook[0], T.q[0], [A.x + 0.4, 1.7, A.z + 4.2], [(A.x + f.x) / 2, 1.4, (A.z + f.z) / 2], [A.x + 0.1, 1.6, A.z + 3.2], [f.x + 0.2, 1.5, f.z], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('ais', 'TAK ADA AIS? 🧊', t, T.hook[0] + 0.3, T.hook[0] + 1.8, COL.GREY);
        K.topTag('sejuk', 'TAPI SEJUK! ❄️', t, T.hook[0] + 1.8, T.q[0] - 0.06, COL.BLUE);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Dalam peti sejuk ada paip berisi cecair khas, yang mengalir berpusing-pusing."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        gf.set(t, { flow: t > T.berpusing - 0.6 ? 1 : 0.15 });
        camMove(t, T.s1[0], T.s2[0], [3.4, 3.2, 5.4], [0, 1.9, -0.3], [2.6, 2.8, 4.6], [0, 2.0, -0.4], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('paip', 'PAIP', scr(V(-0.75, 2.7, -0.98)), t, T.paip, T.s2[0] - 0.06, { bg: COL.GREY }, -20);
        K.pinTag('cecair', 'CECAIR KHAS', scr(V(0.75, 3.0, -0.6)), t, T.cecair, T.s2[0] - 0.06, { bg: COL.BLUE }, 20);
        K.topTag('pusing', 'MENGALIR BERPUSING-PUSING 🔄', t, T.berpusing - 0.2, T.s2[0] - 0.06, COL.TEAL);
        return gf;
      }],
      // "Bila cecair tu bertukar jadi gas di dalam peti, ia sedut haba dari makanan, jadi dalam peti pun sejuk!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        gf.set(t, {
          evapK: easeOut(inv(T.gas - 0.5, T.gas + 0.6, t)),
          heatIn: easeOut(inv(T.sedut - 0.3, T.sedut + 0.4, t)),
          coldK: easeOut(inv(T.sejuk3 - 0.6, T.sejuk3 + 0.3, t)),
        });
        lookCam(V(1.4, 2.4, 5.4), V(0, 2.2, 0), 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('gas', 'CECAIR ➜ GAS', t, T.gas - 0.2, T.sedut - 0.06, COL.BLUE);
        K.topTag('sedut', 'SEDUT HABA DARI MAKANAN 🔥', t, T.sedut, T.sejuk3 - 0.06, COL.ORANGE);
        K.bubble('sejuk3', 'DALAM PETI\nSEJUK!', t, T.sejuk3, T.s3[0] - 0.06, 1300, 120, COLD);
        return gf;
      }],
      // "Haba tu dibawa keluar dan dilepaskan di belakang peti sejuk. Sebab itu belakangnya terasa panas!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        gf.set(t, {
          evapK: 1, coldK: 1, heatIn: 0.6,
          hotK: easeOut(inv(T.dibawa, T.belakang, t)),
          waveK: easeOut(inv(T.belakang, T.belakang + 0.8, t)),
        });
        camMove(t, T.s3[0], T.tahu[0], [4.0, 2.8, -4.8], [0, 2.0, -0.6], [3.4, 2.6, -4.2], [0, 2.0, -0.6], 48);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('keluar', 'HABA DIBAWA KELUAR ➜', t, T.dibawa - 0.2, T.belakang - 0.06, COL.ORANGE);
        K.topTag('belakang', 'DILEPASKAN DI BELAKANG', t, T.belakang, T.panas - 0.06, COL.RED);
        K.bubble('panas', 'BELAKANG\nPANAS! 🔥', t, T.panas - 0.2, T.tahu[0] - 0.06, 1300, 120, { top: '#fff4d0', bot: '#ff5a2a' });
        return gf;
      }],
      // "Tahu tak? Peluh sejukkan badan kita dengan cara yang sama, bila air bertukar jadi wap!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        kitchen.setDoor(t, 0);
        kit.set(t, { yaw: 0.3, smile: 0.6, brow: 0.5, talk: 0 });
        const h = kit.head();
        kitchen.setSweat(t, h, 0.3, { show: easeOut(inv(T.peluh - 0.3, T.peluh + 0.3, t)), evap: easeInOut(inv(T.peluh + 1.6, T.wap + 0.3, t)) });
        lookCam(h.clone().add(V(0.5, 0.1, 2.4)), h.clone().add(V(0, 0.05, 0)), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('peluh', 'PELUH SEJUKKAN BADAN 💦', t, T.peluh, T.wap - 0.8, COL.BLUE);
        K.topTag('wap', 'AIR ➜ WAP, BAWA HABA PERGI!', t, T.wap - 0.8, T.waah - 0.06, COL.TEAL);
        return kitchen;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'PETI SEJUK PINDAHKAN\nHABA KELUAR!', 84],
        tip: [T.tip, 'TUTUP PINTU PETI SEJUK CEPAT!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    gf.set(1.0, { evapK: 1, coldK: 1, heatIn: 1, hotK: 1, waveK: 1 });
    K.lookCam(V(3.0, 2.4, 6.0), V(0, 1.6, -0.3), 50);
    return { world: gf, badge: 'EPISOD 110', title: 'MACAM MANA PETI SEJUK', title2: 'SEJUKKAN MAKANAN?', style2: COLD, size1: 82, size2: 90, y: 250 };
  },
});
