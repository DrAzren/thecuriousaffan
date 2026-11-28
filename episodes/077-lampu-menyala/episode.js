// THE CURIOUS AFFAN — Episode 077: "Macam Mana Lampu Boleh Menyala?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRoom, buildJourney, buildCircuit, buildLed, A_SW, SWITCH_AT, SOCKET_AT, STATION, HOUSE, SW_AT, BULB_AT } from './worlds.js';

const OUTRO = 46.05;
const room = buildRoom();
const jour = buildJourney();
const circ = buildCircuit();
const led = buildLed();
const LIGHT = { top: '#fffbe0', bot: '#ffcf33' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const affHead = () => room.aff.parts.head.getWorldPosition(V());
    const roomAff = (t, p = {}, on = 1, press = on) => {
      room.set(on, press);
      const a = room.aff;
      a.root.position.copy(A_SW);
      a.pose({ yaw: 0.25, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const withSwitch = () => {
      const ah = affHead();
      lookCam(ah.clone().add(V(-0.6, 0.5, 6.4)), ah.clone().add(V(0.6, -0.2, -2)), 52);
    };
    // Affan's right hand pressing the wall switch (k 0..1)
    const PRESS = (k) => ({ yaw: 0.2, headYaw: 0.5, lookX: 0.5, armL: { reach: room.aff.toTorso(SWITCH_AT.clone().add(V(-0.1, 0, 0.12 + 0.35 * (1 - k)))), pole: [1, -0.4, -0.2], point: 1 } });
    return [
      // S1 — the evening room, Affan next to the switch
      [0, 2.18, (t) => {
        roomAff(t, { talk: 0 }, 0, 0);
        const ah = affHead();
        camMove(t, 0, 2.18, [ah.x - 0.4, ah.y + 0.6, ah.z + 7.6], [ah.x + 0.4, ah.y - 0.6, ah.z - 2], [ah.x - 0.4, ah.y + 0.5, ah.z + 6.8], [ah.x + 0.4, ah.y - 0.6, ah.z - 2], 52);
        K.epTag(t, 77);
        return room;
      }],
      // S2 — "Papa! Affan tekan suis,"
      [2.18, 4.34, (t) => {
        const k = K.sm(3.4, 3.8, t);
        if (t < 3.0) {
          roomAff(t, { brow: 0.5 }, 0, 0);
          close(4.0);
        } else {
          room.set(0, k);
          const a = room.aff;
          a.root.position.copy(A_SW);
          a.pose({ blink: blinkAt(t, 1), talk: K.talk(t), smile: 1, ...PRESS(k) });
          a.root.updateMatrixWorld(true);
          lookCam(V(2.6, 2.9, 2.6), V(2.0, 2.3, -3.6), 54);
        }
        K.papa(t, 2.2, 3.0);
        K.pinTag('suis', 'TEKAN SUIS!', scr(SWITCH_AT), t, 3.5, 4.32, { bg: COL.BLUE, pointer: 'down' }, -110);
        return room;
      }],
      // S3 — "lampu terus menyala!"
      [4.34, 6.1, (t) => {
        const on = clamp((t - 4.4) / 0.25);
        roomAff(t, { yaw: 0.6, headPitch: -0.4, lookY: 0.6, wow: keys(t, [[4.4, 0], [4.6, 0.8], [5.1, 0.8], [5.3, 0]]), talk: t < 5.2 ? 0 : K.talk(t), smile: 1 }, on, 1);
        lookCam(V(A_SW.x + 1.6, 2.0, A_SW.z + 8.5), V(0.6, 4.6, -1.2), 56);
        K.flash(on * (1 - inv(4.4, 4.8, t)) * 0.5, '255,240,200');
        K.bubble('nyala', 'MENYALA!', t, 5.18, 6.08, 430, 140, LIGHT);
        return room;
      }],
      // S4 — "Macam mana lampu boleh menyala?"
      [6.1, 8.0, (t) => {
        roomAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.14, 7.98);
        K.bubble('macam', 'MACAM MANA LAMPU\nBOLEH MENYALA?', t, 6.16, 7.98, 430, 96, LIGHT);
        return room;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [8.0, 9.94, (t) => {
        const up = keys(t, [[8.02, 0], [8.25, 1], [9.0, 1], [9.3, 0.6]], easeOut);
        roomAff(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [-1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(9.1, 9.94, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(ah.clone().add(V(0.05, -0.2, 0.9)), k), ah.clone().add(V(0, -0.6, 0)), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(8.1, 9.8, t));
        K.flash(inv(9.55, 9.94, t) ** 2, '255,248,220');
        return room;
      }],
      // S6 — "Elektrik dihasilkan di stesen janakuasa, kemudian mengalir melalui wayar panjang sampai ke rumah kita."
      [9.94, 17.2, (t) => {
        jour.flow(t, K.sm(10.2, 10.8, t), 0.06, 10.2);
        jour.win.material.opacity = 0.9 * K.sm(16.2, 16.6, t);
        const k = K.sm(10.4, 16.8, t);
        const x = lerp(STATION.x + 1, HOUSE.x - 1, k);
        lookCam(V(x + 1, 6.4, 19), V(x, 4.8, -1), 52);
        K.flash(1 - inv(9.94, 10.25, t));
        K.pinTag('stesen', 'STESEN JANAKUASA', scr(STATION.clone().add(V(0, 5.5, 0))), t, 11.2, 13.4, { bg: COL.BLUE, pointer: 'down' }, -30);
        K.tagAt('wayar', 'MENGALIR MELALUI WAYAR', K.W / 2, 360, t, 12.84, 16.3, COL.ORANGE, true);
        K.pinTag('rumah', 'RUMAH KITA', scr(HOUSE.clone().add(V(0, 5.0, 0))), t, 16.34, 17.18, { bg: COL.GREEN, pointer: 'down' }, -30);
        return jour;
      }],
      // S7 — "Bila kita tekan suis, jalan elektrik bersambung. Elektrik pun mengalir ke dalam mentol!"
      [17.2, 22.88, (t) => {
        const closed = K.sm(17.8, 18.3, t);
        circ.set(t, closed, K.sm(18.6, 19.0, t) * (t > 18.6 ? 1 : 0), 18.6);
        circ.bulb.userData.set(K.sm(21.9, 22.3, t));
        lookCam(V(0, 4.0, 16), V(0, 4.0, 0), 50);
        K.flash(1 - inv(17.2, 17.5, t));
        K.pinTag('tekan', 'TEKAN SUIS', scr(SW_AT.clone().add(V(0, 0.8, 0))), t, 17.3, 19.4, { bg: COL.BLUE, pointer: 'down' }, -30);
        K.topTag('sambung', 'JALAN ELEKTRIK BERSAMBUNG', t, 19.48, 22.86, COL.GREEN);
        K.pinTag('mentol', 'MENTOL MENYALA!', scr(BULB_AT.clone().add(V(0, 1.6, 0))), t, 22.08, 22.86, { bg: '#d8a020', pointer: 'down' }, -30);
        return circ;
      }],
      // S8 — "Dalam mentol LED, ada cip kecil yang tukar tenaga elektrik jadi cahaya terang!"
      [22.88, 28.6, (t) => {
        led.set(t, K.sm(25.9, 26.3, t), K.sm(27.6, 28.0, t));
        camMove(t, 22.88, 28.6, [0, 4.2, 12], [0, 3.7, 0], [0, 4.6, 7.2], [0, 3.6, 0], 50);
        K.flash(1 - inv(22.88, 23.2, t));
        K.topTag('led', 'MENTOL LED', t, 22.92, 28.58, COL.BLUE);
        K.pinTag('cip', 'CIP KECIL', scr(V(0, 3.65, 0)), t, 24.92, 28.58, { bg: COL.GREEN, pointer: 'up' }, 150);
        K.bubble('terang', 'JADI CAHAYA\nTERANG!', t, 27.72, 28.58, 1200, 112, LIGHT);
        return led;
      }],
      // S9 — "Tahu tak? Bila suis ditutup, jalan elektrik terputus, dan lampu terus padam."
      [28.6, 35.34, (t) => {
        const open = K.sm(30.5, 30.9, t);
        const on = 1 - K.sm(32.2, 32.5, t);
        circ.set(t, 1 - open, 1 - K.sm(30.7, 30.9, t), 18.6);
        circ.bulb.userData.set(1 - K.sm(33.3, 33.6, t));
        lookCam(V(0, 4.0, 16), V(0, 4.0, 0), 50);
        K.flash(1 - inv(28.6, 28.9, t));
        K.topTag('tahu', 'TAHU TAK?', t, 28.64, 29.86, COL.ORANGE);
        K.pinTag('tutup', 'SUIS DITUTUP', scr(SW_AT.clone().add(V(0, 1.2, 0))), t, 30.5, 32.2, { bg: COL.BLUE, pointer: 'down' }, -30);
        K.topTag('putus', 'JALAN ELEKTRIK TERPUTUS', t, 32.24, 35.32, COL.RED);
        K.pinTag('padam', 'LAMPU PADAM', scr(BULB_AT.clone().add(V(0, 1.6, 0))), t, 34.38, 35.32, { bg: '#6a7090', pointer: 'down' }, -30);
        return circ;
      }],
      // S10 — "Waaah, rupanya lampu menyala sebab elektrik mengalir!"
      [35.34, 39.64, (t) => {
        const w = keys(t, [[35.36, 0], [35.55, 1], [36.0, 1], [36.2, 0]]);
        roomAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 36.2 ? POSES.thumbsUpR : {}) });
        if (t < 36.2) close(4.0);
        else withSwitch();
        K.flash(1 - inv(35.34, 35.65, t));
        K.bubble('waah', 'WAAAH!', t, 35.38, 36.18, 430, 140);
        K.bubble('mengalir', 'SEBAB ELEKTRIK\nMENGALIR!', t, 37.64, 39.62, 430, 110, LIGHT);
        return room;
      }],
      // S11 — "Jangan sentuh soket elektrik, dan tutup lampu bila tak guna, ya."
      [39.64, 43.9, (t) => {
        if (t < 41.5) {
          roomAff(t, { yaw: 0.2, smile: 0.5, brow: -0.2 });
          lookCam(SOCKET_AT.clone().add(V(0.2, 1.0, 3.2)), SOCKET_AT.clone().add(V(0, 0.4, 0)), 50);
          K.icon('no', K.ICONS.cross(), K.W / 2, 980, t, 39.9, 41.5, 1.2);
          K.tagAt('soket', 'JANGAN SENTUH SOKET!', K.W / 2, 360, t, 39.66, 41.5, COL.RED);
        } else {
          const k = K.sm(41.9, 42.3, t);
          room.set(1 - k, 1 - k);
          const a = room.aff;
          a.root.position.copy(A_SW);
          a.pose({ blink: blinkAt(t, 1), talk: K.talk(t), smile: 1, ...PRESS(1 - k) });
          a.root.updateMatrixWorld(true);
          lookCam(V(2.6, 2.9, 2.6), V(2.0, 2.3, -3.6), 54);
          K.tagAt('jimat', 'TUTUP LAMPU BILA TAK GUNA', K.W / 2, 360, t, 41.6, 43.88, COL.GREEN);
        }
        return room;
      }],
      // S12 — "Apa lagi kita nak belajar lepas ni?"
      [43.9, OUTRO, (t) => {
        roomAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 }, 0.35, 0);
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 43.94, OUTRO - 0.05, [[44.0, -260, -100, '#ffcf33', -12], [44.3, 250, -160, '#3fa2ff', 10], [44.6, 300, 60, '#ffcf33', 14]]);
        return room;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    circ.set(1.3, 1, 1, 0);
    K.lookCam(V(0, 4.6, 15), V(0, 4.2, 0), 52);
    return { world: circ, badge: 'EPISOD 77', title: 'MACAM MANA', title2: 'LAMPU MENYALA?', style2: LIGHT, size2: 110, y: 250 };
  },
});
