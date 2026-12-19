// THE CURIOUS AFFAN — Episode 148: "Kenapa Kita Ada Kening?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark148, buildFaceStudio, BROWS, surf, A_PK } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark148();
const fs = buildFaceStudio();
const HOT = { top: '#fff4e0', bot: '#ff8a3d' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, backOut, scr, lookCam, camMove, POSES } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const o = {
      num: 148, world: pk, style: HOT, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        const wag = t >= T.tip && t < T.apa ? POSES.wagR(t) : {};
        kit.set(t, { ...p, ...wag });
        pk.sweat(t, t < T.jom[1] ? 1 : 0);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.2, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KITA\nADA KENING?', 96], jom: T.jom,
      zoom: () => { const h = kit.head(); return [h.clone().add(V(0.05, 0.3, 0.7)), h.clone().add(V(0, 0.28, 0))]; },
    });
    // face camera helper
    const faceCam = (t, a, b, z0, z1, y0 = 0.1, y1 = 0.2, l0 = -0.35, l1 = -0.2) => camMove(t, a, b, [0.0, y0, z0], [0, l0, 0], [0.0, y1, z1], [0, l1, 0], 46);
    const N = BROWS.neutral;
    const ARROW = (k) => {
      for (const s of [-1, 1]) K.arrow(scr(surf(s * 0.5, 1.0, 0.15)), scr(surf(s * 1.3, 0.05, 0.15)), k, COL.GREEN, 12);
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Affan berpeluh, tapi peluh tak masuk mata!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { smile: 0.8, brow: 0.2, lookY: 0.35, bob: 0.03 * Math.sin(t * 9) });
        const h = kit.head();
        camMove(t, T.hook[0], T.q[0], [h.x + 0.35, h.y + 0.05, h.z + 2.5], [h.x, h.y - 0.05, h.z], [h.x + 0.25, h.y + 0.05, h.z + 2.05], [h.x, h.y - 0.02, h.z], 42);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('peluh', 'AFFAN BERPELUH! 💦', t, T.hook[0] + 0.1, T.peluh - 0.06, COL.BLUE);
        K.topTag('takmasuk', 'TAPI TAK MASUK MATA! 👀', t, T.peluh, T.q[0] - 0.06, COL.GREEN);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Kening tumbuh melengkung di atas mata kita."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const grow = easeOut(inv(T.s1[0] + 0.2, T.melengkung, t));
        const arch = inv(T.melengkung - 0.1, T.melengkung + 0.3, t) * (1 - inv(T.s2[0] - 0.4, T.s2[0], t)) * (0.75 + 0.25 * Math.sin(t * 8));
        const up = easeOut(inv(T.atas, T.atas + 0.4, t));
        fs.set(t, { face: { brow: N, grow, arch, lash: 0.8, lookY: up, mouth: 'smile' } });
        faceCam(t, T.s1[0], T.s2[0], 9.2, 8.2);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('kening', 'KENING', scr(fs.brow(-1, 0.5)), t, T.s1[0] + 0.3, T.melengkung - 0.06, { bg: COL.ORANGE }, -110);
        K.topTag('lengkung', 'MELENGKUNG 🌈', t, T.melengkung - 0.06, T.atas - 0.06, COL.ORANGE);
        K.topTag('atas', 'DI ATAS MATA 👀', t, T.atas, T.s2[0] - 0.06, COL.BLUE);
        return fs;
      }],
      // "Bila berpeluh atau kena hujan, kening alirkan air ke tepi, jauh dari mata!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const dk = easeOut(inv(T.berpeluh2 - 0.1, T.berpeluh2 + 0.5, t));
        const rainK = easeOut(inv(T.hujan - 0.2, T.hujan + 0.4, t));
        const happy = easeOut(inv(T.jauh, T.jauh + 0.3, t));
        fs.set(t, { face: { brow: N, lash: 0.8, mouth: happy > 0.5 ? 'grin' : 'smile', lookY: 0.6 * (1 - happy) }, drops: dk, rainK, flow: T.alirkan - 0.3 });
        camMove(t, T.s2[0], T.s3[0], [0, 0.55, 7.9], [0, 0.15, 0], [0, 0.55, 7.4], [0, 0.2, 0], 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        ARROW(easeOut(inv(T.alirkan + 0.2, T.alirkan + 0.8, t)) * (1 - inv(T.s3[0] - 0.3, T.s3[0] - 0.1, t)));
        K.topTag('peluh2', 'PELUH 💦', t, T.berpeluh2, T.hujan - 0.06, COL.BLUE);
        K.topTag('hujan', 'HUJAN 🌧️', t, T.hujan, T.alirkan - 0.06, COL.TEAL);
        K.topTag('tepi', 'KENING ALIRKAN KE TEPI', t, T.alirkan, T.jauh - 0.06, COL.GREEN);
        K.topTag('jauh', 'JAUH DARI MATA! 👀', t, T.jauh, T.s3[0] - 0.06, COL.GREEN);
        return fs;
      }],
      // "Kening juga bantu kita tunjuk perasaan:"
      [T.s3[0] - 0.04, T.terkejut - 0.04, (t) => {
        const w = 0.09 * Math.sin((t - T.s3[0]) * 7) * inv(T.s3[0] + 0.2, T.s3[0] + 0.5, t);
        fs.set(t, { face: { brow: N, lash: 0.8, wiggle: w, mouth: 'smile', lookX: 0.4 * Math.sin(t * 2) } });
        faceCam(t, T.s3[0], T.terkejut, 8.6, 8.0);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('rasa', 'TUNJUK PERASAAN 🎭', t, T.perasaan - 0.3, T.terkejut - 0.06, COL.PURPLE);
        return fs;
      }],
      // "terkejut, marah, atau gembira!"
      [T.terkejut - 0.04, T.tahu[0] - 0.04, (t) => {
        const ks = [T.terkejut, T.marah, T.gembira].map((a) => backOut(inv(a - 0.12, a + 0.22, t)));
        fs.set(t, { trioK: ks });
        const c = fs.trioAt(2).add(V(0, 0.765, 0));
        lookCam(c.clone().add(V(0, 0.15, 9.1)), c.clone().add(V(0, 0.15, 0)), 46);
        K.flash(1 - inv(T.terkejut - 0.04, T.terkejut + 0.2, t));
        K.tagAt('tk', 'TERKEJUT 😮', 265, 330, t, T.terkejut, T.tahu[0] - 0.06, COL.PURPLE, true);
        K.tagAt('mr', 'MARAH 😠', 815, 330, t, T.marah, T.tahu[0] - 0.06, COL.RED, true);
        K.tagAt('gb', 'GEMBIRA 😄', 905, 1150, t, T.gembira, T.tahu[0] - 0.06, COL.GREEN, true);
        return fs;
      }],
      // "Tahu tak? Bulu mata pula bantu halang habuk masuk ke mata!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const lash = 0.8 + 0.4 * easeOut(inv(T.bulu - 0.1, T.bulu + 0.4, t));
        fs.set(t, { face: { brow: N, lash, mouth: 'smile', lookX: 0.2 }, dustT: T.bulu + 0.4 });
        const E = fs.eyeR();
        camMove(t, T.tahu[0], T.waah, [E.x + 0.75, E.y - 0.05, E.z + 3.3], [E.x - 0.05, E.y + 0.3, E.z], [E.x + 0.6, E.y - 0.05, E.z + 2.8], [E.x - 0.05, E.y + 0.3, E.z], 42);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.bulu - 0.06, COL.ORANGE);
        K.pinTag('bulu', 'BULU MATA', scr(E.clone().add(V(0.35, 0.45, 0.2))), t, T.bulu, T.halang - 0.06, { bg: COL.ORANGE }, -60);
        K.topTag('halang', 'HALANG HABUK! 🚫', t, T.halang - 0.1, T.waah - 0.06, COL.RED);
        return fs;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KENING IALAH PAYUNG\nKECIL UNTUK MATA!', 80],
        tip: [T.tip, 'JANGAN GOSOK MATA DENGAN TANGAN KOTOR!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const t = 16.9;
    fs.set(t, { face: { brow: BROWS.neutral, lash: 0.8, mouth: 'grin' }, drops: 1, rainK: 0, flow: T.alirkan - 0.3 });
    K.lookCam(V(0, 0.59, 9.4), V(0, 0.59, 0), 46);
    return {
      world: fs, badge: 'EPISOD 148', title: 'KENAPA KITA', title2: 'ADA KENING?', style2: HOT, size1: 100, size2: 120, y: 250, logoY: 1620,
      after: (K2) => { for (const s of [-1, 1]) K2.arrow(K2.scr(surf(s * 0.5, 1.0, 0.15)), K2.scr(surf(s * 1.3, 0.05, 0.15)), 1, COL.GREEN, 12); },
    };
  },
});
