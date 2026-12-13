// THE CURIOUS AFFAN — Episode 128: "Kenapa Lembu Asyik Mengunyah?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildFarm128, buildXray128, buildKitchen128, A_FARM, AFF_POS, CHAMBER_COL } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const farm = buildFarm128();
const xr = buildXray128();
const kitchen = buildKitchen128();
const GRASS = { top: '#ffffff', bot: '#3fb84a' };
const POINT_R = { armR: { reach: [-0.55, 1.15, 0.6], pole: [-1, -0.5, -0.3], point: 1 } };
const MOUTH_R = { armR: { reach: [-0.02, 1.4, 0.62], pole: [-0.6, -1, 0.1], point: 0, wx: -0.4 } };
const hex = (c) => '#' + c.toString(16).padStart(6, '0');

// a clock drawn on the overlay: a wedge fills clockwise for `hours` (0..8)
function drawClock(K, x, y, r, hours, a) {
  if (a <= 0.01) return;
  const g = K.ov.g;
  g.save();
  g.globalAlpha = a;
  g.translate(x, y);
  g.scale(0.6 + 0.4 * a, 0.6 + 0.4 * a);
  g.shadowColor = 'rgba(0,0,0,0.3)';
  g.shadowBlur = 18;
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(0, 0, r, 0, Math.PI * 2);
  g.fill();
  g.shadowBlur = 0;
  g.lineWidth = 16;
  g.strokeStyle = '#ff8a3d';
  g.stroke();
  g.fillStyle = 'rgba(255,207,51,0.55)';
  g.beginPath();
  g.moveTo(0, 0);
  g.arc(0, 0, r - 14, -Math.PI / 2, -Math.PI / 2 + (hours / 12) * Math.PI * 2);
  g.closePath();
  g.fill();
  g.fillStyle = '#3a3a5a';
  g.font = '800 44px "Baloo 2"';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) {
    const an = (i / 12) * Math.PI * 2 - Math.PI / 2;
    if (i % 3 === 0) g.fillText(String(i), Math.cos(an) * (r - 46), Math.sin(an) * (r - 46));
    else {
      g.beginPath();
      g.arc(Math.cos(an) * (r - 40), Math.sin(an) * (r - 40), 6, 0, Math.PI * 2);
      g.fill();
    }
  }
  const hand = (ang, len, w, col) => {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(Math.cos(ang - Math.PI / 2) * len, Math.sin(ang - Math.PI / 2) * len);
    g.stroke();
  };
  hand((hours / 12) * Math.PI * 2, r * 0.5, 16, '#3a3a5a');
  hand(hours * Math.PI * 2, r * 0.72, 9, '#ff4d5e');
  g.fillStyle = '#3a3a5a';
  g.beginPath();
  g.arc(0, 0, 14, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, keys, easeOut, easeInOut, scr, lookCam, camMove } = K;
    const A = A_FARM;
    const kit = affanKit(K, farm, A, -0.35);
    const kk = affanKit(K, kitchen, AFF_POS, 0.15);
    const cow = farm.cow;
    const cowHead = () => cow.head.getWorldPosition(V());
    const cowFwd = () => V(Math.sin(cow.root.rotation.y), 0, Math.cos(cow.root.rotation.y));
    const o = {
      num: 128, world: farm, style: GRASS, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        farm.set(t);
        kit.set(t, p);
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.4, 2.3, A.z + 6.6], [A.x - 1.5, 1.2, A.z - 1.6], [A.x + 1.2, 2.2, A.z + 5.8], [A.x - 1.5, 1.2, A.z - 1.6], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA LEMBU\nASYIK MENGUNYAH?', 92], jom: T.jom,
      zoom: () => {
        const b = cow.body.localToWorld(V(0, 1.25, 0));
        return [b.clone().add(V(1.6, 0.2, 1.4)), b];
      },
    });
    // the cow's face close-up, chewing (farm)
    const cowClose = (t, a, b, d0 = 3.4, d1 = 2.8) => {
      const h = cowHead(), f = cowFwd();
      const k = easeInOut(inv(a, b, t));
      const d = d0 + (d1 - d0) * k;
      const side = V(f.z, 0, -f.x);
      lookCam(h.clone().addScaledVector(f, d).addScaledVector(side, -0.45 * d).add(V(0, 0.25, 0)), h.clone().add(V(0, -0.15, 0)), 46);
    };
    const nums = (t, a, b, which = [0, 1, 2, 3]) => which.forEach((i) => {
      K.pinTag('n' + i, String(i + 1), scr(xr.chamberAt(i).add(V(0, 0, 0.5))), t, a + i * 0.12, b, { bg: hex(CHAMBER_COL[i]) }, i === 0 ? -10 : i === 3 ? 30 : -10);
    });
    const out = outroShots(K, o, {
      waah: [T.waah, T.sum, 'LEMBU MENGUNYAH\nRUMPUT DUA KALI!', 92],
      tip: [T.tip, 'KUNYAH SAMPAI LUMAT, YA! 😋'],
      apa: T.apa, OUTRO,
    });
    // the tip happens at the kitchen counter: Affan takes a bite and chews well
    out[1] = [T.tip - 0.04, T.apa - 0.04, (t) => {
      const bite = keys(t, [[T.tip, 0], [T.tip + 0.35, 1], [T.tip + 0.8, 1], [T.tip + 1.2, 0]], easeInOut);
      const chew = t > T.tip + 0.9 ? 0.15 + 0.45 * (0.5 + 0.5 * Math.sin((t - T.tip) * 9)) : 0;
      kk.set(t, { yaw: -0.2, ...(bite > 0.05 ? MOUTH_R : POSES_THUMB(t)), talk: chew, smile: 0.9, brow: 0.3 });
      const h = kk.head();
      lookCam(h.clone().add(V(-0.7, 0.25, 3.1)), h.clone().add(V(-0.3, -0.5, -0.3)), 46);
      K.flash(1 - inv(T.tip - 0.04, T.tip + 0.2, t));
      K.tagAt('tip', 'KUNYAH SAMPAI LUMAT, YA! 😋', K.W / 2, 360, t, T.tip, T.apa - 0.06, '#2fbf5f', true);
      return kitchen;
    }];
    const POSES_THUMB = (t) => (t > T.tip + 1.3 ? K.POSES.thumbsUpR : {});
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Lembu ni asyik mengunyah, tak berhenti!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        farm.set(t);
        kit.set(t, { ...POINT_R, yaw: -0.6, wow: 0.5, brow: 0.8, smile: 0.7, talk: 0 });
        const h = cowHead(), f = cowFwd();
        const k = easeInOut(inv(T.hook[0], T.tak, t));
        const p0 = V(A.x + 1.0, 2.0, A.z + 3.6), l0 = V((A.x + h.x) / 2, 1.4, (A.z + h.z) / 2);
        const p1 = h.clone().addScaledVector(f, 2.5).addScaledVector(V(f.z, 0, -f.x), -1.1).add(V(0, 0.25, 0)), l1 = h.clone().add(V(0, -0.15, 0));
        lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('kunyah', 'ASYIK MENGUNYAH 😮', t, T.mengunyah - 0.1, T.tak - 0.06, COL.ORANGE);
        K.topTag('henti', 'TAK BERHENTI! 🔄', t, T.tak, T.q[0] - 0.06, COL.RED);
        return farm;
      }],
      ...intro.slice(2).map(asShot),
      // "Perut lembu ada empat bahagian!"
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        xr.set(t, { reveal: 4 * easeOut(inv(T.empat - 0.2, T.bahagian + 0.5, t)), chew: 1 });
        camMove(t, T.s1[0], T.s2[0], [0.6, 1.5, 7.8], [0.6, 1.2, 0], [0.5, 1.45, 6.8], [0.5, 1.2, 0], 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('perut', 'PERUT LEMBU 🐄', t, T.perut + 0.1, T.s2[0] - 0.06, COL.PINK);
        nums(t, T.empat - 0.1, T.s2[0] - 0.06);
        K.bubble('empat', '4 BAHAGIAN\nPERUT!', t, T.bahagian, T.s2[0] - 0.06, 520, 110, GRASS);
        return xr;
      }],
      // "Rumput ditelan dulu, dan dilembutkan dalam bahagian perut yang pertama."
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const along = t < T.ditelan ? 0 : t < T.dilembutkan - 0.1 ? easeInOut(inv(T.ditelan, T.dulu + 0.45, t)) : 1;
        const softK = easeInOut(inv(T.dilembutkan, T.dilembutkan + 1.2, t));
        xr.set(t, { reveal: 4, along, softK, lit: t > T.dilembutkan - 0.1 ? 0 : -1, chew: t < T.ditelan ? 1 : 0 });
        const k = easeInOut(inv(T.ditelan, T.dulu + 0.5, t));
        const p0 = V(1.5, 1.6, 4.4), l0 = V(1.4, 1.45, 0), p1 = V(0.3, 1.45, 5.0), l1 = V(0.2, 1.25, 0);
        lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('rumput', 'RUMPUT 🌿', scr(xr.ballAt().add(V(0, 0.3, 0))), t, T.rumput + 0.05, T.ditelan + 0.5, { bg: COL.GREEN }, -40);
        K.topTag('telan', 'DITELAN ⬇️', t, T.ditelan, T.dilembutkan - 0.06, COL.ORANGE);
        K.topTag('lembut', 'DILEMBUTKAN 💧', t, T.dilembutkan, T.s3[0] - 0.06, COL.BLUE);
        K.pinTag('satu', 'BAHAGIAN PERTAMA', scr(xr.chamberAt(0).add(V(0, -0.55, 0.5))), t, T.dilembutkan + 0.6, T.s3[0] - 0.06, { bg: hex(CHAMBER_COL[0]) }, 60);
        nums(t, T.s2[0] - 0.4, T.dilembutkan + 0.5, [1, 2, 3]);
        return xr;
      }],
      // "Kemudian, rumput dikeluarkan semula ke mulut, dan dikunyah lagi."
      [T.s3[0] - 0.04, T.namanya - 0.04, (t) => {
        const along = t < T.dikeluarkan ? 1.01 : 1 - easeInOut(inv(T.dikeluarkan, T.mulut + 0.2, t));
        const chew = easeOut(inv(T.dikunyah - 0.2, T.dikunyah + 0.1, t));
        xr.set(t, { reveal: 4, along, softK: 1, lit: t < T.dikeluarkan + 0.4 ? 0 : -1, chew });
        const k = easeInOut(inv(T.dikeluarkan, T.mulut + 0.3, t));
        const p0 = V(0.3, 1.45, 5.0), l0 = V(0.2, 1.25, 0), p1 = V(1.6, 1.55, 3.6), l1 = V(1.5, 1.4, 0);
        lookCam(p0.lerp(p1, k), l0.lerp(l1, k), 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('keluar', 'KELUAR SEMULA KE MULUT ⬆️', t, T.dikeluarkan - 0.1, T.dikunyah - 0.06, COL.PURPLE);
        K.topTag('lagi', 'DIKUNYAH LAGI! 😋', t, T.dikunyah, T.namanya - 0.06, COL.ORANGE);
        return xr;
      }],
      // "Namanya memamah biak!"
      [T.namanya - 0.04, T.tahu[0] - 0.04, (t) => {
        farm.set(t);
        kit.set(t, { yaw: -0.6 });
        cowClose(t, T.namanya, T.tahu[0], 3.0, 2.5);
        K.flash(1 - inv(T.namanya - 0.04, T.namanya + 0.22, t));
        K.bubble('mamah', 'MEMAMAH\nBIAK!', t, T.memamah, T.tahu[0] - 0.06, 500, 130, { top: '#ffffff', bot: '#9a5cff' });
        return farm;
      }],
      // "Tahu tak? Lembu boleh mengunyah sampai lapan jam sehari!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        farm.set(t);
        kit.set(t, { yaw: -0.6 });
        const h = cowHead(), f = cowFwd();
        const side = V(f.z, 0, -f.x);
        camMove(t, T.tahu[0], T.waah, [h.x + f.x * 3.4 + side.x * 2.2, 1.9, h.z + f.z * 3.4 + side.z * 2.2], [h.x - f.x * 0.6, 1.75, h.z - f.z * 0.6], [h.x + f.x * 3.0 + side.x * 1.8, 1.85, h.z + f.z * 3.0 + side.z * 1.8], [h.x - f.x * 0.6, 1.75, h.z - f.z * 0.6], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.waah - 0.06, COL.ORANGE);
        const ck = easeOut(inv(T.lembu2 - 0.2, T.lembu2 + 0.3, t)) * (1 - inv(T.waah - 0.3, T.waah - 0.06, t));
        drawClock(K, K.W / 2, 560, 170, 8 * easeInOut(inv(T.mengunyah2, T.lapan + 0.4, t)), ck);
        K.bubble('lapan', '8 JAM SEHARI! ⏰', t, T.lapan, T.waah - 0.06, 830, 110, { top: '#ffffff', bot: '#ff8a3d' });
        return farm;
      }],
      ...out,
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    farm.set(1.3);
    const aff = farm.aff;
    aff.root.position.copy(A_FARM);
    aff.pose({ yaw: -0.5, armR: { reach: [-0.55, 1.15, 0.6], pole: [-1, -0.5, -0.3], point: 1 }, wow: 0.6, brow: 0.9 });
    aff.root.updateMatrixWorld(true);
    const h = farm.cow.head.getWorldPosition(V());
    K.lookCam(V(A_FARM.x + 0.6, 2.4, A_FARM.z + 4.2), V((h.x + A_FARM.x) / 2 + 0.1, 1.55, (h.z + A_FARM.z) / 2), 50);
    return { world: farm, badge: 'EPISOD 128', title: 'KENAPA LEMBU', title2: 'ASYIK MENGUNYAH?', style2: GRASS, size1: 100, size2: 96, y: 250 };
  },
});
