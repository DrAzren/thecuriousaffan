// THE CURIOUS AFFAN — Episode 150: "Kenapa Negara Lain Ada Empat Musim?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { backOut } from '../../shared/core.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark150, buildSeasons, buildSpace150, A_PK, SEASONS } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark150();
const sn = buildSeasons();
const sp = buildSpace150();
const SKY = { top: '#eaf6ff', bot: '#2f9bff' };
const WARM = 0xff8a2a, COLD = 0x6ac8ff;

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
      num: 150, world: pk, style: SKY, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, p);
        pk.bottle.visible = t >= T.tip - 0.04 && t < T.apa - 0.04;
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.3, 2.1, A.z + 6.6], [A.x - 0.4, 1.5, A.z], [A.x - 0.25, 1.9, A.z + 5.7], [A.x - 0.35, 1.3, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA NEGARA LAIN\nADA EMPAT MUSIM?', 84], jom: T.jom,
    });
    // four seasons: pop in one by one
    const pops = [0, 0.25, 0.5, 0.75].map((d) => T.hook[0] + 0.1 + d);
    const seasonK = (t) => pops.map((a) => backOut(inv(a, a + 0.4, t)));
    const SN_LABEL = [['MUSIM BUNGA 🌸', COL.PINK], ['MUSIM PANAS ☀️', COL.ORANGE], ['MUSIM LURUH 🍂', COL.BROWN], ['MUSIM SALJI ❄️', COL.BLUE]];
    const seasonTags = (t, a, b) => SN_LABEL.forEach(([txt, c], i) => {
      const p = scr(sn.at(i).add(V(0, -0.62, 0)));
      K.tagAt('sn' + i, txt, p.x, p.y, t, Math.max(a, pops[i] + 0.2), b, c, true);
    });
    const snCam = (t, a, b) => camMove(t, a, b, [SEASONS.x, SEASONS.y + 0.7, SEASONS.z + 11.2], [SEASONS.x, SEASONS.y - 0.25, SEASONS.z], [SEASONS.x, SEASONS.y + 0.65, SEASONS.z + 10.9], [SEASONS.x, SEASONS.y - 0.25, SEASONS.z], 46);
    // the Earth's place on its orbit, angle a (pi = left of the Sun, 0 = right)
    const ePos = (a) => sp.orbitPos(a);
    const far = (t, a, b) => camMove(t, a, b, [0, 15.6, 16.6], [0, -1.2, 1.0], [0, 15.0, 16.0], [0, -1.2, 1.0], 46);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Papa! Di negara lain ada musim salji dan musim luruh!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const g = [0, 0, easeOut(inv(T.luruh - 0.1, T.luruh + 0.3, t)), easeOut(inv(T.salji - 0.1, T.salji + 0.3, t))];
        sn.set(t, { k: seasonK(t), glowK: g });
        snCam(t, T.hook[0], T.q[0]);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('lain', 'DI NEGARA LAIN 🌍', t, T.hook[0] + 0.1, T.q[0] - 0.06, COL.PURPLE);
        seasonTags(t, T.hook[0], T.q[0] - 0.06);
        return sn;
      }],
      ...intro.slice(2).map(asShot),
      // "Bumi bergerak mengelilingi matahari dalam keadaan senget sedikit."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const a = 2.2 + 0.6 * easeInOut(inv(T.s1[0], T.senget, t));
        const push = easeInOut(inv(T.senget - 0.5, T.senget + 0.4, t));
        sp.set(t, { e: [{ a, scale: 1.4 }, { k: 0 }], dashK: push });
        const e = ePos(a);
        const p0 = [0, 15.6 - 0.8 * inv(T.s1[0], T.senget, t), 16.6 - 0.8 * inv(T.s1[0], T.senget, t)];
        const p1 = [e.x + 0.6, e.y + 0.5, e.z + 8.6];
        lookCam(V(...p0).lerp(V(...p1), push), V(0, -1.2, 1.0).lerp(e.clone().add(V(0.25, -0.4, 0)), push), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        const E0 = sp.E[0];
        K.pinTag('bumi', 'BUMI 🌍', scr(E0.root.position.clone().add(V(0, 1.25, 0))), t, T.bergerak - 0.1, T.senget - 0.5, { bg: COL.BLUE }, -40);
        K.topTag('keliling', 'MENGELILINGI MATAHARI ☀️', t, T.mengelilingi - 0.1, T.senget - 0.5, COL.ORANGE);
        K.topTag('senget', 'SENGET SEDIKIT! 📐', t, T.senget, T.s2[0] - 0.06, COL.PURPLE);
        return sp;
      }],
      // "Bila sebelah Bumi condong ke arah matahari, di situ musim panas.
      //  Bila condong menjauh, musim sejuk!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const capA = easeOut(inv(T.arah, T.arah + 0.4, t));
        const capB = easeOut(inv(T.menjauh, T.menjauh + 0.4, t));
        const kB = easeOut(inv(T.s2[0] + 0.2, T.s2[0] + 0.6, t));
        sp.set(t, { e: [{ a: Math.PI, scale: 2.0, cap: capA, capCol: WARM }, { a: 0, scale: 2.0, k: kB, cap: capB, capCol: COLD }], dashK: 0 });
        const pan = easeInOut(inv(T.bila2 - 0.3, T.bila2 + 0.5, t));
        const cx = -2.35 + 4.7 * pan;
        lookCam(V(cx, 3.2, 14.6), V(cx, 0.15, 0), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        const nA = sp.E[0].north(), nB = sp.E[1].north();
        K.topTag('condong', 'CONDONG KE ARAH MATAHARI ☀️', t, T.condong - 0.1, T.bila2 - 0.3, COL.ORANGE);
        K.pinTag('panas', 'MUSIM PANAS ☀️', scr(nA.clone().add(V(0, 0.9, 0))), t, T.musim - 0.1, T.bila2 - 0.3, { bg: COL.RED }, -40);
        K.topTag('jauh', 'CONDONG MENJAUH', t, T.condong2, T.s3[0] - 0.06, COL.BLUE);
        K.pinTag('sejuk', 'MUSIM SEJUK ❄️', scr(nB.clone().add(V(0, 0.9, 0))), t, T.musim2 - 0.1, T.s3[0] - 0.06, { bg: COL.BLUE }, -40);
        return sp;
      }],
      // "Malaysia dekat garisan khatulistiwa,"
      [T.s3[0] - 0.04, T.jadi - 0.04, (t) => {
        const az = 0.43;
        sp.set(t, { e: [{ a: Math.PI, face: az + 0.12 * Math.sin(t * 0.4), eq: easeOut(inv(T.garisan - 0.1, T.garisan + 0.4, t)), axis: 0.6 }, { k: 0 }], ringK: 0 });
        const e = ePos(Math.PI);
        camMove(t, T.s3[0], T.jadi, [e.x + 1.35, e.y + 0.25, e.z + 2.95], [e.x + 0.05, e.y + 0.05, e.z], [e.x + 1.2, e.y + 0.2, e.z + 2.6], [e.x + 0.05, e.y + 0.05, e.z], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        const E0 = sp.E[0];
        K.pinTag('my', 'MALAYSIA 📍', scr(E0.pinTop()), t, T.malaysia, T.jadi - 0.06, { bg: COL.GOLD }, -150);
        K.pinTag('khat', 'KHATULISTIWA', scr(E0.eqAt(az - 1.15)), t, T.khatulistiwa - 0.1, T.jadi - 0.06, { bg: COL.RED }, -70);
        return sp;
      }],
      // "jadi matahari tetap panas sepanjang tahun!"
      [T.jadi - 0.04, T.tahu[0] - 0.04, (t) => {
        kit.set(t, { smile: 1, brow: 0.5, yaw: 0.1, ...K.POSES.thumbsUpR });
        camMove(t, T.jadi, T.tahu[0], [A.x + 0.3, 1.15, A.z + 4.8], [A.x - 0.1, 1.95, A.z], [A.x + 0.25, 1.2, A.z + 4.3], [A.x - 0.1, 1.95, A.z], 50);
        K.flash(1 - inv(T.jadi - 0.04, T.jadi + 0.2, t));
        K.topTag('my2', 'MALAYSIA 🇲🇾', t, T.jadi, T.tetap - 0.06, COL.GOLD);
        K.topTag('panas2', 'PANAS SEPANJANG TAHUN! ☀️', t, T.tetap, T.tahu[0] - 0.06, COL.ORANGE);
        return pk;
      }],
      // "Tahu tak? Bumi ambil masa satu tahun untuk mengelilingi matahari!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const a0 = 3 * Math.PI / 2;
        const u = easeInOut(inv(T.bumi3, T.keliling3 + 1.1, t));
        const a = a0 + u * Math.PI * 2;
        sp.set(t, { e: [{ a, scale: 1.8, spin: t * 3 }, { k: 0 }], trailA: u > 0.002 ? [a0, a] : null });
        far(t, T.tahu[0], T.waah);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.satu - 0.06, COL.ORANGE);
        K.topTag('keliling3', 'SATU PUSINGAN 🔄', t, T.satu - 0.1, T.tahun - 0.06, COL.ORANGE);
        K.bubble('tahun', '1 TAHUN!', t, T.tahun, T.waah - 0.06, 290, 130, { top: '#fff4c0', bot: '#ff9a2a' });
        return sp;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'MUSIM BERLAKU KERANA\nBUMI SENGET!', 86],
        tip: [T.tip, 'MINUM AIR YANG BANYAK SEBAB MALAYSIA PANAS!', { armR: { reach: [-0.3, 1.2, 0.5], pole: [-1, -0.5, -0.3] }, yaw: 0.1 }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    sn.set(6, { k: [1, 1, 1, 1], glowK: [0.6, 0.6, 0.6, 0.6] });
    K.lookCam(V(SEASONS.x, SEASONS.y + 1.9, SEASONS.z + 13.4), V(SEASONS.x, SEASONS.y + 1.1, SEASONS.z), 46);
    return { world: sn, badge: 'EPISOD 150', title: 'KENAPA NEGARA LAIN', title2: 'ADA EMPAT MUSIM?', style2: SKY, size1: 88, size2: 96, y: 250, logoY: 1620 };
  },
});
