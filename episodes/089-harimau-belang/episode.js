// THE CURIOUS AFFAN — Episode 089: "Kenapa Harimau Berbelang?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildJungle, drawStripes, A_STAND } from './worlds.js';

const OUTRO = 44.05;
const room = buildRoom();
const jg = buildJungle();
const TIG = { top: '#fff2d8', bot: '#ff8a1c' };
const JUNGLE = { top: '#f0ffe0', bot: '#5fae4a' };
const READ = { armL: { reach: [0.32, 1.3, 0.8], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.32, 1.3, 0.8], pole: [-1, -0.6, -0.2] }, headPitch: 0.4, lookY: -0.7 };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const roomSet = (t, p = {}, book = false, tilt = 0.45) => {
      const a = room.aff;
      a.root.visible = true;
      a.root.position.copy(A_STAND);
      a.pose({ yaw: 0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      room.book.visible = book;
      if (book) {
        const l = a.parts.arms.L.hand.getWorldPosition(V()), r = a.parts.arms.R.hand.getWorldPosition(V());
        room.book.position.copy(l).add(r).multiplyScalar(0.5).add(V(0, 0.06, 0.02));
        room.book.rotation.set(tilt, 0, 0);
      }
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    // jungle helpers
    const walkTiger = (t, x, z, yaw = Math.PI / 2, sit = 0, green = false) => {
      for (const [c, on] of [[jg.tiger, !green], [jg.tigerG, green]]) {
        c.root.visible = on;
        c.root.position.set(x, 0, z);
        c.root.rotation.set(0, yaw, 0);
        c.pose({ t, sit, walk: sit < 0.5 ? t * 3.2 : null, tail: 0.6, headYaw: 0.1 * Math.sin(t * 0.7), blink: blinkAt(t, 3) });
      }
    };
    const deerAt = (t, on, x = 5.5, z = -1.5) => {
      jg.deer.root.visible = on;
      jg.deer.root.position.set(x, 0, z);
      jg.deer.root.rotation.set(0, -Math.PI / 2 - 0.3, 0);
      jg.deer.head.rotation.set(0.1 * Math.sin(t * 0.8), 0.2 * Math.sin(t * 0.5), 0);
    };
    // a soft vignette for the deer's-eye view
    const vignette = (k) => {
      if (k <= 0.01) return;
      const g = K.ov.g;
      g.save();
      const gr = g.createRadialGradient(K.W / 2, 860, 320, K.W / 2, 860, 980);
      gr.addColorStop(0, 'rgba(10,20,10,0)');
      gr.addColorStop(1, `rgba(10,20,10,${0.85 * k})`);
      g.fillStyle = gr;
      g.fillRect(0, 0, K.W, K.H);
      g.restore();
    };
    // stripe cards
    const card = (t, a, b, x, y, seed, label) => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = q.o;
      g.translate(x, y);
      g.scale(q.s, q.s);
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#17256b';
      g.lineWidth = 10;
      g.beginPath();
      g.roundRect(-140, -190, 280, 380, 30);
      g.fill();
      g.stroke();
      drawStripes(g, -115, -165, 230, 270, seed);
      g.font = '800 40px "Baloo 2"';
      g.textAlign = 'center';
      g.fillStyle = '#17256b';
      g.fillText(label, 0, 160);
      g.restore();
    };
    return [
      // S1 — Affan reads a picture book
      [0, 2.06, (t) => {
        roomSet(t, { ...READ, talk: 0 }, true);
        const ah = affHead();
        lookCam(ah.clone().add(V(0.3, -0.2, 6.4)), ah.clone().add(V(0, -1.0, 0)), 48);
        K.epTag(t, 89);
        return room;
      }],
      // S2 — "Papa! Harimau Malaya dalam buku ni ada belang hitam!"
      [2.06, 6.22, (t) => {
        if (t < 3.1) {
          roomSet(t, { brow: 0.7, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(4.0);
          K.papa(t, 2.12, 3.08);
          return room;
        }
        roomSet(t, READ, true, 1.15);
        room.aff.root.visible = false;
        const b = room.book.position.clone();
        camMove(t, 3.1, 6.22, [b.x, b.y + 1.2, b.z + 2.9], [b.x, b.y, b.z], [b.x, b.y + 1.05, b.z + 2.5], [b.x, b.y, b.z], 46);
        K.flash(1 - inv(3.1, 3.35, t));
        K.bubble('belang', 'BELANG HITAM!', t, 5.14, 6.2, 1180, 120, TIG);
        return room;
      }],
      // S3 — "Kenapa harimau berbelang?"
      [6.22, 8.06, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.24, 8.04);
        K.bubble('kenapa', 'KENAPA HARIMAU\nBERBELANG?', t, 6.28, 8.04, 430, 100, TIG);
        return room;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.06, 9.9, (t) => {
        const up = keys(t, [[8.08, 0], [8.3, 1], [9.1, 1], [9.4, 0.6]], easeOut);
        roomSet(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.1, 9.9, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(ah.clone().add(V(0, 0.2, 1.0)), k), ah.clone().add(V(0, -0.6, 0)).lerp(ah, k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(8.2, 9.8, t));
        K.flash(inv(9.56, 9.9, t) ** 2, '230,255,220');
        return room;
      }],
      // S5 — "Belang membantu harimau menyorok dalam hutan, antara bayang-bayang pokok dan rumput tinggi."
      [9.9, 16.04, (t) => {
        deerAt(t, false);
        const x = lerp(-5, 3.5, inv(9.9, 16.04, t));
        walkTiger(t, x, -0.5);
        camMove(t, 9.9, 16.04, [x - 0.2, 2.2, 9.5], [x + 1.2, 1.6, 0], [x + 0.3, 2.0, 8.5], [x + 1.2, 1.5, 0], 48);
        K.flash(1 - inv(9.9, 10.2, t));
        K.pinTag('harimau', 'HARIMAU', scr(jg.tiger.headWorld().add(V(0, 1.0, 0))), t, 10.9, 12.0, { bg: COL.ORANGE }, -20);
        K.topTag('sorok', 'MENYOROK DALAM HUTAN', t, 11.44, 13.2, COL.GREEN);
        K.topTag('bayang', 'ANTARA BAYANG-BAYANG POKOK', t, 13.22, 14.7, COL.PURPLE);
        K.topTag('rumput', 'DAN RUMPUT TINGGI', t, 14.74, 16.02, COL.GREEN);
        return jg;
      }],
      // S6 — "Rusa dan babi hutan tak nampak warna jingga macam kita. Bagi mereka, harimau nampak hijau, sama warna hutan!"
      [16.04, 23.84, (t) => {
        const deerView = t > 19.68;
        deerAt(t, !deerView);
        walkTiger(t, -1.2 + 0.05 * Math.sin(t * 0.4), -0.6, Math.PI / 2 - 0.3, 0.9, deerView);
        if (!deerView) camMove(t, 16.04, 19.68, [9, 3.2, 7], [1.5, 1.6, -0.8], [8, 3.0, 6], [1.5, 1.6, -0.8], 50);
        else lookCam(V(4.5, 2.6, 2.5), V(-1.2, 1.4, -0.6), 48);
        K.flash(1 - inv(16.04, 16.3, t));
        if (deerView) K.flash(1 - inv(19.68, 19.95, t));
        vignette(deerView ? 1 : 0);
        if (!deerView) K.pinTag('rusa', 'RUSA', scr(jg.deer.head.getWorldPosition(V()).add(V(0, 1.1, 0))), t, 16.06, 19.6, { bg: COL.BROWN }, -20);
        K.topTag('jingga', 'TAK NAMPAK WARNA JINGGA', t, 17.46, 19.6, COL.RED);
        K.topTag('mata', 'PANDANGAN RUSA', t, 19.7, 23.82, COL.BROWN);
        K.bubble('hijau', 'HARIMAU NAMPAK\nHIJAU!', t, 21.2, 22.9, 1200, 100, JUNGLE);
        K.bubble('sama', 'SAMA WARNA\nHUTAN!', t, 23.0, 23.82, 1200, 110, JUNGLE);
        return jg;
      }],
      // S7 — "Setiap harimau ada corak belang yang berbeza, macam cap jari kita!"
      [23.84, 28.0, (t) => {
        deerAt(t, false);
        walkTiger(t, 0, -0.6, 0.35, 1);
        lookCam(V(0.6, 2.4, 7.5), V(0.1, 2.0, 0), 48);
        K.flash(1 - inv(23.84, 24.1, t));
        card(t, 24.3, 27.98, 230, 900, 11, 'HARIMAU A');
        card(t, 24.6, 27.98, 540, 900, 23, 'HARIMAU B');
        card(t, 24.9, 27.98, 850, 900, 37, 'HARIMAU C');
        K.topTag('beza', 'CORAK BELANG BERBEZA', t, 25.1, 27.98, COL.ORANGE);
        K.bubble('cap', 'MACAM CAP JARI!', t, 27.12, 27.98, 1250, 110, TIG);
        return jg;
      }],
      // S8 — "Tahu tak? Harimau Malaya tinggal kurang 150 ekor saja di hutan kita."
      [28.0, 34.34, (t) => {
        deerAt(t, false);
        walkTiger(t, 0, -0.6, 0.35, 1);
        camMove(t, 28.0, 34.34, [0.6, 2.4, 7.5], [0.1, 2.0, 0], [1.6, 3.6, 12], [0.1, 2.4, 0], 48);
        K.flash(1 - inv(28.0, 28.3, t));
        K.topTag('tahu', 'TAHU TAK?', t, 28.04, 29.5, COL.ORANGE);
        K.pinTag('hm', 'HARIMAU MALAYA', scr(jg.tiger.headWorld().add(V(0, 1.0, 0))), t, 29.58, 31.2, { bg: COL.ORANGE }, -20);
        K.bubble('150', 'KURANG\n150 EKOR!', t, 31.34, 34.32, 1200, 120, BUB.red);
        return jg;
      }],
      // S9 — "Waaah, rupanya belang ialah baju penyamar harimau!"
      [34.34, 38.68, (t) => {
        const w = keys(t, [[34.36, 0], [34.56, 1], [35.06, 1], [35.26, 0]]);
        roomSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 35.26 ? POSES.thumbsUpR : {}) });
        close(t < 35.26 ? 4.0 : 4.8);
        K.flash(1 - inv(34.34, 34.62, t));
        K.bubble('waah', 'WAAAH!', t, 34.38, 35.2, 430, 140);
        K.bubble('baju', 'BAJU PENYAMAR\nHARIMAU!', t, 36.66, 38.66, 430, 100, TIG);
        return room;
      }],
      // S10 — "Mari kita sayang dan lindungi harimau Malaya, ya."
      [38.68, 41.9, (t) => {
        roomSet(t, { ...READ, smile: 1, headPitch: 0.1, lookY: 0 }, true);
        const ah = affHead();
        lookCam(ah.clone().add(V(0.3, -0.2, 6.4)), ah.clone().add(V(0, -1.0, 0)), 48);
        K.tagAt('sayang', 'SAYANG & LINDUNGI HARIMAU MALAYA', K.W / 2, 360, t, 38.72, 41.88, COL.GREEN);
        K.hearts(t, K.W / 2, 1100, 38.9, 41.8, 5, 89);
        return room;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [41.9, OUTRO, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 41.94, OUTRO - 0.05, [[42.0, -260, -100, '#ffcf33', -12], [42.3, 250, -160, '#3fa2ff', 10], [42.6, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    jg.deer.root.visible = false;
    jg.tigerG.root.visible = false;
    jg.tiger.root.position.set(0, 0, -0.6);
    jg.tiger.root.rotation.set(0, 0.35, 0);
    jg.tiger.pose({ t: 1, sit: 1, tail: 0.6, headYaw: -0.1, blink: 0 });
    K.lookCam(V(0.6, 2.6, 8.5), V(0.1, 3.0, 0), 48);
    return { world: jg, badge: 'EPISOD 89', title: 'KENAPA HARIMAU', title2: 'BERBELANG?', style2: TIG, size1: 96, size2: 116, y: 250 };
  },
});
