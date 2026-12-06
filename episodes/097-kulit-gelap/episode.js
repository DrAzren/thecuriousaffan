// THE CURIOUS AFFAN — Episode 097: "Kenapa Kulit Jadi Gelap Bila Berjemur?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBeach97, buildCells, buildArm97, A_BEACH } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const beach = buildBeach97();
const cells = buildCells();
const arm = buildArm97();
const SUN = { top: '#fff6d8', bot: '#ff9a3d' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_BEACH;
    const kit = affanKit(K, beach, A, 0.15);
    const o = {
      num: 97, world: beach, style: SUN, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        beach.sea.userData.update(t);
        beach.setFoam(t);
        beach.setTan(t < T.hook[1] ? 0.55 * easeInOut(inv(T.hook[0], T.hook[1], t)) : t < T.s1[0] ? 0.55 : 0.25);
        beach.hat.visible = t >= T.tip - 0.04;
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.4, 2.0, A.z + 6.2], [A.x - 0.3, 1.0, A.z - 3], [A.x + 1.1, 1.8, A.z + 5.2], [A.x - 0.3, 1.0, A.z - 3], 50),
    };
    const LOOK_HAND = { armL: { reach: [0.45, 1.05, 0.75], pole: [1, -0.6, -0.3] }, headPitch: 0.2 };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KULIT JADI\nGELAP BILA BERJEMUR?', 86], jom: T.jom,
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Lepas main di pantai, tangan Affan jadi gelap!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { ...LOOK_HAND, wow: 0.4, brow: 0.8, smile: 0.4, talk: 0 });
        const hand = beach.aff.parts.arms.L.hand.getWorldPosition(V());
        lookCam(hand.clone().add(V(0.5, 0.35, 1.6)), hand.clone().add(V(-0.15, 0.15, 0)), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('gelap', 'TANGAN JADI GELAP!', scr(hand.clone().add(V(0, 0.3, 0))), t, T.hook[0] + 1.2, T.q[0] - 0.06, { bg: COL.BROWN }, -30);
        return beach;
      }],
      ...intro.slice(2).map(asShot),
      // "Cahaya matahari ada sinar yang kita tak nampak, namanya sinar UV."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        cells.set(t, { uv: easeOut(inv(T.s1[0] + 0.6, T.s1[0] + 1.6, t)) });
        camMove(t, T.s1[0], T.s2[0], [0, 5.5, 11], [0, 4.0, 0], [0, 4.8, 9.6], [0, 3.6, 0], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('uv', 'SINAR UV: TAK NAMPAK!', t, T.s1[0] + 1.2, T.s2[0] - 0.06, COL.PURPLE);
        return cells;
      }],
      // "Bila kena sinar UV, kulit buat lebih banyak pewarna gelap bernama melanin, macam payung kecil yang lindungi kulit!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        cells.set(t, { uv: 1, mel: easeInOut(inv(T.s2[0] + 1.0, T.payung, t)) });
        lookCam(V(0, 3.6, 8.2), V(0, 2.6, 0), 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('mel', 'MELANIN: PEWARNA GELAP', t, T.mel - 0.2, T.payung - 0.06, COL.BROWN);
        K.bubble('payung', 'MACAM PAYUNG\nKECIL!', t, T.payung, T.s3[0] - 0.06, 1250, 120, SUN);
        return cells;
      }],
      // "Kalau berjemur terlalu lama, kulit boleh terbakar, jadi merah dan pedih!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        cells.set(t, { uv: 1.4, mel: 1, burn: easeInOut(inv(T.s3[0] + 1.2, T.s3[0] + 2.6, t)) });
        lookCam(V(0, 3.6, 8.2), V(0, 2.6, 0), 48);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('lama', 'BERJEMUR TERLALU LAMA...', t, T.s3[0] + 0.1, T.s3[0] + 1.9, COL.ORANGE);
        K.bubble('bakar', 'TERBAKAR!\nMERAH & PEDIH', t, T.s3[0] + 2.0, T.tahu[0] - 0.06, 1250, 110, { top: '#fff0f0', bot: '#ff4d5e' });
        return cells;
      }],
      // "Tahu tak? Kulit yang ditutup baju tetap cerah, sebab sinar UV tak sampai ke situ!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        arm.set(easeInOut(inv(T.tahu[0] + 1.0, T.tahu[0] + 2.4, t)));
        lookCam(V(0.3, 0.6, 10.5), V(0, 0.4, 0), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.pinTag('cerah', 'DITUTUP BAJU: CERAH', scr(V(1.0, 2.2, 0.8)), t, T.tahu[0] + 2.2, T.waah - 0.06, { bg: COL.BLUE }, -30);
        K.pinTag('jemur', 'KENA MATAHARI: GELAP', scr(V(1.0, -2.0, 0.8)), t, T.tahu[0] + 2.6, T.waah - 0.06, { bg: COL.BROWN }, -30);
        return arm;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KULIT GELAP IALAH\nPERISAI MATAHARI!', 88],
        tip: [T.tip, 'PAKAI TOPI & KRIM PELINDUNG!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    cells.set(1.2, { uv: 1, mel: 0.85 });
    K.lookCam(V(0, 4.6, 9.4), V(0, 3.2, 0), 50);
    return { world: cells, badge: 'EPISOD 97', title: 'KENAPA KULIT JADI', title2: 'GELAP BILA BERJEMUR?', style2: SUN, size1: 92, size2: 84, y: 250 };
  },
});
