// THE CURIOUS AFFAN — Episode 087: "Macam Mana Orang Utan Buat Sarang?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildForest, buildNest, buildMap, A_FR, TREE, NEST, MAP_AT } from './worlds.js';

const OUTRO = 48.07;
const forest = buildForest();
const nest = buildNest();
const map = buildMap();
const LEAF = { top: '#f0ffe8', bot: '#3fbf5f' };
const FUR = { top: '#fff0e0', bot: '#ff8a3d' };

// orangutan gestures
const G = {
  rest: () => ({ armL: { x: -0.3, z: 0.25, el: -0.6 }, armR: { x: -0.3, z: 0.25, el: -0.6 } }),
  sleep: () => ({ armL: { x: -0.3, z: 0.3, el: -0.3 }, armR: { x: -0.3, z: 0.3, el: -0.3 }, headPitch: 0.4, smile: 0.6 }),
  bend: (t) => ({ armL: { x: -1.1 - 0.35 * Math.sin(t * 5), z: 0.45, el: -0.5 }, armR: { x: -1.1 - 0.35 * Math.sin(t * 5 + Math.PI), z: 0.45, el: -0.5 }, headPitch: 0.3 }),
  weave: (t) => ({ armL: { x: -0.85 + 0.25 * Math.sin(t * 6), z: 0.25 + 0.15 * Math.cos(t * 6), el: -0.9 }, armR: { x: -0.85 + 0.25 * Math.sin(t * 6 + 2), z: 0.25 + 0.15 * Math.cos(t * 6 + 2), el: -0.9 }, headPitch: 0.35 }),
  roof: () => ({ armL: { x: -2.75, z: 0.35, el: -0.35 }, armR: { x: -2.75, z: 0.35, el: -0.35 }, headPitch: -0.2 }),
  climb: (t) => ({ armL: { x: -2.7 + 0.35 * Math.sin(t * 4), z: 0.35, el: -0.4 }, armR: { x: -2.7 - 0.35 * Math.sin(t * 4), z: 0.35, el: -0.4 } }),
  wave: (t) => ({ armL: { x: -0.3, z: 0.25, el: -0.6 }, armR: { x: -2.6, z: 0.6 + 0.3 * Math.sin(t * 8), el: -0.4 } }),
};

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => forest.aff.parts.head.getWorldPosition(V());
    const UP_TREE = Math.atan2(TREE.x - A_FR.x, TREE.z - A_FR.z);
    const forestSet = (t, p = {}, { yaw = 0.2, ou = 'nest', nests = 0 } = {}) => {
      const a = forest.aff;
      a.root.position.copy(A_FR);
      a.pose({ yaw, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      forest.setNests(nests);
      const o = forest.ou;
      if (ou === 'nest' || ou === 'wave') {
        o.root.userData.y0 = NEST.y + 0.05;
        o.pose(ou === 'wave' ? G.wave(t) : G.sleep());
        o.root.position.set(NEST.x, NEST.y + 0.05, NEST.z);
        o.root.rotation.set(0, 0.3, 0);
      }
      return o;
    };
    const close = (d = 4.2) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.6, 0.2, d)), ah.clone().add(V(0, -0.5, 0)), 48);
    };
    const nestCam = (k = 0, side = 0) => lookCam(V(0.6 + side, 2.6 - 0.4 * k, 6.4 - 1.2 * k), V(0, 1.0, 0), 50);
    const POINT_UP = { armL: { reach: [0.55, 1.95, 0.35], pole: [1, -0.3, -0.5], point: 1 } };
    return [
      // S1 — the rainforest, a very tall tree
      [0, 2.38, (t) => {
        forestSet(t, { talk: 0 }, { yaw: 0.3 });
        camMove(t, 0, 2.38, [A_FR.x + 2.0, 2.4, A_FR.z + 7.5], [A_FR.x - 0.6, 2.6, A_FR.z], [A_FR.x + 1.6, 2.2, A_FR.z + 6.0], [A_FR.x - 0.6, 2.4, A_FR.z], 52);
        K.epTag(t, 87);
        return forest;
      }],
      // S2 — "Papa!"
      [2.38, 3.1, (t) => {
        forestSet(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
        close(4.2);
        K.papa(t, 2.4, 3.08);
        return forest;
      }],
      // S3 — "Orang utan tu tidur atas pokok yang tinggi!"
      [3.1, 6.02, (t) => {
        forestSet(t, { ...POINT_UP, talk: 0, smile: 1, brow: 0.6 }, { yaw: UP_TREE + 0.5 });
        if (t < 4.7) {
          const k = easeInOut(inv(3.1, 4.7, t));
          lookCam(V(A_FR.x + 2.8, 1.2, A_FR.z + 3.0), V(A_FR.x - 1.0, lerp(3.0, 9.0, k), A_FR.z - 3), 56);
        } else lookCam(NEST.clone().add(V(1.4, 1.0, 4.4)), NEST.clone().add(V(0, 0.5, 0)), 48);
        K.flash(1 - inv(3.1, 3.34, t) + (t > 4.7 ? 1 - inv(4.7, 4.92, t) : 0));
        K.topTag('tidur', 'TIDUR ATAS POKOK TINGGI!', t, 4.98, 6.0, COL.ORANGE);
        if (t > 4.7) {
          const g = K.ov.g, hp = scr(NEST.clone().add(V(0.5, 1.9, 0)));
          [0, 1, 2].forEach((i) => {
            const u = ((t - 4.7) * 0.8 + i / 3) % 1;
            g.save();
            g.globalAlpha = Math.sin(u * Math.PI);
            g.font = `800 ${50 + 30 * u}px sans-serif`;
            g.fillStyle = '#ffffff';
            g.strokeStyle = '#2a3a6a';
            g.lineWidth = 8;
            g.strokeText('Z', hp.x + 40 + u * 120, hp.y - u * 200);
            g.fillText('Z', hp.x + 40 + u * 120, hp.y - u * 200);
            g.restore();
          });
        }
        return forest;
      }],
      // S4 — "Macam mana orang utan buat sarang?"
      [6.02, 8.2, (t) => {
        forestSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.2);
        K.flash(1 - inv(6.02, 6.26, t));
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.04, 8.18);
        K.bubble('kenapa', 'MACAM MANA ORANG\nUTAN BUAT SARANG?', t, 6.08, 8.18, 430, 92, FUR);
        return forest;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [8.2, 10.38, (t) => {
        const up = keys(t, [[8.24, 0], [8.46, 1], [9.3, 1], [9.6, 0.6]], easeOut);
        forestSet(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.5, 10.38, t));
        lookCam(ah.clone().add(V(0.6, 0.2, 4.2)).lerp(NEST.clone().add(V(0.5, 0.5, 3.0)), k), ah.clone().add(V(0, -0.5, 0)).lerp(NEST, k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(8.3, 10.2, t));
        K.flash(inv(10.0, 10.38, t) ** 2, '240,255,236');
        return forest;
      }],
      // S6a — "Setiap petang, orang utan panjat pokok tinggi,"
      [10.38, 13.76, (t) => {
        forestSet(t, { talk: 0 }, { yaw: UP_TREE, ou: 'climb' });
        const o = forest.ou;
        const y = lerp(2.0, 9.2, easeInOut(inv(10.6, 13.6, t)));
        o.root.userData.y0 = y;
        o.pose(G.climb(t));
        o.root.position.set(TREE.x + 0.1, y, TREE.z + 0.95);
        o.root.rotation.set(0, Math.PI, 0);
        lookCam(V(TREE.x + 3.4, y + 1.6, TREE.z + 4.6), V(TREE.x, y + 0.8, TREE.z), 50);
        K.flash(1 - inv(10.38, 10.64, t));
        K.topTag('petang', 'SETIAP PETANG...', t, 10.42, 12.0, COL.ORANGE);
        K.topTag('panjat', 'PANJAT POKOK TINGGI', t, 12.04, 13.74, COL.GREEN);
        return forest;
      }],
      // S6b — "lalu bengkokkan dahan-dahan jadi tapak sarang."
      [13.76, 16.8, (t) => {
        nest.set(t, { bend: easeInOut(inv(14.0, 15.8, t)), weave: 0 });
        nest.mom.pose(G.bend(t));
        nest.baby.root.visible = false;
        nestCam(easeOut(inv(13.76, 16.8, t)));
        K.flash(1 - inv(13.76, 14.0, t));
        K.topTag('bengkok', 'BENGKOKKAN DAHAN', t, 13.96, 15.6, COL.BROWN);
        K.topTag('tapak', 'JADI TAPAK SARANG', t, 15.64, 16.78, COL.ORANGE);
        return nest;
      }],
      // S7 — "Kemudian ia anyam ranting dan daun lembut jadi tilam yang empuk."
      [16.8, 21.52, (t) => {
        nest.set(t, { bend: 1, weave: easeInOut(inv(17.6, 20.4, t)) });
        nest.mom.pose(G.weave(t));
        nest.baby.root.visible = false;
        lookCam(V(-1.2, 3.4, 5.4), V(0, 0.6, 0), 50);
        K.flash(1 - inv(16.8, 17.06, t));
        K.topTag('anyam', 'ANYAM RANTING & DAUN', t, 17.76, 20.0, COL.GREEN);
        K.bubble('tilam', 'TILAM EMPUK!', t, 20.06, 21.5, 1250, 130, LEAF);
        return nest;
      }],
      // S8 — "Bila hujan, ia buat bumbung daun!"
      [21.52, 24.32, (t) => {
        const r = easeOut(inv(22.6, 23.4, t));
        nest.set(t, { bend: 1, weave: 1, roofK: r, rain: sm(21.54, 21.9, t) });
        nest.mom.pose(t > 22.4 ? G.roof() : G.rest());
        nest.roof.position.set(0, 3.25, 0.2);
        nest.baby.root.visible = false;
        lookCam(V(0.8, 2.2, 7.6), V(0, 1.6, 0), 50);
        K.flash(1 - inv(21.52, 21.78, t));
        K.topTag('hujan', 'BILA HUJAN...', t, 21.56, 22.9, COL.BLUE);
        K.bubble('bumbung', 'BUMBUNG DAUN!', t, 22.98, 24.3, 1250, 130, LEAF);
        return nest;
      }],
      // S9 — "Orang utan buat sarang baru hampir setiap hari!"
      [24.32, 27.12, (t) => {
        forestSet(t, { talk: 0 }, { yaw: UP_TREE, nests: easeOut(inv(24.6, 26.8, t)) });
        lookCam(V(0.6, 3.6, 14.0), V(-0.6, 6.0, -10), 56);
        K.flash(1 - inv(24.32, 24.58, t));
        K.topTag('baru', 'SARANG BARU...', t, 24.36, 25.78, COL.ORANGE);
        K.bubble('hari', 'HAMPIR SETIAP\nHARI!', t, 25.8, 27.1, 1250, 120, FUR);
        return forest;
      }],
      // S10 — "Anak orang utan belajar caranya daripada ibunya."
      [27.12, 31.02, (t) => {
        nest.set(t, { bend: 1, weave: 1 });
        nest.mom.pose(G.weave(t));
        nest.baby.root.visible = true;
        nest.baby.pose({ ...G.weave(t + 0.4), headYaw: 0.5, headPitch: 0.15 });
        lookCam(V(2.6, 2.4, 5.6), V(0.7, 1.0, 0.2), 48);
        K.flash(1 - inv(27.12, 27.38, t));
        K.pinTag('anak', 'ANAK', scr(nest.baby.root.position.clone().add(V(0, 1.4, 0))), t, 27.16, 31.0, { bg: COL.PINK }, -20);
        K.topTag('ibu', 'BELAJAR DARIPADA IBU', t, 28.54, 31.0, COL.PINK);
        return nest;
      }],
      // S11 — "Tahu tak? Orang utan cuma ada di hutan Borneo dan Sumatera. Namanya bermaksud orang hutan!"
      [31.02, 38.32, (t) => {
        map.apes.forEach((o, i) => {
          o.pose(G.wave(t + i));
          o.root.rotation.y = 0;
        });
        camMove(t, 31.02, 38.32, [0, 17, 10], [-0.3, 0, 0.2], [0, 14.5, 8.6], [-0.3, 0, 0.3], 50);
        K.flash(1 - inv(31.02, 31.28, t));
        K.topTag('tahu', 'TAHU TAK?', t, 31.06, 32.0, COL.ORANGE);
        K.pinTag('borneo', 'BORNEO', scr(MAP_AT.borneo.clone().add(V(0, 1.4, 0))), t, 33.8, 38.3, { bg: COL.GREEN }, -30);
        K.pinTag('sumatera', 'SUMATERA', scr(MAP_AT.sumatra.clone().add(V(0, 1.4, 0))), t, 34.5, 38.3, { bg: COL.GREEN }, -30);
        K.bubble('nama', 'ORANG UTAN =\nORANG HUTAN!', t, 36.24, 38.3, 1250, 110, FUR);
        return map;
      }],
      // S12 — "Waaah, rupanya orang utan pandai buat katil sendiri!"
      [38.32, 42.32, (t) => {
        const w = keys(t, [[38.34, 0], [38.54, 1], [39.04, 1], [39.24, 0]]);
        forestSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 39.24 ? POSES.thumbsUpR : {}) });
        close(t < 39.24 ? 4.2 : 5.0);
        K.flash(1 - inv(38.32, 38.58, t));
        K.bubble('waah', 'WAAAH!', t, 38.36, 39.18, 430, 140);
        K.bubble('katil', 'PANDAI BUAT\nKATIL SENDIRI!', t, 40.36, 42.3, 430, 100, FUR);
        return forest;
      }],
      // S13 — "Jaga hutan kita, supaya orang utan selamat, ya."
      [42.32, 45.86, (t) => {
        forestSet(t, { ...POSES.thumbsUpR, smile: 1, brow: 0.4 }, { yaw: 0.1, ou: 'wave' });
        camMove(t, 42.32, 45.86, [A_FR.x + 1.6, 3.0, A_FR.z + 8.5], [A_FR.x - 1.4, 5.5, A_FR.z - 4], [A_FR.x + 1.2, 3.4, A_FR.z + 9.5], [A_FR.x - 1.5, 6.0, A_FR.z - 4], 56);
        K.flash(1 - inv(42.32, 42.58, t));
        K.tagAt('jaga', 'JAGA HUTAN KITA!', K.W / 2, 360, t, 42.36, 45.84, COL.GREEN);
        return forest;
      }],
      // S14 — "Apa lagi kita nak belajar lepas ni?"
      [45.86, OUTRO, (t) => {
        forestSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.4);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 45.9, OUTRO - 0.05, [[45.95, -260, -100, '#ffcf33', -12], [46.25, 250, -160, '#3fa2ff', 10], [46.55, 300, 60, '#ffcf33', 14]]);
        return forest;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    nest.set(0, { bend: 1, weave: 1, roofK: 1, rain: 0 });
    nest.roof.position.set(0, 3.25, 0.2);
    nest.mom.pose(G.roof());
    nest.baby.root.visible = true;
    nest.baby.pose({ ...G.rest(), headYaw: 0.5 });
    K.lookCam(V(0.6, 1.8, 8.4), V(0.3, 1.9, 0), 50);
    return { world: nest, badge: 'EPISOD 87', title: 'MACAM MANA ORANG', title2: 'UTAN BUAT SARANG?', style2: FUR, size1: 92, size2: 92, y: 230 };
  },
});
