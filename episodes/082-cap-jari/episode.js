// THE CURIOUS AFFAN — Episode 082: "Kenapa Kita Ada Cap Jari?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildFinger, buildWomb, buildTwins, drawPrint, A_STAND } from './worlds.js';

const OUTRO = 39.81;
const room = buildRoom();
const fin = buildFinger();
const womb = buildWomb();
const tw = buildTwins();
const SKIN = { top: '#fff0e6', bot: '#ff9a6a' };

// a fingerprint card (SVG-free: drawn on the overlay canvas)
function printCard(K, t, a, b, x, y, kind, seed, label, color) {
  const q = K.pop(t, a, b);
  if (q.o <= 0) return;
  const g = K.ov.g;
  g.save();
  g.globalAlpha = q.o;
  g.translate(x, y);
  g.scale(q.s, q.s);
  g.fillStyle = '#ffffff';
  g.strokeStyle = '#17256b';
  g.lineWidth = 10;
  g.beginPath();
  g.roundRect(-150, -190, 300, 380, 34);
  g.fill();
  g.stroke();
  drawPrint(g, 0, -20, 110, kind, seed, '#6a3a28', 5);
  g.fillStyle = color;
  g.font = '800 40px "Baloo 2"';
  g.textAlign = 'center';
  g.fillText(label, 0, 160);
  g.restore();
}

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const LOOK = { armL: { reach: [0.18, 1.05, 0.72], pole: [1, -0.6, -0.2], point: 1, wx: -0.6 }, armR: { reach: [-0.12, 1.2, 0.85], pole: [-1, -0.4, -0.2] }, headPitch: 0.3, lookY: -0.5 };
    const roomSet = (t, p = {}, mag = true) => {
      const a = room.aff;
      a.root.position.copy(A_STAND);
      a.pose({ yaw: 0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      room.mag.visible = mag;
      if (mag) {
        room.mag.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0, 0.42, 0.05));
        room.mag.rotation.set(0.3, 0, 0);
      }
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const finSet = (t, { tilt = 0.9, ball = false, phone = false, glowK = 0, x = 0, y = 0 } = {}) => {
      fin.finger.position.set(x, y, 0);
      fin.finger.rotation.set(tilt, 0, 0.1 * Math.sin(t * 0.8));
      fin.glowPad.material.opacity = 0.6 * glowK;
      fin.ball.visible = ball;
      fin.phone.visible = phone;
    };
    return [
      // S1 — Affan looking at his fingertip through a magnifying glass
      [0, 2.12, (t) => {
        roomSet(t, { ...LOOK, talk: 0 });
        const ah = affHead();
        camMove(t, 0, 2.12, [ah.x + 0.4, ah.y + 0.2, ah.z + 6.6], [ah.x, ah.y - 1.0, ah.z], [ah.x + 0.3, ah.y + 0.1, ah.z + 5.4], [ah.x, ah.y - 0.9, ah.z], 48);
        K.epTag(t, 82);
        return room;
      }],
      // S2 — "Papa! Ada garisan berpusing-pusing di hujung jari Affan!"
      [2.12, 6.12, (t) => {
        if (t < 3.05) {
          roomSet(t, { ...LOOK, brow: 0.6, smile: 1, headPitch: 0.1 });
          close(4.2);
          K.papa(t, 2.14, 3.04);
          return room;
        }
        finSet(t, { tilt: 0, glowK: K.sm(3.6, 4.2, t) });
        camMove(t, 3.05, 6.12, [0.4, 3.0, 8.0], [0, 2.8, 0], [0.2, 3.4, 5.6], [0, 3.3, 0], 50);
        K.flash(1 - inv(3.05, 3.35, t));
        K.bubble('pusing', 'GARISAN\nBERPUSING-PUSING!', t, 3.64, 6.1, 330, 104, SKIN);
        return fin;
      }],
      // S3 — "Kenapa kita ada cap jari?"
      [6.12, 8.0, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, false);
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.14, 7.98);
        K.bubble('kenapa', 'KENAPA KITA\nADA CAP JARI?', t, 6.16, 7.98, 430, 108, SKIN);
        return room;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.0, 9.98, (t) => {
        const up = keys(t, [[8.02, 0], [8.25, 1], [9.0, 1], [9.3, 0.6]], easeOut);
        roomSet(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } }, false);
        const ah = affHead();
        const k = easeIn(inv(9.1, 9.98, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(ah.clone().add(V(0.05, -0.2, 0.9)), k), ah.clone().add(V(0, -0.6, 0)), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(8.1, 9.85, t));
        K.flash(inv(9.6, 9.98, t) ** 2, '255,240,230');
        return room;
      }],
      // S5 — "Cap jari terbentuk masa kita masih bayi dalam perut ibu, dan corak tu kekal seumur hidup."
      [9.98, 16.26, (t) => {
        womb.set(t, 0);
        camMove(t, 9.98, 16.26, [0, 2.6, 8.2], [0, 2.4, 0], [0, 2.5, 7.0], [0, 2.35, 0], 50);
        K.flash(1 - inv(9.98, 10.3, t));
        K.topTag('bentuk', 'CAP JARI TERBENTUK', t, 10.02, 12.7, COL.PINK);
        K.topTag('perut', 'MASA BAYI DALAM PERUT IBU', t, 12.74, 14.7, COL.PURPLE);
        printCard(K, t, 11.0, 16.24, 790, 1060, 'whorl', 7, 'BAYI', COL.PINK);
        printCard(K, t, 14.76, 16.24, 290, 1060, 'whorl', 7, 'DEWASA', COL.BLUE);
        K.bubble('kekal', 'KEKAL SEUMUR\nHIDUP!', t, 14.76, 16.24, 360, 108, SKIN);
        return womb;
      }],
      // S6 — "Garisan kecil ni bantu jari kita genggam barang, supaya tak mudah tergelincir!"
      [16.26, 21.42, (t) => {
        const press = K.sm(17.2, 18.0, t);
        finSet(t, { tilt: 0, ball: true, glowK: press });
        fin.ball.position.set(lerp(3.6, 1.6, press), 3.3, 1.9);
        fin.ball.rotation.set(0, 0, 0.05 * Math.sin(t * 3));
        lookCam(V(-1.2, 3.6, 10.5), V(1.0, 2.8, 0.6), 50);
        K.flash(1 - inv(16.26, 16.55, t));
        K.topTag('kecil', 'GARISAN KECIL NI...', t, 16.3, 18.3, COL.ORANGE);
        K.topTag('genggam', 'BANTU GENGGAM BARANG', t, 18.38, 21.4, COL.GREEN);
        K.bubble('licin', 'TAK MUDAH\nTERGELINCIR!', t, 20.3, 21.4, 1200, 112, SKIN);
        return fin;
      }],
      // S7 — "Tiada dua orang yang ada cap jari sama, kembar seiras pun berbeza!"
      [21.42, 26.14, (t) => {
        tw.twins.forEach((c, i) => {
          c.pose({ yaw: (i ? -1 : 1) * 0.25, blink: blinkAt(t, 3 + i), talk: 0, smile: 1, brow: 0.4, armR: { reach: [-0.4, 1.1, 0.5], pole: [-1, -0.6, -0.3], point: 1 } });
          c.root.updateMatrixWorld(true);
        });
        lookCam(V(0, 3.0, 11.5), V(0, 2.2, 0), 50);
        K.flash(1 - inv(21.42, 21.7, t));
        K.topTag('tiada', 'TIADA DUA ORANG SAMA', t, 21.46, 24.1, COL.PURPLE);
        K.topTag('kembar', 'KEMBAR SEIRAS PUN BERBEZA!', t, 24.18, 26.12, COL.ORANGE);
        printCard(K, t, 22.4, 26.12, 290, 600, 'whorl', 11, 'KEMBAR A', COL.BLUE);
        printCard(K, t, 22.8, 26.12, 790, 600, 'loop', 5, 'KEMBAR B', COL.PINK);
        const q = K.pop(t, 25.28, 26.12, { from: 2 });
        if (q.o > 0) K.ov.bubble('neq', '≠', { x: K.W / 2, y: 600, o: q.o, s: q.s }, { size: 170, ...BUB.red });
        return tw;
      }],
      // S8 — "Tahu tak? Sebab itu, telefon dan pintu boleh guna cap jari sebagai kunci rahsia!"
      [26.14, 32.34, (t) => {
        const touch = K.sm(29.4, 30.0, t);
        fin.drawScreen(t > 30.2 ? 1 : 0);
        finSet(t, { tilt: 0, phone: true, glowK: touch, x: 0, y: lerp(-4.5, -7.2, touch) });
        fin.finger.position.z = 0.8;
        fin.phone.position.set(0, 3.2, -0.2);
        lookCam(V(0.5, 2.2, 15), V(0, 1.8, 0), 50);
        K.flash(1 - inv(26.14, 26.45, t));
        K.topTag('tahu', 'TAHU TAK?', t, 26.18, 27.5, COL.ORANGE);
        K.topTag('telefon', 'TELEFON & PINTU', t, 28.24, 32.32, COL.BLUE);
        K.bubble('kunci', 'KUNCI RAHSIA!', t, 30.86, 32.32, 1200, 130, BUB.green);
        return fin;
      }],
      // S9 — "Waaah, rupanya cap jari kita istimewa!"
      [32.34, 36.04, (t) => {
        const w = keys(t, [[32.36, 0], [32.55, 1], [33.0, 1], [33.2, 0]]);
        roomSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 33.2 ? POSES.thumbsUpR : {}) }, false);
        close(t < 33.2 ? 4.0 : 6.0);
        K.flash(1 - inv(32.34, 32.6, t));
        K.bubble('waah', 'WAAAH!', t, 32.4, 33.18, 430, 140);
        K.bubble('istimewa', 'CAP JARI KITA\nISTIMEWA!', t, 33.7, 36.02, 430, 108, SKIN);
        return room;
      }],
      // S10 — "Basuh tangan selalu, ya."
      [36.04, 37.66, (t) => {
        const rub = Math.sin(t * 14) * 0.08;
        roomSet(t, { smile: 1, brow: 0.3, armL: { reach: [0.1 + rub, 0.75, 0.6], pole: [1, -0.6, -0.3] }, armR: { reach: [-0.1 + rub, 0.8, 0.6], pole: [-1, -0.6, -0.3] } }, false);
        close(5.4);
        K.ov.sparkles(t, { n: 18, seed: 82, x: 300, y: 900, w: 480, h: 400, colors: ['#ffffff', '#bfe6ff', '#9fd8ff'] });
        K.tagAt('basuh', 'BASUH TANGAN SELALU!', K.W / 2, 360, t, 36.06, 37.64, COL.BLUE);
        return room;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [37.66, OUTRO, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, false);
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 37.7, OUTRO - 0.05, [[37.76, -260, -100, '#ffcf33', -12], [38.06, 250, -160, '#3fa2ff', 10], [38.36, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    fin.finger.position.set(0, 0, 0);
    fin.finger.rotation.set(0, 0, 0);
    fin.glowPad.material.opacity = 0.4;
    fin.ball.visible = false;
    fin.phone.visible = false;
    K.lookCam(V(0.2, 3.2, 6.0), V(0, 3.0, 0), 52);
    return { world: fin, badge: 'EPISOD 82', title: 'KENAPA KITA', title2: 'ADA CAP JARI?', style2: SKIN, y: 260 };
  },
});
