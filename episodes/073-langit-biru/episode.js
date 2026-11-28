// THE CURIOUS AFFAN — Episode 073: "Kenapa Langit Berwarna Biru?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark, buildLightLab, buildAirBox, buildSkyDiagram, A_PK } from './worlds.js';

const OUTRO = 47.35;
const park = buildPark();
const lab = buildLightLab();
const box = buildAirBox();
const dia = buildSkyDiagram();

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, sm, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => park.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const parkAff = (t, p = {}, dusk = 0) => {
      park.setNight(t, dusk);
      const a = park.aff;
      a.root.position.copy(A_PK);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const LOOK_UP = { headPitch: -0.45, lookY: 0.6 };
    return [
      // S1 — Affan in the park, looking up at the sky
      [0, 2.18, (t) => {
        parkAff(t, { talk: 0, ...LOOK_UP, smile: 1 });
        camMove(t, 0, 2.18, [A_PK.x + 1.2, 2.2, A_PK.z + 6.2], [A_PK.x, 1.5, A_PK.z], [A_PK.x + 1.0, 2.0, A_PK.z + 5.2], [A_PK.x, 1.5, A_PK.z], 50);
        K.epTag(t, 73);
        return park;
      }],
      // S2 — "Papa! Tengok langit tu, biru sangat!"
      [2.18, 5.52, (t) => {
        const up = sm(2.9, 3.4, t);
        parkAff(t, { ...LOOK_UP, brow: 0.5, smile: 1, armR: { reach: [-0.45, lerp(0.8, 1.7, up), lerp(0.6, 0.45, up)], pole: [-1, -0.4, -0.3], point: up } });
        if (t < 2.95) close(3.4);
        else camMove(t, 2.95, 5.52, [A_PK.x + 2.6, 0.7, A_PK.z + 4.6], [A_PK.x, 3.0, A_PK.z - 4], [A_PK.x + 2.3, 0.6, A_PK.z + 4.2], [A_PK.x - 0.5, 8, A_PK.z - 12], 55);
        K.papa(t, 2.2, 2.94);
        K.bubble('biru', 'BIRU SANGAT!', t, 4.3, 5.5, 430, 130, BUB.sky);
        return park;
      }],
      // S3 — "Kenapa langit warna biru, bukan merah atau hijau?"
      [5.52, 8.76, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.3);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 5.56, 8.74);
        K.bubble('kenapa', 'KENAPA BIRU?', t, 5.6, 8.74, 430, 120, BUB.sky);
        K.tagAt('merah', 'BUKAN MERAH?', 330, 1180, t, 7.4, 8.74, COL.RED);
        K.tagAt('hijau', 'BUKAN HIJAU?', 750, 1260, t, 8.0, 8.74, COL.GREEN);
        return park;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.76, 10.72, (t) => {
        const up = keys(t, [[8.78, 0], [9.0, 1], [9.8, 1], [10.1, 0.6]], easeOut);
        parkAff(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.9, 10.72, t));
        lookCam(front(3.3).lerp(ah.clone().add(V(0, 6, 2)), k), ah.clone().add(V(0, -0.35, 0)).lerp(ah.clone().add(V(0, 14, -4)), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.85, 10.6, t));
        K.flash(inv(10.35, 10.72, t) ** 2, '236,248,255');
        return park;
      }],
      // S5 — "Cahaya matahari nampak putih, tapi sebenarnya ia campuran semua warna pelangi."
      [10.72, 16.48, (t) => {
        lab.set(easeOut(inv(10.8, 11.9, t)), easeOut(inv(14.3, 15.3, t)));
        lab.prism.rotation.y = 0.25 * Math.sin(t * 0.8);
        camMove(t, 10.72, 16.48, [0.6, 6.0, 17.5], [0, 5.4, 0], [0.4, 5.0, 15.5], [0, 4.6, 0], 50);
        K.flash(1 - inv(10.72, 11.05, t));
        K.pinTag('sun', 'CAHAYA MATAHARI', scr(V(0, 9.5, 0)), t, 10.8, 13.3, { bg: COL.ORANGE, pointer: 'down' }, -120);
        K.pinTag('putih', 'NAMPAK PUTIH', scr(V(0, 6.8, 0)), t, 12.0, 14.3, { bg: '#8a96b0' }, 0);
        K.pinTag('prisma', 'PRISMA', scr(V(1.4, 4.4, 0)), t, 13.4, 16.46, { bg: COL.PURPLE }, 0);
        K.bubble('pelangi', 'SEMUA WARNA\nPELANGI!', t, 15.4, 16.46, 1200, 110, BUB.pink);
        return lab;
      }],
      // S6 — "Bila cahaya masuk ke udara, ia terlanggar zarah udara yang sangat kecil.
      //       Warna biru paling mudah bertaburan ke seluruh langit!"
      [16.48, 25.06, (t) => {
        box.update(t, sm(16.5, 17.2, t), 16.5, { dimWarm: sm(21.5, 22.3, t) });
        camMove(t, 16.48, 25.06, [-1.8, 3.8, 18.5], [-1.6, 3.2, 0], [-1.0, 3.6, 17.0], [-0.9, 3.0, 0], 50);
        K.flash(1 - inv(16.48, 16.8, t));
        K.topTag('masuk', 'CAHAYA MASUK KE UDARA', t, 16.55, 19.2, COL.BLUE);
        K.tagAt('zarah', 'ZARAH UDARA (SANGAT KECIL)', K.W / 2, 330, t, 19.26, 21.5, COL.PURPLE, true);
        K.tagAt('lurus', 'MERAH, KUNING, HIJAU: TERUS LALU', K.W / 2, 330, t, 21.6, 25.04, COL.ORANGE, true);
        K.bubble('tabur', 'BIRU\nBERTABURAN!', t, 23.06, 25.04, 1200, 120, BUB.sky);
        return box;
      }],
      // S7 — "Sebab itu, ke mana pun kita pandang, mata kita nampak biru."
      [25.06, 29.24, (t) => {
        const turn = Math.sin((t - 25.06) * 1.3);
        parkAff(t, { ...LOOK_UP, headYaw: 0.6 * turn, lookX: 0.5 * turn, smile: 1 });
        const ang = lerp(-0.6, 0.9, inv(25.06, 29.24, t));
        const c = A_PK.clone().add(V(Math.sin(ang) * 4.2, 0.4, Math.cos(ang) * 4.2));
        lookCam(c, A_PK.clone().add(V(0, 4.5, 0)), 56);
        K.flash(1 - inv(25.06, 25.35, t));
        K.ov.sparkles(t, { n: 26, seed: 73, y: 260, h: 700, a: inv(25.2, 25.8, t), colors: ['#bfe4ff', '#6cc6ff', '#ffffff'] });
        K.bubble('mana', 'KE MANA PUN\nNAMPAK BIRU!', t, 26.3, 29.22, 1200, 104, BUB.sky);
        return park;
      }],
      // S8 — "Tahu tak? Waktu senja, cahaya kena lalu udara yang lebih jauh."
      [29.24, 34.74, (t) => {
        const a = lerp(Math.PI / 2, 0.06, sm(30.4, 31.8, t));
        dia.set(a, t, { redden: 0.35 * sm(31.9, 33.8, t), scatter: 0.3 * sm(32.0, 33.0, t) });
        if (t < 30.4) lookCam(V(0, 3.6, 25), V(0, 3.4, 0), 50);
        else camMove(t, 30.4, 31.9, [0, 3.6, 25], [0, 3.4, 0], [5.0, 1.8, 29], [5.5, 1.2, 0], 50);
        K.flash(1 - inv(29.24, 29.55, t));
        K.topTag('tahu', 'TAHU TAK?', t, 29.28, 30.5, COL.ORANGE);
        K.topTag('tengah', 'TENGAH HARI: UDARA NIPIS', t, 29.3, 30.5, COL.BLUE, 1260);
        K.topTag('senja', 'WAKTU SENJA', t, 30.56, 34.72, COL.ORANGE);
        const a1 = scr(dia.sun.position.clone().lerp(dia.tgt, 0.62)), b1 = scr(dia.tgt);
        K.measure({ x: a1.x, y: a1.y + 110 }, { x: b1.x, y: b1.y + 110 }, 'LEBIH JAUH', easeOut(inv(33.2, 34.0, t)), COL.ORANGE);
        return dia;
      }],
      // S9 — "Biru dah habis bertaburan,"
      [34.74, 36.62, (t) => {
        dia.set(0.06, t, { redden: lerp(0.35, 1, sm(34.8, 36.4, t)), scatter: 1 });
        lookCam(V(5.0, 1.8, 29), V(5.5, 1.2, 0), 50);
        K.pinTag('hilang', 'BIRU BERTABURAN HILANG', scr(dia.sun.position.clone().lerp(dia.tgt, 0.65).add(V(0, 2.2, 0))), t, 34.8, 36.6, { bg: COL.BLUE, pointer: 'down' }, -40);
        return dia;
      }],
      // S10 — "tinggal warna jingga dan merah!" (the park at dusk)
      [36.62, 38.78, (t) => {
        parkAff(t, { headPitch: -0.15, lookY: 0.2, smile: 1, brow: 0.4, yaw: 0.6, headYaw: 0.3 }, 0.5);
        camMove(t, 36.62, 38.78, [A_PK.x - 2.2, 1.4, A_PK.z + 4.6], [A_PK.x + 1, 2.4, A_PK.z - 6], [A_PK.x - 1.8, 1.3, A_PK.z + 4.0], [A_PK.x + 1, 2.6, A_PK.z - 6], 52);
        K.flash(1 - inv(36.62, 36.9, t), '255,200,150');
        K.bubble('jingga', 'JINGGA & MERAH!', t, 36.7, 38.76, 430, 120, BUB.orange);
        return park;
      }],
      // S11 — "Waaah, rupanya langit biru sebab cahaya bertaburan!"
      [38.78, 42.76, (t) => {
        const w = keys(t, [[38.8, 0], [39.0, 1], [39.5, 1], [39.7, 0]]);
        parkAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 39.7 ? POSES.thumbsUpR : {}) });
        if (t < 39.7) close(3.3);
        else camMove(t, 39.7, 42.76, [A_PK.x + 0.8, 1.9, A_PK.z + 5.0], [A_PK.x, 2.2, A_PK.z], [A_PK.x + 0.6, 1.8, A_PK.z + 4.4], [A_PK.x, 2.3, A_PK.z], 52);
        K.flash(1 - inv(38.78, 39.1, t));
        K.bubble('waah', 'WAAAH!', t, 38.84, 39.68, 430, 140);
        K.bubble('sebab', 'CAHAYA BIRU\nBERTABURAN!', t, 40.88, 42.74, 430, 110, BUB.sky);
        return park;
      }],
      // S12 — "Tapi jangan tenung matahari, ya."
      [42.76, 45.12, (t) => {
        parkAff(t, { headPitch: 0.1, smile: 0.6, brow: 0.3, armR: { reach: [-0.12, 2.05, 0.6], pole: [-1, 0.2, -0.2], wx: -1.4 } });
        close(3.6);
        K.tagAt('tenung', 'JANGAN TENUNG MATAHARI!', K.W / 2, 360, t, 43.2, 45.1, COL.RED);
        K.icon('noSun', K.ICONS.cross(), 820, 560, t, 43.6, 45.1, 0.55, 0);
        return park;
      }],
      // S13 — "Apa lagi kita nak belajar lepas ni?"
      [45.12, OUTRO, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 45.16, OUTRO - 0.05, [[45.2, -260, -100, '#ffcf33', -12], [45.5, 250, -160, '#3fa2ff', 10], [45.8, 300, 60, '#ffcf33', 14]]);
        return park;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    park.setNight(0, 0);
    const a = park.aff;
    a.root.position.copy(A_PK);
    a.pose({ yaw: 0.15, headPitch: -0.45, lookY: 0.6, smile: 1, brow: 0.6, wow: 0.3, armR: { reach: [-0.45, 1.7, 0.45], pole: [-1, -0.4, -0.3], point: 1 } });
    a.root.updateMatrixWorld(true);
    K.lookCam(V(A_PK.x + 1.4, 0.7, A_PK.z + 3.6), V(A_PK.x - 0.3, 5.5, A_PK.z - 8), 58);
    return { world: park, badge: 'EPISOD 73', title: 'KENAPA LANGIT', title2: 'WARNA BIRU?', style2: BUB.sky, y: 300 };
  },
});
