// THE CURIOUS AFFAN — Episode 155: "Kenapa Ayam Tak Boleh Terbang Tinggi?"
// Every shot is a pure function of time t (seconds), synced to audio/narration.mp3.
import { createEpisode, COL } from '../../shared/epkit.js';
import { CAPTIONS, KEYWORDS } from './captions.js';
import { buildYard155, buildStage155, buildJungle155, A_YARD, HEN_Y } from './worlds.js';
import { affanKit } from '../_lib/b3sets.js';
import { introShots, outroShots, asShot, POINT } from '../_lib/b3kit.js';
import { T } from './timing.js';

const OUTRO = T.OUTRO;
const yard = buildYard155();
const st = buildStage155();
const jg = buildJungle155();
const FARM = { top: '#fff8e0', bot: '#ff9a3d' };

createEpisode({
  duration: OUTRO + 3.15,
  outro: OUTRO,
  captions: CAPTIONS,
  keywords: KEYWORDS,
  shots: (K) => {
    const { V, inv, easeOut, easeInOut, scr, lookCam, camMove, clamp, lerp } = K;
    const A = A_YARD;
    const kit = affanKit(K, yard, A, 0.55);
    const o = {
      num: 155, world: yard, style: FARM, head: kit.head, close: kit.close,
      set: (t, p = {}) => {
        kit.set(t, p);
        yard.setHen(t, {});
      },
      wide: (t, a, b) => camMove(t, a, b, [A.x + 1.2, 1.7, A.z + 5.6], [A.x + 0.7, 1.0, A.z], [A.x + 1.0, 1.6, A.z + 4.8], [A.x + 0.6, 1.0, A.z], 50),
    };
    const intro = introShots(K, o, {
      papa: T.papa, hookAt: T.hook[0] - 0.04,
      q: [T.q[0], T.q[1], 'KENAPA AYAM TAK BOLEH\nTERBANG TINGGI?', 84], jom: T.jom,
      zoom: () => [HEN_Y.clone().add(V(0.2, 0.7, 1.4)), HEN_Y.clone().add(V(0, 0.45, 0))],
    });
    // a battery bar that drains (energy of the chest muscle)
    const battery = (x, y, level, k) => {
      if (k <= 0.01) return;
      const g = K.ov.g;
      g.save();
      g.globalAlpha = k;
      g.translate(x, y);
      g.fillStyle = 'rgba(255,255,255,0.95)';
      g.strokeStyle = '#ffffff';
      g.lineWidth = 12;
      g.shadowColor = 'rgba(0,0,0,0.3)';
      g.shadowBlur = 10;
      g.beginPath();
      g.roundRect(-110, -55, 220, 110, 22);
      g.fillStyle = 'rgba(20,30,60,0.55)';
      g.fill();
      g.stroke();
      g.shadowBlur = 0;
      g.fillStyle = '#ffffff';
      g.fillRect(112, -22, 20, 44);
      const L = clamp(level);
      g.fillStyle = L > 0.5 ? '#3fd06a' : L > 0.25 ? '#ffcf33' : '#ff4d5e';
      g.beginPath();
      g.roundRect(-96, -41, 192 * Math.max(0.02, L), 82, 14);
      g.fill();
      g.restore();
    };
    return [
      ...intro.slice(0, 2).map(asShot),
      // hook — "Ayam ni kepak-kepak sayap, tapi tak boleh terbang tinggi!"
      [T.hook[0] - 0.04, T.q[0] - 0.04, (t) => {
        const flap = easeOut(inv(T.kepak - 0.2, T.kepak + 0.1, t));
        const hopT = t - (T.kepak + 0.4);
        const hop = hopT > 0 ? (hopT % 0.9) / 0.6 : 0;
        yard.setHen(t, { flap, hop: hop <= 1 ? hop : 0 });
        kit.set(t, { ...POINT, yaw: 0.95, wow: t > T.tapi0 ? 0.6 : 0, brow: 0.8, smile: 0.6, talk: 0, headYaw: 0.15 });
        const h = kit.head();
        const mid = h.clone().lerp(HEN_Y.clone().add(V(0, 0.4, 0)), 0.42);
        camMove(t, T.hook[0], T.q[0], [mid.x + 0.2, mid.y + 0.3, mid.z + 5.2], [mid.x, mid.y - 0.25, mid.z], [mid.x + 0.1, mid.y + 0.25, mid.z + 4.6], [mid.x, mid.y - 0.25, mid.z], 48);
        K.flash(1 - inv(T.hook[0] - 0.04, T.hook[0] + 0.2, t));
        K.topTag('kepak', 'KEPAK-KEPAK SAYAP 🐔', t, T.kepak - 0.2, T.tapi0 - 0.06, COL.ORANGE);
        K.topTag('tinggi', 'TAPI TAK BOLEH TERBANG TINGGI! 😮', t, T.tapi0, T.q[0] - 0.06, COL.RED);
        return yard;
      }],
      ...intro.slice(2).map(asShot),
      // "Ayam ada sayap, tapi badannya berat dan sayapnya pendek."
      [T.s1[0] - 0.04, T.s2[0] - 0.04, (t) => {
        const spread = easeOut(inv(T.sayap1 - 0.3, T.sayap1 + 0.3, t)) * (1 - easeInOut(inv(T.berat1 - 0.6, T.berat1 - 0.1, t))) + easeOut(inv(T.pendek - 0.4, T.pendek, t));
        const weigh = easeOut(inv(T.berat1 - 0.1, T.berat1 + 0.6, t));
        st.set(t, { mode: 'scale', flap: 0.62 * clamp(spread), beat: 0.5, weigh, yaw: -1.0, arrowK: weigh * (1 - inv(T.pendek - 0.5, T.pendek - 0.2, t)) });
        camMove(t, T.s1[0], T.s2[0], [0.6, 2.4, 7.6], [-0.2, 1.15, 0], [0.5, 2.3, 7.0], [-0.2, 1.1, 0], 44);
        K.flash(1 - inv(T.s1[0] - 0.04, T.s1[0] + 0.22, t));
        K.topTag('sayap', 'AYAM ADA SAYAP 🪶', t, T.sayap1 - 0.2, T.berat1 - 0.36, COL.BLUE);
        K.topTag('berat', 'BADAN BERAT ⚖️', t, T.berat1 - 0.3, T.pendek - 0.46, COL.RED);
        K.topTag('pendek', 'SAYAP PENDEK 📏', t, T.pendek - 0.4, T.s2[0] - 0.06, COL.PURPLE);
        const mk = easeOut(inv(T.pendek - 0.1, T.pendek + 0.4, t));
        if (t > T.pendek - 0.1) K.measure(scr(st.hen.wingRoot(0)), scr(st.hen.wingTip(0)), 'PENDEK', mk, COL.PURPLE);
        return st;
      }],
      // "Otot dada ayam hanya kuat untuk terbang sekejap,"
      [T.s2[0] - 0.04, T.lompat - 0.04, (t) => {
        const burst = inv(T.kuat - 0.1, T.kuat + 0.1, t) * (1 - inv(T.sekejap + 0.5, T.sekejap + 0.8, t));
        st.set(t, { mode: 'fence', jump: 0, flap: burst, yaw: -0.9, muscleK: easeOut(inv(T.otot, T.otot + 0.4, t)) * (1 - 0.5 * inv(T.sekejap + 0.4, T.sekejap + 0.8, t)) });
        const c = st.hen.chest();
        camMove(t, T.s2[0], T.lompat, [c.x + 1.2, c.y + 1.0, c.z + 5.8], [c.x - 0.1, c.y + 0.5, c.z], [c.x + 1.0, c.y + 0.9, c.z + 5.2], [c.x - 0.1, c.y + 0.5, c.z], 44);
        K.flash(1 - inv(T.s2[0] - 0.04, T.s2[0] + 0.22, t));
        K.pinTag('otot', 'OTOT DADA 💪', scr(c.clone().add(V(0.1, -0.3, 0.4))), t, T.otot + 0.1, T.lompat - 0.06, { bg: COL.RED }, 220);
        K.topTag('kuat', 'KUAT UNTUK SEKEJAP SAHAJA ⏱️', t, T.kuat - 0.1, T.lompat - 0.06, COL.ORANGE);
        const lvl = 1 - easeInOut(inv(T.kuat + 0.1, T.sekejap + 0.6, t));
        battery(K.W / 2, 470, lvl, easeOut(inv(T.kuat - 0.1, T.kuat + 0.2, t)));
        return st;
      }],
      // "macam lompat ke atas pagar!"
      [T.lompat - 0.04, T.s3[0] - 0.04, (t) => {
        const jump = easeInOut(inv(T.lompat, T.pagar + 0.25, t));
        const flying = jump > 0 && jump < 1;
        st.set(t, { mode: 'fence', jump, yaw: -0.5, flap: flying ? 1 : 0.1 * (1 - inv(T.pagar + 0.25, T.pagar + 0.5, t)) });
        camMove(t, T.lompat, T.s3[0], [2.2, 2.7, 8.4], [0.8, 1.85, 0.5], [2.0, 2.7, 7.8], [0.8, 1.9, 0.5], 46);
        K.flash(1 - inv(T.lompat - 0.04, T.lompat + 0.2, t));
        K.bubble('pagar', 'LOMPAT KE ATAS\nPAGAR! 🪵', t, T.lompat + 0.1, T.s3[0] - 0.06, 430, 100, FARM);
        return st;
      }],
      // "Ayam ternakan dibiakkan supaya besar dan berat, jadi lagi susah nak terbang!"
      [T.s3[0] - 0.04, T.tahu[0] - 0.04, (t) => {
        const grow = easeInOut(inv(T.ternakan + 0.6, T.besar + 1.0, t));
        const tryF = t > T.susah - 0.3 ? 1 : 0;
        st.set(t, { mode: 'grow', grow, smallK: easeOut(inv(T.s3[0], T.s3[0] + 0.4, t)), flap: tryF, lift: tryF * 0.05 * Math.abs(Math.sin(t * 13)), arrowK: easeOut(inv(T.besar, T.besar + 0.4, t)) * (1 - inv(T.susah - 0.4, T.susah - 0.1, t)), yaw: -0.3 });
        camMove(t, T.s3[0], T.tahu[0], [-0.3, 2.3, 11.4], [-0.3, 1.4, 0], [-0.25, 2.3, 10.6], [-0.25, 1.4, 0], 46);
        K.flash(1 - inv(T.s3[0] - 0.04, T.s3[0] + 0.22, t));
        K.topTag('ternak', 'AYAM TERNAKAN 🐔', t, T.ternakan - 0.1, T.besar - 0.06, COL.PINK);
        K.topTag('besar', 'DIBIAKKAN BESAR DAN BERAT ⬆️', t, T.besar - 0.1, T.susah - 0.36, COL.RED);
        K.bubble('susah', 'LAGI SUSAH NAK\nTERBANG! 😓', t, T.susah - 0.3, T.tahu[0] - 0.06, 430, 100, FARM);
        return st;
      }],
      // "Tahu tak? Ayam hutan, nenek moyang ayam, masih boleh terbang ke atas pokok!"
      [T.tahu[0] - 0.04, T.waah - 0.04, (t) => {
        jg.set(t, { fly: easeInOut(inv(T.masih + 0.1, T.pokok + 0.3, t)) });
        camMove(t, T.tahu[0], T.waah, [0.4, 2.0, 9.4], [-0.7, 1.75, 0], [0.3, 2.1, 8.8], [-0.7, 1.85, 0], 46);
        K.flash(1 - inv(T.tahu[0] - 0.04, T.tahu[0] + 0.22, t));
        K.topTag('tahu', 'TAHU TAK?', t, T.tahu[0], T.tahu[0] + 1.0, COL.ORANGE);
        K.pinTag('hutan', 'AYAM HUTAN 🐓', scr(jg.at().add(V(0.1, 1.2, 0))), t, T.hutan, T.masih - 0.06, { bg: COL.GREEN }, -40);
        K.topTag('nenek', 'NENEK MOYANG AYAM', t, T.nenek - 0.1, T.waah - 0.06, COL.BROWN);
        K.bubble('pokok', 'TERBANG KE\nATAS POKOK! 🌳', t, T.pokok - 0.2, T.waah - 0.06, 1240, 96, { top: '#f0ffe0', bot: '#4fbf4a' });
        return jg;
      }],
      ...outroShots(K, o, {
        waah: [T.waah, T.sum, 'BADAN AYAM TERLALU\nBERAT UNTUK SAYAPNYA!', 80],
        tip: [T.tip, 'JANGAN KEJAR AYAM, NANTI AYAM TAKUT!'],
        apa: T.apa, OUTRO,
      }),
    ];
  },
  thumbnail: (K) => {
    const { V } = K;
    st.set(4.0, { mode: 'fence', jump: 0.55, yaw: -1.1, flap: 1, beat: 0.6 });
    K.lookCam(V(1.6, 3.0, 6.6), V(0.9, 2.75, 0.5), 50);
    return { world: st, badge: 'EPISOD 155', title: 'KENAPA AYAM TAK BOLEH', title2: 'TERBANG TINGGI?', style2: FARM, size1: 84, size2: 100, y: 250 };
  },
});
