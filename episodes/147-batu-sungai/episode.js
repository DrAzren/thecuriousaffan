// THE CURIOUS AFFAN — Episode 147: "Kenapa Batu Sungai Licin dan Bulat?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRiver147, buildMountain147, buildBed147, A_RV, MAMA_RV } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const rv = buildRiver147();
const mt = buildMountain147();
const bed = buildBed147();
const RIVER = { top: '#ffffff', bot: '#2f9bff' };
const STONE = { top: '#ffffff', bot: '#7a8a9a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeIn, easeInOut, scr, lookCam, camMove, blinkAt, lerp } = K;
    const A = A_RV;
    const kit = affanKit(K, rv, A, 0.1);
    const aff = rv.aff, mama = rv.mama;
    const HOLD = { armR: { reach: [-0.22, 0.96, 0.72], pole: [-1, -0.6, -0.2] } };
    const setMama = (t, p = {}) => {
      mama.root.position.copy(MAMA_RV);
      mama.pose({ yaw: 0.35, blink: blinkAt(t, 4), smile: 1, lookX: 0.4, headYaw: 0.15, ...p });
      mama.root.updateMatrixWorld(true);
    };
    const stoneInHand = () => aff.parts.arms.R.hand.getWorldPosition(V()).add(V(0.0, 0.05, 0.07));
    // hold the stone up (p: extra pose)
    const withStone = (t, p = {}, glintK = 0.6) => {
      setMama(t);
      kit.set(t, { ...HOLD, ...p });
      rv.set(t, { stoneAt: stoneInHand(), glintK });
    };
    const o = {
      num: 147, world: rv, style: RIVER, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        rv.set(t, {});
        if (t > T.tip - 0.04 && t < T.apa - 0.04) {
          // the tip: Affan holds Mama's hand by the river
          const W = V(-0.42, 0.62, 2.15);
          setMama(t);
          kit.set(t, p);
          const ra = aff.toTorso(W);
          kit.set(t, { ...p, armR: { reach: ra, pole: [-1, -0.6, -0.3] }, lookX: -0.3 });
          setMama(t, { lookX: 0.6, armL: { reach: mama.toTorso(W), pole: [1, -0.6, -0.3] } });
        } else {
          setMama(t);
          kit.set(t, p);
        }
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.1, 2.2, A.z + 5.6], [A.x - 0.35, 1.05, A.z - 0.8], [A.x - 0.15, 2.1, A.z + 4.8], [A.x - 0.35, 1.05, A.z - 0.8], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA BATU SUNGAI\nLICIN DAN BULAT?', 86], jom: T.jom,
      zoom: () => [V(A.x, 0.9, A.z - 1.6), V(A.x, 0.0, A.z - 4.5)],
    });
    const bedX = (t) => lerp(-6.2, 5.0, inv(T.tolak - 0.3, T.s3[0], t));
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Batu di sungai ni licin dan bulat!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        withStone(t, { smile: 1, brow: 0.7, lookX: -0.2, lookY: -0.15, talk: 0 }, easeOut(inv(T.licin - 0.2, T.licin + 0.3, t)));
        const s = rv.stone.position.clone();
        camMove(t, T.hook[0], T.q[0], [s.x - 0.25, s.y + 0.25, s.z + 1.7], [s.x - 0.05, s.y + 0.08, s.z], [s.x - 0.2, s.y + 0.2, s.z + 1.4], [s.x - 0.05, s.y + 0.08, s.z], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('sungai', 'BATU SUNGAI 🪨', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.BLUE);
        K.pinTag('licin', 'LICIN ✨', scr(s.clone().add(V(-0.2, -0.12, 0))), t, T.licin - 0.05, T.q[0] - 0.06, { bg: COL.TEAL }, 150);
        K.pinTag('bulat', 'BULAT ⚪', scr(s.clone().add(V(0.2, -0.12, 0))), t, T.bulat - 0.05, T.q[0] - 0.06, { bg: COL.ORANGE }, 150);
        return rv;
      }],
      ...intro.slice(2).map(asShot),
      // "Dulu, batu itu tajam dan bersudut, pecah dari gunung."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const fall = easeIn(inv(T.pecah - 0.1, T.s2[0] + 0.1, t));
        mt.set(t, { fall, shake: t > T.sudut && t < T.pecah ? 1 : 0 });
        camMove(t, T.s1[0], T.pecah, [0.4, 3.6, 13.5], [0.6, 3.0, 0], [1.2, 3.0, 9.5], [1.2, 2.2, 1.2], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('dulu', 'DULU... ⏳', t, T.s1[0] + 0.05, T.tajam - 0.06, COL.PURPLE);
        K.pinTag('tajam', 'TAJAM & BERSUDUT 🔺', scr(mt.at().add(V(0, 0.5, 0))), t, T.tajam - 0.05, T.pecah - 0.06, { bg: COL.RED }, -60);
        K.topTag('pecah', 'PECAH DARI GUNUNG ⛰️', t, T.pecah, T.s2[0] - 0.06, COL.BROWN);
        return mt;
      }],
      // "Air sungai menolak batu, lalu batu berguling dan berlaga dengan batu lain dan pasir!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const x = bedX(t);
        bed.set(t, { x, k: 0.05, sandK: easeOut(inv(T.laga - 0.3, T.laga + 0.3, t)), hit: t > T.guling - 0.3 ? 1 : 0 });
        lookCam(V(x + 0.6, 1.5, 6.0), V(x + 0.3, 0.75, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        const ak = easeOut(inv(T.s2[0] + 0.1, T.tolak + 0.4, t)) * (1 - inv(T.guling - 0.4, T.guling - 0.1, t));
        K.arrow({ x: 170, y: 560 }, { x: 900, y: 560 }, ak, COL.BLUE);
        K.topTag('tolak', 'AIR SUNGAI MENOLAK BATU ➡️', t, T.s2[0] + 0.05, T.guling - 0.06, COL.BLUE);
        K.topTag('guling', 'BERGULING 🔄', t, T.guling - 0.05, T.laga - 0.06, COL.ORANGE);
        K.topTag('laga', 'BERLAGA! 💥', t, T.laga - 0.05, T.s3[0] - 0.06, COL.RED);
        const o2 = bed.others[2].position;
        K.pinTag('lain', 'BATU LAIN', scr(o2.clone().add(V(0, 0.6, 0))), t, T.lain - 0.1, T.s3[0] - 0.06, { bg: COL.GREY }, -60);
        K.pinTag('pasir', 'PASIR', scr(V(x - 0.9, 0.2, 0.6)), t, T.pasir - 0.1, T.s3[0] - 0.06, { bg: COL.GOLD }, 110);
        return bed;
      }],
      // "Bucu tajam terhakis sedikit demi sedikit, selama bertahun-tahun."
      [T.s3[0] - 0.04, T.batu2 - 0.04, (t) => {
        const k = 0.05 + 0.87 * inv(T.hakis - 0.2, T.batu2, t);
        bed.set(t, { x: 0.6, k, spin: (t - T.s3[0]) * 0.55, sandK: 0.6, chipK: easeOut(inv(T.hakis - 0.2, T.hakis + 0.3, t)) * (1 - inv(T.batu2 - 0.6, T.batu2, t)), flow: 1 });
        camMove(t, T.s3[0], T.batu2, [1.0, 1.25, 3.6], [0.6, 0.55, 0], [0.95, 1.15, 3.1], [0.6, 0.55, 0], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.pinTag('bucu', 'BUCU TAJAM 🔺', scr(bed.corner()), t, T.bucu + 0.05, T.hakis - 0.06, { bg: COL.RED }, -90);
        K.topTag('hakis', 'TERHAKIS SEDIKIT DEMI SEDIKIT', t, T.hakis - 0.05, T.selama - 0.06, COL.ORANGE);
        if (t > T.selama - 0.1) {
          const n = Math.max(1, Math.round(1000 * easeIn(inv(T.selama - 0.1, T.batu2 - 0.2, t))));
          K.tagAt('tahun', `⏳ ${n.toLocaleString('en-US')} TAHUN`, K.W / 2, 330, t, T.selama - 0.05, T.batu2 - 0.06, COL.PURPLE);
        }
        return bed;
      }],
      // "Batu jadi licin dan bulat!"
      [T.batu2 - 0.04, T.tahu[0] - 0.04, (t) => {
        bed.set(t, { x: 0.6, k: 0.92 + 0.08 * inv(T.batu2, T.licin2, t), spin: (t - T.s3[0]) * 0.55, flow: 1 });
        camMove(t, T.batu2, T.tahu[0], [0.95, 1.15, 3.1], [0.6, 0.55, 0], [0.9, 1.05, 2.7], [0.6, 0.5, 0], 50);
        K.flash(1 - inv(T.batu2 - 0.04, T.batu2 + 0.2, t));
        K.bubble('bulat2', 'LICIN DAN\nBULAT! ✨', t, T.batu2 + 0.05, T.tahu[0] - 0.06, 450, 110, STONE);
        return bed;
      }],
      // "Tahu tak? Batu kecil yang bulat ini dipanggil batu kelikir!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        withStone(t, { yaw: 0.25, headPitch: 0.2, lookY: -0.4, lookX: 0.2, smile: 1, brow: 0.6 }, 0.5);
        const hp = rv.heap.position;
        camMove(t, T.tahu[0], T.waah, [A.x + 0.2, 1.55, A.z + 4.0], [A.x + 0.05, 1.3, A.z], [A.x + 0.2, 1.5, A.z + 3.7], [A.x + 0.05, 1.3, A.z], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.kecil - 0.36, COL.ORANGE);
        K.pinTag('kecil', 'BATU KECIL YANG BULAT', scr(rv.stone.position.clone()), t, T.kecil - 0.1, T.kelikir - 0.06, { bg: COL.GREY }, 130);
        K.bubble('kelikir', 'BATU\nKELIKIR!', t, T.kelikir, T.waah - 0.06, 360, 110, STONE);
        return rv;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'AIR SUNGAI MENGGOSOK\nBATU BERTAHUN-TAHUN!', 80],
        tip: [T.tip, 'JANGAN MAIN DI SUNGAI TANPA ORANG DEWASA, YA!', {}, (t) => {
          const m = A.clone().lerp(MAMA_RV, 0.5);
          lookCam(V(m.x + 0.1, 1.75, m.z + 7.2), V(m.x, 1.25, m.z), 50);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const aff = rv.aff, mama = rv.mama;
    mama.root.position.copy(MAMA_RV);
    mama.pose({ yaw: 0.35, smile: 1, lookX: 0.4, headYaw: 0.15 });
    aff.root.position.copy(A_RV);
    aff.pose({ yaw: 0.1, smile: 1, brow: 0.8, lookX: -0.4, lookY: -0.1, armR: { reach: [-0.5, 1.42, 0.62], pole: [-1, -0.6, -0.2] } });
    aff.root.updateMatrixWorld(true);
    rv.set(2.0, { stoneAt: aff.parts.arms.R.hand.getWorldPosition(V()).add(V(0, 0.05, 0.07)), glintK: 1 });
    const h = aff.parts.head.getWorldPosition(V());
    K.lookCam(h.clone().add(V(-0.2, 0.45, 3.2)), h.clone().add(V(-0.12, 0.3, 0)), 46);
    return { world: rv, badge: 'EPISOD 147', title: 'KENAPA BATU SUNGAI', title2: 'LICIN DAN BULAT?', style2: RIVER, size1: 92, size2: 100, y: 250, logoY: 1610 };
  },
});
