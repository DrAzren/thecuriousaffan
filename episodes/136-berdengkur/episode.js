// THE CURIOUS AFFAN — Episode 136: "Kenapa Kita Berdengkur?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBedroom136, buildThroat, A_BR } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const room = buildBedroom136();
const th = buildThroat();
const BED_CAM = { x: -0.4, z: -0.4 };
const NIGHT = { top: '#ffffff', bot: '#7a5cf0' };
// Affan covers his ears with both hands
const EARS = {
  armL: { reach: [0.78, 1.62, 0.12], pole: [1, -0.6, 0.2] },
  armR: { reach: [-0.78, 1.62, 0.12], pole: [-1, -0.6, 0.2] },
};

// "KRRROK!" shaking out of a snoring mouth (screen point p)
function krrrok(K, p, t, k, size = 96, dx = 90, dy = -120) {
  if (k <= 0.01) return;
  const pulse = Math.max(0, Math.sin(t * 4.4));
  K.ov.html('krrrok', `<div style="font:800 ${size}px 'Baloo 2';color:#ffcf33;-webkit-text-stroke:12px #4a2a8a;paint-order:stroke;white-space:nowrap">KRRROK!</div>`,
    { x: K.clamp(p.x + dx + 6 * Math.sin(t * 61), 260, 820), y: p.y + dy + 4 * Math.sin(t * 53), o: k * (0.55 + 0.45 * pulse), s: 0.82 + 0.28 * pulse, r: -8 + 4 * Math.sin(t * 37) });
}
// three soft Zs drifting up from a screen point
function zzz(K, p, t, a, b, col = '#cfe0ff') {
  if (t < a || t > b) return;
  for (let i = 0; i < 3; i++) {
    const u = ((t - a) * 0.4 + i / 3) % 1;
    const o = Math.sin(u * Math.PI) * K.clamp((t - a) / 0.4) * K.clamp((b - t) / 0.3);
    K.ov.html('z' + i, `<div style="font:800 ${56 + i * 16}px 'Baloo 2';color:${col};-webkit-text-stroke:6px #17256b;paint-order:stroke">Z</div>`, { x: p.x + 40 + u * 110 + i * 18, y: p.y - 40 - u * 200, o, s: 0.8 + u * 0.4, r: -10 + i * 8 });
  }
}
// wavy "vibrating" lines either side of a screen point
function wiggle(K, p, t, k, spread = 120) {
  if (k <= 0.01) return;
  const g = K.ov.g;
  g.save();
  g.globalAlpha = k;
  g.lineCap = 'round';
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      const x0 = p.x + s * (spread + i * 46);
      for (const [col, lw] of [['#ffffff', 16], [COL.ORANGE, 8]]) {
        g.strokeStyle = col;
        g.lineWidth = lw;
        g.beginPath();
        for (let j = 0; j <= 20; j++) {
          const y = p.y - 80 + j * 8;
          const x = x0 + Math.sin(j * 1.3 + t * 40 + i) * 12;
          if (j) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.stroke();
      }
    }
  }
  g.restore();
}
// sound waves rolling out of a screen point towards +x
function waves(K, p, t, k, max = 420) {
  if (k <= 0.01) return;
  const g = K.ov.g;
  g.save();
  g.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const u = (t * 1.1 + i / 4) % 1;
    const r = 50 + u * max;
    g.globalAlpha = k * Math.sin(u * Math.PI);
    for (const [col, lw] of [['#ffffff', 22], ['#ffcf33', 12]]) {
      g.strokeStyle = col;
      g.lineWidth = lw;
      g.beginPath();
      g.arc(p.x, p.y, r, -0.62, 0.62);
      g.stroke();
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
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, keys } = K;
    const A = A_BR;
    const kit = affanKit(K, room, A, -0.25);
    const o = {
      num: 136, world: room, style: NIGHT, head: kit.head,
      set: (t, p = {}) => {
        room.setAtuk(t, { side: t > T.tahu[0] ? 1 : 0, snore: t > T.tahu[0] ? 0 : 0.6 });
        room.aff.root.visible = true;
        kit.set(t, p);
      },
      close: kit.close,
      wide: (t, a, b) => camMove(t, a, b, [1.2, 5.4, 7.0], [0.4, 1.2, -1.2], [1.1, 5.0, 6.1], [0.4, 1.2, -1.2], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA KITA\nBERDENGKUR?', 104], jom: T.jom,
      zoom: () => [kit.head().add(V(-2.2, -0.4, 0.9)), room.atukHead()],
    });
    // whole-head cut-away camera, and a closer one on the throat
    const headCam = [V(0.2, -0.3, 13.2), V(0.2, -0.6, 0)];
    const throatCam = [V(0.1, -0.9, 7.6), V(0.1, -1.0, 0)];
    const camLerp = (k, a, b, fov = 50) => lookCam(a[0].clone().lerp(b[0], k), a[1].clone().lerp(b[1], k), fov);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Atuk tidur, bunyi krrrok kuat sangat!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const loud = t > T.krrrok - 0.1;
        room.setAtuk(t, { side: 0, snore: loud ? 1 : 0.5 });
        room.aff.root.visible = true;
        const ears = easeOut(inv(T.krrrok - 0.1, T.krrrok + 0.25, t));
        kit.set(t, { ...(ears > 0.5 ? EARS : {}), brow: ears > 0.5 ? -0.5 : 0.3, smile: ears > 0.5 ? 0.15 : 0.8, wow: ears > 0.5 ? 0.0 : 0, talk: 0 });
        const k = easeInOut(inv(T.hook[0], T.q[0], t));
        camMove(t, T.hook[0], T.q[0], [1.5, 5.0, 4.9], [0.8, 1.2, -1.3], [1.4, 4.6, 4.3], [0.8, 1.25, -1.3], 50);
        void k;
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        const m = scr(room.mouth());
        if (!loud) zzz(K, m, t, T.hook[0], T.krrrok - 0.05);
        krrrok(K, m, t, easeOut(inv(T.krrrok - 0.1, T.krrrok + 0.15, t)), 104, 40, -150);
        K.topTag('atuk', 'ATUK TIDUR 😴', t, T.hook[0] + 0.1, T.kuat - 0.06, COL.PURPLE);
        K.topTag('kuat', 'KUAT SANGAT! 🔊', t, T.kuat, T.q[0] - 0.06, COL.ORANGE);
        return room;
      }],
      ...intro.slice(2).map(asShot),
      // "Bila kita tidur, otot di tekak menjadi lembut dan kendur."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const soft = easeInOut(inv(T.lembut - 0.2, T.kendur + 0.4, t));
        th.set(t, { soft, glowK: easeOut(inv(T.otot - 0.1, T.otot + 0.3, t)) * (1 - 0.5 * soft) });
        camLerp(easeInOut(inv(T.otot - 0.3, T.tekak + 0.5, t)), headCam, throatCam, 50);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('tidur', 'BILA KITA TIDUR 😴', t, T.s1[0] + 0.1, T.otot - 0.06, COL.PURPLE);
        K.topTag('otot', 'OTOT TEKAK 💪', t, T.otot, T.lembut - 0.06, COL.RED);
        K.topTag('kendur', 'LEMBUT DAN KENDUR', t, T.lembut, T.s2[0] - 0.06, COL.PINK);
        K.pinTag('ototP', 'OTOT TEKAK', scr(th.throat().add(V(-1.1, 0.1, 0))), t, T.tekak, T.s2[0] - 0.06, { bg: COL.RED }, 0);
        return th;
      }],
      // "Saluran udara jadi sempit, dan udara yang lalu buat tisu lembut di tekak bergetar!"
      [T.s2[0] - 0.04, T.s3[0] - 0.04, (t) => {
        const narrow = easeInOut(inv(T.sempit - 0.3, T.sempit + 0.5, t));
        const flutter = easeOut(inv(T.tisu - 0.2, T.tisu + 0.3, t));
        th.set(t, { soft: 1, narrow, flutter });
        camMove(t, T.s2[0], T.s3[0], [0.1, -0.9, 7.6], [0.1, -1.0, 0], [-0.1, -0.85, 6.4], [-0.1, -0.9, 0], 50);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('saluran', 'SALURAN UDARA 💨', t, T.s2[0] + 0.05, T.sempit - 0.06, COL.BLUE);
        K.topTag('sempit', 'JADI SEMPIT!', t, T.sempit, T.udara2 - 0.06, COL.ORANGE);
        K.topTag('lalu', 'UDARA LALU 💨', t, T.udara2, T.bergetar - 0.06, COL.BLUE);
        K.topTag('getar', 'BERGETAR! 〰️', t, T.bergetar, T.s3[0] - 0.06, COL.ORANGE);
        K.pinTag('tisu', 'TISU LEMBUT', scr(th.flapTip().add(V(1.15, -0.25, 0))), t, T.tisu, T.s3[0] - 0.06, { bg: COL.PINK }, 0);
        const ptS = scr(th.throat());
        const ar = easeOut(inv(T.sempit - 0.25, T.sempit + 0.3, t)) * (1 - inv(T.udara2 + 0.6, T.udara2 + 0.9, t));
        K.arrow({ x: ptS.x - 270, y: ptS.y }, { x: ptS.x - 70, y: ptS.y }, ar, COL.ORANGE);
        K.arrow({ x: ptS.x + 270, y: ptS.y }, { x: ptS.x + 70, y: ptS.y }, ar, COL.ORANGE);
        K.pinTag('udara', 'SALURAN UDARA', scr(th.airTop()), t, T.s2[0] + 0.3, T.tisu - 0.06, { bg: COL.BLUE }, -90);
        void ptS;
        wiggle(K, scr(th.flapTip()), t, flutter, 90);
        return th;
      }],
      // "Getaran itu berbunyi kuat. Itulah dengkur!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        th.set(t, { soft: 1, narrow: 1, flutter: 1 });
        const k = easeInOut(inv(T.s3[0], T.berbunyi + 0.4, t));
        camLerp(k, [V(-0.1, -0.85, 6.4), V(-0.1, -0.9, 0)], [V(1.6, -0.6, 12.6), V(1.6, -0.6, 0)], 50);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        wiggle(K, scr(th.flapTip()), t, 1 - k, 90);
        const loud = easeOut(inv(T.berbunyi - 0.2, T.berbunyi + 0.3, t));
        waves(K, scr(th.mouth().add(V(0.3, 0.2, 0))), t, loud, 380);
        krrrok(K, scr(th.mouth()), t, loud, 96, 120, -330);
        K.topTag('getaran', 'GETARAN 〰️', t, T.s3[0] + 0.05, T.berbunyi - 0.06, COL.ORANGE);
        K.topTag('bunyi', 'BERBUNYI KUAT! 🔊', t, T.berbunyi, T.itulah - 0.06, COL.RED);
        K.bubble('dengkur', 'ITULAH\nDENGKUR!', t, T.itulah, T.tahu[0] - 0.06, 470, 120, NIGHT);
        return th;
      }],
      // "Tahu tak? Tidur mengiring boleh kurangkan dengkur!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const side = easeInOut(inv(T.mengiring - 0.2, T.mengiring + 0.7, t));
        room.setAtuk(t, { side, snore: 1 - side });
        kit.set(t, { smile: 1, brow: 0.4, talk: 0 });
        room.aff.root.visible = false;
        camMove(t, T.tahu[0], T.waah, [4.4, 3.0, 0.7], [0.0, 1.35, -1.4], [3.9, 2.8, 0.4], [0.0, 1.35, -1.45], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        const m = scr(room.mouth());
        krrrok(K, m, t, (1 - side) * (t < T.mengiring + 0.3 ? 1 : 0), 84, 40, -140);
        zzz(K, scr(room.atukHead().add(V(0, 0.75, 0))), t, T.mengiring + 0.6, T.waah - 0.06);
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.mengiring - 0.3, COL.ORANGE);
        K.topTag('iring', 'TIDUR MENGIRING 🛏️', t, T.mengiring - 0.25, T.kurangkan - 0.06, COL.GREEN);
        K.topTag('kurang', 'DENGKUR BERKURANG 🤫', t, T.kurangkan, T.waah - 0.06, COL.TEAL);
        return room;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'DENGKUR IALAH BUNYI\nTEKAK YANG BERGETAR!', 84],
        tip: [T.tip, 'TIDUR AWAL SETIAP MALAM, YA!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const kit = affanKit(K, room, A_BR, -0.25);
    room.setAtuk(4.9, { side: 0, snore: 1 });
    kit.set(4.9, { ...EARS, brow: -0.5, smile: 0.15, talk: 0 });
    K.lookCam(V(1.4, 4.3, 3.2), V(0.9, 1.7, -1.0), 50);
    return {
      world: room, badge: 'EPISOD 136', title: 'KENAPA KITA', title2: 'BERDENGKUR?', style2: NIGHT, size1: 104, size2: 120, y: 250, logoY: 1640,
      after: (K2) => krrrok(K2, K2.scr(room.mouth()), 0.36, 1, 110, 10, -250),
    };
  },
});
