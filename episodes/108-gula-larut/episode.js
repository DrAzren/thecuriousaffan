// THE CURIOUS AFFAN — Episode 108: "Ke Mana Gula Pergi Bila Masuk Dalam Air?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen108, buildMolecules, buildHotCold, buildDish, AFF_POS, GLASS_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen108();
const mol = buildMolecules();
const hc = buildHotCold();
const dish = buildDish();
const SUGAR = { top: '#ffffff', bot: '#ff5a8a' };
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
    const g = GLASS_AT;
    const o = {
      num: 108, world: kitchen, style: SUGAR, head: kit.head, close: (d = 3.0) => kit.close(d),
      set: (t, p = {}) => {
        kitchen.set(t, { drop: 1, stir: 0, gone: 1 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [1.2, 2.6, 5.6], [0.9, 1.75, -1.0], [1.05, 2.5, 5.0], [0.9, 1.75, -1.0], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KE MANA GULA PERGI\nBILA MASUK DALAM AIR?', 84], jom: T.jom,
      zoom: () => [g.clone().add(V(0.1, 0.5, 1.2)), g.clone().add(V(0, 0.25, 0))],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Gula dalam air sirap tiba-tiba hilang!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kitchen.set(t, {
          drop: inv(T.hook[0], T.hook[0] + 1.0, t),
          stir: t > T.hook[0] + 1.0 ? 1 : 0,
          gone: easeInOut(inv(T.hook[0] + 1.4, T.hook[1] - 0.1, t)),
        });
        kit.set(t, { ...POINT_R, yaw: -0.2, wow: 0.6, brow: 0.9, smile: 0.8, talk: 0 });
        camMove(t, T.hook[0], T.q[0], [g.x - 0.4, g.y + 0.7, g.z + 1.9], [g.x + 0.3, g.y + 0.3, g.z], [g.x - 0.25, g.y + 0.5, g.z + 1.2], [g.x + 0.05, g.y + 0.2, g.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('gula', 'GULA', scr(g.clone().add(V(0.12, 0.75, 0))), t, T.hook[0] + 0.1, T.hook[0] + 1.6, { bg: COL.PINK }, -20);
        K.topTag('hilang', 'GULA HILANG?! 😲', t, T.hook[1] - 0.6, T.q[0] - 0.06, COL.RED);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Gula sebenarnya tak hilang. Ia pecah jadi zarah yang sangat kecil."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        mol.set(t, { speed: 0.6, dissolve: 0.18 * easeOut(inv(T.pecah, T.kecil, t)) });
        const k = easeInOut(inv(T.s1[0], T.pecah, t));
        lookCam(V(0, 0, 12 - 4 * k), V(0, 0, 0), 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('tak', 'GULA TAK HILANG!', t, T.s1[0] + 0.2, T.pecah - 0.06, COL.GREEN);
        K.pinTag('zarah', 'ZARAH GULA', scr(V(0.1, 0.55, 0.4)), t, T.pecah, T.s2[0] - 0.06, { bg: COL.PINK }, -20);
        K.pinTag('air', 'ZARAH AIR', scr(V(-1.1, -1.6, 0.4)), t, T.pecah + 0.5, T.s2[0] - 0.06, { bg: COL.BLUE }, 20);
        K.topTag('kecil', 'SANGAT KECIL! 🔍', t, T.kecil - 0.2, T.s2[0] - 0.06, COL.PURPLE);
        return mol;
      }],
      // "Zarah air bergerak dan langgar gula, sampai gula terpisah dan bercampur sekata dalam air. Itulah melarut!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        mol.set(t, {
          speed: 1.0,
          bump: inv(T.langgar - 0.3, T.langgar, t) * (1 - inv(T.sekata, T.sekata + 0.5, t)),
          dissolve: 0.18 + 0.82 * easeInOut(inv(T.langgar + 0.2, T.melarut, t)),
        });
        lookCam(V(0, 0, 8.4), V(0, 0, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('langgar', 'ZARAH AIR LANGGAR GULA 💥', t, T.langgar - 0.3, T.terpisah - 0.06, COL.BLUE);
        K.topTag('pisah', 'GULA TERPISAH...', t, T.terpisah, T.sekata - 0.06, COL.PINK);
        K.topTag('sekata', 'BERCAMPUR SEKATA', t, T.sekata, T.melarut - 0.06, COL.TEAL);
        K.bubble('larut', 'MELARUT!', t, T.melarut, T.s3[0] - 0.06, 1250, 140, SUGAR);
        return mol;
      }],
      // "Dalam air panas, zarah air bergerak lebih laju, jadi gula larut lebih cepat!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        hc.set(t, { dc: 0.35 * easeInOut(inv(T.laju, T.tahu[0], t)), dh: easeInOut(inv(T.laju, T.cepat + 0.3, t)), hotK: 1 });
        lookCam(V(0, 0.2, 7.6), V(0, 0.2, 0), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.pinTag('sejuk', 'AIR SEJUK ❄️', scr(V(-0.95, 2.1, 0)), t, T.s3[0] + 0.2, T.tahu[0] - 0.06, { bg: COL.BLUE }, -10);
        K.pinTag('panas', 'AIR PANAS 🔥', scr(V(0.95, 2.1, 0)), t, T.panas, T.tahu[0] - 0.06, { bg: COL.RED }, 10);
        K.topTag('laju', 'ZARAH LEBIH LAJU!', t, T.laju - 0.2, T.cepat - 0.06, COL.ORANGE);
        K.topTag('cepat', 'LARUT LEBIH CEPAT!', t, T.cepat, T.tahu[0] - 0.06, COL.RED);
        return hc;
      }],
      // "Tahu tak? Kalau air tu dibiarkan kering, kristal gula akan muncul semula!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        dish.set(t, { dry: easeInOut(inv(T.kering - 0.2, T.muncul + 0.8, t)) });
        lookCam(V(0, 4.4, 5.4), V(0, 0.1, 0), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('kering', 'BIARKAN AIR KERING ☀️', t, T.kering - 0.2, T.kristal - 0.06, COL.GOLD);
        K.bubble('kristal', 'KRISTAL GULA\nMUNCUL SEMULA!', t, T.kristal, T.waah - 0.06, 1250, 110, SUGAR);
        return dish;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'GULA MASIH ADA,\nCUMA TERLALU KECIL!', 84],
        tip: [T.tip, 'KURANGKAN AIR MANIS, YA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    mol.set(3.0, { speed: 1, dissolve: 0.45 });
    K.lookCam(V(0, -0.4, 7.4), V(0, -0.4, 0), 50);
    return { world: mol, badge: 'EPISOD 108', title: 'KE MANA GULA PERGI', title2: 'BILA MASUK DALAM AIR?', style2: SUGAR, size1: 86, size2: 80, y: 250 };
  },
});
