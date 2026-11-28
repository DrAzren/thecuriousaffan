// THE CURIOUS AFFAN — Episode 087: "Kenapa Perut Berbunyi Bila Lapar?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildTummy, A_STAND } from './worlds.js';

const OUTRO = 42.65;
const room = buildRoom();
const tum = buildTummy();
const TUM = { top: '#fff0f4', bot: '#ff7ab8' };
const BELLY = { armL: { reach: [0.22, 1.3, 0.6], pole: [1, -0.6, -0.2] }, armR: { reach: [-0.22, 1.25, 0.6], pole: [-1, -0.6, -0.2] } };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const belly = () => room.aff.parts.torso.localToWorld(V(0, 0.4, 0.55));
    const roomSet = (t, p = {}, plate = false) => {
      const a = room.aff;
      a.root.position.copy(A_STAND);
      a.pose({ yaw: 0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      room.plate.visible = plate;
      if (plate) room.plate.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0, 0.08, 0.05));
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const mid = () => {
      const ah = affHead();
      lookCam(ah.clone().add(V(0.2, -0.3, 6.4)), ah.clone().add(V(0, -1.0, 0)), 48);
    };
    // sound rings drawn on the overlay
    const rings = (t, a, b, p, amp = 1, color = '#ff7ab8') => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const g = K.ov.g;
      g.save();
      for (let i = 0; i < 4; i++) {
        const u = ((t - a) * 1.4 + i / 4) % 1;
        g.globalAlpha = q.o * (1 - u) * 0.9;
        g.strokeStyle = color;
        g.lineWidth = 14 * amp;
        g.beginPath();
        g.arc(p.x, p.y, 60 + u * 260 * amp, -0.9, 0.9);
        g.stroke();
        g.beginPath();
        g.arc(p.x, p.y, 60 + u * 260 * amp, Math.PI - 0.9, Math.PI + 0.9);
        g.stroke();
      }
      g.restore();
    };
    // a loudness meter: label, level 0..1
    const meter = (t, a, b, x, y, level, label, color) => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = q.o;
      g.translate(x, y);
      g.scale(q.s, q.s);
      for (let i = 0; i < 6; i++) {
        const on = i < Math.round(level * 6 * (0.85 + 0.15 * Math.sin(t * 9 + i)));
        g.fillStyle = on ? color : 'rgba(255,255,255,0.7)';
        g.strokeStyle = '#17256b';
        g.lineWidth = 6;
        g.beginPath();
        g.roundRect(-110 + i * 38, -30 - i * 22, 30, 60 + i * 22, 8);
        g.fill();
        g.stroke();
      }
      g.font = '800 46px "Baloo 2"';
      g.textAlign = 'center';
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#17256b';
      g.lineWidth = 10;
      g.strokeText(label, 0, 90);
      g.fillText(label, 0, 90);
      g.restore();
    };
    const inside = (t, a, b, d0 = 14, d1 = 12.5, y = 3.6) => camMove(t, a, b, [0.3, y + 0.4, d0], [0.2, y, 0], [0.1, y + 0.3, d1], [0.2, y, 0], 50);
    return [
      // S1 — living room: Affan holds his tummy
      [0, 2.14, (t) => {
        roomSet(t, { ...BELLY, talk: 0, smile: 0.5, brow: -0.2 });
        mid();
        K.epTag(t, 87);
        return room;
      }],
      // S2 — "Papa! Perut Affan berbunyi, krrruuuk!"
      [2.14, 5.76, (t) => {
        const shake = t > 4.9 && t < 5.7 ? Math.sin(t * 50) * 0.04 : 0;
        roomSet(t, { ...BELLY, brow: 0.6, smile: t > 4.9 ? 0.2 : 0.8, wow: t > 4.9 ? 0.5 : 0, headRoll: shake });
        if (t < 3.16) close(4.0);
        else mid();
        K.papa(t, 2.22, 3.12);
        rings(t, 4.9, 5.74, scr(belly()), 1);
        K.bubble('krr', 'KRRRUUUK!', t, 4.96, 5.74, 470, 140, TUM);
        return room;
      }],
      // S3 — "Kenapa perut berbunyi bila lapar?"
      [5.76, 8.28, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 5.78, 8.26);
        K.bubble('kenapa', 'KENAPA PERUT\nBERBUNYI?', t, 5.82, 8.26, 430, 104, TUM);
        return room;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.28, 10.24, (t) => {
        const up = keys(t, [[8.3, 0], [8.52, 1], [9.3, 1], [9.6, 0.6]], easeOut);
        roomSet(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const b = belly();
        const k = easeIn(inv(9.4, 10.24, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(b.clone().add(V(0, 0, 0.3)), k), ah.clone().add(V(0, -0.6, 0)).lerp(b.clone().add(V(0, 0, -1)), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(8.4, 10.1, t));
        K.flash(inv(9.9, 10.24, t) ** 2, '255,230,240');
        return room;
      }],
      // S5 — "Perut dan usus kita ada otot yang sentiasa memicit, untuk tolak makanan ke depan."
      [10.24, 16.06, (t) => {
        tum.set(t, { full: 1, squeeze: 1 });
        inside(t, 10.24, 16.06, 15, 13);
        K.flash(1 - inv(10.24, 10.55, t));
        K.pinTag('perut', 'PERUT', scr(tum.stomachCurve.getPoint(0.5).add(V(-1.0, 0.6, 0))), t, 10.26, 13.2, { bg: COL.PINK }, -30);
        K.pinTag('usus', 'USUS', scr(tum.intCurve.getPoint(0.55).add(V(0, -0.4, 0))), t, 10.8, 13.2, { bg: COL.ORANGE }, 40);
        K.topTag('otot', 'OTOT SENTIASA MEMICIT', t, 11.94, 14.2, COL.RED);
        K.topTag('tolak', 'TOLAK MAKANAN KE DEPAN', t, 14.28, 16.04, COL.GREEN);
        return tum;
      }],
      // S6 — "Bila perut kosong, otot tetap memicit. Udara dan air dalam perut bergerak, lalu keluar bunyi krruuuk!"
      [16.06, 24.02, (t) => {
        tum.set(t, { full: 1 - sm(16.1, 16.9, t), slosh: sm(19.2, 19.8, t), squeeze: 1, rate: 0.35 });
        inside(t, 16.06, 24.02, 11.5, 10, 4.6);
        K.flash(1 - inv(16.06, 16.35, t));
        K.topTag('kosong', 'PERUT KOSONG', t, 16.32, 18.1, COL.PURPLE);
        K.topTag('tetap', 'OTOT TETAP MEMICIT', t, 18.2, 19.1, COL.RED);
        K.pinTag('udara', 'UDARA', scr(tum.stomachCurve.getPoint(0.55).add(V(0, 1.4, 0.4))), t, 19.2, 21.5, { bg: COL.TEAL }, -20);
        K.pinTag('air', 'AIR', scr(tum.stomachCurve.getPoint(0.65).add(V(0.6, -1.0, 0.4))), t, 19.82, 21.5, { bg: COL.BLUE }, 40);
        rings(t, 22.6, 24.0, scr(tum.stomachCurve.getPoint(0.6)), 1.2);
        K.bubble('krr2', 'KRRUUUK!', t, 22.92, 24.0, 1180, 140, TUM);
        return tum;
      }],
      // S7 — "Bunyi ni lebih kuat bila lapar, sebab tiada makanan untuk senyapkannya!"
      [24.02, 28.94, (t) => {
        tum.set(t, { slosh: 1, squeeze: 1, rate: 0.45 });
        inside(t, 24.02, 28.94, 13, 12.5, 3.9);
        K.flash(1 - inv(24.02, 24.3, t));
        rings(t, 24.1, 28.9, scr(tum.stomachCurve.getPoint(0.6)), 1.3);
        meter(t, 24.8, 28.92, K.W / 2, 1230, 1, 'LAPAR = KUAT!', '#ff5a5a');
        K.topTag('kuat', 'LEBIH KUAT BILA LAPAR', t, 25.06, 26.6, COL.RED);
        K.topTag('senyap', 'TIADA MAKANAN UNTUK SENYAPKAN', t, 26.7, 28.92, COL.PURPLE);
        return tum;
      }],
      // S8 — "Tahu tak? Perut kita berbunyi juga lepas makan, cuma bunyinya lebih perlahan!"
      [28.94, 35.24, (t) => {
        tum.set(t, { full: sm(30.0, 32.4, t), slosh: 0.5 * (1 - sm(30, 32, t)), squeeze: 0.8, rate: 0.3 });
        inside(t, 28.94, 35.24, 13, 12, 3.9);
        K.flash(1 - inv(28.94, 29.2, t));
        K.topTag('tahu', 'TAHU TAK?', t, 28.98, 30.0, COL.ORANGE);
        K.topTag('lepas', 'LEPAS MAKAN PUN BERBUNYI', t, 30.2, 32.7, COL.GREEN);
        rings(t, 32.8, 35.2, scr(tum.stomachCurve.getPoint(0.6)), 0.45, '#5fe08a');
        meter(t, 33.2, 35.22, K.W / 2, 1230, 0.34, 'LEBIH PERLAHAN', '#5fe08a');
        return tum;
      }],
      // S9 — "Waaah, rupanya perut kita sedang bekerja!"
      [35.24, 38.82, (t) => {
        const w = keys(t, [[35.26, 0], [35.46, 1], [35.96, 1], [36.16, 0]]);
        roomSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 36.16 ? POSES.thumbsUpR : {}) });
        close(t < 36.16 ? 4.0 : 4.8);
        K.flash(1 - inv(35.24, 35.52, t));
        K.bubble('waah', 'WAAAH!', t, 35.28, 36.1, 430, 140);
        K.bubble('kerja', 'PERUT SEDANG\nBEKERJA!', t, 37.28, 38.8, 430, 110, TUM);
        return room;
      }],
      // S10 — "Makan ikut masa, ya."
      [38.82, 40.4, (t) => {
        roomSet(t, { smile: 1, brow: 0.4, armR: { reach: [-0.3, 1.25, 0.75], pole: [-1, -0.5, -0.2] } }, true);
        mid();
        K.tagAt('masa', 'MAKAN IKUT MASA!', K.W / 2, 360, t, 38.86, 40.38, COL.GREEN);
        return room;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [40.4, OUTRO, (t) => {
        roomSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 40.44, OUTRO - 0.05, [[40.5, -260, -100, '#ffcf33', -12], [40.8, 250, -160, '#3fa2ff', 10], [41.1, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    room.aff.root.position.copy(A_STAND);
    room.aff.pose({ ...BELLY, wow: 0.7, brow: 0.7, smile: 0.4, blink: 0 });
    room.aff.root.updateMatrixWorld(true);
    const ah = room.aff.parts.head.getWorldPosition(V());
    K.lookCam(ah.clone().add(V(0.2, -0.2, 6.2)), ah.clone().add(V(0, -0.45, 0)), 48);
    return { world: room, badge: 'EPISOD 87', title: 'KENAPA PERUT', title2: 'BERBUNYI? KRRUUK!', style2: TUM, size2: 98, y: 250 };
  },
});
