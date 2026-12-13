// THE CURIOUS AFFAN — Episode 132: "Kenapa Angin Bertiup?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildField132, buildAirLab132, buildBeach132, A_F } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const field = buildField132();
const lab = buildAirLab132();
const beach = buildBeach132();
const SKY = { top: '#eaf6ff', bot: '#2f9bff' };
const WARM = { top: '#fff4e0', bot: '#ff8a3d' };
const HOLD = { armL: { reach: [0.42, 1.5, 0.35], pole: [1, -0.4, -0.4] } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_F;
    const kit = affanKit(K, field, A, 0.35);
    const o = {
      num: 132, world: field, style: SKY, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, { ...HOLD, ...p });
        field.set(t, { h: 1 });
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.6, 1.5, A.z + 4.4], [A.x - 0.4, 1.6, A.z - 1.0], [A.x + 0.5, 1.4, A.z + 3.7], [A.x - 0.4, 1.6, A.z - 1.0], 50),
    };
    const kite = () => field.kiteAt(T.jom[1], 1);
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA ANGIN\nBERTIUP?', 100], jom: [T.jom[0], T.s1[0] - 0.04],
      zoom: () => [kite().add(V(0.6, -0.6, 3.2)), kite()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Wau Affan terbang tinggi!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kit.set(t, { ...HOLD, lookY: 0.6, headPitch: -0.25, brow: 0.7, smile: 1, wow: 0.3 });
        field.set(t, { h: 0.55 + 0.45 * easeInOut(inv(T.hook[0], T.terbang + 0.6, t)), windK: 0.6 });
        camMove(t, T.hook[0], T.q[0], [A.x + 1.4, 1.3, A.z + 3.4], [A.x - 0.9, 3.0, A.z - 3.0], [A.x + 1.2, 1.2, A.z + 3.0], [A.x - 1.0, 3.6, A.z - 3.4], 56);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('wau', 'WAU AFFAN 🪁', t, T.wau + 0.05, T.terbang - 0.06, COL.RED);
        K.topTag('tinggi', 'TERBANG TINGGI! ⬆️', t, T.terbang, T.q[0] - 0.06, COL.BLUE);
        return field;
      }],
      ...intro.slice(2).map(asShot),
      // "Matahari memanaskan tanah, dan tanah memanaskan udara."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        lab.set(t, { sunK: 1, heat: easeOut(inv(T.tanah - 0.6, T.tanah + 0.4, t)), warmAir: easeOut(inv(T.udara - 0.5, T.udara + 0.4, t)) });
        camMove(t, T.s1[0], T.s2[0], [0.2, 2.4, 12.0], [0, 2.0, 0], [0.1, 2.3, 11.4], [0, 2.0, 0], 56);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('mt', 'MATAHARI ☀️', scr(lab.sun.position.clone().add(V(0, 1.0, 0))), t, T.s1[0] + 0.1, T.tanah - 0.06, { bg: COL.GOLD }, 0);
        K.topTag('tanah', 'MEMANASKAN TANAH 🔥', t, T.tanah - 0.1, T.tanah2 - 0.06, COL.ORANGE);
        K.topTag('udara', 'TANAH MEMANASKAN UDARA ♨️', t, T.tanah2, T.s2[0] - 0.06, COL.RED);
        return lab;
      }],
      // "Udara panas jadi ringan, dan naik ke atas!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        lab.set(t, { sunK: 1, heat: 1, warmAir: 1, rise: easeOut(inv(T.ringan - 0.5, T.ringan + 0.5, t)), upK: easeOut(inv(T.naik - 0.2, T.naik + 0.6, t)) });
        camMove(t, T.s2[0], T.s3[0], [0.1, 2.3, 11.4], [0, 2.0, 0], [0.0, 2.4, 11.0], [0, 2.1, 0], 56);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('ringan', 'UDARA PANAS JADI RINGAN 🎈', t, T.udara2, T.naik - 0.06, COL.ORANGE);
        K.bubble('naik', 'UDARA PANAS NAIK! ⬆️', t, T.naik, T.s3[0] - 0.06, 330, 84, WARM);
        return lab;
      }],
      // "Udara sejuk pula bergerak masuk, mengambil tempatnya."
      [T.s3[0] - 0.04, T.gerakan - 0.04, (t) => {
        lab.set(t, { sunK: 1, heat: 1, warmAir: 1, rise: 1, upK: 1, coolK: easeOut(inv(T.udara3 - 0.2, T.udara3 + 0.6, t)), inK: easeOut(inv(T.masuk - 0.4, T.masuk + 0.4, t)), loopK: easeInOut(inv(T.mengambil, T.gerakan, t)) });
        camMove(t, T.s3[0], T.gerakan, [0.0, 2.4, 11.0], [0, 2.1, 0], [0.0, 2.4, 11.6], [0, 2.0, 0], 56);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('sejuk', 'UDARA SEJUK ❄️', t, T.udara3, T.masuk - 0.06, COL.BLUE);
        K.topTag('masuk', 'BERGERAK MASUK ➜', t, T.masuk - 0.1, T.mengambil - 0.06, COL.BLUE);
        K.topTag('tempat', 'MENGAMBIL TEMPATNYA 🔄', t, T.mengambil, T.gerakan - 0.06, COL.TEAL);
        return lab;
      }],
      // "Gerakan udara itulah angin!" — back in the field, the wind blows and the kite climbs
      [T.gerakan - 0.04, T.tahu[0] - 0.04, (t) => {
        kit.set(t, { ...HOLD, lookY: 0.5, headPitch: -0.2, brow: 0.8, smile: 1, wow: 0.4 });
        field.set(t, { h: 1 + 0.35 * easeInOut(inv(T.gerakan, T.angin2 + 0.5, t)), windK: easeOut(inv(T.gerakan - 0.1, T.gerakan + 0.5, t)) });
        camMove(t, T.gerakan, T.tahu[0], [A.x + 2.4, 1.2, A.z + 10.0], [A.x - 0.9, 2.8, A.z - 2.5], [A.x + 2.2, 1.2, A.z + 9.2], [A.x - 0.9, 3.0, A.z - 2.5], 54);
        K.flash(1 - inv(T.gerakan - 0.04, T.gerakan + 0.22, t));
        K.topTag('gerak', 'GERAKAN UDARA 💨', t, T.gerakan, T.tahu[0] - 0.06, COL.TEAL);
        K.bubble('angin', 'ITULAH ANGIN!', t, T.angin2, T.tahu[0] - 0.06, 760, 120, SKY);
        return field;
      }],
      // "Tahu tak? Waktu siang di pantai, angin bertiup dari laut ke darat!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        beach.set(t, { warmK: easeOut(inv(T.waktu, T.pantai + 0.6, t)), breezeK: easeOut(inv(T.angin3, T.darat + 0.2, t)), windK: easeOut(inv(T.angin3 - 0.2, T.angin3 + 0.6, t)) });
        camMove(t, T.tahu[0], T.waah, [0.3, 4.6, 13.5], [0.3, 1.2, -1], [0.3, 4.3, 12.6], [0.3, 1.15, -1], 58);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.waktu - 0.06, COL.ORANGE);
        K.topTag('siang', 'WAKTU SIANG DI PANTAI ☀️', t, T.waktu, T.angin3 - 0.06, COL.GOLD);
        K.topTag('tiup', 'ANGIN LAUT 💨', t, T.angin3, T.waah - 0.06, COL.BLUE);
        K.pinTag('laut', 'LAUT 🌊', scr(V(-2.6, 0.3, 3.0)), t, T.laut - 0.05, T.waah - 0.06, { bg: COL.BLUE }, 70);
        K.pinTag('darat', 'DARAT 🏠', scr(V(2.6, 0.45, 3.0)), t, T.darat - 0.05, T.waah - 0.06, { bg: COL.GREEN }, 70);
        return beach;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'ANGIN IALAH UDARA\nYANG BERGERAK!', 84],
        tip: [T.tip, 'MAIN WAU DI PADANG LAPANG, YA! 🪁', {}, (t) => {
          kit.set(t, { ...HOLD, smile: 1, brow: 0.5, yaw: 0.2, lookY: 0.3 });
          field.set(t, { h: 0.55, windK: 0.6 });
          camMove(t, T.tip, T.apa, [A.x + 3.0, 2.2, A.z + 9.0], [A.x - 0.8, 2.05, A.z - 4], [A.x + 2.6, 2.0, A.z + 8.0], [A.x - 0.8, 1.95, A.z - 4], 54);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    lab.set(16.6, { sunK: 1, heat: 1, warmAir: 1, rise: 1, upK: 1, coolK: 1, inK: 1, loopK: 1 });
    K.lookCam(V(0.0, 2.3, 11.6), V(0, 2.0, 0), 56);
    return { world: lab, badge: 'EPISOD 132', title: 'KENAPA ANGIN', title2: 'BERTIUP?', style2: SKY, size1: 104, size2: 130, y: 250 };
  },
});
