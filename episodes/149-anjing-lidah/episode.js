// THE CURIOUS AFFAN — Episode 149: "Kenapa Anjing Menjelir Lidah?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark149, buildDogStudio, buildPaw, A_PK, DOG_AT, BOWL_AT, PAW_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark149();
const ds = buildDogStudio();
const pw = buildPaw();
const HOT = { top: '#fff4e0', bot: '#ff8a3d' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, ICONS } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    // the dog drinks from its bowl during the tip
    const dirB = BOWL_AT.clone().sub(DOG_AT).setY(0).normalize();
    const yawB = Math.atan2(dirB.x, dirB.z);
    const DRINK_AT = BOWL_AT.clone().addScaledVector(dirB, -0.95);
    const o = {
      num: 149, world: pk, style: HOT, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, p);
        const tip = t >= T.tip - 0.04 && t < T.apa - 0.04;
        pk.set(t, { sweat: t < T.jom[1] ? 1 : 0, dog: tip ? { pant: 0.6, rate: 4, headDown: 0.45, lean: 0.2 } : { pant: 1 }, dogAt: tip ? DRINK_AT : null, dogYaw: tip ? yawB : 0.55 });
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.5, 1.9, A.z + 6.6], [A.x - 0.65, 1.1, A.z], [A.x - 0.45, 1.8, A.z + 5.7], [A.x - 0.6, 1.1, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA ANJING\nMENJELIR LIDAH?', 88], jom: T.jom,
      zoom: () => { const h = pk.dogHead(); return [h.clone().add(V(0.1, 0.0, 0.9)), h.clone().add(V(0, -0.2, 0))]; },
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Anjing ni menjelir lidah dan termengah-mengah!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        o.set(t, { smile: 0.9, brow: 0.4, yaw: -0.25, headYaw: -0.25, lookX: -0.5 });
        const h = pk.dogHead();
        camMove(t, T.hook[0], T.q[0], [h.x + 0.2, h.y + 0.25, h.z + 3.0], [h.x + 0.45, h.y - 0.2, h.z], [h.x + 0.15, h.y + 0.2, h.z + 2.5], [h.x + 0.4, h.y - 0.2, h.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('lidah', 'MENJELIR LIDAH 👅', scr(pk.dog.tongueTip()), t, T.hook[0] + 0.2, T.termengah - 0.06, { bg: COL.PINK, pointer: 'up' }, 120);
        K.topTag('mengah', 'TERMENGAH-MENGAH! 🥵', t, T.termengah - 0.06, T.q[0] - 0.06, COL.ORANGE);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Kita berpeluh untuk sejukkan badan,"
      [T.s1[0] - 0.04, T.tapi - 0.04, (t) => {
        kit.set(t, { smile: 0.9, brow: 0.3 });
        pk.set(t, { sweat: 1, wispK: easeOut(inv(T.sejukkan - 0.2, T.sejukkan + 0.4, t)), dog: { pant: 1 } });
        const h = kit.head();
        camMove(t, T.s1[0], T.tapi, [h.x + 0.4, h.y + 0.2, h.z + 3.0], [h.x, h.y + 0.1, h.z], [h.x + 0.3, h.y + 0.2, h.z + 2.6], [h.x, h.y + 0.15, h.z], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('kita', 'KITA BERPELUH 💦', t, T.berpeluh1 - 0.1, T.sejukkan - 0.06, COL.BLUE);
        K.topTag('sejuk', 'SEJUKKAN BADAN 😌', t, T.sejukkan, T.tapi - 0.06, COL.TEAL);
        return pk;
      }],
      // "tapi anjing tak boleh berpeluh macam kita."
      [T.tapi - 0.04, T.s2[0] - 0.04, (t) => {
        kit.set(t, { smile: 0.8, brow: 0.2, yaw: -0.25, headYaw: -0.25, lookX: -0.5 });
        pk.set(t, { sweat: 0.6, dog: { pant: 1 }, dropK: easeOut(inv(T.tapi + 0.4, T.tapi + 0.9, t)) });
        const h = pk.dogHead();
        camMove(t, T.tapi, T.s2[0], [h.x + 0.35, h.y + 0.5, h.z + 3.8], [h.x + 0.3, h.y + 0.05, h.z], [h.x + 0.3, h.y + 0.45, h.z + 3.5], [h.x + 0.3, h.y + 0.1, h.z], 46);
        K.flash(1 - inv(T.tapi - 0.04, T.tapi + 0.2, t));
        const dp = scr(pk.bigDrop.position.clone().add(V(0, 0.05, 0)));
        K.icon('cross', ICONS.cross(), dp.x, dp.y, t, T.takboleh, T.s2[0] - 0.06, 0.75, 8);
        K.topTag('tak', 'ANJING TAK BOLEH BERPELUH MACAM KITA', t, T.takboleh - 0.1, T.s2[0] - 0.06, COL.RED);
        return pk;
      }],
      // "Jadi anjing termengah-mengah. Air di lidah dan mulutnya menyejat, dan bawa pergi haba!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const wetK = easeOut(inv(T.air - 0.1, T.air + 0.4, t)) * (1 - 0.8 * easeInOut(inv(T.menyejat, T.bawa + 0.4, t)));
        const vapK = easeOut(inv(T.menyejat - 0.1, T.menyejat + 0.4, t));
        const heatK = easeOut(inv(T.bawa - 0.1, T.bawa + 0.4, t));
        ds.set(t, { dog: { pant: 1, rate: 9, wetK }, vapK, heatK, cool: easeInOut(inv(T.haba, T.s3[0], t)) });
        const h = ds.head();
        camMove(t, T.s2[0], T.s3[0], [h.x + 0.3, h.y - 0.1, h.z + 5.0], [h.x, h.y - 0.45, h.z], [h.x + 0.25, h.y - 0.1, h.z + 4.5], [h.x, h.y - 0.4, h.z], 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('mengah2', 'TERMENGAH-MENGAH 🥵', t, T.s2[0] + 0.1, T.air - 0.06, COL.ORANGE);
        K.pinTag('air', 'AIR DI LIDAH 💧', scr(ds.tip()), t, T.air, T.menyejat - 0.06, { bg: COL.BLUE, pointer: 'up' }, 120);
        K.topTag('sejat', 'AIR MENYEJAT ☁️', t, T.menyejat, T.bawa - 0.06, COL.TEAL);
        K.topTag('haba', 'HABA KELUAR! 🔥', t, T.bawa, T.s3[0] - 0.06, COL.RED);
        return ds;
      }],
      // "Anjing juga berpeluh sedikit,"
      [T.s3[0] - 0.04, T.tapi2 - 0.04, (t) => {
        pw.set(t, { x: -40, sweatK: easeOut(inv(T.sedikit - 0.4, T.sedikit + 0.5, t)) });
        const P = PAW_AT;
        camMove(t, T.s3[0], T.tapi2, [P.x + 0.35, P.y + 0.1, P.z + 4.4], [P.x, P.y - 0.15, P.z], [P.x + 0.25, P.y + 0.05, P.z + 3.8], [P.x, P.y - 0.1, P.z], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('sedikit', 'BERPELUH SEDIKIT 💧', t, T.berpeluh3 - 0.1, T.tapi2 - 0.06, COL.BLUE);
        return pw;
      }],
      // "tapi hanya di tapak kakinya!"
      [T.tapi2 - 0.04, T.tahu[0] - 0.04, (t) => {
        const x = -2.6 + 1.6 * (t - T.tapi2);
        pw.set(t, { x, walk: 1, printT: 0, pawK: 0 });
        lookCam(V(x + 0.2, 2.7, 5.8), V(x, 0.4, 0), 46);
        K.flash(1 - inv(T.tapi2 - 0.04, T.tapi2 + 0.2, t));
        K.topTag('tapak', 'HANYA DI TAPAK KAKI! 🐾', t, T.hanya - 0.1, T.tahu[0] - 0.06, COL.GREEN);
        K.pinTag('kesan', 'TAPAK KAKI BASAH', scr(V(x - 1.6, 0, 0.3)), t, T.tapak + 0.2, T.tahu[0] - 0.06, { bg: COL.BROWN }, 80);
        return pw;
      }],
      // "Tahu tak? Hidung anjing boleh bau beribu kali lebih baik daripada kita!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const x = -0.5 + 0.4 * easeInOut(inv(T.tahu[0], T.waah, t));
        pw.set(t, { x, walk: 0.5, sniff: 1, pawK: 0, boneK: 1, scentK: easeOut(inv(T.hidung - 0.4, T.hidung + 0.4, t)) });
        const n = pw.dog.noseAt();
        lookCam(n.clone().add(V(0.5, 0.8, 6.0)), n.clone().add(V(0.4, -0.5, 0)), 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.hidung - 0.06, COL.ORANGE);
        K.pinTag('hidung', 'HIDUNG 👃', scr(n), t, T.hidung, T.beribu - 0.06, { bg: COL.PURPLE }, -130);
        K.bubble('beribu', 'BERIBU KALI\nLEBIH BAIK!', t, T.beribu, T.waah - 0.06, 430, 100, { top: '#f3e6ff', bot: '#9a5cff' });
        return pw;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'ANJING MENJELIR LIDAH\nUNTUK SEJUKKAN BADAN!', 76],
        tip: [T.tip, 'BERI HAIWAN PELIHARAAN AIR MINUM YANG CUKUP!', { armR: { reach: [-0.95, 1.0, 0.55], pole: [-1, -0.5, -0.3], point: 1 }, yaw: -0.1 },
          (t) => camMove(t, T.tip, T.apa, [A.x - 0.2, 2.0, A.z + 5.6], [A.x - 0.75, 1.0, A.z + 0.8], [A.x - 0.3, 1.9, A.z + 5.0], [A.x - 0.75, 1.0, A.z + 0.8], 50)],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const t = 21.2;
    ds.set(t, { dog: { pant: 1, rate: 9, wetK: 0.5 }, vapK: 1, heatK: 1, cool: 0.2 });
    const h = ds.head();
    K.lookCam(V(h.x + 0.3, h.y - 0.2, h.z + 5.2), V(h.x, h.y - 0.05, h.z), 46);
    return { world: ds, badge: 'EPISOD 149', title: 'KENAPA ANJING', title2: 'MENJELIR LIDAH?', style2: HOT, size1: 96, size2: 100, y: 250, logoY: 1620 };
  },
});
