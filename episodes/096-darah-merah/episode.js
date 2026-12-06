// THE CURIOUS AFFAN — Episode 096: "Kenapa Darah Kita Warna Merah?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom96, buildVessel, buildArm, buildSea96, A_LR } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildRoom96();
const ves = buildVessel();
const arm = buildArm();
const sea = buildSea96();
const RED = { top: '#fff0f0', bot: '#ff4d5e' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_LR;
    const kit = affanKit(K, room, A, 0.1);
    const FINGER = { armL: { reach: [0.5, 1.45, 0.75], pole: [1, -0.6, -0.3], point: 1 } };
    const o = {
      num: 96, world: room, style: RED, head: kit.head, d: 4.0,
      close: (d = 4.0) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.2, 0.25, d + 0.9)), h.clone().add(V(0, -0.6, 0)), 48);
      },
      set: (t, p = {}) => {
        kit.set(t, p);
        room.drop.visible = false;
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.2, 3.4, A.z + 8.4], [A.x - 0.3, 2.2, A.z], [A.x + 1.0, 3.2, A.z + 7.2], [A.x - 0.3, 2.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA DARAH\nWARNA MERAH?', 104], jom: T.jom,
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Jari Affan tercucuk, keluar darah merah!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kit.set(t, { ...FINGER, wow: 0.5, brow: 0.8, smile: 0.2, talk: 0 });
        const hand = room.aff.parts.arms.L.hand.getWorldPosition(V());
        room.drop.visible = true;
        room.drop.position.copy(hand).add(V(0.02, 0.2 + 0.03 * easeOut(inv(T.hook[0] + 0.6, T.hook[1], t)), 0.06));
        room.drop.scale.setScalar(0.4 + 0.8 * easeOut(inv(T.hook[0] + 0.4, T.hook[1], t)));
        lookCam(hand.clone().add(V(0.7, 0.4, 2.8)), hand.clone().add(V(-0.3, 0.1, 0)), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('darah', 'DARAH MERAH!', scr(hand.clone().add(V(0, 0.45, 0))), t, T.hook[0] + 1.0, T.q[0] - 0.06, { bg: COL.RED }, -30);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Dalam darah ada berjuta-juta sel darah merah yang sangat kecil."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        ves.set(t, { oxy: 0 });
        camMove(t, T.s1[0], T.s2[0], [-2, 0.5, 9], [2, 0, 0], [0, 0.3, 7.5], [3, 0, 0], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('sel', 'BERJUTA-JUTA SEL DARAH MERAH', t, T.s1[0] + 0.4, T.s2[0] - 0.06, COL.RED);
        return ves;
      }],
      // "Sel darah merah ada hemoglobin, yang mengandungi zat besi. Ia bawa oksigen ke seluruh badan, dan bila bawa oksigen, warnanya merah terang!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const bk = t < T.oks ? easeOut(inv(T.s2[0] + 0.2, T.s2[0] + 1.2, t)) : 1 - easeOut(inv(T.oks, T.oks + 0.8, t));
        ves.set(t, { oxy: easeInOut(inv(T.oks2 - 0.6, T.s3[0] - 0.6, t)), bigK: bk });
        lookCam(V(0, 0.4, 8.5), V(0, 0, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('hb', 'HEMOGLOBIN + ZAT BESI', t, T.s2[0] + 0.6, T.oks - 0.06, COL.GOLD);
        K.topTag('ox', 'BAWA OKSIGEN KE SELURUH BADAN', t, T.oks, T.oks2 - 0.06, COL.BLUE);
        K.bubble('terang', 'MERAH\nTERANG!', t, T.terang - 0.3, T.s3[0] - 0.06, 1250, 130, RED);
        return ves;
      }],
      // "Urat di tangan nampak biru, tapi darah dalamnya tetap merah!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        arm.set(easeOut(inv(T.tapi, T.tapi + 0.6, t)));
        lookCam(V(0.6, 1.4, 6.8), V(0.2, 0, 0), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('biru', 'URAT NAMPAK BIRU...', t, T.s3[0] + 0.3, T.tapi - 0.06, COL.BLUE);
        K.bubble('tetap', 'TAPI DARAH\nTETAP MERAH!', t, T.tapi + 0.3, T.tahu[0] - 0.06, 1250, 110, RED);
        return arm;
      }],
      // "Tahu tak? Darah sotong warna biru, sebab darahnya guna tembaga, bukan besi!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        sea.squid.root.rotation.set(0, 0.3 * Math.sin(t * 0.8), 0.1 * Math.sin(t * 1.4));
        sea.squid.root.position.y = 0.6 + 0.2 * Math.sin(t * 1.2);
        lookCam(V(0.5, 1.6, 9.8), V(0.3, 1.2, 0), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.pinTag('sotong', 'SOTONG: TEMBAGA', scr(sea.drop.position.clone().add(V(0, 0.9, 0))), t, T.tembaga - 0.2, T.waah - 0.06, { bg: COL.BLUE }, -20);
        K.pinTag('kita', 'KITA: BESI', scr(sea.rdrop.position.clone().add(V(0, 0.9, 0))), t, T.besi - 0.2, T.waah - 0.06, { bg: COL.RED }, -20);
        K.topTag('birub', 'DARAH SOTONG WARNA BIRU!', t, T.tahu[0] + 1.0, T.waah - 0.06, COL.PURPLE);
        return sea;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'ZAT BESI BUAT\nDARAH KITA MERAH!', 92],
        tip: [T.tip, 'MAKAN SAYUR HIJAU!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    ves.set(3, { oxy: 0.7, bigK: 0.8 });
    K.lookCam(V(0, 0.4, 8.5), V(0, 0, 0), 50);
    return { world: ves, badge: 'EPISOD 96', title: 'KENAPA DARAH', title2: 'WARNA MERAH?', style2: RED, size1: 110, size2: 120, y: 250 };
  },
});
