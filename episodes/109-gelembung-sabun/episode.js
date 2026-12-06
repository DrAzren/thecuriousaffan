// THE CURIOUS AFFAN — Episode 109: "Kenapa Gelembung Sabun Bentuk Bulat?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark109, buildStudio, A_PK } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark109();
const st = buildStudio();
const BUBBLE = { top: '#ffffff', bot: '#7a8aff' };
const BLOW = { armR: { reach: [-0.12, 1.32, 0.42], pole: [-1, -0.5, -0.3] } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.1);
    const FROM = A.clone().add(V(0.35, 1.45, 0.5));
    const o = {
      num: 109, world: pk, style: BUBBLE, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, p);
        pk.wand.visible = false;
        pk.setBubbles(t, FROM);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.6, 2.2, A.z + 6.2], [A.x - 0.2, 1.3, A.z], [A.x + 0.4, 2.0, A.z + 5.2], [A.x - 0.2, 1.3, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA GELEMBUNG SABUN\nBENTUK BULAT?', 80], jom: T.jom,
      zoom: () => [FROM.clone().add(V(0.6, 0.6, 2.0)), FROM.clone().add(V(0.6, 0.6, 0))],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Affan tiup buih sabun, semuanya bulat!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kit.set(t, { ...BLOW, yaw: 0.25, wow: 0.9, brow: 0.6, smile: 0.4, talk: 0 });
        const hand = pk.aff.parts.arms.R.hand.getWorldPosition(V());
        pk.wand.visible = true;
        pk.wand.position.copy(hand).add(V(0, 0.02, 0.04));
        pk.wand.rotation.set(0, 0.25, 0.2);
        pk.wand.updateMatrixWorld(true);
        const ring = pk.wand.localToWorld(V(0, 0.3, 0));
        pk.setBubbles(t, ring);
        const h = kit.head();
        camMove(t, T.hook[0], T.q[0], h.clone().add(V(1.5, -0.2, 3.6)).toArray(), h.clone().add(V(0.5, 0.0, 0)).toArray(), h.clone().add(V(1.6, 0.0, 4.2)).toArray(), h.clone().add(V(0.7, 0.4, 0)).toArray(), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('bulat', 'SEMUANYA BULAT! 🫧', t, T.hook[0] + 1.3, T.q[0] - 0.06, COL.BLUE);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Gelembung ialah udara yang dibalut lapisan air sabun yang sangat nipis."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        st.set(t, { airK: easeOut(inv(T.udara - 0.3, T.udara + 0.4, t)), filmK: easeOut(inv(T.nipis - 0.3, T.nipis + 0.3, t)) });
        lookCam(V(0, -0.2, 7.4), V(0, -0.2, 0), 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('udara', 'UDARA', scr(V(0, 0.2, 1.2)), t, T.udara, T.s2[0] - 0.06, { bg: COL.TEAL }, -10);
        K.pinTag('lapisan', 'LAPISAN AIR SABUN', scr(V(-0.9, 1.5, 0.6)), t, T.lapisan, T.s2[0] - 0.06, { bg: COL.PURPLE }, -20);
        K.pinTag('nipis', 'SANGAT NIPIS! 🔍', scr(V(0.9, -1.95, 0.8)), t, T.nipis, T.s2[0] - 0.06, { bg: COL.GOLD }, 20);
        return st;
      }],
      // "Lapisan tu sentiasa cuba mengecut sekecil mungkin. Bentuk paling kecil untuk balut udara ialah bulat!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        st.set(t, {
          wob: 1 - easeInOut(inv(T.mengecut + 0.4, T.bulat3, t)),
          squeeze: easeOut(inv(T.mengecut - 0.3, T.mengecut + 0.3, t)) * (1 - inv(T.bulat3 + 0.2, T.bulat3 + 0.6, t)),
          bubbleS: 1 - 0.12 * easeInOut(inv(T.mengecut, T.bentuk2, t)),
        });
        lookCam(V(0, 0, 7.8), V(0, 0, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('kecut', 'MENGECUT SEKECIL MUNGKIN', t, T.mengecut - 0.2, T.bentuk2 - 0.06, COL.ORANGE);
        K.topTag('paling', 'BENTUK PALING KECIL...', t, T.bentuk2, T.bulat3 - 0.06, COL.PURPLE);
        K.bubble('bulat3', 'BULAT!', t, T.bulat3, T.s3[0] - 0.06, 1250, 150, BUBBLE);
        return st;
      }],
      // "Walaupun guna peniup bentuk segi empat, gelembungnya tetap jadi bulat!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const k = easeInOut(inv(T.segi + 0.6, T.tetap + 0.3, t));
        st.set(t, {
          sq: 1 - k,
          wandK: 1 - easeInOut(inv(T.tetap - 0.4, T.tetap + 0.4, t)),
          bubbleS: 0.45 + 0.4 * k,
          bubbleY: 0.7 * k,
        });
        lookCam(V(0, 0.2, 7.8), V(0, 0.2, 0), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('segi', 'PENIUP SEGI EMPAT ⬛', t, T.s3[0] + 0.3, T.tetap - 0.06, COL.BLUE);
        K.bubble('tetap', 'TETAP BULAT!', t, T.tetap, T.tahu[0] - 0.06, 1300, 120, BUBBLE);
        return st;
      }],
      // "Tahu tak? Warna-warni pada gelembung datang dari cahaya yang memantul pada lapisan nipis tu!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        st.set(t, { rich: easeOut(inv(T.warna - 0.3, T.warna + 0.6, t)), light: easeOut(inv(T.cahaya - 0.2, T.memantul + 0.3, t)) });
        lookCam(V(0, 0.3, 7.2), V(0, 0.3, 0), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('warna', 'WARNA-WARNI 🌈', t, T.warna, T.cahaya - 0.06, COL.PINK);
        K.topTag('cahaya', 'CAHAYA MEMANTUL!', t, T.cahaya, T.waah - 0.06, COL.GOLD);
        return st;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'GELEMBUNG NAK JADI\nSEKECIL MUNGKIN!', 86],
        tip: [T.tip, 'JANGAN TIUP KE MATA KAWAN!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    st.set(2.0, { rich: 1 });
    K.lookCam(V(0, -0.6, 7.0), V(0, -0.6, 0), 50);
    return { world: st, badge: 'EPISOD 109', title: 'KENAPA GELEMBUNG', title2: 'SABUN BENTUK BULAT?', style2: BUBBLE, size1: 92, size2: 82, y: 250 };
  },
});
