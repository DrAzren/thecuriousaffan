// THE CURIOUS AFFAN — Episode 103: "Kenapa Ayam Berkokok Waktu Pagi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildYard103, A_YARD, FENCE_POST } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const yd = buildYard103();
const DAWN = { top: '#fff4d8', bot: '#ff8a3d' };
const EARS = { armL: { reach: [0.5, 1.62, 0.12], pole: [1, -0.4, -0.4] }, armR: { reach: [-0.5, 1.62, 0.12], pole: [-1, -0.4, -0.4] } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_YARD;
    const kit = affanKit(K, yd, A, 0.1);
    const R = yd.roo;
    const ground = V(2.6, 0, -1.2);
    const reset = () => {
      yd.rivals.forEach((r) => (r.root.visible = false));
      yd.hens.forEach((h) => (h.root.visible = false));
      yd.zone.material.opacity = 0;
      yd.rings(0, 0, V(), V(1, 0, 0));
    };
    const onFence = () => {
      R.root.position.copy(FENCE_POST);
      R.root.rotation.y = -0.9;
      R.root.scale.setScalar(0.75);
    };
    const beakDir = (r) => r.beakTip().sub(r.head.getWorldPosition(V())).normalize();
    const crowRings = (t, r, on, sc = 0.6) => yd.rings(t, on, r.beakTip(), beakDir(r), sc);
    const o = {
      num: 103, world: yd, style: DAWN, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        reset();
        yd.setTime(0.5);
        onFence();
        R.set(t, { peck: 0.3 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.6, 2.6, A.z + 7.4], [A.x + 0.4, 1.5, A.z - 2], [A.x + 0.5, 2.4, A.z + 6.4], [A.x + 0.4, 1.6, A.z - 2], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA AYAM BERKOKOK\nWAKTU PAGI?', 86], jom: T.jom,
      zoom: () => [FENCE_POST.clone().add(V(0.6, 0.9, 2.6)), FENCE_POST.clone().add(V(0, 0.9, 0))],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ayam atuk berkokok kejutkan Affan subuh-subuh!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        reset();
        yd.setTime(0.3);
        onFence();
        const c = easeOut(inv(T.hook[0] + 0.2, T.hook[0] + 0.7, t));
        R.set(t, { crow: c });
        crowRings(t, R, c > 0.5 ? 1 : 0, 0.5);
        kit.set(t, { ...EARS, wow: 0.9, brow: 1, smile: 0, talk: 0, yaw: 0.35 });
        camMove(t, T.hook[0], T.q[0], [A.x + 1.7, 2.3, A.z + 5.4], [A.x + 0.8, 1.6, A.z - 2.4], [A.x + 1.9, 2.1, A.z + 4.4], [A.x + 1.6, 1.8, A.z - 3.0], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('kokok', 'KOKOK-REKOK!', scr(FENCE_POST.clone().add(V(0, 2.0, 0))), t, T.hook[0] + 0.5, T.q[0] - 0.06, { bg: COL.RED }, -20);
        K.topTag('subuh', 'SUBUH-SUBUH!', t, T.hook[0] + 1.4, T.q[0] - 0.06, COL.PURPLE);
        return yd;
      }],
      ...intro.slice(2).map(asShot),
      // "Ayam ada jam dalam badan, yang tahu bila pagi akan tiba."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        reset();
        yd.aff.root.position.set(60, 0, 60);
        const k = easeInOut(inv(T.pagi - 1.0, T.s2[0], t));
        yd.setTime(lerp(0.02, 0.4, k));
        R.root.position.copy(ground);
        R.root.rotation.y = -1.2;
        R.root.scale.setScalar(1);
        R.set(t, { clockOn: easeOut(inv(T.s1[0] + 0.3, T.s1[0] + 0.9, t)), clockT: lerp(3.5, 6.2, inv(T.s1[0], T.s2[0], t)), crow: t > T.s2[0] - 0.5 ? 0.6 : 0 });
        lookCam(ground.clone().add(V(0.3, 1.3, 3.6)), ground.clone().add(V(0, 1.15, 0)), 48);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('jam', 'JAM DALAM BADAN!', t, T.s1[0] + 0.6, T.pagi - 0.06, COL.GOLD);
        K.topTag('pagi', 'PAGI DAH NAK TIBA!', t, T.pagi, T.s2[0] - 0.06, COL.ORANGE);
        return yd;
      }],
      // "Ayam jantan berkokok untuk beritahu ayam lain, inilah kawasannya!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        reset();
        yd.aff.root.position.set(60, 0, 60);
        yd.setTime(0.6);
        R.root.position.copy(ground);
        R.root.rotation.y = -0.9;
        R.root.scale.setScalar(0.8);
        const c = Math.max(0, Math.sin((t - T.s2[0]) * 2.2));
        R.set(t, { crow: c });
        crowRings(t, R, c > 0.4 ? 1 : 0, 0.6);
        yd.hens.forEach((h, i) => {
          h.root.visible = true;
          h.root.position.copy(ground).add(V(-1.4 + i * 1.5, 0, 1.0 + (i % 2) * 0.6));
          h.root.rotation.y = 0.8 - i * 0.6;
          h.body.rotation.z = 0.25 * Math.max(0, Math.sin(t * 5 + i));
        });
        const z = easeOut(inv(T.kawasan - 0.4, T.kawasan + 0.6, t));
        yd.zone.position.set(ground.x, 0.04, ground.z + 0.6);
        yd.zone.scale.setScalar(0.5 + 2.8 * z);
        yd.zone.material.opacity = 0.9 * z;
        const rv = yd.rivals[1];
        rv.root.visible = true;
        rv.root.position.copy(ground).add(V(4.2 + 1.2 * easeInOut(inv(T.kawasan, T.s3[0], t)), 0, 0.8));
        rv.root.rotation.y = Math.PI + 0.3;
        rv.root.scale.setScalar(0.7);
        rv.set(t, {});
        lookCam(ground.clone().add(V(1.2, 3.0, 7.0)), ground.clone().add(V(1.0, 0.7, 0.6)), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('beri', 'BERITAHU AYAM LAIN...', t, T.beritahu - 0.3, T.kawasan - 0.06, COL.BLUE);
        K.bubble('kawasan', 'INI KAWASAN\nAKU!', t, T.kawasan, T.s3[0] - 0.06, 1250, 120, DAWN);
        return yd;
      }],
      // "Ayam jantan boleh berkokok sepanjang hari, tapi paling kuat waktu subuh!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        reset();
        yd.aff.root.position.set(60, 0, 60);
        const k = inv(T.s3[0] + 0.3, T.kuat - 0.6, t);
        const back = easeInOut(inv(T.kuat - 0.6, T.kuat, t));
        yd.setTime(lerp(lerp(0.4, 2.0, k), 0.3, back));
        onFence();
        R.root.scale.setScalar(0.75);
        const loud = t > T.kuat - 0.1;
        const c = loud ? 1 : Math.max(0, Math.sin((t - T.s3[0]) * 2.6)) * 0.6;
        R.set(t, { crow: c });
        crowRings(t, R, c > 0.3 ? (loud ? 1 : 0.5) : 0, loud ? 1.0 : 0.45);
        lookCam(FENCE_POST.clone().add(V(0.9, 0.9, 4.2)), FENCE_POST.clone().add(V(-0.1, 1.1, 0)), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('hari', 'SEPANJANG HARI', t, T.sepanjang - 0.2, T.kuat - 0.06, COL.BLUE);
        K.topTag('kuat', 'PALING KUAT WAKTU SUBUH!', t, T.kuat - 0.06, T.tahu[0] - 0.06, COL.RED);
        return yd;
      }],
      // "Tahu tak? Ayam jantan yang paling berkuasa biasanya berkokok dulu, baru ayam lain ikut!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        reset();
        yd.aff.root.position.set(60, 0, 60);
        yd.setTime(0.4);
        const all = [R, ...yd.rivals];
        const starts = [T.berkuasa - 0.2, T.baru, T.baru + 0.35, T.baru + 0.7];
        let ringOwner = null;
        all.forEach((r, i) => {
          r.root.visible = true;
          const off = [[0, 0.8], [-1.4, -0.2], [1.4, -0.2], [0.7, -1.2]][i];
          r.root.position.copy(ground).add(V(off[0], 0, off[1]));
          r.root.rotation.y = -1.2;
          r.root.scale.setScalar(i === 0 ? 0.95 : 0.65);
          const c = easeOut(inv(starts[i], starts[i] + 0.3, t)) * (i === 0 || t < T.waah - 0.5 ? 1 : 0);
          r.set(t, { crow: c });
          if (c > 0.5 && i === 0) ringOwner = r;
        });
        if (ringOwner && t < T.baru) crowRings(t, ringOwner, 1, 0.6);
        lookCam(ground.clone().add(V(0.2, 2.2, 7.0)), ground.clone().add(V(0.1, 0.9, 0)), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.pinTag('bos', 'BOS 👑', scr(ground.clone().add(V(0, 2.2, 0.8))), t, T.berkuasa - 0.2, T.waah - 0.06, { bg: COL.GOLD }, -20);
        K.topTag('dulu', 'BOS BERKOKOK DULU!', t, T.berkuasa, T.baru - 0.06, COL.RED);
        K.topTag('ikut', 'BARU YANG LAIN IKUT!', t, T.baru, T.waah - 0.06, COL.GREEN);
        return yd;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'AYAM ADA JAM\nDALAM BADAN!', 104],
        tip: [T.tip, 'BANGUN AWAL MACAM AYAM!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    yd.setTime(0.32);
    yd.aff.root.position.set(60, 0, 60);
    yd.hen.root.visible = false;
    const g = V(2.6, 0, -1.2);
    yd.roo.root.position.copy(g);
    yd.roo.root.rotation.y = -1.0;
    yd.roo.root.scale.setScalar(1);
    yd.roo.set(0.3, { crow: 1 });
    yd.rings(0.3, 1, yd.roo.beakTip(), yd.roo.beakTip().sub(yd.roo.head.getWorldPosition(V())).normalize(), 0.6);
    K.lookCam(g.clone().add(V(0.6, 1.2, 4.6)), g.clone().add(V(0.1, 1.1, 0)), 48);
    return { world: yd, badge: 'EPISOD 103', title: 'KENAPA AYAM BERKOKOK', title2: 'WAKTU PAGI?', style2: DAWN, size1: 84, size2: 110, y: 250 };
  },
});
