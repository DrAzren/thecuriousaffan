// THE CURIOUS AFFAN — Episode 113: "Macam Mana Roket Boleh Pergi ke Angkasa?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildLaunch, buildStudio, buildOrbit, buildStaging, A_LS, PAD } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const ls = buildLaunch();
const sd = buildStudio();
const ob = buildOrbit();
const sg = buildStaging();
const SKY = { top: '#ffffff', bot: '#ff6a2a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_LS;
    const kit = affanKit(K, ls, A, 0.15);
    const o = {
      num: 113, world: ls, style: SKY, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        ls.set(t, { h: 0, flame: 0, smokeK: 0 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 1.0, 1.8, A.z + 8.0], [A.x - 1.1, 3.0, A.z - 6], [A.x - 0.9, 1.7, A.z + 7.0], [A.x - 1.1, 3.0, A.z - 6], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA ROKET BOLEH\nPERGI KE ANGKASA?', 80], jom: T.jom,
      zoom: () => [V(PAD.x + 5, 9, PAD.z + 16), V(PAD.x, 9, PAD.z)],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Roket terbang ke langit dengan api yang besar!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const lift = Math.max(0, t - (T.hook[0] + 0.5));
        const h = 2.6 * lift * lift;
        ls.set(t, { h, flame: easeOut(inv(T.hook[0], T.hook[0] + 0.4, t)), smokeK: easeOut(inv(T.hook[0], T.hook[0] + 2.4, t)) });
        kit.set(t, { yaw: 3.34, wow: 0.8, brow: 1, smile: 0.8, talk: 0, armR: { reach: [-0.5, 1.7, 0.6], pole: [-1, -0.5, -0.3], point: 1 } });
        const ly = 7 + h * 0.85;
        lookCam(V(A.x + 2.4, 1.1, A.z + 5.0), V(lerp(A.x, PAD.x, 0.75), ly, lerp(A.z, PAD.z, 0.75)), 52);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('terbang', 'ROKET TERBANG! 🚀', t, T.hook[0] + 0.3, T.hook[0] + 1.4, COL.BLUE);
        K.topTag('api', 'API YANG BESAR! 🔥', t, T.hook[0] + 1.4, T.q[0] - 0.06, COL.ORANGE);
        return ls;
      }],
      ...intro.slice(2).map(asShot),
      // "Roket bakar bahan api dengan sangat kuat, dan gas panas tersembur laju ke bawah."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const burn = easeOut(inv(T.bakar - 0.2, T.bakar + 0.6, t));
        const gas = easeOut(inv(T.tersembur - 0.5, T.tersembur + 0.2, t));
        sd.set(t, { burn, flame: Math.max(0.25 * burn, gas), gas });
        const k = easeInOut(inv(T.tersembur - 1.4, T.tersembur + 0.4, t));
        const tk = sd.tankAt(), nz = sd.nozzleAt();
        lookCam(V(tk.x + 1.2, lerp(tk.y - 0.4, 3.2, k), lerp(5.4, 11.5, k)), V(tk.x + 0.3, lerp(tk.y - 1.0, 2.6, k), 0), 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('bahan', 'BAHAN API', scr(tk.clone().add(V(-0.5, 0.4, 0))), t, T.bakar, T.tersembur - 0.5, { bg: COL.BLUE }, -20);
        K.topTag('kuat', 'BAKAR SANGAT KUAT! 🔥', t, T.bakar + 0.6, T.tersembur - 0.06, COL.ORANGE);
        K.pinTag('gas', 'GAS PANAS', scr(nz.clone().add(V(0.9, -1.4, 0))), t, T.tersembur, T.s2[0] - 0.06, { bg: COL.RED }, 20);
        K.topTag('bawah', 'TERSEMBUR KE BAWAH ⬇️', t, T.bawah - 0.3, T.s2[0] - 0.06, COL.RED);
        return sd;
      }],
      // "Bila gas ditolak ke bawah, roket pula tertolak ke atas, macam belon yang terlepas angin!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const rise = Math.max(0, t - T.atas + 0.4);
        sd.set(t, {
          h: 0.35 * rise * rise, flame: 1, burn: 1, gas: 1,
          downK: easeOut(inv(T.ditolak - 0.2, T.ditolak + 0.4, t)),
          upK: easeOut(inv(T.atas - 0.3, T.atas + 0.3, t)),
          balK: 1, balT: t - (T.belon - 0.2),
        });
        lookCam(V(0.3, 4.8, 13.5), V(0.3, 4.7, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('tolak', 'GAS DITOLAK KE BAWAH ⬇️', t, T.ditolak, T.atas - 0.06, COL.ORANGE);
        K.topTag('atas', 'ROKET TERTOLAK KE ATAS ⬆️', t, T.atas, T.belon - 0.06, COL.GREEN);
        K.topTag('belon', 'MACAM BELON! 🎈', t, T.belon, T.s3[0] - 0.06, COL.PINK ?? COL.RED);
        return sd;
      }],
      // "Roket perlu bergerak sangat laju, lebih dua puluh lapan ribu kilometer sejam, untuk kekal di angkasa!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const a = 0.55 * (t - T.s3[0]) + 0.3;
        ob.set(t, { a, ring: lerp(0.15, 0.9, easeOut(inv(T.kekal - 0.4, T.kekal + 0.4, t))), trailK: easeOut(inv(T.laju2 - 0.4, T.laju2 + 0.2, t)), spin: (t - T.s3[0]) * 0.05 });
        const p = ob.at();
        const out = p.clone().setY(0).normalize();
        const side = V(-out.z, 0, out.x);
        const chaseP = p.clone().addScaledVector(out, 2.6).addScaledVector(side, -0.2).add(V(0, 0.9, 0));
        const chaseL = p.clone().addScaledVector(side, -0.45).add(V(0, -0.15, 0));
        const k = easeInOut(inv(T.kekal - 0.8, T.kekal + 0.6, t));
        lookCam(chaseP.lerp(V(0, 11, 14), k), chaseL.lerp(V(0, -0.6, 0), k), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('laju', 'SANGAT LAJU! 💨', t, T.laju2 - 0.2, T.ribu - 0.06, COL.BLUE);
        const kmh = Math.round(28000 * easeOut(inv(T.ribu - 1.4, T.ribu + 0.4, t)) / 100) * 100;
        K.pinTag('kmh', `${kmh.toLocaleString('en-US')} km/j`, scr(p.clone().add(V(0, 0.6, 0))), t, T.ribu - 1.2, T.kekal - 0.86, { bg: COL.ORANGE }, 0);
        K.topTag('kekal', 'KEKAL DI ANGKASA 🛰️', t, T.kekal - 0.2, T.tahu[0] - 0.06, COL.PURPLE);
        return ob;
      }],
      // "Tahu tak? Roket buang bahagian yang dah kosong semasa terbang, supaya jadi lebih ringan!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const after = Math.max(0, t - T.buang);
        const y = 0.6 * (t - T.tahu[0]) + 0.5 * after * after;
        const sep = 0.9 * Math.pow(after, 1.25);
        sg.set(t, { y, flame: t < T.buang - 0.05 ? 1 : 0, flame2: easeOut(inv(T.buang + 0.5, T.buang + 0.9, t)), sep, tumble: 0.6 * after });
        const lo = sg.lowerAt(), up = sg.upperAt();
        const mid = lo.clone().add(up).multiplyScalar(0.5);
        const tgt = mid.lerp(up.clone().add(V(0, -1.2, 0)), easeInOut(inv(T.kosong + 1.2, T.ringan + 0.3, t)));
        lookCam(tgt.clone().add(V(3.6, 2.4, 8.4)), tgt, 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('buang', 'BUANG BAHAGIAN KOSONG', t, T.buang - 0.1, T.ringan - 0.06, COL.RED);
        K.pinTag('kosong', 'KOSONG', scr(lo.clone().add(V(0.6, 0, 0))), t, T.kosong, T.kosong + 1.3, { bg: COL.GREY }, 20);
        K.topTag('ringan', 'LEBIH RINGAN! 🚀', t, T.ringan, T.waah - 0.06, COL.GREEN);
        return sg;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'ROKET DITOLAK\nOLEH GAS PANAS!', 92],
        tip: [T.tip, 'JANGAN MAIN BUNGA API TANPA ORANG DEWASA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    ls.set(1.0, { h: 9, flame: 1, smokeK: 0.8 });
    ls.aff.root.position.copy(A_LS);
    ls.aff.pose({ yaw: -0.25, smile: 1, wow: 0.4, blink: 0, talk: 0 });
    K.lookCam(V(A_LS.x - 2.5, 1.4, A_LS.z + 9.0), V(A_LS.x - 0.84, 5.0, A_LS.z - 10), 52);
    return { world: ls, badge: 'EPISOD 113', title: 'MACAM MANA ROKET BOLEH', title2: 'PERGI KE ANGKASA?', style2: SKY, size1: 70, size2: 92, y: 250 };
  },
});
