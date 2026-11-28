// THE CURIOUS AFFAN — Episode 081: "Kenapa Durian Berbau Kuat?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen81, buildSmell, buildForest, buildSigns, DURIAN_AT, AFF_POS, MAMA_POS, ISLAND_TOP, TREE_AT, FALLEN, SPROUT } from './worlds.js';

const OUTRO = 48.53;
const kit = buildKitchen81();
const sm8 = buildSmell();
const fr = buildForest();
const sg = buildSigns();
const DUR = { top: '#fbffe0', bot: '#9ac43a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const AFF_YAW = Math.atan2(DURIAN_AT.x - AFF_POS.x, DURIAN_AT.z - AFF_POS.z);
    const YAW_CAM = Math.atan2(0.4, 1);
    const affHead = () => kit.aff.parts.head.getWorldPosition(V());
    const affFront = (d, side) => affHead().add(V(0.35 + side * 0.2, 0.1, d));
    const kitSet = (t, p = {}, open = 1, glass = false) => {
      kit.durian.userData.setOpen(open);
      const m = kit.mama;
      m.root.position.copy(MAMA_POS);
      m.pose({ yaw: 0.3, lean: 0.1, blink: blinkAt(t, 5), smile: 1, brow: 0.2 });
      m.root.updateMatrixWorld(true);
      const a = kit.aff;
      a.root.position.copy(AFF_POS);
      a.pose({ yaw: AFF_YAW, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      kit.glass.visible = glass;
      if (glass) kit.glass.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0, 0.08, 0.04));
    };
    const close = (d = 2.4, side = 0.6) => lookCam(affFront(d, side), affHead().add(V(0, -0.15, 0)), 46);
    // green smell waves rising from a screen point
    const smell = (t, p, k, n = 5, spread = 120, rise = 360) => {
      if (k <= 0.01 || !p.visible) return;
      const g = K.ov.g;
      g.save();
      g.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const u = (t * 0.45 + i / n) % 1;
        const x0 = p.x + (i - (n - 1) / 2) * (spread / n) * 2;
        g.globalAlpha = k * Math.sin(u * Math.PI);
        for (const [c, w] of [['#ffffff', 16], ['#8ac43a', 9]]) {
          g.strokeStyle = c;
          g.lineWidth = w;
          g.beginPath();
          for (let j = 0; j <= 12; j++) {
            const yy = p.y - u * rise - j * 10;
            const xx = x0 + Math.sin(j * 0.8 + t * 4 + i) * 16;
            if (j === 0) g.moveTo(xx, yy);
            else g.lineTo(xx, yy);
          }
          g.stroke();
        }
      }
      g.restore();
    };
    const PINCH = { armR: { reach: [-0.05, 1.42, 0.62], pole: [-1, -0.6, -0.2], wx: -0.3 } };
    return [
      // S1 — the kitchen: a durian on the island, Affan on his stool, Mama
      [0, 2.14, (t) => {
        kitSet(t, { yaw: YAW_CAM, talk: 0, smile: 1 }, 0);
        camMove(t, 0, 2.14, [2.6, 2.3, 2.6], [1.25, 1.55, -0.6], [2.3, 2.2, 2.1], [1.25, 1.55, -0.6], 50);
        K.epTag(t, 81);
        return kit;
      }],
      // S2 — "Papa! Papa buka durian,"
      [2.14, 4.56, (t) => {
        const open = K.sm(3.4, 3.9, t);
        kitSet(t, { brow: 0.5, smile: 1, wow: 0.4 * open, talk: open > 0.5 ? 0 : K.talk(t) }, open);
        if (t < 3.0) close(2.4, 0.6);
        else lookCam(DURIAN_AT.clone().add(V(0.9, 0.7, 1.6)), DURIAN_AT.clone().add(V(0, 0.05, 0)), 46);
        K.papa(t, 2.16, 2.98);
        K.pinTag('buka', 'DURIAN DIBUKA!', scr(DURIAN_AT.clone().add(V(0, 0.5, 0))), t, 3.64, 4.54, { bg: '#8ab030', pointer: 'down' }, -50);
        smell(t, scr(DURIAN_AT.clone().add(V(0, 0.4, 0))), K.sm(3.9, 4.3, t));
        return kit;
      }],
      // S3 — "satu rumah bau durian!"
      [4.56, 6.5, (t) => {
        kitSet(t, { yaw: YAW_CAM, ...PINCH, brow: -0.6, smile: 0.2, talk: 0, blink: 0.4 }, 1);
        lookCam(V(2.7, 2.4, 2.6), V(1.2, 1.6, -0.6), 54);
        smell(t, scr(DURIAN_AT.clone().add(V(0, 0.4, 0))), 1, 9, 360, 700);
        K.bubble('rumah', 'SATU RUMAH\nBAU DURIAN!', t, 5.1, 6.48, 430, 112, DUR);
        return kit;
      }],
      // S4 — "Kenapa durian berbau kuat sangat?"
      [6.5, 8.68, (t) => {
        kitSet(t, { yaw: YAW_CAM, ...POSES.thinkR, brow: -0.3, smile: 0.5 }, 1);
        close(2.4, 0.6);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.52, 8.66);
        K.bubble('kenapa', 'KENAPA DURIAN\nBERBAU KUAT?', t, 6.56, 8.66, 430, 106, DUR);
        return kit;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [8.68, 10.56, (t) => {
        const up = keys(t, [[8.7, 0], [8.95, 1], [9.7, 1], [10.0, 0.6]], easeOut);
        kitSet(t, { yaw: YAW_CAM, smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } }, 1);
        const ah = affHead();
        const k = easeIn(inv(9.8, 10.56, t));
        lookCam(affFront(2.4, 0.6).lerp(DURIAN_AT.clone().add(V(0, 0.2, 0.4)), k), ah.clone().add(V(0, -0.15, 0)).lerp(DURIAN_AT, k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.8, 10.45, t));
        K.flash(inv(10.2, 10.56, t) ** 2, '248,255,220');
        return kit;
      }],
      // S6 — "Isi durian ada banyak bahan kimia kecil yang mudah terbang ke udara. Saintis jumpa berpuluh-puluh jenis bau!"
      [10.56, 18.7, (t) => {
        sm8.set(t, K.sm(11.6, 12.2, t));
        camMove(t, 10.56, 18.7, [0, 3.4, 10.5], [0, 3.2, 0], [0, 5.6, 13], [0, 5.8, 0], 50);
        K.flash(1 - inv(10.56, 10.9, t));
        K.pinTag('isi', 'ISI DURIAN', scr(V(0, 3.0, 1.4)), t, 10.6, 11.7, { bg: '#d8a020', pointer: 'down' }, -80);
        K.topTag('kimia', 'BAHAN KIMIA KECIL', t, 11.78, 14.1, COL.PURPLE);
        K.topTag('terbang', 'MUDAH TERBANG KE UDARA', t, 14.16, 16.45, COL.BLUE);
        K.bubble('puluh', 'BERPULUH-PULUH\nJENIS BAU!', t, 16.52, 18.68, 1200, 104, DUR);
        return sm8;
      }],
      // S7 — "Ada bau macam bawang, ada bau macam keju, ada bau manis macam buah!"
      [18.7, 23.9, (t) => {
        sm8.set(t, 1, [easeOut(inv(19.4, 19.8, t)), easeOut(inv(21.1, 21.5, t)), easeOut(inv(22.3, 22.7, t))]);
        lookCam(V(0, 6.4, 13), V(0, 6.2, 0), 50);
        ['BAWANG', 'KEJU', 'BUAH MANIS'].forEach((n, i) => {
          const p = scr(V(-2.4 + i * 2.4, 8.6, 1.5));
          const q = K.pop(t, [19.46, 21.12, 22.34][i], 23.88);
          if (q.o > 0) K.ov.tag('f' + i, n, { x: p.x, y: p.y - (i % 2) * 70, o: q.o, s: q.s * 0.85 }, { bg: [COL.PURPLE, '#d8a020', COL.PINK][i], small: true });
        });
        return sm8;
      }],
      // S8 — "Bau kuat ni panggil haiwan dari jauh di hutan. Haiwan makan durian,"
      [23.9, 29.44, (t) => {
        const e = fr.ele;
        const walk = K.sm(24.4, 27.0, t);
        e.position.set(lerp(18, 4.4, walk), 0, 1.6);
        e.rotation.y = Math.PI;
        e.userData.setTrunk(t, 'down', t > 27.2 ? 'curl' : 'reach', t > 27.2 ? K.sm(27.4, 28.0, t) : 0.3, {});
        e.userData.head.rotation.z = 0.15 * Math.sin(t * 3) * (1 - walk) + (t > 27.2 ? 0.1 : 0);
        fr.fallen.visible = t < 28.3;
        e.updateMatrixWorld(true);
        lookCam(V(5, 5.5, 22), V(4, 3.4, 0), 52);
        K.flash(1 - inv(23.9, 24.2, t));
        smell(t, scr(FALLEN), 1, 7, 260, 900);
        K.topTag('panggil', 'BAU KUAT PANGGIL HAIWAN', t, 24.78, 27.2, COL.ORANGE);
        K.pinTag('makan', 'MAKAN DURIAN', scr(FALLEN.clone().add(V(0, 2.5, 0))), t, 27.78, 29.42, { bg: '#8ab030', pointer: 'down' }, -30);
        return fr;
      }],
      // S9 — "lalu bawa bijinya ke tempat lain untuk tumbuh!"
      [29.44, 31.96, (t) => {
        const e = fr.ele;
        e.position.set(SPROUT.x - 6, 0, SPROUT.z - 2.5);
        e.rotation.y = 0.3;
        e.userData.setTrunk(t, 'down', 'down', 0, {});
        e.updateMatrixWorld(true);
        fr.fallen.visible = false;
        const gk = easeOut(inv(29.9, 31.0, t));
        fr.sapling.scale.setScalar(Math.max(0.001, gk * 1.6));
        lookCam(V(SPROUT.x + 1.5, 2.6, SPROUT.z + 7.5), V(SPROUT.x, 1.0, SPROUT.z), 50);
        K.flash(1 - inv(29.44, 29.7, t));
        K.pinTag('biji', 'BIJI DURIAN', scr(SPROUT.clone().add(V(0, 0.2, 0))), t, 29.52, 30.9, { bg: COL.BROWN, pointer: 'down' }, -40);
        K.bubble('tumbuh', 'TUMBUH!', t, 30.96, 31.94, 430, 150, BUB.green);
        return fr;
      }],
      // S10 — "Tahu tak? Sebab baunya kuat, durian tak dibenarkan dibawa masuk ke sesetengah hotel dan kenderaan awam!"
      [31.96, 39.42, (t) => {
        const k = K.sm(35.5, 37.6, t);
        lookCam(V(lerp(-2.8, 3.2, k), 3.6, 11.5), V(lerp(-2.6, 3.4, k), 2.8, 0), 52);
        K.flash(1 - inv(31.96, 32.25, t));
        K.topTag('tahu', 'TAHU TAK?', t, 32.0, 32.84, COL.ORANGE);
        K.topTag('larang', 'DURIAN TAK DIBENARKAN!', t, 34.9, 39.4, COL.RED);
        K.pinTag('hotel', 'SESETENGAH HOTEL', scr(V(-2.0, 4.0, -1.9)), t, 37.2, 39.4, { bg: COL.BLUE, pointer: 'down' }, -30);
        K.pinTag('bas', 'KENDERAAN AWAM', scr(V(4.5, 3.8, 1.5)), t, 37.86, 39.4, { bg: COL.ORANGE, pointer: 'down' }, -30);
        return sg;
      }],
      // S11 — "Waaah, rupanya bau durian bantu pokoknya membiak!"
      [39.42, 43.58, (t) => {
        const w = keys(t, [[39.44, 0], [39.6, 1], [40.1, 1], [40.3, 0]]);
        kitSet(t, { yaw: YAW_CAM, wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 40.3 ? POSES.thumbsUpR : {}) }, 1);
        close(2.6, 0.6);
        K.flash(1 - inv(39.42, 39.7, t));
        K.bubble('waah', 'WAAAH!', t, 39.48, 40.28, 430, 140);
        K.bubble('biak', 'BAU BANTU POKOK\nMEMBIAK!', t, 41.16, 43.56, 430, 104, BUB.green);
        return kit;
      }],
      // S12 — "Makan durian, jangan lupa minum air, ya."
      [43.58, 46.36, (t) => {
        const drink = K.sm(44.9, 45.5, t);
        kitSet(t, { yaw: YAW_CAM, smile: 1, brow: 0.3, headPitch: -0.15 * drink, armR: { reach: [lerp(-0.4, -0.12, drink), lerp(0.75, 1.3, drink), lerp(0.55, 0.62, drink)], pole: [-1, -0.6, -0.3] } }, 1, true);
        close(2.8, 0.6);
        K.tagAt('minum', 'MAKAN DURIAN? MINUM AIR!', K.W / 2, 360, t, 43.6, 46.34, COL.BLUE);
        return kit;
      }],
      // S13 — "Apa lagi kita nak belajar lepas ni?"
      [46.36, OUTRO, (t) => {
        kitSet(t, { yaw: YAW_CAM, ...POSES.thinkR, brow: -0.2, smile: 0.7 }, 1);
        close(2.6, 0.6);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 46.4, OUTRO - 0.05, [[46.46, -260, -40, '#ffcf33', -12], [46.76, 250, -100, '#3fa2ff', 10], [47.06, 300, 120, '#ffcf33', 14]]);
        return kit;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    sm8.set(1.2, 1, [1, 1, 1]);
    K.lookCam(V(0, 5.0, 14), V(0, 4.6, 0), 52);
    return { world: sm8, badge: 'EPISOD 81', title: 'KENAPA DURIAN', title2: 'BERBAU KUAT?', style2: DUR, size1: 104, y: 260 };
  },
});
