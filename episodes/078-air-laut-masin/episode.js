// THE CURIOUS AFFAN — Episode 078: "Kenapa Air Laut Masin?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBeach78, buildJourney, buildMeasure, A_BEACH, SHORE_Z, PEAK, SEA_X } from './worlds.js';

const OUTRO = 44.41;
const beach = buildBeach78();
const jour = buildJourney();
const meas = buildMeasure();
const SALT = { top: '#ffffff', bot: '#9fd8ff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => beach.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const beachAff = (t, p = {}, bottle = false) => {
      beach.sea.userData.update(t);
      beach.setFoam(t);
      const a = beach.aff;
      a.root.position.copy(A_BEACH);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      beach.bottle.visible = bottle;
      if (bottle) {
        beach.bottle.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0, 0.1, 0.05));
        beach.bottle.rotation.set(0, 0, 0.2);
      }
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const TASTE = (k) => ({ armR: { reach: [-0.15, lerp(0.6, 1.3, k), lerp(0.4, 0.62, k)], pole: [-1, -0.6, -0.2], wx: -0.6 } });
    return [
      // S1 — Affan at the beach
      [0, 2.2, (t) => {
        beachAff(t, { talk: 0, headYaw: -0.2 });
        camMove(t, 0, 2.2, [A_BEACH.x + 1.4, 2.0, A_BEACH.z + 6.2], [A_BEACH.x - 0.3, 1.0, A_BEACH.z - 3], [A_BEACH.x + 1.1, 1.8, A_BEACH.z + 5.2], [A_BEACH.x - 0.3, 1.0, A_BEACH.z - 3], 50);
        K.epTag(t, 78);
        return beach;
      }],
      // S2 — "Papa! Affan terminum air laut,"
      [2.2, 4.94, (t) => {
        const k = K.sm(3.3, 3.8, t);
        beachAff(t, { brow: 0.5, smile: 1, headPitch: 0.15 * k, ...TASTE(k), talk: t > 3.8 ? 0 : K.talk(t) });
        close(3.4);
        K.papa(t, 2.22, 3.2);
        K.pinTag('teguk', 'TERMINUM AIR LAUT', scr(affHead().add(V(0, -0.5, 0.5))), t, 3.5, 4.92, { bg: COL.BLUE, pointer: 'down' }, -330);
        return beach;
      }],
      // S3 — "masin sangat!"
      [4.94, 6.18, (t) => {
        beachAff(t, { brow: -0.9, smile: 0, wow: 0.35, blink: 0.55, talk: 0, headRoll: 0.08 * Math.sin(t * 20), headPitch: 0.1 });
        const sh = Math.max(0, 1 - (t - 4.94) / 0.8);
        lookCam(front(3.2).add(V(Math.sin(t * 60) * 0.05 * sh, 0, 0)), affHead().add(V(0, -0.35, 0)), 46);
        K.bubble('masin', 'MASIN SANGAT!', t, 4.96, 6.16, 430, 130, SALT, -4);
        return beach;
      }],
      // S4 — "Kenapa air laut masin?"
      [6.18, 7.84, (t) => {
        beachAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.3);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.2, 7.82);
        K.bubble('kenapa', 'KENAPA AIR\nLAUT MASIN?', t, 6.24, 7.82, 430, 110, SALT);
        return beach;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [7.84, 9.76, (t) => {
        const up = keys(t, [[7.86, 0], [8.1, 1], [8.9, 1], [9.2, 0.6]], easeOut);
        beachAff(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(8.9, 9.76, t));
        lookCam(front(3.3).lerp(V(A_BEACH.x, 1.2, SHORE_Z + 1), k), ah.clone().add(V(0, -0.35, 0)).lerp(V(A_BEACH.x, 0.3, SHORE_Z - 6), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(7.95, 9.6, t));
        K.flash(inv(9.4, 9.76, t) ** 2, '236,248,255');
        return beach;
      }],
      // S6 — "Air hujan mengalir atas batu dan tanah, lalu membawa garam yang sangat halus ke dalam sungai."
      [9.76, 16.4, (t) => {
        jour.set(t, { rain: K.sm(9.8, 10.2, t), flow: K.sm(10.4, 11.0, t), saltOn: K.sm(12.8, 13.4, t) });
        camMove(t, 9.76, 16.4, [-5.0, 8.5, 14], [-5.2, 7.5, 0], [-3.0, 4.0, 13], [-2.6, 3.0, 0], 50);
        K.flash(1 - inv(9.76, 10.1, t));
        K.pinTag('hujan', 'AIR HUJAN', scr(V(-6, 11, 0)), t, 9.82, 12.5, { bg: COL.BLUE }, 0);
        K.pinTag('batu', 'BATU & TANAH', scr(V(-7.5, 5.5, 1)), t, 10.94, 13.4, { bg: COL.BROWN }, 0);
        K.tagAt('garam', 'BAWA GARAM YANG SANGAT HALUS', K.W / 2, 360, t, 13.1, 16.38, COL.ORANGE, true);
        K.pinTag('sungai', 'SUNGAI', scr(V(-2.2, 1.0, 0.8)), t, 15.4, 16.38, { bg: COL.BLUE, pointer: 'down' }, -60);
        return jour;
      }],
      // S7 — "Sungai pula mengalir ke laut, membawa garam tu bersama-sama!"
      [16.4, 20.48, (t) => {
        jour.set(t, { rain: 0.4, flow: 1, saltOn: 1, fill: 0.25 * K.sm(17.5, 20.4, t) });
        camMove(t, 16.4, 20.48, [-1.5, 6.5, 15], [-1.2, 2.0, 0], [4.0, 5.5, 15], [4.5, 0.4, 0], 50);
        K.pinTag('laut', 'LAUT', scr(V(SEA_X + 5, 0.5, 0)), t, 17.8, 20.46, { bg: COL.BLUE, pointer: 'down' }, -50);
        K.bubble('bersama', 'GARAM IKUT\nSAMA!', t, 19.3, 20.46, 430, 116, SALT);
        return jour;
      }],
      // S8 — "Bila matahari panaskan laut, air jadi wap dan naik ke langit, tapi garam tertinggal. Lama-kelamaan, laut jadi makin masin!"
      [20.48, 30.52, (t) => {
        jour.set(t, { flow: 1, saltOn: 1, vap: K.sm(22.4, 23.2, t), fill: lerp(0.25, 1, K.sm(26.2, 30.0, t)) });
        camMove(t, 20.48, 30.52, [9.5, 5.5, 18], [9.5, 4.0, 0], [10.5, 1.2, 13], [10.5, -0.6, 0], 50);
        K.flash(1 - inv(20.48, 20.8, t));
        K.pinTag('sun', 'MATAHARI PANASKAN LAUT', scr(V(8, 12, -3)), t, 20.8, 22.6, { bg: '#d8a020', pointer: 'down' }, -80);
        K.tagAt('wap', 'AIR JADI WAP, NAIK KE LANGIT', K.W / 2, 360, t, 22.66, 25.1, COL.BLUE, true);
        K.tagAt('tinggal', 'GARAM TERTINGGAL!', K.W / 2, 360, t, 25.74, 30.5, COL.ORANGE);
        K.bubble('makin', 'MAKIN MASIN!', t, 29.16, 30.5, 1200, 130, SALT);
        return jour;
      }],
      // S9 — "Tahu tak? Dalam satu liter air laut, ada kira-kira 35 gram garam!"
      [30.52, 36.86, (t) => {
        camMove(t, 30.52, 36.86, [-1.6, 4.0, 12.0], [-1.8, 2.0, 0], [0.9, 3.8, 12.8], [0.9, 1.6, 0], 50);
        K.flash(1 - inv(30.52, 30.85, t));
        K.topTag('tahu', 'TAHU TAK?', t, 30.56, 31.4, COL.ORANGE);
        K.pinTag('liter', '1 LITER AIR LAUT', K.scr(V(-2.4, 4.8, 0)), t, 31.82, 36.84, { bg: COL.BLUE, pointer: 'down' }, -40);
        K.pinTag('gram', '± 35 GRAM GARAM', K.scr(V(2.6, 2.2, 0.4)), t, 34.42, 36.84, { bg: COL.ORANGE, pointer: 'down' }, -40);
        return meas;
      }],
      // S10 — "Waaah, rupanya sungai bawa garam ke laut!"
      [36.86, 40.3, (t) => {
        const w = keys(t, [[36.88, 0], [37.05, 1], [37.5, 1], [37.7, 0]]);
        beachAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 37.7 ? POSES.thumbsUpR : {}) });
        if (t < 37.7) close(3.3);
        else camMove(t, 37.7, 40.3, [A_BEACH.x + 0.9, 2.3, A_BEACH.z + 4.4], [A_BEACH.x - 0.3, 0.6, SHORE_Z - 3], [A_BEACH.x + 0.7, 2.1, A_BEACH.z + 3.8], [A_BEACH.x - 0.3, 0.6, SHORE_Z - 3], 50);
        K.flash(1 - inv(36.86, 37.15, t));
        K.bubble('waah', 'WAAAH!', t, 36.9, 37.68, 430, 140);
        K.bubble('sungai', 'SUNGAI BAWA\nGARAM KE LAUT!', t, 38.6, 40.28, 430, 108, SALT);
        return beach;
      }],
      // S11 — "Jangan minum air laut, ya."
      [40.3, 42.2, (t) => {
        beachAff(t, { smile: 1, brow: 0.3, armR: { reach: [-0.5, 0.55, 0.5], pole: [-1, -0.6, -0.3] } }, true);
        close(3.6);
        K.tagAt('jangan', 'JANGAN MINUM AIR LAUT!', K.W / 2, 360, t, 40.32, 42.18, COL.RED);
        K.tagAt('bersih', 'MINUM AIR BERSIH', K.W / 2, 1240, t, 40.9, 42.18, COL.GREEN, true);
        return beach;
      }],
      // S12 — "Apa lagi kita nak belajar lepas ni?"
      [42.2, OUTRO, (t) => {
        beachAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 42.24, OUTRO - 0.05, [[42.3, -260, -100, '#ffcf33', -12], [42.6, 250, -160, '#3fa2ff', 10], [42.9, 300, 60, '#ffcf33', 14]]);
        return beach;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    beach.sea.userData.update(1);
    beach.setFoam(1);
    const a = beach.aff;
    a.root.position.copy(A_BEACH);
    a.pose({ yaw: 0.15, brow: -0.9, smile: 0, wow: 0.4, blink: 0.5, armR: { reach: [-0.15, 1.3, 0.62], pole: [-1, -0.6, -0.2], wx: -0.6 } });
    a.root.updateMatrixWorld(true);
    const ah = a.parts.head.getWorldPosition(V());
    K.lookCam(ah.clone().add(V(0.3, -0.2, 4.4)), ah.clone().add(V(0, 0.5, 0)), 50);
    return { world: beach, badge: 'EPISOD 78', title: 'KENAPA AIR', title2: 'LAUT MASIN?', style2: SALT, y: 260 };
  },
});
