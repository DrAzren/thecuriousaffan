// THE CURIOUS AFFAN — Episode 074: "Macam Mana Telur Jadi Anak Ayam?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildYard, buildEgg, buildHatch, NEST, A_YARD } from './worlds.js';

const OUTRO = 46.09;
const yd = buildYard();
const eg = buildEgg();
const ht = buildHatch();
const EGG = { top: '#fffaf0', bot: '#ffc21a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => yd.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const HOLD = { armL: { reach: [0.12, 0.85, 0.8], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.12, 0.85, 0.8], pole: [-1, -0.6, -0.2] }, headPitch: 0.35, lookY: -0.6 };
    const yardSet = (t, p = {}, { hold = false, lift = 0, spin = 0 } = {}) => {
      const a = yd.aff;
      a.root.position.copy(A_YARD);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      yd.hen.root.position.set(NEST.x, 0.1 + 0.25 * lift, NEST.z);
      yd.hen.body.rotation.z = 0.04 * Math.sin(t * 1.8);
      yd.hen.head.rotation.set(0, 0.3 * Math.sin(t * 0.9), 0.15 * Math.sin(t * 2.6));
      yd.eggs.forEach((e, i) => (e.rotation.set(spin * (2 + i), 0, 0.3 + spin * 3)));
      yd.chick.root.visible = hold;
      if (hold) {
        const l = a.parts.arms.L.hand.getWorldPosition(V()), r = a.parts.arms.R.hand.getWorldPosition(V());
        yd.chick.root.position.copy(l).add(r).multiplyScalar(0.5).add(V(0, 0.02, 0.05));
        yd.chick.root.rotation.set(0, -Math.PI / 2 + 0.5, 0);
        yd.chick.head.rotation.z = 0.15 * Math.sin(t * 3);
      }
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const nestCam = (d = 3.2) => lookCam(V(NEST.x + 1.4, 1.3, NEST.z + d), V(NEST.x, 0.7, NEST.z), 46);
    return [
      // S1 — the kampung yard, a hen on her nest
      [0, 2.06, (t) => {
        yardSet(t, { talk: 0, headYaw: -0.4 });
        camMove(t, 0, 2.06, [2.6, 2.4, 7.2], [-0.2, 1.0, -0.4], [2.2, 2.2, 6.4], [-0.2, 1.0, -0.4], 52);
        K.epTag(t, 74);
        return yd;
      }],
      // S2 — "Papa! Ibu ayam duduk atas telur lama sangat!"
      [2.06, 5.94, (t) => {
        if (t < 3.04) {
          yardSet(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(3.4);
          K.papa(t, 2.12, 3.0);
          return yd;
        }
        yardSet(t, {});
        nestCam(lerp(3.6, 3.0, easeOut(inv(3.04, 5.94, t))));
        K.flash(1 - inv(3.04, 3.3, t));
        K.pinTag('ibu', 'IBU AYAM', scr(yd.hen.head.getWorldPosition(V()).add(V(0, 0.5, 0))), t, 3.08, 4.9, { bg: COL.ORANGE }, -20);
        K.bubble('lama', 'LAMA SANGAT!', t, 5.1, 5.92, 430, 130, EGG);
        return yd;
      }],
      // S3 — "Macam mana telur jadi anak ayam?"
      [5.94, 7.94, (t) => {
        yardSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.4);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 5.96, 7.92);
        K.bubble('macam', 'MACAM MANA TELUR\nJADI ANAK AYAM?', t, 6.0, 7.92, 430, 92, EGG);
        return yd;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [7.94, 9.98, (t) => {
        const up = keys(t, [[7.96, 0], [8.18, 1], [9.0, 1], [9.3, 0.6]], easeOut);
        yardSet(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const k = easeIn(inv(9.1, 9.98, t));
        const egg = yd.eggs[1].getWorldPosition(V());
        lookCam(front(3.4).lerp(egg.clone().add(V(0, 0.3, 0.6)), k), affHead().add(V(0, -0.35, 0)).lerp(egg, k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.1, 9.8, t));
        K.flash(inv(9.62, 9.98, t) ** 2, '255,248,230');
        return yd;
      }],
      // S5 — "Dalam telur, ada titik kecil yang membesar jadi anak ayam. Kuning telur pula ialah makanannya."
      [9.98, 16.84, (t) => {
        eg.set(t, easeInOut(inv(12.2, 14.2, t)), 0);
        camMove(t, 9.98, 16.84, [0, 0.2, 10.5], [0, 0, 0], [0.3, 0.4, 9.0], [0.2, 0.1, 0], 50);
        K.flash(1 - inv(9.98, 10.25, t));
        K.topTag('dalam', 'DALAM TELUR', t, 10.0, 11.3, COL.ORANGE);
        K.pinTag('titik', 'TITIK KECIL', scr(V(0.2, 0.6, 0.7)), t, 11.36, 12.6, { bg: COL.RED }, -40);
        K.topTag('besar', 'MEMBESAR JADI ANAK AYAM', t, 12.36, 14.3, COL.GREEN);
        K.pinTag('kuning', 'KUNING TELUR = MAKANAN', scr(V(-0.3, -0.9, 0.4)), t, 14.34, 16.82, { bg: COL.GOLD }, 60);
        return eg;
      }],
      // S6 — "Ibu ayam duduk atas telur untuk panaskannya, dan pusingkan telur supaya anak ayam membesar dengan baik!"
      [16.84, 24.06, (t) => {
        if (t < 20.2) {
          eg.set(t, 0.7, sm(17.0, 17.6, t));
          lookCam(V(0.3, 0.4, 9.0), V(0.2, 0.1, 0), 50);
          K.flash(1 - inv(16.84, 17.1, t));
          K.topTag('panas', 'IBU AYAM PANASKAN TELUR', t, 16.9, 20.18, COL.ORANGE);
          return eg;
        }
        const lift = keys(t, [[20.2, 0], [20.6, 1], [23.4, 1], [23.9, 0]], easeInOut);
        yardSet(t, {}, { lift, spin: easeInOut(inv(20.6, 23.0, t)) });
        nestCam(2.4);
        K.flash(1 - inv(20.2, 20.45, t));
        K.topTag('pusing', 'PUSINGKAN TELUR', t, 20.24, 22.3, COL.PURPLE);
        K.bubble('baik', 'MEMBESAR\nDENGAN BAIK!', t, 22.36, 24.04, 1200, 110, BUB.green);
        return yd;
      }],
      // S7 — "Selepas 21 hari, anak ayam patuk kulit telur dengan gigi kecil di hujung paruhnya, lalu keluar!"
      [24.06, 31.38, (t) => {
        ht.set(t, { crackK: easeOut(inv(25.7, 27.6, t)), peck: t > 25.6 && t < 30.2 ? 1 : 0, pop: easeOut(inv(30.18, 30.8, t)), out: easeOut(inv(30.3, 31.0, t)) });
        camMove(t, 24.06, 31.38, [0.4, 2.6, 7.5], [0, 1.4, 0], [0.3, 2.4, 6.6], [0, 1.6, 0], 50);
        K.flash(1 - inv(24.06, 24.32, t));
        K.bubble('21', '21 HARI', t, 24.48, 25.66, 430, 130, EGG);
        K.topTag('patuk', 'PATUK KULIT TELUR', t, 26.54, 28.0, COL.ORANGE);
        if (t > 30.3) K.pinTag('gigi', 'GIGI TELUR', scr(ht.chick.head.localToWorld(V(0.26, 0.04, 0))), t, 30.3, 31.36, { bg: COL.BLUE }, -40);
        else K.topTag('gigi0', 'GIGI KECIL DI HUJUNG PARUH', t, 28.06, 30.1, COL.BLUE);
        K.bubble('keluar', 'KELUAR!', t, 30.48, 31.36, 1250, 140, BUB.green);
        return ht;
      }],
      // S8 — "Tahu tak? Gigi telur tu akan tanggal sendiri, beberapa hari selepas anak ayam menetas."
      [31.38, 37.9, (t) => {
        ht.set(t, { crackK: 1, pop: 1, out: 1 });
        ht.chick.tooth.visible = t < 34.2;
        const tip = ht.chick.head.localToWorld(V(0.26, 0.04, 0));
        camMove(t, 31.38, 37.9, [tip.x + 0.6, tip.y + 0.3, tip.z + 2.6], [tip.x, tip.y - 0.2, tip.z], [tip.x + 1.2, tip.y + 0.6, tip.z + 4.2], [tip.x - 0.2, tip.y - 0.5, tip.z], 46);
        K.flash(1 - inv(31.38, 31.65, t));
        K.topTag('tahu', 'TAHU TAK?', t, 31.4, 32.4, COL.ORANGE);
        K.topTag('tanggal', 'GIGI TELUR TANGGAL SENDIRI', t, 32.42, 35.8, COL.PURPLE);
        K.topTag('menetas', 'BEBERAPA HARI SELEPAS MENETAS', t, 35.84, 37.88, COL.GREEN);
        return ht;
      }],
      // S9 — "Waaah, rupanya anak ayam membesar dalam telur!"
      [37.9, 41.68, (t) => {
        const w = keys(t, [[37.92, 0], [38.12, 1], [38.62, 1], [38.82, 0]]);
        yardSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 38.82 ? POSES.thumbsUpR : {}) });
        if (t < 38.82) close(3.3);
        else camMove(t, 38.82, 41.68, [2.2, 2.0, 6.0], [0, 1.2, 0], [2.0, 1.9, 5.4], [0, 1.2, 0], 52);
        K.flash(1 - inv(37.9, 38.18, t));
        K.bubble('waah', 'WAAAH!', t, 37.94, 38.76, 430, 140);
        K.bubble('dalam2', 'MEMBESAR\nDALAM TELUR!', t, 39.86, 41.66, 430, 110, EGG);
        return yd;
      }],
      // S10 — "Pegang anak ayam perlahan-lahan, ya."
      [41.68, 43.94, (t) => {
        yardSet(t, { ...HOLD, smile: 1 }, { hold: true });
        lookCam(front(2.6).add(V(-0.1, -0.35, 0)), affHead().add(V(0, -0.65, 0)), 46);
        K.tagAt('pegang', 'PEGANG PERLAHAN-LAHAN!', K.W / 2, 360, t, 41.72, 43.92, COL.GREEN);
        K.hearts(t, K.W / 2, 1100, 41.9, 43.8, 4, 74);
        return yd;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [43.94, OUTRO, (t) => {
        yardSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 43.98, OUTRO - 0.05, [[44.04, -260, -100, '#ffcf33', -12], [44.34, 250, -160, '#3fa2ff', 10], [44.64, 300, 60, '#ffcf33', 14]]);
        return yd;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    ht.set(0.5, { crackK: 1, pop: 0.7, out: 1 });
    K.lookCam(V(0.4, 3.0, 7.2), V(0, 2.0, 0), 50);
    return { world: ht, badge: 'EPISOD 74', title: 'MACAM MANA TELUR', title2: 'JADI ANAK AYAM?', style2: EGG, size1: 92, size2: 104, y: 250 };
  },
});
