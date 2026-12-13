// THE CURIOUS AFFAN — Episode 126: "Kenapa Minuman Bergas Berbuih?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen126, buildFactory126, buildGlass126, AFF_POS, CAN_AT } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kitchen = buildKitchen126();
const fac = buildFactory126();
const gl = buildGlass126();
const FIZZ = { top: '#ffffff', bot: '#ff8a1e' };
// Affan holds the can in front of him; the left hand comes up to the tab
const HOLD = {
  armR: { reach: [-0.25, 0.95, 0.62], pole: [-1, -0.5, -0.3] },
  armL: { reach: [0.05, 1.2, 0.6], pole: [1, -0.5, -0.3] },
};
const HOLD_GLASS = { armR: { reach: [-0.3, 1.0, 0.62], pole: [-1, -0.5, -0.3] } };

// little shake lines either side of a screen point
function shakeLines(K, p, k, t, spread = 120, h = 90) {
  if (k <= 0.01) return;
  const g = K.ov.g;
  g.save();
  g.globalAlpha = k;
  g.lineCap = 'round';
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = p.x + s * (spread + i * 30 + 8 * Math.sin(t * 40 + i));
      const y = p.y - h / 2 + i * 8;
      for (const [col, lw] of [['#ffffff', 14], ['#ff8a1e', 7]]) {
        g.strokeStyle = col;
        g.lineWidth = lw;
        g.beginPath();
        g.moveTo(x, y + i * 5);
        g.quadraticCurveTo(x + s * 20, y + h / 2, x, y + h - i * 5);
        g.stroke();
      }
    }
  }
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = AFF_POS;
    const kit = affanKit(K, kitchen, A, 0.15);
    const c = CAN_AT;
    const o = {
      num: 126, world: kitchen, style: FIZZ, head: kit.head, close: (d = 3.0) => kit.close(d),
      set: (t, p = {}) => {
        const tip = t >= T.tip - 0.04 && t < T.apa - 0.04;
        kit.set(t, tip ? { ...p, ...HOLD_GLASS } : p);
        if (tip) kitchen.set(t, { held: 'glass', open: 1, tip: 1 });
        else if (t < T.hook[0]) kitchen.set(t, { open: 0 });
        else kitchen.set(t, { open: 1, foam: 0.35 });
      },
      wide: (t, a, b) => camMove(t, a, b, [1.2, 2.6, 5.6], [1.1, 1.75, -1.0], [1.05, 2.5, 5.0], [1.1, 1.75, -1.0], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA MINUMAN\nBERGAS BERBUIH?', 92], jom: T.jom,
      zoom: () => [c.clone().add(V(0.05, 0.45, 0.9)), c.clone().add(V(0, 0.2, 0))],
    });
    const outro = outroShots(K, o, {
      waah: [T.waah, T.sum, 'BUIH ITU GAS\nYANG TERLEPAS!', 96],
      tip: [T.tip, 'MINUM SIKIT SAJA, YA!', { smile: 1, brow: 0.4 }, (t) => {
        const h = kit.head();
        lookCam(h.clone().add(V(-0.25, -0.15, 3.3)), h.clone().add(V(-0.25, -0.5, 0)), 46);
      }],
      apa: T.apa, OUTRO,
    });
    const tipFn = outro[1][2];
    outro[1][2] = (t) => {
      const w = tipFn(t);
      K.pinTag('gula', 'BANYAK GULA 🍬', scr(kitchen.sugar.localToWorld(V(0.07, 0.5, 0))), t, T.tip + 0.3, T.apa - 0.06, { bg: COL.PINK }, -20);
      return w;
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Papa! Buka tin, bunyi psssh, keluar buih!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const surprise = easeOut(inv(T.psh0 - 0.05, T.psh0 + 0.2, t));
        kit.set(t, { ...HOLD, wow: surprise * (1 - inv(T.psh0 + 0.6, T.psh0 + 1.0, t)) * 0.9, brow: 0.6 + 0.4 * surprise, smile: 0.9 });
        kitchen.set(t, {
          held: 'can',
          open: inv(T.psh0 - 0.35, T.psh0 - 0.05, t),
          psh: inv(T.psh0 - 0.1, T.psh0 + 0.9, t),
          foam: easeOut(inv(T.buih0 - 0.5, T.buih0 + 0.4, t)),
        });
        const h = kit.head();
        const k = easeInOut(inv(T.hook[0], T.q[0], t));
        lookCam(h.clone().add(V(0.25, -0.3, 3.9 - 0.4 * k)), h.clone().add(V(0, -0.6, 0)), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        const top = scr(kitchen.canTop());
        K.topTag('buka', 'BUKA TIN 🥤', t, T.hook[0] + 0.1, T.buih0 - 0.06, COL.ORANGE);
        K.pinTag('psh', 'PSSSH!', { x: top.x - 230, y: top.y - 30, visible: true }, t, T.psh0 - 0.05, T.buih0 - 0.1, { bg: COL.BLUE }, 0);
        K.topTag('buih', 'KELUAR BUIH! 😲', t, T.buih0 - 0.1, T.q[0] - 0.06, COL.PURPLE);
        return kitchen;
      }],
      ...intro.slice(2).map(asShot),
      // "Di kilang, gas karbon dioksida dipaksa masuk ke dalam minuman, lalu ditutup rapat."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const fill = easeInOut(inv(T.dipaksa - 0.4, T.ditutup - 0.7, t));
        fac.set(t, {
          pump: inv(T.gas - 0.3, T.gas, t) * (1 - inv(T.ditutup - 1.0, T.ditutup - 0.7, t)),
          fill,
          pressure: 0.92 * fill,
          hose: 1 - inv(T.ditutup - 0.75, T.ditutup - 0.3, t),
          cap: inv(T.ditutup - 0.4, T.ditutup + 0.8, t),
        });
        camMove(t, T.s1[0], T.s2[0], [-0.75, 2.3, 9.6], [-0.75, 2.05, 0], [-0.6, 2.3, 8.8], [-0.65, 2.05, 0], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('kilang', 'DI KILANG 🏭', t, T.s1[0] + 0.1, T.dipaksa - 0.06, COL.BLUE);
        K.pinTag('co2', 'GAS KARBON DIOKSIDA', scr(fac.tank().add(V(0, -0.6, 0.6))), t, T.gas, T.ditutup - 0.06, { bg: COL.BLUE }, 0);
        K.topTag('dipaksa', 'GAS DIPAKSA MASUK! 💨', t, T.dipaksa, T.ditutup - 0.06, COL.PURPLE);
        K.topTag('tutup', 'DITUTUP RAPAT 🔒', t, T.ditutup, T.s2[0] - 0.06, COL.RED);
        return fac;
      }],
      // "Bila kita buka, tekanan terlepas, psssh!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        fac.set(t, {
          fill: 1,
          hose: 0,
          cap: 1,
          uncap: inv(T.buka - 0.15, T.buka + 0.85, t),
          pressure: 0.92 * (1 - easeOut(inv(T.tekanan - 0.1, T.psh + 0.3, t))),
          psh: inv(T.tekanan - 0.1, T.psh + 0.6, t),
          rise: easeOut(inv(T.psh - 0.4, T.psh + 0.4, t)),
        });
        const k = easeInOut(inv(T.s2[0], T.s3[0], t));
        lookCam(V(0.45, 2.5, 6.4 - 0.4 * k), V(0.4, 2.2, 0), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('buka2', 'BUKA PENUTUP 🔓', t, T.s2[0] + 0.1, T.tekanan - 0.06, COL.ORANGE);
        K.topTag('tekanan', 'TEKANAN TERLEPAS!', t, T.tekanan, T.s3[0] - 0.06, COL.RED);
        K.pinTag('gauge', 'TEKANAN', scr(fac.gauge().add(V(0, -0.62, 0))), t, T.s2[0] + 0.3, T.s3[0] - 0.06, { bg: COL.PURPLE }, 0);
        const top = scr(fac.bottleTop());
        K.pinTag('psh2', 'PSSSH!', { x: top.x - 150, y: top.y - 60, visible: true }, t, T.psh - 0.1, T.s3[0] - 0.06, { bg: COL.BLUE }, 0);
        return fac;
      }],
      // "Gas yang terperangkap keluar, jadi buih-buih kecil yang naik ke atas!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        gl.set(t, {
          rise: easeInOut(inv(T.keluar2 - 0.3, T.keluar2 + 0.5, t)),
          pop: inv(T.buih - 0.2, T.buih + 0.4, t),
        });
        const k = easeInOut(inv(T.s3[0], T.tahu[0], t));
        lookCam(V(0, 1.75, 6.4 - 0.5 * k), V(0, 1.55, 0), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('trap', 'GAS TERPERANGKAP', t, T.s3[0] + 0.1, T.keluar2 - 0.06, COL.BLUE);
        K.topTag('keluar', 'GAS KELUAR! 💨', t, T.keluar2, T.buih - 0.06, COL.PURPLE);
        K.topTag('buih2', 'BUIH-BUIH KECIL', t, T.buih, T.naik - 0.06, COL.ORANGE);
        K.topTag('naik', 'NAIK KE ATAS! ⬆️', t, T.naik, T.tahu[0] - 0.06, COL.GREEN);
        const a = easeOut(inv(T.naik - 0.1, T.naik + 0.4, t));
        const p0 = scr(V(1.45, 0.6, 0)), p1 = scr(V(1.45, 2.4, 0));
        K.arrow(p0, p1, a, COL.GREEN);
        return gl;
      }],
      // "Tahu tak? Kalau tin digoncang, minuman boleh memancut keluar!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const jet = easeOut(inv(T.memancut - 0.25, T.memancut + 0.15, t));
        const shake = inv(T.goncang - 0.25, T.goncang, t) * (1 - inv(T.memancut - 0.35, T.memancut - 0.2, t));
        const wow = easeOut(inv(T.memancut - 0.2, T.memancut + 0.1, t));
        kit.set(t, {
          yaw: -0.25, headPitch: 0.1 - 0.25 * wow, wow: wow * 0.9, brow: 0.5 + 0.5 * wow, smile: 1,
          ...(wow > 0.3 ? { armL: { reach: [0.75, 1.7, 0.35], pole: [1, -0.3, -0.5] }, armR: { reach: [-0.75, 1.7, 0.35], pole: [-1, -0.3, -0.5] } } : {}),
        });
        kitchen.set(t, { open: t > T.memancut - 0.3 ? 1 : 0, shake, jet, foam: jet * 0.8 });
        const k = easeInOut(inv(T.tahu[0], T.waah, t));
        lookCam(V(0.55, 2.15 + 0.15 * k, 3.6 - 0.2 * k), V(1.2, 1.95, -0.5), 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.goncang - 0.06, COL.ORANGE);
        K.topTag('goncang', 'TIN DIGONCANG...', t, T.goncang, T.memancut - 0.1, COL.PURPLE);
        K.topTag('pancut', 'MEMANCUT KELUAR! 💦', t, T.memancut - 0.1, T.waah - 0.06, COL.BLUE);
        shakeLines(K, scr(c.clone().add(V(0, 0.15, 0))), shake, t);
        return kitchen;
      }],
      ...outro,
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const kit = affanKit(K, kitchen, AFF_POS, 0.15);
    kit.set(1.2, { ...HOLD, wow: 0.8, brow: 1, smile: 1, talk: 0 });
    kitchen.set(1.2, { held: 'can', open: 1, psh: 0.35, foam: 1 });
    const h = kit.head();
    K.lookCam(h.clone().add(V(0.3, -0.3, 4.2)), h.clone().add(V(0, -0.55, 0)), 46);
    return {
      world: kitchen, badge: 'EPISOD 126', title: 'KENAPA MINUMAN', title2: 'BERGAS BERBUIH?', style2: FIZZ, size1: 92, size2: 92, y: 250,
    };
  },
});
