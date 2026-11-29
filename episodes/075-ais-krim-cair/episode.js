// THE CURIOUS AFFAN — Episode 075: "Kenapa Ais Krim Cepat Cair?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark, buildRecipe, buildMicro, buildRace, A_PK } from './worlds.js';

const OUTRO = 46.89;
const park = buildPark();
const rc = buildRecipe();
const mc = buildMicro();
const race = buildRace();
const ICE = { top: '#fff0f6', bot: '#ff7ab8' };
const COOL = { top: '#eaf8ff', bot: '#3fa2ff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => park.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const HOLD = { armR: { reach: [-0.55, 1.0, 0.6], pole: [-1, -0.6, -0.2] } };
    const HOLD_L = { armL: { reach: [0.55, 1.0, 0.6], pole: [1, -0.6, -0.2] } };
    const parkAff = (t, p = {}, melt = 0, drip = false, left = false) => {
      park.setNight(t, 0);
      const a = park.aff;
      a.root.position.copy(A_PK);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...HOLD, ...(left ? HOLD_L : {}), ...p });
      a.root.updateMatrixWorld(true);
      const hand = a.parts.arms[left ? 'L' : 'R'].hand.getWorldPosition(V());
      park.cone.g.position.copy(hand).add(V(0, 0.02, 0.03));
      park.cone.melt(t, melt);
      park.handDrip.visible = drip;
      if (drip) park.handDrip.position.copy(hand).add(V(0.03, 0.03, 0.06));
      park.setHeat(t, melt > 0 ? 1 : 0, park.cone.g.position);
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const coneCam = (d = 1.2) => {
      const c = park.cone.g.position;
      lookCam(c.clone().add(V(0.25, 0.35, d)), c.clone().add(V(0, 0.25, 0)), 46);
    };
    return [
      // S1 — a hot day in the park, Affan with an ice-cream cone
      [0, 2.16, (t) => {
        parkAff(t, { talk: 0 }, 0.1);
        camMove(t, 0, 2.16, [A_PK.x + 1.2, 2.2, A_PK.z + 6.2], [A_PK.x, 1.4, A_PK.z], [A_PK.x + 1.0, 2.0, A_PK.z + 5.2], [A_PK.x, 1.4, A_PK.z], 52);
        K.epTag(t, 75);
        return park;
      }],
      // S2 — "Papa! Ais krim Affan cair, meleleh sampai ke tangan!"
      [2.16, 6.5, (t) => {
        if (t < 3.08) {
          parkAff(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } }, 0.2);
          close(3.4);
          K.papa(t, 2.22, 3.06);
          return park;
        }
        parkAff(t, { brow: 0.6, wow: 0.4, smile: 0.4, talk: 0 }, lerp(0.25, 0.95, easeInOut(inv(3.1, 6.0, t))), t > 5.4);
        coneCam(lerp(1.6, 1.1, easeOut(inv(3.08, 6.5, t))));
        K.flash(1 - inv(3.08, 3.3, t));
        K.bubble('leleh', 'MELELEH!', t, 4.76, 6.48, 430, 140, ICE);
        return park;
      }],
      // S3 — "Kenapa ais krim cepat cair?"
      [6.5, 8.48, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, 0.95, false, true);
        close(3.4);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.52, 8.46);
        K.bubble('kenapa', 'KENAPA AIS KRIM\nCEPAT CAIR?', t, 6.56, 8.46, 430, 100, ICE);
        return park;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.48, 10.48, (t) => {
        const up = keys(t, [[8.5, 0], [8.72, 1], [9.5, 1], [9.8, 0.6]], easeOut);
        parkAff(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } }, 0.95);
        const k = easeIn(inv(9.6, 10.48, t));
        const c = park.cone.g.position;
        lookCam(front(3.4).lerp(c.clone().add(V(0, 0.3, 0.3)), k), affHead().add(V(0, -0.35, 0)).lerp(c, k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.6, 10.3, t));
        K.flash(inv(10.1, 10.48, t) ** 2, '255,236,244');
        return park;
      }],
      // S5 — "Ais krim dibuat daripada susu, gula dan air, yang dibekukan dalam peti sejuk beku."
      [10.48, 16.96, (t) => {
        rc.set(t, easeInOut(inv(14.1, 15.4, t)), sm(15.3, 16.0, t));
        camMove(t, 10.48, 16.96, [-0.2, 2.8, 14.5], [0, 1.3, 0], [0, 2.6, 13.5], [0.2, 1.3, 0], 50);
        K.flash(1 - inv(10.48, 10.75, t));
        K.pinTag('susu', 'SUSU', scr(V(-2.6, 2.2, 1.0)), t, 12.04, 14.1, { bg: COL.BLUE }, -20);
        K.pinTag('gula', 'GULA', scr(V(-1.0, 1.3, 1.0)), t, 13.02, 14.1, { bg: COL.ORANGE }, -20);
        K.pinTag('air', 'AIR', scr(V(0.6, 1.6, 1.0)), t, 13.76, 14.1, { bg: COL.TEAL }, -20);
        K.topTag('beku', 'DIBEKUKAN DALAM PETI SEJUK BEKU', t, 14.52, 16.94, COL.BLUE);
        return rc;
      }],
      // S6 — "Bila keluar dari peti, udara panas di sekeliling memanaskan ais krim. Kristal ais kecil di dalamnya pun cair!"
      [16.96, 24.72, (t) => {
        mc.set(t, { heatK: sm(18.5, 19.1, t), melt: easeInOut(inv(21.8, 24.2, t)), bub: 0.3 });
        camMove(t, 16.96, 24.72, [0, 2.4, 11], [0, 2.3, 0], [0.3, 2.4, 9.5], [0, 2.3, 0], 50);
        K.flash(1 - inv(16.96, 17.24, t));
        K.topTag('keluar', 'KELUAR DARI PETI...', t, 17.0, 18.5, COL.BLUE);
        K.topTag('panas', 'UDARA PANAS MEMANASKAN', t, 18.56, 21.8, COL.ORANGE);
        K.pinTag('kristal', 'KRISTAL AIS', scr(V(-1.5, 3.8, 0.5)), t, 21.84, 23.6, { bg: COL.BLUE }, -30);
        K.bubble('cair', 'CAIR!', t, 23.68, 24.7, 1250, 150, COOL);
        return mc;
      }],
      // S7 — "Hari panas dan cahaya matahari buat ais krim cair lebih cepat. Dalam bilik sejuk, ia cair lebih perlahan."
      [24.72, 32.24, (t) => {
        race.set(t, easeInOut(inv(25.0, 29.2, t)), 0.25 * easeInOut(inv(25.0, 32.0, t)));
        camMove(t, 24.72, 32.24, [0, 3.4, 9.5], [0, 2.0, 0], [0, 3.2, 8.6], [0, 2.1, 0], 50);
        K.flash(1 - inv(24.72, 25.0, t));
        K.pinTag('hot', 'PANAS + MATAHARI', scr(V(-1.5, 3.2, 0)), t, 25.02, 32.22, { bg: COL.ORANGE }, -40);
        K.tagAt('cepat', 'CAIR LEBIH CEPAT!', 300, 1250, t, 27.9, 32.22, COL.RED, true);
        K.pinTag('cool', 'BILIK SEJUK', scr(V(1.5, 3.2, 0)), t, 29.0, 32.22, { bg: COL.BLUE }, -40);
        K.tagAt('perlahan', 'LEBIH PERLAHAN', 780, 1250, t, 31.0, 32.22, COL.GREEN, true);
        return race;
      }],
      // S8 — "Tahu tak? Ais krim penuh dengan buih udara kecil. Sebab itu ia lembut dan ringan!"
      [32.24, 38.84, (t) => {
        mc.set(t, { bub: sm(34.6, 35.2, t) });
        camMove(t, 32.24, 38.84, [0, 2.4, 9.5], [0, 2.3, 0], [-0.4, 2.2, 8.0], [0, 2.2, 0], 50);
        K.flash(1 - inv(32.24, 32.5, t));
        K.topTag('tahu', 'TAHU TAK?', t, 32.26, 33.6, COL.ORANGE);
        K.topTag('buih', 'PENUH BUIH UDARA KECIL', t, 33.76, 37.1, COL.TEAL);
        K.bubble('lembut', 'LEMBUT DAN\nRINGAN!', t, 37.2, 38.82, 1250, 120, ICE);
        return mc;
      }],
      // S9 — "Waaah, rupanya haba buat ais krim cair!"
      [38.84, 42.36, (t) => {
        const w = keys(t, [[38.86, 0], [39.06, 1], [39.56, 1], [39.76, 0]]);
        parkAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1 }, 0.6);
        if (t < 39.76) close(3.3);
        else camMove(t, 39.76, 42.36, [A_PK.x + 0.8, 1.9, A_PK.z + 5.0], [A_PK.x, 1.5, A_PK.z], [A_PK.x + 0.6, 1.8, A_PK.z + 4.4], [A_PK.x, 1.5, A_PK.z], 52);
        K.flash(1 - inv(38.84, 39.12, t));
        K.bubble('waah', 'WAAAH!', t, 38.88, 39.7, 430, 140);
        K.bubble('haba', 'HABA BUAT AIS\nKRIM CAIR!', t, 40.2, 42.34, 430, 104, ICE);
        return park;
      }],
      // S10 — "Makan ais krim di tempat teduh, ya."
      [42.36, 44.7, (t) => {
        park.setNight(t, 0.12);
        parkAff(t, { smile: 1, brow: 0.3, armR: { reach: [-0.5, 1.05, 0.75], pole: [-1, -0.6, -0.2] } }, 0.15);
        park.setNight(t, 0.12);
        close(3.6);
        K.tagAt('teduh', 'MAKAN DI TEMPAT TEDUH!', K.W / 2, 360, t, 42.4, 44.68, COL.GREEN);
        return park;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [44.7, OUTRO, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, 0.2, false, true);
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 44.74, OUTRO - 0.05, [[44.8, -260, -100, '#ffcf33', -12], [45.1, 250, -160, '#3fa2ff', 10], [45.4, 300, 60, '#ffcf33', 14]]);
        return park;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    race.set(2.0, 0.85, 0.1);
    K.lookCam(V(0, 3.6, 10.5), V(0, 2.8, 0), 50);
    return { world: race, badge: 'EPISOD 75', title: 'KENAPA AIS KRIM', title2: 'CEPAT CAIR?', style2: ICE, size1: 96, size2: 120, y: 250 };
  },
});
