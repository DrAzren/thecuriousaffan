// THE CURIOUS AFFAN — Episode 117: "Kenapa Bumi Bulat?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark117, buildSpace117, A_PK, BIN_OFF, ER } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark117();
const sp = buildSpace117();
const SPACE = { top: '#ffffff', bot: '#3a8ae8' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeIn, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    const BIN = A.clone().add(BIN_OFF);
    // Affan throws a paper ball into the bin (tip): hold it over the bin, let go at "buang"
    const binPose = (t) => {
      const reach = easeInOut(inv(T.tip, T.tip + 0.6, t));
      kit.set(t, {});
      const over = BIN.clone().add(V(0.12, 1.45, 0.05));
      const rest = pk.aff.toTorso(A.clone().add(V(-0.45, 0.95, 0.35)));
      const tgt = pk.aff.toTorso(over);
      const hand = rest.map((v, i) => lerp(v, tgt[i], reach));
      return { armR: { reach: hand, pole: [-1, -0.6, -0.3] }, headYaw: -0.5 * reach, lookX: -0.6 * reach, lookY: -0.3 * reach };
    };
    const setPaper = (t) => {
      const p = pk.paper;
      p.visible = t > T.tip - 0.04 && t < T.buang + 0.6;
      if (!p.visible) return;
      const hand = pk.aff.parts.arms.R.hand.getWorldPosition(V(0, 0, 0));
      const top = BIN.clone().add(V(0, 0.75, 0));
      const k = easeIn(inv(T.buang, T.buang + 0.45, t));
      p.position.copy(hand.clone().add(V(0, -0.08, 0.05))).lerp(top, k);
      p.rotation.set(t * 3, t * 2, 0);
    };
    const o = {
      num: 117, world: pk, style: SPACE, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        const { bin, ...rest } = p;
        if (bin) {
          const bp = binPose(t);
          kit.set(t, { ...rest, ...bp });
        } else kit.set(t, rest);
        setPaper(t);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.4, 1.9, A.z + 5.8], [A.x - 0.1, 1.2, A.z], [A.x + 0.3, 1.8, A.z + 4.9], [A.x - 0.1, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA BUMI\nBULAT?', 120], jom: T.jom,
      zoom: () => [A.clone().add(V(0.3, 2.6, 2.2)), A.clone().add(V(0, 8, -6))],
    });
    // trace a glowing ring round the Earth's outline on the overlay
    const trace = (k, r = ER, col = '#ffd23a') => {
      if (k <= 0.01) return;
      const c = scr(V(0, 0, 0));
      const right = V(1, 0, 0).applyQuaternion(K.cam.quaternion);
      const e = scr(right.multiplyScalar(r * 1.02));
      const rad = Math.hypot(e.x - c.x, e.y - c.y);
      const g = K.ov.g;
      g.save();
      g.lineCap = 'round';
      for (const [cl, w] of [['#ffffff', 22], [col, 12]]) {
        g.strokeStyle = cl;
        g.lineWidth = w;
        g.beginPath();
        g.arc(c.x, c.y, rad, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k);
        g.stroke();
      }
      g.restore();
    };
    const H0 = T.hook[0] - 0.04;
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Gambar Bumi dari angkasa, bulat macam bola!"
      [H0, T.q[0] - 0.04, (t) => {
        sp.set(t, { rot: 3.0 + (t - H0) * 0.15, ballK: easeOut(inv(T.bola - 0.2, T.bola + 0.25, t)), ballAt: V(1.6, -2.6, 4.0) });
        camMove(t, H0, T.q[0], [0, 0.6, 18.5], [0, -0.8, 0], [0, 0.5, 16.5], [0, -0.9, 0], 46);
        K.flash(1 - inv(H0, H0 + 0.22, t));
        K.topTag('gambar', 'GAMBAR BUMI DARI ANGKASA 📷', t, T.hook[0] + 0.1, T.bulat - 0.08, COL.PURPLE);
        trace(easeInOut(inv(T.bulat - 0.05, T.bulat + 0.6, t)));
        K.topTag('bola', 'BULAT MACAM BOLA! ⚽', t, T.bulat - 0.04, T.q[0] - 0.06, COL.ORANGE);
        return sp;
      }],
      ...intro.slice(2).map(asShot),
      // "Bumi sangat besar, jadi graviti Bumi pun sangat kuat."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const st = V(2.15, 2.35, 1.2);
        sp.set(t, { rot: 2.9 + (t - T.s1[0]) * 0.05, stationK: 1, stationAt: st, ringK: easeOut(inv(T.graviti - 0.2, T.graviti + 0.5, t)) });
        const k = easeInOut(inv(T.s1[0], T.besar + 0.5, t));
        const p0 = st.clone().add(V(0.35, 0.15, 1.3)), l0 = st.clone();
        const p1 = V(0, 0.2, 16.5), l1 = V(0, -0.3, 0);
        lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('stesen', 'STESEN ANGKASA', scr(st.clone().add(V(0, 0.35, 0))), t, T.s1[0] + 0.1, T.besar - 0.1, { bg: COL.BLUE }, -40);
        K.topTag('besar', 'BUMI SANGAT BESAR! 🌍', t, T.besar - 0.1, T.graviti - 0.08, COL.GREEN);
        K.topTag('grav', 'GRAVITI BUMI 🧲', t, T.graviti - 0.04, T.kuat - 0.08, COL.PURPLE);
        K.bubble('kuat', 'GRAVITI\nKUAT! 💪', t, T.kuat - 0.04, T.s2[0] - 0.06, 430, 120, SPACE);
        return sp;
      }],
      // "Graviti menarik semua batu dan tanah ke arah tengah Bumi, sama kuat dari semua arah."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        sp.set(t, {
          rot: 3.1 + (t - T.s2[0]) * 0.05, see: 0.4, coreK: easeOut(inv(T.tengah - 0.3, T.tengah + 0.1, t)),
          arrowK: easeOut(inv(T.menarik - 0.2, T.menarik + 0.2, t)), pull: easeInOut(inv(T.menarik, T.sama, t)), chunkK: easeOut(inv(T.s2[0], T.s2[0] + 0.4, t)),
        });
        camMove(t, T.s2[0], T.s3[0], [0, 0.4, 27], [0, -0.6, 0], [0, 0.3, 25.5], [0, -0.6, 0], 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.flash(0.3 * (1 - inv(T.sama, T.sama + 0.3, t)) * (t >= T.sama ? 1 : 0));
        K.topTag('tarik', 'GRAVITI MENARIK ⬇️', t, T.menarik - 0.1, T.batu - 0.08, COL.PURPLE);
        K.topTag('batu', 'SEMUA BATU & TANAH 🪨', t, T.batu - 0.04, T.tengah - 0.08, COL.BROWN);
        K.topTag('tengah', 'KE TENGAH BUMI 🎯', t, T.tengah - 0.04, T.sama - 0.08, COL.RED);
        K.pinTag('core', 'TENGAH', scr(V(0, 0, 0)), t, T.tengah, T.s3[0] - 0.06, { bg: COL.ORANGE }, 70);
        K.topTag('sama', 'SAMA KUAT DARI SEMUA ARAH ⚖️', t, T.sama - 0.04, T.s3[0] - 0.06, COL.BLUE);
        return sp;
      }],
      // "Bila semuanya ditarik ke tengah, bentuk yang terjadi ialah bulat!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const round = easeInOut(inv(T.ditarik - 0.2, T.bulat2 - 0.2, t));
        const toEarth = easeInOut(inv(T.bulat2 - 0.3, T.bulat2 + 0.3, t));
        sp.set(t, {
          rot: 0.8 + t * 0.1, earthK: toEarth > 0 ? 1 : 0, see: toEarth, blobK: 1 - toEarth, lump: 0.32 * (1 - round),
          arrowK: easeOut(inv(T.s3[0], T.s3[0] + 0.3, t)) * (1 - inv(T.bentuk, T.bentuk + 0.4, t)), arrowR: ER * (1 + 0.3 * (1 - round)),
        });
        camMove(t, T.s3[0], T.tahu[0], [0, 0.5, 24], [0, -0.6, 0], [0, 0.4, 20], [0, -0.6, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.flash(0.5 * (1 - inv(T.bulat2 - 0.05, T.bulat2 + 0.35, t)) * inv(T.bulat2 - 0.15, T.bulat2 - 0.05, t));
        K.topTag('ditarik', 'SEMUANYA DITARIK KE TENGAH', t, T.s3[0] + 0.05, T.bentuk - 0.08, COL.RED);
        K.topTag('bentuk', 'BENTUK YANG TERJADI...', t, T.bentuk - 0.04, T.bulat2 - 0.08, COL.PURPLE);
        trace(easeInOut(inv(T.bulat2 - 0.05, T.bulat2 + 0.5, t)));
        K.bubble('bulat', 'BULAT! 🌍', t, T.bulat2 - 0.04, T.tahu[0] - 0.06, 430, 150, SPACE);
        return sp;
      }],
      // "Tahu tak? Bumi sebenarnya sedikit kembung di bahagian tengah, sebab ia berputar!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const spinUp = easeIn(inv(T.sebab, T.berputar + 0.6, t));
        const rot = 3.0 + 0.4 * (t - T.tahu[0]) + 2.2 * Math.max(0, t - T.sebab) * spinUp;
        sp.set(t, {
          rot, tilt: 0.12, bulge: easeInOut(inv(T.kembung - 0.2, T.kembung + 0.6, t)),
          circleK: easeOut(inv(T.kembung - 0.5, T.kembung - 0.1, t)), bandK: easeOut(inv(T.bahagian - 0.2, T.bahagian + 0.2, t)),
          spinK: easeOut(inv(T.sebab - 0.1, T.berputar, t)),
        });
        camMove(t, T.tahu[0], T.waah, [0, 1.4, 17.5], [0, -0.1, 0], [0, 1.2, 16.2], [0, 0.0, 0], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.kembung - 0.6, COL.ORANGE);
        K.topTag('kembung', 'KEMBUNG DI BAHAGIAN TENGAH', t, T.kembung - 0.5, T.sebab - 0.08, COL.BLUE);
        K.pinTag('band', 'KEMBUNG SEDIKIT', scr(V(ER * 0.55, -0.25, ER * 0.9)), t, T.bahagian, T.waah - 0.06, { bg: COL.GOLD }, 120);
        K.topTag('putar', 'SEBAB IA BERPUTAR! 🔄', t, T.sebab - 0.04, T.waah - 0.06, COL.TEAL);
        return sp;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'GRAVITI YANG BUAT\nBUMI BULAT!', 90],
        tip: [T.tip, 'BUANG SAMPAH DALAM TONG, YA! 🗑️', { bin: 1, smile: 1, brow: 0.3 }, () => {
          lookCam(A.clone().add(V(0.3, 1.75, 5.0)), A.clone().add(V(-0.5, 1.05, 0.2)), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    sp.set(3.0, { rot: 3.2, ballK: 0 });
    K.lookCam(V(0, 0.2, 13.2), V(0, 1.8, 0), 46);
    return { world: sp, badge: 'EPISOD 117', title: 'KENAPA BUMI', title2: 'BULAT? 🌍', style2: SPACE, size1: 120, size2: 140, y: 250 };
  },
});
