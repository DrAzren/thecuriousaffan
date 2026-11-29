// THE CURIOUS AFFAN — Episode 073: "Kenapa Cili Pedas?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL, BUB } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen73, buildChilli, buildTongue, buildGarden, PLATE_AT, AFF_POS, MAMA_POS } from './worlds.js';

const OUTRO = 45.19;
const kit = buildKitchen73();
const ch = buildChilli();
const tg = buildTongue();
const gd = buildGarden();
const HOT = { top: '#fff0e0', bot: '#ff3a2a' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, lerp, inv, clamp, keys, easeOut, easeIn, easeInOut, POSES, blinkAt, lookCam, camMove, scr, sm } = K;
    const AFF_YAW = Math.atan2(PLATE_AT.x - AFF_POS.x, PLATE_AT.z - AFF_POS.z);
    const affHead = () => kit.aff.parts.head.getWorldPosition(V());
    const affFront = (d, side) => affHead().add(V(0.35 + side * 0.2, 0.1, d));
    const EAT = { armR: { reach: [-0.1, 1.38, 0.7], pole: [-1, -0.6, -0.2] } };
    const kitSet = (t, p = {}, { bite = false, steam = 0, glass = null } = {}) => {
      const m = kit.mama;
      m.root.position.copy(MAMA_POS);
      m.pose({ yaw: 0.3, lean: 0.1, blink: blinkAt(t, 5), smile: 1, brow: 0.2 });
      m.root.updateMatrixWorld(true);
      const a = kit.aff;
      a.root.position.copy(AFF_POS);
      a.pose({ yaw: 0.3, blink: blinkAt(t, 1), talk: K.talk(t), smile: 0.9, ...p });
      a.root.updateMatrixWorld(true);
      const hand = a.parts.arms.R.hand.getWorldPosition(V());
      kit.bite.visible = bite;
      if (bite) {
        kit.bite.position.copy(hand).add(V(0.02, 0.06, 0.04));
        kit.bite.rotation.set(0, 0, 2.4);
      }
      kit.setSteam(t, steam, affHead());
    };
    const close = (d = 2.0, side = 0.6) => lookCam(affFront(d, side), affHead().add(V(0, -0.15, 0)), 46);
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
      g.strokeStyle = '#17256b';
      g.lineWidth = 10;
      g.fillStyle = '#ffffff';
      g.strokeText(label, 0, 230);
      g.fillText(label, 0, 230);
      g.restore();
    };
    const birdAt = (t) => {
      // fly in (30.4-32.6), peck (32.8-34.0), fly off (34.2-36.8)
      const inK = easeOut(inv(30.4, 32.6, t));
      const off = easeIn(inv(34.2, 36.6, t));
      const perch = V(0.9, 2.3, 0.6);
      const p = V(-6, 5, 1).lerp(perch, inK).add(V(7 * off, 3.5 * off, -1 * off));
      gd.bird.root.position.copy(p);
      gd.bird.root.rotation.set(0, off > 0 ? 0 : Math.PI * 0.05, 0.25 * Math.sin(t * 2) * (1 - inK) + (t > 32.8 && t < 34 ? -0.35 * Math.max(0, Math.sin(t * 16)) : 0));
      gd.bird.flap(t, t < 32.6 || t > 34.1 ? 1 : 0.1);
      gd.pods[1].visible = t < 33.6;
      gd.seeds.forEach((s, i) => {
        const d0 = 34.4 + i * 0.35;
        const k = inv(d0, d0 + 0.9, t);
        s.visible = k > 0 && k < 1.2;
        const from = V(0.9, 2.3, 0.6).add(V(7 * easeIn(inv(34.2, 36.6, d0)), 3.5 * easeIn(inv(34.2, 36.6, d0)), 0));
        s.position.copy(from).add(V(0, -from.y * Math.min(1, k * k), 0));
      });
    };
    return [
      // S1 — the kitchen, a plate of red chillies
      [0, 2.08, (t) => {
        kitSet(t, { talk: 0 });
        camMove(t, 0, 2.08, [1.6, 2.5, 4.6], [0.9, 1.5, -0.8], [1.45, 2.4, 4.0], [0.9, 1.5, -0.8], 50);
        K.epTag(t, 73);
        return kit;
      }],
      // S2 — "Papa! Affan gigit cili, mulut rasa panas terbakar!"
      [2.08, 6.52, (t) => {
        if (t < 3.0) {
          kitSet(t, { brow: 0.6, smile: 1, armL: { reach: [0.55, 1.15, 0.6], pole: [1, -0.5, -0.3], point: 1 } });
          close(2.0);
          K.papa(t, 2.14, 2.96);
          return kit;
        }
        const hot = sm(4.3, 4.6, t);
        const fan = hot > 0 ? { armL: { reach: [0.35, 1.4 + 0.08 * Math.sin(t * 24), 0.72], pole: [1, -0.5, -0.2] } } : {};
        kitSet(t, { ...EAT, ...fan, wow: hot * (0.7 + 0.3 * Math.sin(t * 10)), brow: lerp(0.3, -0.6, hot), smile: lerp(0.8, 0, hot), blink: hot * 0.4, talk: 0, headRoll: 0.05 * Math.sin(t * 30) * hot }, { bite: true, steam: hot });
        close(2.0);
        K.bubble('panas', 'PANAS\nTERBAKAR!', t, 4.96, 6.5, 430, 120, HOT);
        return kit;
      }],
      // S3 — "Kenapa cili pedas?"
      [6.52, 8.06, (t) => {
        kitSet(t, { ...POSES.thinkR, brow: -0.3, smile: 0.5 }, { steam: 1 - sm(6.6, 7.4, t) });
        close(2.0);
        K.qm3(t, scr(affHead().add(V(0, 0.25, 0))), 6.54, 8.04);
        K.bubble('kenapa', 'KENAPA CILI\nPEDAS?', t, 6.58, 8.04, 430, 120, HOT);
        return kit;
      }],
      // S4 — "Jom ikut Affan cari jawapan!"
      [8.06, 9.92, (t) => {
        const up = keys(t, [[8.08, 0], [8.3, 1], [9.1, 1], [9.4, 0.6]], easeOut);
        kitSet(t, { smile: 1, brow: 0.6, armL: { reach: [lerp(0.6, 0.55, up), lerp(0.25, 1.95 + 0.06 * Math.sin(t * 14), up), lerp(0.2, 0.35, up)], pole: [1, -0.3, -0.5] } });
        const k = easeIn(inv(9.1, 9.92, t));
        lookCam(affFront(2.0, 0.6).lerp(PLATE_AT.clone().add(V(0, 0.4, 0.5)), k), affHead().add(V(0, -0.15, 0)).lerp(PLATE_AT, k), 46);
        K.ov.swirl(t, K.W / 2, 820, inv(8.2, 9.8, t));
        K.flash(inv(9.6, 9.92, t) ** 2, '255,236,228');
        return kit;
      }],
      // S5 — "Dalam cili, ada bahan kimia bernama kapsaisin. Paling banyak di urat putih dan bijinya."
      [9.92, 16.36, (t) => {
        ch.set(t, sm(11.4, 12.4, t));
        camMove(t, 9.92, 16.36, [0, 0.6, 11.5], [0, 0, 0], [-0.8, 0.4, 8.5], [-1.0, 0, 0], 50);
        K.flash(1 - inv(9.92, 10.2, t));
        K.topTag('kimia', 'ADA BAHAN KIMIA', t, 11.02, 12.4, COL.ORANGE);
        K.pinTag('kaps', 'KAPSAISIN', scr(V(-1.2, 0.9, 0.6)), t, 12.46, 16.34, { bg: COL.ORANGE }, -40);
        K.pinTag('urat', 'URAT PUTIH', scr(V(-2.2, -0.3, 0.6)), t, 14.59, 16.34, { bg: COL.PURPLE }, 50);
        K.pinTag('biji', 'BIJI', scr(V(-0.4, -0.5, 0.6)), t, 15.46, 16.34, { bg: COL.GOLD }, 50);
        return ch;
      }],
      // S6 — "Kapsaisin menipu lidah kita! Lidah rasa macam terkena benda panas, walaupun cili tu sejuk."
      [16.36, 23.06, (t) => {
        const arrive = easeInOut(inv(16.4, 17.6, t));
        tg.set(t, { arrive, open: sm(17.5, 17.9, t), fire: sm(17.9, 18.4, t) });
        camMove(t, 16.36, 23.06, [0, 1.6, 7.6], [0, -0.6, 0], [0.3, 1.3, 6.6], [0, -0.4, 0], 50);
        K.flash(1 - inv(16.36, 16.62, t));
        K.pinTag('kaps2', 'KAPSAISIN', scr(V(-1.6, 0.4, 1.4)), t, 16.4, 17.6, { bg: COL.ORANGE }, -30);
        K.topTag('tipu', 'KAPSAISIN MENIPU LIDAH!', t, 17.02, 19.6, COL.PURPLE);
        K.bubble('rasa', 'RASA PANAS!', t, 19.7, 21.0, 1200, 120, HOT);
        thermo(t, 21.1, 23.04, 860, 900, 0.15, '#3fa2ff', 'SEJUK');
        K.topTag('sejuk', 'WALAUPUN CILI TU SEJUK', t, 21.12, 23.04, COL.BLUE);
        return tg;
      }],
      // S7 — "Minum air tak hilangkan pedas, sebab kapsaisin tak larut dalam air. Susu lebih membantu!"
      [23.06, 29.1, (t) => {
        const milkK = t > 27.6 ? inv(27.6, 29.0, t) : -1;
        tg.set(t, { arrive: 1, open: 1, fire: 1 - sm(28.4, 29.0, t), water: t > 23.1 && t < 26.6 ? inv(23.1, 26.4, t) : -1, milkK });
        lookCam(V(0.3, 1.3, 6.6), V(0, -0.4, 0), 50);
        K.flash(1 - inv(23.06, 23.3, t));
        K.topTag('air', 'AIR TAK HILANGKAN PEDAS', t, 23.08, 25.6, COL.BLUE);
        K.topTag('larut', 'KAPSAISIN TAK LARUT DALAM AIR', t, 25.64, 27.84, COL.RED);
        K.bubble('susu', 'SUSU LEBIH\nMEMBANTU!', t, 27.9, 29.08, 1200, 110, BUB.green);
        return tg;
      }],
      // S8 — "Tahu tak? Burung tak rasa pedas langsung. Burung makan cili, lalu sebarkan bijinya ke tempat lain!"
      [29.1, 36.8, (t) => {
        birdAt(t);
        camMove(t, 29.1, 36.8, [1.2, 2.4, 7.5], [0.4, 2.0, 0], [2.6, 3.4, 9.5], [2.0, 2.8, 0], 50);
        K.flash(1 - inv(29.1, 29.4, t));
        K.topTag('tahu', 'TAHU TAK?', t, 29.14, 30.5, COL.ORANGE);
        K.topTag('burung', 'BURUNG TAK RASA PEDAS!', t, 30.6, 32.7, COL.GREEN);
        K.pinTag('makan', 'MAKAN CILI', scr(gd.bird.root.position.clone().add(V(0, 0.7, 0))), t, 33.06, 34.1, { bg: COL.RED }, -20);
        K.topTag('biji', 'SEBARKAN BIJI KE TEMPAT LAIN', t, 34.22, 36.78, COL.GREEN);
        return gd;
      }],
      // S9 — "Waaah, rupanya rasa pedas tu lidah kena tipu!"
      [36.8, 40.76, (t) => {
        const w = keys(t, [[36.82, 0], [37.02, 1], [37.52, 1], [37.72, 0]]);
        kitSet(t, { wow: w, brow: 0.8, talk: w > 0.3 ? 0 : K.talk(t), smile: 1, ...(t > 37.72 ? POSES.thumbsUpR : {}) });
        close(t < 37.72 ? 2.0 : 2.5);
        K.flash(1 - inv(36.8, 37.08, t));
        K.bubble('waah', 'WAAAH!', t, 36.84, 37.66, 430, 140);
        K.bubble('tipu2', 'LIDAH KENA\nTIPU!', t, 39.02, 40.74, 430, 120, HOT);
        return kit;
      }],
      // S10 — "Makan cili sikit-sikit dulu, ya."
      [40.76, 43.06, (t) => {
        kitSet(t, { ...EAT, smile: 0.9, brow: 0.3 }, { bite: true, glass: 'milk' });
        camMove(t, 40.76, 43.06, [1.6, 2.4, 4.2], [0.9, 1.5, -0.8], [1.5, 2.3, 3.8], [0.9, 1.5, -0.8], 50);
        K.tagAt('sikit', 'MAKAN CILI SIKIT-SIKIT DULU!', K.W / 2, 360, t, 40.8, 43.04, COL.GREEN);
        return kit;
      }],
      // S11 — "Apa lagi kita nak belajar lepas ni?"
      [43.06, OUTRO, (t) => {
        kitSet(t, { ...POSES.thinkR, brow: -0.2, smile: 0.7 });
        close(2.1);
        K.qmarks(t, scr(affHead().add(V(0, 0.25, 0))), 43.1, OUTRO - 0.05, [[43.16, -260, -100, '#ffcf33', -12], [43.46, 250, -160, '#3fa2ff', 10], [43.76, 300, 60, '#ffcf33', 14]]);
        return kit;
      }],
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    ch.set(1.0, 1);
    ch.half.rotation.x = 0.25;
    K.lookCam(V(0, 2.2, 10.5), V(0, 0.4, 0), 50);
    return { world: ch, badge: 'EPISOD 73', title: 'KENAPA CILI', title2: 'PEDAS?', style2: HOT, size2: 140, y: 250 };
  },
});
