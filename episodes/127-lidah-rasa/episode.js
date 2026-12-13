// THE CURIOUS AFFAN — Episode 127: "Macam Mana Lidah Rasa Manis dan Masin?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen127, buildTongue127, buildBud, buildSignal, AFF_POS, SUGAR_AT, SALT_AT, SOUP_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen127();
const tg = buildTongue127();
const bud = buildBud();
const sig = buildSignal();
const TASTE = { top: '#ffffff', bot: '#ff5c9a' };
const HUES = { manis: 0xff5c9a, masin: 0x2f9bff, masam: 0xc8e020, pahit: 0x9a5cff };
// hand at the mouth (torso-local), finger up for a taste
const MOUTH_R = { armR: { reach: [-0.02, 1.4, 0.62], pole: [-0.6, -1, 0.1], point: 1, wx: -0.4 } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, keys, lerp, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = AFF_POS;
    const aff = kitchen.aff;
    const kit = affanKit(K, kitchen, A, 0.15);
    const headPt = (x, y, z) => aff.parts.head.localToWorld(V(x, y, z));
    // reach for a bowl with the right hand: torso-local target from a world point
    const bowlReach = (p) => {
      aff.root.updateMatrixWorld(true);
      return aff.toTorso(p.clone().add(V(0, 0.12, 0)));
    };
    const o = {
      num: 127, world: kitchen, style: TASTE, head: kit.head, close: (d = 3.0) => kit.close(d),
      set: (t, p = {}) => {
        const tipK = easeOut(inv(T.tip + 0.2, T.tip + 1.4, t));
        kitchen.set(t, { sugarLess: t > T.tip - 0.1 && t < T.apa ? tipK : 0 });
        const wag = t > T.tip && t < T.apa - 0.04 ? K.POSES.wagR(t) : {};
        kit.set(t, { ...p, ...wag });
      },
      wide: (t, a, b) => camMove(t, a, b, [1.2, 2.6, 5.6], [0.9, 1.75, -1.0], [1.05, 2.5, 5.0], [0.9, 1.75, -1.0], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA LIDAH RASA\nMANIS DAN MASIN?', 78], jom: T.jom,
      zoom: () => [headPt(0, -0.39, 1.0), headPt(0, -0.39, 0.6)],
    });
    // the taste in the hook: reach to a bowl, then back to the mouth
    const taste = (t) => {
      kit.set(t, { yaw: -0.6 });
      const rS = bowlReach(SUGAR_AT), rG = bowlReach(SALT_AT);
      const m = MOUTH_R.armR.reach;
      const g0 = T.gula - 0.1, g1 = T.manis - 0.15, s0 = T.garam - 0.15, s1 = T.masin - 0.1;
      let reach, pt, wxk = -0.6;
      if (t < g0 + 0.35) { const k = easeInOut(inv(g0 - 0.15, g0 + 0.35, t)); reach = rS.map((v, i) => lerp([-0.45, 0.4, 0.3][i], v, k)); pt = 1; wxk = lerp(-0.6, 0.4, k); }
      else if (t < g1) { const k = easeInOut(inv(g0 + 0.35, g1, t)); reach = rS.map((v, i) => lerp(v, m[i], k)); pt = 1; wxk = lerp(0.4, -0.6, k); }
      else if (t < s0) { reach = m; pt = 1; }
      else if (t < s0 + 0.3) { const k = easeInOut(inv(s0 - 0.1, s0 + 0.3, t)); reach = m.map((v, i) => lerp(v, rG[i], k)); pt = 1; wxk = lerp(-0.6, 0.4, k); }
      else { const k = easeInOut(inv(s0 + 0.3, s1, t)); reach = rG.map((v, i) => lerp(v, m[i], k)); pt = 1; wxk = lerp(0.4, -0.6, k); }
      const sweet = keys(t, [[T.manis - 0.1, 0], [T.manis + 0.2, 1], [T.garam - 0.2, 1], [T.garam, 0]]);
      const salty = keys(t, [[T.masin - 0.05, 0], [T.masin + 0.25, 1]]);
      kit.set(t, {
        yaw: -0.6, armR: { reach, pole: [-0.6, -1, 0.1], point: pt, wx: wxk },
        smile: 0.6 + 0.4 * sweet - 0.5 * salty, brow: 0.8 * sweet - 0.7 * salty, wow: 0.7 * salty, blink: Math.max(0.6 * sweet, K.blinkAt(t, 1)), talk: 0,
      });
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Gula rasa manis, garam rasa masin!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        kitchen.set(t, {});
        taste(t);
        const h = kit.head();
        camMove(t, T.hook[0], T.q[0], [h.x - 1.5, h.y + 0.55, h.z + 1.9], [h.x - 0.3, h.y - 0.4, h.z - 0.2], [h.x - 1.3, h.y + 0.5, h.z + 1.65], [h.x - 0.28, h.y - 0.4, h.z - 0.2], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('gula', 'GULA', scr(SUGAR_AT.clone().add(V(0, 0.2, 0))), t, T.gula, T.garam - 0.1, { bg: COL.PINK }, -40);
        K.pinTag('garam', 'GARAM', scr(SALT_AT.clone().add(V(0, 0.2, 0))), t, T.garam - 0.05, T.q[0] - 0.06, { bg: COL.BLUE }, -40);
        K.topTag('manis', 'MANIS 😋', t, T.manis, T.garam - 0.1, COL.PINK);
        K.topTag('masin', 'MASIN 😖', t, T.masin, T.q[0] - 0.06, COL.BLUE);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Lidah kita ada ribuan tunas rasa ..." — the tongue and its bumps
      [T.s1[0] - 0.04, T.tunas - 0.04, (t) => {
        tg.set(t, { pop: easeOut(inv(T.s1[0], T.ribuan + 0.3, t)), glowAll: easeOut(inv(T.ribuan - 0.1, T.ribuan + 0.3, t)), hotK: easeOut(inv(T.ribuan + 0.2, T.ribuan + 0.5, t)) });
        const hb = tg.hot();
        const k = easeInOut(inv(T.ribuan, T.tunas, t));
        const p0 = V(0, 4.2, 6.4), l0 = V(0, 0, 0.4);
        const p1 = hb.clone().add(V(0.1, 1.1, 1.4)), l1 = hb.clone();
        lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('lidah', 'LIDAH 👅', t, T.lidah + 0.1, T.ribuan - 0.06, COL.RED);
        K.topTag('ribuan', 'RIBUAN! ✨', t, T.ribuan, T.tunas - 0.06, COL.ORANGE);
        return tg;
      }],
      // "... tunas rasa yang sangat kecil." — inside one bump: the taste buds
      [T.tunas - 0.04, T.s2[0] - 0.04, (t) => {
        bud.set(t, { lit: 0.3 * easeOut(inv(T.tunas, T.tunas + 0.5, t)), hue: 0xffd23a });
        camMove(t, T.tunas, T.s2[0], [0.2, 1.7, 5.6], [0, 0.7, 0.9], [0.1, 1.5, 4.9], [0, 0.7, 0.9], 50);
        K.flash(1 - inv(T.tunas - 0.04, T.tunas + 0.25, t), '255,255,255');
        K.pinTag('tunas', 'TUNAS RASA', scr(bud.bud().add(V(0, -0.5, 0))), t, T.tunas + 0.05, T.s2[0] - 0.06, { bg: COL.GOLD }, 60);
        K.topTag('kecil', 'SANGAT KECIL! 🔍', t, T.kecil, T.s2[0] - 0.06, COL.PURPLE);
        return bud;
      }],
      // "Bila makanan bercampur air liur, ..."
      [T.s2[0] - 0.04, T.tunas2 - 0.04, (t) => {
        const wet = easeOut(inv(T.liur - 0.5, T.liur + 0.3, t));
        bud.set(t, { food: easeOut(inv(T.s2[0], T.makanan + 0.4, t)), wet, melt: easeInOut(inv(T.liur, T.tunas2 + 0.2, t)) * 0.7, flow: easeOut(inv(T.liur + 0.1, T.liur + 0.5, t)), lit: 0.2 });
        camMove(t, T.s2[0], T.tunas2, [0.3, 2.4, 7.4], [0, 1.6, 0.8], [0.2, 2.2, 6.6], [0, 1.5, 0.8], 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('makanan', 'MAKANAN 🍬🧂', t, T.makanan - 0.1, T.liur - 0.36, COL.PINK);
        K.topTag('liur', '+ AIR LIUR 💧', t, T.liur - 0.3, T.tunas2 - 0.06, COL.BLUE);
        return bud;
      }],
      // "... tunas rasa kenal manis, masin, masam dan pahit!"
      [T.tunas2 - 0.04, T.s3[0] - 0.04, (t) => {
        const hue = t < T.masin2 - 0.05 ? HUES.manis : t < T.masam - 0.05 ? HUES.masin : t < T.pahit - 0.05 ? HUES.masam : HUES.pahit;
        const blink = (a) => keys(t, [[a - 0.08, 0.35], [a + 0.12, 1], [a + 0.5, 0.8]]);
        const lit = t < T.manis2 - 0.08 ? 0.35 : blink(t < T.masin2 - 0.05 ? T.manis2 : t < T.masam - 0.05 ? T.masin2 : t < T.pahit - 0.05 ? T.masam : T.pahit);
        bud.set(t, { food: 1, wet: 1, melt: 0.7 + 0.3 * inv(T.tunas2, T.pahit, t), flow: 1 - inv(T.pahit, T.s3[0], t), lit, hue });
        camMove(t, T.tunas2, T.s3[0], [0.15, 1.8, 5.0], [0, 0.95, 0.9], [0.05, 1.65, 4.4], [0, 0.95, 0.9], 50);
        K.flash(1 - inv(T.tunas2 - 0.04, T.tunas2 + 0.22, t));
        K.pinTag('tunas2', 'TUNAS RASA', scr(bud.bud().add(V(0, -0.55, 0))), t, T.tunas2, T.s3[0] - 0.06, { bg: COL.GOLD }, 60);
        K.tagAt('t_manis', 'MANIS 🍬', 300, 330, t, T.manis2, T.s3[0] - 0.06, COL.PINK);
        K.tagAt('t_masin', 'MASIN 🧂', 780, 330, t, T.masin2, T.s3[0] - 0.06, COL.BLUE);
        K.tagAt('t_masam', 'MASAM 🍋', 300, 450, t, T.masam, T.s3[0] - 0.06, '#8ab020');
        K.tagAt('t_pahit', 'PAHIT ☕', 780, 450, t, T.pahit, T.s3[0] - 0.06, COL.PURPLE);
        return bud;
      }],
      // "Saraf hantar mesej ke otak, dan otak kata, manisnya!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        sig.set(t, {
          draw: easeInOut(inv(T.saraf - 0.1, T.mesej + 0.2, t)),
          send: easeOut(inv(T.mesej - 0.1, T.mesej + 0.3, t)),
          brainK: easeOut(inv(T.otak - 0.1, T.otak + 0.4, t)),
          happy: easeOut(inv(T.manisnya - 0.1, T.manisnya + 0.3, t)),
        });
        camMove(t, T.s3[0], T.tahu[0], [0.6, 2.4, 14.5], [0.6, 2.9, 0], [0.4, 3.0, 13.2], [0.5, 3.2, 0], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.pinTag('saraf', 'SARAF ⚡', scr(sig.curve.getPointAt(0.42).add(V(0.4, 0, 0))), t, T.saraf + 0.1, T.otak2 - 0.06, { bg: COL.GOLD }, 0);
        K.topTag('mesej', 'HANTAR MESEJ ✉️', t, T.mesej, T.otak2 - 0.06, COL.ORANGE);
        K.pinTag('otak', 'OTAK 🧠', scr(sig.brain().add(V(2.3, -0.9, 0))), t, T.otak, T.manisnya - 0.06, { bg: COL.PINK }, 0);
        K.bubble('manisnya', 'MANISNYA! 😋', t, T.manisnya, T.tahu[0] - 0.06, 1000, 120, TASTE);
        return sig;
      }],
      // "Tahu tak? Hidung pun bantu kita merasa, ..."
      [T.tahu[0] - 0.04, T.sebab - 0.04, (t) => {
        const nose = headPt(0, -0.18, 0.85);
        kitchen.set(t, { soupK: 1, smellK: easeOut(inv(T.tahu[0] + 0.3, T.hidung, t)), nose });
        const sniff = easeOut(inv(T.hidung - 0.2, T.hidung + 0.3, t));
        kit.set(t, { yaw: -0.25, headPitch: 0.1 * sniff, smile: 0.6 + 0.4 * sniff, blink: Math.max(0.8 * sniff, K.blinkAt(t, 1)), brow: 0.5 * sniff, talk: 0 });
        const h = kit.head();
        camMove(t, T.tahu[0], T.sebab, [h.x - 1.15, h.y + 0.1, h.z + 2.7], [h.x - 0.3, h.y - 0.3, h.z - 0.45], [h.x - 1.0, h.y + 0.08, h.z + 2.35], [h.x - 0.3, h.y - 0.28, h.z - 0.45], 48);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.hidung - 0.06, COL.ORANGE);
        K.topTag('hidung', 'HIDUNG BANTU MERASA 👃', t, T.hidung, T.sebab - 0.06, COL.TEAL);
        K.pinTag('bau', 'BAU 💨', scr(SOUP_AT.clone().add(V(0, 0.45, 0))), t, T.hidung + 0.3, T.sebab - 0.06, { bg: COL.ORANGE }, -10);
        return kitchen;
      }],
      // "... sebab itu makanan rasa tawar bila hidung tersumbat!"
      [T.sebab - 0.04, T.waah - 0.04, (t) => {
        const nose = headPt(0, -0.18, 0.85);
        const tk = easeOut(inv(T.sebab - 0.1, T.sebab + 0.35, t));
        const flat = easeOut(inv(T.tawar - 0.2, T.tawar + 0.2, t));
        kit.set(t, { yaw: -0.25, ...MOUTH_R, smile: 0.5 - 0.5 * flat, brow: -0.6 * flat, talk: 0 });
        const hand = aff.parts.arms.R.hand.getWorldPosition(V());
        kitchen.set(t, { soupK: 1, smellK: 1, nose, blocked: tk, tissueK: tk, tissueAt: hand.add(V(0, 0.07, 0.04)), redNose: tk, noseAt: headPt(0, -0.18, 0.8) });
        const h = kit.head();
        camMove(t, T.sebab, T.waah, [h.x - 0.8, h.y + 0.15, h.z + 3.0], [h.x - 0.2, h.y - 0.15, h.z - 0.4], [h.x - 0.7, h.y + 0.12, h.z + 2.7], [h.x - 0.2, h.y - 0.13, h.z - 0.4], 48);
        K.flash(1 - inv(T.sebab - 0.04, T.sebab + 0.22, t));
        K.bubble('tawar', 'RASA TAWAR... 😐', t, T.tawar, T.waah - 0.06, 480, 90, { top: '#ffffff', bot: '#8a9aaa' });
        K.topTag('sumbat', 'HIDUNG TERSUMBAT 🤧', t, T.tersumbat, T.waah - 0.06, COL.GREY);
        return kitchen;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'TUNAS RASA DI LIDAH\nHANTAR MESEJ KE OTAK!', 82],
        tip: [T.tip, 'KURANGKAN GULA DAN GARAM, YA!', {}, (t) => {
          const h = kit.head();
          lookCam(h.clone().add(V(-0.7, 0.0, 2.6)), h.clone().add(V(-0.35, -0.5, -0.2)), 46);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    kitchen.set(4.0, {});
    const aff = kitchen.aff;
    aff.root.position.copy(AFF_POS);
    aff.pose({ yaw: -0.6, ...MOUTH_R, smile: 1, brow: 0.8, blink: 0.6 });
    aff.root.updateMatrixWorld(true);
    const h = aff.parts.head.getWorldPosition(V());
    K.lookCam(h.clone().add(V(-0.7, 0.25, 2.9)), h.clone().add(V(-0.22, 0.02, -0.2)), 46);
    return {
      world: kitchen, badge: 'EPISOD 127', title: 'MACAM MANA LIDAH', title2: 'RASA MANIS DAN MASIN?', style2: TASTE, size1: 92, size2: 80, y: 250,
      after: (K2) => {
        K2.ov.tag('thM', 'MANIS 😋', { x: 220, y: 1180, r: -6 }, { bg: COL.PINK });
        K2.ov.tag('thS', 'MASIN 😖', { x: 870, y: 1180, r: 6 }, { bg: COL.BLUE });
      },
    };
  },
});
