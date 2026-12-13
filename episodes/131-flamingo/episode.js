// THE CURIOUS AFFAN — Episode 131: "Kenapa Flamingo Warna Merah Jambu?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildNest131, buildFeed131, A_L } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const lagoon = buildNest131();
const feed = buildFeed131();
const PINKB = { top: '#fff0f6', bot: '#ff5c9a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_L;
    const kit = affanKit(K, lagoon, A, 0.1);
    const nestAt = () => lagoon.nest.position.clone().add(V(0, 0.55, 0));
    const o = {
      num: 131, world: lagoon, style: PINKB, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        lagoon.setFlock(t, {});
        lagoon.setNest(t, { hatch: t > T.s1[0] ? 1 : 0 });
        lagoon.plate.g.visible = false;
        lagoon.bite.visible = false;
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.3, 1.6, A.z + 4.4], [A.x - 0.5, 1.0, A.z - 1.2], [A.x + 0.2, 1.5, A.z + 3.7], [A.x - 0.5, 1.0, A.z - 1.2], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA FLAMINGO\nWARNA MERAH JAMBU?', 84], jom: [T.jom[0], T.s1[0] - 0.04],
      zoom: () => [V(-0.4, 1.4, 1.4), V(-1.0, 1.0, -1.5)],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Burung flamingo warna merah jambu!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { armR: { reach: [-0.6, 1.2, 0.45], pole: [-1, -0.5, -0.3], point: 1 }, yaw: -0.7, headYaw: -0.25, brow: 0.6, smile: 1, wow: 0.3 });
        camMove(t, T.hook[0], T.q[0], [A.x + 0.15, 1.25, A.z + 3.0], [A.x - 0.45, 1.0, A.z - 2.5], [A.x + 0.1, 1.2, A.z + 2.6], [A.x - 0.5, 1.0, A.z - 2.5], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('fl', 'BURUNG FLAMINGO 🦩', t, T.burung + 0.05, T.merah - 0.06, COL.BLUE);
        K.topTag('mj', 'WARNA MERAH JAMBU! 💗', t, T.merah, T.q[0] - 0.06, COL.PINK);
        return lagoon;
      }],
      ...intro.slice(2).map(asShot),
      // "Anak flamingo menetas dengan bulu kelabu!"
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        lagoon.setFlock(t, {});
        lagoon.setNest(t, { hatch: inv(T.menetas - 0.6, T.menetas + 0.9, t) });
        kit.set(t, {});
        const n = nestAt();
        camMove(t, T.s1[0], T.s2[0], [n.x - 0.4, n.y + 0.75, n.z + 3.2], [n.x - 0.3, n.y + 0.3, n.z - 0.6], [n.x - 0.3, n.y + 0.6, n.z + 2.6], [n.x - 0.25, n.y + 0.25, n.z - 0.6], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('anak', 'ANAK FLAMINGO 🐣', t, T.s1[0] + 0.05, T.menetas - 0.06, COL.PINK);
        K.topTag('tetas', 'MENETAS! 🥚', t, T.menetas, T.bulu - 0.06, COL.ORANGE);
        K.bubble('kelabu', 'BULU KELABU!', t, T.bulu, T.s2[0] - 0.06, 430, 120, { top: '#ffffff', bot: '#8a8a9a' });
        return lagoon;
      }],
      // "Flamingo makan udang kecil dan alga,"
      [T.s2[0] - 0.04, T.pigmen - 0.04, (t) => {
        feed.set(t, { feed: 1, eat: easeOut(inv(T.makan - 0.3, T.makan + 0.5, t)), pink: 0 });
        camMove(t, T.s2[0], T.pigmen, [0.45, 0.3, 4.4], [0.4, -0.05, 0], [0.5, 0.15, 3.8], [0.45, -0.2, 0], 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('makan', 'FLAMINGO MAKAN 😋', t, T.s2[0] + 0.05, T.udang - 0.06, COL.PINK);
        K.topTag('udang', 'UDANG KECIL 🦐', t, T.udang, T.pigmen - 0.06, COL.ORANGE);
        K.topTag('alga', 'ALGA 🌿', t, T.alga, T.pigmen - 0.06, COL.GREEN, 430);
        return feed;
      }],
      // "yang ada pigmen oren dan merah."
      [T.pigmen - 0.04, T.s3[0] - 0.04, (t) => {
        feed.set(t, { feed: 1, eat: 1, dotK: easeOut(inv(T.pigmen - 0.1, T.pigmen + 0.4, t)), pink: 0 });
        const m = feed.mouth();
        camMove(t, T.pigmen, T.s3[0], [m.x + 0.1, m.y + 0.1, 2.6], [m.x - 0.05, m.y - 0.1, 0], [m.x + 0.05, m.y + 0.1, 2.2], [m.x - 0.05, m.y - 0.1, 0], 50);
        K.flash(1 - inv(T.pigmen - 0.04, T.pigmen + 0.22, t));
        K.topTag('pig', 'PIGMEN OREN & MERAH 🔴🟠', t, T.pigmen, T.s3[0] - 0.06, COL.RED);
        return feed;
      }],
      // "Pigmen itu masuk ke dalam bulu, jadi flamingo bertukar merah jambu!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        feed.set(t, {
          feed: 1 - easeInOut(inv(T.s3[0], T.masuk + 0.2, t)), eat: 1 - inv(T.s3[0], T.masuk, t), foodK: 1 - inv(T.s3[0] + 0.3, T.masuk + 0.3, t),
          flow: easeOut(inv(T.masuk - 0.3, T.masuk + 0.3, t)) * (1 - inv(T.bertukar + 0.6, T.bertukar + 1.2, t)),
          pink: easeInOut(inv(T.bulu2, T.bertukar + 0.7, t)),
        });
        camMove(t, T.s3[0], T.tahu[0], [0.55, 1.0, 4.5], [0.3, 0.8, 0], [0.45, 1.0, 4.0], [0.3, 0.85, 0], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('masuk', 'PIGMEN MASUK KE DALAM BULU', t, T.masuk - 0.1, T.bertukar - 0.06, COL.ORANGE);
        K.bubble('pink', 'MERAH JAMBU! 💗', t, T.bertukar, T.tahu[0] - 0.06, 430, 120, PINKB);
        return feed;
      }],
      // "Tahu tak? Flamingo suka berdiri dengan satu kaki, walaupun ketika tidur!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        lagoon.setFlock(t, { oneLeg: easeInOut(inv(T.tahu[0] + 0.3, T.satu, t)), sleep: easeInOut(inv(T.walaupun - 0.2, T.walaupun + 0.8, t)), feedSome: 0 });
        lagoon.setNest(t, { hatch: 1 });
        kit.set(t, {});
        camMove(t, T.tahu[0], T.waah, [0.2, 1.1, 3.0], [-0.3, 0.8, -1.2], [0.0, 1.15, 2.4], [-0.45, 0.9, -1.0], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.berdiri - 0.06, COL.ORANGE);
        K.topTag('satu', 'BERDIRI DENGAN SATU KAKI 🦩', t, T.berdiri, T.waah - 0.06, COL.BLUE);
        K.bubble('tidur', 'WALAUPUN\nKETIKA TIDUR! 😴', t, T.walaupun, T.waah - 0.06, 560, 92, PINKB);
        return lagoon;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'FLAMINGO MERAH JAMBU\nSEBAB MAKANANNYA!', 78],
        tip: [T.tip, 'MAKAN MAKANAN BERKHASIAT, YA! 🥦', {}, (t) => {
          // Affan holds a plate of fruit and vegetables and takes a bite
          const ch = 0.5 + 0.5 * Math.sin((t - T.tip) * 5);
          const bite = Math.min(1, Math.max(0, (Math.sin((t - T.tip) * 2.2 - 1.2) + 0.2) * 1.4));
          kit.set(t, {
            armL: { reach: [0.32, 0.72, 0.62], pole: [1, -0.6, -0.2], wx: 0 },
            armR: { reach: [-0.3 + 0.25 * bite, 0.8 + 0.62 * bite, 0.62], pole: [-1, -0.6, -0.2] },
            smile: 1, brow: 0.4, talk: bite > 0.8 ? 0.6 * ch : K.talk(t),
          });
          const aff = lagoon.aff;
          const hl = aff.parts.arms.L.hand.getWorldPosition(V());
          lagoon.plate.g.visible = true;
          lagoon.plate.g.position.copy(hl).add(V(-0.12, 0.05, 0.06));
          lagoon.plate.g.scale.setScalar(0.85);
          const hr = aff.parts.arms.R.hand.getWorldPosition(V());
          lagoon.bite.visible = true;
          lagoon.bite.position.copy(hr).add(V(0.0, 0.07, 0.05));
          const h = kit.head();
          lookCam(h.clone().add(V(0.25, -0.15, 3.3)), h.clone().add(V(0, -0.55, 0)), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    feed.set(20.5, { feed: 0, pink: 1, flow: 0, foodK: 0 });
    K.lookCam(V(0.7, 1.0, 4.4), V(0.3, 0.85, 0), 50);
    return { world: feed, badge: 'EPISOD 131', title: 'KENAPA FLAMINGO', title2: 'WARNA MERAH JAMBU?', style2: PINKB, size1: 96, size2: 88, y: 250 };
  },
});
