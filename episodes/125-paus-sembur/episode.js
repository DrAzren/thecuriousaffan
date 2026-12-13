// THE CURIOUS AFFAN — Episode 125: "Kenapa Ikan Paus Menyembur Air?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBeach125, buildUnder125, buildSea125, A_BEACH } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const beach = buildBeach125();
const und = buildUnder125();
const sea = buildSea125();
const SEA = { top: '#e8fbff', bot: '#2a9ad8' };
const UP = -0.95; // whale centre height when its head is out of the water

// a pair of pink lungs drawn on Affan's chest
function chestLungs(K, c, s, k) {
  if (k <= 0.01) return;
  const g = K.ov.g;
  g.save();
  g.globalAlpha = k;
  g.translate(c.x, c.y);
  g.scale(s, s);
  g.lineWidth = 10;
  g.strokeStyle = '#ffffff';
  g.fillStyle = '#ff7aa8';
  for (const d of [-1, 1]) {
    g.beginPath();
    g.ellipse(d * 62, 20, 52, 88, d * 0.12, 0, Math.PI * 2);
    g.fill();
    g.stroke();
  }
  g.fillStyle = '#ffc0d4';
  g.fillRect(-9, -110, 18, 80);
  g.strokeRect(-9, -110, 18, 80);
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys } = K;
    const A = A_BEACH;
    const kit = affanKit(K, beach, A, 0.15);
    // the far whale blows every few seconds
    const farBlow = (t) => {
      const ph = (t + 1.0) % 5.5;
      return ph < 2.6 ? Math.sin((ph / 2.6) * Math.PI) : 0;
    };
    const o = {
      num: 125, world: beach, style: SEA, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        beach.set(t, { rise: 1, blow: farBlow(t), bottleK: t >= T.tip - 0.04 ? 1 : 0 });
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.4, 2.0, A.z + 6.2], [A.x - 0.3, 1.2, A.z - 3], [A.x + 1.1, 1.8, A.z + 5.2], [A.x - 0.3, 1.2, A.z - 3], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA IKAN PAUS\nMENYEMBUR AIR?', 96], jom: T.jom,
      zoom: () => [beach.blowAt().add(V(2, 3, 12)), beach.blowAt().add(V(0, 1, 0))],
    });
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ikan paus sembur air tinggi-tinggi!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const blow = easeOut(inv(T.paus0 + 0.2, T.tinggi, t));
        beach.set(t, { rise: 1, blow, h: 4 + 5 * blow });
        kit.set(t, { ...POINT, yaw: Math.PI - 0.5, wow: 0.5, brow: 0.9, smile: 1, talk: 0 });
        const w = beach.blowAt();
        const k = easeInOut(inv(T.hook[0], T.q[0], t));
        lookCam(V(A.x + 1.0, 1.5, A.z + 4.4 - 0.6 * k), V(-5.2, 3.6, -34), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('paus', 'IKAN PAUS 🐋', t, T.hook[0] + 0.1, T.tinggi - 0.06, COL.BLUE);
        K.topTag('tinggi', 'SEMBUR TINGGI-TINGGI! 💦', t, T.tinggi, T.q[0] - 0.06, COL.TEAL);
        return beach;
      }],
      ...intro.slice(2).map(asShot),
      // "Ikan paus sebenarnya bukan ikan. Ia bernafas dengan paru-paru,"
      [T.s1[0] - 0.04, T.macam - 0.04, (t) => {
        const xr = easeInOut(inv(T.bernafas - 0.2, T.bernafas + 0.5, t));
        und.set(t, { xr, breath: t > T.bernafas ? 0.5 + 0.5 * Math.sin((t - T.bernafas) * 3.2) : 0 });
        const k = easeInOut(inv(T.s1[0], T.macam, t));
        camMove(t, T.s1[0], T.macam, [3.5, 2.0, 38], [4.5, 0.5, 0], [5.5, 1.6, 27], [5.5, 0.6, 0], 50);
        void k;
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('pausA', 'IKAN PAUS 🐋', t, T.s1[0] + 0.1, T.bukan - 0.06, COL.BLUE);
        K.topTag('bukan', 'BUKAN IKAN! ❌', t, T.bukan, T.bernafas - 0.06, COL.RED);
        K.topTag('nafas', 'BERNAFAS DENGAN PARU-PARU', t, T.bernafas, T.macam - 0.06, COL.GREEN);
        K.pinTag('paru', 'PARU-PARU 🫁', scr(und.lungAt().add(V(0, 2.2, 0))), t, T.paru - 0.1, T.macam - 0.06, { bg: COL.PINK }, -20);
        return und;
      }],
      // "... macam kita!"
      [T.macam - 0.04, T.s2[0] - 0.04, (t) => {
        const br = Math.sin(Math.PI * inv(T.macam - 0.04, T.s2[0], t));
        o.set(t, { smile: 0.8, brow: 0.6, wow: 0.3 * br, talk: 0, headPitch: -0.12 * br, armL: { reach: [0.75, 0.6, 0.3], pole: [1, -0.4, -0.4] }, armR: { reach: [-0.75, 0.6, 0.3], pole: [-1, -0.4, -0.4] } });
        beach.aff.parts.torso.scale.set(1 + 0.08 * br, 1 + 0.03 * br, 1 + 0.1 * br);
        const h = kit.head();
        lookCam(h.clone().add(V(0.2, -0.2, 4.2)), h.clone().add(V(0, -0.5, 0)), 50);
        K.flash(1 - inv(T.macam - 0.04, T.macam + 0.18, t));
        const c = scr(beach.aff.parts.torso.localToWorld(V(0, 0.62, 0.55)));
        chestLungs(K, c, 0.9 + 0.12 * br, easeOut(inv(T.macam, T.macam + 0.25, t)));
        K.topTag('kita', 'MACAM KITA! 😮‍💨', t, T.macam, T.s2[0] - 0.06, COL.GREEN);
        return beach;
      }],
      // "Lubang hidungnya ada di atas kepala, namanya lubang sembur."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const open = t > T.lsembur ? 0.5 + 0.5 * Math.sin((t - T.lsembur) * 5) : 0.2 * easeOut(inv(T.atas, T.atas + 0.5, t));
        sea.set(t, { y: UP, open });
        const b = sea.blowAt();
        camMove(t, T.s2[0], T.s3[0], [b.x + 6.5, b.y + 6.5, 10.5], [b.x - 1.2, b.y - 0.8, 0], [b.x + 3.6, b.y + 4.2, 6.2], [b.x - 0.4, b.y - 0.3, 0], 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('hidung', 'LUBANG HIDUNG 👃', t, T.s2[0] + 0.1, T.atas - 0.06, COL.PURPLE);
        K.topTag('atas', 'DI ATAS KEPALA ⬆️', t, T.atas, T.lsembur - 0.06, COL.ORANGE);
        const p = scr(b.clone().add(V(0, 0.3, 0)));
        const a = easeOut(inv(T.atas - 0.1, T.atas + 0.3, t));
        K.arrow({ x: p.x + 60, y: p.y - 330 }, { x: p.x + 8, y: p.y - 70 }, a, COL.ORANGE);
        K.pinTag('lsembur', 'LUBANG SEMBUR', p, t, T.lsembur - 0.1, T.s3[0] - 0.06, { bg: COL.BLUE }, -150);
        return sea;
      }],
      // "Bila timbul, ia hembus nafas dengan kuat, dan wap air terpancut ke udara!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const rise = easeInOut(inv(T.s3[0], T.timbul + 0.6, t));
        const blow = easeOut(inv(T.hembus + 0.05, T.hembus + 0.5, t));
        const h = 2 + 6 * easeOut(inv(T.hembus + 0.05, T.pancut, t));
        sea.set(t, { y: -5.5 + (5.5 + UP) * rise, blow, h, open: blow });
        camMove(t, T.s3[0], T.tahu[0], [8.5, 6.5, 25], [8.0, 2.4, 0], [9.5, 6.5, 22], [9.0, 3.2, 0], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('timbul', 'TIMBUL ⬆️', t, T.timbul - 0.1, T.hembus - 0.06, COL.BLUE);
        K.topTag('hembus', 'HEMBUS NAFAS KUAT! 💨', t, T.hembus, T.pancut - 0.06, COL.PURPLE);
        K.topTag('pancut', 'TERPANCUT KE UDARA!', t, T.pancut, T.tahu[0] - 0.06, COL.TEAL);
        K.pinTag('wap', 'WAP AIR 💧', scr(sea.blowAt().add(V(2.8, h * 0.75, 0))), t, T.wap, T.tahu[0] - 0.06, { bg: COL.BLUE }, 0);
        return sea;
      }],
      // "Tahu tak? Semburan paus biru boleh naik setinggi sembilan meter!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const blow = easeOut(inv(T.semburan - 0.2, T.semburan + 0.3, t));
        const h = 2 + 7 * easeOut(inv(T.semburan - 0.2, T.sembilan, t));
        sea.set(t, { y: UP, blow, h, open: blow, isle: 1 });
        camMove(t, T.tahu[0], T.waah, [14.0, 6.0, 40], [14.2, 4.6, 0], [14.0, 6.0, 37], [14.2, 4.6, 0], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.semburan - 0.06, COL.ORANGE);
        K.topTag('biru', 'PAUS BIRU 🐋', t, T.semburan, T.sembilan - 0.06, COL.BLUE);
        K.topTag('m9', 'SETINGGI 9 METER! 📏', t, T.sembilan, T.waah - 0.06, COL.PURPLE);
        const bx = sea.blowAt().x + 3.2;
        K.measure(scr(V(bx, 0, 1)), scr(V(bx, 9, 1)), '9 METER', easeOut(inv(T.sembilan - 0.1, T.sembilan + 0.5, t)), COL.PURPLE);
        K.pinTag('bld', '🏢 3 TINGKAT', scr(sea.top()), t, T.tahu[0] + 0.5, T.waah - 0.06, { bg: COL.ORANGE }, -60);
        return sea;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'PAUS MENYEMBUR\nSEBAB IA BERNAFAS!', 92],
        tip: [T.tip, 'JAGA LAUT, JANGAN BUANG PLASTIK, YA!', { armR: { reach: [-0.8, 1.45, 0.45], pole: [-1, -0.6, -0.2] }, smile: 1, brow: 0.4 }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    sea.set(3.0, { y: UP, blow: 1, h: 8.5, open: 1 });
    K.lookCam(V(21, 3.0, 17), V(8.5, 3.4, 0), 50);
    return { world: sea, badge: 'EPISOD 125', title: 'KENAPA IKAN PAUS', title2: 'MENYEMBUR AIR?', style2: SEA, size1: 96, size2: 104, y: 250 };
  },
});
