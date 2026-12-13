// THE CURIOUS AFFAN — Episode 120: "Macam Mana Nasi Jadi Lembut bila Dimasak?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildKitchen120, buildGrain, buildPot, buildCompare, buildCups, A_KT, BOWL_RAW, BOWL_NASI } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const kt = buildKitchen120();
const gr = buildGrain();
const pt = buildPot();
const cp = buildCompare();
const cu = buildCups();
const RICE = { top: '#ffffff', bot: '#ff9a3d' };
const WATER = { top: '#ffffff', bot: '#2f9bff' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, blinkAt } = K;
    const A = A_KT;
    const kit = affanKit(K, kt, A, 0.1);
    const mama = kt.mama;
    const setKitchen = (t, p = {}) => {
      const { eat = 0, ...rest } = p;
      kt.set(t, {});
      mama.root.position.set(-0.1, 0, -1.98);
      mama.pose({ yaw: 0.35, blink: blinkAt(t, 4), smile: 1, lookX: 0.4, headYaw: 0.2, armL: { z: 0.25, el: -0.5 }, armR: { z: -0.25, el: -0.5 } });
      mama.root.updateMatrixWorld(true);
      kt.plate.visible = kt.spoon.visible = false;
      kit.set(t, rest);
      if (eat > 0) {
        // Affan holds a plate of nasi and eats it up, spoonful by spoonful
        const cyc = ((t - T.tip) * 0.85) % 1;
        const up = Math.sin(Math.PI * Math.min(1, cyc * 1.6)) ** 2;
        const toMouth = [-0.12 + 0.1 * up, 0.95 + 0.62 * up, 0.62 + 0.12 * up];
        kit.set(t, { ...rest, talk: up > 0.7 ? 0.5 : 0, smile: 1, headPitch: 0.15 * (1 - up), armL: { reach: [0.18, 0.72, 0.62], pole: [1, -0.6, -0.2] }, armR: { reach: toMouth, pole: [-1, -0.6, -0.2] } });
        const hl = kt.aff.parts.arms.L.hand.getWorldPosition(V());
        const hr = kt.aff.parts.arms.R.hand.getWorldPosition(V());
        kt.plate.visible = kt.spoon.visible = true;
        kt.plate.position.copy(hl).add(V(-0.05, 0.05, 0.05));
        kt.spoon.position.copy(hr).add(V(0, -0.02, 0.02));
        kt.spoon.rotation.set(0.9 - 0.6 * up, 0, 0.4);
        const left = 1 - easeInOut(inv(T.tip + 0.3, T.apa - 0.5, t));
        kt.plateRice.scale.setScalar(Math.max(0.001, left));
        kt.plateRice.visible = left > 0.02;
        kt.bite.visible = left > 0.02 && up < 0.9;
      }
    };
    const o = {
      num: 120, world: kt, style: RICE, head: kit.head, close: kit.close,
      set: (t, p = {}) => setKitchen(t, p),
      wide: (t, a, b) => camMove(t, a, b, [A.x + 0.2, 2.2, A.z + 5.4], [A.x - 0.6, 1.4, A.z - 0.8], [A.x + 0.1, 2.1, A.z + 4.6], [A.x - 0.6, 1.4, A.z - 0.8], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'MACAM MANA NASI JADI\nLEMBUT BILA DIMASAK?', 80], jom: T.jom,
      zoom: () => [BOWL_NASI.clone().add(V(0, 0.9, 0.9)), BOWL_NASI.clone().add(V(0, 0.2, 0))],
    });
    const bowlMid = BOWL_RAW.clone().add(BOWL_NASI).multiplyScalar(0.5);
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Beras keras, tapi nasi lembut!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        setKitchen(t, { yaw: -0.4, headYaw: -0.3, headPitch: 0.25, lookX: -0.5, lookY: -0.5, smile: 0.8 });
        kt.set(t, { tap: t < T.tapi - 0.1 ? 1 : 0, squish: t > T.tapi + 0.2 ? 1 : 0 });
        camMove(t, T.hook[0], T.q[0], [bowlMid.x + 0.1, bowlMid.y + 1.3, bowlMid.z + 2.7], [bowlMid.x, bowlMid.y + 0.35, bowlMid.z], [bowlMid.x + 0.05, bowlMid.y + 1.2, bowlMid.z + 2.35], [bowlMid.x, bowlMid.y + 0.35, bowlMid.z], 46);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.pinTag('beras', 'BERAS: KERAS 🪨', scr(BOWL_RAW.clone().add(V(0, 0.35, 0))), t, T.hook[0] + 0.1, T.q[0] - 0.06, { bg: COL.BROWN }, -60);
        K.pinTag('nasi', 'NASI: LEMBUT ☁️', scr(BOWL_NASI.clone().add(V(0, 0.45, 0))), t, T.tapi, T.q[0] - 0.06, { bg: COL.BLUE }, -170);
        return kt;
      }],
      ...intro.slice(2).map(asShot),
      // "Butir beras penuh dengan kanji yang tersusun rapat, sebab itu ia keras."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        gr.set(t, { cut: easeInOut(inv(T.butir + 0.7, T.kanji - 0.05, t)), show: easeOut(inv(T.kanji - 0.15, T.kanji + 0.6, t)), hi: inv(T.tersusun - 0.2, T.tersusun + 0.2, t) * (1 - inv(T.keras2 - 0.4, T.keras2, t)), shake: t > T.keras2 - 0.1 ? 1 : 0 });
        camMove(t, T.s1[0], T.s2[0], [1.2, 0.6, 7.6], [0, 0, 0], [0.5, 0.3, 6.2], [0, 0, 0], 46);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('butir', 'BUTIR BERAS 🍚', t, T.butir, T.kanji - 0.06, COL.BROWN);
        K.pinTag('kanji', 'KANJI', scr(gr.granule(60).getWorldPosition(V())), t, T.kanji, T.s2[0] - 0.06, { bg: COL.GOLD }, -90);
        K.topTag('rapat', 'TERSUSUN RAPAT', t, T.tersusun - 0.1, T.s2[0] - 0.06, COL.PINK);
        K.bubble('keras', 'SEBAB ITU KERAS!', t, T.keras2, T.s2[0] - 0.06, 1300, 96, RICE);
        return gr;
      }],
      // "Bila dimasak dengan air panas, ..."
      [T.s2[0] - 0.04, T.kanji2 - 0.04, (t) => {
        pt.set(t, { boil: 1 });
        camMove(t, T.s2[0], T.kanji2, [0.4, 4.2, 6.2], [0, 1.9, 0], [0.3, 3.8, 5.2], [0, 2.0, 0], 46);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.topTag('masak', 'DIMASAK DENGAN AIR PANAS 🔥', t, T.dimasak2 - 0.1, T.kanji2 - 0.06, COL.RED);
        return pt;
      }],
      // "... kanji menyerap air dan mengembang!"
      [T.kanji2 - 0.04, T.s3[0] - 0.04, (t) => {
        gr.set(t, { cut: 1, show: 1, water: easeOut(inv(T.kanji2, T.menyerap + 0.3, t)) * (1 - inv(T.mengembang + 0.4, T.s3[0], t)), swell: easeInOut(inv(T.menyerap, T.mengembang + 0.6, t)) });
        camMove(t, T.kanji2, T.s3[0], [0.6, 0.4, 7.2], [0, 0, 0], [0.8, 0.5, 8.2], [0, 0, 0], 46);
        K.flash(1 - inv(T.kanji2 - 0.04, T.kanji2 + 0.22, t));
        K.topTag('serap', 'KANJI MENYERAP AIR 💧', t, T.menyerap - 0.15, T.s3[0] - 0.06, COL.BLUE);
        K.bubble('kembang', 'MENGEMBANG!', t, T.mengembang, T.s3[0] - 0.06, 1300, 120, WATER);
        return gr;
      }],
      // "Butir nasi jadi lebih besar, lembut dan gebu!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        cp.set(t, { grow: easeInOut(inv(T.s3[0] + 0.2, T.besar + 0.4, t)), press: easeOut(inv(T.lembut3 - 0.1, T.lembut3 + 0.3, t)) });
        camMove(t, T.s3[0], T.tahu[0], [0.1, 3.9, 6.4], [0, 0.4, 0], [0.1, 3.6, 5.8], [0, 0.4, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.pinTag('pb', 'BERAS', scr(cp.rawAt().add(V(0, -0.55, 0.3))), t, T.s3[0] + 0.1, T.tahu[0] - 0.06, { bg: COL.BROWN }, 60);
        K.pinTag('pn', 'NASI', scr(cp.cookAt().add(V(0, -0.6, 0.3))), t, T.s3[0] + 0.3, T.tahu[0] - 0.06, { bg: COL.ORANGE }, 60);
        K.topTag('besar', 'LEBIH BESAR ⬆️', t, T.besar - 0.2, T.tahu[0] - 0.06, COL.GREEN);
        K.bubble('gebu', 'LEMBUT DAN GEBU! ☁️', t, T.lembut3, T.tahu[0] - 0.06, 560, 96, WATER);
        return cp;
      }],
      // "Tahu tak? Secawan beras boleh jadi hampir tiga cawan nasi!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        const f = [0, 1, 2].map((i) => (i < 2 ? 1 : 0.88) * easeInOut(inv(T.hampir0 + i * 0.6, T.hampir0 + i * 0.6 + 0.6, t)));
        cu.set(t, { f, arrowK: easeOut(inv(T.secawan + 0.6, T.secawan + 1.0, t)) });
        camMove(t, T.tahu[0], T.waah, [0.2, 4.6, 8.4], [0, 0.8, -0.3], [0.15, 4.3, 7.8], [0, 0.8, -0.3], 50);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.secawan - 0.06, COL.ORANGE);
        K.pinTag('rawcup', 'SECAWAN BERAS', scr(cu.rawCupAt().add(V(0, 1.2, 0))), t, T.secawan, T.waah - 0.06, { bg: COL.BLUE }, -40);
        [0, 1, 2].forEach((i) => K.pinTag('c' + i, String(i + 1), scr(cu.cupAt(i).add(V(0, -0.05, 0.6))), t, T.hampir0 + i * 0.6 + 0.4, T.waah - 0.06, { bg: COL.ORANGE }, 50));
        K.bubble('tiga', 'HAMPIR 3 CAWAN NASI!', t, T.tiga, T.waah - 0.06, 1310, 90, RICE);
        return cu;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'NASI LEMBUT SEBAB\nKANJI MENYERAP AIR!', 84],
        tip: [T.tip, 'HABISKAN NASI, JANGAN MEMBAZIR, YA! 🍚', { eat: 1 }],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    gr.set(19.5, { cut: 1, show: 1, water: 0.8, swell: 0.6 });
    K.lookCam(V(0.6, -0.4, 7.6), V(0, 0.4, 0), 46);
    return { world: gr, badge: 'EPISOD 120', title: 'MACAM MANA NASI JADI', title2: 'LEMBUT BILA DIMASAK?', style2: RICE, size1: 80, size2: 80, y: 250 };
  },
});
