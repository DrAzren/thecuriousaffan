// THE CURIOUS AFFAN — Episode 091: "Kenapa Siput Ada Cangkerang?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark91, buildMacro91, A_PK } from './worlds.js';

const OUTRO = 46.81;
const park = buildPark91();
const mac = buildMacro91();
const SHELL = { top: '#fff2dc', bot: '#c9782a' };
const LEAF = { top: '#f0ffe8', bot: '#3fbf5f' };
const FULL = 4 * Math.PI;

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => park.aff.parts.head.getWorldPosition(V());
    const SN = park.snail.root.position;
    const YAW_SN = Math.atan2(SN.x - A_PK.x, SN.z - A_PK.z);
    const parkSet = (t, p = {}, snail = {}) => {
      const a = park.aff;
      a.root.position.copy(A_PK);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      park.snail.set({ crawl: t, ...snail });
      park.snail.root.position.x = A_PK.x - 0.75 + 0.02 * t * 0.1;
    };
    const close = (d = 3.4) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.35, 0.1, d)), ah.clone().add(V(0, -0.35, 0)), 46);
    };
    const snailCam = (d = 1.0) => lookCam(SN.clone().add(V(0.3, 0.24, d)), SN.clone().add(V(0.06, 0.1, 0)), 42);
    const macSet = (t, s = {}, { x = 0, scale = 1, trail = null } = {}) => {
      const sn = mac.snail;
      sn.root.position.set(x, 0, 0);
      sn.root.scale.setScalar(scale);
      sn.set({ crawl: t, ...s });
      mac.bird.root.visible = false;
      if (trail) mac.setTrail(trail[0], trail[1]);
      else mac.setTrail(0, 0);
      sn.root.updateMatrixWorld(true);
      return sn;
    };
    const macCam = (k = 0) => lookCam(V(0.7 - 0.3 * k, 1.8 - 0.2 * k, 7.6 - 1.0 * k), V(0.35, 0.95, 0), 46);
    return [
      // S1 — the park, the hibiscus bush
      [0, 2.28, (t) => {
        parkSet(t, { talk: 0, yaw: YAW_SN + 0.4 });
        camMove(t, 0, 2.28, [A_PK.x + 1.0, 2.2, A_PK.z + 6.2], [A_PK.x - 0.6, 1.2, A_PK.z], [A_PK.x + 0.8, 2.0, A_PK.z + 5.2], [A_PK.x - 0.6, 1.1, A_PK.z], 50);
        K.epTag(t, 91);
        return park;
      }],
      // S2 — "Papa!"
      [2.28, 3.14, (t) => {
        parkSet(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
        close(3.4);
        K.papa(t, 2.32, 3.12);
        return park;
      }],
      // S3 — "Siput dekat pokok bunga tu bawa rumah atas belakang!"
      [3.14, 6.52, (t) => {
        parkSet(t, { talk: 0 });
        snailCam(lerp(1.15, 0.85, easeOut(inv(3.14, 6.52, t))));
        K.flash(1 - inv(3.14, 3.38, t));
        K.pinTag('rumah0', 'RUMAH ATAS BELAKANG!', scr(SN.clone().add(V(-0.02, 0.32, 0))), t, 4.76, 6.5, { bg: COL.BROWN }, -30);
        return park;
      }],
      // S4 — "Kenapa siput ada cangkerang?"
      [6.52, 8.44, (t) => {
        parkSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.4);
        K.flash(1 - inv(6.52, 6.76, t));
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.54, 8.42);
        K.bubble('kenapa', 'KENAPA SIPUT ADA\nCANGKERANG?', t, 6.58, 8.42, 430, 96, SHELL);
        return park;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [8.44, 10.48, (t) => {
        const up = keys(t, [[8.48, 0], [8.7, 1], [9.5, 1], [9.8, 0.6]], easeOut);
        parkSet(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.6, 10.48, t));
        lookCam(ah.clone().add(V(0.35, 0.1, 3.4)).lerp(SN.clone().add(V(0.05, 0.12, 0.35)), k), ah.clone().add(V(0, -0.35, 0)).lerp(SN, k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.6, 10.3, t));
        K.flash(inv(10.1, 10.48, t) ** 2, '255,244,226');
        return park;
      }],
      // S6 — "Cangkerang ialah rumah dan perisai siput."
      [10.48, 13.72, (t) => {
        const sn = macSet(t);
        macCam(easeOut(inv(10.48, 13.72, t)));
        K.flash(1 - inv(10.48, 10.74, t));
        const sh = sn.shell.getWorldPosition(V());
        K.pinTag('rumah', 'RUMAH', scr(sh.clone().add(V(-0.4, 0.9, 0))), t, 11.48, 13.7, { bg: COL.ORANGE }, -20);
        K.pinTag('perisai', 'PERISAI', scr(sh.clone().add(V(0.6, 0.6, 0))), t, 12.28, 13.7, { bg: COL.BLUE }, -20);
        return mac;
      }],
      // S7 — "Bila ada bahaya, siput masuk ke dalam cangkerang."
      [13.72, 17.3, (t) => {
        const h = easeInOut(inv(14.7, 15.7, t)) * (1 - easeInOut(inv(16.6, 17.3, t)) * 0);
        macSet(t, { hide: h });
        const b = mac.bird;
        b.root.visible = t > 13.9 && t < 16.6;
        const u = inv(13.9, 16.6, t);
        const p0 = V(-5, 5.0, 1.5), p1 = V(-0.6, 2.7, 1.0), p2 = V(6, 6.5, -2);
        const bp = u < 0.45 ? p0.clone().lerp(p1, easeOut(u / 0.45)) : p1.clone().lerp(p2, easeIn((u - 0.45) / 0.55));
        b.root.position.copy(bp);
        b.root.scale.setScalar(3.0);
        b.root.rotation.set(0, u < 0.45 ? 1.2 : 1.9, u < 0.45 ? -0.3 : 0.3);
        b.flap(t, 1);
        macCam(0.6);
        K.flash(1 - inv(13.72, 13.98, t));
        K.topTag('bahaya', 'BAHAYA!', t, 14.0, 15.4, COL.RED);
        K.bubble('masuk', 'MASUK KE DALAM\nCANGKERANG!', t, 15.48, 17.28, 1250, 100, SHELL);
        return mac;
      }],
      // S8 — "Cangkerang dibuat oleh badan siput sendiri, dan ia membesar sedikit demi sedikit bersama siput!"
      [17.3, 24.18, (t) => {
        const g = easeInOut(inv(20.4, 23.8, t));
        const sn = macSet(t, { coils: lerp(3.0 * Math.PI, FULL, g), hide: 1 - easeOut(inv(17.34, 17.9, t)) }, { scale: lerp(0.6, 1.0, g) });
        lookCam(V(0.5, 1.5, 6.2), V(0.25, 0.8, 0), 46);
        K.flash(1 - inv(17.3, 17.56, t));
        K.topTag('badan', 'DIBUAT OLEH BADAN SIPUT', t, 17.92, 20.6, COL.ORANGE);
        K.topTag('besar', 'MEMBESAR SEDIKIT DEMI SEDIKIT', t, 20.68, 24.16, COL.GREEN);
        if (t > 20.4) {
          const sh = sn.shell.getWorldPosition(V());
          K.pinTag('baru', 'BAHAGIAN BARU', scr(sh.clone().add(V(0.15, -0.45 * lerp(0.6, 1, g), 0.6))), t, 21.2, 24.16, { bg: COL.PINK }, 60);
        }
        return mac;
      }],
      // S9 — "Siput bergerak perlahan atas lendir yang licin. Lendir tu juga jaga badannya supaya tak kering."
      [24.18, 30.98, (t) => {
        const x = lerp(-2.4, 0.6, inv(24.18, 30.98, t));
        macSet(t * 1.5, {}, { x, trail: [-4.2, x - 0.9] });
        camMove(t, 24.18, 30.98, [-1.2, 1.6, 6.4], [-1.3, 0.6, 0], [0.9, 1.8, 6.4], [0.6, 0.7, 0], 46);
        K.flash(1 - inv(24.18, 24.44, t));
        K.topTag('perlahan', 'BERGERAK PERLAHAN...', t, 24.62, 26.0, COL.BROWN);
        K.pinTag('lendir', 'LENDIR LICIN', scr(V(x - 1.8, 0.05, 0.3)), t, 26.06, 30.96, { bg: COL.BLUE }, 60);
        K.bubble('kering', 'BADAN TAK\nKERING!', t, 28.52, 30.96, 430, 110, { top: '#eaf8ff', bot: '#3fa2ff' });
        return mac;
      }],
      // S10 — "Tahu tak? Mata siput ada di hujung sesungutnya, dan siput boleh tarik matanya masuk ke dalam!"
      [30.98, 38.42, (t) => {
        const e = 1 - easeInOut(inv(35.9, 36.5, t)) + easeOut(inv(37.6, 38.3, t));
        const sn = macSet(t, { eye: Math.min(1, e) }, { x: 0.6 });
        const hd = sn.head.getWorldPosition(V());
        lookCam(hd.clone().add(V(1.2, 0.7, 3.8)), hd.clone().add(V(-0.1, 0.4, 0)), 44);
        K.flash(1 - inv(30.98, 31.24, t));
        K.topTag('tahu', 'TAHU TAK?', t, 31.0, 32.0, COL.ORANGE);
        const tip = sn.stalks[1].eye.getWorldPosition(V());
        K.pinTag('mata', 'MATA', scr(tip.clone().add(V(0, 0.15, 0))), t, 32.04, 35.8, { bg: COL.PURPLE }, -20);
        K.topTag('hujung', 'DI HUJUNG SESUNGUT', t, 33.36, 35.8, COL.PURPLE);
        K.bubble('tarik', 'TARIK MASUK!', t, 36.0, 38.4, 1250, 130, SHELL);
        return mac;
      }],
      // S11 — "Waaah, rupanya cangkerang siput ialah rumah yang membesar!"
      [38.42, 42.98, (t) => {
        const w = keys(t, [[38.44, 0], [38.64, 1], [39.14, 1], [39.34, 0]]);
        parkSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 39.34 ? POSES.thumbsUpR : {}) });
        close(t < 39.34 ? 3.4 : 4.0);
        K.flash(1 - inv(38.42, 38.68, t));
        K.bubble('waah', 'WAAAH!', t, 38.46, 39.28, 430, 140);
        K.bubble('membesar', 'RUMAH YANG\nMEMBESAR!', t, 41.18, 42.96, 430, 110, SHELL);
        return park;
      }],
      // S12 — "Jangan pijak siput, ya."
      [42.98, 44.62, (t) => {
        parkSet(t, { smile: 0.8, brow: 0.3, yaw: YAW_SN + 0.3, armR: { reach: [-0.6, 1.55, 0.6], pole: [-1, -0.5, -0.4] } });
        lookCam(SN.clone().add(V(0.9, 0.45, 2.6)), SN.clone().add(V(0.4, 0.95, -0.4)), 50);
        K.tagAt('pijak', 'JANGAN PIJAK SIPUT!', K.W / 2, 360, t, 43.0, 44.6, COL.RED);
        return park;
      }],
      // S13 — "Apa lagi kita nak belajar lepas ni?"
      [44.62, OUTRO, (t) => {
        parkSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 44.66, OUTRO - 0.05, [[44.7, -260, -100, '#ffcf33', -12], [45.0, 250, -160, '#3fa2ff', 10], [45.3, 300, 60, '#ffcf33', 14]]);
        return park;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    mac.snail.root.position.set(0, 0, 0);
    mac.snail.root.scale.setScalar(1);
    mac.snail.set({ crawl: 0.3 });
    mac.bird.root.visible = false;
    mac.setTrail(-3, -0.9);
    K.lookCam(V(1.0, 1.6, 5.6), V(0.3, 1.0, 0), 46);
    return { world: mac, badge: 'EPISOD 91', title: 'KENAPA SIPUT ADA', title2: 'CANGKERANG?', style2: SHELL, size1: 100, size2: 120, y: 250 };
  },
});
