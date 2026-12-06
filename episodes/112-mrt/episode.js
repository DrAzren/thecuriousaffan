// THE CURIOUS AFFAN — Episode 112: "Macam Mana MRT Boleh Bergerak?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildStation, A_ST } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const st = buildStation();
const MRT = { top: '#ffffff', bot: '#2a5ae8' };
const WR = 0.38;

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_ST;
    const kit = affanKit(K, st, A, 0.0);
    // the train at distance x: wheels and rotor follow
    const run = (t, x, extra = {}) => st.set(t, { x, spin: x / WR, rotor: (x / WR) * 3, ...extra });
    const o = {
      num: 112, world: st, style: MRT, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        run(t, 0);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.8, 2.4, A.z + 6.2], [A.x - 0.4, 1.9, A.z - 1.5], [A.x + 0.6, 2.3, A.z + 5.2], [A.x - 0.4, 1.9, A.z - 1.5], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA MRT\nBOLEH BERGERAK?', 96], jom: T.jom,
      zoom: () => [V(5.6, 2.4, 5.4), V(3.6, 2.0, 0)],
    });
    // arrival: from x0 to 0 between a and b, slowing down
    const arrive = (t, a, b, x0) => x0 * (1 - easeOut(inv(a, b, t)));
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "MRT ni laju, tapi tak guna petrol!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        run(t, arrive(t, T.hook[0] - 0.3, T.hook[1] + 0.2, -36));
        kit.set(t, { yaw: 0.9, wow: 0.7, brow: 0.9, smile: 0.8, talk: 0 });
        camMove(t, T.hook[0], T.q[0], [A.x + 3.2, 1.9, A.z + 3.6], [A.x - 2.0, 1.8, 0], [A.x + 2.6, 1.8, A.z + 3.0], [A.x - 0.5, 1.8, 0], 50);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('laju', 'MRT LAJU! 🚄', t, T.hook[0] + 0.2, T.hook[0] + 1.4, COL.BLUE);
        K.topTag('petrol', 'TAK GUNA PETROL?! ⛽❌', t, T.hook[0] + 1.4, T.q[0] - 0.06, COL.RED);
        return st;
      }],
      ...intro.slice(2).map(asShot),
      // "MRT guna tenaga elektrik, yang dihantar melalui landasan khas."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const x = (t - T.s1[0]) * 0.8 - 3;
        run(t, x, { power: easeOut(inv(T.elektrik - 0.3, T.elektrik + 0.4, t)), flow: easeOut(inv(T.landasan - 0.4, T.landasan + 0.3, t)) });
        const s = st.shoeAt();
        lookCam(V(s.x + 1.6, 1.1, -4.6), V(s.x - 0.6, 0.45, -0.6), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('elek', 'TENAGA ELEKTRIK ⚡', t, T.elektrik - 0.2, T.s2[0] - 0.06, COL.GOLD);
        K.pinTag('landasan', 'LANDASAN KHAS', scr(V(s.x - 1.4, 0.35, -1.3)), t, T.landasan, T.s2[0] - 0.06, { bg: COL.ORANGE }, 20);
        return st;
      }],
      // "Elektrik pusingkan motor di bawah gerabak, dan motor pusingkan roda besi atas landasan!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const x = (t - T.s2[0]) * 0.5;
        run(t, x, { power: 1, flow: 1, motorGlow: easeOut(inv(T.motor - 0.3, T.motor + 0.3, t)) });
        const m = st.motorAt();
        lookCam(V(m.x + 0.9, 1.25, -2.9), V(m.x, 0.45, 0), 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('motor', 'MOTOR ELEKTRIK', scr(m.clone().add(V(0, 0.35, -0.4))), t, T.motor, T.s3[0] - 0.06, { bg: COL.GOLD }, -20);
        K.topTag('gerabak', 'DI BAWAH GERABAK', t, T.gerabak, T.roda - 0.06, COL.BLUE);
        K.pinTag('roda', 'RODA BESI', scr(m.clone().add(V(0.75, -0.25, -0.8))), t, T.roda, T.s3[0] - 0.06, { bg: COL.GREY }, 20);
        return st;
      }],
      // "Komputer kawal kelajuan MRT, dan buka pintu tepat di stesen!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const x = arrive(t, T.s3[0] - 0.4, T.pintu - 0.2, -30);
        run(t, x, { doorK: easeInOut(inv(T.pintu, T.stesen + 0.2, t)) });
        kit.set(t, { yaw: 0.5, smile: 1, talk: 0 });
        lookCam(V(7.2, 2.8, 10.0), V(0.8, 1.8, 0), 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        const kmh = Math.round(Math.max(0, -x) * 2.6);
        K.topTag('komp', 'KOMPUTER KAWAL KELAJUAN 💻', t, T.komputer, T.pintu - 0.06, COL.PURPLE);
        K.pinTag('kmh', `${kmh} km/j`, scr(V(x + 3.5, 4.2, 1.2)), t, T.komputer + 0.3, T.pintu - 0.06, { bg: COL.TEAL }, 0);
        K.bubble('pintu', 'PINTU BUKA\nTEPAT DI STESEN!', t, T.pintu, T.tahu[0] - 0.06, 1250, 110, MRT);
        return st;
      }],
      // "Tahu tak? Bila MRT brek, motornya boleh jana semula elektrik untuk digunakan lagi!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const u = inv(T.tahu[0], T.waah, t);
        const x = 2.2 * u * (2 - u) * 3 - 6;
        const braking = t > T.brek - 0.2;
        run(t, x, { power: 1, flow: braking ? 0 : 1, regen: easeOut(inv(T.jana - 0.4, T.jana + 0.3, t)), motorGlow: 1 });
        const m = st.motorAt();
        lookCam(V(m.x + 0.9, 1.25, -2.9), V(m.x, 0.45, 0), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.topTag('brek', 'MRT BREK 🛑', t, T.brek - 0.2, T.jana - 0.06, COL.RED);
        K.topTag('jana', 'MOTOR JANA ELEKTRIK SEMULA ♻️', t, T.jana, T.waah - 0.06, COL.GREEN);
        return st;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'MRT BERGERAK DENGAN\nMOTOR ELEKTRIK!', 86],
        tip: [T.tip, 'BERDIRI DI BELAKANG GARISAN KUNING!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    st.set(0, { x: -1.5, power: 1 });
    st.aff.root.position.copy(A_ST).add(V(2.6, 0, 0.2));
    st.aff.pose({ yaw: 0.4, smile: 1, blink: 0, talk: 0 });
    K.lookCam(V(7.0, 2.4, 9.0), V(1.6, 1.9, 0.5), 46);
    return { world: st, badge: 'EPISOD 112', title: 'MACAM MANA MRT', title2: 'BOLEH BERGERAK?', style2: MRT, size1: 100, size2: 100, y: 250 };
  },
});
