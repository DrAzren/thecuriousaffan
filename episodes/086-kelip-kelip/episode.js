// THE CURIOUS AFFAN — Episode 086: "Macam Mana Kelip-Kelip Menyala?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildRiver, buildBug, buildTalk, flash, A_RV } from './worlds.js';

const OUTRO = 43.21;
const riv = buildRiver();
const bugW = buildBug();
const talkW = buildTalk();
const GLOW = { top: '#fbffd8', bot: '#a8e03a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const affHead = () => riv.aff.parts.head.getWorldPosition(V());
    const front = (d, side = 0.35) => affHead().add(V(side, 0.1, d));
    const rivAff = (t, p = {}, sync = 0) => {
      riv.setFlies(t, sync);
      const a = riv.aff;
      a.root.visible = true;
      a.root.position.copy(A_RV);
      a.pose({ yaw: 0.15, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
    };
    const close = (d = 3.4) => lookCam(front(d), affHead().add(V(0, -0.35, 0)), 46);
    const LANT = () => bugW.bug.g.localToWorld(V(-0.6, -0.06, 0));
    // thermometer drawn on the overlay: level 0..1, cool colour
    const thermo = (t, a, b, x, y, level, color, label) => {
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
      g.roundRect(-40, -230, 80, 300, 40);
      g.fill();
      g.stroke();
      g.beginPath();
      g.arc(0, 110, 62, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = color;
      g.beginPath();
      g.arc(0, 110, 46, 0, Math.PI * 2);
      g.fill();
      const h = 260 * level;
      g.fillRect(-20, 70 - h, 40, h + 20);
      g.font = '800 44px "Baloo 2"';
      g.textAlign = 'center';
      g.fillStyle = '#ffffff';
      g.strokeStyle = '#17256b';
      g.lineWidth = 10;
      g.strokeText(label, 0, 230);
      g.fillText(label, 0, 230);
      g.restore();
    };
    return [
      // S1 — the riverside at night, fireflies blink in the trees
      [0, 2.1, (t) => {
        rivAff(t, { talk: 0, headPitch: -0.15, lookY: 0.3, smile: 1 });
        camMove(t, 0, 2.1, [A_RV.x + 1.6, 2.2, A_RV.z + 6.4], [A_RV.x - 0.6, 1.8, A_RV.z - 4], [A_RV.x + 1.2, 2.0, A_RV.z + 5.4], [A_RV.x - 0.6, 1.8, A_RV.z - 4], 52);
        K.epTag(t, 86);
        return riv;
      }],
      // S2 — "Papa! Di tepi sungai malam tu, pokok penuh lampu kecil berkelip!"
      [2.1, 6.94, (t) => {
        if (t < 3.06) {
          rivAff(t, { brow: 0.7, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(3.4);
          K.papa(t, 2.14, 3.04);
          return riv;
        }
        rivAff(t, {});
        riv.aff.root.visible = false;
        camMove(t, 3.06, 6.94, [1.5, 2.2, 6.5], [-2.5, 5.0, -18], [0.8, 2.4, 5.5], [-3.5, 5.4, -18], 50);
        K.flash(1 - inv(3.06, 3.3, t));
        K.pinTag('sungai', 'TEPI SUNGAI, MALAM', scr(V(-2, 0.4, -6)), t, 3.4, 4.8, { bg: COL.BLUE }, 0);
        K.bubble('lampu', 'LAMPU KECIL\nBERKELIP!', t, 5.4, 6.92, 430, 110, GLOW);
        return riv;
      }],
      // S3 — "Macam mana kelip-kelip boleh menyala?"
      [6.94, 9.06, (t) => {
        rivAff(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 });
        close(3.4);
        K.qm3(t, scr(affHead().add(V(0, 0.45, 0))), 6.96, 9.04);
        K.bubble('macam', 'MACAM MANA\nKELIP-KELIP MENYALA?', t, 7.0, 9.04, 430, 92, GLOW);
        return riv;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [9.06, 10.92, (t) => {
        const up = keys(t, [[9.08, 0], [9.3, 1], [10.1, 1], [10.4, 0.6]], easeOut);
        rivAff(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const ah = affHead();
        const k = easeIn(inv(10.1, 10.92, t));
        lookCam(front(3.4).lerp(V(-5.5, 4.4, 4), k), ah.clone().add(V(0, -0.35, 0)).lerp(V(-5.5, 5.4, 0.6), k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(9.2, 10.85, t));
        K.flash(inv(10.6, 10.92, t) ** 2, '240,255,200');
        return riv;
      }],
      // S5 — "Di hujung badan kelip-kelip, ada bahan kimia istimewa."
      [10.92, 14.88, (t) => {
        const on = 0.35 + 0.65 * flash(t * 0.7 + 0.3);
        bugW.bug.set(t, on);
        bugW.bug.root.position.set(0, 0.05 * Math.sin(t * 2), 0);
        bugW.bug.root.rotation.set(0, -0.35, 0);
        bugW.bug.root.updateMatrixWorld(true);
        bugW.setChem(t, sm(13.3, 13.8, t), 0, LANT());
        const L = LANT();
        if (t < 13.2) camMove(t, 10.92, 13.2, [0.8, 1.8, 10.5], [0.1, 0.1, 0], [0.4, 1.4, 8.6], [-0.2, 0, 0], 46);
        else camMove(t, 13.2, 14.88, [L.x + 0.6, L.y + 0.2, L.z + 4.6], [L.x + 0.4, L.y, L.z], [L.x + 0.4, L.y + 0.15, L.z + 3.8], [L.x + 0.4, L.y, L.z], 46);
        K.flash(1 - inv(10.92, 11.2, t));
        K.pinTag('hujung', 'HUJUNG BADAN', scr(L.clone().add(V(0, 0.6, 0))), t, 11.48, 13.2, { bg: COL.ORANGE }, -30);
        K.topTag('kimia', 'BAHAN KIMIA ISTIMEWA', t, 13.36, 14.86, COL.PURPLE);
        return bugW;
      }],
      // S6 — "Bila bahan ni bercampur dengan oksigen, ia keluarkan cahaya! Cahaya ni sejuk, tak panas langsung!"
      [14.88, 21.8, (t) => {
        bugW.bug.root.position.set(0, 0.05 * Math.sin(t * 2), 0);
        bugW.bug.root.rotation.set(0, -0.35, 0);
        bugW.bug.root.updateMatrixWorld(true);
        const L = LANT();
        const mix = easeInOut(inv(15.6, 17.6, t));
        const lit = sm(17.7, 18.0, t);
        bugW.bug.set(t, 0.15 + 0.85 * lit);
        bugW.setChem(t, 1 - lit * 0.9, mix, L);
        if (t < 18.9) lookCam(V(L.x + 0.5, L.y + 0.15, L.z + 3.9), L.clone().add(V(0.4, 0, 0)), 46);
        else camMove(t, 18.9, 21.8, [0.8, 1.6, 9.6], [0, 0.2, 0], [0.6, 1.5, 9.0], [0, 0.3, 0], 46);
        K.topTag('campur', 'BERCAMPUR DENGAN OKSIGEN', t, 15.64, 17.7, COL.BLUE);
        K.flash(Math.max(0, 1 - inv(17.9, 18.4, t)) * (t > 17.9 ? 0.8 : 0), '240,255,180');
        K.bubble('cahaya', 'CAHAYA!', t, 17.94, 18.9, 430, 140, GLOW);
        thermo(t, 19.3, 21.78, 860, 820, 0.18, '#3fa2ff', 'SEJUK');
        K.topTag('sejuk', 'CAHAYA SEJUK, TAK PANAS!', t, 19.56, 21.78, COL.TEAL);
        return bugW;
      }],
      // S7 — "Kelip-kelip berkelip untuk bercakap dengan kawan-kawannya, macam isyarat lampu!"
      [21.8, 26.6, (t) => {
        const [a, b] = talkW.pair;
        const ka = flash(t * 1.1);
        const kb = flash(t * 1.1 + 0.5);
        a.set(t, 0.1 + 0.9 * ka);
        b.set(t, 0.1 + 0.9 * kb);
        a.root.position.y = 0.06 * Math.sin(t * 2);
        b.root.position.y = 0.4 + 0.06 * Math.sin(t * 2 + 1);
        camMove(t, 21.8, 26.6, [0, 1.4, 7.6], [0, 0.2, 0], [0, 1.2, 6.8], [0, 0.2, 0], 50);
        K.flash(1 - inv(21.8, 22.1, t));
        // dotted "messages" between them
        const pa = scr(a.root.localToWorld(V(-0.5, 0.3, 0))), pb = scr(b.root.localToWorld(V(-0.5, 0.3, 0)));
        const g = K.ov.g;
        [[ka, pa, pb], [kb, pb, pa]].forEach(([k, p, q]) => {
          if (k <= 0.05 || t < 22.9) return;
          g.save();
          g.globalAlpha = k;
          g.fillStyle = '#e8ff7a';
          for (let i = 1; i < 9; i++) {
            const u = i / 9;
            const x = lerp(p.x, q.x, u), y = lerp(p.y, q.y, u) - Math.sin(u * Math.PI) * 140;
            g.beginPath();
            g.arc(x, y, 9, 0, Math.PI * 2);
            g.fill();
          }
          g.restore();
        });
        K.topTag('cakap', 'BERCAKAP DENGAN KAWAN', t, 23.16, 25.2, COL.PINK);
        K.bubble('isyarat', 'MACAM ISYARAT\nLAMPU!', t, 25.28, 26.58, 1200, 110, GLOW);
        return talkW;
      }],
      // S8 — "Tahu tak? Di Kuala Selangor, beribu-ribu kelip-kelip berkelip serentak di pokok berembang!"
      [26.6, 32.96, (t) => {
        rivAff(t, { headPitch: -0.15, lookY: 0.3 }, sm(30.6, 31.2, t));
        riv.aff.root.visible = false;
        camMove(t, 26.6, 32.96, [2, 2.0, 10], [-1, 4.4, -18], [-1, 2.4, 8], [-2, 4.6, -18], 46);
        K.flash(1 - inv(26.6, 26.9, t));
        K.topTag('tahu', 'TAHU TAK?', t, 26.64, 27.8, COL.ORANGE);
        K.topTag('ks', 'KUALA SELANGOR', t, 27.86, 30.4, COL.GREEN);
        K.bubble('ribu', 'BERIBU-RIBU!', t, 28.74, 30.4, 1200, 120, GLOW);
        K.bubble('serentak', 'SERENTAK!', t, 31.0, 32.94, 1200, 140, GLOW);
        K.pinTag('berembang', 'POKOK BEREMBANG', scr(V(-2, 7.5, -18)), t, 32.02, 32.94, { bg: COL.GREEN }, 0);
        return riv;
      }],
      // S9 — "Waaah, rupanya kelip-kelip ada lampu ajaib dalam badan!"
      [32.96, 37.26, (t) => {
        riv.aff.root.visible = true;
        const w = keys(t, [[32.98, 0], [33.18, 1], [33.7, 1], [33.9, 0]]);
        rivAff(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 33.9 ? POSES.thumbsUpR : {}) }, 1);
        if (t < 33.9) close(3.3);
        else camMove(t, 33.9, 37.26, [A_RV.x + 0.9, 1.8, A_RV.z + 5.0], [A_RV.x - 0.6, 1.8, A_RV.z - 3], [A_RV.x + 0.7, 1.7, A_RV.z + 4.4], [A_RV.x - 0.6, 1.8, A_RV.z - 3], 50);
        K.flash(1 - inv(32.96, 33.24, t));
        K.bubble('waah', 'WAAAH!', t, 33.0, 33.8, 430, 140);
        K.bubble('ajaib', 'LAMPU AJAIB\nDALAM BADAN!', t, 35.36, 37.24, 430, 110, GLOW);
        return riv;
      }],
      // S10 — "Jaga sungai bersih, supaya kelip-kelip terus ada, ya."
      [37.26, 41.08, (t) => {
        rivAff(t, { smile: 1, brow: 0.3, ...POSES.thumbsUpR }, 0.4);
        camMove(t, 37.26, 41.08, [A_RV.x + 2.2, 3.2, A_RV.z + 7.5], [A_RV.x - 1.5, 2.0, A_RV.z - 6], [A_RV.x + 1.6, 3.6, A_RV.z + 8.5], [A_RV.x - 1.5, 2.2, A_RV.z - 6], 50);
        K.tagAt('bersih', 'JAGA SUNGAI BERSIH!', K.W / 2, 360, t, 37.3, 41.06, COL.TEAL);
        return riv;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [41.08, OUTRO, (t) => {
        rivAff(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(3.5);
        K.qmarks(t, scr(affHead().add(V(0, 0.45, 0))), 41.12, OUTRO - 0.05, [[41.18, -260, -100, '#ffcf33', -12], [41.48, 250, -160, '#3fa2ff', 10], [41.78, 300, 60, '#ffcf33', 14]]);
        return riv;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    riv.setFlies(0.33, 0, 1.8);
    riv.aff.root.visible = true;
    riv.aff.root.position.copy(A_RV);
    riv.aff.pose({ yaw: 0.15, wow: 1, brow: 0.8, smile: 1, headPitch: -0.1, armL: { reach: [0.55, 1.2, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
    riv.aff.root.updateMatrixWorld(true);
    K.lookCam(V(A_RV.x + 0.6, 1.6, A_RV.z + 5.4), V(A_RV.x - 0.8, 2.6, A_RV.z - 3), 52);
    return { world: riv, badge: 'EPISOD 86', title: 'MACAM MANA', title2: 'KELIP-KELIP MENYALA?', style2: GLOW, size2: 92, y: 250 };
  },
});
