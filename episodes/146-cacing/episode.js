// THE CURIOUS AFFAN — Episode 146: "Macam Mana Cacing Hidup dalam Tanah?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark146, buildSoil146, A_PK, HOLE } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark146();
const sl = buildSoil146();
const SOIL = { top: '#fff4e0', bot: '#c8783a' };
const WORM = { top: '#ffffff', bot: '#ff5c9a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.15);
    const aff = pk.aff;
    // washing hands for the tip: both hands in front, rubbing
    const RUB = (t) => {
      const a = t * 9;
      return {
        armL: { reach: [0.1 + 0.05 * Math.cos(a), 0.78 + 0.04 * Math.sin(a), 0.62], pole: [1, -0.6, -0.2] },
        armR: { reach: [-0.1 - 0.05 * Math.cos(a), 0.78 - 0.04 * Math.sin(a), 0.62], pole: [-1, -0.6, -0.2] },
        headPitch: 0.25, lookY: -0.5,
      };
    };
    const o = {
      num: 146, world: pk, style: SOIL, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        if (t > T.tip - 0.04 && t < T.apa - 0.04) {
          kit.set(t, { ...p, ...RUB(t) });
          const hl = aff.parts.arms.L.hand.getWorldPosition(V());
          const hr = aff.parts.arms.R.hand.getWorldPosition(V());
          pk.set(t, { soapK: easeOut(inv(T.tip, T.tip + 0.5, t)), soapAt: hl.add(hr).multiplyScalar(0.5) });
        } else {
          pk.set(t, {});
          kit.set(t, p);
        }
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.9, 2.5, A.z + 6.6], [A.x - 0.8, 1.1, A.z], [A.x - 0.8, 2.3, A.z + 5.8], [A.x - 0.8, 1.15, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA CACING\nHIDUP DALAM TANAH?', 84], jom: T.jom,
      zoom: () => [HOLE.clone().add(V(0, 1.0, 0.6)), HOLE.clone().add(V(0, -0.5, 0))],
    });
    // camera on the soil block: look at (cx, cy) on the front face, visible height h
    const soilCam = (cx, cy, h, dx = 0, dy = 0.4) => lookCam(V(cx + dx, cy + dy, 0.62 + h / (2 * Math.tan((25 * Math.PI) / 180))), V(cx, cy, 0.62), 50);
    const W0 = 0.55, W1 = 0.97; // the worm's head along the tunnel (start, end of digging)
    const headAt = (t) => W0 + (W1 - W0) * easeInOut(inv(T.panjang, T.terowong + 0.5, t));
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Lepas hujan, ada cacing keluar dari tanah!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        pk.set(t, { out: easeInOut(inv(T.cacing - 0.4, T.keluar + 0.9, t)) });
        kit.set(t, { ...POINT, yaw: -0.45, headPitch: 0.25, lookX: -0.5, lookY: -0.6, wow: 0.5 * easeOut(inv(T.cacing, T.cacing + 0.3, t)), brow: 0.8, smile: 0.8, talk: 0 });
        camMove(t, T.hook[0], T.q[0], [HOLE.x - 0.3, 1.5, HOLE.z + 2.9], [HOLE.x + 0.5, 0.55, HOLE.z - 0.4], [HOLE.x - 0.25, 1.25, HOLE.z + 2.3], [HOLE.x + 0.45, 0.45, HOLE.z - 0.2], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('hujan', 'LEPAS HUJAN 🌧️', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.BLUE);
        K.pinTag('cacing', 'CACING 🪱', scr(pk.wormHead().add(V(0, 0.15, 0))), t, T.cacing + 0.1, T.q[0] - 0.06, { bg: COL.PINK }, -110);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Cacing tiada kaki, tapi badannya ada gelang-gelang otot."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        sl.set(t, { dig: W0, head: W0, len: 0.42, wave: 0.15, phase: t * 0.3, glowK: easeOut(inv(T.gelang - 0.1, T.gelang + 0.4, t)) });
        const m = sl.wormAt(W0 - 0.21);
        const k = easeInOut(inv(T.s1[0], T.s2[0], t));
        soilCam(m.x, m.y + 0.45, 4.2 - 0.5 * k, 0.3, 0.6);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('kaki', 'TIADA KAKI 🚫', t, T.tiada - 0.1, T.gelang - 0.06, COL.RED);
        K.topTag('otot', 'GELANG-GELANG OTOT 💪', t, T.gelang, T.s2[0] - 0.06, COL.GOLD);
        K.pinTag('gelang', 'GELANG OTOT', scr(sl.wormAt(W0 - 0.3).add(V(0, -0.25, 0.2))), t, T.otot, T.s2[0] - 0.06, { bg: COL.ORANGE }, 120);
        return sl;
      }],
      // "Ia memanjang dan mengecut badan, dengan bulu halus mencengkam tanah, ..."
      [T.s2[0] - 0.04, T.lalu - 0.04, (t) => {
        const head = headAt(t);
        const bk = easeOut(inv(T.bulu - 0.2, T.bulu + 0.3, t));
        sl.set(t, { dig: head, head, len: 0.42, wave: easeOut(inv(T.s2[0], T.panjang + 0.2, t)), phase: t * 0.9, bristle: bk });
        const m = sl.wormAt(head - 0.2);
        const zoom = easeInOut(inv(T.bulu - 0.4, T.bulu + 0.3, t));
        soilCam(m.x, m.y + 0.35 * (1 - zoom), 4.0 - 1.4 * zoom, 0.3, 0.5);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('panjang', 'MEMANJANG ↔️', t, T.panjang - 0.1, T.kecut - 0.06, COL.BLUE);
        K.topTag('kecut', 'MENGECUT 🤏', t, T.kecut - 0.05, T.bulu - 0.26, COL.ORANGE);
        K.pinTag('bulu', 'BULU HALUS', scr(sl.wormAt(head - 0.2).add(V(0, -0.25, 0.2))), t, T.bulu - 0.1, T.lalu - 0.06, { bg: COL.BROWN }, 130);
        K.topTag('cengkam', 'MENCENGKAM TANAH ✊', t, T.cengkam - 0.1, T.lalu - 0.06, COL.GREEN);
        return sl;
      }],
      // "... lalu menggali terowong!"
      [T.lalu - 0.04, T.s3[0] - 0.04, (t) => {
        const head = headAt(t);
        sl.set(t, { dig: head, head, len: 0.42, wave: 1, phase: t * 0.9, bristle: 0.6, crumbK: easeOut(inv(T.gali - 0.2, T.gali + 0.3, t)) });
        const k = easeInOut(inv(T.lalu, T.s3[0], t));
        soilCam(-0.6 + 0.7 * k, -1.35 + 0.2 * k, 5.2, 0.2, 0.6);
        K.flash(1 - inv(T.lalu - 0.04, T.lalu + 0.2, t));
        K.topTag('gali', 'MENGGALI TEROWONG! ⛏️', t, T.gali - 0.1, T.s3[0] - 0.06, COL.BROWN);
        return sl;
      }],
      // "Cacing bernafas melalui kulitnya yang lembap!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        sl.set(t, { dig: W1, head: W1 - 0.04, len: 0.42, wave: 0.3, phase: t * 0.4, breathe: easeOut(inv(T.nafas - 0.2, T.nafas + 0.4, t)), wetK: easeOut(inv(T.kulit - 0.2, T.kulit + 0.4, t)) });
        const m = sl.wormAt(W1 - 0.25);
        soilCam(m.x - 0.1, m.y, 4.0, 0.2, 0.5);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('nafas', 'BERNAFAS MELALUI KULIT', t, T.nafas - 0.1, T.tahu[0] - 0.06, COL.BLUE);
        K.pinTag('lembap', 'KULIT LEMBAP 💧', scr(sl.wormAt(W1 - 0.3).add(V(0.35, -0.2, 0.2))), t, T.lembap - 0.1, T.tahu[0] - 0.06, { bg: COL.TEAL }, 120);
        return sl;
      }],
      // "Tahu tak? Cacing makan daun reput, dan najisnya menyuburkan tanah!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        sl.set(t, {
          dig: W1, head: W1, len: 0.42, wave: 0.4, phase: t * 0.5,
          eat: easeInOut(inv(T.makan, T.reput + 0.8, t)),
          poo: easeOut(inv(T.najis - 0.1, T.najis + 0.6, t)),
          richK: easeOut(inv(T.subur - 0.2, T.subur + 0.8, t)),
          perk: easeOut(inv(T.subur, T.subur + 1.0, t)),
        });
        camMove(t, T.tahu[0], T.waah, [0.85, 1.5, 6.0], [0.75, -0.35, 0.6], [0.85, 1.3, 5.4], [0.75, -0.35, 0.6], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.makan - 0.06, COL.ORANGE);
        K.pinTag('daun', 'DAUN REPUT 🍂', scr(sl.leafPos().add(V(0, 0.2, 0))), t, T.daun - 0.2, T.najis - 0.06, { bg: COL.BROWN }, -90);
        K.pinTag('najis', 'NAJIS CACING', scr(V(1.15, -0.65, 0.6)), t, T.najis, T.waah - 0.06, { bg: COL.GREY }, 110);
        K.topTag('subur', 'TANAH JADI SUBUR! 🌱', t, T.subur - 0.1, T.waah - 0.06, COL.GREEN);
        return sl;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'CACING IALAH\nKAWAN BAIK TANAH!', 88],
        tip: [T.tip, 'BASUH TANGAN SELEPAS MAIN TANAH, YA!', {}, (t) => {
          const h = kit.head();
          lookCam(h.clone().add(V(0.25, -0.05, 3.3)), h.clone().add(V(0, -0.65, 0)), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    sl.set(3.0, { dig: 0.97, head: 0.9, len: 0.42, wave: 0.6, phase: 0.4, perk: 1, breathe: 1, wetK: 1 });
    K.lookCam(K.V(0.1, -0.3, 6.0), K.V(0.1, -1.25, 0.6), 50);
    return { world: sl, badge: 'EPISOD 146', title: 'MACAM MANA CACING', title2: 'HIDUP DALAM TANAH?', style2: WORM, size1: 92, size2: 92, y: 250 };
  },
});
