// THE CURIOUS AFFAN — Episode 075: "Kenapa Guruh Berbunyi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildStorm, flashAt, A_STAND, BOLT_X, CLOUD_Y, HOUSE_AT } from './worlds.js';

const OUTRO = 51.13;
const room = buildRoom();
const storm = buildStorm();
const STORMY = { top: '#f3e6ff', bot: '#7a5cf0' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const roomAff = (t, p = {}, flashes = []) => {
      room.set(t, Math.max(0, ...flashes.map((a) => flashAt(t, a))));
      const a = room.aff;
      a.root.position.copy(A_STAND);
      a.pose({ yaw: 0, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    // a wider shot that keeps the flashing window in frame (top right)
    const withWindow = (shake = 0, t = 0) => {
      const ah = affHead();
      const s = V(Math.sin(t * 60) * 0.06 * shake, Math.cos(t * 47) * 0.05 * shake, 0);
      lookCam(ah.clone().add(V(-0.5, 0.6, 6.0)).add(s), ah.clone().add(V(0.7, 0.2, -2)).add(s), 52);
    };
    const thermo = (t, a, b) => {
      const q = K.pop(t, a, b);
      if (q.o <= 0) return;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = q.o;
      const bars = [['KILAT', '± 30,000°C', 1.0, '#fff26a', 330], ['PERMUKAAN MATAHARI', '± 5,500°C', 0.19, '#ffb02e', 750]];
      bars.forEach(([lab, val, f, c, x], i) => {
        const k = easeOut(inv(a + 0.2 + i * 0.3, a + 1.2 + i * 0.3, t));
        const H0 = 560, top = 1260 - H0;
        g.fillStyle = 'rgba(255,255,255,0.9)';
        g.strokeStyle = '#17256b';
        g.lineWidth = 8;
        g.beginPath();
        g.roundRect(x - 50, top, 100, H0, 50);
        g.fill();
        g.stroke();
        g.fillStyle = c;
        const h = (H0 - 20) * f * k;
        g.beginPath();
        g.roundRect(x - 36, 1250 - h, 72, h, 36);
        g.fill();
        g.font = '800 40px "Baloo 2"';
        g.textAlign = 'center';
        g.fillStyle = '#ffffff';
        g.strokeStyle = '#17256b';
        g.lineWidth = 10;
        g.strokeText(val, x, 1320);
        g.fillText(val, x, 1320);
        g.font = '800 34px "Baloo 2"';
        g.strokeText(lab, x, top - 24);
        g.fillText(lab, x, top - 24);
      });
      g.restore();
    };
    // sound waves drawn as arcs travelling from the strike to the house
    const waves = (t, t0, dur) => {
      if (t < t0) return;
      const a = scr(V(BOLT_X, 3, 0)), b = scr(HOUSE_AT.clone().add(V(0, 2.5, 0)));
      const ang = Math.atan2(b.y - a.y, b.x - a.x), D = Math.hypot(b.x - a.x, b.y - a.y);
      const g = K.ov.g;
      g.save();
      g.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const u = (t - t0) / dur - i * 0.07;
        if (u <= 0 || u > 1.03) continue;
        g.globalAlpha = Math.min(1, (1.03 - u) * 5);
        g.strokeStyle = '#ffffff';
        g.lineWidth = 20;
        g.beginPath();
        g.arc(a.x, a.y, 30 + u * D, ang - 0.45, ang + 0.45);
        g.stroke();
        g.strokeStyle = '#a06cff';
        g.lineWidth = 11;
        g.stroke();
      }
      g.restore();
    };
    return [
      // S1 — Affan in the living room on a stormy night
      [0, 2.12, (t) => {
        roomAff(t, { talk: 0, brow: 0.2 }, [0.7]);
        camMove(t, 0, 2.12, [A_STAND.x - 0.7, 3.6, 7.4], [A_STAND.x + 0.6, 2.6, -2], [A_STAND.x - 0.5, 3.4, 6.6], [A_STAND.x + 0.6, 2.6, -2], 52);
        K.epTag(t, 75);
        return room;
      }],
      // S2 — "Papa! Kilat menyambar,"
      [2.12, 4.4, (t) => {
        roomAff(t, { brow: 0.7, wow: keys(t, [[3.2, 0], [3.35, 0.8], [4.2, 0.8], [4.4, 0]]), talk: t > 3.2 && t < 4.3 ? 0 : K.talk(t), headYaw: lerp(0, 0.4, K.sm(3.1, 3.4, t)) }, [3.2]);
        withWindow(flashAt(t, 3.2), t);
        K.papa(t, 2.14, 3.15);
        K.pinTag('kilat', 'KILAT!', scr(V(3.4, 5.4, -4.1)), t, 3.22, 4.38, { bg: COL.PURPLE, pointer: 'down' }, -50);
        return room;
      }],
      // S3 — "lepas tu bunyi guruh dentum kuat sangat!"
      [4.4, 7.34, (t) => {
        const sh = clamp(1 - (t - 5.5) / 1.4) * (t > 5.5 ? 1 : 0);
        roomAff(t, { wow: keys(t, [[5.4, 0], [5.55, 1], [6.8, 1], [7.2, 0.3]]), brow: 0.9, talk: 0, armL: { reach: [0.55, 1.7, 0.2], pole: [1, -0.3, -0.5] }, armR: { reach: [-0.55, 1.7, 0.2], pole: [-1, -0.3, -0.5] } }, [5.0]);
        const ah = affHead();
        lookCam(ah.clone().add(V(0.15 + Math.sin(t * 70) * 0.08 * sh, 0.2 + Math.cos(t * 53) * 0.06 * sh, 5.4)), ah.clone().add(V(0, -0.7, 0)), 48);
        K.bubble('dum', 'DUMMM!', t, 5.56, 7.32, 430, 160, STORMY, -6);
        return room;
      }],
      // S4 — "Kenapa guruh berbunyi?"
      [7.34, 9.0, (t) => {
        roomAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, [8.6]);
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 7.36, 8.98);
        K.bubble('kenapa', 'KENAPA GURUH\nBERBUNYI?', t, 7.4, 8.98, 430, 108, STORMY);
        return room;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [9.0, 10.92, (t) => {
        const up = keys(t, [[9.02, 0], [9.25, 1], [10.0, 1], [10.3, 0.6]], easeOut);
        roomAff(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(10.1, 10.92, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(ah.clone().add(V(0.05, -0.2, 0.9)), k), ah.clone().add(V(0, -0.6, 0)), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(9.1, 10.8, t));
        K.flash(inv(10.55, 10.92, t) ** 2, '230,236,255');
        return room;
      }],
      // S6 — "Kilat ialah elektrik yang sangat besar dalam awan."
      [10.92, 14.52, (t) => {
        const f = Math.max(flashAt(t, 11.0), flashAt(t, 12.6));
        storm.set(t, { flash: f, bolt: f > 0.05 ? 1 : 0 });
        camMove(t, 10.92, 14.52, [0.5, 7.5, 24], [0, 7.5, 0], [0.3, 8.0, 21], [0, 8.2, 0], 50);
        K.pinTag('elek', 'KILAT = ELEKTRIK GERGASI', scr(V(BOLT_X, 7, 0)), t, 11.8, 14.5, { bg: COL.PURPLE }, 0);
        K.pinTag('awan', 'DALAM AWAN', scr(V(0, CLOUD_Y + 2, 0)), t, 13.48, 14.5, { bg: '#6a7090', pointer: 'down' }, -40);
        return storm;
      }],
      // S7 — "Ia sangat panas, lebih panas daripada permukaan matahari!"
      [14.52, 18.44, (t) => {
        storm.set(t, { flash: 0.15, bolt: 1, heat: 0.6 });
        lookCam(V(0.3, 8.0, 21), V(0, 8.2, 0), 50);
        thermo(t, 14.6, 18.42);
        K.bubble('panas', 'SANGAT PANAS!', t, 15.0, 18.42, 330, 120, BUB.orange);
        return storm;
      }],
      // S8 — "Kilat panaskan udara dengan sangat cepat. Udara mengembang dengan kuat, lalu berbunyi dum! Itulah guruh!"
      [18.44, 26.48, (t) => {
        const heat = K.sm(18.9, 20.6, t);
        const ring = t > 21.6 ? ((t - 21.6) / 2.4) % 1.6 : -1;
        const sh = t > 24.2 ? clamp(1 - (t - 24.2) / 1.2) : 0;
        storm.set(t, { flash: 0.1 + flashAt(t, 24.2), bolt: 1, heat, ring });
        const m = storm.mid;
        lookCam(V(m.x + 1.0 + Math.sin(t * 70) * 0.25 * sh, m.y + 0.5 + Math.cos(t * 53) * 0.2 * sh, 13), V(m.x, m.y - 0.3, 0), 50);
        K.topTag('panas2', 'UDARA JADI PANAS', t, 18.96, 21.5, COL.ORANGE);
        K.topTag('kembang', 'UDARA MENGEMBANG KUAT!', t, 21.58, 24.2, COL.PURPLE);
        K.bubble('dum2', 'DUMMM!', t, 24.26, 26.46, 430, 170, STORMY, -6);
        K.tagAt('itulah', 'ITULAH GURUH!', K.W / 2, 1200, t, 25.22, 26.46, COL.PURPLE);
        return storm;
      }],
      // S9 — "Cahaya bergerak lebih laju daripada bunyi. Sebab itu kita nampak kilat dulu, baru dengar guruh."
      [26.48, 33.1, (t) => {
        const f = flashAt(t, 26.6);
        const wave = t > 26.6 ? Math.min(1.04, (t - 26.6) / 5.4) : -1;
        storm.set(t, { flash: f, bolt: t > 26.6 && t < 27.3 ? 1 : 0, wave });
        lookCam(V(3.8, 9.5, 27), V(3.8, 4.5, 0), 50);
        waves(t, 26.6, 5.4);
        // the light dot: arrives at the house almost at once
        const lp = clamp((t - 26.6) / 0.25);
        if (t > 26.6 && t < 28.8) {
          const a = scr(V(BOLT_X, 6, 0)), b = scr(HOUSE_AT.clone().add(V(0, 2.5, 0)));
          const g = K.ov.g;
          g.save();
          g.globalAlpha = 1 - inv(28.2, 28.8, t);
          g.fillStyle = '#fff26a';
          g.shadowColor = '#fff6a0';
          g.shadowBlur = 40;
          g.beginPath();
          g.arc(lerp(a.x, b.x, lp), lerp(a.y, b.y, lp), 22, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        K.topTag('laju', 'CAHAYA: SAMPAI DULU!', t, 27.0, 33.08, '#d8a020');
        K.tagAt('bunyi', 'BUNYI: LEBIH PERLAHAN', K.W / 2, 440, t, 28.3, 33.08, COL.PURPLE, true);
        K.pinTag('nampak', 'NAMPAK KILAT DULU', scr(HOUSE_AT.clone().add(V(0, 4.5, 0))), t, 30.38, 32.0, { bg: '#d8a020', pointer: 'down' }, -30);
        K.pinTag('dengar', 'BARU DENGAR GURUH', scr(HOUSE_AT.clone().add(V(0, 4.5, 0))), t, 32.1, 33.08, { bg: COL.PURPLE, pointer: 'down' }, -30);
        return storm;
      }],
      // S10 — "Tahu tak? Kira saat antara kilat dan guruh. Setiap tiga saat, ribut tu kira-kira satu kilometer jauhnya!"
      [33.1, 41.58, (t) => {
        const f = flashAt(t, 34.25);
        storm.set(t, { flash: f, bolt: t > 34.25 && t < 34.9 ? 1 : 0, wave: t > 34.25 ? Math.min(1.04, (t - 34.25) / 3.6) : -1 });
        lookCam(V(3.8, 9.5, 27), V(3.8, 4.5, 0), 50);
        waves(t, 34.25, 3.6);
        K.flash(1 - inv(33.1, 33.4, t));
        K.topTag('tahu', 'TAHU TAK?', t, 33.14, 34.15, COL.ORANGE);
        K.topTag('kira', 'KIRA SAAT: KILAT → GURUH', t, 34.18, 41.56, COL.BLUE);
        [[36.95, '1'], [37.25, '2'], [37.58, '3']].forEach(([a, n], i) => {
          const q = K.pop(t, a, 41.56, { from: 2 });
          if (q.o > 0) K.ov.bubble('n' + i, n, { x: 300 + i * 240, y: 600, o: q.o, s: q.s }, { size: 170, ...BUB.sky });
        });
        const a = scr(V(BOLT_X, 1.5, 0)), b = scr(HOUSE_AT.clone().add(V(0, 1.5, 0)));
        K.measure({ x: a.x, y: a.y + 120 }, { x: b.x, y: b.y + 120 }, '± 1 KM', easeOut(inv(39.4, 40.4, t)), COL.BLUE);
        return storm;
      }],
      // S11 — "Waaah, rupanya guruh ialah bunyi udara yang dipanaskan kilat!"
      [41.58, 46.18, (t) => {
        const w = keys(t, [[41.6, 0], [41.8, 1], [42.3, 1], [42.5, 0]]);
        roomAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 42.5 ? POSES.thumbsUpR : {}) }, [44.0]);
        if (t < 42.5) close(4.0);
        else withWindow();
        K.flash(1 - inv(41.58, 41.9, t));
        K.bubble('waah', 'WAAAH!', t, 41.62, 42.48, 430, 140);
        K.bubble('udara', 'UDARA DIPANASKAN\nKILAT!', t, 43.4, 46.16, 430, 100, STORMY);
        return room;
      }],
      // S12 — "Bila ribut petir, duduk dalam rumah, ya."
      [46.18, 49.0, (t) => {
        roomAff(t, { smile: 1, brow: 0.3, armL: { reach: [0.45, 0.9, 0.55], pole: [1, -0.6, -0.3] }, armR: { reach: [-0.45, 0.9, 0.55], pole: [-1, -0.6, -0.3] } }, [47.2]);
        withWindow();
        K.tagAt('rumah', 'RIBUT PETIR? DUDUK DALAM RUMAH!', K.W / 2, 360, t, 46.2, 48.98, COL.GREEN, true);
        return room;
      }],
      // S13 — "Apa lagi kita nak belajar lepas ni?"
      [49.0, OUTRO, (t) => {
        roomAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 49.04, OUTRO - 0.05, [[49.1, -260, -100, '#ffcf33', -12], [49.4, 250, -160, '#3fa2ff', 10], [49.7, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    storm.set(1, { flash: 0.7, bolt: 1, heat: 0.5, ring: 0.35 });
    K.lookCam(V(0.5, 8.0, 22), V(0, 7.6, 0), 52);
    return { world: storm, badge: 'EPISOD 75', title: 'KENAPA GURUH', title2: 'BERBUNYI?', style2: STORMY, y: 260 };
  },
});
