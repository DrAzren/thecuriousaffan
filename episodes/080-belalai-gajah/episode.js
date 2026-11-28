// THE CURIOUS AFFAN — Episode 080: "Belalai Gajah Tu Sebenarnya Apa?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildSanctuary, A_POND, ELE, ELE_S } from './worlds.js';

const OUTRO = 46.45;
const san = buildSanctuary();
const GREY = { top: '#f0f4f8', bot: '#7a8a9a' };
const WATER = { top: '#eaf6ff', bot: '#2f9bff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, POSES, blinkAt, lookCam, camMove, scr } = K;
    const e = san.ele;
    const ud = e.userData;
    const affHead = () => san.aff.parts.head.getWorldPosition(V());
    const headW = () => ud.head.getWorldPosition(V());
    const tipW = () => ud.head.localToWorld(ud.tipLocal());
    const sanSet = (t, p = {}) => {
      const a = san.aff;
      a.root.visible = true;
      a.root.position.copy(A_POND);
      a.pose({ yaw: -0.35, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      san.log.visible = false;
      san.fruit.visible = false;
      san.spray.forEach((s) => (s.visible = false));
      e.updateMatrixWorld(true);
    };
    const trunk = (t, a, b, k, o = {}) => {
      ud.setTrunk(t, a, b, K.easeInOut(clamp(k)), o);
      ud.head.rotation.z = o.nod ?? 0.05 * Math.sin(t * 1.2);
      e.updateMatrixWorld(true);
    };
    // water spray from the trunk tip: strength k, direction from the trunk tangent
    const spray = (t, k, spread = 1, gravity = 6) => {
      const tip = tipW();
      const dir = ud.head.localToWorld(ud.tipLocal().add(ud.tipDir())).sub(tip).normalize();
      san.spray.forEach((s, i) => {
        const life = (t * 1.6 + i / san.spray.length) % 1;
        s.visible = k > 0.02;
        if (!s.visible) return;
        const jitter = V(Math.sin(i * 7.1), Math.cos(i * 3.3), Math.sin(i * 5.7)).multiplyScalar(0.25 * spread);
        const v = dir.clone().add(jitter).multiplyScalar(7);
        s.position.copy(tip).addScaledVector(v, life * 0.6);
        s.position.y -= gravity * (life * 0.6) ** 2;
        s.material.opacity = 0.85 * k * (1 - life);
        s.scale.setScalar(0.3 + life * 0.5);
      });
    };
    const close = (dz = 4.0, dx = 0.15) => {
      const ah = affHead();
      lookCam(ah.clone().add(V(dx, 0.25, dz + 0.9)), ah.clone().add(V(0, -0.6, 0)), 48);
    };
    const EW = [[ELE.x + 4.0, 4.2, 17.5], [ELE.x + 4.2, 3.6, 0]]; // a wide shot of the elephant and pond
    const headCam = (d = 7.5) => {
      const h = headW();
      lookCam(h.clone().add(V(2.2, -0.8, d)), h.clone().add(V(1.2, -2.2, 0)), 50);
    };
    return [
      // S1 — the sanctuary: Affan by the fence, the elephant at the pond
      [0, 2.06, (t) => {
        sanSet(t, { talk: 0, smile: 1 });
        trunk(t, 'down', 'down', 0);
        camMove(t, 0, 2.06, [A_POND.x + 0.5, 4.0, A_POND.z + 9.0], [A_POND.x - 3.0, 4.0, 0], [A_POND.x + 0.4, 3.8, A_POND.z + 8.0], [A_POND.x - 3.0, 3.9, 0], 52);
        K.epTag(t, 80);
        return san;
      }],
      // S2 — "Papa! Gajah tu sedut air dengan belalai,"
      [2.06, 5.12, (t) => {
        sanSet(t, { brow: 0.5, smile: 1 });
        const fill = K.sm(3.5, 4.9, t);
        trunk(t, 'down', 'down', 0, { fill });
        san.aff.root.visible = t < 2.95;
        if (t < 2.95) close(4.0);
        else camMove(t, 2.95, 5.12, ...EW, [ELE.x + 4.6, 3.6, 15.5], [ELE.x + 4.6, 3.2, 0], 50);
        K.papa(t, 2.08, 2.94);
        K.pinTag('sedut', 'SEDUT AIR', scr(tipW().add(V(0, 1.2, 0))), t, 3.52, 5.1, { bg: COL.BLUE, pointer: 'down' }, -40);
        return san;
      }],
      // S3 — "lepas tu sembur macam pancur!"
      [5.12, 7.4, (t) => {
        sanSet(t, { wow: 0.5, brow: 0.8, talk: 0 });
        const up = K.sm(5.2, 5.7, t);
        trunk(t, 'down', 'up', up, { fill: 1 - K.sm(5.7, 7.2, t) });
        spray(t, t > 5.66 ? 1 : 0, 1.2, 4);
        san.aff.root.visible = false;
        lookCam(V(ELE.x + 4.6, 5.0, 17), V(ELE.x + 4.4, 5.2, 0), 52);
        K.bubble('pancur', 'MACAM PANCUR!', t, 6.2, 7.38, 430, 120, WATER);
        return san;
      }],
      // S4 — "Belalai gajah tu sebenarnya apa?"
      [7.4, 9.72, (t) => {
        sanSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        trunk(t, 'down', 'down', 0);
        close(4.0);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 7.42, 9.7);
        K.bubble('apa', 'BELALAI TU\nSEBENARNYA APA?', t, 7.45, 9.7, 430, 100, GREY);
        return san;
      }],
      // S5 — "Jom ikut Affan cari jawapan!"
      [9.72, 11.76, (t) => {
        const upk = keys(t, [[9.74, 0], [9.98, 1], [10.8, 1], [11.1, 0.6]], easeOut);
        sanSet(t, { smile: 1, brow: 0.6, armR: { reach: [lerp(-0.6, -0.55, upk), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), upk), lerp(0.2, 0.35, upk)], pole: [-1, -0.3, -0.5] } });
        trunk(t, 'down', 'down', 0);
        const ah = affHead();
        const k = easeIn(inv(10.9, 11.76, t));
        lookCam(ah.clone().add(V(0.15, 0.25, 4.9)).lerp(headW().add(V(1, 0, 5)), k), ah.clone().add(V(0, -0.6, 0)).lerp(headW(), k), 48);
        K.ov.swirl(t, K.W / 2, 820, inv(9.8, 11.6, t));
        K.flash(inv(11.4, 11.76, t) ** 2, '240,244,248');
        return san;
      }],
      // S6 — "Belalai ialah hidung dan bibir atas gajah yang bercantum jadi satu."
      [11.76, 16.52, (t) => {
        sanSet(t);
        trunk(t, 'down', 'reach', 0.25 * K.sm(12.0, 13.0, t));
        headCam(7.5);
        K.flash(1 - inv(11.76, 12.05, t));
        const tip = scr(tipW());
        const upper = scr(ud.head.localToWorld(V(0.75, -0.35, 0.3)));
        K.pinTag('hidung', 'HIDUNG', tip, t, 12.8, 16.5, { bg: COL.PINK, pointer: 'up' }, 110);
        K.pinTag('bibir', 'BIBIR ATAS', upper, t, 13.5, 16.5, { bg: COL.ORANGE, pointer: 'down' }, -80);
        K.bubble('cantum', 'BERCANTUM\nJADI SATU!', t, 15.0, 16.5, 330, 110, GREY);
        return san;
      }],
      // S7 — "Belalai ada puluhan ribu otot!"
      [16.52, 19.26, (t) => {
        sanSet(t);
        trunk(t, 'down', 'up', 0.5 + 0.2 * Math.sin(t * 2), { rings: K.sm(17.1, 17.5, t) * (0.6 + 0.4 * Math.sin(t * 8)) });
        headCam(8.5);
        K.bubble('otot', 'PULUHAN RIBU\nOTOT!', t, 17.4, 19.24, 330, 116, BUB.red);
        return san;
      }],
      // S8 — "Sebab itu ia boleh angkat kayu berat, dan petik sebiji buah kecil."
      [19.26, 23.8, (t) => {
        sanSet(t);
        let pose;
        if (t < 21.4) {
          const lift = K.sm(20.2, 20.9, t);
          trunk(t, 'reach', 'up', lift * 0.6);
          san.log.visible = true;
          san.log.position.copy(tipW()).add(V(0, -0.2, 0));
          san.log.rotation.set(0, 0.2, 0);
          pose = 'log';
        } else {
          const r = K.sm(21.5, 22.3, t);
          const back = K.sm(23.0, 23.7, t);
          trunk(t, 'down', r < 1 ? 'reach' : 'curl', r < 1 ? r : back);
          san.fruit.visible = true;
          const tip = tipW();
          if (t < 22.4) san.fruit.position.copy(ud.head.localToWorld(V(2.5, -1.95, 0))).add(V(0, -0.15, 0));
          else san.fruit.position.copy(tip).add(V(0, -0.1, 0));
          pose = 'fruit';
        }
        san.aff.root.visible = false;
        lookCam(V(ELE.x + 7.0, 4.0, 15), V(ELE.x + 6.0, 3.0, 0), 50);
        K.pinTag('kayu', 'ANGKAT KAYU BERAT!', scr(tipW().add(V(0, 1.2, 0))), t, 20.36, 21.45, { bg: COL.BROWN, pointer: 'down' }, -30);
        K.pinTag('buah', 'PETIK BUAH KECIL!', scr(tipW().add(V(0, 1.0, 0))), t, 21.86, 23.78, { bg: COL.GREEN, pointer: 'down' }, -30);
        void pose;
        return san;
      }],
      // S9 — "Gajah sedut air ke dalam belalai, kemudian sembur ke dalam mulut untuk minum, atau ke badan untuk mandi!"
      [23.8, 30.88, (t) => {
        sanSet(t);
        if (t < 26.1) {
          trunk(t, 'curl', 'down', K.sm(23.8, 24.3, t), { fill: K.sm(24.3, 25.6, t) });
        } else if (t < 28.6) {
          trunk(t, 'down', 'curl', K.sm(26.1, 26.6, t), { fill: 1 - K.sm(26.7, 28.3, t) });
          if (t > 26.7 && t < 28.4) spray(t, 0.6, 0.4, 1);
        } else {
          trunk(t, 'curl', 'back', K.sm(28.6, 29.1, t), { fill: 0 });
          spray(t, t > 29.0 ? 1 : 0, 1.3, 3);
        }
        san.aff.root.visible = false;
        lookCam(V(ELE.x + 5.5, 4.6, 16), V(ELE.x + 4.0, 3.8, 0), 50);
        K.flash(1 - inv(23.8, 24.1, t));
        K.topTag('sedut2', 'SEDUT AIR KE DALAM BELALAI', t, 24.28, 26.2, COL.BLUE);
        K.topTag('minum', 'SEMBUR KE MULUT: MINUM', t, 26.62, 28.6, COL.TEAL);
        K.topTag('mandi', 'SEMBUR KE BADAN: MANDI!', t, 28.7, 30.86, COL.BLUE);
        return san;
      }],
      // S10 — "Tahu tak? Gajah Asia boleh sedut lebih lapan liter air dalam satu sedutan!"
      [30.88, 36.72, (t) => {
        sanSet(t);
        trunk(t, 'down', 'down', 0, { fill: K.sm(31.8, 35.6, t) });
        san.aff.root.visible = false;
        lookCam(V(ELE.x + 6.4, 2.8, 12.5), V(ELE.x + 5.6, 2.4, 0), 50);
        K.flash(1 - inv(30.88, 31.2, t));
        K.topTag('tahu', 'TAHU TAK?', t, 30.92, 31.76, COL.ORANGE);
        K.topTag('asia', 'GAJAH ASIA', t, 31.78, 36.7, COL.GREY);
        for (let i = 0; i < 8; i++) {
          const q = K.pop(t, 33.2 + i * 0.12, 36.7);
          if (q.o > 0) K.ov.html('bt' + i, `<svg width="70" height="130" viewBox="0 0 70 130"><rect x="22" y="2" width="26" height="16" rx="4" fill="#3fa2ff" stroke="#17256b" stroke-width="5"/><rect x="6" y="18" width="58" height="108" rx="16" fill="#cfeaff" stroke="#17256b" stroke-width="6"/><rect x="10" y="50" width="50" height="72" rx="12" fill="#3fa2ff"/></svg>`, { x: 190 + (i % 4) * 230, y: 520 + Math.floor(i / 4) * 170, o: q.o, s: q.s * 0.9 });
        }
        K.bubble('lapan', 'LEBIH 8 LITER!', t, 34.08, 36.7, 1200, 120, WATER);
        return san;
      }],
      // S11 — "Waaah, rupanya belalai tu hidung yang serba boleh!"
      [36.72, 40.82, (t) => {
        const w = keys(t, [[36.74, 0], [36.95, 1], [37.4, 1], [37.6, 0]]);
        sanSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 37.6 ? POSES.thumbsUpR : {}) });
        trunk(t, 'down', 'up', 0.5 + 0.5 * Math.sin(t * 1.4));
        if (t < 37.6) close(4.0);
        else camMove(t, 37.6, 40.82, [A_POND.x + 0.5, 4.2, A_POND.z + 9.5], [A_POND.x - 3.0, 4.2, 0], [A_POND.x + 0.4, 4.0, A_POND.z + 8.6], [A_POND.x - 3.0, 4.1, 0], 54);
        K.flash(1 - inv(36.72, 37.0, t));
        K.bubble('waah', 'WAAAH!', t, 36.78, 37.58, 430, 140);
        K.bubble('serba', 'HIDUNG YANG\nSERBA BOLEH!', t, 38.9, 40.8, 330, 110, GREY);
        return san;
      }],
      // S12 — "Kita jaga hutan, supaya gajah ada rumah, ya."
      [40.82, 44.3, (t) => {
        sanSet(t, { smile: 1, brow: 0.3, yaw: -0.6 });
        trunk(t, 'down', 'up', 0.3 + 0.2 * Math.sin(t));
        camMove(t, 40.82, 44.3, [ELE.x + 2, 9, 30], [ELE.x + 2, 4.5, -6], [ELE.x + 1.5, 10, 34], [ELE.x + 1.5, 5, -8], 52);
        K.tagAt('hutan', 'JAGA HUTAN, RUMAH GAJAH', K.W / 2, 360, t, 40.84, 44.28, COL.GREEN);
        return san;
      }],
      // S13 — "Apa lagi kita nak belajar lepas ni?"
      [44.3, OUTRO, (t) => {
        sanSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        trunk(t, 'down', 'down', 0);
        close(4.2);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 44.34, OUTRO - 0.05, [[44.4, -260, -100, '#ffcf33', -12], [44.7, 250, -160, '#3fa2ff', 10], [45.0, 300, 60, '#ffcf33', 14]]);
        return san;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    const ud = san.ele.userData;
    ud.setTrunk(1.0, 'down', 'up', 1, {});
    san.ele.updateMatrixWorld(true);
    const tip = ud.head.localToWorld(ud.tipLocal());
    const dir = ud.head.localToWorld(ud.tipLocal().add(ud.tipDir())).sub(tip).normalize();
    san.spray.forEach((s, i) => {
      const life = (i / san.spray.length) % 1;
      const v = dir.clone().add(V(Math.sin(i * 7.1), Math.cos(i * 3.3), Math.sin(i * 5.7)).multiplyScalar(0.3)).multiplyScalar(7);
      s.visible = true;
      s.position.copy(tip).addScaledVector(v, life * 0.6);
      s.position.y -= 4 * (life * 0.6) ** 2;
      s.material.opacity = 0.85 * (1 - life);
    });
    san.log.visible = false;
    san.fruit.visible = false;
    san.aff.root.visible = false;
    K.lookCam(V(ELE.x + 4.6, 4.6, 16), V(ELE.x + 4.4, 4.8, 0), 52);
    return { world: san, badge: 'EPISOD 80', title: 'BELALAI GAJAH', title2: 'SEBENARNYA APA?', style2: GREY, size2: 112, y: 250 };
  },
});
