// THE CURIOUS AFFAN — Episode 074: "Kenapa Kita Menguap?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildBrainStage, buildYawnLine, buildWomb, A_STAND } from './worlds.js';

const OUTRO = 41.41;
const room = buildRoom();
const brain = buildBrainStage();
const line = buildYawnLine();
const womb = buildWomb();

// a yawn of strength k (0..1): mouth wide, eyes shut, arms stretched up
const yawnPose = (k, arms = true) => ({
  talk: 0,
  wow: 0.2 + 0.8 * k,
  blink: k,
  headPitch: -0.3 * k,
  brow: 0.4 * k,
  smile: 0.4,
  ...(arms ? { armL: { reach: [0.5 + 0.1 * k, 0.5 + 1.6 * k, 0.25 - 0.1 * k], pole: [1, -0.4, -0.4] }, armR: { reach: [-0.5 - 0.1 * k, 0.5 + 1.6 * k, 0.25 - 0.1 * k], pole: [-1, -0.4, -0.4] } } : {}),
});
// a yawn envelope: rises over 0.5 s, holds, falls
const yawnK = (t, a, len = 1.6) => Math.max(0, Math.min(1, (t - a) / 0.45, (a + len - t) / 0.45));

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const roomAff = (t, p = {}) => {
      const a = room.aff;
      a.root.position.copy(A_STAND);
      a.pose({ yaw: 0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const mid = (dz = 7.0) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.3, 0.1, dz)), ah.clone().add(V(0, -1.1, 0)), 48);
    };
    return [
      // S1 — Affan in the living room, evening
      [0, 2.2, (t) => {
        roomAff(t, { talk: 0, headYaw: -0.3 });
        const ah = affHead();
        camMove(t, 0, 2.2, [ah.x + 0.6, ah.y + 0.2, ah.z + 7.4], [ah.x, ah.y - 1.2, ah.z], [ah.x + 0.4, ah.y + 0.2, ah.z + 6.2], [ah.x, ah.y - 1.1, ah.z], 48);
        K.epTag(t, 74);
        return room;
      }],
      // S2 — "Papa! Bila Affan tengok papa menguap,"
      [2.2, 5.16, (t) => {
        roomAff(t, { headYaw: lerp(0, -0.7, K.sm(3.2, 3.7, t)), lookX: -0.6 * K.sm(3.2, 3.7, t), brow: 0.4 });
        close(4.0);
        K.papa(t, 2.22, 3.2);
        K.tagAt('papaM', 'PAPA MENGUAP...', 300, 620, t, 4.3, 5.14, COL.ORANGE);
        return room;
      }],
      // S3 — "Affan pun terus menguap!"
      [5.16, 6.98, (t) => {
        const k = yawnK(t, 5.55, 1.3);
        roomAff(t, { ...yawnPose(k) });
        mid(7.4);
        K.bubble('pun', 'AFFAN PUN\nMENGUAP!', t, 5.6, 6.96, 430, 112, BUB.orange);
        return room;
      }],
      // S4 — "Kenapa kita menguap?"
      [6.98, 8.52, (t) => {
        roomAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 7.0, 8.5);
        K.bubble('kenapa', 'KENAPA KITA\nMENGUAP?', t, 7.0, 8.5, 430, 110, BUB.orange);
        return room;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [8.52, 10.46, (t) => {
        const up = keys(t, [[8.54, 0], [8.8, 1], [9.6, 1], [9.9, 0.6]], easeOut);
        roomAff(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.7, 10.46, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(ah.clone().add(V(0.05, -0.2, 0.9)), k), ah.clone().add(V(0, -0.6, 0)), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(8.6, 10.35, t));
        K.flash(inv(10.1, 10.46, t) ** 2, '255,244,230');
        return room;
      }],
      // S6 — "Bila kita menguap, mulut terbuka luas dan kita sedut banyak udara."
      [10.46, 15.86, (t) => {
        const k = yawnK(t, 11.2, 4.2);
        roomAff(t, { ...yawnPose(k) });
        const ah = affHead();
        lookCam(ah.clone().add(V(0.4, -0.1, 3.4)), ah.clone().add(V(0, -0.35, 0)), 46);
        K.flash(1 - inv(10.46, 10.75, t));
        const m = scr(ah.clone().add(V(0, -0.35, 0.75)));
        K.pinTag('mulut', 'MULUT TERBUKA LUAS', m, t, 11.84, 13.8, { bg: COL.PINK, pointer: 'down' }, -330);
        if (t > 13.8 && t < 15.8) {
          const g = K.ov.g;
          for (let i = 0; i < 9; i++) {
            const u = ((t - 13.8) * 0.9 + i / 9) % 1;
            const x = K.lerp(i % 2 ? 80 : 1000, m.x, u) + Math.sin(u * 9 + i) * 30;
            const y = K.lerp(500 + i * 90, m.y, u);
            g.save();
            g.globalAlpha = 0.85 * Math.sin(u * Math.PI);
            g.strokeStyle = '#ffffff';
            g.lineWidth = 9;
            g.lineCap = 'round';
            g.beginPath();
            g.arc(x, y, 26, 0, Math.PI * 1.3);
            g.stroke();
            g.restore();
          }
        }
        K.tagAt('udara', 'SEDUT BANYAK UDARA', K.W / 2, 360, t, 13.86, 15.84, COL.BLUE);
        return room;
      }],
      // S7 — "Saintis percaya, menguap bantu sejukkan otak, macam kipas kecil, supaya kita lebih segar!"
      [15.86, 22.36, (t) => {
        const air = K.sm(17.6, 18.4, t);
        brain.set(t, 1 - K.sm(18.2, 21.2, t), air);
        camMove(t, 15.86, 22.36, [0.3, 5.0, 16.0], [0, 4.6, 0], [0.2, 4.9, 14.8], [0, 4.6, 0], 50);
        K.flash(1 - inv(15.86, 16.2, t));
        K.topTag('saintis', 'SAINTIS PERCAYA...', t, 15.9, 18.1, COL.PURPLE);
        K.topTag('sejuk', 'MENGUAP SEJUKKAN OTAK', t, 18.18, 22.34, COL.BLUE);
        K.pinTag('kipas', 'MACAM KIPAS KECIL', scr(V(3.2, 5.6, 0.8)), t, 19.44, 22.34, { bg: COL.TEAL, pointer: 'up' }, 40);
        K.bubble('segar', 'LEBIH SEGAR!', t, 21.4, 22.34, 1200, 130, BUB.sky);
        return brain;
      }],
      // S8 — "Menguap juga berjangkit! Bila nampak orang lain menguap, otak kita rasa nak ikut sama."
      [22.36, 28.16, (t) => {
        line.crew.forEach((c, i) => {
          const k = yawnK(t, 22.6 + i * 1.25, 1.6);
          c.pose({ yaw: (1.5 - i) * 0.12, blink: Math.max(blinkAt(t, 3 + i), k), ...yawnPose(k, i !== 2), wow: k, smile: 0.7 });
          c.root.updateMatrixWorld(true);
        });
        camMove(t, 22.36, 28.16, [0, 3.0, 12.0], [0, 2.2, 0], [0.4, 2.9, 10.8], [0.3, 2.2, 0], 52);
        K.flash(1 - inv(22.36, 22.65, t));
        K.bubble('jangkit', 'BERJANGKIT!', t, 23.22, 28.14, 430, 130, BUB.orange);
        line.crew.forEach((c, i) => {
          const p = scr(c.parts.head.getWorldPosition(V()).add(V(0, 0.9, 0)));
          const q = K.pop(t, 22.6 + i * 1.25, 22.6 + i * 1.25 + 1.4);
          if (q.o > 0) K.ov.tag('zz' + i, 'HAAAP', { x: p.x, y: p.y, o: q.o, s: q.s * 0.7 }, { bg: [COL.BLUE, COL.PINK, COL.TEAL, COL.GREEN][i], small: true });
        });
        return line;
      }],
      // S9 — "Tahu tak? Bayi dalam perut ibu pun dah pandai menguap!"
      [28.16, 33.0, (t) => {
        womb.set(t, yawnK(t, 31.6, 1.3));
        camMove(t, 28.16, 33.0, [0, 2.6, 8.2], [0, 2.4, 0], [0, 2.5, 6.6], [0, 2.35, 0], 50);
        K.flash(1 - inv(28.16, 28.45, t));
        K.topTag('tahu', 'TAHU TAK?', t, 28.2, 29.7, COL.ORANGE);
        K.topTag('perut', 'BAYI DALAM PERUT IBU', t, 29.8, 32.98, COL.PINK);
        K.bubble('bayi', 'PUN MENGUAP!', t, 31.9, 32.98, 1200, 130, BUB.pink);
        return womb;
      }],
      // S10 — "Waaah, rupanya menguap bantu otak kita segar!"
      [33.0, 36.58, (t) => {
        const w = keys(t, [[33.02, 0], [33.2, 1], [33.6, 1], [33.8, 0]]);
        roomAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 33.8 ? POSES.thumbsUpR : {}) });
        if (t < 33.8) close(4.0);
        else mid(7.2);
        K.flash(1 - inv(33.0, 33.3, t));
        K.bubble('waah', 'WAAAH!', t, 33.04, 33.78, 430, 140);
        K.bubble('segar2', 'OTAK JADI SEGAR!', t, 34.7, 36.56, 430, 116, BUB.sky);
        return room;
      }],
      // S11 — "Tapi tutup mulut bila menguap, ya."
      [36.58, 39.18, (t) => {
        const k = yawnK(t, 37.0, 1.9);
        roomAff(t, { talk: 0, wow: 0.3 + 0.7 * k, blink: k, headPitch: -0.15 * k, smile: 0.6, armR: { reach: [-0.05, 1.62, 0.9], pole: [-1, -0.6, -0.2], wx: -0.3 } });
        close(4.2);
        K.tagAt('tutup', 'TUTUP MULUT BILA MENGUAP', K.W / 2, 360, t, 36.62, 39.16, COL.GREEN);
        return room;
      }],
      // S12 — "Apa lagi kita nak belajar lepas ni?"
      [39.18, OUTRO, (t) => {
        roomAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 39.22, OUTRO - 0.05, [[39.26, -260, -100, '#ffcf33', -12], [39.56, 250, -160, '#3fa2ff', 10], [39.86, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const a = room.aff;
    a.root.position.copy(A_STAND);
    a.pose({ yaw: 0, talk: 0, wow: 1, blink: 1, headPitch: -0.3, brow: 0.4, smile: 0.4, armL: { reach: [0.6, 2.1, 0.15], pole: [1, -0.4, -0.4] }, armR: { reach: [-0.6, 2.1, 0.15], pole: [-1, -0.4, -0.4] } });
    a.root.updateMatrixWorld(true);
    const ah = a.parts.head.getWorldPosition(V());
    K.lookCam(ah.clone().add(V(0.2, -0.3, 5.6)), ah.clone().add(V(0, 0.7, 0)), 50);
    return { world: room, badge: 'EPISOD 74', title: 'KENAPA KITA', title2: 'MENGUAP?', style2: BUB.orange, y: 280 };
  },
});
