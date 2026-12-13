// THE CURIOUS AFFAN — Episode 129: "Kenapa Ada Gempa Bumi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom129, buildPlates129, buildFault129, buildKinabalu129, A_LR, TABLE_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom129();
const pl = buildPlates129();
const fault = buildFault129();
const kin = buildKinabalu129();
const QUAKE = { top: '#ffffff', bot: '#ff7a3d' };
const POINT_R = { armR: { reach: [-0.55, 1.15, 0.6], pole: [-1, -0.5, -0.3], point: 1 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeIn, easeInOut, scr, lookCam, camMove } = K;
    const A = A_LR;
    const kit = affanKit(K, room, A, -0.45);
    const tvC = () => room.tv.g.localToWorld(V(0, 0, 0));
    const tvF = () => room.tv.g.localToWorld(V(0, 0, 1)).sub(tvC()).normalize();
    const o = {
      num: 129, world: room, style: QUAKE, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        room.table.visible = false;
        room.tv.draw(t, 0.25);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 3.2, A.z + 10.0], [A.x - 1.2, 2.0, A.z - 0.6], [A.x + 0.3, 3.1, A.z + 9.0], [A.x - 1.2, 2.0, A.z - 0.6], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA ADA\nGEMPA BUMI?', 104], jom: T.jom,
      zoom: () => [tvC().addScaledVector(tvF(), 1.8), tvC()],
    });
    // the slip: slabs creep, grind, stick, then jerk
    const slip = (t) => {
      const creep = 0.35 * easeInOut(inv(T.bergerak - 0.2, T.tersangkut, t));
      const jerk = 0.9 * easeOut(inv(T.tersentak - 0.05, T.tersentak + 0.18, t));
      return creep + jerk;
    };
    const quakeK = (t) => (t < T.tersentak ? 0 : Math.max(0.25, 1 - 0.75 * inv(T.tersentak + 1.2, T.tahu[0], t)));
    const shakeCam = (t, k, p, l, fov) => {
      const j = V(0.08 * k * Math.sin(t * 41), 0.06 * k * Math.sin(t * 53 + 1), 0.05 * k * Math.sin(t * 37 + 2));
      lookCam(p.add(j), l.add(j.multiplyScalar(0.5)), fov);
    };
    const out = outroShots(K, o, {
      waah: [T.waah, T.sum, 'GEMPA BERLAKU BILA\nPLAT BUMI TERSENTAK!', 80],
      tip: [T.tip, 'BERLINDUNG DI BAWAH MEJA!'],
      apa: T.apa, OUTRO,
    });
    // the tip: Affan kneels under a sturdy table, hands over his head
    out[1] = [T.tip - 0.04, T.apa - 0.04, (t) => {
      room.tv.draw(t, 0);
      room.table.visible = true;
      const k = easeInOut(inv(T.tip, T.berlindung + 0.2, t));
      const cover = easeOut(inv(T.lindungi - 0.3, T.lindungi + 0.1, t));
      const a = room.aff;
      kit.set(t, {
        yaw: 0.0, bob: -0.85 * k, lean: 0.34 * k, headPitch: 0.05 * k,
        legL: { x: -0.25 * k, knee: 1.9 * k }, legR: { x: -0.25 * k, knee: 1.9 * k },
        armL: { reach: [0.62 - 0.15 * cover, 1.25 + 0.45 * cover, 0.45 - 0.15 * cover], pole: [1, -0.4, -0.4] },
        armR: { reach: [-0.62 + 0.15 * cover, 1.25 + 0.45 * cover, 0.45 - 0.15 * cover], pole: [-1, -0.4, -0.4] },
        brow: 0.4, smile: 0.4, talk: 0,
      });
      a.root.position.set(TABLE_AT.x, 0, TABLE_AT.z + 0.1);
      a.root.updateMatrixWorld(true);
      lookCam(V(TABLE_AT.x + 1.4, 2.6, TABLE_AT.z + 7.6), V(TABLE_AT.x + 0.1, 1.7, TABLE_AT.z), 50);
      K.flash(1 - inv(T.tip - 0.04, T.tip + 0.2, t));
      K.topTag('meja', 'BERLINDUNG DI BAWAH MEJA 🪑', t, T.berlindung - 0.1, T.apa - 0.06, COL.GREEN);
      K.tagAt('kepala', 'LINDUNGI KEPALA, YA! 🙆', K.W / 2, 450, t, T.lindungi, T.apa - 0.06, COL.BLUE, true);
      return room;
    }];
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Dalam berita, tanah bergegar kuat!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        room.table.visible = false;
        room.tv.draw(t, easeOut(inv(T.tanah - 0.2, T.tanah + 0.2, t)));
        kit.set(t, { ...POINT_R, yaw: -0.75, wow: 0.6 * inv(T.tanah, T.tanah + 0.3, t), brow: 0.9, smile: 0.6, talk: 0 });
        const c = tvC(), f = tvF();
        const k = easeInOut(inv(T.hook[0], T.tanah + 0.2, t));
        const p0 = V(A.x + 1.2, 3.2, A.z + 4.6), l0 = c.clone().lerp(kit.head(), 0.4);
        const p1 = c.clone().addScaledVector(f, 3.4).add(V(0, 0.15, 0)), l1 = c.clone();
        lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('berita', 'BERITA 📺', t, T.berita - 0.1, T.tanah - 0.06, COL.RED);
        K.topTag('gegar', 'TANAH BERGEGAR KUAT! 😱', t, T.tanah, T.q[0] - 0.06, COL.ORANGE);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Kulit Bumi terdiri daripada kepingan besar, dipanggil plat."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const sep = easeInOut(inv(T.kepingan - 0.3, T.besar + 0.3, t));
        pl.set(t, { sep, hi: 2, hiK: easeOut(inv(T.plat - 0.2, T.plat + 0.2, t)) });
        camMove(t, T.s1[0], T.s2[0], [0, 0.6, 13.5], [0, 0.2, 0], [0, 0.5, 11.2], [0, 0.2, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('kulit', 'KULIT BUMI 🌍', t, T.kulit + 0.1, T.kepingan - 0.06, COL.GREEN);
        K.topTag('keping', 'KEPINGAN BESAR 🧩', t, T.kepingan, T.s2[0] - 0.06, COL.BLUE);
        [2, 5, 7].forEach((j, i) => K.pinTag('plat' + j, 'PLAT', scr(pl.plateAt(j)), t, T.plat - 0.1 + i * 0.12, T.s2[0] - 0.06, { bg: COL.ORANGE }, 0));
        return pl;
      }],
      // "Plat bergerak perlahan-lahan, bergesel dan tersangkut."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const grind = t > T.bergesel - 0.1 && t < T.tersangkut + 0.2 ? 1 : 0.15 * inv(T.bergerak, T.bergesel, t);
        fault.set(t, { slide: slip(t), grind, stressK: easeOut(inv(T.tersangkut - 0.1, T.tersangkut + 0.6, t)) });
        camMove(t, T.s2[0], T.s3[0], [7.6, 5.2, 3.4], [0, -0.6, 0], [6.8, 4.6, 2.8], [0, -0.6, 0], 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('gerak', 'PLAT BERGERAK PERLAHAN 🐢', t, T.plat2, T.bergesel - 0.06, COL.BLUE);
        K.topTag('gesel', 'BERGESEL... 🔥', t, T.bergesel, T.tersangkut - 0.06, COL.ORANGE);
        K.topTag('sangkut', 'BERGESEL & TERSANGKUT! 🔒', t, T.tersangkut, T.s3[0] - 0.06, COL.PURPLE);
        return fault;
      }],
      // "Bila tiba-tiba tersentak, tanah bergegar. Itulah gempa bumi!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const q = quakeK(t);
        const stuck = t < T.tersentak ? 1 : 0;
        fault.set(t, { slide: slip(t), grind: stuck * 0.3, stressK: stuck * (0.8 + 0.2 * inv(T.s3[0], T.tersentak, t)), quake: q, rings: t > T.tersentak - 0.05 ? (t - T.tersentak) * 1.1 % 2.6 : -1 });
        const k = easeInOut(inv(T.s3[0], T.tahu[0], t));
        shakeCam(t, q, V(6.6 - 0.6 * k, 4.6 + 0.8 * k, 2.8 + 2.2 * k), V(0, -0.6, 0), 48);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.flash(0.8 * (1 - inv(T.tersentak - 0.02, T.tersentak + 0.25, t)) * (t > T.tersentak - 0.02 ? 1 : 0), '255,240,200');
        K.topTag('sentak', 'TIBA-TIBA TERSENTAK! ⚡', t, T.tersentak - 0.05, T.itulah - 0.06, COL.RED);
        K.bubble('gegar2', 'TANAH\nBERGEGAR!', t, T.tanah2, T.itulah - 0.06, 520, 120, QUAKE);
        K.bubble('gempa', 'GEMPA BUMI!', t, T.itulah, T.tahu[0] - 0.06, 500, 140, { top: '#ffffff', bot: '#ff4d5e' });
        return fault;
      }],
      // "Tahu tak? Pada tahun 2015, gempa bumi di Ranau, Sabah, menggegarkan Gunung Kinabalu!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const sh = easeOut(inv(T.gempa4 - 0.2, T.gempa4 + 0.4, t)) * (0.6 + 0.4 * easeOut(inv(T.menggegarkan - 0.1, T.menggegarkan + 0.3, t)));
        kin.set(t, { shake: sh, rk: t > T.gempa4 ? (t - T.gempa4) * 0.9 % 2.4 : -1 });
        const k = easeInOut(inv(T.tahu[0], T.waah, t));
        shakeCam(t, 0.4 * sh, V(-1 - 1 * k, 6.0, 8 - 2 * k), V(-8, 34 + 4 * k, -150), 34 - 5 * k);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.pada - 0.06, COL.ORANGE);
        K.topTag('tahun', 'TAHUN 2015 📅', t, T.pada, T.gempa4 - 0.06, COL.PURPLE);
        K.topTag('ranau', 'RANAU, SABAH 2015 📍', t, T.ranau - 0.1, T.waah - 0.06, COL.RED);
        K.pinTag('kk', 'GUNUNG KINABALU ⛰️', scr(V(-10, 64, -190)), t, T.gunung, T.waah - 0.06, { bg: COL.GREEN }, -40);
        K.bubble('gegar3', 'BERGEGAR!', t, T.menggegarkan + 0.1, T.waah - 0.06, 1180, 110, QUAKE);
        return kin;
      }],
      ...out,
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    fault.set(19.0, { slide: 1.1, quake: 1, rings: -1, stressK: 0.6 });
    K.lookCam(V(6.2, 5.4, 4.2), V(0, -0.9, 0), 50);
    return { world: fault, badge: 'EPISOD 129', title: 'KENAPA ADA', title2: 'GEMPA BUMI?', style2: QUAKE, size1: 110, size2: 130, y: 250 };
  },
});
