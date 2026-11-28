// THE CURIOUS AFFAN — Episode 084: "Kenapa Sotong Pancut Dakwat?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildSea, buildPlates, TANK_AT, A_LR } from './worlds.js';

const OUTRO = 43.75;
const room = buildRoom();
const sea = buildSea();
const pl = buildPlates();
const INK = { top: '#e8e0ff', bot: '#5a3aa0' };
const SEA = { top: '#eaf8ff', bot: '#2f9bff' };
const YAW_TANK = Math.atan2(TANK_AT.x - A_LR.x, TANK_AT.z - A_LR.z);

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    // the little squid in the home tank (tank-local coordinates)
    const SQ_T = V(0.2, 0.62, 0.1);
    const tankLife = (t, inkAt = 99) => {
      const sq = room.sq;
      const k = sm(inkAt, inkAt + 0.6, t);
      sq.root.position.copy(SQ_T).add(V(0.25 * Math.sin(t * 0.5) + 0.45 * k, 0.06 * Math.sin(t * 1.3), 0));
      sq.root.rotation.set(0, 0, 0.1 * Math.sin(t * 0.7));
      sq.set(t, 1, keys(t, [[inkAt, 0], [inkAt + 0.15, 1], [inkAt + 0.5, 0]]));
      room.ink.set(t, sm(inkAt, inkAt + 1.4, t), 0.45, SQ_T.clone().add(V(-0.05, 0, 0.05)), V(-1, 0.1, 0));
      room.bubbles.forEach((b, i) => {
        const u = (t * 0.3 + i * 0.37) % 1;
        b.position.set(0.75 + 0.04 * Math.sin(t * 3 + i), 0.1 + u * 1.0, 0.2);
      });
    };
    const roomAff = (t, p = {}) => {
      const a = room.aff;
      a.root.position.copy(A_LR);
      a.pose({ yaw: YAW_TANK, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (dz = 4.0) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.15, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const tankCam = (d = 1.6) => {
      const fp = room.tank.localToWorld(SQ_T.clone());
      lookCam(fp.clone().add(V(0.1, 0.1, d)), fp.clone().add(V(0, -0.05, 0)), 44);
    };
    // ------------------------------------------------------------ sea helpers
    const SQ = V(1.0, 4.8, 0), FOE = V(-1.8, 1.9, 0.4);
    const head = (o, ang) => o.clone().add(V(-Math.cos(ang) * 0.65, -Math.sin(ang) * 0.65, 0));
    const seaReset = (t) => {
      sea.decoy.root.visible = false;
      sea.ink.set(t, 0, 1, V());
      sea.foe.root.visible = true;
      sea.sq.root.visible = true;
    };
    const placeSq = (t, pos, ang, sq = 0, k = 1) => {
      sea.sq.root.position.copy(pos);
      sea.sq.root.rotation.set(0, 0, ang);
      sea.sq.set(t, k, sq);
    };
    const placeFoe = (t, pos, ang, mouth = 0, k = 1, flip = false) => {
      sea.foe.root.position.copy(pos);
      sea.foe.root.rotation.set(0, flip ? Math.PI : 0, ang);
      sea.foe.set(t, k);
      sea.foe.mouthOpen(mouth);
    };
    const seaCam = (t, a, b) => camMove(t, a, b, [0.2, 3.6, 13.5], [-0.2, 3.5, 0], [-0.2, 3.5, 12.2], [-0.2, 3.5, 0], 50);
    const ANG = 0.55;
    return [
      // S1 — the living room aquarium
      [0, 2.12, (t) => {
        tankLife(t);
        roomAff(t, { yaw: -0.5, headPitch: 0.1, talk: 0 });
        camMove(t, 0, 2.12, [-0.4, 2.3, 6.0], [-0.4, 1.3, -0.4], [-0.3, 2.2, 5.3], [-0.4, 1.3, -0.4], 55);
        K.epTag(t, 84);
        return room;
      }],
      // S2 — "Papa! Dalam akuarium, sotong tu tiba-tiba pancut dakwat hitam!"
      [2.12, 7.08, (t) => {
        tankLife(t, 5.8);
        if (t < 3.06) {
          roomAff(t, { yaw: 0.2, brow: 0.7, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(4.0);
        } else {
          roomAff(t);
          tankCam(lerp(1.9, 1.5, easeOut(inv(3.06, 7.08, t))));
        }
        K.papa(t, 2.16, 3.04);
        K.pinTag('sotong', 'SOTONG', scr(room.tank.localToWorld(room.sq.root.position.clone().add(V(0, 0.28, 0)))), t, 4.42, 5.8, { bg: COL.ORANGE }, -30);
        K.bubble('hitam', 'PANCUT DAKWAT\nHITAM!', t, 6.0, 7.06, 430, 100, INK);
        return room;
      }],
      // S3 — "Kenapa sotong pancut dakwat?"
      [7.08, 9.08, (t) => {
        tankLife(t, 5.8);
        roomAff(t, { yaw: 0.2, ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 7.1, 9.06);
        K.bubble('kenapa', 'KENAPA SOTONG\nPANCUT DAKWAT?', t, 7.14, 9.06, 430, 96, INK);
        return room;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [9.08, 10.88, (t) => {
        tankLife(t);
        const up = keys(t, [[9.1, 0], [9.32, 1], [10.1, 1], [10.4, 0.6]], easeOut);
        roomAff(t, { yaw: 0.2, smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const fp = room.tank.localToWorld(SQ_T.clone());
        const k = easeIn(inv(10.1, 10.88, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(fp.clone().add(V(0, 0, 0.4)), k), ah.clone().add(V(0, -0.6, 0)).lerp(fp.clone().add(V(0, 0, -1)), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(9.2, 10.8, t));
        K.flash(inv(10.55, 10.88, t) ** 2, '220,240,255');
        return room;
      }],
      // S5 — "Bila ada musuh nak tangkap, sotong pancut dakwat hitam ke dalam air."
      [10.88, 15.48, (t) => {
        seaReset(t);
        const app = easeInOut(inv(10.9, 12.6, t));
        const fp = FOE.clone().add(V(-4.5 * (1 - app), -2.5 * (1 - app), 0));
        placeFoe(t, fp, ANG, keys(t, [[11.6, 0], [12.2, 0.8], [13.4, 0.8], [13.8, 0.2]]));
        const sq = sm(13.55, 13.75, t) * (1 - sm(13.9, 14.3, t));
        placeSq(t, SQ.clone().add(V(0.4 * sm(13.6, 14.4, t), 0.2 * sm(13.6, 14.4, t), 0)), ANG, sq);
        sea.ink.set(t, sm(13.6, 15.4, t), 1.4, head(SQ, ANG), V(-Math.cos(ANG), -Math.sin(ANG), 0.2));
        seaCam(t, 10.88, 15.48);
        K.flash(1 - inv(10.88, 11.2, t));
        K.pinTag('musuh', 'MUSUH!', scr(sea.foe.root.position.clone().add(V(0, 1.1, 0))), t, 11.5, 13.5, { bg: COL.RED }, -20);
        K.topTag('pancut', 'SOTONG PANCUT DAKWAT HITAM!', t, 13.64, 15.46, COL.PURPLE);
        return sea;
      }],
      // S6 — "Dakwat tu jadi awan gelap. Musuh keliru, dan sotong cepat-cepat lari!"
      [15.48, 20.88, (t) => {
        seaReset(t);
        placeFoe(t, FOE.clone().add(V(0.2 * Math.sin(t * 1.4), 0, 0)), ANG + 0.25 * Math.sin(t * 1.8), 0.2, 0.6, t > 17.6 && Math.sin(t * 2.2) > 0.4);
        const run = easeIn(inv(19.2, 20.4, t));
        const sp = SQ.clone().add(V(0.4, 0.2, 0)).add(V(Math.cos(ANG) * 9 * run, Math.sin(ANG) * 9 * run, 0));
        placeSq(t, sp, ANG, run > 0 ? 0.5 + 0.5 * Math.sin(t * 20) : 0, 1 + run);
        sea.ink.set(t, 1, 1.4 + 0.5 * sm(15.5, 18, t), head(SQ, ANG), V(-Math.cos(ANG), -Math.sin(ANG), 0.2));
        seaCam(t, 15.48, 20.88);
        K.topTag('awan', 'JADI AWAN GELAP', t, 16.46, 18.4, COL.PURPLE);
        K.qm3(t, scr(sea.foe.root.position.clone().add(V(0.3, 1.4, 0))), 17.54, 19.2);
        K.pinTag('keliru', 'MUSUH KELIRU', scr(sea.foe.root.position.clone().add(V(0, -1.4, 0))), t, 17.84, 19.2, { bg: COL.RED }, 0);
        K.bubble('lari', 'LARI!', t, 19.6, 20.86, 470, 130, BUB.green);
        return sea;
      }],
      // S7 — "Ada sotong yang pancut dakwat berbentuk macam badannya sendiri. Musuh kejar bayang dakwat, bukan sotong!"
      [20.88, 27.4, (t) => {
        seaReset(t);
        const D = SQ.clone();
        // the squid hovers, puffs a squid-shaped blob of ink, then slips away
        const go = easeInOut(inv(22.6, 24.4, t));
        const sp = D.clone().add(V(2.6 * go, 3.4 * go, -1.5 * go));
        placeSq(t, D.clone().lerp(sp, 1), ANG, keys(t, [[22.0, 0], [22.2, 1], [22.7, 0]]));
        sea.sq.root.visible = go < 0.98;
        const dv = sm(22.06, 22.7, t);
        const bite = sm(25.9, 26.4, t);
        sea.decoy.root.visible = dv > 0.01 && bite < 0.99;
        sea.decoy.root.position.copy(D).add(V(-0.7, -0.5, 0.1));
        sea.decoy.root.rotation.set(0, 0, ANG);
        sea.decoy.root.scale.setScalar(1.1 * (1 + 0.1 * dv));
        sea.decoy.set(t, 0.4);
        sea.decoy.mat.opacity = 0.82 * dv * (1 - bite);
        sea.ink.set(t, bite, 1.5, D, V(0.3, 0.2, 0), 1);
        // the predator charges at the decoy
        const ch = easeIn(inv(24.7, 26.0, t));
        placeFoe(t, FOE.clone().lerp(D.clone().add(V(-1.8, -1.0, 0.4)), ch), ANG, keys(t, [[24.7, 0], [25.6, 1], [26.0, 1], [26.3, 0]]), 1 + ch);
        camMove(t, 20.88, 27.4, [0.4, 4.4, 11.5], [0.2, 4.6, 0], [-0.2, 4.4, 12.5], [0.2, 4.8, 0], 50);
        K.flash(1 - inv(20.88, 21.2, t));
        K.topTag('bentuk', 'DAKWAT BERBENTUK SOTONG!', t, 22.48, 24.6, COL.PURPLE);
        K.pinTag('kejar', 'MUSUH KEJAR BAYANG', scr(sea.foe.root.position.clone().add(V(0, -1.3, 0))), t, 24.72, 26.4, { bg: COL.RED }, 0);
        K.bubble('bukan', 'BUKAN SOTONG!', t, 26.44, 27.38, 1220, 110, INK);
        return sea;
      }],
      // S8 — "Tahu tak? Dakwat sotong boleh dimakan, dan digunakan untuk buat nasi dan mi berwarna hitam!"
      [27.4, 34.82, (t) => {
        pl.sq.set(t, 1);
        pl.sq.root.position.y = 3.9 + 0.12 * Math.sin(t * 1.5);
        camMove(t, 27.4, 34.82, [0, 4.6, 9.4], [0, 1.6, 0], [0, 4.0, 8.2], [0, 1.4, 0], 50);
        K.flash(1 - inv(27.4, 27.7, t));
        K.topTag('tahu', 'TAHU TAK?', t, 27.44, 28.8, COL.ORANGE);
        K.topTag('makan', 'DAKWAT SOTONG BOLEH DIMAKAN!', t, 29.9, 34.8, COL.GREEN);
        K.pinTag('nasi', 'NASI HITAM', scr(V(-2.0, 1.5, 0)), t, 32.26, 34.8, { bg: COL.PURPLE }, -40);
        K.pinTag('mi', 'MI HITAM', scr(V(2.0, 1.4, 0)), t, 33.1, 34.8, { bg: COL.PURPLE }, -40);
        return pl;
      }],
      // S9 — "Waaah, rupanya dakwat ialah perisai rahsia sotong!"
      [34.82, 39.02, (t) => {
        tankLife(t);
        const w = keys(t, [[34.84, 0], [35.04, 1], [35.6, 1], [35.8, 0]]);
        roomAff(t, { yaw: 0.2, wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 35.8 ? POSES.thumbsUpR : {}) });
        close(t < 35.8 ? 4.0 : 4.8);
        K.flash(1 - inv(34.82, 35.1, t));
        K.bubble('waah', 'WAAAH!', t, 34.86, 35.7, 430, 140);
        K.bubble('perisai', 'PERISAI RAHSIA\nSOTONG!', t, 37.1, 39.0, 430, 100, INK);
        return room;
      }],
      // S10 — "Jaga laut kita supaya bersih, ya."
      [39.02, 41.6, (t) => {
        seaReset(t);
        sea.foe.root.visible = false;
        placeSq(t, V(-0.6 + 0.5 * (t - 39.02), 3.8 + 0.2 * Math.sin(t * 2), 0), 0.25 + 0.1 * Math.sin(t * 1.5), 0.3 + 0.3 * Math.sin(t * 5));
        lookCam(V(0.2, 3.9, 9.5), V(0.2, 3.8, 0), 48);
        K.flash(1 - inv(39.02, 39.3, t));
        K.tagAt('bersih', 'JAGA LAUT BERSIH!', K.W / 2, 360, t, 39.06, 41.58, COL.TEAL);
        return sea;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [41.6, OUTRO, (t) => {
        tankLife(t);
        roomAff(t, { yaw: 0.2, ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 41.64, OUTRO - 0.05, [[41.7, -260, -100, '#ffcf33', -12], [42.0, 250, -160, '#3fa2ff', 10], [42.3, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const A = 0.55;
    sea.decoy.root.visible = false;
    sea.sq.root.position.set(1.5, 4.4, 0);
    sea.sq.root.rotation.set(0, 0, A);
    sea.sq.set(1.3, 1, 0.6);
    sea.foe.root.position.set(-1.7, 1.2, 0.4);
    sea.foe.root.rotation.set(0, 0, A);
    sea.foe.set(0.4, 1);
    sea.foe.mouthOpen(0.4);
    sea.ink.set(2, 1, 1.3, V(0.95, 3.95, 0), V(-Math.cos(A), -Math.sin(A), 0.2));
    K.lookCam(V(0, 3.8, 13), V(0, 4.6, 0), 52);
    return { world: sea, badge: 'EPISOD 84', title: 'KENAPA SOTONG', title2: 'PANCUT DAKWAT?', style2: INK, size2: 110, y: 250 };
  },
});
