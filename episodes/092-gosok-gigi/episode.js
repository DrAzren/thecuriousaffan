// THE CURIOUS AFFAN — Episode 092: "Kenapa Kita Kena Gosok Gigi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBath, buildTooth, A_B } from './worlds.js';

const OUTRO = 43.73;
const bath = buildBath();
const th = buildTooth();
const MINT = { top: '#eafff8', bot: '#3fd0a0' };
const OUCH = { top: '#fff0f0', bot: '#ff5a5a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => bath.aff.parts.head.getWorldPosition(V());
    const BRUSHING = (t) => ({ armR: { reach: [-0.05 + 0.06 * Math.sin(t * 14), 1.5, 0.66], pole: [-1, -0.6, -0.2], wx: -0.2 } });
    const bathSet = (t, p = {}, brush = 0) => {
      const a = bath.aff;
      a.root.position.copy(A_B);
      a.pose({ yaw: 0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      bath.brush.g.visible = brush > 0;
      bath.cupBrush.g.visible = brush <= 0;
      if (brush > 0) {
        bath.brush.g.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0.05, 0.02, 0.06));
        bath.brush.g.rotation.set(0, 0, brush > 1 ? 1.35 : 0.3);
      }
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const toothCam = (t, a, b, d0 = 8.0, d1 = 7.0, y = 0.7) => camMove(t, a, b, [0.3, y + 3.6, d0], [0, y, 0], [0.2, y + 3.2, d1], [0, y, 0], 50);
    const SLEEPY = { smile: 0, brow: -0.6, blink: 0.55, headRoll: 0.12, headPitch: 0.1 };
    return [
      // S1 — bathroom at bedtime
      [0, 2.24, (t) => {
        bathSet(t, { ...SLEEPY, talk: 0 });
        camMove(t, 0, 2.24, [0.6, 2.6, 7.6], [0, 2.2, 0], [0.5, 2.6, 6.8], [0, 2.3, 0], 52);
        K.epTag(t, 92);
        return bath;
      }],
      // S2 — "Papa! Affan malas gosok gigi malam ni!"
      [2.24, 5.46, (t) => {
        if (t < 3.16) {
          bathSet(t, { brow: 0.4, smile: 0.6, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(4.0);
          K.papa(t, 2.3, 3.14);
          return bath;
        }
        bathSet(t, { ...SLEEPY, talk: K.talk(t), headRoll: 0.12 + 0.05 * Math.sin(t * 1.5) });
        close(4.6);
        K.bubble('malas', 'MALASNYA...', t, 3.46, 5.44, 430, 130, { top: '#f0f0ff', bot: '#9a7cff' });
        return bath;
      }],
      // S3 — "Kenapa kita kena gosok gigi?"
      [5.46, 7.38, (t) => {
        bathSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 5.48, 7.36);
        K.bubble('kenapa', 'KENAPA KENA\nGOSOK GIGI?', t, 5.52, 7.36, 430, 104, MINT);
        return bath;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [7.38, 9.26, (t) => {
        const up = keys(t, [[7.4, 0], [7.62, 1], [8.4, 1], [8.7, 0.6]], easeOut);
        bathSet(t, { smile: 1, brow: 0.6, wow: sm(8.6, 8.9, t) * 0.7, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(8.5, 9.26, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(ah.clone().add(V(0, -0.15, 0.6)), k), ah.clone().add(V(0, -0.6, 0)).lerp(ah.clone().add(V(0, -0.2, 0)), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(7.5, 9.1, t));
        K.flash(inv(8.9, 9.26, t) ** 2, '255,240,244');
        return bath;
      }],
      // S5 — "Dalam mulut kita, ada bakteria kecil yang suka makan sisa gula pada gigi."
      [9.26, 14.54, (t) => {
        th.set(t, { sugar: sm(12.9, 13.3, t), bugsOn: sm(10.8, 11.3, t), munch: easeInOut(inv(13.6, 14.5, t)) });
        toothCam(t, 9.26, 14.54);
        K.flash(1 - inv(9.26, 9.55, t));
        K.topTag('mulut', 'DALAM MULUT KITA', t, 9.3, 10.8, COL.PINK);
        K.pinTag('bakteria', 'BAKTERIA', scr(V(-2.0, 2.3, 0.6)), t, 10.88, 12.9, { bg: COL.RED }, -30);
        K.topTag('gula', 'SUKA MAKAN SISA GULA', t, 12.06, 14.52, COL.PINK);
        return th;
      }],
      // S6 — "Bila bakteria makan gula, mereka keluarkan asid. Asid ni hakis gigi sampai berlubang!"
      [14.54, 20.88, (t) => {
        th.set(t, { sugar: 1 - 0.7 * inv(14.6, 17, t), bugsOn: 1, munch: 1, acidOn: sm(16.5, 17.0, t), holeK: easeOut(inv(18.6, 20.3, t)) });
        toothCam(t, 14.54, 20.88, 7.0, 6.0, 0.8);
        K.topTag('asid', 'KELUARKAN ASID', t, 16.62, 18.6, COL.GOLD);
        K.topTag('hakis', 'ASID HAKIS GIGI', t, 18.72, 20.0, COL.RED);
        K.bubble('lubang', 'BERLUBANG!', t, 20.1, 20.86, 1200, 140, OUCH);
        return th;
      }],
      // S7 — "Ubat gigi berfluorida menguatkan lapisan luar gigi, dan berus tanggalkan sisa makanan!"
      [20.88, 26.48, (t) => {
        th.set(t, { sugar: 0.6, bugsOn: 1, munch: 0.6, shieldK: sm(21.6, 22.3, t) * (1 - 0.6 * sm(24.5, 25, t)), sweep: t > 24.6 ? inv(24.6, 26.3, t) : -1, clean: easeIn(inv(25.0, 26.3, t)) });
        toothCam(t, 20.88, 26.48, 7.6, 7.0, 0.7);
        K.flash(1 - inv(20.88, 21.15, t));
        K.topTag('fluor', 'UBAT GIGI BERFLUORIDA', t, 20.92, 22.3, COL.TEAL);
        K.topTag('kuat', 'KUATKAN LAPISAN LUAR GIGI', t, 22.38, 24.6, COL.GREEN);
        K.topTag('berus', 'BERUS TANGGALKAN SISA MAKANAN', t, 24.72, 26.46, COL.BLUE);
        return th;
      }],
      // S8 — "Tahu tak? Lapisan luar gigi, enamel, ialah bahan paling keras dalam badan kita!"
      [26.48, 33.02, (t) => {
        th.set(t, { shineK: sm(28.9, 29.4, t) * (0.7 + 0.3 * Math.sin(t * 3)), shieldK: 0.5 * sm(28.9, 29.4, t) });
        camMove(t, 26.48, 33.02, [-1.2, 2.6, 7.5], [0, 0.4, 0], [1.2, 2.4, 7.0], [0, 0.4, 0], 50);
        K.flash(1 - inv(26.48, 26.75, t));
        K.topTag('tahu', 'TAHU TAK?', t, 26.52, 27.8, COL.ORANGE);
        K.pinTag('enamel', 'ENAMEL', scr(V(-1.0, 1.0, 0.6)), t, 29.12, 33.0, { bg: COL.BLUE }, -30);
        K.bubble('keras', 'PALING KERAS\nDALAM BADAN!', t, 30.74, 33.0, 1200, 110, MINT);
        return th;
      }],
      // S9 — "Waaah, rupanya gosok gigi lindungi gigi daripada berlubang!"
      [33.02, 37.48, (t) => {
        const w = keys(t, [[33.04, 0], [33.24, 1], [33.74, 1], [33.94, 0]]);
        bathSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 33.94 ? POSES.thumbsUpR : {}) });
        close(t < 33.94 ? 4.0 : 4.8);
        K.flash(1 - inv(33.02, 33.3, t));
        K.bubble('waah', 'WAAAH!', t, 33.06, 33.9, 430, 140);
        K.bubble('lindung', 'GOSOK GIGI\nLINDUNGI GIGI!', t, 35.22, 37.46, 430, 104, MINT);
        return bath;
      }],
      // S10 — "Gosok gigi dua kali sehari, dua minit setiap kali, ya."
      [37.48, 41.56, (t) => {
        bathSet(t, { ...BRUSHING(t), smile: 1, brow: 0.3, blink: blinkAt(t, 1) }, 2);
        close(4.4);
        K.tagAt('dua', 'GOSOK 2 KALI SEHARI', K.W / 2, 330, t, 37.52, 41.54, COL.GREEN);
        K.tagAt('minit', '2 MINIT SETIAP KALI', K.W / 2, 1180, t, 39.82, 41.54, COL.BLUE);
        return bath;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [41.56, OUTRO, (t) => {
        bathSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 41.6, OUTRO - 0.05, [[41.66, -260, -100, '#ffcf33', -12], [41.96, 250, -160, '#3fa2ff', 10], [42.26, 300, 60, '#ffcf33', 14]]);
        return bath;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    th.set(1.3, { sugar: 1, bugsOn: 1, munch: 0.5, acidOn: 0.6, holeK: 0.6 });
    K.lookCam(V(0.3, 3.4, 7.5), V(0, 1.4, 0), 50);
    return { world: th, badge: 'EPISOD 92', title: 'KENAPA KENA', title2: 'GOSOK GIGI?', style2: MINT, size2: 116, y: 250 };
  },
});
