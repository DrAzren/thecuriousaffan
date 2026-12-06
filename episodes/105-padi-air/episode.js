// THE CURIOUS AFFAN — Episode 105: "Kenapa Padi Ditanam Dalam Air?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildSawah, buildCut, buildGrain, A_SW, WATER_Y } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const sw = buildSawah();
const cut = buildCut();
const grain = buildGrain();
const PADI = { top: '#f4ffe0', bot: '#5ab83a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_SW;
    const kit = affanKit(K, sw, A, 0.1);
    const o = {
      num: 105, world: sw, style: PADI, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        sw.setWeeds(t, 0);
        sw.water.position.y = WATER_Y;
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 2.6, A.z + 7.2], [A.x - 0.4, 1.5, A.z - 1], [A.x + 0.3, 2.4, A.z + 6.2], [A.x - 0.4, 1.6, A.z - 1], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA PADI DITANAM\nDALAM AIR?', 88], jom: T.jom,
      zoom: () => [V(A.x - 0.6, 1.4, A.z - 1.6), V(A.x - 0.8, 0.4, A.z - 4)],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Sawah padi di kampung atuk penuh air!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { ...POINT, yaw: 0.9, wow: 0.4, brow: 0.8, smile: 1, talk: 0 });
        camMove(t, T.hook[0], T.q[0], [A.x + 2.2, 2.6, A.z + 4.4], [A.x - 0.6, 1.0, A.z - 4], [A.x + 2.6, 3.2, A.z + 3.2], [A.x - 1.4, 0.6, A.z - 7], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('sawah', 'SAWAH PENUH AIR!', t, T.hook[0] + 0.6, T.q[0] - 0.06, COL.BLUE);
        return sw;
      }],
      ...intro.slice(2).map(asShot),
      // "Padi suka air. Batangnya ada saluran udara, jadi akarnya boleh bernafas walaupun dalam air."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        cut.set(t, { airK: t > T.batang - 0.2 ? 1 : 0, rootGlow: easeOut(inv(T.akar, T.akar + 0.6, t)) });
        lookCam(V(0, 1.4, 8.8), V(0, 1.2, 0), 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('suka', 'PADI SUKA AIR 💧', t, T.s1[0] + 0.2, T.batang - 0.06, COL.BLUE);
        K.pinTag('saluran', 'SALURAN UDARA', scr(V(0.3, 2.4, 0.5)), t, T.batang, T.s2[0] - 0.06, { bg: COL.TEAL }, 30);
        K.pinTag('akar', 'AKAR BERNAFAS!', scr(V(0, -1.8, 0.5)), t, T.akar, T.s2[0] - 0.06, { bg: COL.GREEN }, 20);
        return cut;
      }],
      // "Air dalam sawah halang rumpai tumbuh, sebab kebanyakan rumpai tak tahan air bertakung!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        kit.set(t, {});
        sw.aff.root.position.set(60, 0, 60);
        const flood = easeInOut(inv(T.sebab, T.sebab + 1.6, t));
        sw.water.position.y = lerp(-0.02, WATER_Y + 0.08, flood);
        sw.setWeeds(t, easeOut(inv(T.s2[0], T.rumpai, t)), flood);
        lookCam(V(-0.6, 3.0, 3.1), V(-0.7, 0, 0.7), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('rumpai', 'RUMPAI', scr(V(-0.7, 0.7, 0.9)), t, T.rumpai, T.sebab - 0.06, { bg: COL.BROWN }, -20);
        K.topTag('takung', 'RUMPAI TAK TAHAN AIR!', t, T.sebab, T.s3[0] - 0.06, COL.RED);
        return sw;
      }],
      // "Air juga jaga suhu tanah, dan bantu padi dapat baja dengan mudah!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        cut.set(t, { airK: 0, feed: inv(T.baja - 0.2, T.tahu[0] - 0.2, t), rootGlow: easeOut(inv(T.baja + 0.6, T.baja + 1.2, t)) });
        lookCam(V(0, 1.2, 8.8), V(0, 1.0, 0), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('suhu', 'JAGA SUHU TANAH 🌡️', t, T.suhu - 0.2, T.baja - 0.06, COL.ORANGE);
        K.topTag('baja', 'BAJA SAMPAI KE AKAR!', t, T.baja, T.tahu[0] - 0.06, COL.GREEN);
        return cut;
      }],
      // "Tahu tak? Nasi yang kita makan ialah biji padi yang dibuang kulitnya!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        grain.set(t, { open: easeInOut(inv(T.dibuang - 0.2, T.dibuang + 0.8, t)), bowlK: easeOut(inv(T.nasi - 0.2, T.nasi + 0.5, t)) });
        lookCam(V(0, -0.6, 6.8), V(0, -0.8, 0), 48);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('nasi', 'NASI = BIJI PADI', t, T.nasi, T.dibuang - 0.06, COL.GOLD);
        K.topTag('kulit', 'KULIT DIBUANG!', t, T.dibuang, T.waah - 0.06, COL.BROWN);
        return grain;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'PADI PANDAI HIDUP\nDALAM AIR!', 96],
        tip: [T.tip, 'JANGAN BAZIRKAN NASI!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    sw.setWeeds(0, 0);
    sw.aff.root.position.copy(A_SW);
    sw.aff.pose({ yaw: 0.1, smile: 1, blink: 0, talk: 0 });
    K.lookCam(V(A_SW.x + 1.8, 3.0, A_SW.z + 8.4), V(A_SW.x - 0.6, 2.2, A_SW.z - 3), 50);
    return { world: sw, badge: 'EPISOD 105', title: 'KENAPA PADI DITANAM', title2: 'DALAM AIR?', style2: PADI, size1: 86, size2: 116, y: 250 };
  },
});
