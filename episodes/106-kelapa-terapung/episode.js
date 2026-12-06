// THE CURIOUS AFFAN — Episode 106: "Macam Mana Kelapa Boleh Terapung Jauh?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBeach106, buildTank, buildIsland, A_BEACH, SHORE_Z } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const beach = buildBeach106();
const tank = buildTank();
const isl = buildIsland();
const SEA = { top: '#e8fbff', bot: '#2a9ad8' };

// height of the Episode 069 sea at (x, z)
const seaY = (t, x, z) => {
  const near = Math.max(0, 1 - (SHORE_Z - z) / 30);
  return 0.05 + (0.18 + 0.25 * near) * Math.sin(z * 0.45 - t * 2.2 + 0.1 * Math.sin(x * 0.1)) + 0.06 * Math.sin(x * 0.3 + t);
};
const islY = (t, x, z) => 0.25 * Math.sin(z * 0.25 - t * 1.6) + 0.12 * Math.sin(x * 0.3 + t);

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_BEACH;
    const kit = affanKit(K, beach, A, 0.15);
    const NUT = V(A.x - 1.6, 0, -16);
    const bobNut = (t) => {
      const x = NUT.x + 0.3 * Math.sin(t * 0.4);
      beach.nut.root.position.set(x, seaY(t, x, NUT.z) + 0.45, NUT.z);
      beach.nut.root.rotation.set(0.2 * Math.sin(t * 1.3), t * 0.2, 0.15 * Math.sin(t * 1.7));
      beach.nut.set(t, {});
    };
    const o = {
      num: 106, world: beach, style: SEA, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        beach.sea.userData.update(t);
        beach.setFoam(t);
        bobNut(t);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.4, 2.0, A.z + 6.2], [A.x - 0.3, 1.0, A.z - 3], [A.x + 1.1, 1.8, A.z + 5.2], [A.x - 0.3, 1.0, A.z - 3], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA KELAPA\nBOLEH TERAPUNG JAUH?', 86], jom: T.jom,
      zoom: () => [beach.nut.root.position.clone().add(V(0.3, 0.5, 1.6)), beach.nut.root.position.clone()],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Kelapa hanyut di laut, nanti tumbuh di pulau lain!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { ...POINT, yaw: Math.PI - 0.6, wow: 0.4, brow: 0.8, smile: 1, talk: 0 });
        const n = beach.nut.root.position;
        const k = easeInOut(inv(T.hook[0], T.q[0], t));
        lookCam(V(A.x + 1.5, 1.25, A.z + 2.8), V(lerp(A.x - 0.2, n.x, 0.5 + 0.5 * k), lerp(0.8, 0.4, k), lerp(A.z - 3, n.z, 0.5 + 0.5 * k)), lerp(40, 26, k));
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('hanyut', 'KELAPA HANYUT!', scr(n.clone().add(V(0, 1.3, 0))), t, T.hook[0] + 0.5, T.q[0] - 0.06, { bg: COL.BROWN }, -20);
        K.topTag('pulau', 'NANTI TUMBUH DI PULAU LAIN!', t, T.hook[0] + 1.6, T.q[0] - 0.06, COL.GREEN);
        return beach;
      }],
      ...intro.slice(2).map(asShot),
      // "Kelapa ada sabut yang tebal, penuh dengan ruang udara."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        tank.set(t, { drop: 0, push: 0 });
        tank.nut.set(t, { cut: 1, glowAir: easeOut(inv(T.udara - 0.3, T.udara + 0.3, t)) });
        lookCam(V(0, 1.7, 4.6), V(0, 1.55, 0), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('sabut', 'SABUT TEBAL', scr(V(-0.85, 2.7, 0.2)), t, T.sabut, T.s2[0] - 0.06, { bg: COL.BROWN }, -20);
        K.pinTag('udara', 'RUANG UDARA', scr(V(0.8, 0.5, 0.2)), t, T.udara - 0.2, T.s2[0] - 0.06, { bg: COL.BLUE }, 20);
        return tank;
      }],
      // "Sabut tu buat kelapa ringan dan terapung, dan tempurung kerasnya halang air laut masuk!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        tank.set(t, {
          drop: easeInOut(inv(T.s2[0] + 0.2, T.ringan, t)),
          stoneK: easeInOut(inv(T.ringan - 0.4, T.ringan + 1.2, t)),
          push: t > T.tempurung ? 1 : 0,
          shieldK: easeOut(inv(T.tempurung + 0.4, T.tempurung + 1.0, t)),
        });
        lookCam(V(1.0, 0.4, 8.6), V(1.0, -0.4, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('ringan', 'RINGAN & TERAPUNG!', t, T.ringan - 0.2, T.tempurung - 0.06, COL.BLUE);
        K.pinTag('batu', 'BATU: TENGGELAM', scr(V(2.6, -2.2, 0.5)), t, T.ringan + 0.6, T.tempurung - 0.06, { bg: COL.GREY }, 20);
        K.topTag('tempurung', 'TEMPURUNG HALANG AIR MASUK!', t, T.tempurung, T.s3[0] - 0.06, COL.BROWN);
        return tank;
      }],
      // "Kelapa boleh hanyut berbulan-bulan, sampai terdampar di pantai, lalu bercambah!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        isl.update(t);
        const u = easeInOut(inv(T.s3[0], T.terdampar + 0.3, t));
        const z = lerp(14, -26.4, u), x = -0.9 + 2 * Math.sin(u * 3) * (1 - u);
        const landed = t > T.terdampar + 0.3;
        const y = landed ? 0.75 : Math.max(islY(t, x, z), 0) + 0.3 + (u > 0.9 ? (u - 0.9) * 4 : 0);
        isl.nut.root.position.set(x, y, z);
        isl.nut.root.rotation.set(landed ? 0.4 : 0.2 * Math.sin(t * 1.3), landed ? 0 : t * 0.3, landed ? 0.3 : 0.2 * Math.sin(t * 1.1));
        isl.nut.set(t, { grow: easeOut(inv(T.bercambah, T.tahu[0], t)) });
        const p = isl.nut.root.position;
        lookCam(p.clone().add(V(1.6, 1.5, 5.6)), p.clone().add(V(0, 0.6, -1.0)), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('bulan', 'HANYUT BERBULAN-BULAN 🗓️', t, T.berbulan - 0.4, T.terdampar - 0.06, COL.BLUE);
        K.topTag('dampar', 'TERDAMPAR DI PANTAI!', t, T.terdampar, T.bercambah - 0.06, COL.ORANGE);
        K.topTag('cambah', 'BERCAMBAH! 🌱', t, T.bercambah, T.tahu[0] - 0.06, COL.GREEN);
        return isl;
      }],
      // "Tahu tak? Sebab itulah banyak pokok kelapa tumbuh di tepi pantai pulau!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        isl.update(t);
        isl.nut.root.position.set(0, -20, 0);
        const a = 0.4 + 0.25 * inv(T.tahu[0], T.waah, t);
        const c = isl.ISL;
        lookCam(V(c.x + Math.sin(a) * 42, 26, c.z + Math.cos(a) * 42), c.clone().add(V(0, 0, 0)), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.bubble('pantai', 'POKOK KELAPA\nDI TEPI PANTAI!', t, T.tahu[0] + 1.2, T.waah - 0.06, 1250, 110, SEA);
        return isl;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KELAPA IALAH KAPAL\nKECIL SEMULA JADI!', 86],
        tip: [T.tip, 'HATI-HATI BAWAH POKOK KELAPA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    tank.set(0.4, { drop: 1, push: 1, shieldK: 1 });
    tank.nut.set(0.4, { cut: 1, glowAir: 0.6 });
    K.lookCam(V(0, 0.0, 6.4), V(0, -0.1, 0), 50);
    return { world: tank, badge: 'EPISOD 106', title: 'MACAM MANA KELAPA', title2: 'BOLEH TERAPUNG JAUH?', style2: SEA, size1: 88, size2: 84, y: 250 };
  },
});
