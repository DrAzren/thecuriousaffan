// THE CURIOUS AFFAN — Episode 134: "Macam Mana Lif Boleh Naik dan Turun?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildLobby, buildShaft, A_L, BTN, DOOR_X, WHEEL, WR, CAR_X, CW_X, carTopAt } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const lb = buildLobby();
const sh = buildShaft();
const LIFT = { top: '#ffffff', bot: '#2f9bff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys, lerp } = K;
    const A = A_L;
    const kit = affanKit(K, lb, A, 0.25);
    // Affan turns to the button plate and presses it with his right hand (k = 0..1 reach)
    const pressPose = (t, k, turn) => {
      const yaw = lerp(0.25, -0.9, turn);
      kit.set(t, { yaw });
      const tgt = BTN.clone().add(V(0.0, 0.08, 0.1)).lerp(BTN.clone().add(V(0.0, 0.08, 0.04)), k);
      const r = lb.aff.toTorso(tgt);
      const rest = [-0.42, 0.28, 0.12];
      const reach = rest.map((v, i) => lerp(v, r[i], easeInOut(Math.min(1, k * 1.25))));
      return { yaw, armR: { reach, pole: [-1, -0.6, -0.2], point: 1 } };
    };
    const lobbyCam = (t, a, b) => camMove(t, a, b, [A.x - 0.85, 1.6, A.z + 5.8], [A.x - 0.95, 1.15, A.z - 0.6], [A.x - 0.8, 1.55, A.z + 5.3], [A.x - 0.95, 1.15, A.z - 0.6], 48);
    const o = {
      num: 134, world: lb, style: LIFT, head: kit.head, close: kit.close,
      set: (t, p = {}) => { lb.set(t, { open: easeInOut(inv(T.hook[0] + 1.0, T.hook[0] + 1.9, t)) }); kit.set(t, p); },
      wide: (t, a, b) => camMove(t, a, b, [A.x - 0.8, 1.9, A.z + 6.2], [A.x - 0.9, 1.4, A.z], [A.x - 0.6, 1.8, A.z + 5.3], [A.x - 0.8, 1.4, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA LIF BOLEH\nNAIK DAN TURUN?', 84], jom: T.jom,
      zoom: () => [V(DOOR_X, 1.3, 1.6), V(DOOR_X, 1.25, -1.0)],
    });
    const c1 = carTopAt(1), c2 = carTopAt(2.2);
    // the cable path: car hitch -> up -> over the wheel -> down -> counterweight
    const pathAt = (u, carTop) => {
      const cwTop = WHEEL.y * 2 - 13.08 - carTop + 0.18;
      const l1 = WHEEL.y - carTop, l2 = Math.PI * WR, l3 = WHEEL.y - cwTop, L = l1 + l2 + l3;
      const d = u * L;
      if (d < l1) return V(CAR_X, carTop + d, 0.1);
      if (d < l1 + l2) { const a = Math.PI - (d - l1) / WR; return V(WHEEL.x + Math.cos(a) * WR, WHEEL.y + Math.sin(a) * WR, 0.1); }
      return V(CW_X, WHEEL.y - (d - l1 - l2), 0.1);
    };
    const dot = (p, k, col = '#ffd23a') => {
      if (k <= 0) return;
      const s = scr(p);
      const g = K.ov.g;
      g.save();
      g.globalAlpha = k;
      g.fillStyle = col;
      g.strokeStyle = '#ffffff';
      g.lineWidth = 6;
      g.shadowColor = col;
      g.shadowBlur = 30;
      g.beginPath();
      g.arc(s.x, s.y, 22, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.restore();
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Tekan butang, lif bawa kita naik!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const turn = easeInOut(inv(T.hook[0] - 0.04, T.hook[0] + 0.35, t));
        const k = keys(t, [[T.hook[0], 0], [T.hook[0] + 0.45, 1], [T.hook[0] + 0.75, 1], [T.hook[0] + 1.15, 0]]);
        const back = easeInOut(inv(T.hook[0] + 1.3, T.hook[0] + 1.8, t));
        const p = pressPose(t, k, turn * (1 - 0.55 * back));
        const press = t > T.hook[0] + 0.42 ? 1 : 0;
        const open = easeInOut(inv(T.hook[0] + 1.0, T.hook[0] + 1.9, t));
        lb.set(t, { press, open, floorN: 1, dir: press });
        kit.set(t, { ...p, wow: back * 0.6, brow: 0.8, smile: 0.8, talk: 0 });
        lobbyCam(t, T.hook[0], T.q[0]);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('tekan', 'TEKAN BUTANG 👆', t, T.hook[0] + 0.1, T.hook[0] + 1.0 - 0.06, COL.ORANGE);
        K.topTag('naik', 'LIF BAWA KITA NAIK! ⬆️', t, T.hook[0] + 1.0, T.q[0] - 0.06, COL.BLUE);
        return lb;
      }],
      ...intro.slice(2).map(asShot),
      // "Lif tergantung pada kabel besi yang sangat kuat."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        sh.set(t, { carTop: c1, cableGlow: easeOut(inv(T.kabel - 0.1, T.kabel + 0.4, t)) * (0.7 + 0.3 * Math.sin(t * 6)) });
        const c = sh.carAt();
        camMove(t, T.s1[0], T.s2[0], [c.x + 1.9, c.y + 1.2, 10.8], [c.x + 0.4, c.y + 0.5, 0], [c.x + 1.7, c.y + 1.6, 10.0], [c.x + 0.4, c.y + 0.9, 0], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.pinTag('lif', 'LIF 🛗', scr(c.clone().add(V(1.5, 0.6, 0.8))), t, T.s1[0] + 0.1, T.s2[0] - 0.06, { bg: COL.BLUE }, 0);
        K.topTag('gantung', 'TERGANTUNG...', t, T.tergantung, T.kabel - 0.06, COL.PURPLE);
        K.pinTag('kabel', 'KABEL BESI', scr(V(CAR_X + 0.9, c.y + 2.5, 0.1)), t, T.kabel, T.s2[0] - 0.06, { bg: COL.GOLD }, 0);
        K.topTag('kuat', 'SANGAT KUAT! 💪', t, T.kuat - 0.1, T.s2[0] - 0.06, COL.RED);
        return sh;
      }],
      // "Kabel melalui roda besar di atas, dan hujung satu lagi diikat pada pemberat."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        sh.set(t, { carTop: c1, cableGlow: 0.3, cwK: easeOut(inv(T.pemberat - 0.2, T.pemberat + 0.3, t)) });
        const c = sh.carAt(), w = sh.cwAt();
        // up to the wheel, then down the other side to the counterweight
        const up = easeInOut(inv(T.s2[0], T.roda + 0.2, t));
        const dn = easeInOut(inv(T.hujung - 0.3, T.diikat + 0.3, t));
        const look = V(CAR_X + 0.3, c.y + 2.0, 0).lerp(V(WHEEL.x, WHEEL.y - 0.6, 0), up).lerp(V(CW_X - 0.2, w.y + 0.6, 0), dn);
        lookCam(look.clone().add(V(1.6, 0.6 - 0.8 * up + 0.8 * dn, 7.0)), look, 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        const u = easeInOut(inv(T.s2[0] + 0.1, T.pemberat, t));
        dot(pathAt(u, c1), inv(T.s2[0] + 0.1, T.s2[0] + 0.3, t) * (1 - inv(T.pemberat + 0.1, T.pemberat + 0.4, t)));
        K.pinTag('roda', 'RODA BESAR', scr(WHEEL.clone().add(V(0, WR + 0.6, 0))), t, T.roda, T.hujung - 0.4, { bg: COL.RED }, 0);
        K.topTag('atas', 'DI ATAS ⬆️', t, T.atas - 0.1, T.hujung - 0.4, COL.BLUE);
        K.topTag('hujung', 'HUJUNG SATU LAGI... ⬇️', t, T.hujung, T.pemberat - 0.06, COL.PURPLE);
        K.pinTag('pemberat', 'PEMBERAT 🏋️', scr(w.clone().add(V(0, 1.5, 0.3))), t, T.pemberat, T.s3[0] - 0.06, { bg: COL.PURPLE }, 0);
        return sh;
      }],
      // "Motor memusingkan roda. Pemberat turun, lif naik!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const m = easeInOut(inv(T.memusingkan, T.lif3 + 0.6, t));
        const ct = lerp(c1, c2, m);
        sh.set(t, { carTop: ct, wheelA: -(ct - c1) / WR, motorK: easeOut(inv(T.s3[0], T.s3[0] + 0.4, t)) * (0.7 + 0.3 * Math.sin(t * 8)), cwK: 0.5, riderPose: { wow: easeOut(inv(T.lif3 - 0.2, T.lif3 + 0.2, t)) } });
        camMove(t, T.s3[0], T.tahu[0], [0.9, 9.6, 24.0], [-0.25, 9.3, 0], [0.8, 9.5, 22.8], [-0.25, 9.3, 0], 48);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.pinTag('motor', 'MOTOR ⚙️', scr(WHEEL.clone().add(V(2.4, -0.6, 0))), t, T.s3[0] + 0.1, T.pemberat3 - 0.06, { bg: COL.GREEN }, 0);
        K.topTag('pusing', 'MOTOR MEMUSINGKAN RODA 🔄', t, T.memusingkan - 0.1, T.tahu[0] - 0.06, COL.GREEN);
        const w = sh.cwAt(), c = sh.carAt();
        const ka = easeOut(inv(T.pemberat3 - 0.1, T.pemberat3 + 0.4, t));
        if (t > T.pemberat3 - 0.1) K.arrow(scr(w.clone().add(V(1.0, 0.8, 0))), scr(w.clone().add(V(1.0, -1.6, 0))), ka, COL.PURPLE);
        const kb = easeOut(inv(T.lif3 - 0.1, T.lif3 + 0.4, t));
        if (t > T.lif3 - 0.1) K.arrow(scr(c.clone().add(V(-1.6, -1.2, 0))), scr(c.clone().add(V(-1.6, 1.4, 0))), kb, COL.GREEN);
        K.pinTag('turun', 'PEMBERAT TURUN ⬇️', scr(w.clone().add(V(0.6, 1.6, 0))), t, T.pemberat3, T.tahu[0] - 0.06, { bg: COL.PURPLE }, 0);
        K.pinTag('naik3', 'LIF NAIK! ⬆️', scr(c.clone().add(V(-0.4, 2.2, 0))), t, T.lif3, T.tahu[0] - 0.06, { bg: COL.GREEN }, 0);
        return sh;
      }],
      // "Tahu tak? Lif ada brek keselamatan yang mencengkam rel, kalau ada masalah!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const cl = easeOut(inv(T.mencengkam - 0.05, T.mencengkam + 0.25, t));
        sh.set(t, { hideLeft: true, carTop: c2, wheelA: -(c2 - c1) / WR, clamp: cl, sparkK: inv(T.mencengkam - 0.05, T.mencengkam + 0.1, t) * (1 - inv(T.mencengkam + 0.5, T.mencengkam + 1.0, t)) });
        const b = sh.brakeAt();
        camMove(t, T.tahu[0], T.waah, [b.x - 1.3, b.y + 1.0, b.z + 1.9], [b.x + 0.1, b.y + 0.1, b.z], [b.x - 1.05, b.y + 0.85, b.z + 1.5], [b.x + 0.08, b.y + 0.05, b.z], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.brek - 0.06, COL.ORANGE);
        K.topTag('brek', 'BREK KESELAMATAN 🛑', t, T.brek, T.waah - 0.06, COL.RED);
        K.pinTag('rel', 'REL', scr(sh.railAt(b.y + 0.45).add(V(0, 0, 0.1))), t, T.rel - 0.1, T.waah - 0.06, { bg: COL.GREY }, 0);
        K.bubble('cengkam', 'MENCENGKAM REL!', t, T.mencengkam, T.kalau - 0.06, 1240, 96, LIFT);
        K.bubble('masalah', 'KALAU ADA\nMASALAH! ⚠️', t, T.kalau, T.waah - 0.06, 1240, 90, LIFT);
        return sh;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'LIF NAIK DENGAN KABEL,\nRODA DAN PEMBERAT!', 80],
        tip: [T.tip, 'JANGAN MAIN BUTANG LIF, YA! 🛗', {}, (t) => {
          const turn = easeInOut(inv(T.tip, T.tip + 0.3, t)) * (1 - easeInOut(inv(T.tip + 1.2, T.tip + 1.6, t)));
          const k = keys(t, [[T.tip + 0.1, 0], [T.tip + 0.5, 1], [T.tip + 0.75, 1], [T.tip + 1.1, 0]]);
          const p = pressPose(t, k, turn);
          lb.set(t, { press: t > T.tip + 0.45 ? 1 : 0, open: 1, floorN: 1 });
          kit.set(t, { ...p, smile: 1, brow: 0.3 });
          lobbyCam(t, T.tip, T.apa);
        }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const ct = carTopAt(2.5);
    sh.set(2.0, { carTop: ct, cableGlow: 0.3, wheelA: -0.8, riderPose: { wow: 0.7, brow: 0.9 } });
    const c = sh.carAt();
    K.lookCam(V(c.x + 2.2, c.y + 1.6, 12.0), V(c.x + 1.0, c.y + 1.0, 0), 50);
    return { world: sh, badge: 'EPISOD 134', title: 'MACAM MANA LIF', title2: 'NAIK DAN TURUN?', style2: LIFT, size1: 96, size2: 100, y: 250 };
  },
});
