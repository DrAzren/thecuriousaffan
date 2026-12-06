// THE CURIOUS AFFAN — Episode 111: "Kenapa Basikal Tak Jatuh Bila Dikayuh?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark111, buildTrack, A_PK, BIKE_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark111();
const tr = buildTrack();
const R = tr.rider;
const BIKE = { top: '#ffffff', bot: '#ff4d5e' };
const WHEEL = 0.38;

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.3);
    const o = {
      num: 111, world: pk, style: BIKE, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        pk.bike.set({ lean: 0 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.2, 2.2, A.z + 6.2], [A.x - 0.6, 1.0, A.z], [A.x - 0.3, 2.0, A.z + 5.2], [A.x - 0.6, 0.9, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA BASIKAL TAK\nJATUH BILA DIKAYUH?', 86], jom: T.jom,
      zoom: () => [BIKE_AT.clone().add(V(0.4, 1.0, 2.4)), BIKE_AT.clone().add(V(0, 0.5, 0))],
    });
    // a ride along the track: distance d (m) -> rig settings
    const ride = (t, d, extra = {}) => {
      const spin = d / WHEEL;
      R.set(t, { z: d, spin, pedal: spin * 0.55, ...extra });
      return R.rig.position;
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Basikal Affan tumbang bila berhenti!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const f = inv(T.hook[0] + 0.5, T.hook[0] + 1.4, t);
        const fall = 1.42 * f * f - 0.06 * Math.sin(Math.max(0, t - T.hook[0] - 1.4) * 14) * Math.exp(-Math.max(0, t - T.hook[0] - 1.4) * 5) * (f >= 1 ? 1 : 0);
        pk.bike.set({ lean: -fall });
        kit.set(t, { yaw: -0.5, wow: easeOut(inv(T.hook[0] + 1.2, T.hook[0] + 1.5, t)), brow: 1, smile: 0.2, talk: 0 });
        camMove(t, T.hook[0], T.q[0], [A.x + 0.2, 1.3, A.z + 3.6], [BIKE_AT.x + 0.4, 0.6, BIKE_AT.z], [A.x - 0.1, 1.1, A.z + 3.0], [BIKE_AT.x + 0.3, 0.5, BIKE_AT.z], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('tumbang', 'TUMBANG! 😱', t, T.hook[0] + 1.3, T.q[0] - 0.06, COL.RED);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Bila basikal bergerak, kita sentiasa betulkan imbangan dengan pusing hendal sedikit-sedikit."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const w = t * 2.2;
        const p = ride(t, -8 + (t - T.s1[0]) * 2.4, { steer: 0.14 * Math.sin(w), roll: -0.07 * Math.sin(w - 0.7), smile: 1 });
        lookCam(p.clone().add(V(3.0, 1.6, 3.4)), p.clone().add(V(0, 0.95, 0.3)), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('gerak', 'BASIKAL BERGERAK 🚲', t, T.s1[0] + 0.2, T.betulkan - 0.06, COL.BLUE);
        K.topTag('imbang', 'SENTIASA BETULKAN IMBANGAN ⚖️', t, T.betulkan, T.hendal - 0.06, COL.GREEN);
        K.pinTag('hendal', 'PUSING HENDAL\nSEDIKIT-SEDIKIT', scr(p.clone().add(V(0, 1.1, 0.5))), t, T.hendal, T.s2[0] - 0.06, { bg: COL.ORANGE }, -20);
        return tr;
      }],
      // "Kalau basikal condong ke kiri, kita belok sedikit ke kiri, dan tayar bergerak semula ke bawah badan kita!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const tip = easeInOut(inv(T.condong - 0.2, T.condong + 0.8, t));
        const fix = easeInOut(inv(T.belok + 0.2, T.bawah + 0.3, t));
        const d = (t - T.s2[0]) * 0.9;
        const p = ride(t, d, {
          x: 0.3 * fix,
          roll: -0.32 * tip * (1 - fix),
          steer: 0.4 * easeOut(inv(T.belok - 0.1, T.belok + 0.4, t)) * (1 - easeInOut(inv(T.bawah, T.bawah + 0.6, t))),
          marker: easeOut(inv(T.s2[0] + 0.2, T.condong, t)), wow: tip * (1 - fix),
        });
        lookCam(V(0.15, 1.8, p.z - 4.4), V(0.15, 0.9, p.z + 1.2), 44);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('condong', 'CONDONG KE KIRI ↙️', t, T.condong, T.belok - 0.06, COL.RED);
        K.topTag('belok', 'BELOK SEDIKIT KE KIRI', t, T.belok, T.tayar - 0.06, COL.ORANGE);
        K.topTag('tayar', 'TAYAR BALIK KE BAWAH BADAN ✅', t, T.tayar, T.s3[0] - 0.06, COL.GREEN);
        return tr;
      }],
      // "Bila berhenti, tayar tak bergerak, jadi kita tak dapat betulkan imbangan dan basikal pun tumbang!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const u = inv(T.s3[0], T.berhenti2 + 0.9, t);
        const d = 1.8 * (u - 0.5 * u * u) * 2;
        const f = inv(T.tak - 0.6, T.tumbang2 + 0.2, t);
        const p = ride(t, d, { roll: -1.25 * f * f * f, wow: easeOut(inv(T.tak, T.tak + 0.6, t)), smile: 0.2, marker: 0.0 });
        lookCam(V(p.x + 3.0, 1.5, 1.6 + 3.2), V(p.x + 0.2, 0.8, 1.6), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('henti', 'BERHENTI ✋ TAYAR TAK BERGERAK', t, T.berhenti2 - 0.2, T.tak - 0.06, COL.GREY);
        K.topTag('tak', 'TAK DAPAT BETULKAN IMBANGAN', t, T.tak, T.tumbang2 - 0.06, COL.ORANGE);
        K.bubble('tumbang2', 'TUMBANG!', t, T.tumbang2, T.tahu[0] - 0.06, 1250, 140, BIKE);
        return tr;
      }],
      // "Tahu tak? Basikal yang bergerak laju lebih mudah diimbangi daripada basikal yang terlalu perlahan!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const slow = t > T.perlahan - 0.7;
        let p;
        if (!slow) {
          p = ride(t, -6 + (t - T.tahu[0]) * 4.2, { steer: 0.02 * Math.sin(t * 3), roll: -0.015 * Math.sin(t * 3), smile: 1 });
          tr.setLines(t, p, easeOut(inv(T.laju - 0.5, T.laju, t)));
          lookCam(p.clone().add(V(3.0, 1.5, 3.4)), p.clone().add(V(0, 0.95, 0.4)), 46);
        } else {
          const w = t * 4;
          p = ride(t, 10 + (t - T.perlahan) * 0.5, { steer: 0.45 * Math.sin(w), roll: -0.22 * Math.sin(w - 0.8), wow: 1, smile: 0.1 });
          tr.setLines(t, p, 0);
          lookCam(p.clone().add(V(3.0, 1.5, 3.4)), p.clone().add(V(0, 0.95, 0.4)), 46);
        }
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.flash(slow ? 1 - inv(T.perlahan - 0.7, T.perlahan - 0.5, t) : 0);
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('laju', 'LAJU: MUDAH IMBANG ✅', t, T.laju - 0.3, T.perlahan - 0.76, COL.GREEN);
        K.topTag('perlahan', 'TERLALU PERLAHAN: GOYANG! ❌', t, T.perlahan - 0.66, T.waah - 0.06, COL.RED);
        return tr;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'KITA SENTIASA IMBANG\nBASIKAL TANPA SEDAR!', 82],
        tip: [T.tip, 'PAKAI TOPI KELEDAR, YA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    R.set(1.2, { z: 0, spin: 1, pedal: 0.6, steer: 0.25, roll: -0.12, marker: 0, smile: 1 });
    K.lookCam(V(2.8, 1.4, 3.8), V(0, 0.75, 0.2), 46);
    return { world: tr, badge: 'EPISOD 111', title: 'KENAPA BASIKAL TAK', title2: 'JATUH BILA DIKAYUH?', style2: BIKE, size1: 90, size2: 86, y: 250 };
  },
});
