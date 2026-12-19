// THE CURIOUS AFFAN — Episode 137: "Kenapa Itik Tak Basah?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildLagoon137, buildDuckStage, buildFeathers, PREEN, A_L, DUCK_X, SX, SZ } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const lagoon = buildLagoon137();
const ds = buildDuckStage();
const fe = buildFeathers();
const POND = { top: '#ffffff', bot: '#2fb0ff' };
const POINT_DUCK = { armR: { reach: [-0.65, 1.15, 0.5], pole: [-1, -0.5, -0.3], point: 1 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_L;
    const kit = affanKit(K, lagoon, A, 0.1);
    const o = {
      num: 137, world: lagoon, style: POND, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        lagoon.setDuck(t, { out: t < T.hook[0] ? 0.08 * easeInOut(inv(0, T.hook[0], t)) : 1, dripK: t < T.waah ? 1 : 0 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.2, 1.7, A.z + 4.6], [A.x - 0.6, 0.9, A.z - 1.8], [A.x + 0.1, 1.6, A.z + 3.9], [A.x - 0.6, 0.9, A.z - 1.8], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA ITIK\nTAK BASAH?', 110], jom: T.jom,
      zoom: () => [V(DUCK_X + 0.1, 0.75, 3.4), V(DUCK_X, 0.5, 2.3)],
    });
    // duck-stage cameras (the duck stands at the origin, scale 1.6, turned 0.5)
    const duckCam = (t, a, b, p0, l0, p1, l1, fov = 48) => camMove(t, a, b, p0, l0, p1, l1, fov);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Itik keluar dari kolam, tapi badannya kering!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const out = 0.08 + 0.92 * easeInOut(inv(T.hook[0], T.kering + 0.1, t));
        lagoon.setDuck(t, { out, shake: t > T.kering ? Math.max(0, 1 - (t - T.kering) * 1.5) : 0 });
        kit.set(t, { ...POINT_DUCK, yaw: -0.45, headYaw: -0.25, brow: 0.6, smile: 1, wow: t > T.kering ? 0.4 : 0 });
        camMove(t, T.hook[0], T.q[0], [A.x - 0.6, 1.6, A.z + 4.8], [DUCK_X + 0.9, 0.8, 1.0], [A.x - 0.7, 1.45, A.z + 4.1], [DUCK_X + 0.9, 0.75, 1.5], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('keluar', 'ITIK KELUAR DARI KOLAM 🦆', t, T.hook[0] + 0.1, T.tapi - 0.06, COL.BLUE);
        K.topTag('kering', 'TAPI BADANNYA KERING! ✨', t, T.tapi, T.q[0] - 0.06, COL.ORANGE);
        return lagoon;
      }],
      ...intro.slice(2).map(asShot),
      // "Itik ada kelenjar minyak kecil berhampiran ekornya."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        ds.set(t, { gland: easeOut(inv(T.kelenjar - 0.2, T.kelenjar + 0.3, t)), sheen: 0.15 });
        const k = easeInOut(inv(T.kelenjar - 0.4, T.minyak + 0.4, t));
        const g = ds.duck.gland();
        lookCam(V(1.0, 2.6, 6.4).lerp(g.clone().add(V(1.6, 1.0, 4.9)), k), V(0.1, 1.15, 0).lerp(g.clone().add(V(0.65, -0.3, 0)), k), 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('itik', 'ITIK 🦆', t, T.s1[0] + 0.1, T.kelenjar - 0.06, COL.BLUE);
        K.pinTag('kelenjar', 'KELENJAR MINYAK', scr(g), t, T.kelenjar, T.s2[0] - 0.06, { bg: COL.ORANGE }, -120);
        K.topTag('kecil', 'KECIL', t, T.minyak + 0.3, T.ekor - 0.06, COL.PURPLE);
        K.topTag('ekor', 'BERHAMPIRAN EKOR', t, T.ekor, T.s2[0] - 0.06, COL.PURPLE);
        return ds;
      }],
      // "Itik guna paruh untuk sapu minyak itu ke seluruh bulunya!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const reach = easeInOut(inv(T.s2[0], T.paruh + 0.4, t));
        const rub = inv(T.sapu, T.s3[0], t);
        let pose;
        if (t < T.sapu) {
          const r = ds.duck.HEAD_REST, gp = PREEN.gland;
          pose = { head: r.clone().lerp(gp.head, reach), hy: Math.PI * reach, hp2: gp.hp2 * reach };
        } else {
          const b = PREEN.back(rub);
          const k = easeInOut(inv(T.sapu, T.sapu + 0.4, t));
          const gp = PREEN.gland;
          pose = { head: gp.head.clone().lerp(b.head, k), hy: Math.PI + (b.hy - Math.PI) * k, hp2: gp.hp2 + (b.hp2 - gp.hp2) * k };
        }
        ds.set(t, { ...pose, gland: 1 - 0.6 * rub, oil: easeOut(inv(T.paruh + 0.2, T.paruh + 0.6, t)), sheen: easeInOut(inv(T.sapu, T.seluruh + 0.9, t)) });
        duckCam(t, T.s2[0], T.s3[0], [1.0, 2.7, 6.4], [0.0, 1.3, 0], [0.8, 2.6, 5.8], [0.0, 1.3, 0]);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('paruh', 'PARUH', scr(ds.duck.beakTip()), t, T.paruh, T.sapu - 0.06, { bg: COL.ORANGE }, -110);
        K.topTag('guna', 'GUNA PARUH 🦆', t, T.s2[0] + 0.1, T.sapu - 0.06, COL.BLUE);
        K.topTag('sapu', 'SAPU MINYAK ✨', t, T.sapu, T.seluruh - 0.06, COL.ORANGE);
        K.topTag('seluruh', 'KE SELURUH BULU! ✨', t, T.seluruh, T.s3[0] - 0.06, COL.PURPLE);
        return ds;
      }],
      // "Bulu yang rapat dan berminyak menolak air. Air pun bergolek jatuh!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        fe.set(t, { rainK: 1, t0: T.menolak - 0.9, roll: T.bergolek - 0.1, sheen: 1 });
        camMove(t, T.s3[0], T.tahu[0], [0.2, 3.6, 6.2], [0.1, -0.1, 0], [0.4, 3.3, 5.4], [0.3, -0.15, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('rapat', 'BULU RAPAT 🪶', t, T.s3[0] + 0.1, T.berminyak - 0.06, COL.PURPLE);
        K.topTag('minyak', 'DAN BERMINYAK ✨', t, T.berminyak, T.menolak - 0.06, COL.ORANGE);
        K.topTag('tolak', 'MENOLAK AIR! 💧', t, T.menolak, T.bergolek - 0.06, COL.BLUE);
        K.topTag('golek', 'AIR BERGOLEK JATUH!', t, T.bergolek, T.tahu[0] - 0.06, COL.TEAL);
        K.pinTag('titis', 'TITISAN AIR 💧', scr(fe.drop(1)), t, T.menolak + 0.2, T.bergolek - 0.06, { bg: COL.BLUE }, -110);
        K.bubble('kalis', 'KALIS AIR! 💧', t, T.bergolek + 0.4, T.tahu[0] - 0.06, 470, 110, POND);
        return fe;
      }],
      // "Tahu tak? Di bawah bulu luar, itik ada bulu halus yang memanaskan badannya!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        fe.set(t, { rainK: 0, sheen: 1, down: easeOut(inv(T.halus - 0.6, T.halus + 0.6, t)), warmK: easeInOut(inv(T.panas - 0.2, T.panas + 0.6, t)) });
        const k = easeInOut(inv(T.tahu[0], T.luar + 0.3, t));
        lookCam(V(0.4, 3.3, 5.4).lerp(V(0.2, 0.5, 6.4), k), V(0.3, -0.15, 0).lerp(V(0.2, -0.75, SZ), k), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.bawah - 0.06, COL.ORANGE);
        K.pinTag('luar', 'BULU LUAR', scr(fe.W(-1.6, 0.1, SZ)), t, T.luar - 0.1, T.panas - 0.06, { bg: COL.BLUE }, -110);
        K.pinTag('halus', 'BULU HALUS', scr(fe.W(0.9, -0.62, SZ)), t, T.halus, T.waah - 0.06, { bg: COL.PINK }, 150);
        K.topTag('panas', 'MEMANASKAN BADAN 🔥', t, T.panas, T.waah - 0.06, COL.RED);
        return fe;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'ITIK ADA BULU BERMINYAK\nYANG KALIS AIR!', 72],
        tip: [T.tip, 'JANGAN KEJAR ITIK DI KOLAM, YA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    ds.set(1.0, { sheen: 1, drip: 1 });
    K.lookCam(V(1.5, 1.9, 6.3), V(0.0, 1.65, 0), 50);
    return {
      world: ds, badge: 'EPISOD 137', title: 'KENAPA ITIK', title2: 'TAK BASAH?', style2: POND, size1: 110, size2: 124, y: 250,
    };
  },
});
void SX;
