// THE CURIOUS AFFAN — Episode 088: "Berapa Jauh Matahari dari Bumi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark, buildSpace, A_PK, SUN_SKY, SUN, SUN_R, EARTH, EARTH_R } from './worlds.js';

const OUTRO = 44.29;
const park = buildPark();
const sp = buildSpace();
const SUNNY = { top: '#fff8d0', bot: '#ffb020' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => park.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const parkAff = (t, p = {}) => {
      park.setNight(t, 0);
      const a = park.aff;
      a.root.position.copy(A_PK);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const REACH = { armL: { reach: [0.45, 2.9, -0.2], pole: [1, 0, 0.3] }, headPitch: -0.45, lookY: 0.8 };
    // low camera behind-ish Affan looking up at the sun
    const upCam = (t, a, b) => camMove(t, a, b, [A_PK.x + 1.6, 0.7, A_PK.z + 3.4], [A_PK.x - 1.8, 5.5, A_PK.z - 12], [A_PK.x + 1.3, 0.6, A_PK.z + 2.9], [A_PK.x - 2.4, 6.5, A_PK.z - 12], 56);
    const spReset = (t) => {
      sp.spin.rotation.y = t * 0.3;
      sp.sun.rotation.y = t * 0.05;
      sp.sunM.opacity = 1;
      sp.spots.forEach((m) => (m.visible = true));
      sp.tiny.visible = sp.mini.visible = sp.plane.root.visible = sp.pulse.visible = false;
      sp.corona.material.opacity = 0.9;
    };
    const WIDE = () => lookCam(V(0, 1, 34), V(0, 1, 0), 50);
    const sE = () => scr(EARTH.clone().add(V(0, EARTH_R + 0.3, 0)));
    const sS = () => scr(SUN.clone().add(V(0, -SUN_R - 0.3, 0)));
    // a counter badge drawn on the overlay
    const counter = (t, a, b, text, y = 1200, bg = COL.ORANGE) => K.tagAt('ctr' + text.length, text, K.W / 2, y, t, a, b, bg);
    return [
      // S1 — the park, a bright sun
      [0, 2.18, (t) => {
        parkAff(t, { talk: 0, headPitch: -0.3, lookY: 0.6, smile: 1 });
        camMove(t, 0, 2.18, [A_PK.x + 1.2, 2.2, A_PK.z + 6.2], [A_PK.x - 0.5, 2.2, A_PK.z], [A_PK.x + 1.0, 2.0, A_PK.z + 5.2], [A_PK.x - 0.5, 2.3, A_PK.z], 52);
        K.epTag(t, 88);
        return park;
      }],
      // S2 — "Papa! Matahari nampak dekat, macam boleh capai!"
      [2.18, 6.34, (t) => {
        if (t < 3.2) {
          parkAff(t, { brow: 0.7, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(3.4);
          K.papa(t, 2.22, 3.18);
          return park;
        }
        const up = easeOut(inv(3.3, 4.6, t));
        parkAff(t, { smile: 1, brow: 0.5, armL: { reach: [lerp(0.5, 0.6, up), lerp(1.2, 2.3 + 0.05 * Math.sin(t * 6), up), lerp(0.4, 0.65, up)], pole: [1, -0.4, -0.3], point: up }, headPitch: -0.45 * up, lookY: 0.8 * up });
        upCam(t, 3.2, 6.34);
        K.flash(1 - inv(3.2, 3.45, t));
        K.pinTag('dekat', 'NAMPAK DEKAT!', scr(SUN_SKY.clone().add(V(0, -5, 0))), t, 4.0, 5.2, { bg: COL.GREEN }, 30);
        K.bubble('capai', 'MACAM BOLEH\nCAPAI!', t, 5.24, 6.32, 1180, 110, SUNNY);
        return park;
      }],
      // S3 — "Berapa jauh matahari dari Bumi?"
      [6.34, 8.5, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.4);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.36, 8.48);
        K.bubble('jauh', 'BERAPA JAUH\nMATAHARI?', t, 6.4, 8.48, 430, 104, SUNNY);
        return park;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.5, 10.44, (t) => {
        const up = keys(t, [[8.52, 0], [8.74, 1], [9.5, 1], [9.8, 0.6]], easeOut);
        parkAff(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.6, 10.44, t));
        lookCam(front(3.4).lerp(SUN_SKY.clone().add(V(0, -2, 14)), k), ah.clone().add(V(0, -0.35, 0)).lerp(SUN_SKY, k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.6, 10.3, t));
        K.flash(inv(10.1, 10.44, t) ** 2, '255,248,210');
        return park;
      }],
      // S5 — "Matahari sebenarnya sangat jauh, kira-kira 150 juta kilometer!"
      [10.44, 16.54, (t) => {
        spReset(t);
        const k = easeInOut(inv(10.5, 12.6, t));
        lookCam(EARTH.clone().add(V(0, 1.2, 5)).lerp(V(0, 1, 34), k), EARTH.clone().lerp(V(0, 1, 0), k), 50);
        K.flash(1 - inv(10.44, 10.75, t));
        K.pinTag('bumi', 'BUMI', scr(EARTH.clone().add(V(0, -EARTH_R - 0.6, 0))), t, 11.0, 16.5, { bg: COL.BLUE }, 40);
        K.topTag('sangat', 'SANGAT JAUH!', t, 12.28, 13.5, COL.ORANGE);
        const a = sE(), b = sS();
        K.measure({ x: a.x + 120, y: a.y }, { x: b.x + 120, y: b.y }, '150 JUTA KM', easeOut(inv(13.1, 15.4, t)), COL.RED);
        return sp;
      }],
      // S6 — "Kalau naik kapal terbang ke matahari tanpa berhenti, kita perlu hampir 20 tahun!"
      [16.54, 22.6, (t) => {
        spReset(t);
        const pl = sp.plane.root;
        pl.visible = true;
        const u = 0.03 + 0.5 * easeInOut(inv(17.0, 22.4, t));
        pl.position.copy(EARTH).lerp(SUN, u).add(V(0.8, 0, 1));
        pl.rotation.set(0, 0, Math.PI / 2);
        sp.plane.pitch.rotation.x = 0.1 * Math.sin(t * 2);
        const tgt = pl.position.clone();
        lookCam(tgt.clone().add(V(2.2, 0.4, 9)), tgt.clone().add(V(0, 1.6, 0)), 50);
        K.flash(1 - inv(16.54, 16.8, t));
        K.topTag('kapal', 'NAIK KAPAL TERBANG TANPA BERHENTI', t, 16.8, 19.8, COL.BLUE);
        const yrs = Math.floor(20 * clamp(inv(18.0, 21.3, t), 0, 1));
        if (t > 18.0 && t < 21.38) counter(t, 18.0, 21.36, `${yrs} TAHUN...`, 1200, COL.ORANGE);
        K.bubble('20', 'HAMPIR\n20 TAHUN!', t, 21.38, 22.58, 1180, 120, SUNNY);
        return sp;
      }],
      // S7 — "Cahaya matahari laju sangat, tapi tetap ambil 8 minit untuk sampai ke Bumi!"
      [22.6, 27.92, (t) => {
        spReset(t);
        sp.pulse.visible = t > 23.4 && t < 27.4;
        const u = inv(23.5, 27.3, t);
        sp.pulse.position.copy(SUN).add(V(0, -SUN_R, 2)).lerp(EARTH.clone().add(V(0, EARTH_R, 0.5)), u);
        sp.streak.visible = u < 0.98;
        WIDE();
        K.flash(1 - inv(22.6, 22.9, t));
        K.topTag('laju', 'CAHAYA LAJU SANGAT!', t, 23.46, 25.8, COL.ORANGE);
        const m = Math.min(8, Math.floor(8 * u + 0.0001));
        if (t > 23.5 && t < 27.3) counter(t, 23.5, 27.28, `${m} MINIT...`, 1000, COL.PINK);
        K.bubble('8', '8 MINIT!', t, 27.3, 27.9, 1180, 140, SUNNY);
        return sp;
      }],
      // S8 — "Tahu tak? Matahari sangat besar. Lebih sejuta Bumi boleh muat di dalamnya!"
      [27.92, 34.32, (t) => {
        spReset(t);
        const see = sm(31.4, 32.4, t);
        sp.sunM.opacity = 1 - 0.75 * see;
        sp.spots.forEach((m) => (m.visible = see < 0.3));
        sp.corona.material.opacity = 0.9 - 0.5 * see;
        sp.tiny.visible = see > 0.05;
        sp.mini.visible = t > 29.6;
        camMove(t, 27.92, 34.32, [SUN.x + 1.5, SUN.y - 1, 20], [SUN.x + 0.8, SUN.y - 0.5, 0], [SUN.x + 1.2, SUN.y - 1, 17.5], [SUN.x + 0.6, SUN.y - 0.5, 0], 50);
        K.flash(1 - inv(27.92, 28.2, t));
        K.topTag('tahu', 'TAHU TAK?', t, 27.96, 29.1, COL.ORANGE);
        K.topTag('besar', 'MATAHARI SANGAT BESAR!', t, 29.64, 31.5, COL.ORANGE);
        K.pinTag('mini', 'BUMI', scr(sp.mini.position.clone().add(V(0, 0.5, 0))), t, 29.7, 31.5, { bg: COL.BLUE }, -20);
        K.bubble('sejuta', 'LEBIH SEJUTA\nBUMI MUAT!', t, 31.6, 34.3, 1240, 110, SUNNY);
        return sp;
      }],
      // S9 — "Waaah, rupanya matahari jauh dan besar sangat!"
      [34.32, 38.54, (t) => {
        const w = keys(t, [[34.34, 0], [34.54, 1], [35.04, 1], [35.24, 0]]);
        parkAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 35.24 ? POSES.thumbsUpR : {}) });
        if (t < 35.24) close(3.3);
        else camMove(t, 35.24, 38.54, [A_PK.x + 0.8, 1.9, A_PK.z + 5.0], [A_PK.x, 2.4, A_PK.z], [A_PK.x + 0.6, 1.8, A_PK.z + 4.4], [A_PK.x, 2.5, A_PK.z], 52);
        K.flash(1 - inv(34.32, 34.6, t));
        K.bubble('waah', 'WAAAH!', t, 34.36, 35.2, 430, 140);
        K.bubble('jb', 'JAUH DAN\nBESAR SANGAT!', t, 36.34, 38.52, 430, 110, SUNNY);
        return park;
      }],
      // S10 — "Jangan tenung matahari, nanti mata sakit, ya."
      [38.54, 41.96, (t) => {
        parkAff(t, { smile: 0.3, brow: -0.4, blink: 0.65, headYaw: -0.35, armR: { reach: [-0.35, 2.45, 0.8], pole: [-1, -0.5, -0.2] } });
        close(3.6);
        K.tagAt('tenung', 'JANGAN TENUNG MATAHARI!', K.W / 2, 360, t, 38.58, 41.94, COL.RED);
        return park;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [41.96, OUTRO, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 42.0, OUTRO - 0.05, [[42.06, -260, -100, '#ffcf33', -12], [42.36, 250, -160, '#3fa2ff', 10], [42.66, 300, 60, '#ffcf33', 14]]);
        return park;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    sp.earth.position.set(4.6, 2.6, 8);
    sp.spin.rotation.y = 2.2;
    K.lookCam(V(0, 8, 40), V(0, 9, 0), 50);
    return { world: sp, badge: 'EPISOD 88', title: 'BERAPA JAUH', title2: 'MATAHARI?', style2: SUNNY, size2: 120, y: 250 };
  },
});
