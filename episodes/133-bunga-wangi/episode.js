// THE CURIOUS AFFAN — Episode 133: "Kenapa Bunga Berbau Wangi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark133, buildGarden133, buildRafflesia, A_PK, SNIFF } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const pk = buildPark133();
const gd = buildGarden133();
const rf = buildRafflesia();
const BLOOM = { top: '#fff0f8', bot: '#ff5ca8' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, lerp } = K;
    const A = A_PK;
    const kit = affanKit(K, pk, A, 0.2);
    // Affan bends to the big pink hibiscus and sniffs it, eyes closed
    const SNIFF_POSE = (t, k = 1) => ({
      yaw: lerp(0.2, -0.55, k), lean: 0.1 * k, headPitch: 0.06 * k, headRoll: -0.06 * k,
      blink: k > 0.6 ? 0.9 : K.blinkAt(t, 1), smile: 1, brow: 0.5,
      armR: { reach: [lerp(-0.45, -0.32, k), lerp(0.25, 0.85, k), lerp(0.15, 0.5, k)], pole: [-1, -0.6, -0.3] },
    });
    const nose = (yaw = -0.55) => kit.head().add(V(Math.sin(yaw) * 0.4, -0.06, Math.cos(yaw) * 0.4));
    const parkSet = (t, p = {}, { scentK = 0, beeK = 0 } = {}) => {
      kit.set(t, p);
      pk.scent.set(t, { from: pk.flowerTip(), to: nose(p.yaw), k: scentK, amp: 0.06, rate: 0.5 });
      const bp = SNIFF.clone().add(V(0.12 + 0.08 * Math.sin(t * 1.3), 0.26 + 0.05 * Math.sin(t * 2.1), 0.4 + 0.06 * Math.cos(t * 1.3)));
      pk.bee.root.visible = beeK > 0;
      pk.bee.root.position.copy(bp);
      pk.bee.root.lookAt(SNIFF);
      pk.bee.setWings(t * 55);
    };
    const o = {
      num: 133, world: pk, style: BLOOM, head: kit.head, close: kit.close,
      set: (t, p = {}) => parkSet(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.3, 1.9, A.z + 5.8], [A.x - 0.6, 1.3, A.z], [A.x - 0.1, 1.8, A.z + 4.9], [A.x - 0.5, 1.3, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA BUNGA\nBERBAU WANGI?', 96], jom: T.jom,
      zoom: () => [SNIFF.clone().add(V(0.4, 0.2, 1.2)), SNIFF.clone()],
    });
    const tipA = gd.A.tip(), tipB = gd.B.tip();
    const HOVER = V(1.05, 2.75, 0.9), FAR = V(0.75, 3.25, 1.9);
    const seat = (tip) => tip.clone().add(V(0.3, 0.17, 0.05));
    const level = (p, f) => { const c = f.centre(); return V(c.x, p.y, c.z); };
    const bez = (p0, p1, p2, u) => p0.clone().multiplyScalar((1 - u) ** 2).addScaledVector(p1, 2 * u * (1 - u)).addScaledVector(p2, u * u);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Bunga ni wangi sangat!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const k = easeInOut(inv(T.hook[0] - 0.04, T.hook[0] + 0.5, t));
        parkSet(t, SNIFF_POSE(t, k), { scentK: easeOut(inv(T.hook[0] + 0.2, T.hook[0] + 0.8, t)), beeK: 1 });
        const m = SNIFF.clone().lerp(kit.head(), 0.55);
        camMove(t, T.hook[0], T.q[0], [m.x + 0.65, m.y + 0.2, m.z + 2.6], [m.x, m.y - 0.1, m.z], [m.x + 0.55, m.y + 0.15, m.z + 2.2], [m.x, m.y - 0.05, m.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('wangi', 'WANGI SANGAT! 🌸', t, T.hook[0] + 0.3, T.q[0] - 0.06, COL.PINK);
        return pk;
      }],
      ...intro.slice(2).map(asShot),
      // "Bunga perlukan lebah dan rama-rama, untuk bawa debunga ke bunga lain."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        gd.set(t, { polA: 1 });
        const ka = easeInOut(inv(T.lebah - 0.5, T.lebah + 0.7, t));
        const bp = bez(V(3.4, 4.0, 1.4), V(2.2, 2.4, 1.4), HOVER, ka);
        gd.setBee(t, bp, ka < 0.95 ? HOVER.clone().add(V(-1, -0.2, 0)) : gd.A.centre());
        const kf = easeInOut(inv(T.rama - 0.6, T.rama + 0.8, t));
        const fp = bez(V(-3.0, 5.6, 0.5), V(-1.8, 4.4, 0.6), V(-0.8, 4.1, 0.5), kf).add(V(0.15 * Math.sin(t * 2.3), 0.12 * Math.sin(t * 3.1), 0));
        gd.fly.root.position.copy(fp);
        gd.fly.root.rotation.set(0.3, -0.5 + 0.2 * Math.sin(t), 0.2);
        gd.fly.set(t, { flap: 1 });
        const pul = 1 + 0.25 * Math.sin(Math.max(0, t - T.debunga) * 9) * (t > T.debunga - 0.1 && t < T.debunga + 1.2 ? 1 : 0);
        gd.A.pollen.balls.forEach((b) => b.scale.setScalar(pul));
        camMove(t, T.s1[0], T.s2[0], [0.15, 2.8, 8.6], [0.05, 2.55, -0.2], [0.1, 2.75, 8.0], [0.05, 2.55, -0.2], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('perlu', 'BUNGA PERLUKAN... 🌺', t, T.s1[0] + 0.1, T.lebah - 0.06, COL.PINK);
        K.pinTag('lebah', 'LEBAH 🐝', scr(gd.bee.root.position.clone().add(V(0, 0.45, 0))), t, T.lebah, T.debunga - 0.06, { bg: COL.GOLD }, -40);
        K.pinTag('rama', 'RAMA-RAMA 🦋', scr(fp.clone().add(V(0, 0.5, 0))), t, T.rama, T.debunga - 0.06, { bg: COL.ORANGE }, -40);
        K.pinTag('debunga', 'DEBUNGA ✨', scr(tipA.clone().add(V(0, -0.35, 0))), t, T.debunga, T.s2[0] - 0.06, { bg: COL.GOLD }, 60);
        const ka2 = easeOut(inv(T.lain - 0.1, T.lain + 0.5, t));
        if (t > T.lain - 0.1) K.arrow(scr(tipA.clone().add(V(0.2, 0.3, 0))), scr(tipB.clone().add(V(0.1, -0.35, 0))), ka2, COL.PINK);
        K.topTag('lain', 'KE BUNGA LAIN ➜ 🌸', t, T.lain - 0.06, T.s2[0] - 0.06, COL.PURPLE);
        return gd;
      }],
      // "Bau wangi macam jemputan: mari sini, ada nektar manis!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        gd.set(t, { nectarK: easeOut(inv(T.nektar - 0.2, T.nektar + 0.4, t)), flyOn: 0 });
        const bp = FAR.clone().add(V(0.05 * Math.sin(t * 2), 0.06 * Math.sin(t * 3), 0));
        const turn = easeInOut(inv(T.jemputan - 0.3, T.jemputan + 0.5, t));
        gd.setBee(t, bp, bp.clone().add(V(lerp(0.6, -1, turn), lerp(0.3, -0.35, turn), lerp(0.8, -0.8, turn))));
        const c = gd.A.centre().add(V(0.1, 0.15, 0.4));
        gd.scent.set(t, { from: c, to: bp.clone().add(V(-0.1, 0, 0)), k: easeOut(inv(T.bau - 0.1, T.bau + 0.6, t)), amp: 0.3, rate: 0.4 });
        camMove(t, T.s2[0], T.s3[0], [0.5, 2.7, 7.8], [0.1, 2.45, 0.3], [0.4, 2.65, 7.1], [0.1, 2.45, 0.3], 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('bau', 'BAU WANGI 🌸', t, T.bau, T.jemputan - 0.06, COL.PINK);
        K.topTag('jemput', 'MACAM JEMPUTAN 💌', t, T.jemputan, T.mari - 0.06, COL.PURPLE);
        K.bubble('mari', 'MARI SINI, ADA\nNEKTAR MANIS! 🍯', t, T.mari, T.s3[0] - 0.06, 420, 84, BLOOM);
        K.pinTag('nektar', 'NEKTAR 🍯', scr(gd.A.centre().add(V(-0.2, -0.55, 0.2))), t, T.nektar, T.s3[0] - 0.06, { bg: COL.ORANGE }, 40);
        return gd;
      }],
      // "Bila lebah hinggap, debunga melekat di badannya, dan dibawa ke bunga seterusnya!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const kl = easeInOut(inv(T.s3[0], T.hinggap + 0.2, t));
        const kgo = easeInOut(inv(T.dibawa - 0.1, T.seterusnya + 0.35, t));
        const sA = seat(tipA), sB = seat(tipB);
        let bp, look, land;
        if (kgo <= 0) {
          bp = bez(HOVER, V(0.4, 3.0, 1.2), sA, kl);
          look = kl > 0.7 ? bp.clone().add(V(-1, -0.12, -0.35)) : sA;
          land = inv(0.85, 1, kl);
        } else {
          bp = bez(sA, V(0.9, 3.9, 1.6), sB, kgo);
          bp.y += Math.sin(kgo * Math.PI) * 0.3;
          look = kgo > 0.8 ? bp.clone().add(V(-1, -0.12, -0.35)) : sB.clone().add(V(0, 0.2, 0));
          land = inv(0.85, 1, kgo);
        }
        const stuckK = easeOut(inv(T.debunga2 - 0.1, T.melekat + 0.6, t)) * (1 - 0.45 * easeOut(inv(T.seterusnya + 0.3, T.seterusnya + 0.9, t)));
        gd.set(t, { stuckK, polA: 1 - 0.5 * easeOut(inv(T.debunga2 - 0.1, T.melekat + 0.6, t)), landedK: easeOut(inv(T.seterusnya + 0.3, T.seterusnya + 0.9, t)), nectarK: 0.6, flyOn: 0 });
        gd.setBee(t, bp, look, { land });
        // camera: close on flower A, then follows the bee up to flower B
        const cA = sA.clone().add(V(0.9, 0.35, 4.0)), cB = sB.clone().add(V(0.8, 0.2, 4.0));
        const kc = easeInOut(inv(T.dibawa - 0.3, T.seterusnya + 0.6, t));
        const fol = Math.sin(Math.PI * kc) * 0.7;
        const cp = cA.clone().lerp(cB, kc), cl = sA.clone().add(V(0.05, -0.35, 0)).lerp(sB.clone().add(V(0, -0.3, 0)), kc);
        cl.lerp(bp.clone().add(V(0, -0.2, 0)), fol);
        cp.lerp(bp.clone().add(V(0.85, 0.15, 4.2)), fol);
        lookCam(cp.add(V(0, 0, -0.25 * inv(T.s3[0], T.dibawa, t) * (1 - kc))), cl, 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('hinggap', 'LEBAH HINGGAP 🐝', t, T.hinggap - 0.2, T.melekat - 0.06, COL.GOLD);
        K.topTag('melekat', 'DEBUNGA MELEKAT DI BADAN! ✨', t, T.melekat, T.dibawa - 0.06, COL.ORANGE);
        K.topTag('terus', 'KE BUNGA SETERUSNYA 🌸', t, T.seterusnya - 0.1, T.tahu[0] - 0.06, COL.PINK);
        if (t > T.seterusnya + 0.3) K.pinTag('debunga3', 'DEBUNGA ✨', scr(tipB.clone().add(V(0, -0.3, 0))), t, T.seterusnya + 0.4, T.tahu[0] - 0.06, { bg: COL.GOLD }, 70);
        return gd;
      }],
      // "Tahu tak? Bunga Rafflesia pula berbau busuk, untuk memanggil lalat!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        rf.set(t, { stinkK: easeOut(inv(T.busuk - 0.5, T.busuk + 0.3, t)), fliesK: easeOut(inv(T.memanggil - 0.6, T.lalat + 0.4, t)), land: easeInOut(inv(T.lalat, T.lalat + 0.6, t)) });
        camMove(t, T.tahu[0], T.waah, [0.2, 6.6, 7.6], [0, 0.6, -0.2], [0.1, 6.0, 6.8], [0, 0.6, -0.2], 48);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.rafflesia - 0.06, COL.ORANGE);
        K.topTag('raf', 'BUNGA RAFFLESIA 🌺', t, T.rafflesia, T.busuk - 0.06, COL.RED);
        K.topTag('busuk', 'BERBAU BUSUK! 🤢', t, T.busuk - 0.1, T.memanggil - 0.06, COL.GREEN);
        K.topTag('lalat', 'PANGGIL LALAT! 🪰', t, T.memanggil, T.waah - 0.06, COL.GREY);
        return rf;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'BUNGA WANGI UNTUK\nMEMANGGIL LEBAH!', 88],
        tip: [T.tip, 'JANGAN PETIK BUNGA DI TAMAN, YA! 🌸', {
          yaw: -0.4, smile: 1, brow: 0.4, headPitch: 0.1,
          armL: { reach: [0.18, 0.6, -0.32], pole: [1, -0.4, 0.5] },
          armR: { reach: [-0.18, 0.6, -0.32], pole: [-1, -0.4, 0.5] },
        }, (t) => camMove(t, T.tip, T.apa, [A.x - 0.1, 1.85, A.z + 4.6], [A.x - 0.35, 1.3, A.z], [A.x - 0.1, 1.8, A.z + 4.1], [A.x - 0.35, 1.3, A.z], 48)],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const t = 4.2;
    const kit = affanKit(K, pk, A_PK, 0.2);
    kit.set(t, { yaw: -0.55, lean: 0.1, headPitch: 0.06, headRoll: -0.06, blink: 0.9, smile: 1, brow: 0.5, armR: { reach: [-0.32, 0.85, 0.5], pole: [-1, -0.6, -0.3] } });
    const nose = kit.head().add(V(Math.sin(-0.55) * 0.4, -0.06, Math.cos(-0.55) * 0.4));
    pk.scent.set(t, { from: pk.flowerTip(), to: nose, k: 1, amp: 0.08, rate: 0.5 });
    pk.bee.root.visible = true;
    pk.bee.root.position.copy(SNIFF.clone().add(V(0.05, 0.42, 0.6)));
    pk.bee.root.lookAt(SNIFF);
    pk.bee.setWings(1.0);
    const m = SNIFF.clone().lerp(kit.head(), 0.55);
    K.lookCam(V(m.x + 0.6, m.y + 0.3, m.z + 3.0), V(m.x, m.y + 0.02, m.z), 50);
    return { world: pk, badge: 'EPISOD 133', title: 'KENAPA BUNGA', title2: 'BERBAU WANGI?', style2: BLOOM, size1: 100, size2: 104, y: 250 };
  },
});
