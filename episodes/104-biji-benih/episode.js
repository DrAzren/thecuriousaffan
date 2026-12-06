// THE CURIOUS AFFAN — Episode 104: "Macam Mana Biji Benih Jadi Pokok?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark104, buildSoil, buildLotus, A_PK } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const park = buildPark104();
const soil = buildSoil();
const lotus = buildLotus();
const SPROUT = { top: '#f4ffe0', bot: '#3fae4a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, park, A, 0.15);
    const potTop = () => park.pot.localToWorld(V(0, 0.6, 0));
    const o = {
      num: 104, world: park, style: SPROUT, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        park.sprout.set({ grow: 1, hook: 0, open: 1, h: 0.7 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.2, 2.6, A.z + 7.2], [A.x - 0.6, 1.4, A.z], [A.x - 0.1, 2.4, A.z + 6.2], [A.x - 0.6, 1.5, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA BIJI BENIH\nJADI POKOK?', 84], jom: T.jom,
      zoom: () => [potTop().add(V(0.2, 0.6, 1.8)), potTop().add(V(0, 0.3, 0))],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Affan tanam biji kacang, keluar tunas hijau!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const g = easeOut(inv(T.hook[0] + 1.0, T.hook[1], t));
        park.sprout.set({ grow: Math.max(0.02, g), hook: 1 - g, open: g, h: 0.7 });
        kit.set(t, { ...POINT, yaw: -0.4, wow: 0.6, brow: 0.8, smile: 1, talk: 0 });
        const p = potTop();
        lookCam(p.clone().add(V(0.6, 0.9, 2.6)), p.clone().add(V(0, 0.35, 0)), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('tunas', 'TUNAS HIJAU!', scr(p.clone().add(V(0, 1.0, 0))), t, T.hook[0] + 1.4, T.q[0] - 0.06, { bg: COL.GREEN }, -30);
        return park;
      }],
      ...intro.slice(2).map(asShot),
      // "Dalam biji benih ada anak pokok yang sedang tidur, dan bekal makanannya."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        soil.set(t, { cut: 1 });
        soil.seed.root.scale.setScalar(1.0);
        soil.seed.root.rotation.y = 0;
        const c = soil.g.localToWorld(V(0, 0, 0));
        lookCam(c.clone().add(V(0, 0.2, 4.6)), c.clone().add(V(0, -0.2, 0)), 44);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('anak', 'ANAK POKOK TIDUR 💤', scr(c.clone().add(V(0, 0.75, 0))), t, T.anak, T.s2[0] - 0.06, { bg: COL.GREEN }, -20);
        K.pinTag('bekal', 'BEKAL MAKANAN', scr(c.clone().add(V(0.25, -0.5, 0))), t, T.bekal - 0.1, T.s2[0] - 0.06, { bg: COL.GOLD }, 20);
        return soil;
      }],
      // "Bila dapat air dan suhu yang sesuai, biji benih kembang dan kulitnya pecah. Akar keluar dulu, menjalar ke bawah!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        soil.seed.root.scale.setScalar(0.5);
        soil.seed.root.rotation.y = 0;
        soil.set(t, {
          water: t < T.kembang + 0.6 ? 1 : 0,
          swell: easeOut(inv(T.kembang - 0.3, T.kembang + 0.8, t)),
          split: easeOut(inv(T.pecah - 0.1, T.pecah + 0.5, t)),
          root: easeOut(inv(T.akar, T.s3[0], t)),
        });
        lookCam(V(0, -0.6, 6.2), V(0, -1.3, 0.6), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('air', 'AIR + SUHU SESUAI', t, T.s2[0] + 0.3, T.kembang - 0.06, COL.BLUE);
        K.topTag('kembang', 'BIJI KEMBANG...', t, T.kembang, T.pecah - 0.06, COL.GOLD);
        K.topTag('pecah', 'KULIT PECAH!', t, T.pecah, T.akar - 0.06, COL.RED);
        K.topTag('akar', 'AKAR KELUAR DULU ⬇️', t, T.akar, T.s3[0] - 0.06, COL.BROWN);
        return soil;
      }],
      // "Kemudian pucuk tumbuh ke atas cari cahaya matahari, dan daun pertama pun terbuka!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const g = easeInOut(inv(T.s3[0] + 0.2, T.daun - 0.2, t));
        soil.seed.root.scale.setScalar(0.5);
        soil.seed.root.rotation.y = 0;
        soil.set(t, { swell: 1, split: 1, root: 1, shoot: g, hook: 1 - easeOut(inv(T.cahaya, T.daun, t)), open: easeOut(inv(T.daun, T.daun + 0.9, t)), sun: easeOut(inv(T.cahaya - 0.3, T.cahaya + 0.5, t)) });
        lookCam(V(0, 0.4, 6.4), V(0, 0.0, 0.6), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('pucuk', 'PUCUK TUMBUH KE ATAS ⬆️', t, T.s3[0] + 0.3, T.cahaya - 0.06, COL.GREEN);
        K.topTag('cahaya', 'CARI CAHAYA MATAHARI ☀️', t, T.cahaya, T.daun - 0.06, COL.ORANGE);
        K.bubble('daun', 'DAUN PERTAMA\nTERBUKA!', t, T.daun, T.tahu[0] - 0.06, 1250, 120, SPROUT);
        return soil;
      }],
      // "Tahu tak? Biji teratai boleh tidur beratus-ratus tahun, dan masih boleh tumbuh!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const g = easeInOut(inv(T.masih, T.masih + 1.0, t));
        lotus.set(t, { grow: g, bloom: easeOut(inv(T.masih + 0.7, T.waah - 0.3, t)) });
        const c = lotus.seedG.position;
        lookCam(c.clone().add(V(0, 1.2 + 0.4 * g, 3.4)), c.clone().add(V(0, 0.2 + 0.5 * g, 0)), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('teratai', 'BIJI TERATAI 💤', t, T.teratai - 0.1, T.tahun - 0.06, COL.PINK);
        K.bubble('tahun', 'BERATUS-RATUS\nTAHUN!', t, T.tahun - 0.4, T.masih - 0.06, 1250, 120, { top: '#ffffff', bot: '#ff7ab8' });
        K.topTag('masih', 'MASIH BOLEH TUMBUH!', t, T.masih, T.waah - 0.06, COL.GREEN);
        return lotus;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'BIJI BENIH IALAH\nPOKOK KECIL!', 96],
        tip: [T.tip, 'JOM TANAM POKOK DI RUMAH!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    soil.seed.root.scale.setScalar(0.5);
    soil.set(0.3, { swell: 1, split: 1, root: 0.8, shoot: 0.85, hook: 0, open: 1, sun: 1 });
    K.lookCam(V(0, -0.4, 6.4), V(0, -0.6, 0.6), 50);
    return { world: soil, badge: 'EPISOD 104', title: 'MACAM MANA BIJI BENIH', title2: 'JADI POKOK?', style2: SPROUT, size1: 82, size2: 110, y: 250 };
  },
});
