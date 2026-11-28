// THE CURIOUS AFFAN — Episode 083: "Air Hujan Datang dari Mana?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark, buildCycle, buildDroplets, A_PK, CLOUD_AT } from './worlds.js';

const OUTRO = 47.57;
const park = buildPark();
const cyc = buildCycle();
const drop = buildDroplets();
const RAIN = { top: '#eaf6ff', bot: '#2f9bff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => park.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const parkAff = (t, p = {}, rain = 1, umb = false) => {
      park.setRain(t, rain);
      const a = park.aff;
      a.root.position.copy(A_PK);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      park.umb.visible = umb;
      if (umb) {
        park.umb.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0, 0.38, 0));
        park.umb.rotation.set(0, 0, 0.1);
        park.umb.scale.setScalar(1.1);
      }
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const WIDE = [[1, 7.5, 40], [1, 6.5, 0]];
    // a circle of arrows on the overlay (the water cycle)
    const cycleArrows = (t, a, b) => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = q.o * 0.95;
      g.translate(K.W / 2, 760);
      g.rotate(t * 0.6);
      for (let i = 0; i < 3; i++) {
        const a0 = (i / 3) * Math.PI * 2;
        g.strokeStyle = '#ffffff';
        g.lineWidth = 34;
        g.beginPath();
        g.arc(0, 0, 300 * q.s, a0, a0 + 1.6);
        g.stroke();
        g.strokeStyle = ['#2f9bff', '#5fe08a', '#7a5cf0'][i];
        g.lineWidth = 20;
        g.stroke();
        const ex = Math.cos(a0 + 1.6) * 300 * q.s, ey = Math.sin(a0 + 1.6) * 300 * q.s;
        const ang = a0 + 1.6 + Math.PI / 2;
        g.fillStyle = ['#2f9bff', '#5fe08a', '#7a5cf0'][i];
        g.beginPath();
        g.moveTo(ex + Math.cos(ang) * 46, ey + Math.sin(ang) * 46);
        g.lineTo(ex + Math.cos(ang + 2.3) * 36, ey + Math.sin(ang + 2.3) * 36);
        g.lineTo(ex + Math.cos(ang - 2.3) * 36, ey + Math.sin(ang - 2.3) * 36);
        g.fill();
      }
      g.restore();
    };
    return [
      // S1 — rain in the park
      [0, 2.24, (t) => {
        parkAff(t, { talk: 0, headPitch: -0.3, lookY: 0.5, smile: 0.8 });
        camMove(t, 0, 2.24, [A_PK.x + 1.2, 2.2, A_PK.z + 6.2], [A_PK.x, 1.5, A_PK.z], [A_PK.x + 1.0, 2.0, A_PK.z + 5.2], [A_PK.x, 1.5, A_PK.z], 50);
        K.epTag(t, 83);
        return park;
      }],
      // S2 — "Papa! Hujan turun lebat sangat!"
      [2.24, 5.14, (t) => {
        parkAff(t, { brow: 0.6, smile: 1, headPitch: -0.35, lookY: 0.6, armL: { reach: [0.5, 1.2, 0.5], pole: [1, -0.5, -0.3] }, armR: { reach: [-0.5, 1.2, 0.5], pole: [-1, -0.5, -0.3] } });
        if (t < 3.15) close(3.4);
        else camMove(t, 3.15, 5.14, [A_PK.x + 2.4, 0.8, A_PK.z + 4.6], [A_PK.x, 3.5, A_PK.z - 4], [A_PK.x + 2.1, 0.6, A_PK.z + 4.2], [A_PK.x - 0.5, 6, A_PK.z - 10], 55);
        K.papa(t, 2.28, 3.14);
        K.bubble('lebat', 'HUJAN LEBAT!', t, 3.5, 5.12, 430, 130, RAIN);
        return park;
      }],
      // S3 — "Air hujan ni datang dari mana?"
      [5.14, 7.16, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.3);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 5.16, 7.14);
        K.bubble('mana', 'AIR HUJAN DATANG\nDARI MANA?', t, 5.18, 7.14, 430, 100, RAIN);
        return park;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [7.16, 9.06, (t) => {
        const up = keys(t, [[7.18, 0], [7.4, 1], [8.2, 1], [8.5, 0.6]], easeOut);
        parkAff(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(8.2, 9.06, t));
        lookCam(front(3.3).lerp(ah.clone().add(V(0, 6, 2)), k), ah.clone().add(V(0, -0.35, 0)).lerp(ah.clone().add(V(0, 14, -4)), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(7.25, 8.95, t));
        K.flash(inv(8.7, 9.06, t) ** 2, '236,248,255');
        return park;
      }],
      // S5 — "Matahari panaskan air di laut, sungai dan tasik. Air bertukar jadi wap, lalu naik ke langit."
      [9.06, 16.26, (t) => {
        cyc.set(t, { vapour: K.sm(13.1, 13.8, t), river: 0.6 });
        camMove(t, 9.06, 16.26, [2, 7, 34], [2, 6.5, 0], ...WIDE, 50);
        K.flash(1 - inv(9.06, 9.4, t));
        K.topTag('sun', 'MATAHARI PANASKAN AIR', t, 9.1, 13.0, '#d8a020');
        K.pinTag('laut', 'LAUT', scr(V(8, 0.5, 0)), t, 10.76, 13.1, { bg: COL.BLUE }, 0);
        K.pinTag('sungai', 'SUNGAI', scr(V(-2.5, 0.6, 1.4)), t, 11.62, 13.1, { bg: COL.BLUE }, -40);
        K.pinTag('tasik', 'TASIK', scr(V(-1.5, 0.2, 2.2)), t, 12.16, 13.1, { bg: COL.TEAL }, 90);
        K.topTag('wap', 'AIR JADI WAP, NAIK KE LANGIT', t, 13.9, 16.24, COL.BLUE);
        return cyc;
      }],
      // S6 — "Di atas, udara sejuk. Wap air jadi titisan halus, berkumpul dan membentuk awan!"
      [16.26, 23.08, (t) => {
        cyc.set(t, { vapour: 1, form: K.sm(18.8, 22.6, t), river: 0.6 });
        camMove(t, 16.26, 23.08, [CLOUD_AT.x + 2, CLOUD_AT.y - 2, 22], [CLOUD_AT.x + 1, CLOUD_AT.y - 1, 0], [CLOUD_AT.x + 1.5, CLOUD_AT.y - 1, 18], [CLOUD_AT.x + 0.5, CLOUD_AT.y - 0.5, 0], 50);
        K.topTag('sejuk', 'DI ATAS, UDARA SEJUK', t, 16.3, 18.6, COL.TEAL);
        K.topTag('titis', 'WAP JADI TITISAN HALUS', t, 18.64, 20.9, COL.BLUE);
        K.bubble('awan', 'MEMBENTUK\nAWAN!', t, 21.84, 23.06, 1200, 116, RAIN);
        return cyc;
      }],
      // S7 — "Titisan tu bercantum jadi makin besar dan berat, sampai awan tak boleh tampung lagi."
      [23.08, 28.48, (t) => {
        drop.set(t, K.sm(23.6, 26.0, t), K.sm(27.6, 28.48, t) * 0.4);
        lookCam(V(0, 4.2, 12), V(0, 3.8, 0), 50);
        K.flash(1 - inv(23.08, 23.4, t));
        K.topTag('cantum', 'TITISAN BERCANTUM', t, 23.12, 25.1, COL.BLUE);
        K.topTag('berat', 'MAKIN BESAR DAN BERAT!', t, 25.18, 28.46, COL.ORANGE);
        const b = scr(drop.big.position.clone().add(V(0, -1.6, 0)));
        if (t > 26.0) K.arrow({ x: b.x, y: b.y }, { x: b.x, y: b.y + 200 }, easeOut(inv(26.0, 26.5, t)), COL.ORANGE);
        return drop;
      }],
      // S8 — "Hujan pun turun!"
      [28.48, 30.44, (t) => {
        cyc.set(t, { vapour: 0.4, form: 1, dark: 1, rain: K.sm(28.6, 29.0, t), river: 0.8 });
        lookCam(V(CLOUD_AT.x + 2, 6.5, 26), V(CLOUD_AT.x + 1.5, 8.0, 0), 52);
        K.flash(1 - inv(28.48, 28.75, t));
        K.bubble('turun', 'HUJAN PUN\nTURUN!', t, 29.34, 30.42, 1250, 110, RAIN);
        return cyc;
      }],
      // S9 — "Tahu tak? Air hujan mengalir balik ke sungai dan laut, kemudian naik semula. Ini dipanggil kitaran air!"
      [30.44, 38.68, (t) => {
        const again = K.sm(34.8, 35.6, t);
        cyc.set(t, { vapour: again, form: 1, dark: 1 - again * 0.7, rain: 1 - K.sm(33.6, 34.4, t), river: 1 });
        camMove(t, 30.44, 38.68, [-1, 6.5, 32], [0, 6.5, 0], ...WIDE, 50);
        K.flash(1 - inv(30.44, 30.7, t));
        K.topTag('tahu', 'TAHU TAK?', t, 30.48, 31.5, COL.ORANGE);
        K.topTag('balik', 'MENGALIR BALIK KE SUNGAI & LAUT', t, 32.04, 34.8, COL.BLUE);
        K.topTag('naik', 'KEMUDIAN NAIK SEMULA', t, 34.84, 36.5, COL.TEAL);
        cycleArrows(t, 36.54, 38.66);
        K.bubble('kitaran', 'KITARAN AIR!', t, 37.14, 38.66, 1200, 130, BUB.green);
        return cyc;
      }],
      // S10 — "Waaah, rupanya air hujan berpusing dari laut ke langit!"
      [38.68, 43.12, (t) => {
        const w = keys(t, [[38.7, 0], [38.9, 1], [39.4, 1], [39.6, 0]]);
        parkAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 39.6 ? POSES.thumbsUpR : {}) }, 0.5);
        if (t < 39.6) close(3.3);
        else camMove(t, 39.6, 43.12, [A_PK.x + 0.8, 1.9, A_PK.z + 5.0], [A_PK.x, 2.2, A_PK.z], [A_PK.x + 0.6, 1.8, A_PK.z + 4.4], [A_PK.x, 2.3, A_PK.z], 52);
        K.flash(1 - inv(38.68, 38.95, t));
        K.bubble('waah', 'WAAAH!', t, 38.72, 39.58, 430, 140);
        K.bubble('pusing', 'BERPUSING DARI\nLAUT KE LANGIT!', t, 40.64, 43.1, 430, 100, RAIN);
        return park;
      }],
      // S11 — "Bila hujan, bawa payung, ya."
      [43.12, 45.34, (t) => {
        parkAff(t, { smile: 1, brow: 0.3, armR: { reach: [-0.3, 1.25, 0.45], pole: [-1, -0.5, -0.3] } }, 1, true);
        lookCam(front(4.4).add(V(0, 0.5, 0)), affHead().add(V(0, -0.1, 0)), 48);
        K.tagAt('payung', 'BILA HUJAN, BAWA PAYUNG!', K.W / 2, 360, t, 43.14, 45.32, COL.PINK);
        return park;
      }],
      // S12 — "Apa lagi kita nak belajar lepas ni?"
      [45.34, OUTRO, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, 0.3);
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 45.38, OUTRO - 0.05, [[45.44, -260, -100, '#ffcf33', -12], [45.74, 250, -160, '#3fa2ff', 10], [46.04, 300, 60, '#ffcf33', 14]]);
        return park;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    cyc.set(1.5, { vapour: 1, form: 1, dark: 0.8, rain: 1, river: 1 });
    K.lookCam(V(1, 6.5, 38), V(1, 7.5, 0), 52);
    return { world: cyc, badge: 'EPISOD 83', title: 'AIR HUJAN', title2: 'DATANG DARI MANA?', style2: RAIN, size2: 106, y: 250 };
  },
});
