// THE CURIOUS AFFAN — Episode 078: "Kenapa Cermin Terbalikkan Kiri dan Kanan?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildRoad, MIRROR, A_M } from './worlds.js';

const OUTRO = 47.19;
const room = buildRoom();
const road = buildRoad();
const GLASS = { top: '#f0faff', bot: '#3fa2ff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const mirrorOf = (p) => V(2 * MIRROR.x - p.x, p.y, p.z);
    const FACE_M = -Math.PI / 2; // facing the mirror (-x)
    const UP_R = { armR: { reach: [-1.3, 1.65, 0.25], pole: [0, -1, -0.5] } };
    const roomSet = (t, p = {}, { yaw = FACE_M, paper = false } = {}) => {
      const a = room.aff;
      a.root.position.copy(A_M);
      a.pose({ yaw, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      room.paper.visible = paper;
      room.rays.forEach((r) => (r.visible = false));
      if (paper) {
        const l = a.parts.arms.L.hand.getWorldPosition(V()), r = a.parts.arms.R.hand.getWorldPosition(V());
        room.paper.position.copy(l).add(r).multiplyScalar(0.5).add(V(-0.08, 0.18, 0));
        room.paper.rotation.set(0, -Math.PI / 2, 0);
      }
    };
    const close = (dz = 4.0) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.6, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    // over Affan's shoulder, looking into the mirror
    const shoulder = (d = 0) => lookCam(V(A_M.x + 4.6 - d, 2.9, A_M.z + 4.0 - d * 0.5), V(MIRROR.x - 0.4, 2.0, A_M.z + 0.4), 46);
    const side = () => lookCam(V((A_M.x + MIRROR.x) / 2 + 0.2, 2.6, A_M.z + 9.6), V((A_M.x + MIRROR.x) / 2, 2.0, A_M.z), 50);
    const HOLD = { armL: { reach: [0.22, 1.45, 0.75], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.22, 1.45, 0.75], pole: [-1, -0.6, -0.2] } };
    return [
      // S1 — the living room, Affan in front of a tall mirror
      [0, 2.1, (t) => {
        roomSet(t, { talk: 0 });
        camMove(t, 0, 2.1, [A_M.x + 3.2, 3.4, A_M.z + 2.4], [MIRROR.x, 2.0, MIRROR.z], [A_M.x + 2.8, 3.3, A_M.z + 2.0], [MIRROR.x, 2.1, MIRROR.z], 50);
        K.epTag(t, 78);
        return room;
      }],
      // S2 — "Papa! Affan angkat tangan kanan, tapi Affan dalam cermin angkat tangan kiri!"
      [2.1, 7.66, (t) => {
        if (t < 3.1) {
          roomSet(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } }, { yaw: 0.3 });
          close(4.0);
          K.papa(t, 2.16, 3.08);
          return room;
        }
        const up = easeOut(inv(3.3, 3.9, t));
        roomSet(t, { armR: { reach: [lerp(-0.7, -1.3, up), lerp(0.0, 1.65, up), lerp(0.2, 0.25, up)], pole: [0, -1, -0.5] }, smile: 1, brow: 0.5, talk: 0 });
        shoulder(0.6 * easeOut(inv(3.1, 7.6, t)));
        K.flash(1 - inv(3.1, 3.35, t));
        const hand = room.aff.parts.arms.R.hand.getWorldPosition(V());
        K.tagAt('kanan', 'TANGAN KANAN', 850, 1160, t, 3.96, 7.64, COL.ORANGE);
        K.pinTag('kiri', 'TANGAN KIRI?!', scr(mirrorOf(hand).add(V(0, 0.35, 0))), t, 6.76, 7.64, { bg: COL.PURPLE }, -20);
        return room;
      }],
      // S3 — "Kenapa cermin terbalikkan kiri dan kanan?"
      [7.66, 10.26, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, { yaw: 0.3 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 7.68, 10.24);
        K.bubble('kenapa', 'KENAPA CERMIN\nTERBALIKKAN KIRI\nDAN KANAN?', t, 7.72, 10.24, 430, 86, GLASS);
        return room;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [10.26, 12.16, (t) => {
        const up = keys(t, [[10.28, 0], [10.5, 1], [11.3, 1], [11.6, 0.6]], easeOut);
        roomSet(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } }, { yaw: 0.3 });
        const ah = affHead();
        const k = easeIn(inv(11.3, 12.16, t));
        lookCam(ah.clone().add(V(0.6, 0.25, 4.9)).lerp(V(MIRROR.x + 0.6, 2.4, MIRROR.z), k), ah.clone().add(V(0, -0.6, 0)).lerp(V(MIRROR.x, 2.4, MIRROR.z), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(10.4, 12.0, t));
        K.flash(inv(11.8, 12.16, t) ** 2, '236,246,255');
        return room;
      }],
      // S5 — "Cermin pantulkan cahaya dari badan kita, terus balik ke arah mata kita."
      [12.16, 17.36, (t) => {
        roomSet(t, { talk: 0, smile: 0.8 });
        const body = room.aff.parts.torso.localToWorld(V(0, 0.5, 0.5));
        const eye = affHead().add(V(-0.35, 0.05, 0));
        const hit = V(MIRROR.x + 0.02, (body.y + eye.y) / 2, (body.z + eye.z) / 2);
        const on = sm(12.7, 13.0, t);
        room.rays.forEach((r, i) => {
          r.visible = on > 0;
          const u = ((t - 12.7) * 0.45 + i / room.rays.length) % 1;
          r.position.copy(u < 0.5 ? body.clone().lerp(hit, u * 2) : hit.clone().lerp(eye, (u - 0.5) * 2));
        });
        side();
        K.flash(1 - inv(12.16, 12.42, t));
        K.topTag('pantul', 'CERMIN PANTULKAN CAHAYA', t, 12.72, 14.9, COL.GOLD);
        K.topTag('mata', 'BALIK KE ARAH MATA KITA', t, 14.92, 17.34, COL.GREEN);
        return room;
      }],
      // S6 — "Sebenarnya yang terbalik ialah depan dan belakang! Bayang dalam cermin menghadap kita, sebab itu kiri nampak macam kanan."
      [17.36, 25.5, (t) => {
        roomSet(t, { ...(t > 23.8 ? UP_R : {}), talk: 0, smile: 0.9 });
        if (t > 21.7) {
          shoulder(0.4);
          K.flash(1 - inv(21.7, 21.95, t));
          K.topTag('hadap', 'BAYANG MENGHADAP KITA', t, 21.72, 23.9, COL.PURPLE);
          K.bubble('kiri2', 'KIRI NAMPAK\nMACAM KANAN!', t, 23.94, 25.48, 1250, 104, GLASS);
          return room;
        }
        lookCam(V((A_M.x + MIRROR.x) / 2 + 0.3, 6.5, A_M.z + 6.0), V((A_M.x + MIRROR.x) / 2, 1.6, A_M.z), 50);
        K.flash(1 - inv(17.36, 17.62, t));
        const ah = affHead();
        const nose = ah.clone().add(V(-0.6, 0, 0));
        if (t > 18.2) {
          const k = easeOut(inv(18.2, 18.9, t));
          K.arrow(scr(ah), scr(nose), k, COL.ORANGE);
          K.arrow(scr(mirrorOf(ah)), scr(mirrorOf(nose)), easeOut(inv(18.6, 19.3, t)), COL.PURPLE);
        }
        K.topTag('depan', 'YANG TERBALIK: DEPAN & BELAKANG!', t, 18.24, 21.6, COL.PINK);
        return room;
      }],
      // S7 — "Cuba tulis nama di atas kertas, kemudian tunjuk pada cermin. Hurufnya nampak terbalik!"
      [25.5, 31.62, (t) => {
        roomSet(t, { ...HOLD, smile: 1, brow: 0.4, talk: 0 }, { paper: true });
        if (t < 27.62) {
          const p = room.paper.position;
          lookCam(V(p.x - 2.6, p.y + 0.2, p.z + 0.6), p, 44);
          K.flash(1 - inv(25.5, 25.76, t));
          K.topTag('tulis', 'TULIS NAMA ATAS KERTAS', t, 25.52, 27.6, COL.ORANGE);
          return room;
        }
        const p = room.paper.position;
        lookCam(V(A_M.x + 1.0, p.y + 0.3, A_M.z + 2.2), mirrorOf(p).add(V(0, -0.1, 0)), 40);
        K.flash(1 - inv(27.62, 27.88, t));
        K.topTag('tunjuk', 'TUNJUK PADA CERMIN', t, 27.64, 30.4, COL.BLUE);
        K.bubble('huruf', 'HURUFNYA\nTERBALIK!', t, 30.44, 31.6, 1250, 120, GLASS);
        return room;
      }],
      // S8 — "Tahu tak? Perkataan AMBULANS ditulis terbalik di depan van, supaya pemandu di hadapan boleh baca dalam cermin!"
      [31.62, 39.62, (t) => {
        road.set(t);
        if (t < 35.56) camMove(t, 31.62, 35.56, [0.9, 1.6, -1.8], [0.9, 1.0, 6], [0.9, 1.4, -1.0], [0.9, 0.9, 6], 46);
        else lookCam(V(0.9, 2.0, -1.4), V(0.9, 0.55, 6), 46);
        K.flash(1 - inv(31.62, 31.9, t));
        K.topTag('tahu', 'TAHU TAK?', t, 31.66, 32.5, COL.ORANGE);
        K.topTag('amb', 'AMBULANS DITULIS TERBALIK!', t, 32.52, 35.5, COL.RED);
        // rear-view mirror inset: the word reads the right way round
        const q = K.pop(t, 36.4, 39.6);
        if (q.o > 0) {
          const g = K.ov.g;
          g.save();
          g.globalAlpha = q.o;
          g.translate(K.W / 2, 560);
          g.scale(q.s, q.s);
          g.fillStyle = '#22262e';
          g.beginPath();
          g.roundRect(-330, -110, 660, 220, 60);
          g.fill();
          g.fillStyle = '#dff0ff';
          g.beginPath();
          g.roundRect(-300, -85, 600, 170, 46);
          g.fill();
          g.fillStyle = '#e8282a';
          g.font = '800 104px sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('AMBULANS', 0, 6);
          g.restore();
          K.tagAt('cermin2', 'DALAM CERMIN PEMANDU', K.W / 2, 330, t, 36.4, 39.6, COL.BLUE);
        }
        return road;
      }],
      // S9 — "Waaah, rupanya cermin pantulkan cahaya!"
      [39.62, 42.9, (t) => {
        const w = keys(t, [[39.64, 0], [39.84, 1], [40.34, 1], [40.54, 0]]);
        roomSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 40.54 ? POSES.thumbsUpR : {}) }, { yaw: 0.3 });
        close(t < 40.54 ? 4.0 : 4.8);
        K.flash(1 - inv(39.62, 39.9, t));
        K.bubble('waah', 'WAAAH!', t, 39.66, 40.48, 430, 140);
        K.bubble('pantul2', 'CERMIN PANTULKAN\nCAHAYA!', t, 41.12, 42.88, 430, 96, GLASS);
        return room;
      }],
      // S10 — "Jangan sentuh cermin yang pecah, ya."
      [42.9, 45.0, (t) => {
        roomSet(t, { smile: 0.6, brow: 0.3, armR: { reach: [-0.6, 1.55, 0.6], pole: [-1, -0.5, -0.4] } }, { yaw: -0.4 });
        lookCam(V(A_M.x + 2.4, 2.6, A_M.z + 4.8), V((A_M.x + MIRROR.x) / 2, 2.0, A_M.z), 50);
        K.tagAt('pecah', 'JANGAN SENTUH CERMIN PECAH!', K.W / 2, 360, t, 42.94, 44.98, COL.RED);
        return room;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [45.0, OUTRO, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, { yaw: 0.3 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 45.04, OUTRO - 0.05, [[45.1, -260, -100, '#ffcf33', -12], [45.4, 250, -160, '#3fa2ff', 10], [45.7, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    room.aff.root.position.copy(A_M);
    room.aff.pose({ yaw: -Math.PI / 2, smile: 1, brow: 0.5, armR: { reach: [-1.3, 1.65, 0.25], pole: [0, -1, -0.5] } });
    room.aff.root.updateMatrixWorld(true);
    room.paper.visible = false;
    room.rays.forEach((r) => (r.visible = false));
    K.lookCam(V(A_M.x + 4.4, 2.9, A_M.z + 3.8), V(MIRROR.x - 0.4, 2.1, A_M.z + 0.4), 46);
    return { world: room, badge: 'EPISOD 78', title: 'KENAPA CERMIN', title2: 'TERBALIK KIRI KANAN?', style2: GLASS, size1: 100, size2: 88, y: 250 };
  },
});
