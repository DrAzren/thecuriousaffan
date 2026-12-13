// THE CURIOUS AFFAN — Episode 115: "Kenapa Kita Kentut?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark115, buildBody115, buildGut, buildCounter, A_PK, STOMACH, EXIT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark115();
const bd = buildBody115();
const gut = buildGut();
const ct = buildCounter();
const LIME = { top: '#f6ffe0', bot: '#6cc83a' };

// hands over the mouth (a shy giggle) and a hand on the chest (saying sorry)
const SHY = { armL: { reach: [0.1, 1.38, 0.62], pole: [1, -0.6, -0.2], wx: -0.3 }, armR: { reach: [-0.1, 1.38, 0.62], pole: [-1, -0.6, -0.2], wx: -0.3 } };
const CHEST = { armR: { reach: [0.05, 0.92, 0.42], pole: [-1, -0.8, 0], wx: -0.2, wy: 0.3 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const PUFF = A.clone().add(V(0.05, 0.95, -1.15));
    const setPuff = (t, k, o = 1) => {
      pk.puff.g.position.copy(PUFF).add(V(0.25 * k, 0.15 * k, -0.3 * k));
      pk.puff.g.scale.setScalar(0.75 + 0.35 * k);
      pk.puff.set(k, t, o);
    };
    const o = {
      num: 115, world: pk, style: LIME, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        setPuff(t, 0);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.2, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KITA\nKENTUT?', 110], jom: T.jom,
      zoom: () => [A.clone().add(V(0.1, 1.15, 0.9)), A.clone().add(V(0, 1.05, 0))],
    });
    const F = T.hook[0] + 0.3; // the "prrt"
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Affan terkentut, bunyi kuat sangat!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const k = easeOut(inv(F, F + 0.9, t));
        const shy = easeInOut(inv(F + 0.7, F + 1.1, t));
        const wow = K.keys(t, [[F, 0], [F + 0.12, 1], [F + 0.7, 1], [F + 0.95, 0]]);
        kit.set(t, { wow, brow: 0.9, talk: wow > 0.3 || shy > 0.5 ? 0 : K.talk(t), smile: 1, lookX: -0.5 * (1 - shy), headYaw: 0.35 * wow, ...(shy > 0.5 ? SHY : {}) });
        setPuff(t, k);
        const sh = t > F && t < F + 0.45 ? 0.05 * Math.sin(t * 70) * (1 - inv(F, F + 0.45, t)) : 0;
        camMove(t, T.hook[0], T.q[0], [A.x + 2.5 + sh, 1.7, A.z + 4.8], [A.x - 0.2, 1.15, A.z - 0.4], [A.x + 2.1, 1.7, A.z + 4.1], [A.x - 0.2, 1.2, A.z - 0.4], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('prrt', 'PRRT! 💨', scr(pk.puff.g.position.clone().add(V(0, 0.75, 0))), t, F + 0.1, T.q[0] - 0.06, { bg: COL.GREEN }, -30);
        K.topTag('kuat', 'BUNYI KUAT SANGAT! 🔊', t, T.kuat - 0.1, T.q[0] - 0.06, COL.ORANGE);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Bila kita makan dan minum, kita juga tertelan sedikit udara."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        bd.set(t, {
          burgerK: easeOut(inv(T.makan - 0.4, T.makan, t)), glassK: easeOut(inv(T.minum - 0.4, T.minum, t)),
          eat: T.makan, drink: T.minum, air: T.tertelan - 0.25,
        });
        camMove(t, T.s1[0], T.s2[0], [1.3, 4.9, 12.4], [0, 4.3, 0], [0.9, 4.8, 11.6], [0, 4.3, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('makan', 'MAKAN 🍔 & MINUM 🥤', t, T.makan - 0.2, T.tertelan - 0.1, COL.ORANGE);
        K.topTag('udara', 'TERTELAN SEDIKIT UDARA! 💨', t, T.tertelan - 0.04, T.s2[0] - 0.06, COL.BLUE);
        const air = bd.items.find((it) => it.kind === 'air' && it.o.visible);
        if (air) K.pinTag('udaraP', 'UDARA', scr(air.o.position.clone().add(V(-1.3, 0.2, 0))), t, T.udara - 0.2, T.s2[0] - 0.06, { bg: COL.TEAL }, 0);
        K.pinTag('perut', 'PERUT', scr(STOMACH.clone().add(V(1.4, -0.4, 0))), t, T.tertelan, T.s2[0] - 0.06, { bg: COL.PINK }, 0);
        return bd;
      }],
      // "Dalam usus, kuman baik bantu cerna makanan,"
      [T.s2[0] - 0.04, T.kuman2 - 0.4, (t) => {
        gut.set(t, { munch: easeOut(inv(T.cerna - 0.3, T.cerna, t)), eatK: easeOut(inv(T.cerna - 0.2, T.cerna + 0.6, t)) });
        camMove(t, T.s2[0], T.kuman2, [1.0, 6.6, 4.9], [-0.3, -1.3, 0.2], [0.6, 5.8, 4.3], [-0.3, -1.3, 0.2], 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('usus', 'DALAM USUS 🌀', t, T.usus - 0.3, T.kuman - 0.08, COL.PINK);
        K.topTag('baik', 'KUMAN BAIK 😊', t, T.kuman - 0.04, T.cerna - 0.08, COL.GREEN);
        K.topTag('cerna', 'BANTU CERNA MAKANAN 🍽️', t, T.cerna - 0.04, T.kuman2 - 0.46, COL.ORANGE);
        return gut;
      }],
      // "dan kuman itu hasilkan gas!"
      [T.kuman2 - 0.4, T.s3[0] - 0.04, (t) => {
        gut.set(t, { munch: 1, eatK: 1, gasK: easeOut(inv(T.hasilkan - 0.2, T.gas + 0.3, t)) });
        const g = gut.germ(4);
        camMove(t, T.kuman2 - 0.4, T.s3[0], [g.x + 0.9, g.y + 5.0, g.z + 5.0], [g.x, g.y + 0.2, g.z], [g.x + 0.6, g.y + 5.0, g.z + 4.4], [g.x, g.y + 0.5, g.z], 50);
        K.flash(1 - inv(T.kuman2 - 0.4, T.kuman2 - 0.18, t));
        K.pinTag('kuman', 'KUMAN BAIK', scr(g.clone().add(V(0, 0.55, 0))), t, T.kuman2 - 0.3, T.gas - 0.1, { bg: COL.GREEN }, -40);
        K.topTag('hasil', 'KUMAN HASILKAN GAS', t, T.hasilkan - 0.1, T.gas - 0.08, COL.PURPLE);
        K.bubble('gas', 'GAS! 🫧', t, T.gas - 0.04, T.s3[0] - 0.06, 430, 140, LIME);
        return gut;
      }],
      // "Gas makin banyak, lalu ditolak keluar ikut punggung. Itulah kentut!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const push = easeInOut(inv(T.ditolak - 0.1, T.punggung + 0.3, t));
        bd.set(t, {
          gasN: easeOut(inv(T.s3[0], T.banyak + 0.6, t)), gasPush: push,
          puffK: easeOut(inv(T.punggung - 0.15, T.punggung + 0.7, t)), arrowK: inv(T.ditolak - 0.2, T.ditolak + 0.1, t) * (1 - inv(T.punggung + 0.2, T.punggung + 0.5, t)),
          glowGut: inv(T.s3[0], T.banyak, t) * (1 - push),
        });
        camMove(t, T.s3[0], T.tahu[0], [3.0, 0.2, 9.8], [0.2, -0.6, 0], [5.0, -0.3, 9.0], [0.6, -0.9, -0.7], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('banyak', 'GAS MAKIN BANYAK ⬆️', t, T.s3[0] + 0.05, T.ditolak - 0.1, COL.GOLD);
        K.topTag('tolak', 'DITOLAK KELUAR ➜', t, T.ditolak - 0.04, T.itulah - 0.08, COL.RED);
        K.pinTag('pg', 'IKUT PUNGGUNG', scr(EXIT.clone().add(V(-1.9, 0.4, 0))), t, T.punggung - 0.1, T.itulah - 0.08, { bg: COL.ORANGE }, 0);
        K.bubble('itu', 'ITULAH\nKENTUT! 💨', t, T.itulah - 0.04, T.tahu[0] - 0.06, 430, 120, LIME);
        return bd;
      }],
      // "Tahu tak? Setiap orang kentut lebih kurang lima belas kali sehari!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const n = 15 * inv(T.setiap, T.sehari + 0.1, t);
        ct.set(t, { n, day: inv(T.tahu[0], T.waah, t) });
        camMove(t, T.tahu[0], T.waah, [0, 2.6, 12.6], [0, 2.6, 0], [0, 2.6, 11.8], [0, 2.6, 0], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.setiap - 0.08, COL.ORANGE);
        K.topTag('org', 'SETIAP ORANG 🧒👩👴', t, T.setiap - 0.04, T.sehari - 0.08, COL.BLUE);
        const c = Math.min(15, Math.max(1, Math.ceil(n)));
        K.tagAt('cnt', `${c} KALI 💨`, K.W / 2, 1320, t, T.setiap + 0.1, T.sehari - 0.06, COL.GREEN);
        K.bubble('15', '±15 KALI\nSEHARI!', t, T.sehari - 0.04, T.waah - 0.06, 430, 120, LIME);
        return ct;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KENTUT IALAH GAS DARI\nDALAM PERUT KITA!', 78],
        tip: [T.tip, 'KALAU TERKENTUT, CAKAP MAAF, YA! 🙏', { ...CHEST, headPitch: 0.12, smile: 0.8 }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    kit.set(2.0, { wow: 0.2, brow: 0.9, smile: 1, talk: 0, ...SHY, blink: 0 });
    pk.puff.g.position.copy(A).add(V(0.3, 1.1, -1.45));
    pk.puff.g.scale.setScalar(1.1);
    pk.puff.set(1, 1.0, 1);
    K.lookCam(A.clone().add(V(2.3, 1.8, 4.5)), A.clone().add(V(-0.1, 1.45, -0.4)), 46);
    return { world: pk, badge: 'EPISOD 115', title: 'KENAPA KITA', title2: 'KENTUT? 💨', style2: LIME, size1: 110, size2: 130, y: 250 };
  },
});
