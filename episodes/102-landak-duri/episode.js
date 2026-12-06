// THE CURIOUS AFFAN — Episode 102: "Kenapa Landak Ada Duri?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildForest, buildHair, A_FR, PORC } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const fr = buildForest();
const hair = buildHair();
const LEAF = { top: '#fff4e0', bot: '#8a5a32' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_FR;
    const kit = affanKit(K, fr, A, -0.15);
    const P = fr.porc;
    const porcAt = (x = 0, z = 0, yaw = 0.5) => {
      P.root.position.set(PORC.x + x, 0, PORC.z + z);
      P.root.rotation.y = yaw;
    };
    const away = () => fr.aff.root.position.set(60, 0, 60);
    const resetExtras = () => {
      fr.cat.root.visible = false;
      fr.baby.root.visible = false;
      fr.loose.forEach((q) => (q.visible = false));
    };
    const o = {
      num: 102, world: fr, style: LEAF, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        resetExtras();
        porcAt(0.1 * Math.sin(t * 0.5), 0, 0.5);
        P.set(t, { raise: 0.15 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.4, 2.4, A.z + 6.8], [A.x - 1.0, 1.2, A.z - 0.5], [A.x - 0.3, 2.2, A.z + 5.8], [A.x - 1.0, 1.3, A.z - 0.5], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA LANDAK\nADA DURI?', 108], jom: T.jom,
      zoom: () => [PORC.clone().add(V(0.6, 1.0, 2.4)), PORC.clone().add(V(0, 0.4, 0))],
    });
    const catFace = () => fr.cat.headWorld(V());
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Landak dalam hutan tu penuh duri tajam!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        resetExtras();
        kit.set(t, { ...POINT, yaw: -0.6, wow: 0.5, brow: 0.8, smile: 0.5, talk: 0 });
        porcAt(0, 0, 0.5);
        P.set(t, { raise: easeOut(inv(T.hook[0] + 0.8, T.hook[0] + 1.6, t)) });
        camMove(t, T.hook[0], T.q[0], [A.x - 0.2, 1.8, A.z + 4.4], [PORC.x + 0.4, 0.8, PORC.z], [PORC.x + 1.2, 1.2, PORC.z + 3.0], [PORC.x, 0.5, PORC.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('duri', 'PENUH DURI TAJAM!', scr(PORC.clone().add(V(0, 1.6, 0))), t, T.hook[0] + 1.2, T.q[0] - 0.06, { bg: COL.BROWN }, -30);
        return fr;
      }],
      ...intro.slice(2).map(asShot),
      // "Duri landak sebenarnya ialah bulu yang jadi keras dan tajam."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        hair.set(t, easeInOut(inv(T.keras - 0.6, T.keras + 1.0, t)));
        lookCam(V(0, 0.2, 7.2), V(0, 0.2, 0), 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('bulu', 'SEBENARNYA BULU!', t, T.s1[0] + 0.8, T.keras - 0.06, COL.BROWN);
        K.topTag('keras', 'JADI KERAS & TAJAM!', t, T.keras, T.s2[0] - 0.06, COL.RED);
        return hair;
      }],
      // "Bila ada musuh, landak tegakkan durinya dan goncang sampai berbunyi, untuk beri amaran!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        resetExtras();
        away();
        porcAt(0, 0, 0);
        P.set(t, { raise: easeOut(inv(T.musuh + 0.4, T.musuh + 1.4, t)), rattle: t > T.goncang ? 1 : 0 });
        const c = fr.cat;
        c.root.visible = true;
        c.root.position.set(PORC.x + lerp(4.6, 2.5, easeOut(inv(T.s2[0], T.musuh + 0.6, t))), 0, PORC.z + 0.1);
        c.root.rotation.y = -Math.PI / 2;
        c.pose({ t, sit: 0, walk: t < T.musuh + 0.6 ? t * 3 : null, headYaw: 0, tail: 1 });
        lookCam(V(PORC.x + 0.9, 1.5, PORC.z + 5.6), V(PORC.x + 0.9, 0.7, PORC.z), 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('musuh', 'ADA MUSUH!', t, T.musuh, T.goncang - 0.06, COL.RED);
        K.pinTag('krr', 'KRRR! KRRR!', scr(PORC.clone().add(V(0, 1.4, 0))), t, T.goncang, T.s3[0] - 0.06, { bg: COL.ORANGE }, -20);
        K.bubble('amaran', 'AMARAN!\nJANGAN DEKAT!', t, T.amaran - 0.3, T.s3[0] - 0.06, 1250, 120, LEAF);
        return fr;
      }],
      // "Landak tak boleh tembak durinya, tapi duri tu mudah tercabut dan tersangkut pada musuh!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        resetExtras();
        away();
        porcAt(0, 0, 0);
        P.set(t, { raise: 1, rattle: t < T.tercabut ? 0.5 : 0 });
        const c = fr.cat;
        c.root.visible = true;
        const touch = easeInOut(inv(T.tercabut - 1.0, T.tercabut, t));
        const run = easeInOut(inv(T.tercabut + 0.7, T.tahu[0] - 0.3, t));
        c.root.position.set(PORC.x + lerp(2.5, 1.75, touch) + 5 * run, 0, PORC.z + 0.1);
        c.root.rotation.y = -Math.PI / 2 + Math.PI * Math.min(1, run * 3);
        c.pose({ t, sit: 0, walk: run > 0 ? t * 4 : null, headPitch: 0.25 * touch * (1 - run), tail: 1 });
        c.root.updateMatrixWorld(true);
        const face = catFace();
        const stuck = t > T.tercabut;
        fr.loose.forEach((q, i) => {
          q.visible = stuck;
          if (!stuck) return;
          const k = easeOut(inv(T.tercabut, T.tercabut + 0.25, t));
          const from = PORC.clone().add(V(0.4, 0.7 + 0.06 * i, -0.2 + 0.08 * i));
          const to = c.head.localToWorld(V(-0.12 + 0.05 * (i % 3), -0.05 + 0.06 * Math.floor(i / 3), 0.32));
          q.position.copy(from.lerp(to, k));
          q.rotation.set(0, -Math.PI + c.root.rotation.y + Math.PI / 2 + 0.3 * (i - 2.5) * 0.3, 0.2 * (i % 2 ? 1 : -1));
        });
        lookCam(V(PORC.x + 0.9, 1.4, PORC.z + 5.0), V(PORC.x + 0.9, 0.7, PORC.z), 48);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('tembak', 'TEMBAK DURI? TAK BOLEH!', t, T.tembak - 0.3, T.tercabut - 0.06, COL.PURPLE);
        K.topTag('cabut', 'MUDAH TERCABUT!', t, T.tercabut, T.tahu[0] - 0.06, COL.RED);
        K.pinTag('aduh', 'ADUH!', scr(face.clone().add(V(0, 0.8, 0))), t, T.tercabut + 0.3, T.tahu[0] - 0.06, { bg: COL.ORANGE }, 20);
        return fr;
      }],
      // "Tahu tak? Anak landak lahir dengan duri yang lembut, kemudian jadi keras selepas beberapa jam!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        resetExtras();
        away();
        porcAt(-0.6, -0.3, 0.3);
        P.set(t, { raise: 0.1 });
        const b = fr.baby;
        b.root.visible = true;
        b.root.position.set(PORC.x + 0.7, 0, PORC.z + 0.4);
        b.root.rotation.y = 0.6;
        b.root.scale.setScalar(0.42);
        const hard = easeInOut(inv(T.keras2 - 0.4, T.keras2 + 1.0, t));
        b.set(t, { raise: 0.55 - 0.25 * hard, softK: 1 - hard });
        lookCam(V(PORC.x + 1.3, 1.1, PORC.z + 3.4), V(PORC.x + 0.3, 0.4, PORC.z), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.pinTag('anak', 'ANAK LANDAK', scr(b.root.position.clone().add(V(0, 0.8, 0))), t, T.tahu[0] + 1.0, T.waah - 0.06, { bg: COL.BROWN }, 20);
        K.topTag('lembut', 'DURI LEMBUT', t, T.lembut - 0.2, T.keras2 - 0.06, COL.PINK);
        K.topTag('keras2', 'BEBERAPA JAM... JADI KERAS!', t, T.keras2, T.waah - 0.06, COL.RED);
        return fr;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'DURI LANDAK\nIALAH PERISAI!', 100],
        tip: [T.tip, 'JANGAN PEGANG LANDAK!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    fr.aff.root.position.set(60, 0, 60);
    fr.cat.root.visible = false;
    fr.baby.root.visible = false;
    fr.porc.root.position.copy(PORC);
    fr.porc.root.rotation.y = 0.9;
    fr.porc.set(0.3, { raise: 1 });
    K.lookCam(PORC.clone().add(V(0.5, 1.3, 3.6)), PORC.clone().add(V(0, 0.75, 0)), 46);
    return { world: fr, badge: 'EPISOD 102', title: 'KENAPA LANDAK', title2: 'ADA DURI?', style2: LEAF, size1: 104, size2: 120, y: 250 };
  },
});
