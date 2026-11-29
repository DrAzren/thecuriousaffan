// THE CURIOUS AFFAN — Episode 085: "Kenapa Suara Boleh Bergema?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildCave, buildNearWall, A_CV, WALL_Z, PILLAR } from './worlds.js';

const OUTRO = 43.01;
const cave = buildCave();
const near = buildNearWall();
const ECHO = { top: '#fff6d8', bot: '#ff9a3d' };
const SKY = { top: '#eaf8ff', bot: '#3fa2ff' };
const CUP = {
  armL: { reach: [0.32, 1.3, 0.78], pole: [1, -0.6, -0.2] },
  armR: { reach: [-0.32, 1.3, 0.78], pole: [-1, -0.6, -0.2] },
  wow: 1, smile: 0.4, brow: 0.7, headPitch: -0.15,
};

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = (w = cave) => w.aff.parts.head.getWorldPosition(V());
    const mouth = (w = cave, dir = V(0, 0, -1)) => affHead(w).add(dir.clone().multiplyScalar(0.75)).add(V(0, -0.3, 0));
    const caveSet = (t, p = {}, { yaw = 0, dark = 0, air = false, waves = [], bat = false } = {}) => {
      cave.setDark(dark);
      cave.tips.visible = true;
      const a = cave.aff;
      a.root.visible = !bat;
      a.root.position.copy(A_CV);
      a.pose({ yaw, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      cave.crystals.forEach((c, i) => (c.material.opacity = 0.3 + 0.15 * Math.sin(t * 2 + i)));
      const fronts = cave.waves.set(t, waves);
      cave.setAir(air, fronts);
      cave.bat.root.visible = bat;
      return fronts;
    };
    const close = (d = 4.2) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.6, 0.2, d)), ah.clone().add(V(0, -0.5, 0)), 48);
    };
    // high behind Affan, looking down the cave to the back wall
    const down = (k = 0) => lookCam(V(1.4 - 0.4 * k, 6.2 - 0.6 * k, 3.6 - 1.2 * k), V(0, 1.2, -12.5), 52);
    // straight above the cave: Affan at the bottom of the frame, the back wall at the top
    const top = (k = 0) => (cave.tips.visible = false, lookCam(V(0.6, 13.5 - k, 4.0 - k), V(0, 0, -9.6), 56));
    const shout = (t0) => ({ t0, from: mouth(cave), to: V(0, mouth(cave).y, WALL_Z + 0.3), n: 3, gap: 0.16, speed: 10, r0: 0.4, r1: 2.6 });
    return [
      // S1 — inside a big cave, lanterns glowing
      [0, 2.16, (t) => {
        caveSet(t, { talk: 0 }, { yaw: 0.2 });
        camMove(t, 0, 2.16, [2.6, 3.6, 6.5], [0, 2.2, -4], [2.0, 3.2, 4.6], [0, 2.2, -4], 52);
        K.epTag(t, 85);
        return cave;
      }],
      // S2 — "Papa!"
      [2.16, 3.06, (t) => {
        caveSet(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } }, { yaw: 0.2 });
        close(4.2);
        K.papa(t, 2.18, 3.02);
        return cave;
      }],
      // S3 — "Affan jerit dalam gua, suara Affan datang balik!"
      [3.06, 6.2, (t) => {
        const w = { ...shout(3.4), speed: 17, n: 3 };
        caveSet(t, { ...CUP, talk: 0 }, { yaw: Math.PI, waves: [w] });
        if (t < 4.5) down(easeOut(inv(3.06, 4.5, t)));
        else top(easeOut(inv(4.5, 6.2, t)));
        K.flash(1 - inv(3.06, 3.3, t) + (t > 4.5 ? 1 - inv(4.5, 4.72, t) : 0));
        K.bubble('helo', 'HELOOO!', t, 3.4, 4.5, 1150, 130, ECHO);
        // the echo comes back from the far wall, smaller each time
        const g = K.ov.g;
        [[5.1, 96, 0.9], [5.55, 72, 0.7], [6.0, 52, 0.5]].forEach(([a, size, o], i) => {
          const q = K.pop(t, a, 6.2);
          if (q.o <= 0) return;
          g.save();
          g.globalAlpha = q.o * o;
          g.font = `800 ${size}px sans-serif`;
          g.textAlign = 'center';
          g.lineWidth = size * 0.16;
          g.strokeStyle = '#3a1e0a';
          g.fillStyle = '#ffd84a';
          const x = K.W / 2 + [0, -120, 120][i], y = 560 + i * 110;
          g.strokeText('heloo...', x, y);
          g.fillText('heloo...', x, y);
          g.restore();
        });
        return cave;
      }],
      // S4 — "Kenapa suara boleh bergema?"
      [6.2, 8.16, (t) => {
        caveSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, { yaw: 0.2 });
        close(4.2);
        K.flash(1 - inv(6.2, 6.45, t));
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.22, 8.14);
        K.bubble('kenapa', 'KENAPA SUARA\nBOLEH BERGEMA?', t, 6.26, 8.14, 430, 100, ECHO);
        return cave;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [8.16, 10.1, (t) => {
        const up = keys(t, [[8.2, 0], [8.42, 1], [9.2, 1], [9.5, 0.6]], easeOut);
        caveSet(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } }, { yaw: 0.2 });
        const ah = affHead();
        const k = easeIn(inv(9.3, 10.1, t));
        lookCam(ah.clone().add(V(0.6, 0.2, 4.2)).lerp(V(0, 2.4, -5.5), k), ah.clone().add(V(0, -0.5, 0)).lerp(V(0, 2.4, -14), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(8.3, 9.9, t));
        K.flash(inv(9.75, 10.1, t) ** 2, '255,244,220');
        return cave;
      }],
      // S6 — "Suara kita ialah gelombang bunyi, yang bergerak melalui udara."
      [10.1, 14.66, (t) => {
        const m = mouth(cave);
        const waves = [10.5, 11.5, 12.5, 13.5].map((t0) => ({ t0, from: m, to: m.clone().add(V(0, 0, -12)), n: 1, speed: 5, back: false, r0: 0.3, r1: 3.0 }));
        caveSet(t, { wow: 0.6, smile: 0.6, talk: 0 }, { yaw: Math.PI, air: true, waves });
        camMove(t, 10.1, 14.66, [6.0, 3.2, 0.6], [-0.3, 2.0, -7.0], [5.4, 3.0, -0.4], [-0.3, 2.0, -7.6], 52);
        K.flash(1 - inv(10.1, 10.36, t));
        K.topTag('gelombang', 'GELOMBANG BUNYI', t, 11.36, 14.64, COL.GOLD);
        K.pinTag('udara', 'UDARA', scr(V(0, 3.2, -11)), t, 12.68, 14.64, { bg: COL.BLUE }, -20);
        return cave;
      }],
      // S7 — "Bila gelombang bunyi terkena dinding gua yang keras dan jauh, ia melantun balik ke telinga kita. Itulah gema!"
      [14.66, 21.96, (t) => {
        caveSet(t, { ...CUP, talk: 0, wow: t < 16 ? 1 : 0.3 }, { yaw: Math.PI, waves: [{ ...shout(15.0), speed: 7.5 }] });
        top(easeInOut(inv(14.66, 21.96, t)));
        K.flash(1 - inv(14.66, 14.92, t));
        K.pinTag('dinding', 'DINDING KERAS & JAUH', scr(V(0, 0.5, WALL_Z + 2.2)), t, 16.14, 21.94, { bg: COL.BROWN }, 40);
        K.pinTag('telinga', 'TELINGA', scr(V(0, 3.2, A_CV.z)), t, 19.5, 21.94, { bg: COL.GREEN }, -40);
        K.topTag('lantun', 'MELANTUN BALIK!', t, 18.32, 20.8, COL.ORANGE);
        K.bubble('gema', 'ITULAH GEMA!', t, 20.86, 21.94, 1250, 130, ECHO);
        return cave;
      }],
      // S8 — "Kalau dinding terlalu dekat, gema sampai terlalu cepat. Jadi kita tak dengar suara kedua!"
      [21.96, 27.64, (t) => {
        const a = near.aff;
        a.pose({ yaw: -Math.PI / 2, blink: blinkAt(t, 1), ...CUP, talk: 0, wow: 0.9 });
        a.root.updateMatrixWorld(true);
        const m = mouth(near, V(-1, 0, 0));
        const to = V(-2.12, m.y, m.z);
        near.waves.set(t, [22.5, 24.1, 25.7].map((t0) => ({ t0, from: m, to, n: 3, gap: 0.12, speed: 3.2, r0: 0.25, r1: 0.9 })));
        lookCam(V(0.2, 3.0, 6.8), V(-1.2, 2.0, 0), 50);
        K.flash(1 - inv(21.96, 22.22, t));
        K.topTag('dekat', 'DINDING TERLALU DEKAT', t, 22.32, 23.96, COL.RED);
        K.topTag('cepat', 'GEMA SAMPAI TERLALU CEPAT', t, 24.0, 25.8, COL.ORANGE);
        K.bubble('kedua', 'TAK DENGAR\nSUARA KEDUA!', t, 25.86, 27.62, 1250, 110, SKY);
        return near;
      }],
      // S9 — "Tahu tak? Kelawar keluarkan bunyi, dan dengar gemanya untuk cari jalan dalam gelap!"
      [27.64, 34.2, (t) => {
        const u = inv(27.64, 34.2, t);
        const target = V(PILLAR.x - 0.75, 3.6, PILLAR.z + 0.5);
        const B = V(-1.5, 3.6, -5);
        const d = target.clone().sub(B).normalize();
        const perp = V(-d.z, 0, d.x);
        const bp = B.clone().addScaledVector(d, lerp(-0.4, 0.9, u)).add(V(0, 0.12 * Math.sin(t * 3), 0));
        const waves = [29.6, 31.0, 32.4].map((t0) => ({ t0, from: bp.clone(), to: target, n: 3, gap: 0.1, speed: 6, r0: 0.15, r1: 0.9 }));
        caveSet(t, {}, { dark: 0.8, bat: true, waves });
        cave.batLight.position.copy(bp).add(V(-1.5, 1.2, 1.0));
        const bat = cave.bat;
        bat.root.position.copy(bp);
        bat.root.rotation.set(0.15, Math.atan2(target.x - bp.x, target.z - bp.z) + 0.15 * Math.sin(t * 0.8), 0);
        bat.root.scale.setScalar(0.85);
        bat.flap(t);
        lookCam(bp.clone().addScaledVector(d, -4.2).addScaledVector(perp, -0.9).add(V(0, 1.0, 0)), bp.clone().lerp(target, 0.3).add(V(0, -0.4, 0)), 50);
        K.flash(1 - inv(27.64, 27.9, t));
        K.topTag('tahu', 'TAHU TAK?', t, 27.7, 29.0, COL.ORANGE);
        K.topTag('kelawar', 'KELAWAR KELUARKAN BUNYI', t, 29.1, 30.96, COL.PURPLE);
        K.topTag('dengar', 'DENGAR GEMANYA', t, 31.0, 32.24, COL.ORANGE);
        K.bubble('gelap', 'CARI JALAN\nDALAM GELAP!', t, 32.28, 34.18, 1250, 110, SKY);
        return cave;
      }],
      // S10 — "Waaah, rupanya gema ialah bunyi yang melantun balik!"
      [34.2, 38.14, (t) => {
        const w = keys(t, [[34.22, 0], [34.42, 1], [34.92, 1], [35.12, 0]]);
        caveSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 35.12 ? POSES.thumbsUpR : {}) }, { yaw: 0.2 });
        close(t < 35.12 ? 4.2 : 5.0);
        K.flash(1 - inv(34.2, 34.46, t));
        K.bubble('waah', 'WAAAH!', t, 34.24, 35.06, 430, 140);
        K.bubble('lantun2', 'GEMA = BUNYI\nMELANTUN BALIK!', t, 35.8, 38.12, 430, 96, ECHO);
        return cave;
      }],
      // S11 — "Jangan jerit kuat-kuat dekat telinga kawan, ya."
      [38.14, 40.88, (t) => {
        caveSet(t, { smile: 0.6, brow: 0.3, talk: 0, armR: { reach: [-0.05, 1.3, 0.72], pole: [-1, -0.6, -0.2], point: 1 } }, { yaw: 0.2 });
        close(4.6);
        K.tagAt('telinga', 'JANGAN JERIT DEKAT TELINGA KAWAN!', K.W / 2, 360, t, 38.16, 40.84, COL.RED, true);
        return cave;
      }],
      // S12 — "Apa lagi kita nak belajar lepas ni?"
      [40.88, OUTRO, (t) => {
        caveSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, { yaw: 0.2 });
        close(4.4);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 40.9, OUTRO - 0.05, [[40.95, -260, -100, '#ffcf33', -12], [41.25, 250, -160, '#3fa2ff', 10], [41.55, 300, 60, '#ffcf33', 14]]);
        return cave;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    cave.setDark(0);
    cave.aff.root.visible = true;
    cave.aff.root.position.copy(A_CV);
    cave.aff.pose({ yaw: Math.PI * 0.82, ...CUP });
    cave.aff.root.updateMatrixWorld(true);
    const m = cave.aff.parts.head.getWorldPosition(V()).add(V(0, -0.3, -0.75));
    cave.waves.set(3.0, [
      { t0: 2.0, from: m, to: V(0, m.y, WALL_Z + 0.3), n: 3, gap: 0.16, speed: 7, r0: 0.4, r1: 2.6 },
      { t0: 0.0, from: m, to: V(0, m.y, WALL_Z + 0.3), n: 3, gap: 0.16, speed: 7, r0: 0.4, r1: 2.6 },
    ]);
    cave.setAir(false);
    cave.bat.root.visible = false;
    K.lookCam(V(2.6, 4.2, 3.4), V(-0.3, 2.0, -8), 52);
    return { world: cave, badge: 'EPISOD 85', title: 'KENAPA SUARA', title2: 'BOLEH BERGEMA?', style2: ECHO, size1: 104, size2: 104, y: 250 };
  },
});
