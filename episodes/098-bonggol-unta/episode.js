// THE CURIOUS AFFAN — Episode 098: "Kenapa Unta Ada Bonggol?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildZoo98, buildDesert, A_ZOO } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const zoo = buildZoo98();
const des = buildDesert();
const SAND = { top: '#fff6e0', bot: '#e0a040' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_ZOO;
    const kit = affanKit(K, zoo, A, -0.2);
    const cam = zoo.camel;
    const o = {
      num: 98, world: zoo, style: SAND, head: kit.head, d: 4.0,
      close: (d = 4.0) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.15, 0.25, d + 0.9)), h.clone().add(V(0, -0.6, 0)), 48);
      },
      set: (t, p = {}) => {
        cam.set(t, { walk: 0.2 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 1.0, 4.0, A.z + 9.0], [A.x - 2.5, 3.5, 0], [A.x - 0.8, 3.8, A.z + 8.0], [A.x - 2.5, 3.4, 0], 52),
    };
    const dc = des.camel;
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA UNTA\nADA BONGGOL?', 110], jom: T.jom,
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Unta di zoo ada bonggol besar atas belakang!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { ...POINT, yaw: -0.6, smile: 1, brow: 0.6, talk: 0 });
        const hp = cam.hump.getWorldPosition(V());
        camMove(t, T.hook[0], T.q[0], [A.x + 1.2, 3.2, A.z + 5.5], [A.x - 2.8, 3.4, -0.5], [A.x + 0.6, 3.6, A.z + 4.5], [hp.x, hp.y - 0.4, hp.z], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('bonggol', 'BONGGOL!', scr(hp.clone().add(V(0, 1.6, 0))), t, T.hook[0] + 0.8, T.q[0] - 0.06, { bg: COL.ORANGE }, -30);
        return zoo;
      }],
      ...intro.slice(2).map(asShot),
      // "Ramai ingat bonggol unta penuh air, tapi sebenarnya bonggol tu simpan lemak!"
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        dc.root.position.set(0, 0, 0);
        dc.root.rotation.y = 0;
        dc.set(t, { see: easeOut(inv(T.tapi, T.tapi + 0.8, t)) });
        des.setSand(t, 0);
        lookCam(V(0.6, 4.4, 9.5), V(0, 3.2, 0), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('air', 'PENUH AIR? BUKAN!', t, T.s1[0] + 0.4, T.tapi - 0.06, COL.BLUE);
        K.pinTag('lemak', 'SIMPAN LEMAK!', scr(V(0, 5.4, 0.5)), t, T.lemak - 0.2, T.s2[0] - 0.06, { bg: COL.GOLD }, -20);
        return des;
      }],
      // "Bila tak jumpa makanan di padang pasir, unta guna lemak dalam bonggol sebagai tenaga. Bonggol pun jadi kecil dan lembik!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const x = lerp(-6, 2, inv(T.s2[0], T.s3[0], t));
        dc.root.position.set(x, 0, 0);
        dc.root.rotation.y = 0;
        dc.set(t, { walk: 1, humpK: lerp(1, 0.4, easeInOut(inv(T.kecil - 1.4, T.kecil + 0.6, t))), see: 0.6 });
        des.setSand(t, 0);
        lookCam(V(x + 1.0, 4.6, 11.5), V(x + 0.6, 3.0, 0), 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('tiada', 'TAK JUMPA MAKANAN...', t, T.s2[0] + 0.2, T.unta - 0.06, COL.ORANGE);
        K.topTag('tenaga', 'LEMAK JADI TENAGA', t, T.unta, T.kecil - 0.06, COL.GREEN);
        K.bubble('lembik', 'BONGGOL KECIL\n& LEMBIK!', t, T.kecil, T.s3[0] - 0.06, 1250, 110, SAND);
        return des;
      }],
      // "Unta boleh minum banyak air sekali gus, dan tahan tak minum berhari-hari!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        dc.root.position.set(9.8, 0, 0.4);
        dc.root.rotation.y = 0;
        dc.set(t, { drink: easeInOut(inv(T.s3[0], T.s3[0] + 0.8, t)) * (1 - easeInOut(inv(T.tahan - 0.4, T.tahan + 0.4, t))) });
        des.setSand(t, 0);
        lookCam(V(14.5, 4.0, 10.5), V(13, 2.2, 0), 48);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('minum', 'MINUM BANYAK SEKALI GUS!', t, T.s3[0] + 0.2, T.tahan - 0.06, COL.BLUE);
        K.bubble('hari', 'TAHAN\nBERHARI-HARI!', t, T.tahan, T.tahu[0] - 0.06, 1250, 120, SAND);
        return des;
      }],
      // "Tahu tak? Unta ada bulu mata panjang yang berlapis, untuk halang pasir masuk ke mata!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        dc.root.position.set(0, 0, 0);
        dc.root.rotation.y = 0;
        dc.set(t, {});
        des.setSand(t, 1, 3);
        const hp = dc.head.getWorldPosition(V());
        lookCam(hp.clone().add(V(0.6, 0.15, 2.0)), hp.clone().add(V(0.25, 0.1, 0)), 44);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('bulu', 'BULU MATA PANJANG BERLAPIS', t, T.tahu[0] + 1.0, T.waah - 0.06, COL.BROWN);
        K.bubble('pasir', 'HALANG PASIR!', t, T.halang, T.waah - 0.06, 1250, 120, SAND);
        return des;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'BONGGOL UNTA IALAH\nBEKAL MAKANAN!', 88],
        tip: [T.tip, 'JANGAN BAGI MAKAN HAIWAN ZOO!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    des.camel.root.position.set(0, 0, 0);
    des.camel.set(0, { see: 0.6 });
    des.setSand(0, 0);
    K.lookCam(V(1.0, 4.4, 10.5), V(0.2, 3.4, 0), 48);
    return { world: des, badge: 'EPISOD 98', title: 'KENAPA UNTA', title2: 'ADA BONGGOL?', style2: SAND, size1: 110, size2: 120, y: 250 };
  },
});
