// THE CURIOUS AFFAN — Episode 090: "Macam Mana Pokok Minum Air?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark, buildCutaway, buildLeaf, buildCelery, A_PK } from './worlds.js';

const OUTRO = 44.07;
const park = buildPark();
const cut = buildCutaway();
const leaf = buildLeaf();
const cel = buildCelery();
const PLANT = { top: '#f0ffe8', bot: '#3fae4a' };
const WATER = { top: '#eaf8ff', bot: '#2f9bff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => park.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const WATERING = { armR: { reach: [-0.6, 1.55, 0.75], pole: [-1, -0.4, -0.2] }, headPitch: 0.25, lookY: -0.4, headYaw: -0.25 };
    const parkAff = (t, p = {}, can = false, pour = 0) => {
      park.setNight(t, 0);
      const a = park.aff;
      a.root.position.copy(A_PK);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      park.can.visible = can;
      if (can) {
        park.can.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0, -0.02, 0.04));
        park.can.rotation.set(0, Math.PI, -0.15 - 0.45 * pour);
        park.can.scale.setScalar(0.8);
        park.can.updateMatrixWorld(true);
      }
      park.pour(t, can ? pour : 0);
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const potCam = (d = 2.6) => {
      const p = park.pot.position;
      lookCam(V(p.x + 0.9, 1.4, p.z + d), V(p.x + 0.3, 0.8, p.z), 46);
    };
    const pot = () => park.pot.localToWorld(V(0, 1.2, 0));
    return [
      // S1 — Affan waters a potted plant
      [0, 2.12, (t) => {
        parkAff(t, { ...WATERING, talk: 0 }, true, sm(0.3, 0.8, t));
        camMove(t, 0, 2.12, [A_PK.x + 0.6, 2.0, A_PK.z + 5.6], [A_PK.x - 0.4, 1.2, A_PK.z], [A_PK.x + 0.4, 1.8, A_PK.z + 4.8], [A_PK.x - 0.4, 1.2, A_PK.z], 52);
        K.epTag(t, 90);
        return park;
      }],
      // S2 — "Papa! Affan siram pokok, tapi pokok tak ada mulut!"
      [2.12, 6.52, (t) => {
        if (t < 3.1) {
          parkAff(t, { brow: 0.7, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(3.4);
          K.papa(t, 2.2, 3.08);
          return park;
        }
        parkAff(t, { ...WATERING }, true, 1 - sm(4.4, 4.7, t));
        potCam(lerp(3.2, 2.5, easeOut(inv(3.1, 6.5, t))));
        K.flash(1 - inv(3.1, 3.35, t));
        K.pinTag('siram', 'SIRAM POKOK', scr(pot().add(V(0, 0.4, 0))), t, 3.4, 4.5, { bg: COL.BLUE }, -20);
        K.bubble('mulut', 'POKOK TAK ADA\nMULUT!', t, 5.12, 6.5, 430, 104, PLANT);
        return park;
      }],
      // S3 — "Macam mana pokok minum air?"
      [6.52, 8.26, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.4);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.54, 8.24);
        K.bubble('macam', 'MACAM MANA POKOK\nMINUM AIR?', t, 6.58, 8.24, 430, 92, PLANT);
        return park;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.26, 10.14, (t) => {
        const up = keys(t, [[8.28, 0], [8.5, 1], [9.3, 1], [9.6, 0.6]], easeOut);
        parkAff(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.3, 10.14, t));
        const p = park.pot.position;
        lookCam(front(3.4).lerp(V(p.x, 0.9, p.z + 0.4), k), ah.clone().add(V(0, -0.35, 0)).lerp(V(p.x, 0.3, p.z), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.4, 10.0, t));
        K.flash(inv(9.8, 10.14, t) ** 2, '230,255,220');
        return park;
      }],
      // S5 — "Pokok minum guna akar. Akar halus serap air dari dalam tanah."
      [10.14, 15.54, (t) => {
        cut.set(t, { soil: 1, root: sm(13.2, 13.7, t) });
        camMove(t, 10.14, 15.54, [0, -1.0, 11], [0, -1.6, 0], [0, -1.4, 9.5], [0, -1.9, 0], 50);
        K.flash(1 - inv(10.14, 10.45, t));
        K.topTag('akar', 'POKOK MINUM GUNA AKAR', t, 11.5, 13.2, COL.ORANGE);
        K.pinTag('halus', 'AKAR HALUS', scr(V(-1.9, -1.8, 1)), t, 12.8, 15.5, { bg: COL.ORANGE }, -30);
        K.topTag('serap', 'SERAP AIR DARI TANAH', t, 13.28, 15.52, COL.BLUE);
        return cut;
      }],
      // S6 — "Air naik melalui saluran kecil dalam batang, macam straw yang sangat halus, sampai ke daun!"
      [15.54, 22.44, (t) => {
        cut.set(t, { soil: 1, root: 1, stemOn: sm(15.6, 16.2, t), leaf: sm(21.0, 21.6, t) });
        camMove(t, 15.54, 22.44, [0.4, 0.5, 9.5], [0, 0.8, 0], [0.4, 5.6, 11], [0, 5.4, 0], 50, easeInOut);
        K.flash(1 - inv(15.54, 15.8, t));
        K.topTag('saluran', 'SALURAN KECIL DALAM BATANG', t, 16.66, 18.8, COL.PURPLE);
        K.bubble('straw', 'MACAM STRAW\nYANG HALUS!', t, 19.06, 21.1, 1200, 104, WATER);
        K.bubble('daun', 'SAMPAI KE DAUN!', t, 21.76, 22.42, 1200, 110, PLANT);
        return cut;
      }],
      // S7 — "Daun ada lubang kecil yang lepaskan wap air. Bila air keluar dari daun, lebih banyak air ditarik naik dari akar!"
      [22.44, 30.66, (t) => {
        if (t < 25.76) {
          leaf.set(t, sm(22.5, 23.4, t), sm(24.6, 25.2, t));
          camMove(t, 22.44, 25.76, [0, 0, 9], [0, 0, 0], [0.3, -0.4, 7.5], [0, 0, 0], 50);
          K.flash(1 - inv(22.44, 22.7, t));
          K.topTag('lubang', 'LUBANG KECIL DI DAUN', t, 23.04, 24.7, COL.PURPLE);
          K.topTag('wap', 'LEPASKAN WAP AIR', t, 24.74, 25.74, COL.BLUE);
          return leaf;
        }
        cut.set(t, { soil: 1, root: 1, stemOn: 1, leaf: 1, vapour: 1, speed: lerp(0.25, 0.55, sm(27.5, 29, t)) });
        lookCam(V(0.3, 2.2, 17), V(0, 2.0, 0), 50);
        K.flash(1 - inv(25.76, 26.0, t));
        K.topTag('keluar', 'AIR KELUAR DARI DAUN', t, 25.8, 27.4, COL.BLUE);
        const a = scr(V(1.4, -3.2, 1)), b = scr(V(1.4, 5.0, 1));
        K.arrow(a, b, easeOut(inv(27.5, 28.6, t)), COL.GREEN);
        K.bubble('tarik', 'LEBIH BANYAK AIR\nDITARIK NAIK!', t, 28.68, 30.64, 1250, 96, WATER);
        return cut;
      }],
      // S8 — "Tahu tak? Kalau letak batang saderi dalam air berwarna, daunnya pun berubah warna!"
      [30.66, 36.62, (t) => {
        cel.set(t, easeInOut(inv(33.2, 35.9, t)));
        camMove(t, 30.66, 36.62, [0.4, 3.2, 9.6], [0, 2.9, 0], [0.3, 3.4, 8.6], [0, 3.1, 0], 50);
        K.flash(1 - inv(30.66, 30.95, t));
        K.topTag('tahu', 'TAHU TAK?', t, 30.7, 31.9, COL.ORANGE);
        K.pinTag('saderi', 'BATANG SADERI', scr(V(0.35, 4.2, 0.3)), t, 32.48, 34.5, { bg: COL.GREEN }, -20);
        K.pinTag('merah', 'AIR BERWARNA', scr(V(0, 1.2, 1)), t, 33.46, 35.6, { bg: COL.RED }, 40);
        K.bubble('tukar', 'DAUN BERUBAH\nWARNA!', t, 35.7, 36.6, 430, 110, BUB.red);
        return cel;
      }],
      // S9 — "Waaah, rupanya pokok minum dengan akar!"
      [36.62, 39.9, (t) => {
        const w = keys(t, [[36.64, 0], [36.84, 1], [37.34, 1], [37.54, 0]]);
        parkAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 37.54 ? POSES.thumbsUpR : {}) });
        if (t < 37.54) close(3.3);
        else camMove(t, 37.54, 39.9, [A_PK.x + 0.2, 1.8, A_PK.z + 5.0], [A_PK.x - 0.4, 1.4, A_PK.z], [A_PK.x + 0.1, 1.7, A_PK.z + 4.4], [A_PK.x - 0.4, 1.4, A_PK.z], 52);
        K.flash(1 - inv(36.62, 36.9, t));
        K.bubble('waah', 'WAAAH!', t, 36.66, 37.5, 430, 140);
        K.bubble('akar2', 'POKOK MINUM\nDENGAN AKAR!', t, 38.32, 39.88, 430, 104, PLANT);
        return park;
      }],
      // S10 — "Jangan lupa siram pokok, ya."
      [39.9, 41.88, (t) => {
        parkAff(t, { ...WATERING, smile: 1 }, true, sm(40.0, 40.4, t));
        camMove(t, 39.9, 41.88, [A_PK.x + 0.4, 1.8, A_PK.z + 4.6], [A_PK.x - 0.5, 1.1, A_PK.z], [A_PK.x + 0.3, 1.7, A_PK.z + 4.2], [A_PK.x - 0.5, 1.1, A_PK.z], 52);
        K.tagAt('siram2', 'JANGAN LUPA SIRAM POKOK!', K.W / 2, 360, t, 39.94, 41.86, COL.GREEN);
        return park;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [41.88, OUTRO, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 41.92, OUTRO - 0.05, [[41.98, -260, -100, '#ffcf33', -12], [42.28, 250, -160, '#3fa2ff', 10], [42.58, 300, 60, '#ffcf33', 14]]);
        return park;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    cut.set(2.3, { soil: 1, root: 1, stemOn: 1, leaf: 1, vapour: 0.6 });
    K.lookCam(V(0.3, 5.0, 20), V(0, 5.4, 0), 50);
    return { world: cut, badge: 'EPISOD 90', title: 'MACAM MANA POKOK', title2: 'MINUM AIR?', style2: PLANT, size1: 92, size2: 120, y: 250 };
  },
});
