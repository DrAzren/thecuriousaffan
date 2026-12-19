// THE CURIOUS AFFAN — Episode 138: "Kenapa Marikh Warna Merah?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark138, buildMarsGlobe, buildSoil, buildMarsLand, A_PK, MARS_SKY } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const park = buildPark138();
const globe = buildMarsGlobe();
const soil = buildSoil();
const land = buildMarsLand();
const MARS = { top: '#ffffff', bot: '#ff6a3a' };
const POINT_UP = { armL: { reach: [0.85, 1.5, 0.3], pole: [1, -0.5, -0.3], point: 1 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, park, A, 0.1);
    const o = {
      num: 138, world: park, style: MARS, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        park.set(t);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 1.4, 1.5, A.z + 5.0], [A.x + 1.8, 2.6, A.z - 4], [A.x - 1.2, 1.45, A.z + 4.3], [A.x + 1.8, 2.6, A.z - 4], 52),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA MARIKH\nWARNA MERAH?', 104], jom: T.jom,
      zoom: () => [MARS_SKY.clone().add(V(-0.6, -0.3, 6)), MARS_SKY.clone()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ada planet merah di langit malam!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        park.set(t, { pulse: Math.max(0, 1 - Math.abs(t - T.merah - 0.2) * 2.5) });
        kit.set(t, { ...POINT_UP, yaw: 0.25, headPitch: -0.25, headYaw: 0.3, brow: 0.7, smile: 1, wow: t > T.merah ? 0.35 : 0 });
        camMove(t, T.hook[0], T.q[0], [A.x + 0.4, 0.8, A.z + 4.4], [A.x + 0.6, 1.5, A.z - 4], [A.x + 0.4, 0.8, A.z + 3.9], [A.x + 0.6, 1.5, A.z - 4], 52);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('planet', 'ADA PLANET MERAH! 🔴', t, T.hook[0] + 0.1, T.langit - 0.06, COL.RED);
        K.topTag('langit', 'DI LANGIT MALAM ✨', t, T.langit, T.q[0] - 0.06, COL.PURPLE);
        K.pinTag('dot', 'PLANET MERAH', scr(MARS_SKY), t, T.merah, T.q[0] - 0.06, { bg: COL.RED }, 110);
        return park;
      }],
      ...intro.slice(2).map(asShot),
      // "Tanah di Marikh mengandungi banyak besi."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        soil.set(t, {});
        camMove(t, T.s1[0], T.s2[0], [0.6, 4.6, 9.4], [0, -0.6, 0], [0.4, 4.0, 8.0], [0, -0.5, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('tanah', 'TANAH DI MARIKH 🪨', t, T.s1[0] + 0.1, T.mengandungi - 0.06, COL.BROWN);
        K.topTag('banyak', 'BANYAK BESI ⚙️', t, T.mengandungi, T.s2[0] - 0.06, COL.GREY);
        K.pinTag('besi', 'BESI', scr(soil.iron(3)), t, T.besi - 0.1, T.s2[0] - 0.06, { bg: COL.GREY }, -110);
        return soil;
      }],
      // "Besi itu bertindak balas dengan sedikit oksigen, lalu jadi karat, macam paku lama!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const oxy = inv(T.bertindak - 0.3, T.oksigen + 0.5, t);
        const rust = easeInOut(inv(T.oksigen + 0.3, T.karat + 0.5, t));
        const nailK = easeOut(inv(T.paku - 0.5, T.paku + 0.1, t));
        soil.set(t, { oxy, rust, nailK, nailRust: 1 });
        const k = easeInOut(inv(T.paku - 0.6, T.paku + 0.2, t));
        lookCam(V(0.4, 4.0, 8.0).lerp(V(0.9, 3.0, 7.4), k), V(0, -0.5, 0).lerp(V(0.4, -0.2, 1.0), k), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('balas', 'BESI + OKSIGEN', t, T.s2[0] + 0.1, T.karat - 0.06, COL.BLUE);
        K.pinTag('oks', 'OKSIGEN', scr(soil.ox(1)), t, T.oksigen - 0.1, T.karat - 0.06, { bg: COL.BLUE }, -90);
        K.topTag('karat', 'JADI KARAT! 🟠', t, T.karat, T.paku - 0.06, COL.ORANGE);
        K.pinTag('karatpin', 'KARAT', scr(soil.iron(3)), t, T.karat + 0.2, T.paku - 0.1, { bg: COL.ORANGE }, -110);
        K.topTag('paku', 'MACAM PAKU LAMA! 🔩', t, T.paku, T.s3[0] - 0.06, COL.BROWN);
        K.pinTag('pakupin', 'KARAT', scr(soil.nail()), t, T.paku + 0.2, T.s3[0] - 0.06, { bg: COL.ORANGE }, 130);
        return soil;
      }],
      // "Debu karat merah menutup seluruh planet, ..."
      [T.s3[0] - 0.04, T.terbang - 0.04, (t) => {
        const cover = easeInOut(inv(T.debu, T.menutup + 1.0, t));
        globe.set(t, { cover, storm: inv(T.debu - 0.2, T.menutup + 0.6, t) });
        camMove(t, T.s3[0], T.terbang, [0, 0.8, 16], [0, 0, 0], [0, 0.6, 14.2], [0, 0, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('debu', 'DEBU KARAT MERAH 🟠', t, T.s3[0] + 0.1, T.menutup - 0.06, COL.ORANGE);
        K.topTag('tutup', 'MENUTUP SELURUH PLANET! 🔴', t, T.menutup, T.terbang - 0.06, COL.RED);
        return globe;
      }],
      // "... malah terbang di langitnya!"
      [T.terbang - 0.04, T.tahu[0] - 0.04, (t) => {
        land.set(t, { dust: easeOut(inv(T.terbang - 0.2, T.terbang + 0.5, t)) });
        camMove(t, T.terbang, T.tahu[0], [0, 1.6, 12], [0, 3.0, -10], [0.6, 1.5, 10.5], [0, 3.2, -10], 52);
        K.flash(1 - inv(T.terbang - 0.04, T.terbang + 0.2, t));
        K.topTag('terbang', 'TERBANG DI LANGITNYA! 🌪️', t, T.terbang + 0.05, T.tahu[0] - 0.06, COL.ORANGE);
        K.bubble('ribut', 'RIBUT DEBU!', t, T.terbang + 0.5, T.tahu[0] - 0.06, 520, 110, MARS);
        return land;
      }],
      // "Tahu tak? Gunung berapi paling tinggi dalam sistem suria ada di Marikh!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        land.set(t, { dust: 0.25, evK: easeOut(inv(T.tinggi + 0.2, T.tinggi + 0.7, t)) });
        const k = easeInOut(inv(T.tahu[0], T.gunung + 0.5, t));
        lookCam(V(0.6, 1.5, 10.5).lerp(V(7.5, 3.0, 18), k), V(0, 3.2, -10).lerp(V(7.5, 5.5, -40), k), 52);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.gunung - 0.06, COL.ORANGE);
        K.topTag('gunung', 'GUNUNG BERAPI 🌋', t, T.gunung, T.tinggi - 0.06, COL.RED);
        K.topTag('tinggi', 'PALING TINGGI!', t, T.tinggi, T.sistem - 0.06, COL.RED);
        K.topTag('sistem', 'DALAM SISTEM SURIA ☀️', t, T.sistem, T.dimarikh - 0.06, COL.GOLD);
        K.topTag('dimarikh', 'ADA DI MARIKH! 🔴', t, T.dimarikh, T.waah - 0.06, COL.RED);
        K.pinTag('oly', 'OLYMPUS MONS', scr(land.olyTop()), t, T.gunung + 0.3, T.waah - 0.06, { bg: COL.RED }, -90);
        K.pinTag('ev', 'EVEREST DI BUMI', scr(land.evTop()), t, T.tinggi + 0.5, T.waah - 0.06, { bg: COL.GREY }, -80);
        return land;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'MARIKH MERAH KERANA\nDEBU KARAT!', 84],
        tip: [T.tip, 'BELAJAR NAMA-NAMA PLANET, YA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    globe.set(3.0, { cover: 1, storm: 0.8 });
    K.lookCam(V(0, 0.2, 14.2), V(0, 0.25, 0), 50);
    return {
      world: globe, badge: 'EPISOD 138', title: 'KENAPA MARIKH', title2: 'WARNA MERAH?', style2: MARS, size1: 104, size2: 116, y: 250,
    };
  },
});
