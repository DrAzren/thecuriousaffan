// THE CURIOUS AFFAN — Episode 076: "Kenapa Zirafah Berleher Panjang?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildZoo, A_ZOO, GIR, TREE } from './worlds.js';

const OUTRO = 48.21;
const zoo = buildZoo();
const GOLD = { top: '#fff6d0', bot: '#ffb02e' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const g = zoo.gir;
    const affHead = () => zoo.aff.parts.head.getWorldPosition(V());
    const girHead = () => g.userData.head.getWorldPosition(V());
    const zooSet = (t, p = {}, gp = {}) => {
      g.userData.set(t, gp);
      const a = zoo.aff;
      a.root.position.copy(A_ZOO);
      a.pose({ yaw: 0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const WIDE = [[1.0, 7.5, 30], [1.0, 7.4, 0]];
    // an X-ray inset of our own neck: 7 small bones in a circle
    const neckInset = (t, a, b, x, y) => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const G = K.ov.g;
      G.save();
      G.globalAlpha = q.o;
      G.translate(x, y);
      G.scale(q.s, q.s);
      G.fillStyle = '#17256b';
      G.strokeStyle = '#ffffff';
      G.lineWidth = 10;
      G.beginPath();
      G.arc(0, 0, 150, 0, Math.PI * 2);
      G.fill();
      G.stroke();
      for (let i = 0; i < 7; i++) {
        const k = clamp((t - a - 0.2 - i * 0.08) / 0.2);
        G.fillStyle = `rgba(255,255,255,${k})`;
        G.beginPath();
        G.roundRect(-40, -105 + i * 30, 80, 22, 10);
        G.fill();
      }
      G.fillStyle = '#ffcf33';
      G.font = '800 34px "Baloo 2"';
      G.textAlign = 'center';
      G.fillText('LEHER KITA', 0, 150 + 44);
      G.restore();
    };
    return [
      // S1 — the zoo: Affan by the fence, the giraffe behind
      [0, 2.22, (t) => {
        zooSet(t, { talk: 0, headPitch: -0.2, smile: 1 });
        camMove(t, 0, 2.22, [A_ZOO.x - 1.0, 4.5, A_ZOO.z + 9.0], [A_ZOO.x - 1.5, 4.5, 0], [A_ZOO.x - 0.8, 4.2, A_ZOO.z + 8.0], [A_ZOO.x - 1.5, 4.4, 0], 52);
        K.epTag(t, 76);
        return zoo;
      }],
      // S2 — "Papa! Di zoo, zirafah tinggi sangat,"
      [2.22, 5.88, (t) => {
        const up = K.sm(3.3, 3.8, t);
        zooSet(t, { brow: 0.6, smile: 1, headPitch: -0.45 * up, lookY: 0.6 * up, armR: { reach: [-0.45, lerp(0.8, 1.7, up), lerp(0.6, 0.4, up)], pole: [-1, -0.4, -0.3], point: up } });
        if (t < 3.3) close(4.0);
        else camMove(t, 3.3, 5.88, [A_ZOO.x + 1.5, 2.0, A_ZOO.z + 5], [A_ZOO.x - 1.5, 5.0, -1], [A_ZOO.x + 1.8, 1.4, A_ZOO.z + 5.5], [GIR.x + 3, 12.5, -1], 55);
        K.papa(t, 2.24, 3.25);
        K.pinTag('zir', 'ZIRAFAH', scr(girHead().add(V(0, 1.6, 0))), t, 4.16, 5.86, { bg: '#d8a020', pointer: 'down' }, -40);
        K.bubble('tinggi', 'TINGGI SANGAT!', t, 4.5, 5.86, 1200, 120, GOLD);
        return zoo;
      }],
      // S3 — "lehernya panjang betul!"
      [5.88, 7.82, (t) => {
        zooSet(t, { headPitch: -0.45, lookY: 0.6 }, { chew: 1 });
        const a = g.localToWorld(V(2.0, 8.0, 0)), b = girHead();
        camMove(t, 5.88, 7.82, [a.x + 3, a.y - 1, 12], [a.x + 0.5, a.y + 1, -1], [b.x + 2.5, b.y - 2, 12], [b.x, b.y - 1, -1], 50);
        K.bubble('leher', 'LEHER PANJANG\nBETUL!', t, 5.92, 7.8, 1200, 112, GOLD);
        return zoo;
      }],
      // S4 — "Kenapa zirafah berleher panjang?"
      [7.82, 9.96, (t) => {
        zooSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 7.86, 9.94);
        K.bubble('kenapa', 'KENAPA LEHER\nZIRAFAH PANJANG?', t, 7.9, 9.94, 430, 96, GOLD);
        return zoo;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [9.96, 11.78, (t) => {
        const up = keys(t, [[9.98, 0], [10.2, 1], [11.0, 1], [11.3, 0.6]], easeOut);
        zooSet(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(11.0, 11.78, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(ah.clone().add(V(0, 6, 2)), k), ah.clone().add(V(0, -0.6, 0)).lerp(ah.clone().add(V(-3, 12, -6)), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(10.05, 11.7, t));
        K.flash(inv(11.4, 11.78, t) ** 2, '255,248,230');
        return zoo;
      }],
      // S6 — "Zirafah ialah haiwan paling tinggi di dunia. Lehernya saja boleh sepanjang dua meter!"
      [11.78, 18.56, (t) => {
        zooSet(t, { headPitch: -0.45, lookY: 0.6, smile: 1 }, { chew: 0.5 });
        camMove(t, 11.78, 18.56, ...WIDE, [0.8, 8.0, 28], [0.8, 7.8, 0], 52);
        K.flash(1 - inv(11.78, 12.1, t));
        const foot = scr(V(GIR.x - 3.6, 0, GIR.z)), top = scr(V(GIR.x - 3.6, 15.3, GIR.z));
        K.measure(foot, top, 'PALING TINGGI!', easeOut(inv(13.0, 14.4, t)), '#d8a020');
        const a = scr(g.localToWorld(V(2.0, 8.0, 1.2))), b = scr(g.localToWorld(V(4.2, 13.6, 1.2)));
        K.measure({ x: a.x + 80, y: a.y }, { x: b.x + 80, y: b.y }, 'LEHER ± 2 METER', easeOut(inv(16.6, 17.6, t)), COL.ORANGE);
        return zoo;
      }],
      // S7 — "Leher panjang bantu zirafah makan daun di puncak pokok, yang haiwan lain tak sampai!"
      [18.56, 24.42, (t) => {
        const L = keys(t, [[19.6, 0], [20.2, 1.2], [21.6, 1.2], [22.0, 0.3], [22.8, 1.1], [24.0, 1.1]]);
        zooSet(t, { headPitch: -0.45, lookY: 0.6 }, { tongue: L, chew: 1 });
        const h = girHead();
        camMove(t, 18.56, 24.42, [h.x + 1.5, h.y - 3.5, 15], [h.x + 0.4, h.y - 2.0, -1.5], [h.x + 2.0, h.y - 5.5, 19], [h.x + 0.2, h.y - 5.0, -1.5], 52);
        K.flash(1 - inv(18.56, 18.85, t));
        K.pinTag('daun', 'DAUN DI PUNCAK POKOK', scr(V(TREE.x + 1, 14.4, TREE.z)), t, 20.34, 22.3, { bg: COL.GREEN, pointer: 'down' }, -40);
        K.pinTag('lain', 'HAIWAN LAIN TAK SAMPAI!', scr(zoo.deer.position.clone().add(V(1, 3.4, 0))), t, 22.32, 24.4, { bg: COL.RED, pointer: 'down' }, -30);
        return zoo;
      }],
      // S8 — "Tapi tulang lehernya cuma tujuh ruas,"
      [24.42, 27.26, (t) => {
        zooSet(t, {}, { xray: K.sm(24.6, 25.2, t) });
        const a = g.localToWorld(V(3.0, 10.8, 0));
        lookCam(V(a.x + 1.5, a.y - 0.5, 15), V(a.x, a.y, 0), 50);
        K.flash(1 - inv(24.42, 24.7, t), '200,230,255');
        K.topTag('xray', 'X-RAY LEHER ZIRAFAH', t, 24.46, 27.24, COL.BLUE);
        g.userData.bones.forEach((b, i) => {
          const q = K.pop(t, 26.0 + i * 0.12, 27.24);
          if (q.o > 0) {
            const p = scr(b.getWorldPosition(V()).add(V(-1.0, 0, 0)));
            K.ov.tag('b' + i, String(i + 1), { x: p.x, y: p.y, o: q.o, s: q.s * 0.75 }, { bg: COL.ORANGE, small: true });
          }
        });
        K.bubble('tujuh', 'CUMA 7 RUAS!', t, 26.16, 27.24, 1200, 120, GOLD);
        return zoo;
      }],
      // S9 — "sama macam kita!"
      [27.26, 28.3, (t) => {
        zooSet(t, { smile: 1, brow: 0.6, headPitch: -0.1 }, { xray: 1 });
        close(4.4);
        neckInset(t, 27.28, 28.28, 790, 1050);
        K.bubble('sama', 'SAMA MACAM KITA!', t, 27.3, 28.28, 430, 110, GOLD);
        return zoo;
      }],
      // S10 — "Cuma setiap tulangnya sangat panjang."
      [28.3, 31.76, (t) => {
        zooSet(t, {}, { xray: 1 });
        const b = g.userData.bones[3];
        const p = b.getWorldPosition(V());
        camMove(t, 28.3, 31.76, [p.x + 1.2, p.y - 0.3, 9], [p.x, p.y, 0], [p.x + 1.0, p.y - 0.2, 7.5], [p.x, p.y, 0], 50);
        const a1 = scr(b.localToWorld(V(0.6, -0.55, 0))), b1 = scr(b.localToWorld(V(0.6, 0.55, 0)));
        K.measure(a1, b1, 'PANJANG!', easeOut(inv(29.4, 30.4, t)), COL.ORANGE);
        K.topTag('panjang', 'SETIAP TULANG SANGAT PANJANG', t, 29.2, 31.74, COL.BLUE);
        return zoo;
      }],
      // S11 — "Tahu tak? Lidah zirafah warna ungu gelap, dan panjangnya hampir setengah meter!"
      [31.76, 38.08, (t) => {
        const L = keys(t, [[32.6, 0], [33.4, 1.6], [37.0, 1.6], [38.0, 1.2]], easeOut);
        zooSet(t, {}, { tongue: L, chew: 0.3 });
        const h = girHead();
        lookCam(V(h.x + 1.5, h.y - 1.2, 6.5), V(h.x + 1.0, h.y - 0.6, -1), 50);
        K.flash(1 - inv(31.76, 32.05, t));
        K.topTag('tahu', 'TAHU TAK?', t, 31.8, 32.78, COL.ORANGE);
        K.pinTag('ungu', 'LIDAH UNGU GELAP', scr(g.userData.tongue.localToWorld(V(1.2, 0, 0))), t, 33.66, 38.06, { bg: COL.PURPLE, pointer: 'up' }, 90);
        const a = scr(g.userData.tongue.localToWorld(V(0.2, 0.35, 0))), b = scr(g.userData.tongue.localToWorld(V(1.85, 0.35, 0)));
        K.measure({ x: a.x, y: a.y - 70 }, { x: b.x, y: b.y - 70 }, 'HAMPIR ½ METER', easeOut(inv(36.1, 37.0, t)), COL.PURPLE);
        return zoo;
      }],
      // S12 — "Waaah, rupanya leher panjang bantu zirafah cari makan!"
      [38.08, 42.28, (t) => {
        const w = keys(t, [[38.1, 0], [38.3, 1], [38.8, 1], [39.0, 0]]);
        zooSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 39.0 ? POSES.thumbsUpR : {}) }, { chew: 1, tongue: 0.6 });
        if (t < 39.0) close(4.0);
        else camMove(t, 39.0, 42.28, [A_ZOO.x - 0.5, 5.0, A_ZOO.z + 10.5], [A_ZOO.x - 2.0, 6.5, 0], [A_ZOO.x - 0.4, 5.2, A_ZOO.z + 9.5], [A_ZOO.x - 2.0, 7.0, 0], 54);
        K.flash(1 - inv(38.08, 38.4, t));
        K.bubble('waah', 'WAAAH!', t, 38.12, 38.98, 430, 140);
        K.bubble('cari', 'LEHER PANJANG\nBANTU CARI MAKAN!', t, 39.4, 42.26, 330, 96, GOLD);
        return zoo;
      }],
      // S13 — "Bila ke zoo, jangan bagi haiwan makan sesuka hati, ya."
      [42.28, 45.98, (t) => {
        zooSet(t, { yaw: -0.5, smile: 0.8, brow: 0.3, armR: { reach: [-0.55, 1.0, 0.55], pole: [-1, -0.4, -0.3], point: 1 } });
        const s = zoo.sign.position;
        lookCam(V((s.x + A_ZOO.x) / 2 + 0.3, 3.2, A_ZOO.z + 9.5), V((s.x + A_ZOO.x) / 2, 2.4, A_ZOO.z - 0.5), 56);
        K.tagAt('jangan', 'JANGAN BERI MAKAN HAIWAN SESUKA HATI', K.W / 2, 360, t, 42.3, 45.96, COL.RED, true);
        return zoo;
      }],
      // S14 — "Apa lagi kita nak belajar lepas ni?"
      [45.98, OUTRO, (t) => {
        zooSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 46.02, OUTRO - 0.05, [[46.06, -260, -100, '#ffcf33', -12], [46.36, 250, -160, '#3fa2ff', 10], [46.66, 300, 60, '#ffcf33', 14]]);
        return zoo;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    zoo.gir.userData.set(1, { tongue: 1.2 });
    const a = zoo.aff;
    a.root.position.copy(A_ZOO);
    a.pose({ yaw: 0, headPitch: -0.4, lookY: 0.6, smile: 1, brow: 0.6, wow: 0.4, armR: { reach: [-0.45, 1.7, 0.4], pole: [-1, -0.4, -0.3], point: 1 } });
    a.root.updateMatrixWorld(true);
    K.lookCam(V(A_ZOO.x + 0.6, 1.6, A_ZOO.z + 6.5), V(A_ZOO.x - 2.2, 9.0, 0), 58);
    return { world: zoo, badge: 'EPISOD 76', title: 'KENAPA LEHER', title2: 'ZIRAFAH PANJANG?', style2: GOLD, size2: 104, y: 260 };
  },
});
