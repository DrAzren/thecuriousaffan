// THE CURIOUS AFFAN — Episode 114: "Kenapa Angkasawan Terapung di Angkasa?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark114, buildStationIn, buildOrbit114, buildRocket114, A_PK } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark114();
const si = buildStationIn();
const ob = buildOrbit114();
const rk = buildRocket114();
const SPACE = { top: '#ffffff', bot: '#5a4ae8' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const o = {
      num: 114, world: pk, style: SPACE, head: kit.head, close: kit.close,
      set: (t, p = {}) => kit.set(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.2, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA ANGKASAWAN\nTERAPUNG DI ANGKASA?', 82], jom: T.jom,
      zoom: () => [A.clone().add(V(0.3, 2.6, 2.2)), A.clone().add(V(0, 8, -6))],
    });
    const W = 0.3, AJ = 3.6 + W * (T.jatuh - 0.3 - T.s1[0]);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Angkasawan main air yang terapung macam bola!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        si.set(t, { ballK: easeOut(inv(T.hook[0] + 0.3, T.hook[0] + 1.0, t)) });
        camMove(t, T.hook[0], T.q[0], [0.55, 0.45, 2.6], [0.05, 0.35, -0.3], [0.4, 0.45, 2.1], [0.1, 0.35, -0.3], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('astro', 'ANGKASAWAN 👨‍🚀', t, T.hook[0] + 0.1, T.hook[0] + 1.3, COL.BLUE);
        K.topTag('bola', 'AIR TERAPUNG MACAM BOLA! 💧', t, T.hook[0] + 1.3, T.q[0] - 0.06, COL.TEAL);
        return si;
      }],
      ...intro.slice(2).map(asShot),
      // "Stesen angkasa sebenarnya sentiasa jatuh mengelilingi Bumi, dengan sangat laju."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const a = 3.6 + W * (t - T.s1[0]);
        ob.set(t, { a, a0: AJ, draw: t > T.jatuh - 0.3 ? 1 : 0, fallK: easeOut(inv(T.jatuh - 0.2, T.jatuh + 0.3, t)), goK: easeOut(inv(T.laju - 0.4, T.laju + 0.2, t)) });
        camMove(t, T.s1[0], T.s2[0], [0, 9.0, 17.0], [0, -0.6, 0], [0, 9.6, 16.2], [0, -0.6, 0], 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        const s = ob.at();
        K.pinTag('stesen', 'STESEN ANGKASA', scr(s.clone().add(V(0, 0.6, 0))), t, T.stesen + 0.1, T.jatuh - 0.06, { bg: COL.BLUE }, 0);
        K.topTag('jatuh', 'SENTIASA JATUH ⬇️', t, T.jatuh - 0.1, T.bumi - 0.06, COL.RED);
        K.topTag('bumi', 'MENGELILINGI BUMI 🌍', t, T.bumi, T.laju - 0.46, COL.GREEN);
        K.topTag('laju', 'SANGAT LAJU! 💨', t, T.laju - 0.4, T.s2[0] - 0.06, COL.BLUE);
        return ob;
      }],
      // "Angkasawan dan semua barang jatuh bersama-sama, jadi mereka rasa terapung!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        si.set(t, { arrowK: easeOut(inv(T.jatuh2 - 0.2, T.jatuh2 + 0.3, t)) * (1 - easeOut(inv(T.terapung3 - 0.2, T.terapung3 + 0.3, t))), fall: 0.5 + 0.5 * Math.sin(t * 5) });
        camMove(t, T.s2[0], T.s3[0], [0.2, 0.5, 3.05], [0, 0.4, -0.4], [0.1, 0.5, 2.85], [0, 0.4, -0.4], 62);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('barang', 'ANGKASAWAN + SEMUA BARANG', t, T.barang - 0.4, T.jatuh2 - 0.06, COL.PURPLE);
        K.topTag('sama', 'JATUH BERSAMA-SAMA ⬇️', t, T.jatuh2, T.terapung3 - 0.06, COL.RED);
        K.bubble('terapung', 'RASA\nTERAPUNG!', t, T.terapung3, T.s3[0] - 0.06, 1250, 120, SPACE);
        return si;
      }],
      // "Air pun tak tumpah, sebaliknya jadi bebola yang terapung!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const pour = easeOut(inv(T.tumpah - 0.1, T.bebola + 0.4, t));
        si.set(t, { cupK: 1, cupTip: easeInOut(inv(T.s3[0], T.tumpah - 0.1, t)), pour: Math.max(0.001, pour), ballK: easeOut(inv(T.tumpah - 0.1, T.tumpah + 0.9, t)) });
        const c = si.cup();
        lookCam(c.clone().add(V(0.35, 0.15, 1.7)), c.clone().add(V(0, -0.2, 0)), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('tumpah', 'AIR TAK TUMPAH! 🚫', t, T.tumpah - 0.1, T.bebola - 0.06, COL.ORANGE);
        K.pinTag('bebola', 'BEBOLA AIR 💧', scr(si.ball().add(V(0.25, -0.1, 0))), t, T.bebola, T.tahu[0] - 0.06, { bg: COL.TEAL }, 20);
        return si;
      }],
      // "Tahu tak? Angkasawan pertama Malaysia, Datuk Dr Sheikh Muszaphar Shukor,
      //  pergi ke angkasa pada tahun 2007!"
      [T.tahu[0] - 0.04, T.pergi - 0.04, (t) => {
        si.set(t, { flagK: easeOut(inv(T.tahu[0] + 0.6, T.pertama, t)) });
        camMove(t, T.tahu[0], T.pergi, [0.7, 0.4, 2.7], [0.0, 0.35, -1.0], [0.5, 0.4, 2.2], [0.0, 0.4, -1.0], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('pertama', 'ANGKASAWAN PERTAMA MALAYSIA', t, T.pertama - 0.2, T.pergi - 0.06, COL.BLUE);
        K.bubble('nama', 'DATUK DR SHEIKH\nMUSZAPHAR SHUKOR', t, T.datuk, T.pergi - 0.06, 1250, 78, SPACE);
        return si;
      }],
      [T.pergi - 0.04, T.waah - 0.04, (t) => {
        const y = 1.2 * (t - T.pergi);
        rk.set(t, { y });
        const r = rk.at();
        lookCam(r.clone().add(V(3.2, 3.4, 6.6)), r.clone().add(V(0.3, 2.4, 0)), 46);
        K.flash(1 - inv(T.pergi - 0.04, T.pergi + 0.2, t));
        K.topTag('pergi', 'PERGI KE ANGKASA 🚀', t, T.pergi, T.tahun - 0.06, COL.PURPLE);
        K.bubble('2007', 'TAHUN 2007!', t, T.tahun, T.waah - 0.06, 1300, 130, SPACE);
        return rk;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'ANGKASAWAN TERAPUNG\nSEBAB SENTIASA JATUH!', 78],
        tip: [T.tip, 'BELAJAR RAJIN-RAJIN, YA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    si.set(2.0, { ballK: 1 });
    K.lookCam(V(0.2, 0.2, 2.6), V(-0.3, 0.45, -0.6), 52);
    return { world: si, badge: 'EPISOD 114', title: 'KENAPA ANGKASAWAN', title2: 'TERAPUNG DI ANGKASA?', style2: SPACE, size1: 90, size2: 84, y: 250 };
  },
});
