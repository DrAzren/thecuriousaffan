// THE CURIOUS AFFAN — Episode 085: "Macam Mana Kapal Boleh Terapung?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildBeach85, buildTank, buildScale85, A_BEACH, SHORE_Z, TANK } from './worlds.js';

const OUTRO = 44.81;
const beach = buildBeach85();
const tk = buildTank();
const sc = buildScale85();
const SEA = { top: '#eaf8ff', bot: '#2f9bff' };
const L0 = 2.6;

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, backOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => beach.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const HOLD = { armR: { reach: [-0.25, 1.35, 0.5], pole: [-1, -0.5, -0.3] } };
    const beachAff = (t, p = {}, nail = false, vest = false) => {
      beach.sea.userData.update(t);
      beach.setFoam(t);
      beach.ship.position.x = -14 + 0.1 * t;
      beach.ship.rotation.z = 0.01 * Math.sin(t * 0.8);
      const a = beach.aff;
      a.root.position.copy(A_BEACH);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      beach.nail.visible = nail;
      if (nail) {
        beach.nail.position.copy(a.parts.arms.R.hand.getWorldPosition(V())).add(V(0, 0.12, 0.04));
        beach.nail.rotation.set(0, 0, 0.3);
      }
      beach.vest.visible = vest;
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    // ------------------------------------------------------------ tank helpers
    const tankReset = (t, level = L0) => {
      tk.setLevel(level + 0.03 * Math.sin(t * 2));
      tk.nail.visible = tk.toy.visible = tk.bowl.visible = tk.ball.visible = tk.boat.visible = false;
      tk.air.material.opacity = 0;
    };
    const bob = (t, ph = 0) => 0.05 * Math.sin(t * 2 + ph);
    const tankCam = (t, a, b, d0 = 12.5, d1 = 11.5) => camMove(t, a, b, [0, 4.4, d0], [0, 3.4, 0], [0, 4.2, d1], [0, 3.3, 0], 50);
    const W2 = (p) => tk.tank.localToWorld(p.clone());
    return [
      // S1 — the beach, a big ship out at sea, Affan holds a nail
      [0, 2.26, (t) => {
        beachAff(t, { ...HOLD, talk: 0 }, true);
        camMove(t, 0, 2.26, [A_BEACH.x + 1.4, 2.0, A_BEACH.z + 6.2], [A_BEACH.x - 0.6, 1.4, A_BEACH.z - 3], [A_BEACH.x + 1.1, 1.8, A_BEACH.z + 5.2], [A_BEACH.x - 0.6, 1.4, A_BEACH.z - 3], 50);
        K.epTag(t, 85);
        return beach;
      }],
      // S2 — "Papa! Paku besi kecil tenggelam, tapi kapal besi besar terapung!"
      [2.26, 7.64, (t) => {
        if (t < 3.22) {
          beachAff(t, { ...HOLD, brow: 0.7, smile: 1 }, true);
          close(3.4);
          K.papa(t, 2.3, 3.2);
          return beach;
        }
        if (t < 4.94) {
          tankReset(t);
          tk.nail.visible = true;
          const k = easeIn(inv(3.3, 4.5, t));
          tk.nail.position.set(0, lerp(4.6, 0.25, k), 0.2);
          tk.nail.rotation.set(0, 0, lerp(0.2, Math.PI / 2, sm(4.2, 4.6, t)));
          lookCam(V(0, 3.0, 8.5), V(0, 2.2, 0), 50);
          K.flash(1 - inv(3.22, 3.5, t));
          K.pinTag('paku', 'PAKU BESI KECIL', scr(W2(V(0, 4.3, 0))), t, 3.26, 4.1, { bg: COL.GREY }, -60);
          K.tagAt('tenggelam', 'TENGGELAM!', K.W / 2, 1180, t, 4.14, 4.92, COL.RED);
          return tk;
        }
        beachAff(t, {}, false);
        camMove(t, 4.94, 7.64, [0.5, 1.4, SHORE_Z + 3], [-13, 5, SHORE_Z - 120], [0.3, 1.3, SHORE_Z + 1.5], [-12, 4.6, SHORE_Z - 120], 30);
        K.flash(1 - inv(4.94, 5.2, t));
        K.pinTag('kapal', 'KAPAL BESI BESAR', scr(beach.ship.localToWorld(V(0, 4.5, 0))), t, 5.42, 7.6, { bg: COL.BLUE }, -40);
        K.tagAt('apung', 'TERAPUNG!', K.W / 2, 1180, t, 6.36, 7.6, COL.GREEN);
        return beach;
      }],
      // S3 — "Macam mana kapal boleh terapung?"
      [7.64, 9.7, (t) => {
        beachAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.4);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 7.66, 9.68);
        K.bubble('macam', 'MACAM MANA KAPAL\nBOLEH TERAPUNG?', t, 7.7, 9.68, 430, 92, SEA);
        return beach;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [9.7, 11.78, (t) => {
        const up = keys(t, [[9.72, 0], [9.94, 1], [10.8, 1], [11.1, 0.6]], easeOut);
        beachAff(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(10.9, 11.78, t));
        lookCam(front(3.4).lerp(V(A_BEACH.x, 1.0, SHORE_Z + 1), k), ah.clone().add(V(0, -0.35, 0)).lerp(V(A_BEACH.x, 0.2, SHORE_Z - 6), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(9.8, 11.7, t));
        K.flash(inv(11.45, 11.78, t) ** 2, '220,240,255');
        return beach;
      }],
      // S5 — "Rahsianya pada bentuk kapal. Kapal berbentuk macam mangkuk besar, penuh dengan udara di dalamnya."
      [11.78, 18.66, (t) => {
        tankReset(t, L0 + 0.5);
        tk.bowl.visible = true;
        tk.bowl.position.set(0, L0 + 0.5 + 0.6 + bob(t), 0);
        tk.bowl.rotation.set(0.25 + 0.03 * Math.sin(t), 0, 0);
        tk.air.material.opacity = 0.75 * sm(17.2, 17.8, t);
        tankCam(t, 11.78, 18.66, 11, 9.5);
        K.flash(1 - inv(11.78, 12.1, t));
        K.topTag('bentuk', 'RAHSIANYA: BENTUK KAPAL', t, 12.76, 15.0, COL.ORANGE);
        K.topTag('mangkuk', 'MACAM MANGKUK BESAR', t, 15.1, 17.2, COL.ORANGE);
        K.pinTag('udara', 'PENUH UDARA', scr(W2(V(0, L0 + 1.6, 0))), t, 17.32, 18.64, { bg: COL.TEAL }, -80);
        return tk;
      }],
      // S6 — "Bentuk ni menolak banyak air ke tepi. Air pula menolak kapal ke atas!"
      [18.66, 24.0, (t) => {
        const k = easeInOut(inv(19.0, 21.0, t));
        const lv = L0 + 0.5 * k;
        tankReset(t, lv);
        tk.bowl.visible = true;
        tk.bowl.position.set(0, lerp(L0 + 2.6, lv + 0.6, k) + (k >= 1 ? bob(t) : 0), 0);
        tk.bowl.rotation.set(0.25, 0, 0);
        tk.air.material.opacity = 0.6;
        tankCam(t, 18.66, 24.0, 11, 10.5);
        K.flash(1 - inv(18.66, 18.95, t));
        K.topTag('tepi', 'MENOLAK AIR KE TEPI', t, 19.34, 21.6, COL.BLUE);
        if (t > 19.8 && t < 21.6) {
          const q = easeOut(inv(19.8, 20.4, t));
          for (const s of [-1, 1]) {
            const a = scr(W2(V(s * 1.9, lv - 0.3, 0.8)));
            const b = scr(W2(V(s * 2.6, lv + 0.15, 0.8)));
            K.arrow(a, b, q, COL.BLUE);
          }
        }
        if (t > 21.64) {
          const a = scr(W2(V(0, 0.4, 1)));
          const b = scr(W2(V(0, lv - 0.5, 1)));
          K.arrow(a, b, easeOut(inv(21.64, 22.3, t)), COL.GREEN);
          K.topTag('atas', 'AIR TOLAK KAPAL KE ATAS!', t, 22.18, 23.98, COL.GREEN);
        }
        // the water mark showing the rise
        K.pinTag('naik', 'AIR NAIK', scr(W2(V(TANK.w / 2 - 0.4, lv + 0.15, TANK.d / 2 + 0.12))), t, 20.4, 21.6, { bg: COL.BLUE }, -30);
        return tk;
      }],
      // S7 — "Kalau berat air yang ditolak sama dengan berat kapal, kapal pun terapung!"
      [24.0, 28.76, (t) => {
        if (t < 27.46) {
          const tilt = 0.12 * (1 - easeOut(inv(25.6, 26.8, t))) * Math.cos((t - 25.6) * 6 * (t > 25.6 ? 1 : 0));
          sc.bal.userData.set(tilt);
          const [pa, pb] = sc.bal.userData.pans;
          sc.waterBlock.position.copy(pa.position).add(V(0, 0.75, 0));
          sc.ship.position.copy(pb.position).add(V(0, 0.45, 0));
          sc.waterBlock.visible = t > 24.2;
          lookCam(V(0, 4.6, 20), V(0, 3.6, 0), 50);
          K.flash(1 - inv(24.0, 24.3, t));
          K.pinTag('bair', 'BERAT AIR DITOLAK', scr(sc.waterBlock.position.clone().add(V(0, 1.4, 0))), t, 24.34, 27.44, { bg: COL.BLUE }, -30);
          K.pinTag('bkapal', 'BERAT KAPAL', scr(sc.ship.position.clone().add(V(0, 1.6, 0))), t, 26.34, 27.44, { bg: COL.ORANGE }, -30);
          K.bubble('sama', 'SAMA!', t, 25.58, 27.44, 1180, 140, BUB.green);
          return sc;
        }
        tankReset(t, L0 - 0.2);
        tk.toy.visible = true;
        tk.toy.position.set(0, L0 - 0.2 + bob(t), 0);
        tk.toy.rotation.set(0, 0.5, 0.03 * Math.sin(t * 1.6));
        lookCam(V(0, 4.0, 8.5), V(0, 2.8, 0), 50);
        K.flash(1 - inv(27.46, 27.7, t));
        K.bubble('apung2', 'KAPAL PUN\nTERAPUNG!', t, 27.96, 28.74, 430, 110, BUB.green);
        return tk;
      }],
      // S8 — "Tahu tak? Bola plastisin tenggelam, tapi kalau kita bentukkan jadi perahu, ia boleh terapung!"
      [28.76, 36.4, (t) => {
        tankReset(t);
        // ball dropped, sinks, lifted out, squashed into a boat, put back, floats
        const sink = easeIn(inv(30.2, 31.2, t));
        const lift = easeInOut(inv(32.0, 32.7, t));
        const morph = easeInOut(inv(32.7, 33.7, t));
        const put = easeInOut(inv(33.8, 34.7, t));
        const by = lerp(lerp(5.0, 0.72, sink), 4.4, lift);
        tk.ball.visible = morph < 0.5;
        tk.ball.position.set(0, by, 0);
        tk.ball.scale.set(1 + morph * 0.6, 1 - morph * 0.7, 1 + morph * 0.6);
        tk.boat.visible = morph >= 0.5;
        tk.boat.position.set(0, lerp(4.4, L0 + 0.22, put) + (put >= 1 ? bob(t) : 0), 0);
        tk.boat.rotation.set(0.35, 0, 0);
        tk.boat.scale.setScalar(backOut(clamp((morph - 0.5) * 2, 0, 1)) * 1.0 + 0.001);
        tankCam(t, 28.76, 36.4, 10.5, 9.5);
        K.flash(1 - inv(28.76, 29.05, t));
        K.topTag('tahu', 'TAHU TAK?', t, 28.8, 30.1, COL.ORANGE);
        K.pinTag('bola', 'BOLA PLASTISIN', scr(W2(V(0, by + 0.8, 0))), t, 30.14, 31.0, { bg: COL.PINK }, -40);
        K.tagAt('tgl', 'TENGGELAM!', K.W / 2, 1180, t, 31.02, 32.0, COL.RED);
        K.topTag('perahu', 'BENTUKKAN JADI PERAHU', t, 32.08, 34.7, COL.PINK);
        K.bubble('apung3', 'BOLEH TERAPUNG!', t, 35.0, 36.38, 1180, 110, BUB.green);
        return tk;
      }],
      // S9 — "Waaah, rupanya bentuk kapal yang buat ia terapung!"
      [36.4, 40.02, (t) => {
        const w = keys(t, [[36.42, 0], [36.62, 1], [37.1, 1], [37.3, 0]]);
        beachAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 37.3 ? POSES.thumbsUpR : {}) });
        if (t < 37.3) close(3.3);
        else camMove(t, 37.3, 40.02, [A_BEACH.x + 0.9, 1.6, A_BEACH.z + 5.0], [A_BEACH.x - 0.8, 1.6, A_BEACH.z - 3], [A_BEACH.x + 0.7, 1.5, A_BEACH.z + 4.4], [A_BEACH.x - 0.8, 1.6, A_BEACH.z - 3], 50);
        K.flash(1 - inv(36.4, 36.68, t));
        K.bubble('waah', 'WAAAH!', t, 36.44, 37.2, 430, 140);
        K.bubble('bentuk2', 'BENTUK KAPAL\nBUAT IA TERAPUNG!', t, 37.42, 40.0, 430, 92, SEA);
        return beach;
      }],
      // S10 — "Pakai jaket keselamatan bila naik bot, ya."
      [40.02, 42.58, (t) => {
        beachAff(t, { smile: 1, brow: 0.4, ...POSES.thumbsUpR }, false, true);
        lookCam(front(3.9).add(V(0, -0.1, 0)), affHead().add(V(0, -0.55, 0)), 48);
        K.tagAt('jaket', 'PAKAI JAKET KESELAMATAN!', K.W / 2, 360, t, 40.04, 42.56, COL.ORANGE);
        return beach;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [42.58, OUTRO, (t) => {
        beachAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 42.62, OUTRO - 0.05, [[42.68, -260, -100, '#ffcf33', -12], [42.98, 250, -160, '#3fa2ff', 10], [43.28, 300, 60, '#ffcf33', 14]]);
        return beach;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    tk.setLevel(L0);
    tk.bowl.visible = tk.ball.visible = tk.boat.visible = false;
    tk.nail.visible = tk.toy.visible = true;
    tk.nail.position.set(1.9, 0.25, 0.3);
    tk.nail.rotation.set(0, 1.2, Math.PI / 2);
    tk.toy.position.set(0.6, L0, 0);
    tk.toy.rotation.set(0, 0.5, 0);
    K.lookCam(V(0, 5.2, 12.5), V(0, 4.4, 0), 50);
    return { world: tk, badge: 'EPISOD 85', title: 'MACAM MANA KAPAL', title2: 'BOLEH TERAPUNG?', style2: SEA, size1: 96, size2: 100, y: 250 };
  },
});
