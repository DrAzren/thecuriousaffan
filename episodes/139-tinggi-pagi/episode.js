// THE CURIOUS AFFAN — Episode 139: "Kenapa Kita Lebih Tinggi Waktu Pagi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom139, buildPark139, buildSpineDay, buildSpineNight, A_PK, A_RM, CHART_X, CHART_Z, BED, MATTRESS_Y, AFF_S, N_V } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const rm = buildRoom139();
const pk = buildPark139();
const day = buildSpineDay();
const night = buildSpineNight();
const MORN = { top: '#fff8e0', bot: '#ff9a3d' };
const SUN = `<svg width="220" height="220" viewBox="0 0 220 220"><g stroke="#ff9a1c" stroke-width="14" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<line x1="${110 + Math.cos(a) * 70}" y1="${110 + Math.sin(a) * 70}" x2="${110 + Math.cos(a) * 100}" y2="${110 + Math.sin(a) * 100}"/>`; }).join('')}</g><circle cx="110" cy="110" r="56" fill="#ffd23a" stroke="#ff9a1c" stroke-width="10"/><circle cx="92" cy="102" r="7" fill="#7a3a10"/><circle cx="128" cy="102" r="7" fill="#7a3a10"/><path d="M88 122 Q110 142 132 122" fill="none" stroke="#7a3a10" stroke-width="7" stroke-linecap="round"/></svg>`;
const MOON = `<svg width="220" height="220" viewBox="0 0 220 220"><path d="M140 30 A85 85 0 1 0 190 150 A70 70 0 1 1 140 30 Z" fill="#fff0a8" stroke="#17256b" stroke-width="10" stroke-linejoin="round"/><path d="M70 118 Q80 128 92 118" fill="none" stroke="#17256b" stroke-width="7" stroke-linecap="round"/></svg>`;

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys, lerp, clamp, POSES, blinkAt } = K;
    const A = A_RM;
    const kit = affanKit(K, rm, A, 0.12);
    // Affan standing in the bedroom (morning)
    const stand = (t, p = {}, marks = {}) => {
      rm.setTime(0);
      rm.brain.visible = false;
      rm.dream.g.visible = false;
      rm.outer.position.set(0, 0, 0);
      rm.outer.rotation.set(0, 0, 0);
      rm.inner.rotation.set(0, 0, 0);
      rm.blanket.scale.set(1, 1, 1);
      rm.blanket.position.y = 1.02;
      kit.set(t, p);
      rm.set(marks);
    };
    // Affan asleep in bed (night)
    const lie = (t) => {
      rm.setTime(0.8);
      rm.brain.visible = false;
      rm.dream.g.visible = false;
      rm.outer.position.set(BED.x + 0.4, MATTRESS_Y + 0.2, BED.z);
      rm.outer.rotation.set(0, Math.PI / 2, 0);
      rm.inner.rotation.set(-Math.PI / 2, 0, 0);
      rm.blanket.scale.set(1, 2.1, 1);
      rm.blanket.position.y = 1.16;
      rm.aff.root.position.set(0, 0, 0);
      rm.aff.pose({ yaw: 0, blink: 1, talk: 0, smile: 0.7, headPitch: -0.15, armL: { reach: [0.5, 0.35, 0.12] }, armR: { reach: [-0.5, 0.35, 0.12] } });
      rm.outer.updateMatrixWorld(true);
      rm.set({ markP: 0, markN: 1 });
    };
    const zzz = (t, p, a, b) => {
      if (t < a || t > b) return;
      for (let i = 0; i < 3; i++) {
        const u = ((t - a) * 0.45 + i / 3) % 1;
        const o = Math.sin(u * Math.PI) * clamp((t - a) / 0.4) * clamp((b - t) / 0.3);
        K.ov.html('z' + i, `<div style="font:800 ${60 + i * 18}px 'Baloo 2';color:#cfe0ff;-webkit-text-stroke:6px #17256b;paint-order:stroke">Z</div>`, { x: p.x + 60 + u * 120 + i * 20, y: p.y - 40 - u * 220, o, s: 0.8 + u * 0.4, r: -10 + i * 8 });
      }
    };
    const D = 2.3;
    const o = {
      num: 139, world: rm, style: MORN, head: kit.head, d: D,
      close: (d = D) => {
        const h = kit.head();
        lookCam(h.clone().add(V(0.25, 0.05, d)), h.clone().add(V(0, -0.2, 0)), 46);
      },
      set: (t, p = {}) => stand(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.2, 1.7, A.z + 6.2], [A.x + 0.7, 1.2, A.z], [A.x + 1.0, 1.65, A.z + 5.5], [A.x + 0.55, 1.2, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KITA LEBIH\nTINGGI WAKTU PAGI?', 88], jom: T.jom,
      zoom: () => { const h = kit.head(); return [h.clone().add(V(0, -0.45, 0.5)), h.clone().add(V(0, -0.6, -0.5))]; },
    });
    // camera on the chart marks above Affan's head
    const markCam = (t, a, b, z0 = 2.6, z1 = 2.2) => {
      const y = rm.TOP - 0.1;
      camMove(t, a, b, [CHART_X + 0.05, y - 0.15, CHART_Z + z0 + 0.6], [CHART_X - 0.12, y - 0.3, CHART_Z], [CHART_X + 0.05, y - 0.1, CHART_Z + z1 + 0.6], [CHART_X - 0.12, y - 0.25, CHART_Z], 46);
    };
    const markPin = (id, text, which, t, a, b, bg, dx) => {
      const m = which === 'P' ? rm.markP : rm.markN;
      K.pinTag(id, text, scr(m.position.clone().add(V(dx, 0, 0))), t, a, b, { bg, small: true }, 0);
    };
    const walk = (t, a) => {
      const u = Math.max(0, t - a);
      const ph = u * 7.5;
      const sw = Math.min(1, u * 3);
      return {
        yaw: 0.8, smile: 1, brow: 0.4, bob: 0.04 * Math.abs(Math.sin(ph)) * sw,
        legL: { x: 0.45 * Math.sin(ph) * sw, knee: 0.35 * Math.max(0, -Math.sin(ph)) * sw },
        legR: { x: -0.45 * Math.sin(ph) * sw, knee: 0.35 * Math.max(0, Math.sin(ph)) * sw },
        armL: { x: -0.45 * Math.sin(ph) * sw, z: 0.15, el: -0.3 },
        armR: { x: 0.45 * Math.sin(ph) * sw, z: -0.15, el: -0.3 },
      };
    };
    const pkKit = affanKit(K, pk, A_PK, 0.2);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Pagi tadi, Affan lebih tinggi sikit!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const rise = easeInOut(inv(T.tinggi0 - 0.3, T.tinggi0 + 0.5, t));
        stand(t, { ...POSES.thumbsUpR, smile: 1, brow: 0.7, talk: 0 }, { markN: 1, markP: easeOut(inv(T.hook[0] + 0.3, T.hook[0] + 0.7, t)), rise });
        camMove(t, T.hook[0], T.q[0], [A.x + 0.6, 1.7, A.z + 4.6], [A.x + 0.15, 1.35, A.z], [A.x + 0.5, 1.75, A.z + 3.9], [A.x + 0.15, 1.45, A.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.icon('sun0', SUN, 150, 470, t, T.hook[0] + 0.1, T.q[0] - 0.06, 0.8);
        K.topTag('pagi0', 'PAGI TADI ☀️', t, T.hook[0] + 0.1, T.tinggi0 - 0.36, COL.ORANGE);
        markPin('mN0', 'SEMALAM', 'N', t, T.hook[0] + 0.4, T.q[0] - 0.06, COL.BLUE, 0.95);
        K.topTag('tinggi0', 'LEBIH TINGGI SIKIT! 📏', t, T.tinggi0 - 0.3, T.q[0] - 0.06, COL.GREEN);
        return rm;
      }],
      ...intro.slice(2).map(asShot),
      // "Tulang belakang kita bersusun, dengan pad lembut di antara setiap tulang."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const stackK = N_V * easeInOut(inv(T.s1[0] + 0.1, T.bersusun + 0.7, t));
        const padK = easeOut(inv(T.pad - 0.1, T.pad + 0.9, t));
        day.set(t, { stackK, padK, sunK: 0 });
        camMove(t, T.s1[0], T.s2[0], [1.2, 2.3, 6.6], [0.35, 1.75, 0], [1.0, 2.1, 5.8], [0.3, 1.8, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('tb', 'TULANG BELAKANG 🦴', t, T.s1[0] + 0.05, T.pad - 0.06, COL.PURPLE);
        K.topTag('susun', 'BERSUSUN-SUSUN', t, T.bersusun + 0.2, T.pad - 0.06, COL.BLUE, 440);
        K.pinTag('tulang', 'TULANG', scr(day.col.vAt(4).add(V(-0.9, 0, 0))), t, T.pad + 0.3, T.s2[0] - 0.06, { bg: COL.BLUE }, 0);
        K.pinTag('padl', 'PAD LEMBUT', scr(day.col.padAt(1).add(V(1.1, 0, 0))), t, T.pad + 0.3, T.s2[0] - 0.06, { bg: COL.PINK }, 0);
        K.topTag('setiap', 'ANTARA SETIAP TULANG', t, T.setiap - 0.1, T.s2[0] - 0.06, COL.PINK);
        return day;
      }],
      // "Sepanjang hari kita berdiri dan berjalan,"
      [T.s2[0] - 0.04, T.jadi2 - 0.04, (t) => {
        const wa = T.berjalan - 0.1;
        pkKit.set(t, { ...walk(t, wa) });
        const dx = 0.9 * Math.max(0, t - wa);
        const dir = V(Math.sin(0.8), 0, Math.cos(0.8));
        pk.aff.root.position.copy(A_PK).addScaledVector(dir, dx + 0.2);
        pk.aff.root.updateMatrixWorld(true);
        const p = pk.aff.root.position;
        lookCam(V(p.x + 0.5, 2.0, p.z + 6.2), V(p.x - 0.1, 1.5, p.z), 48);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.icon('sun1', SUN, 190, 560, t, T.s2[0] + 0.05, T.jadi2 - 0.06, 0.85);
        K.topTag('hari', 'SEPANJANG HARI ☀️', t, T.s2[0] + 0.05, T.berdiri - 0.06, COL.ORANGE);
        K.topTag('berdiri', 'BERDIRI 🧍', t, T.berdiri, T.berjalan - 0.06, COL.BLUE);
        K.topTag('jalan', 'BERJALAN 🚶', t, T.berjalan, T.jadi2 - 0.06, COL.GREEN);
        return pk;
      }],
      // "jadi pad itu tertekan dan jadi nipis sedikit!"
      [T.jadi2 - 0.04, T.s3[0] - 0.04, (t) => {
        const wK = easeOut(inv(T.jadi2 + 0.1, T.jadi2 + 0.55, t));
        const squash = easeInOut(inv(T.tertekan - 0.1, T.nipis + 0.3, t));
        day.set(t, { wK, arrowK: easeOut(inv(T.tertekan - 0.3, T.tertekan + 0.1, t)), squash, sunK: 1 });
        camMove(t, T.jadi2, T.s3[0], [0.7, 3.0, 7.4], [0, 2.75, 0], [0.6, 2.9, 6.8], [0, 2.6, 0], 46);
        K.flash(1 - inv(T.jadi2 - 0.04, T.jadi2 + 0.2, t));
        K.topTag('tekan', 'PAD TERTEKAN ⬇️', t, T.tertekan - 0.1, T.s3[0] - 0.06, COL.RED);
        K.pinTag('nipis', 'NIPIS SEDIKIT!', scr(day.col.padAt(1).add(V(1.15, 0, 0))), t, T.nipis, T.s3[0] - 0.06, { bg: COL.ORANGE }, 0);
        return day;
      }],
      // "Bila kita tidur berbaring,"
      [T.s3[0] - 0.04, T.pad3 - 0.04, (t) => {
        lie(t);
        const hd = rm.aff.parts.head.getWorldPosition(V());
        camMove(t, T.s3[0], T.pad3, [hd.x + 0.6, hd.y + 2.0, hd.z + 3.6], [hd.x + 0.3, hd.y - 0.2, hd.z], [hd.x + 0.5, hd.y + 1.8, hd.z + 3.2], [hd.x + 0.3, hd.y - 0.2, hd.z], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        zzz(t, scr(rm.aff.parts.head.getWorldPosition(V())), T.s3[0] + 0.1, T.pad3 - 0.06);
        K.icon('moon0', MOON, 170, 500, t, T.s3[0] + 0.05, T.pad3 - 0.06, 0.8);
        K.topTag('malam', 'MALAM 🌙', t, T.s3[0] + 0.05, T.tidur3 - 0.06, COL.PURPLE);
        K.topTag('baring', 'TIDUR BERBARING 🛏️', t, T.tidur3, T.pad3 - 0.06, COL.BLUE);
        return rm;
      }],
      // "pad itu kembang semula."
      [T.pad3 - 0.04, T.pagi3 - 0.04, (t) => {
        const plump = easeInOut(inv(T.kembang - 0.2, T.kembang + 0.7, t));
        night.set(t, { plump, growK: easeOut(inv(T.kembang + 0.2, T.kembang + 0.6, t)) });
        camMove(t, T.pad3, T.pagi3, [0.6, 4.0, 10.2], [-0.05, 0.9, 0], [0.55, 3.8, 9.6], [0.0, 0.9, 0], 46);
        K.flash(1 - inv(T.pad3 - 0.04, T.pad3 + 0.2, t));
        K.topTag('kembang', 'PAD KEMBANG SEMULA! 🎈', t, T.kembang - 0.1, T.pagi3 - 0.06, COL.GREEN);
        return night;
      }],
      // "Pagi, kita lebih tinggi!"
      [T.pagi3 - 0.04, T.tahu[0] - 0.04, (t) => {
        const rise = easeInOut(inv(T.tinggi3 - 0.4, T.tinggi3 + 0.3, t));
        stand(t, { smile: 1, brow: 0.7, wow: keys(t, [[T.tinggi3, 0], [T.tinggi3 + 0.2, 1], [T.tinggi3 + 0.6, 0]]), talk: 0 }, { markN: 1, markP: 1, rise });
        camMove(t, T.pagi3, T.tahu[0], [A.x + 0.6, 1.7, A.z + 4.4], [A.x + 0.15, 1.35, A.z], [A.x + 0.5, 1.75, A.z + 3.8], [A.x + 0.15, 1.45, A.z], 46);
        K.flash(1 - inv(T.pagi3 - 0.04, T.pagi3 + 0.2, t));
        K.icon('sun3', SUN, 150, 470, t, T.pagi3 + 0.05, T.tahu[0] - 0.06, 0.8);
        K.topTag('pagi3', 'PAGI ☀️', t, T.pagi3 + 0.05, T.tinggi3 - 0.36, COL.ORANGE);
        K.topTag('tinggi3', 'LEBIH TINGGI! ⬆️', t, T.tinggi3 - 0.3, T.tahu[0] - 0.06, COL.GREEN);
        return rm;
      }],
      // "Tahu tak? Waktu pagi, kita boleh lebih tinggi sampai satu sentimeter!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        stand(t, { smile: 1, brow: 0.5, talk: 0, headPitch: -0.05 }, { markN: 1, markP: 1, rise: 1, rulerK: K.backOut(inv(T.satu - 0.3, T.satu + 0.1, t)) });
        markCam(t, T.tahu[0], T.waah, 3.3, 2.8);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.waktu4 - 0.06, COL.ORANGE);
        K.topTag('waktu', 'WAKTU PAGI ☀️', t, T.waktu4, T.satu - 0.36, COL.ORANGE);
        K.topTag('sampai', 'SAMPAI 1 SENTIMETER! 📏', t, T.satu - 0.3, T.waah - 0.06, COL.GREEN);
        const rx = CHART_X - 0.82 - 0.2;
        const a = scr(V(rx, rm.TOP - rm.GAP + 0.01, CHART_Z + 0.1)), b = scr(V(rx, rm.TOP + 0.01, CHART_Z + 0.1));
        const kM = easeOut(inv(T.senti - 0.1, T.senti + 0.4, t));
        if (kM > 0.01) K.measure({ x: a.x - 30, y: a.y }, { x: b.x - 30, y: b.y }, '±1 CM', kM, COL.RED);
        return rm;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'PAD TULANG BELAKANG\nKEMBANG WAKTU TIDUR!', 80],
        tip: [T.tip, 'DUDUK DAN BERDIRI TEGAK, YA! 🧍', { armL: { z: 0.08, el: -0.05 }, armR: { z: -0.08, el: -0.05 }, headPitch: -0.04, brow: 0.5 }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const kit = affanKit(K, rm, A_RM, 0.12);
    rm.setTime(0);
    rm.outer.position.set(0, 0, 0);
    rm.outer.rotation.set(0, 0, 0);
    rm.inner.rotation.set(0, 0, 0);
    kit.set(5.0, { ...K.POSES.thumbsUpR, smile: 1, brow: 0.8, talk: 0, blink: 0 });
    rm.set({ markN: 1, markP: 1, rise: 1, rulerK: 1 });
    const A = A_RM;
    K.lookCam(V(A.x + 0.45, 1.55, A.z + 3.2), V(A.x + 0.15, 1.75, A.z), 46);
    return {
      world: rm, badge: 'EPISOD 139', title: 'KENAPA KITA LEBIH', title2: 'TINGGI WAKTU PAGI?', style2: MORN, size1: 90, size2: 96, y: 250,
      after: (K2) => {
        const rx = CHART_X - 0.82 - 0.2;
        const a = K2.scr(V(rx, rm.TOP - rm.GAP + 0.01, CHART_Z + 0.1)), b = K2.scr(V(rx, rm.TOP + 0.01, CHART_Z + 0.1));
        K2.measure({ x: a.x - 30, y: a.y }, { x: b.x - 30, y: b.y }, '±1 CM', 1, COL.RED);
      },
    };
  },
});
