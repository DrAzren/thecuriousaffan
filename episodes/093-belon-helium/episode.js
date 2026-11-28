// THE CURIOUS AFFAN — Episode 093: "Kenapa Belon Boleh Terbang?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildPark, buildGas, buildTank93, A_PK } from './worlds.js';

const OUTRO = 42.65;
const park = buildPark();
const gas = buildGas();
const tk = buildTank93();
const BAL = { top: '#fff0f0', bot: '#ff5a5a' };
const AIRY = { top: '#eaf8ff', bot: '#3fa2ff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => park.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const HOLD = { armL: { reach: [0.5, 1.5, 0.5], pole: [1, -0.5, -0.3] } };
    // red balloon: in hand, or flying away (fly 0..1 = seconds after release scaled)
    const parkAff = (t, p = {}, { red = 'hand', flyT = 0, blue = 0, blueDrop = 0 } = {}) => {
      park.setNight(t, 0);
      const a = park.aff;
      a.root.position.copy(A_PK);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      const hand = a.parts.arms.L.hand.getWorldPosition(V());
      park.red.g.visible = red !== 'off';
      if (red === 'hand') {
        park.red.g.position.copy(hand).add(V(0, 0.72 + 0.03 * Math.sin(t * 1.6), 0));
        park.red.g.rotation.set(0, 0, 0.06 * Math.sin(t * 1.1));
      } else if (red === 'fly') {
        park.red.g.position.copy(hand).add(V(0.4 * flyT + 0.2 * Math.sin(flyT * 2), 0.72 + 1.6 * flyT * flyT + 1.2 * flyT, -0.6 * flyT));
        park.red.g.rotation.set(0, 0, 0.15 * Math.sin(flyT * 3));
      }
      park.blue.g.visible = blue > 0.01;
      if (blue > 0.01) {
        const mouth = affHead().add(V(0, -0.12, 0.3));
        const k = Math.max(0.15, blue);
        park.blue.g.scale.setScalar(k);
        if (blueDrop <= 0) park.blue.g.position.copy(mouth).add(V(0, -0.05, 0.02));
        else park.blue.g.position.copy(mouth).add(V(0.25 * blueDrop, -Math.min(mouth.y - 0.05, 2.6 * blueDrop * blueDrop + 0.5 * blueDrop), 0.2 * blueDrop));
        park.blue.g.rotation.set(blueDrop > 0 ? Math.PI / 2 + 1.2 * blueDrop : Math.PI / 2, 0, 0);
      }
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const mid = (t, a, b) => camMove(t, a, b, [A_PK.x + 0.6, 1.8, A_PK.z + 5.0], [A_PK.x, 1.7, A_PK.z], [A_PK.x + 0.5, 1.7, A_PK.z + 4.4], [A_PK.x, 1.7, A_PK.z], 52);
    // rank card on the overlay
    const rank = (t, a, b, x, y, n, label, color) => {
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
      g.roundRect(-200, -70, 400, 140, 30);
      g.fill();
      g.stroke();
      g.fillStyle = color;
      g.beginPath();
      g.arc(-130, 0, 46, 0, Math.PI * 2);
      g.fill();
      g.font = '800 60px sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = '#ffffff';
      g.fillText(String(n), -130, 4);
      g.fillStyle = '#17256b';
      g.font = '800 46px sans-serif';
      g.fillText(label, 40, 4);
      g.restore();
    };
    return [
      // S1 — the park, Affan with a red balloon
      [0, 2.0, (t) => {
        parkAff(t, { ...HOLD, talk: 0, headPitch: -0.2, lookY: 0.4 });
        camMove(t, 0, 2.0, [A_PK.x + 1.2, 2.2, A_PK.z + 6.2], [A_PK.x, 2.0, A_PK.z], [A_PK.x + 1.0, 2.0, A_PK.z + 5.2], [A_PK.x, 2.1, A_PK.z], 52);
        K.epTag(t, 93);
        return park;
      }],
      // S2 — "Papa! Belon Affan terlepas, terbang tinggi ke langit!"
      [2.0, 6.38, (t) => {
        if (t < 2.94) {
          parkAff(t, { ...HOLD, brow: 0.6, smile: 1 });
          close(3.4);
          K.papa(t, 2.06, 2.92);
          return park;
        }
        const f = Math.max(0, t - 3.3);
        parkAff(t, { ...(t < 3.3 ? HOLD : { armL: { reach: [0.5, 1.9, 0.4], pole: [1, -0.5, -0.3] } }), wow: sm(3.3, 3.6, t), brow: 0.8, headPitch: -0.5 * sm(3.4, 4.2, t), lookY: 0.9 * sm(3.4, 4.2, t), talk: 0 }, { red: t < 3.3 ? 'hand' : 'fly', flyT: f });
        const b = park.red.g.position.clone();
        lookCam(V(A_PK.x + 1.4, 1.0, A_PK.z + 5.2), V(A_PK.x, 1.6, A_PK.z).lerp(b, 0.55 * easeOut(inv(3.4, 6.0, t))), 50);
        K.flash(1 - inv(2.94, 3.2, t));
        K.pinTag('terlepas', 'TERLEPAS!', scr(b.clone().add(V(0, 0.9, 0))), t, 3.48, 4.7, { bg: COL.RED }, -20);
        K.bubble('tinggi', 'TERBANG TINGGI!', t, 4.8, 6.36, 1180, 120, AIRY);
        return park;
      }],
      // S3 — "Kenapa belon ni boleh terbang?"
      [6.38, 8.2, (t) => {
        parkAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, { red: 'off' });
        close(3.4);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.4, 8.18);
        K.bubble('kenapa', 'KENAPA BELON\nBOLEH TERBANG?', t, 6.44, 8.18, 430, 100, BAL);
        return park;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.2, 10.02, (t) => {
        const up = keys(t, [[8.22, 0], [8.44, 1], [9.2, 1], [9.5, 0.6]], easeOut);
        parkAff(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } }, { red: 'off' });
        const ah = affHead();
        const k = easeIn(inv(9.2, 10.02, t));
        lookCam(front(3.4).lerp(ah.clone().add(V(0, 6, 3)), k), ah.clone().add(V(0, -0.35, 0)).lerp(ah.clone().add(V(0, 12, -6)), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.3, 9.9, t));
        K.flash(inv(9.7, 10.02, t) ** 2, '240,248,255');
        return park;
      }],
      // S5 — "Belon tu diisi gas helium. Helium jauh lebih ringan daripada udara di sekeliling kita."
      [10.02, 16.7, (t) => {
        gas.set(t, { heOn: sm(11.2, 11.6, t), airOn: sm(14.6, 15.0, t) });
        camMove(t, 10.02, 16.7, [0, 2.4, 10], [0, 2.4, 0], [0, 2.0, 13], [0, 2.0, 0], 50);
        K.flash(1 - inv(10.02, 10.3, t));
        K.topTag('he', 'DIISI GAS HELIUM', t, 11.28, 13.6, COL.PURPLE);
        K.pinTag('heatom', 'HELIUM', scr(V(0.6, 3.8, 1.0)), t, 11.6, 16.68, { bg: COL.PURPLE }, -20);
        K.topTag('ringan', 'JAUH LEBIH RINGAN DARIPADA UDARA', t, 13.72, 16.68, COL.GREEN);
        K.pinTag('udara', 'UDARA', scr(V(-3.6, -1.6, 0)), t, 14.8, 16.68, { bg: COL.BLUE }, -30);
        return gas;
      }],
      // S6 — "Udara yang lebih berat menolak belon ke atas, macam air menolak bola pantai ke permukaan!"
      [16.7, 22.78, (t) => {
        if (t < 19.86) {
          gas.set(t, {});
          lookCam(V(0, 2.0, 13), V(0, 2.0, 0), 50);
          K.topTag('berat', 'UDARA LEBIH BERAT', t, 16.72, 19.84, COL.BLUE);
          if (t > 17.9) for (const x of [-1.6, 0, 1.6]) {
            const a = scr(V(x, -3.2, 0)), b = scr(V(x * 0.6, -0.4, 0));
            K.arrow(a, b, easeOut(inv(17.9 + Math.abs(x) * 0.1, 18.8, t)), COL.ORANGE);
          }
          K.bubble('tolak', 'TOLAK BELON\nKE ATAS!', t, 18.6, 19.84, 1260, 104, AIRY);
          return gas;
        }
        tk.setLevel(2.8 + 0.03 * Math.sin(t * 2));
        const rise = easeOut(inv(20.4, 21.8, t));
        tk.beach.position.set(0, lerp(0.95, 2.8 + 0.25, rise) + (rise >= 1 ? 0.05 * Math.sin(t * 3) : 0), 0);
        tk.beach.rotation.set(0.3, t * 0.6, 0.2);
        lookCam(V(0, 3.6, 9.5), V(0, 2.6, 0), 50);
        K.flash(1 - inv(19.86, 20.1, t));
        K.topTag('bola', 'MACAM BOLA PANTAI DALAM AIR', t, 19.9, 22.76, COL.ORANGE);
        const a = tk.tank.localToWorld(V(0, 0.2, 1.6)), b = tk.tank.localToWorld(V(0, 1.6, 1.6));
        K.arrow(scr(a), scr(b), easeOut(inv(20.4, 21.0, t)) * (1 - sm(21.8, 22.2, t)), COL.GREEN);
        return tk;
      }],
      // S7 — "Belon yang kita tiup dengan mulut tak terbang, sebab ia penuh udara biasa!"
      [22.78, 27.5, (t) => {
        const grow = easeOut(inv(23.5, 24.4, t));
        const drop = easeIn(inv(24.6, 25.4, t));
        parkAff(t, { armL: { reach: [0.12, 1.4, 0.75], pole: [1, -0.6, -0.2] }, smile: 0.4, brow: 0.3, talk: 0, wow: t > 25.4 ? 0.5 : 0 }, { red: 'off', blue: 0.3 + 0.7 * grow, blueDrop: drop });
        mid(t, 22.78, 27.5);
        K.flash(1 - inv(22.78, 23.05, t));
        K.topTag('tiup', 'BELON TIUP DENGAN MULUT', t, 22.82, 24.5, COL.BLUE);
        K.bubble('jatuh', 'TAK TERBANG!', t, 24.58, 26.3, 1180, 120, BUB.red);
        K.topTag('biasa', 'PENUH UDARA BIASA', t, 26.38, 27.48, COL.BLUE);
        return park;
      }],
      // S8 — "Tahu tak? Helium ialah gas kedua paling ringan di dunia!"
      [27.5, 32.26, (t) => {
        gas.set(t, { airOn: 0.6 });
        lookCam(V(0, 2.6, 11), V(0, 2.4, 0), 50);
        K.flash(1 - inv(27.5, 27.78, t));
        K.topTag('tahu', 'TAHU TAK?', t, 27.54, 28.9, COL.ORANGE);
        rank(t, 29.6, 32.24, K.W / 2, 1040, 1, 'HIDROGEN', '#3fa2ff');
        rank(t, 29.9, 32.24, K.W / 2, 1210, 2, 'HELIUM', '#b07aff');
        K.topTag('kedua', 'GAS KEDUA PALING RINGAN!', t, 29.6, 32.24, COL.PURPLE);
        return gas;
      }],
      // S9 — "Waaah, rupanya belon terbang sebab helium ringan!"
      [32.26, 36.32, (t) => {
        const w = keys(t, [[32.28, 0], [32.48, 1], [32.98, 1], [33.18, 0]]);
        parkAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...HOLD, ...(t > 33.18 ? POSES.thumbsUpR : {}) });
        if (t < 33.18) close(3.3);
        else mid(t, 33.18, 36.32);
        K.flash(1 - inv(32.26, 32.54, t));
        K.bubble('waah', 'WAAAH!', t, 32.3, 33.1, 430, 140);
        K.bubble('ringan2', 'HELIUM RINGAN!', t, 35.16, 36.3, 430, 120, BAL);
        return park;
      }],
      // S10 — "Jangan lepaskan belon ke langit, nanti boleh sakitkan haiwan, ya."
      [36.32, 40.54, (t) => {
        parkAff(t, { ...HOLD, smile: 0.9, brow: 0.3, armR: { reach: [-0.05, 1.45, 0.7], pole: [-1, -0.5, -0.2] } });
        mid(t, 36.32, 40.54);
        K.tagAt('lepas', 'JANGAN LEPASKAN BELON!', K.W / 2, 330, t, 36.36, 40.52, COL.RED);
        K.tagAt('haiwan', 'NANTI SAKITKAN HAIWAN', K.W / 2, 1180, t, 38.7, 40.52, COL.GREEN);
        K.hearts(t, K.W / 2, 1000, 38.9, 40.4, 4, 93);
        return park;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [40.54, OUTRO, (t) => {
        parkAff(t, { ...POSES.thinkR, ...HOLD, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 40.58, OUTRO - 0.05, [[40.64, -260, -100, '#ffcf33', -12], [40.94, 250, -160, '#3fa2ff', 10], [41.24, 300, 60, '#ffcf33', 14]]);
        return park;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    park.setNight(0, 0);
    const a = park.aff;
    a.root.position.copy(A_PK);
    a.pose({ yaw: 0.15, wow: 0.8, brow: 0.8, smile: 1, headPitch: -0.5, lookY: 0.9, armL: { reach: [0.5, 1.9, 0.4], pole: [1, -0.5, -0.3] } });
    a.root.updateMatrixWorld(true);
    const hand = a.parts.arms.L.hand.getWorldPosition(V());
    park.red.g.position.copy(hand).add(V(0.75, 0.3, 0.35));
    park.red.setString(0.3);
    park.red.g.rotation.set(0, 0, 0.15);
    park.blue.g.visible = false;
    K.lookCam(V(A_PK.x + 1.3, 0.9, A_PK.z + 4.4), V(A_PK.x + 0.5, 1.75, A_PK.z), 52);
    return { world: park, badge: 'EPISOD 93', title: 'KENAPA BELON', title2: 'BOLEH TERBANG?', style2: BAL, size2: 104, y: 250 };
  },
});
