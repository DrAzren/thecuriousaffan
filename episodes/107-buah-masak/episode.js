// THE CURIOUS AFFAN — Episode 107: "Kenapa Buah Jadi Manis Bila Masak?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen107, buildCell, buildTable, AFF_POS, FRUIT_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen107();
const cell = buildCell();
const table = buildTable();
const FRUIT = { top: '#fffbe0', bot: '#ffb81a' };
const POINT_R = { armR: { reach: [-0.55, 1.15, 0.6], pole: [-1, -0.5, -0.3], point: 1 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = AFF_POS;
    const kit = affanKit(K, kitchen, A, 0.15);
    const o = {
      num: 107, world: kitchen, style: FRUIT, head: kit.head, close: (d = 3.0) => kit.close(d),
      set: (t, p = {}) => kit.set(t, p),
      wide: (t, a, b) => camMove(t, a, b, [1.2, 2.6, 5.6], [0.9, 1.75, -1.0], [1.05, 2.5, 5.0], [0.9, 1.75, -1.0], 50),
    };
    const plate = FRUIT_AT;
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA BUAH JADI\nMANIS BILA MASAK?', 90], jom: T.jom,
      zoom: () => [plate.clone().add(V(0.15, 0.55, 1.3)), plate.clone().add(V(0, 0.05, 0))],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Pisang hijau keras, tapi pisang kuning manis!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { ...POINT_R, yaw: -0.2, wow: 0.4, brow: 0.8, smile: 1, talk: 0 });
        camMove(t, T.hook[0], T.q[0], [plate.x - 0.5, plate.y + 0.8, plate.z + 2.2], [plate.x + 0.35, plate.y + 0.25, plate.z], [plate.x - 0.35, plate.y + 0.6, plate.z + 1.5], [plate.x + 0.05, plate.y + 0.1, plate.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('hijau', 'HIJAU: KERAS', scr(plate.clone().add(V(-0.25, 0.3, 0.05))), t, T.hook[0] + 0.3, T.q[0] - 0.06, { bg: COL.GREEN }, -20);
        K.pinTag('kuning', 'KUNING: MANIS!', scr(plate.clone().add(V(0.2, 0.22, 0.1))), t, T.hook[0] + 1.6, T.q[0] - 0.06, { bg: COL.GOLD }, 20);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Buah muda simpan tenaga dalam bentuk kanji, yang tak manis."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        cell.set(t, {});
        camMove(t, T.s1[0], T.s2[0], [0, 0, 9.0], [0, 0, 0], [0, 0, 7.6], [0, 0, 0], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('tenaga', 'BUAH MUDA SIMPAN TENAGA', t, T.s1[0] + 0.2, T.kanji - 0.06, COL.GREEN);
        K.pinTag('kanji', 'KANJI', scr(V(0, 0.45, 0.6)), t, T.kanji, T.s2[0] - 0.06, { bg: COL.BLUE }, -20);
        K.topTag('tak', 'TAK MANIS 😝', t, T.kanji + 0.9, T.s2[0] - 0.06, COL.GREY);
        return cell;
      }],
      // "Bila buah masak, ia keluarkan gas bernama etilena. Kanji pun bertukar jadi gula, dan buah jadi lembut!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        cell.set(t, {
          gasK: easeOut(inv(T.gas - 0.6, T.gula, t)),
          convert: easeInOut(inv(T.gula - 0.6, T.lembut - 0.1, t)),
          soft: easeOut(inv(T.lembut - 0.2, T.lembut + 0.4, t)),
        });
        lookCam(V(0, 0, 7.6), V(0, 0, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('etilena', 'GAS ETILENA', t, T.etilena - 0.2, T.gula - 0.06, COL.TEAL);
        K.topTag('gula', 'KANJI ➜ GULA!', t, T.gula, T.lembut - 0.06, COL.PINK);
        K.topTag('lembut', 'BUAH JADI LEMBUT!', t, T.lembut, T.s3[0] - 0.06, COL.ORANGE);
        return cell;
      }],
      // "Warnanya pun bertukar, dari hijau jadi kuning, merah atau oren, tanda buah sedia dimakan!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        table.set(t, { mode: 'turn', k: easeInOut(inv(T.hijau2, T.tanda - 0.2, t)), spin: -0.2 + 0.25 * Math.sin((t - T.s3[0]) * 0.5) });
        lookCam(V(0, 2.6, 5.6), V(-0.1, 0.55, 0), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('warna', 'WARNA BERTUKAR!', t, T.s3[0] + 0.2, T.kuning2 - 0.06, COL.GREEN);
        K.topTag('kuning2', 'HIJAU ➜ KUNING, MERAH, OREN', t, T.kuning2, T.tanda - 0.06, COL.ORANGE);
        K.bubble('sedia', 'SEDIA\nDIMAKAN!', t, T.tanda, T.tahu[0] - 0.06, 1250, 120, FRUIT);
        return table;
      }],
      // "Tahu tak? Kalau letak pisang masak dengan buah mentah, buah mentah tu cepat masak!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        table.set(t, { mode: 'bowl', k: 0.85 * easeInOut(inv(T.cepat - 0.4, T.waah - 0.2, t)), gasK: inv(T.masakT, T.masakT + 0.6, t) });
        lookCam(V(0.2, 2.6, 4.6), V(0, 0.95, 0), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.pinTag('pisang', 'PISANG MASAK', scr(V(-0.6, 1.55, 0.45)), t, T.masakT - 0.2, T.cepat - 0.06, { bg: COL.GOLD }, -20);
        K.pinTag('mentah', 'BUAH MENTAH', scr(V(0.6, 0.6, 0.6)), t, T.mentah, T.cepat - 0.06, { bg: COL.GREEN }, 20);
        K.topTag('cepat', 'CEPAT MASAK! ⚡', t, T.cepat, T.waah - 0.06, COL.RED);
        return table;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KANJI BERTUKAR\nJADI GULA!', 100],
        tip: [T.tip, 'MAKAN BUAH SETIAP HARI!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    table.set(0.8, { mode: 'turn', k: 0.5, spin: -0.2 });
    K.lookCam(V(0, 2.8, 5.8), V(-0.1, 0.3, 0), 46);
    return { world: table, badge: 'EPISOD 107', title: 'KENAPA BUAH JADI', title2: 'MANIS BILA MASAK?', style2: FRUIT, size1: 92, size2: 92, y: 250 };
  },
});
