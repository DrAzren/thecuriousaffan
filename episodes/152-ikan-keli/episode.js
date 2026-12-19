// THE CURIOUS AFFAN — Episode 152: "Kenapa Ikan Keli Ada Misai?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark152, buildPondWater, A_PK, POND } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark152();
const pw = buildPondWater();
const POND_S = { top: '#f4ffe0', bot: '#5a9a3a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.35);
    const keli = pw.keli;
    const o = {
      num: 152, world: pk, style: POND_S, head: kit.head, close: kit.close,
      set: (t, p = {}) => kit.set(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.6, 2.3, A.z + 6.6], [A.x + 0.9, 1.1, A.z + 0.4], [A.x + 1.4, 2.1, A.z + 5.6], [A.x + 0.9, 1.1, A.z + 0.4], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA IKAN KELI\nADA MISAI?', 96], jom: T.jom,
      zoom: () => [POND.clone().add(V(0, 2.2, 1.6)), POND.clone().add(V(0, 0, 0))],
    });
    const place = (x, y, z, yaw) => {
      keli.root.position.set(x, y, z);
      keli.root.rotation.set(0, yaw, 0);
      keli.root.updateMatrixWorld(true);
    };
    const jadi = T.makanan - 1.12;
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ikan keli ni ada misai panjang!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        place(-0.2 + 0.1 * (t - T.hook[0]), 0.75, 0, -0.55);
        keli.set(t, { swim: 0.6 });
        pw.set(t, { murkK: 0.25 });
        camMove(t, T.hook[0], T.q[0], [0.6, 1.4, 5.4], [0.1, 0.7, 0], [0.6, 1.25, 4.6], [0.2, 0.7, 0], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('keli', 'IKAN KELI 🐟', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.BROWN);
        K.pinTag('misai', 'MISAI PANJANG! 〰️', scr(keli.tipR().add(V(0, -0.25, 0))), t, T.misai, T.q[0] - 0.06, { bg: COL.BLUE }, 60);
        return pw;
      }],
      ...intro.slice(2).map(asShot),
      // "Ikan keli suka hidup dalam air keruh dan berlumpur, susah nak nampak."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        place(-1.2 + 0.2 * (t - T.s1[0]), 0.7, -1.2, -0.3);
        keli.set(t, { swim: 0.5 });
        const m = easeInOut(inv(T.keruh - 0.4, T.susah + 0.3, t));
        pw.set(t, { murkK: 0.2 + 0.8 * m, mudUp: m });
        camMove(t, T.s1[0], T.s2[0], [0.4, 2.0, 6.4], [0, 0.9, -1], [0.3, 1.8, 7.4], [0, 0.9, -1], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('hidup', 'HIDUP DALAM KOLAM 🌿', t, T.s1[0] + 0.1, T.keruh - 0.06, COL.GREEN);
        K.topTag('keruh', 'AIR KERUH & BERLUMPUR 🟤', t, T.keruh, T.susah - 0.06, COL.BROWN);
        K.topTag('susah', 'SUSAH NAK NAMPAK! 👀', t, T.susah, T.s2[0] - 0.06, COL.PURPLE);
        return pw;
      }],
      // "Misainya penuh dengan deria rasa, jadi keli boleh rasa makanan tanpa melihat!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        place(-0.9, 0.75, 0, 0.35);
        keli.set(t, { swim: 0.25, taste: easeOut(inv(T.deria - 0.2, T.deria + 0.4, t)) });
        const food = V(1.25, 0, 0.25);
        const sm = easeOut(inv(jadi, jadi + 0.6, t));
        pw.set(t, { murkK: 0.55, foodAt: food, foodK: 1, smellK: sm, to: keli.tipR().lerp(keli.tipL(), 0.5), glow: 0.35 * easeOut(inv(T.makanan - 0.2, T.makanan + 0.3, t)) });
        const k = easeInOut(inv(T.s2[0], T.s3[0], t));
        camMove(t, T.s2[0], T.s3[0], [0.8, 1.35, 3.6], [0.35, 0.65, 0], [0.9, 1.25, 3.2], [0.55, 0.6, 0], 50);
        void k;
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('misai2', 'MISAI', scr(keli.barbels[4].joints[5].getWorldPosition(V())), t, T.s2[0] + 0.2, T.deria - 0.06, { bg: COL.BLUE }, -70);
        K.topTag('deria', 'PENUH DERIA RASA 👅', t, T.deria - 0.1, jadi - 0.06, COL.GREEN);
        K.topTag('tanpa', 'RASA MAKANAN TANPA MELIHAT! 🙈', t, jadi, T.s3[0] - 0.06, COL.PURPLE);
        K.pinTag('makan', 'MAKANAN', scr(food.clone().add(V(0, -0.15, 0))), t, T.makanan, T.s3[0] - 0.06, { bg: COL.ORANGE }, 70);
        return pw;
      }],
      // "Keli sapu misainya di dasar, dan terus jumpa makanan dalam gelap!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const x = -1.2 + 0.45 * Math.min(t - T.s3[0], T.jumpa + 0.1 - T.s3[0]);
        place(x, 0.5, 0, 0.12);
        const sw = easeInOut(inv(T.sapu - 0.3, T.sapu + 0.4, t));
        const found = easeOut(inv(T.jumpa - 0.15, T.jumpa + 0.3, t));
        keli.set(t, { swim: 0.45, sweep: sw * (1 - 0.6 * found), taste: found });
        const food = V(1.1, 0, 0.15);
        pw.set(t, { murkK: 0.5, dark: 0.65, foodAt: food, wormK: 1, glow: found });
        const m = keli.mouth();
        lookCam(m.clone().add(V(0.6, 1.3, 4.1)), m.clone().add(V(0.25, -0.35, 0)), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('sapu', 'SAPU MISAI DI DASAR 〰️', t, T.sapu - 0.1, T.jumpa - 0.16, COL.BLUE);
        K.topTag('jumpa', 'JUMPA MAKANAN! 🪱', t, T.jumpa - 0.1, T.gelap - 0.06, COL.ORANGE);
        K.topTag('gelap', 'DALAM GELAP! 🌑', t, T.gelap, T.tahu[0] - 0.06, COL.PURPLE);
        return pw;
      }],
      // "Tahu tak? Badan ikan keli penuh dengan deria rasa, dari misai sampai ke ekor!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        place(0.35, 0.9, 0, -0.6);
        const u = easeInOut(inv(T.dari4 - 0.1, T.ekor + 0.4, t));
        keli.set(t, { swim: 0.35, taste: easeOut(inv(T.deria4 - 0.3, T.deria4 + 0.3, t)), bodyU: Math.max(u, 0.12 * easeOut(inv(T.deria4 - 0.3, T.deria4 + 0.3, t))), bodyK: 1 });
        pw.set(t, { murkK: 0.15 });
        camMove(t, T.tahu[0], T.waah, [0.3, 1.9, 5.6], [0.2, 0.8, 0.2], [0.3, 1.7, 5.0], [0.2, 0.8, 0.2], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.badan - 0.06, COL.ORANGE);
        K.topTag('badan', 'BADAN PENUH DERIA RASA 👅', t, T.badan, T.waah - 0.06, COL.GREEN);
        K.pinTag('dmisai', 'MISAI', scr(keli.tipR().add(V(0, 0.1, 0))), t, T.misai4 - 0.1, T.waah - 0.06, { bg: COL.BLUE }, -90);
        K.pinTag('dekor', 'EKOR', scr(keli.tailAt()), t, T.ekor - 0.1, T.waah - 0.06, { bg: COL.BROWN }, -110);
        return pw;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'MISAI KELI IALAH LIDAH\nYANG BOLEH MERASA!', 84],
        tip: [T.tip, 'JAGA KEBERSIHAN SUNGAI DAN KOLAM, YA!', { ...POINT }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    pw.keli.root.position.set(-0.2, 0.9, 0);
    pw.keli.root.rotation.set(0, -0.62, 0);
    pw.keli.set(1.3, { swim: 0.3, taste: 0.7 });
    pw.set(1.3, { murkK: 0.1 });
    K.lookCam(V(1.4, 1.45, 4.0), V(0.4, 1.12, 0.6), 50);
    return { world: pw, badge: 'EPISOD 152', title: 'KENAPA IKAN KELI', title2: 'ADA MISAI?', style2: POND_S, size1: 100, size2: 130, y: 250 };
  },
});
